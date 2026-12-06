var config = {
	"requireArcGISLogin": false, // Does the user need to log in to ArcGIS Online or ArcGIS Server?
	"tokenUrl": 'https://www.arcgis.com/sharing/generateToken', // ArcGIS token generation URL

	"title": "Douala Infrastructure Map",
	"start": {
		"maxZoom": 16,
		// "center": [38.203,-99.799],
		// "center": [4.05,9.7],
		"center":[4.0358996,9.6594035],
		"zoom": 12,
		"attributionControl": true,
		"zoomControl": false
	},
	"about": {
		"title": "About the Douala Infrastructure Map",
		"contents": "<p>Web map of public infrastructure in the Douala urban area (health, education, culture, sport, banking, transport, commerce) with a <strong>health-access layer</strong> showing how far people live from the nearest functional health facility.</p><p><strong>Sources:</strong> MINTP / INS GPS survey (2012), OpenStreetMap contributors (ODbL), WorldPop 2020 (CC BY 4.0).</p><p><strong>Limits:</strong> straight-line distances, 2012 facility data, modelled population. A screening tool, not a travel-time model.</p><p>Built on <a href='https://github.com/iag-geo/bootleaf'>BootLeaf</a> (Leaflet + Bootstrap). Details: <a href='https://github.com/Tandah-Marcelle/CUD-INFRASTRUCTURES-CMR'>project README</a>.</p>"
	},
	"controls": {
		"zoom": {
			"position": "topleft"
		},
		"leafletGeocoder": {
			//https://github.com/perliedman/leaflet-control-geocoder
			"collapsed": false,
			"position": "topleft",
			"placeholder": "Search for a location",
			"type": "OpenStreetMap", // OpenStreetMap, Google, ArcGIS
			//"suffix": "Australia", // optional keyword to append to every search
			//"key": "AIzaS....sbW_E", // when using the Google geocoder, include your Google Maps API key (https://developers.google.com/maps/documentation/geocoding/start#get-a-key)
		},
		
		"TOC": {
			//https://leafletjs.com/reference-1.0.2.html#control-layers-option
			"collapsed": true,
			"uncategorisedLabel": "Layers",
			"position": "topright",
			"toggleAll": true,
	
		},



		"history": {
			"position": "bottomleft"
		},
		"bookmarks": {
			"position": "bottomright",
			"places": [
				{
				"latlng": [
					4.0511, 9.7085
				],
				"zoom": 13,
				"name": "Douala centre",
				"id": "a148fa354ba3",
				"editable": true,
				"removable": true
				}
			]
		}
	},

	"activeTool": null, // options are identify/coordinates/queryWidget
	"basemaps": ['esriGray', 'esriDarkGray', 'esriStreets', 'OpenStreetMap', "Aerial"],
	"bing_key": "enter your Bing Maps key",
	"mapboxKey": "enter your MapBox key",
	// "defaultIcon": {
	// 	"imagePath": "https://leafletjs.com/examples/custom-icons/",
	// 	"iconUrl": "leaf-green.png",
	// 	"shadowUrl": "leaf-shadow.png",
	// 	"iconSize":     [38, 95],
	// 		"shadowSize":   [50, 64],
	// 		"iconAnchor":   [22, 94],
	// 		"shadowAnchor": [4, 62],
	// 		"popupAnchor":  [-3, -76]
	// },
	"tocCategories": [
		{
			"name": "Health",
			"collapsed": false,
			"layers": ["etablissementSanitaire","sante","pharmacy","clinic"]
		},

		{
			"name": "Education",
						"collapsed": false,

			"layers": ["etablissementScholairesAll","universite_institut"]
		},

		{
			"name": "Culture",
			"layers": ["infraCulturelle","arts_centre","attraction","chefferieAll"]
		},

		{
			"name": "Sports",
			"layers": ["infraSportives","stades","autre_stade"]
		},

		{
			"name": "Economic and administrative",
			"layers": ["infraEconomique","infraAdminAll"]
		},

		{
			"name": "Banking",
			"layers": ["bank_distincts","banques"]
		},

		{
			"name": "Transport",
			"layers": ["careffour_rond_points","point_interest","station_services"]
		},

		{
			"name": "Tourism",
			"layers": ["hotel"]
		},

		{
			"name": "Religion",
			"layers": ["infra_religieuses"]
		},

		{
			"name": "Commerce",
			"layers": ["marches","supermarket"]
		},

		{
			"name": "Administration",
			"layers": ["mairies_douala"]
		},

		{
			"name": "Public spaces",
			"layers": ["parks"]
		},

		{
			"name": "Security",
			"layers": ["sevice_police"]
		},

		{
			"name": "Funerary",
			"layers": ["cimetiaire"]
		},


		// {
		// 	"name": "GeoJSON layers",
		// 	"layers": ["chefferieAll","etablissementSanitaire","etablissementScholaireAll","infraAdminAll","infaCulturelle","infraEconomique","infraSportives","sante"]
		// },
		
	],
	"projections": [
		{4269: '+proj=longlat +ellps=GRS80 +datum=NAD83 +no_defs '}
	],
	"highlightStyle": {
		"weight": 2,
		"opacity": 1,
		"color": 'white',
		"dashArray": '3',
		"fillOpacity": 0.5,
		"fillColor": '#E31A1C',
		"stroke": true
	},
	"layers": [
	

{
    "id": "chefferieAll",
	"name": "Traditional chiefdoms (national)",
    "type": "geoJSON",
    "cluster": true,
    "showCoverageOnHover": false,
    "minZoom": 12,
    "url": "./data/chefferieAll.geojson",
    "style": {
        "stroke": true,
        "fillColor": "#00FFFF",
        "fillOpacity": 0.5,
        "radius": 10,
        "weight": 0.5,
        "opacity": 1,
        "color": '#FF0000'
    },
    "icon": {
        "iconUrl": "./img/chefferie.jpeg",
        "iconSize": [24, 28]
    },
    "visible": false,
    "popup": {
        "fields": [
            {"name": "NOM", "alias": "Name"},
            {"name": "NOMLONG", "alias": "Long Name"},
            {"name": "DATE", "alias": "Date"},
            {"name": "ORIGINE", "alias": "Origin"}
        ]
    },
    "queryWidget": {
        "queries": [
            {"name": "NOM", "alias": "Name", "defaultOperator": "starts with"},
            {"name": "TYPE", "alias": "Type", "type": "numeric"},
            {"name": "DATE", "alias": "Date", "type": "date"},
						{"name": "NOMLONG", "alias": "Long Name"}
        ],
        "outFields": [
            {"name": "NOM", "alias": "Name"},
            {"name": "NOMLONG", "alias": "Long Name"},
            {"name": "DATE", "alias": "Date"},
            {"name": "ORIGINE", "alias": "Origin"}
        ]
    },
    "filters": [
        {"name": "NOM", "alias": "Name", "type": "text"},
        {"name": "TYPE", "alias": "Type", "type": "numeric"},
        {"name": "DATE", "alias": "Date", "type": "date"}
    ]
},



{
	"id": "etablissementSanitaire",
	"name": "Health facilities (INS survey)",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/etablissementSanitaire.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#00FFFF",
			"fillOpacity": 0.5,
			"radius": 10,
			"weight": 0.5,
			"opacity": 1,
			"color": "#FF0000"
	},
	"icon": {
			"iconUrl": "./img/hospital.jpeg", 
			"iconSize": [24, 28]
	},
	"visible": true,
	"popup": {
			"fields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE_LEVE", "alias": "Date of Survey"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "NOM", "alias": "Name", "defaultOperator": "starts with"},
					{"name": "TYPE", "alias": "Type", "type": "text"},
					{"name": "SITUATION", "alias": "Situation", "type": "text"},
					{"name": "DATE_LEVE", "alias": "Date of Survey", "type": "date"}
			],
			"outFields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE_LEVE", "alias": "Date of Survey"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"filters": [
			{"name": "NOM", "alias": "Name", "type": "text"},
			{"name": "TYPE", "alias": "Type", "type": "text"},
			{"name": "SITUATION", "alias": "Situation", "type": "text"},
			{"name": "DATE_LEVE", "alias": "Date of Survey", "type": "date"}
	]
},


