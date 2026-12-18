var wms_layers = [];

var format_communes_bf_0 = new ol.format.GeoJSON();
var features_communes_bf_0 = format_communes_bf_0.readFeatures(json_communes_bf_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_communes_bf_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_communes_bf_0.addFeatures(features_communes_bf_0);
var lyr_communes_bf_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_communes_bf_0, 
                style: style_communes_bf_0,
                popuplayertitle: 'communes_bf',
                interactive: true,
                title: '<img src="styles/legend/communes_bf_0.png" /> communes_bf'
            });
var format_infrastructuresducative_1 = new ol.format.GeoJSON();
var features_infrastructuresducative_1 = format_infrastructuresducative_1.readFeatures(json_infrastructuresducative_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_infrastructuresducative_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_infrastructuresducative_1.addFeatures(features_infrastructuresducative_1);
var lyr_infrastructuresducative_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_infrastructuresducative_1, 
                style: style_infrastructuresducative_1,
                popuplayertitle: 'infrastructures éducative',
                interactive: true,
    title: 'infrastructures éducative<br />\
    <img src="styles/legend/infrastructuresducative_1_0.png" /> CEBNF/CPAF<br />\
    <img src="styles/legend/infrastructuresducative_1_1.png" /> CEG<br />\
    <img src="styles/legend/infrastructuresducative_1_2.png" /> Centre de formation<br />\
    <img src="styles/legend/infrastructuresducative_1_3.png" /> Complexe scolaire<br />\
    <img src="styles/legend/infrastructuresducative_1_4.png" /> Ecole franco-arabe/médersa<br />\
    <img src="styles/legend/infrastructuresducative_1_5.png" /> Ecole primaire<br />\
    <img src="styles/legend/infrastructuresducative_1_6.png" /> Institut ou école supérieure<br />\
    <img src="styles/legend/infrastructuresducative_1_7.png" /> Lycée d’enseignement général<br />\
    <img src="styles/legend/infrastructuresducative_1_8.png" /> Lycée technique/professionnel<br />\
    <img src="styles/legend/infrastructuresducative_1_9.png" /> Préscolaire<br />' });

lyr_communes_bf_0.setVisible(true);lyr_infrastructuresducative_1.setVisible(true);
var layersList = [lyr_communes_bf_0,lyr_infrastructuresducative_1];
lyr_communes_bf_0.set('fieldAliases', {'fid': 'fid', 'code_com': 'code_com', 'nom': 'nom', 'province': 'province', 'indinb_points_eau': 'indinb_points_eau', 'indimenages_2025_fictif': 'indimenages_2025_fictif', });
lyr_infrastructuresducative_1.set('fieldAliases', {'Région': 'Région', 'province': 'province', 'Région_1': 'Région_1', 'Commune': 'Commune', 'Arrondissement': 'Arrondissement', 'Villages': 'Villages', 'Nom de Infrastructures': 'Nom de Infrastructures', 'Nom complet de l\'infrastructure': 'Nom complet de l\'infrastructure', 'Categorie Infrastructure': 'Categorie Infrastructure', 'Etat infrastructure': 'Etat infrastructure', 'Accessibilite physique': 'Accessibilite physique', 'Fonctionnalite': 'Fonctionnalite', 'Materiaux_construction': 'Materiaux_construction', 'Latitude': 'Latitude', 'Longitude': 'Longitude', 'Altitude': 'Altitude', 'Précision': 'Précision', 'Sources financement': 'Sources financement', 'Disponibilité électricité': 'Disponibilité électricité', 'Disponibilité eau potable': 'Disponibilité eau potable', });
lyr_communes_bf_0.set('fieldImages', {'fid': 'TextEdit', 'code_com': 'TextEdit', 'nom': 'TextEdit', 'province': 'TextEdit', 'indinb_points_eau': 'Range', 'indimenages_2025_fictif': 'Range', });
lyr_infrastructuresducative_1.set('fieldImages', {'Région': 'TextEdit', 'province': 'TextEdit', 'Région_1': 'TextEdit', 'Commune': 'TextEdit', 'Arrondissement': 'TextEdit', 'Villages': 'TextEdit', 'Nom de Infrastructures': 'TextEdit', 'Nom complet de l\'infrastructure': 'TextEdit', 'Categorie Infrastructure': 'TextEdit', 'Etat infrastructure': 'TextEdit', 'Accessibilite physique': 'TextEdit', 'Fonctionnalite': 'TextEdit', 'Materiaux_construction': 'TextEdit', 'Latitude': 'TextEdit', 'Longitude': 'TextEdit', 'Altitude': 'TextEdit', 'Précision': 'TextEdit', 'Sources financement': 'TextEdit', 'Disponibilité électricité': 'TextEdit', 'Disponibilité eau potable': 'TextEdit', });
lyr_communes_bf_0.set('fieldLabels', {'fid': 'no label', 'code_com': 'no label', 'nom': 'no label', 'province': 'no label', 'indinb_points_eau': 'no label', 'indimenages_2025_fictif': 'no label', });
lyr_infrastructuresducative_1.set('fieldLabels', {'Région': 'inline label - always visible', 'province': 'inline label - always visible', 'Région_1': 'inline label - always visible', 'Commune': 'inline label - always visible', 'Arrondissement': 'inline label - always visible', 'Villages': 'inline label - always visible', 'Nom de Infrastructures': 'inline label - always visible', 'Nom complet de l\'infrastructure': 'inline label - always visible', 'Categorie Infrastructure': 'no label', 'Etat infrastructure': 'hidden field', 'Accessibilite physique': 'inline label - visible with data', 'Fonctionnalite': 'inline label - always visible', 'Materiaux_construction': 'inline label - always visible', 'Latitude': 'no label', 'Longitude': 'inline label - visible with data', 'Altitude': 'header label - visible with data', 'Précision': 'inline label - always visible', 'Sources financement': 'inline label - always visible', 'Disponibilité électricité': 'inline label - always visible', 'Disponibilité eau potable': 'header label - always visible', });
lyr_infrastructuresducative_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});