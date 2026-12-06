"""
Health-facility accessibility screening for Douala (Wouri department, Cameroon).

Question: how many people in Douala live far from the nearest functional health facility?

Inputs
  data/departementAll.geojson           department boundaries (Wouri = study area)
  data/etablissementSanitaire.geojson   health facilities, MINTP / INS GPS survey (2012)
  data/clinic.geojson                   clinics, OpenStreetMap
  WorldPop 2020 population, 100 m, building-constrained (downloaded on first run)

Outputs
  data/health_access_grid.geojson       500 m cells: population + distance to nearest facility
  analysis/results.json                 headline figures used in the README
  docs/health_access_map.png            static figure used in the README

Method: straight-line distance (UTM 32N, EPSG:32632) from every populated 100 m pixel to the
nearest facility, then population summed by distance band. This is a screening indicator, not
a travel-time model; see the limitations section of the README.

Run from the repository root:  python analysis/health_access.py
"""
import json
import urllib.request
from pathlib import Path

import geopandas as gpd
import matplotlib
import numpy as np
import rasterio
from pyproj import Transformer
from rasterio.mask import mask
from scipy.spatial import cKDTree
from shapely.geometry import box

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
CACHE = ROOT / "analysis" / "cache"
RASTER_URL = (
    "https://data.worldpop.org/GIS/Population/Global_2000_2020_Constrained/"
    "2020/maxar_v1/CMR/cmr_ppp_2020_constrained.tif"
)
RASTER = CACHE / "cmr_ppp_2020_constrained.tif"

UTM = "EPSG:32632"       # UTM zone 32N covers Douala (9.7 E)
BANDS = [500, 1000, 2000]  # metres
BAND_LABELS = ["0-500 m", "500 m-1 km", "1-2 km", "> 2 km"]
CELL = 500               # metres, output grid
DEDUPE_M = 150           # OSM clinic closer than this to an INS facility is treated as the same site


def fetch_raster():
    if RASTER.exists():
        return
    CACHE.mkdir(parents=True, exist_ok=True)
    print(f"Downloading WorldPop raster (about 17 MB) to {RASTER} ...")
    urllib.request.urlretrieve(RASTER_URL, RASTER)


def load_study_area():
    dep = gpd.read_file(ROOT / "data" / "departementAll.geojson")
    # The file declares EPSG:4034 but the values are plain lon/lat degrees.
    dep = dep.set_crs(4326, allow_override=True)
    wouri = dep[dep["nom_dep"].fillna("").str.lower().str.startswith("wouri")]
    if wouri.empty:
        raise SystemExit("Wouri department not found in departementAll.geojson")
    return wouri.geometry.union_all()


def load_facilities(area):
    ins = gpd.read_file(ROOT / "data" / "etablissementSanitaire.geojson").set_crs(4326, allow_override=True)
    ins = ins[ins["SITUATION"] == "Fonctionnel"]
    ins = ins[ins.within(area)][["NOM", "TYPE", "geometry"]].copy()
    ins["source"] = "INS 2012"

    osm = gpd.read_file(ROOT / "data" / "clinic.geojson").set_crs(4326, allow_override=True)
    osm = osm[osm.intersects(area)].copy()
    osm["geometry"] = osm.to_crs(UTM).centroid.to_crs(4326)
    osm = osm.rename(columns={"name": "NOM"})[["NOM", "geometry"]]
    osm["TYPE"] = "Clinique (OSM)"
    osm["source"] = "OSM"

    # Drop OSM clinics that are the same site as an INS record
    ins_xy = np.c_[ins.to_crs(UTM).geometry.x, ins.to_crs(UTM).geometry.y]
    osm_xy = np.c_[osm.to_crs(UTM).geometry.x, osm.to_crs(UTM).geometry.y]
    d, _ = cKDTree(ins_xy).query(osm_xy)
    osm = osm[d > DEDUPE_M]

    fac = gpd.GeoDataFrame(
        gpd.pd.concat([ins, osm], ignore_index=True), geometry="geometry", crs=4326
    )
    return fac


def load_population(area):
    with rasterio.open(RASTER) as src:
        img, tf = mask(src, [area.__geo_interface__], crop=True, nodata=-1, filled=True)
        pop = img[0].astype("float64")
    rows, cols = np.nonzero(pop > 0)
    lon, lat = rasterio.transform.xy(tf, rows, cols, offset="center")
    x, y = Transformer.from_crs(4326, UTM, always_xy=True).transform(np.array(lon), np.array(lat))
    return x, y, pop[rows, cols]


def band_table(dist, pop):
    edges = [0] + BANDS + [np.inf]
    total = pop.sum()
    out = []
    for label, lo, hi in zip(BAND_LABELS, edges[:-1], edges[1:]):
        m = (dist >= lo) & (dist < hi)
        out.append({"band": label, "population": int(round(pop[m].sum())), "share": round(float(pop[m].sum() / total), 4)})
    return out