{
	"id": "etablissementScholairesAll",
	"name": "Schools (INS survey)",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/etablissementScholairesAll.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#00FFFF",
			"fillOpacity": 0.5,
			"radius": 10,
			"weight": 0.5,
			"opacity": 1,
			"color": "#FF0000"
	},
	"icon": {
			"iconUrl": "./img/school.png",  
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "STATUT", "alias": "Status"},
					{"name": "NIVEAU", "alias": "Level"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE_LEVE", "alias": "Date of Survey"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "NOM", "alias": "Name", "defaultOperator": "starts with"},
					{"name": "STATUT", "alias": "Status", "type": "text"},
					{"name": "NIVEAU", "alias": "Level", "type": "text"},
					{"name": "SITUATION", "alias": "Situation", "type": "text"},
					{"name": "DATE_LEVE", "alias": "Date of Survey", "type": "date"}
			],
			"outFields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "STATUT", "alias": "Status"},
					{"name": "NIVEAU", "alias": "Level"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE_LEVE", "alias": "Date of Survey"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"filters": [
			{"name": "NOM", "alias": "Name", "type": "text"},
			{"name": "STATUT", "alias": "Status", "type": "text"},
			{"name": "NIVEAU", "alias": "Level", "type": "text"},
			{"name": "SITUATION", "alias": "Situation", "type": "text"},
			{"name": "DATE_LEVE", "alias": "Date of Survey", "type": "date"}
	]
},



