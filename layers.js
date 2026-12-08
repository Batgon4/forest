var wms_layers = [];

var format_2010_0 = new ol.format.GeoJSON();
var features_2010_0 = format_2010_0.readFeatures(json_2010_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_2010_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_2010_0.addFeatures(features_2010_0);
var lyr_2010_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_2010_0, 
                style: style_2010_0,
                popuplayertitle: '2010',
                interactive: true,
    title: '2010<br />\
    <img src="styles/legend/2010_0_0.png" /> нет данных<br />\
    <img src="styles/legend/2010_0_1.png" /> 0 - 10<br />\
    <img src="styles/legend/2010_0_2.png" /> 10 - 30<br />\
    <img src="styles/legend/2010_0_3.png" /> 30 - 50<br />\
    <img src="styles/legend/2010_0_4.png" /> 50 - 75<br />\
    <img src="styles/legend/2010_0_5.png" /> 75 - 100<br />\
    <img src="styles/legend/2010_0_6.png" /> более 100<br />' });

lyr_2010_0.setVisible(true);
var layersList = [lyr_2010_0];
lyr_2010_0.set('fieldAliases', {'fid': 'fid', 'name_local': 'name_local', 'Forest_vos_10': 'Forest_vos_10', 'Forest_vos_15': 'Forest_vos_15', 'Forest_vos_20': 'Forest_vos_20', 'Динамика 2010-2015': 'Динамика 2010-2015', 'Динамика 2015-2020': 'Динамика 2015-2020', 'HTML': 'HTML', });
lyr_2010_0.set('fieldImages', {'fid': 'TextEdit', 'name_local': 'TextEdit', 'Forest_vos_10': 'TextEdit', 'Forest_vos_15': 'TextEdit', 'Forest_vos_20': 'TextEdit', 'Динамика 2010-2015': 'TextEdit', 'Динамика 2015-2020': 'TextEdit', 'HTML': 'TextEdit', });
lyr_2010_0.set('fieldLabels', {'fid': 'hidden field', 'name_local': 'hidden field', 'Forest_vos_10': 'hidden field', 'Forest_vos_15': 'hidden field', 'Forest_vos_20': 'hidden field', 'Динамика 2010-2015': 'hidden field', 'Динамика 2015-2020': 'hidden field', });
lyr_2010_0.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});