def scenario(fac, x, y, pop):
    xy = np.c_[fac.to_crs(UTM).geometry.x, fac.to_crs(UTM).geometry.y]
    dist, _ = cKDTree(xy).query(np.c_[x, y])
    total = pop.sum()
    return dist, {
        "facilities": int(len(fac)),
        "population": int(round(total)),
        "bands": band_table(dist, pop),
        "share_over_1km": round(float(pop[dist > 1000].sum() / total), 4),
        "share_over_2km": round(float(pop[dist > 2000].sum() / total), 4),
        "people_over_1km": int(round(pop[dist > 1000].sum())),
        "people_over_2km": int(round(pop[dist > 2000].sum())),
        "pop_weighted_mean_distance_m": int(round(float((dist * pop).sum() / total))),
        "people_per_facility": int(round(total / len(fac))),
    }


def build_grid(x, y, pop, dist):
    ix, iy = np.floor(x / CELL).astype(int), np.floor(y / CELL).astype(int)
    cells = {}
    for a, b, p, d in zip(ix, iy, pop, dist):
        c = cells.setdefault((a, b), [0.0, 0.0])
        c[0] += p
        c[1] += p * d
    to_ll = Transformer.from_crs(UTM, 4326, always_xy=True)
    feats = []
    for (a, b), (p, pd_) in cells.items():
        if p < 1:
            continue
        d = pd_ / p
        band = 0 if d < 500 else 1 if d < 1000 else 2 if d < 2000 else 3
        x0, y0 = a * CELL, b * CELL
        ring = [to_ll.transform(px, py) for px, py in
                [(x0, y0), (x0 + CELL, y0), (x0 + CELL, y0 + CELL), (x0, y0 + CELL), (x0, y0)]]
        ring = [[round(lo, 5), round(la, 5)] for lo, la in ring]
        feats.append({
            "type": "Feature",
            "properties": {"population": int(round(p)), "distance_m": int(round(d)), "band": BAND_LABELS[band]},
            "geometry": {"type": "Polygon", "coordinates": [ring]},
        })
    return {"type": "FeatureCollection", "name": "health_access_grid", "features": feats}


def draw_figure(area, fac, grid, path):
    colors = {"0-500 m": "#2c7bb6", "500 m-1 km": "#abd9e9", "1-2 km": "#fdae61", "> 2 km": "#d7191c"}
    fig, ax = plt.subplots(figsize=(8, 8), dpi=150)
    gpd.GeoSeries([area], crs=4326).boundary.plot(ax=ax, color="#555", linewidth=0.6)
    for label, color in colors.items():
        sub = [f for f in grid["features"] if f["properties"]["band"] == label]
        if sub:
            g = gpd.GeoDataFrame.from_features(sub, crs=4326)
            g.plot(ax=ax, color=color, linewidth=0)
    fac.plot(ax=ax, color="black", markersize=9, marker="+", linewidth=0.8)
    minx, miny, maxx, maxy = gpd.GeoSeries([box(9.55, 3.93, 9.88, 4.20)]).total_bounds
    ax.set_xlim(minx, maxx)
    ax.set_ylim(miny, maxy)
    ax.set_aspect(1 / np.cos(np.radians(4.05)))
    ax.set_title("Distance to the nearest functional health facility, Douala (500 m cells)", fontsize=10)
    ax.set_xlabel("Longitude")
    ax.set_ylabel("Latitude")
    handles = [plt.Rectangle((0, 0), 1, 1, color=c) for c in colors.values()]
    ax.legend(handles + [plt.Line2D([], [], color="black", marker="+", linestyle="")],
              list(colors) + ["Health facility"], loc="lower left", fontsize=8, title="Distance", title_fontsize=8)
    fig.text(0.01, 0.01, "Population: WorldPop 2020 (100 m). Facilities: MINTP/INS 2012 + OpenStreetMap. Straight-line distance.",
             fontsize=6.5, color="#444")
    fig.tight_layout()
    fig.savefig(path)
    plt.close(fig)


def main():
    fetch_raster()
    area = load_study_area()
    fac = load_facilities(area)
    x, y, pop = load_population(area)

    dist_all, res_all = scenario(fac, x, y, pop)

    # Robustness check: keep only facilities whose type is known (drop 'Autre' and 'NC')
    known = fac[~fac["TYPE"].isin(["Autre", "NC"])]
    _, res_known = scenario(known, x, y, pop)

    grid = build_grid(x, y, pop, dist_all)
    (ROOT / "data" / "health_access_grid.geojson").write_text(json.dumps(grid, separators=(",", ":")), encoding="utf8")

    type_counts = fac["TYPE"].value_counts().to_dict()
    results = {
        "study_area": "Wouri department (Douala)",
        "population_source": "WorldPop 2020, 100 m, building-constrained (maxar_v1)",
        "facility_types": {k: int(v) for k, v in type_counts.items()},
        "all_functional_facilities": res_all,
        "known_type_only": res_known,
        "grid_cells": len(grid["features"]),
    }
    (ROOT / "analysis" / "results.json").write_text(json.dumps(results, indent=2, ensure_ascii=False), encoding="utf8")

    (ROOT / "docs").mkdir(exist_ok=True)
    draw_figure(area, fac, grid, ROOT / "docs" / "health_access_map.png")
    print(json.dumps(results, indent=2, ensure_ascii=False))


if __name__ == "__main__":
    main()
