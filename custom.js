// Enter your custom JavaScript code here

function beforeMapLoads(){
	console.log("Before map loads function");

	// // This function is called before the map loads, and is useful for manipulating the config object, eg
	// // to add a new custom layer.

	// // Create a layer which is based on a query string in the URL - this shows the US state based on the query
	// // value, eg bootleaf.html/?query=california
	// var statesConfig = {
	// 	"id": "us_states",
	// 	"name": "States",
	// 	"type": "agsDynamicLayer",
	// 	"url": "https://sampleserver1.arcgisonline.com/ArcGIS/rest/services/Demographics/ESRI_Census_USA/MapServer/",
	// 	"layers": [5],
	// 	"useCors": false,
	// 	"visible": true
	// }

	// var query = getURLParameter('query');
	// if(query) {
	// 	statesConfig.layerDefs = "5: STATE_NAME = '" + query + "'";
	// 	statesConfig.name += " (" + query + ")";
	// }

	// // Add this layer to the TOC and map.
	// config.layers.push(statesConfig);
	// for (i in config.tocCategories){
	// 	if (config.tocCategories[i]['name'] === 'ArcGIS Layers') {
	// 		config.tocCategories[i]['layers'].push(statesConfig.id);
	// 	}
	// }

	// // If there are any layers defined in the URL, add this layer to the list so it draws by default
	// if(bootleaf.layerParams.length > 0){
	// 	bootleaf.layerParams.push(statesConfig.id);
	// }

	// Continue to load the map
	loadMap();

}

function afterMapLoads(){
	// This function is run after the map has loaded. It gives access to bootleaf.map, bootleaf.TOCcontrol, etc

	console.log("After map loads function");

	addHealthAccessLayer();

	// Check to see whether the Gray basemap is chosen, and the user has zoomed in too far. In this case,
	// switch to the Streets basemap
	bootleaf.map.on("zoomend", function(evt){
		if (bootleaf.currentBasemap === 'Gray'){
			if (evt.target._zoom >= 17) {
				setBasemap({"type": 'esri', "id": 'Streets'});
				$.growl.warning({ title: "Basemap change", message: "The grayscale basemap is not available at this scale"});
			}
		}
	});

	// Detect the coordinates of the address returned by the geocoder. This can be used elsewhere as required
	bootleaf.leafletGeocoder.on("markgeocode", function(evt){
		console.log("Coordinates: ", evt.geocode.center.lat, ", ", evt.geocode.center.lng);
	});
}

// ---------------------------------------------------------------------------
// Health-access layer: 500 m cells coloured by straight-line distance to the
// nearest functional health facility. Produced by analysis/health_access.py.
// ---------------------------------------------------------------------------
function addHealthAccessLayer(){
	var bandColors = {
		"0-500 m": "#2c7bb6",
		"500 m-1 km": "#abd9e9",
		"1-2 km": "#fdae61",
		"> 2 km": "#d7191c"
	};

	$.getJSON("./data/health_access_grid.geojson", function(data){
		var layer = L.geoJSON(data, {
			style: function(feature){
				var c = bandColors[feature.properties.band];
				return {color: c, fillColor: c, weight: 0, fillOpacity: 0.65};
			},
			onEachFeature: function(feature, lyr){
				var p = feature.properties;
				lyr.bindPopup(
					"<strong>Health access</strong><br>" +
					"Estimated population: " + p.population.toLocaleString() + "<br>" +
					"Distance to nearest functional facility: " + p.distance_m + " m<br>" +
					"Band: " + p.band
				);
			}
		});

		var legend = L.control({position: "bottomright"});
		legend.onAdd = function(){
			var div = L.DomUtil.create("div", "info legend health-legend");
			div.innerHTML = "<strong>Distance to nearest<br>health facility</strong><br>";
			Object.keys(bandColors).forEach(function(band){
				div.innerHTML += "<i style='background:" + bandColors[band] + "'></i> " + band + "<br>";
			});
			return div;
		};

		bootleaf.healthAccessLayer = layer;
		bootleaf.TOCcontrol.addOverlay(layer, "Distance to nearest health facility", "HEALTH ACCESS ANALYSIS");
		layer.addTo(bootleaf.map);
		layer.bringToBack();
		legend.addTo(bootleaf.map);

		bootleaf.map.on("overlayremove", function(e){ if (e.layer === layer) { bootleaf.map.removeControl(legend); } });
		bootleaf.map.on("overlayadd", function(e){ if (e.layer === layer) { legend.addTo(bootleaf.map); layer.bringToBack(); } });
	});
}

// ---------------------------------------------------------------------------
// The three "Type de plainte" forms are interface prototypes: there is no server
// behind them. Say so, and stop the browser from submitting them, so nobody
// believes a report (especially a violence report) has been received.
// ---------------------------------------------------------------------------
$(function(){
	var notice =
		'<div class="alert alert-warning" role="alert">' +
		'<strong>Prototype interface.</strong> This form is not connected to any server: ' +
		'nothing you type is sent or stored. In an emergency, contact the police or emergency services directly.' +
		'</div>';

	$("#plainteManionModal, #criminaliteModal, #catastropheModal").each(function(){
		$(this).find(".modal-body").prepend(notice);
		$(this).find("form").on("submit", function(e){
			e.preventDefault();
			$.growl.warning({title: "Prototype", message: "This demo does not send reports."});
		});
	});
});
