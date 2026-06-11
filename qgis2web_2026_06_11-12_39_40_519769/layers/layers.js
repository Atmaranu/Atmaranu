var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_AreaSekitarUniversitasDiponegoro_1 = new ol.format.GeoJSON();
var features_AreaSekitarUniversitasDiponegoro_1 = format_AreaSekitarUniversitasDiponegoro_1.readFeatures(json_AreaSekitarUniversitasDiponegoro_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_AreaSekitarUniversitasDiponegoro_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_AreaSekitarUniversitasDiponegoro_1.addFeatures(features_AreaSekitarUniversitasDiponegoro_1);
var lyr_AreaSekitarUniversitasDiponegoro_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_AreaSekitarUniversitasDiponegoro_1, 
                style: style_AreaSekitarUniversitasDiponegoro_1,
                popuplayertitle: 'Area Sekitar Universitas Diponegoro',
                interactive: false,
                title: '<img src="styles/legend/AreaSekitarUniversitasDiponegoro_1.png" /> Area Sekitar Universitas Diponegoro'
            });
var format_TITIKALFAMART_2 = new ol.format.GeoJSON();
var features_TITIKALFAMART_2 = format_TITIKALFAMART_2.readFeatures(json_TITIKALFAMART_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TITIKALFAMART_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TITIKALFAMART_2.addFeatures(features_TITIKALFAMART_2);
cluster_TITIKALFAMART_2 = new ol.source.Cluster({
  distance: 30,
  source: jsonSource_TITIKALFAMART_2
});
var lyr_TITIKALFAMART_2 = new ol.layer.Vector({
                declutter: false,
                source:cluster_TITIKALFAMART_2, 
                style: style_TITIKALFAMART_2,
                popuplayertitle: 'TITIK ALFAMART',
                interactive: true,
                title: '<img src="styles/legend/TITIKALFAMART_2.png" /> TITIK ALFAMART'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_AreaSekitarUniversitasDiponegoro_1.setVisible(true);lyr_TITIKALFAMART_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_AreaSekitarUniversitasDiponegoro_1,lyr_TITIKALFAMART_2];
lyr_AreaSekitarUniversitasDiponegoro_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'admin_level': 'admin_level', 'type': 'type', 'name': 'name', 'boundary': 'boundary', });
lyr_TITIKALFAMART_2.set('fieldAliases', {'id': 'id', 'Alfamart': 'Alfamart', 'Jam Kerja': 'Jam Kerja', 'Alamat': 'Alamat', });
lyr_AreaSekitarUniversitasDiponegoro_1.set('fieldImages', {'full_id': 'TextEdit', 'osm_id': 'TextEdit', 'osm_type': 'TextEdit', 'admin_level': 'TextEdit', 'type': 'TextEdit', 'name': 'TextEdit', 'boundary': 'TextEdit', });
lyr_TITIKALFAMART_2.set('fieldImages', {'id': 'TextEdit', 'Alfamart': 'TextEdit', 'Jam Kerja': 'TextEdit', 'Alamat': 'TextEdit', });
lyr_AreaSekitarUniversitasDiponegoro_1.set('fieldLabels', {'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'admin_level': 'no label', 'type': 'no label', 'name': 'no label', 'boundary': 'no label', });
lyr_TITIKALFAMART_2.set('fieldLabels', {'id': 'hidden field', 'Alfamart': 'header label - visible with data', 'Jam Kerja': 'header label - visible with data', 'Alamat': 'header label - visible with data', });
lyr_TITIKALFAMART_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});