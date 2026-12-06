# Douala infrastructure map and health-access analysis

A web map of public infrastructure in the Douala urban area (Cameroon), with a population-weighted analysis of **how far people live from the nearest functional health facility**.

![Map overview](docs/screenshots/map-overview.png)

Independent GIS project by Marcelle Tandah. It is not an official publication of the Communauté Urbaine de Douala (CUD), although the header uses the CUD logo.

## The problem

Douala has about 3.8 million inhabitants (WorldPop estimate for the Wouri department), and the data a planner would need to ask "who is far from care?" is hard to use:

- Infrastructure points sit in separate files, many of them national in scope. The health file covers the whole country, and the school file has more than 12,000 points across Cameroon.
- The main facility survey (MINTP / INS, GPS) dates from 2012.
- Nothing in the repository's data links facilities to the people living around them, so a map of dots cannot show which neighbourhoods are underserved.

## What this repository does

1. **Web map.** 28 thematic layers in 14 categories (health, education, culture, sport, banking, transport, tourism, religion, commerce, administration, public spaces, security, funerary), clustered, searchable and filterable, with attribute popups. Built with Leaflet and Bootstrap on top of [BootLeaf](https://github.com/iag-geo/bootleaf).
   Layers have English names and are grouped by theme; the heavy national layers are off by default so the map opens quickly.
2. **Health-access analysis.** For every populated 100 m pixel in the Wouri department, the distance to the nearest functional health facility, summed by distance band and aggregated into 500 m cells. The result is a layer on the map and a reproducible script ([analysis/health_access.py](analysis/health_access.py)).

![Layer panel](docs/screenshots/layers-panel.png)

![Health-access layer](docs/screenshots/health-access-layer.png)

Clicking a cell gives its estimated population and distance:

![Cell popup](docs/screenshots/health-access-popup.png)

## Results

Study area: Wouri department. Population: 3,843,693 (WorldPop 2020, 100 m, building-constrained). Distances are straight-line.

The analysis was run twice because the facility data is the weakest input. 115 of the 216 facilities are recorded with type `Autre` or `NC` (not classified), so the second run keeps only the 101 facilities whose type is known.

| Distance to nearest facility | All 216 functional facilities | 101 facilities of known type |
|---|---|---|
| 0–500 m | 1,820,284 (47.4%) | 1,167,278 (30.4%) |
| 500 m – 1 km | 1,217,297 (31.7%) | 1,337,804 (34.8%) |
| 1–2 km | 651,848 (17.0%) | 1,043,221 (27.1%) |
| more than 2 km | 154,264 (4.0%) | 295,390 (7.7%) |
| **More than 1 km** | **806,112 (21.0%)** | **1,338,610 (34.8%)** |
| Mean distance, population-weighted | 732 m | 967 m |
| Residents per facility | 17,795 | 38,056 |

What this shows:

- Distance alone is not the main problem in the dense centre. About half of residents are within 500 m of a facility when every functional facility counts.
- The gaps are at the edges of the built-up area. The cells more than 2 km from a facility cluster along the north-eastern and south-eastern margins (see the figure below).
- The share of residents more than 1 km away moves from 21% to 35% depending on how unclassified facilities are treated. Better facility data (type, status, capacity) would change the answer more than a better distance model would.

![Static figure](docs/health_access_map.png)

## Method

1. Take the Wouri polygon from `data/departementAll.geojson` as the study area.
2. Keep INS facilities whose `SITUATION` is `Fonctionnel`, add OpenStreetMap clinics, and drop an OSM clinic that lies within 150 m of an INS record (treated as the same site).
3. Read the WorldPop raster, clip it to the study area and turn each populated pixel into a point.
4. Project everything to UTM 32N (EPSG:32632) and find each pixel's nearest facility with a k-d tree.
5. Sum population by distance band, and aggregate to 500 m cells (population-weighted mean distance per cell) for the map layer.

To reproduce:

```bash
pip install -r analysis/requirements.txt
python analysis/health_access.py      # downloads the 17 MB WorldPop raster on first run
```

It rewrites `data/health_access_grid.geojson`, `analysis/results.json` and `docs/health_access_map.png`.

## Limitations

- **Straight-line distance, not travel time.** Rivers, the Wouri estuary, bridges, flooding and traffic make real journeys longer, so the gaps are probably understated.
- **Old facility data.** The INS survey was collected in 2012 and "functional" refers to that date. Facilities opened or closed since then are not reflected.
- **Private facilities are probably undercounted.** The OSM clinic layer has only 16 sites after de-duplication.
- **Modelled population.** WorldPop is an estimate distributed over buildings, not a census count.
- **Study area is a proxy.** The Wouri department stands in for the urban area. It also covers parts of the estuary, which is why a few isolated cells appear west of the city.
- **No capacity.** A facility with two beds counts the same as a district hospital.
- **The department file declares EPSG:4034 but its values are plain longitude/latitude**, so the script treats them as WGS84 degrees.

The output is a screening indicator to decide where to look more closely. It is not a basis for placing a facility without field verification.

## The "Report an issue" forms

The three report forms (criminal act or violence, vehicle obstruction, natural disaster) are an interface prototype. No server receives what is typed. Each form says so and blocks submission, so no one believes a report was sent. The disaster form includes a map where the user can pin the exact location.

![Report form](docs/screenshots/report-form.png)

![Disaster form with location picker](docs/screenshots/report-form-disaster.png)

## Run the map locally

```bash
python -m http.server 8000
# open http://localhost:8000
```

The page loads Leaflet, Bootstrap and the base maps from CDNs, so it needs an internet connection.

## Repository layout

| Path | Content |
|---|---|
| `index.html`, `style.css`, `custom.js` | Page, styles, and custom code (health-access layer, form notice) |
| `config.js` | Map centre, layers, popups, layer groups |
| `data/` | GeoJSON layers, plus `health_access_grid.geojson` produced by the analysis |
| `analysis/` | `health_access.py`, `requirements.txt`, `results.json` |
| `docs/` | Figures, screenshots, and the original BootLeaf README (`BOOTLEAF-README.md`) |
| `src/` | BootLeaf core and plugins (upstream code) |
| `check/` | BootLeaf configuration checker (upstream code) |

## Data sources

| Data | Source | Licence / terms |
|---|---|---|
| Health, education, administrative, economic, cultural and sports points; department boundaries | MINTP / INS GPS survey (2012), as included in this repository | Original terms not documented here |
| Clinics, banks, stadiums, hotels, markets, parks, police and other OSM layers | © OpenStreetMap contributors | [ODbL](https://www.openstreetmap.org/copyright) |
| Population | [WorldPop](https://www.worldpop.org), constrained individual country dataset, Cameroon 2020, 100 m | CC BY 4.0 |

## History

- **August 2024:** first version of the map, with the layers, configuration and report-form interface.
- **December 2026 (update 1):** health-access analysis and layer, scoped the map view to Douala, replaced the template About text, clarified the report forms, removed unused template files (`update.py` and a New York museums file), and wrote this README.
- **December 2026 (update 2):** redesigned the interface (new header, theme, layer panel, popups and report forms), translated all labels and layer names to English, made the layout work on phones, and fixed the disaster-form map failing to open a second time.

## Credits

Built on [BootLeaf](https://github.com/iag-geo/bootleaf) by iag-geo, an update of the original [BootLeaf](https://github.com/bmcbride/bootleaf) by Bryan McBride. Mapping libraries: Leaflet, Bootstrap, Esri-Leaflet and the plugins in `src/plugins/`. Please refer to the upstream repositories for their licences.
