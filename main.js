const map = new ol.Map({
    target: 'map',
    layers: [
        new ol.layer.Tile({ source: new ol.source.OSM() }),
        new ol.layer.Tile({
            source: new ol.source.TileWMS({
                
                params: { LAYERS: 'topp:states', TILED: true }
            })
        })
    ],
    view: new ol.View({
        center: ol.proj.fromLonLat([-95, 38]),
        zoom: 4
    })
});