{
	"id": "infraAdminAll",
	"name": "Administrative buildings",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/infraAdminAll.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#00FFFF",
			"fillOpacity": 0.5,
			"radius": 10,
			"weight": 0.5,
			"opacity": 1,
			"color": "#FF0000"
	},
	"icon": {
			"iconUrl": "./img/infrastructure.jpeg",  
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE_LEVE", "alias": "Date of Survey"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "NOM", "alias": "Name", "defaultOperator": "starts with"},
					{"name": "TYPE", "alias": "Type", "type": "text"},
					{"name": "SITUATION", "alias": "Situation", "type": "text"},
					{"name": "DATE_LEVE", "alias": "Date of Survey", "type": "date"}
			],
			"outFields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE_LEVE", "alias": "Date of Survey"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"filters": [
			{"name": "NOM", "alias": "Name", "type": "text"},
			{"name": "TYPE", "alias": "Type", "type": "text"},
			{"name": "SITUATION", "alias": "Situation", "type": "text"},
			{"name": "DATE_LEVE", "alias": "Date of Survey", "type": "date"}
	]
},


{
	"id": "infraCulturelle",
	"name": "Cultural sites",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/infraCulturelle.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#00FFFF",
			"fillOpacity": 0.5,
			"radius": 10,
			"weight": 0.5,
			"opacity": 1,
			"color": "#FF0000"
	},
	"icon": {
			"iconUrl": "./img/infrastructure.jpeg",  
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATEMAJ", "alias": "Date of Last Update"},
					{"name": "DATE_COLLE", "alias": "Date Collected"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "NOM", "alias": "Name", "defaultOperator": "starts with"},
					{"name": "TYPE", "alias": "Type", "type": "text"},
					{"name": "SITUATION", "alias": "Situation", "type": "text"},
					{"name": "DATEMAJ", "alias": "Date of Last Update", "type": "date"},
					{"name": "DATE_COLLE", "alias": "Date Collected", "type": "date"}
			],
			"outFields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATEMAJ", "alias": "Date of Last Update"},
					{"name": "DATE_COLLE", "alias": "Date Collected"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"filters": [
			{"name": "NOM", "alias": "Name", "type": "text"},
			{"name": "TYPE", "alias": "Type", "type": "text"},
			{"name": "SITUATION", "alias": "Situation", "type": "text"},
			{"name": "DATEMAJ", "alias": "Date of Last Update", "type": "date"},
			{"name": "DATE_COLLE", "alias": "Date Collected", "type": "date"}
	]
},


{
	"id": "infraEconomique",
	"name": "Economic infrastructure",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/infraEconomique.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FFFF00",  
			"fillOpacity": 0.5,
			"radius": 10,
			"weight": 0.5,
			"opacity": 1,
			"color": "#FF0000"
	},
	"icon": {
			"iconUrl": "./img/economic_infrastructure.png", 
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE", "alias": "Date"},
					{"name": "DATE_LEVE", "alias": "Date Collected"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "NOM", "alias": "Name", "defaultOperator": "starts with"},
					{"name": "TYPE", "alias": "Type", "type": "text"},
					{"name": "SITUATION", "alias": "Situation", "type": "text"},
					{"name": "DATE", "alias": "Date", "type": "date"},
					{"name": "DATE_LEVE", "alias": "Date Collected", "type": "date"}
			],
			"outFields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE", "alias": "Date"},
					{"name": "DATE_LEVE", "alias": "Date Collected"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"filters": [
			{"name": "NOM", "alias": "Name", "type": "text"},
			{"name": "TYPE", "alias": "Type", "type": "text"},
			{"name": "SITUATION", "alias": "Situation", "type": "text"},
			{"name": "DATE", "alias": "Date", "type": "date"},
			{"name": "DATE_LEVE", "alias": "Date Collected", "type": "date"}
	]
},


{
	"id": "infraSportives",
	"name": "Sports facilities (INS survey)",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/infraSportives.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#00FF00",  
			"fillOpacity": 0.5,
			"radius": 10,
			"weight": 0.5,
			"opacity": 1,
			"color": "#0000FF"
	},
	"icon": {
			"iconUrl": "./img/sports_infrastructure.jpeg",  
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE", "alias": "Date"},
					{"name": "DATE_COLLE", "alias": "Date Collected"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "NOM", "alias": "Name", "defaultOperator": "starts with"},
					{"name": "TYPE", "alias": "Type", "type": "text"},
					{"name": "SITUATION", "alias": "Situation", "type": "text"},
					{"name": "DATE", "alias": "Date", "type": "date"},
					{"name": "DATE_COLLE", "alias": "Date Collected", "type": "date"}
			],
			"outFields": [
					{"name": "NOM", "alias": "Name"},
					{"name": "TYPE", "alias": "Type"},
					{"name": "SITUATION", "alias": "Situation"},
					{"name": "DATE", "alias": "Date"},
					{"name": "DATE_COLLE", "alias": "Date Collected"},
					{"name": "CHEMIN_PHO", "alias": "Photo Path"}
			]
	},
	"filters": [
			{"name": "NOM", "alias": "Name", "type": "text"},
			{"name": "TYPE", "alias": "Type", "type": "text"},
			{"name": "SITUATION", "alias": "Situation", "type": "text"},
			{"name": "DATE", "alias": "Date", "type": "date"},
			{"name": "DATE_COLLE", "alias": "Date Collected", "type": "date"}
	]
},

{
	"id": "sante",
	"name": "Health centres (detailed survey)",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/sante.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FF4500",  
			"fillOpacity": 0.5,
			"radius": 10,
			"weight": 0.5,
			"opacity": 1,
			"color": "#8B0000"
	},
	"icon": {
			"iconUrl": "./img/health_facility.jpeg",  
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "Nom_centre", "alias": "Center Name"},
					{"name": "Nom_region", "alias": "Region Name"},
					{"name": "Nom_depart", "alias": "Department Name"},
					{"name": "Nom_arrond", "alias": "Arrondissement Name"},
					{"name": "statut_cen", "alias": "Center Status"},
					{"name": "nombre_med", "alias": "Number of Doctors"},
					{"name": "nombre_ide", "alias": "Number of Nurses"},
					{"name": "nombre_ib", "alias": "Number of Beds"},
					{"name": "nombre_lit", "alias": "Number of Lit"},
					{"name": "OUI_NON_ma", "alias": "Maternity Available"},
					{"name": "OUI_NON_ph", "alias": "Pharmacy Available"},
					{"name": "OUI_NON_po", "alias": "Potable Water"},
					{"name": "OUI_NON_re", "alias": "Electricity"},
					{"name": "Annee_real", "alias": "Year of Establishment"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "Nom_centre", "alias": "Center Name", "defaultOperator": "starts with"},
					{"name": "Nom_region", "alias": "Region Name", "type": "text"},
					{"name": "Nom_depart", "alias": "Department Name", "type": "text"},
					{"name": "Nom_arrond", "alias": "Arrondissement Name", "type": "text"},
					{"name": "statut_cen", "alias": "Center Status", "type": "text"},
					{"name": "nombre_med", "alias": "Number of Doctors", "type": "number"},
					{"name": "nombre_ide", "alias": "Number of Nurses", "type": "number"}
			],
			"outFields": [
					{"name": "Nom_centre", "alias": "Center Name"},
					{"name": "Nom_region", "alias": "Region Name"},
					{"name": "Nom_depart", "alias": "Department Name"},
					{"name": "Nom_arrond", "alias": "Arrondissement Name"},
					{"name": "statut_cen", "alias": "Center Status"},
					{"name": "nombre_med", "alias": "Number of Doctors"},
					{"name": "nombre_ide", "alias": "Number of Nurses"},
					{"name": "nombre_ib", "alias": "Number of Beds"},
					{"name": "nombre_lit", "alias": "Number of Lit"},
					{"name": "OUI_NON_ma", "alias": "Maternity Available"},
					{"name": "OUI_NON_ph", "alias": "Pharmacy Available"}
			]
	},
	"filters": [
			{"name": "Nom_region", "alias": "Region Name", "type": "text"},
			{"name": "Nom_depart", "alias": "Department Name", "type": "text"},
			{"name": "Nom_arrond", "alias": "Arrondissement Name", "type": "text"},
			{"name": "statut_cen", "alias": "Center Status", "type": "text"},
			{"name": "nombre_med", "alias": "Number of Doctors", "type": "number"},
			{"name": "nombre_ide", "alias": "Number of Nurses", "type": "number"}
	]
},


{
	"id": "pharmacy",
	"name": "Pharmacies",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/pharmacy.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#00FF00",
			"fillOpacity": 0.5,
			"radius": 8,
			"weight": 1,
			"opacity": 1,
			"color": "#008000"
	},
	"icon": {
			"iconUrl": "./img/health_facility.jpeg",
			"iconSize": [24, 28]
	},
	"visible": true,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Pharmacy Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Pharmacy Name", "defaultOperator": "starts with"},
					{"name": "fclass", "alias": "Category", "type": "text"},
					{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
			],
			"outFields": [
					{"name": "name", "alias": "Pharmacy Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Pharmacy Name", "type": "text"},
			{"name": "fclass", "alias": "Category", "type": "text"},
			{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
	]
},

{
	"id": "clinic",
	"name": "Clinics (OSM)",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/clinic.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FFB6C1",
			"fillOpacity": 0.5,
			"radius": 8,
			"weight": 1,
			"opacity": 1,
			"color": "#FF69B4"
	},
	"icon": {
			"iconUrl": "./img/health_facility.jpeg",
			"iconSize": [24, 28]
	},
	"visible": true,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Clinic Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Clinic Name", "defaultOperator": "starts with"},
					{"name": "fclass", "alias": "Category", "type": "text"},
					{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
			],
			"outFields": [
					{"name": "name", "alias": "Clinic Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Clinic Name", "type": "text"},
			{"name": "fclass", "alias": "Category", "type": "text"},
			{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
	]
},

{
	"id": "arts_centre",
	"name": "Arts centres",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/arts_centre.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FFD700",
			"fillOpacity": 0.5,
			"radius": 8,
			"weight": 1,
			"opacity": 1,
			"color": "#FFA500"
	},
	"icon": {
			"iconUrl": "./img/chefferie.jpeg",
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Arts Centre Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Arts Centre Name", "defaultOperator": "starts with"},
					{"name": "fclass", "alias": "Category", "type": "text"},
					{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
			],
			"outFields": [
					{"name": "name", "alias": "Arts Centre Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Arts Centre Name", "type": "text"},
			{"name": "fclass", "alias": "Category", "type": "text"},
			{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
	]
},

{
	"id": "attraction",
	"name": "Tourist attractions",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/attraction.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FF4500",
			"fillOpacity": 0.6,
			"radius": 8,
			"weight": 1,
			"opacity": 1,
			"color": "#DC143C"
	},
	"icon": {
			"iconUrl": "./img/parks.jpeg",
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Attraction Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Attraction Name", "defaultOperator": "starts with"},
					{"name": "fclass", "alias": "Category", "type": "text"},
					{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
			],
			"outFields": [
					{"name": "name", "alias": "Attraction Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Attraction Name", "type": "text"},
			{"name": "fclass", "alias": "Category", "type": "text"},
			{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
	]
},

{
	"id": "autre_stade",
	"name": "Pitches and other sports grounds",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/autre_stade.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#1E90FF",
			"fillOpacity": 0.6,
			"radius": 8,
			"weight": 1,
			"opacity": 1,
			"color": "#4682B4"
	},
	"icon": {
			"iconUrl": "./img/stade.jpeg",
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Stadium Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Stadium Name", "defaultOperator": "starts with"},
					{"name": "fclass", "alias": "Category", "type": "text"},
					{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
			],
			"outFields": [
					{"name": "name", "alias": "Stadium Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Stadium Name", "type": "text"},
			{"name": "fclass", "alias": "Category", "type": "text"},
			{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
	]
},

{
	"id": "bank_distincts",
	"name": "Bank premises (areas)",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/bank_distincts.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#32CD32",
			"fillOpacity": 0.6,
			"radius": 8,
			"weight": 1,
			"opacity": 1,
			"color": "#228B22"
	},
	"icon": {
			"iconUrl": "./img/banque.jpeg",
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Bank Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Bank Name", "defaultOperator": "starts with"},
					{"name": "fclass", "alias": "Category", "type": "text"},
					{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
			],
			"outFields": [
					{"name": "name", "alias": "Bank Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Bank Name", "type": "text"},
			{"name": "fclass", "alias": "Category", "type": "text"},
			{"name": "osm_id", "alias": "OSM ID", "type": "numeric"}
	]
},

{
	"id": "banques",
	"name": "Banks (points)",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/banques.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FF4500",
			"fillOpacity": 0.6,
			"radius": 8,
			"weight": 1,
			"opacity": 1,
			"color": "#B22222"
	},
	"icon": {
			"iconUrl": "./img/banque.jpeg",
			"iconSize": [24, 28]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Bank Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "distance", "alias": "Distance"},
					{"name": "angle", "alias": "Angle"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Bank Name", "defaultOperator": "starts with"},
					{"name": "fclass", "alias": "Category", "type": "text"},
					{"name": "distance", "alias": "Distance", "type": "numeric"},
					{"name": "angle", "alias": "Angle", "type": "numeric"}
			],
			"outFields": [
					{"name": "name", "alias": "Bank Name"},
					{"name": "fclass", "alias": "Category"},
					{"name": "distance", "alias": "Distance"},
					{"name": "angle", "alias": "Angle"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Bank Name", "type": "text"},
			{"name": "fclass", "alias": "Category", "type": "text"},
			{"name": "distance", "alias": "Distance", "type": "numeric"},
			{"name": "angle", "alias": "Angle", "type": "numeric"}
	]
},

{
	"id": "careffour_rond_points",
	"name": "Junctions and roundabouts",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 10,
	"url": "./data/careffour_rond_points.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FFD700",
			"fillOpacity": 0.8,
			"radius": 10,
			"weight": 2,
			"opacity": 1,
			"color": "#DAA520"
	},
	"icon": {
			"iconUrl": "./img/route.jpeg",
			"iconSize": [26, 30]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Roundabout/Carrefour Name"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Roundabout/Carrefour Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Roundabout/Carrefour Name"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Roundabout/Carrefour Name", "type": "text"}
	]
},

{
	"id": "cimetiaire",
	"name": "Cemeteries",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 10,
	"url": "./data/cimetiaire.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#A9A9A9",
			"fillOpacity": 0.6,
			"weight": 2,
			"opacity": 1,
			"color": "#696969"
	},
	"icon": {
			"iconUrl": "./img/cimetiaire.jpeg",
			"iconSize": [26, 30]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Cemetery Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Cemetery Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Cemetery Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"filters": [
			{"name": "fclass", "alias": "Type", "type": "text"}
	]
},

{
	"id": "hotel",
	"name": "Hotels",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/hotel.geojson",
	"style": {
			"stroke": true,
			"fillColor": "#FFD700",
			"fillOpacity": 0.7,
			"weight": 2,
			"opacity": 1,
			"color": "#FFD700"
	},
	"icon": {
			"iconUrl": "./img/hotel.jpeg",
			"iconSize": [30, 30]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Hotel Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Hotel Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Hotel Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"filters": [
			{"name": "fclass", "alias": "Type", "type": "text"}
	]
},

{
	"id": "infra_religieuses",
	"name": "Places of worship",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/infra_religieuses.geojson",
	"style": {
			"stroke": false,
			"fillColor": "#8A2BE2",
			"fillOpacity": 0.7,
			"weight": 2,
			"opacity": 1,
			"color": "#8A2BE2"
	},
	"icon": {
			"iconUrl": "./img/eglise.jpeg",
			"iconSize": [30, 30]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"filters": [
			{"name": "fclass", "alias": "Type", "type": "text"}
	]
},

{
	"id": "mairies_douala",
	"name": "Town halls",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/infra_religieuses.geojson",
	"style": {
			"stroke": false,
			"fillColor": "#8A2BE2",
			"fillOpacity": 0.7,
			"weight": 2,
			"opacity": 1,
			"color": "#8A2BE2"
	},
	"icon": {
			"iconUrl": "./img/mairies.jpeg",
			"iconSize": [30, 30]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Name"},
					{"name": "fclass", "alias": "Type"}
			]
	},
	"filters": [
			{"name": "fclass", "alias": "Type", "type": "text"}
	]
},

{
	"id": "marches",
	"name": "Markets",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/marches.geojson",
	"style": {
			"stroke": true,
			"color": "#FF4500",
			"weight": 2,
			"opacity": 0.8,
			"fillColor": "#FFA07A",
			"fillOpacity": 0.5
	},
	"icon": {
			"iconUrl": "./img/market.jpeg",
			"iconSize": [30, 30]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Market Name"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Market Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Market Name"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Market Name", "type": "text"}
	]
},

{
	"id": "parks",
	"name": "Parks",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/parks.geojson",
	"style": {
			"stroke": true,
			"color": "#228B22",
			"weight": 2,
			"opacity": 0.8,
			"fillColor": "#98FB98",
			"fillOpacity": 0.5
	},
	"icon": {
			"iconUrl": "./img/parks.jpeg",
			"iconSize": [30, 30]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Park Name"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Park Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Park Name"},
					{"name": "osm_id", "alias": "OSM ID"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Park Name", "type": "text"}
	]
},

{
	"id": "point_interest",
	"name": "Points of interest",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/point_interest.geojson",
	"style": {
			"stroke": false,
			"color": "#FF4500",
			"weight": 1,
			"opacity": 0.8,
			"fillColor": "#FFD700",
			"fillOpacity": 0.8
	},
	"icon": {
			"iconUrl": "./img/route.jpeg",
			"iconSize": [24, 24]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Point of Interest"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Point of Interest Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Point of Interest"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Point of Interest Name", "type": "text"}
	]
},

{
	"id": "sevice_police",
	"name": "Police services",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/sevice_police.geojson",
	"style": {
			"stroke": false,
			"color": "#0000FF",
			"weight": 1,
			"opacity": 0.8,
			"fillColor": "#ADD8E6",
			"fillOpacity": 0.8
	},
	"icon": {
			"iconUrl": "./img/police.jpeg",
			"iconSize": [24, 24]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Service Police"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Service Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Service Name"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Service Name", "type": "text"}
	]
},

{
	"id": "stades",
	"name": "Stadiums",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/stades.geojson",
	"style": {
			"stroke": true,
			"color": "#FF5733",
			"weight": 2,
			"opacity": 0.8,
			"fillColor": "#FFC300",
			"fillOpacity": 0.4
	},
	"icon": {
			"iconUrl": "./img/stade.jpeg",
			"iconSize": [24, 24]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Stadium Name"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Stadium Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Stadium Name"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Stadium Name", "type": "text"}
	]
},

{
	"id": "station_services",
	"name": "Petrol stations",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 12,
	"url": "./data/stations_services.geojson",
	"style": {
			"stroke": true,
			"color": "#00BFFF",
			"weight": 2,
			"opacity": 0.8,
			"fillColor": "#87CEFA",
			"fillOpacity": 0.5
	},
	"icon": {
			"iconUrl": "./img/station.jpeg",
			"iconSize": [24, 24]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Service Name"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Service Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Service Name"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Service Name", "type": "text"}
	]
},

{
	"id": "supermarket",
	"name": "Supermarkets",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 14,
	"url": "./data/supermarket.geojson",
	"style": {
			"stroke": true,
			"color": "#FF6347",
			"weight": 2,
			"opacity": 0.8,
			"fillColor": "#FFA07A",
			"fillOpacity": 0.6
	},
	"icon": {
			"iconUrl": "./img/market.jpeg",
			"iconSize": [24, 24]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "Supermarket Name"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "Supermarket Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "Supermarket Name"}
			]
	},
	"filters": [
			{"name": "name", "alias": "Supermarket Name", "type": "text"}
	]
},

{
	"id": "universite_institut",
	"name": "Universities and institutes",
	"type": "geoJSON",
	"cluster": true,
	"showCoverageOnHover": false,
	"minZoom": 14,
	"url": "./data/universite_institut.geojson",
	"style": {
			"stroke": true,
			"color": "#1E90FF",
			"weight": 2,
			"opacity": 0.8,
			"fillColor": "#ADD8E6",
			"fillOpacity": 0.6
	},
	"icon": {
			"iconUrl": "./img/school.png",
			"iconSize": [24, 24]
	},
	"visible": false,
	"popup": {
			"fields": [
					{"name": "name", "alias": "University/Institute Name"}
			]
	},
	"queryWidget": {
			"queries": [
					{"name": "name", "alias": "University/Institute Name", "defaultOperator": "starts with"}
			],
			"outFields": [
					{"name": "name", "alias": "University/Institute Name"}
			]
	},
	"filters": [
			{"name": "name", "alias": "University/Institute Name", "type": "text"}
	]
}


























		// {
		// 	"id": "cities",
		// 	"name": "US cities (feature)",
		// 	"type": "agsFeatureLayer",
		// 	"cluster": true,
		// 	"showCoverageOnHover": false,
		// 	"removeOutsideVisibleBounds": true,
		// 	"url": "http://sampleserver6.arcgisonline.com/arcgis/rest/services/USA/MapServer/0",
		// 	"popup": true,
		// 	"tooltipField": "areaname",
		// 	"outFields": [
		// 		{"name": "areaname", "alias": "Name"},
		// 		{"name": "st", "alias": "State"},
		// 		{"name": "pop2000", "alias": "Population"},
		// 		{"name": "class", "alias": "Class"},
		// 		{"name": "objectid"}
		// 	],
		// 	"visible": true,
		// 	"queryWidget": {
		// 		"queries" : [
		// 			{"name": "areaname", "alias": "Name", "defaultOperator": "starts with"},
		// 			{"name": "pop2000", "alias": "Population", "type": "numeric"},
		// 			{"name": "capital", "alias": "Capital", "type": "boolean"}
		// 		],
		// 		"outFields": [
		// 			{"name": "areaname", "alias": "Name"},
		// 			{"name": "st", "alias": "State"},
		// 			{"name": "pop2000", "alias": "Population"},
		// 			{"name": "class", "alias": "Class"},
		// 			{"name": "capital", "alias": "Capital", "type": "boolean"},
		// 		]
		// 	},
		// 	"filters": [
		// 		{"name": "pop2000", "alias": "Population", "type": "numeric"},
		// 		{"name": "st", "alias": "State abbreviation"},
		// 	],
		// 	"style": {
		// 		"stroke": true,
		//     "fillColor": "#00FFFF",
		//     "fillOpacity": 0.5,
		//     "radius": 10,
		//     "weight": 0.5,
		//     "opacity": 1,
		//     "color": '#727272'
		//   },
		// },
		// {
		// 	"id": "railways",
		// 	"name": "USA Railways (feature)",
		// 	"type": "agsFeatureLayer",
		// 	"url": "https://services.arcgis.com/rOo16HdIMeOBI4Mb/ArcGIS/rest/services/USA_Rail_Network/FeatureServer/0",
		// 	"visible": false,
		// 	"minZoom": 12,
		// 	"useCors": false,
		// 	"popup": true,
		// 	"fields": ["FID","RROWNER1","RR_CLASS", "RAILROAD", "ABANDONED"],
		// 	"style": {
		// 		"stroke": true,
		//     "radius": 10,
		//     "weight": 2,
		//     "opacity": 1,
		//     "color": "#FF0000"
		//   },
		// 	"queryWidget": {
		// 		"queries" : [
		// 			{"name": "RAILROAD", "alias": "Name"}
		// 		],
		// 		"outFields": [
		// 			{"name": "RAILROAD", "alias": "Name"},
		// 			{"name": "RROWNER1", "alias": "Owner"}
		// 		],
		// 		"maxAllowableOffset": 10
		// 	}
		// },
		// {
		// 	"id": "counties",
		// 	"name": "Counties (dynamic)",
		// 	"type": "agsDynamicLayer",
		// 	"url": "https://sampleserver1.arcgisonline.com/ArcGIS/rest/services/Demographics/ESRI_Census_USA/MapServer/",
		// 	"layers": [3],
		// 	"minZoom": 6,
		// 	"format": 'png24',
		// 	"transparent": true,
		// 	//"layerDefs": {3:"POP2000 > 1000000"},
		// 	"useCors": false,
		// 	"visible": true,
		// 	"identify": {
		// 		"layerLabel": "Census counties",
		// 		"layerName": "Coarse Counties",
		// 		"primaryField": "NAME",
		// 		"outFields": [
		// 			{"name": "STATE_NAME", "alias": "State"},
		// 			{"name": "POP2007", "alias": "Population"}
		// 		],
		// 		"maxAllowableOffset": 0.001
		// 	},
		// 	"queryWidget": {
		// 		"queries" : [
		// 			{"name": "NAME", "alias": "County name"},
		// 			{"name": "STATE_NAME", "alias": "State name"},
		// 			{"name": "POP2000", "alias": "Population", "type": "numeric"}
		// 		],
		// 		"outFields": [
		// 			{"name": "NAME", "alias": "County name"},
		// 			{"name": "STATE_NAME", "alias": "State name"},
		// 			{"name": "POP2000", "alias": "Population", "thousands": true, "hidden": true}
		// 		],
		// 		"layerIndex": 3,
		// 		"maxAllowableOffset": 0.001
		// 	},
		// 	"filters": [
		// 		{"name": "POP2000", "alias": "Population", "type": "numeric"}
		// 	]
		// },
		// {
		// 	"id": "us_states",
		// 	"name": "US States, Pop > 5m (dyn)",
		// 	"type": "agsDynamicLayer",
		// 	"url": "https://sampleserver1.arcgisonline.com/ArcGIS/rest/services/Demographics/ESRI_Census_USA/MapServer/",
		// 	"layers": [5],
		// 	"format": 'png24',
		// 	"transparent": true,
		// 	// "layerDefs": {5:"POP2007 > 5000000"},
		// 	"useCors": false,
		// 	"visible": true,
		// 	"identify": {
		// 		"layerName": "states",
		// 		"primaryField": "STATE_NAME",
		// 		"outFields": [
		// 			{"name": "STATE_NAME", "alias": "State"},
		// 			{"name": "POP2007", "alias": "Population", "thousands": true},
		// 			{"name": "POP07_SQMI", "alias": "Population density", "decimals": 0}
		// 		],
		// 		"maxAllowableOffset": 0.001
		// 	},
		// 	"queryWidget": {
		// 		"queries" : [
		// 			{"name": "STATE_NAME", "alias": "State name"},
		// 			{"name": "POP2000", "alias": "Population", "type": "numeric"}
		// 		],
		// 		"outFields": [
		// 			{"name": "STATE_NAME", "alias": "State name"},
		// 			{"name": "POP2000", "alias": "Population", "thousands": true},
		// 			{"name": "MALES", "alias": "No. Males", "thousands": true},
		// 			{"name": "FEMALES", "alias": "No. Females", "thousands": true},
		// 			{"name": "SQMI", "alias": "Area (sqmi)", "thousands": true, "decimals": 1}
		// 		],
		// 		"layerIndex": 5,
		// 		"maxAllowableOffset": 0.001,
		// 	},
		// 	"filters": [
		// 		{"name": "MED_AGE", "alias": "Median age", "type": "numeric"},
		// 		{"name": "POP2000", "alias": "Population", "type": "numeric"}
		// 	],
		// 	"maxZoom": 10
		// },
		// {
		// 	"id": "US_population",
		// 	"name": "US Population (WMS)",
		// 	"type": "wmsTiledLayer",
		// 	"url": "https://demo.geo-solutions.it/geoserver/wfs",
		// 	"layers": "topp:states",
		// 	'EPSG': 4326,
    //   "visible": false,
    //   "format": 'image/png',
    //   "transparent": true,
    //   "geomField": "the_geom",
    //   "queryWidget": {
		// 		"queries" : [
		// 			{"name": "STATE_NAME", "alias": "Name"},
		// 			{"name": "STATE_ABBR", "alias": "Abbreviation"}
		// 		]
		// 	},
		// 	"identify": {
		// 		"layerName": "states",
		// 		"buffer": 10,
		// 		"outFields": [
		// 			{"name": "STATE_NAME", "alias": "Name"},
		// 			{"name": "STATE_ABBR", "alias": "Abbreviation"},
		// 			{"name": "FAMILIES", "alias": "Num families", "thousands": true}
		// 		]
		// 	},
		// 	"outFields": [
		// 		{"name": "STATE_NAME", "alias": "Name X"},
		// 		{"name": "STATE_ABBR", "alias": "Abbreviation"},
		// 		{"name": "FAMILIES", "alias": "No. Families", "thousands": true},
		// 		{"name": "LAND_KM", "alias": "sq. km", "thousands": true, "decimals": 1, "hidden": true},
		// 	]
		// },
		// {
		// 	"id": "countries",
		// 	"name": "World countries (WFS)",
		// 	"type": "WFS",
		// 	"url": "https://demo.boundlessgeo.com/geoserver/opengeo/wfs",
		// 	"typeName": "opengeo:countries",
    //   "visible": false,
    //   "popup": true,
    //   "geomField": "the_geom",
    //   "outFields": [
    //   	{"name": "name", "alias": "Name"},
    //   	{"name": "economy", "alias": "Economy"},
    //   	{"name": "income_grp", "alias": "Income Group"},
    //   	{"name": "pop_est", "alias": "Population estimate", "thousands": true}
    //   ]
		// }
	]
}
