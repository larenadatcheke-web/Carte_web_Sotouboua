var wms_layers = [];

var format_Togo_Prefectures_0 = new ol.format.GeoJSON();
var features_Togo_Prefectures_0 = format_Togo_Prefectures_0.readFeatures(json_Togo_Prefectures_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Togo_Prefectures_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Togo_Prefectures_0.addFeatures(features_Togo_Prefectures_0);
var lyr_Togo_Prefectures_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Togo_Prefectures_0, 
                style: style_Togo_Prefectures_0,
                popuplayertitle: 'Togo_Prefectures',
                interactive: true,
                title: '<img src="styles/legend/Togo_Prefectures_0.png" /> Togo_Prefectures'
            });
var format_Sotoubou_cant_1 = new ol.format.GeoJSON();
var features_Sotoubou_cant_1 = format_Sotoubou_cant_1.readFeatures(json_Sotoubou_cant_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Sotoubou_cant_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Sotoubou_cant_1.addFeatures(features_Sotoubou_cant_1);
var lyr_Sotoubou_cant_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Sotoubou_cant_1, 
                style: style_Sotoubou_cant_1,
                popuplayertitle: 'Sotoubou_cant',
                interactive: true,
                title: '<img src="styles/legend/Sotoubou_cant_1.png" /> Sotoubou_cant'
            });
var format_Zonetampon1Km_2 = new ol.format.GeoJSON();
var features_Zonetampon1Km_2 = format_Zonetampon1Km_2.readFeatures(json_Zonetampon1Km_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Zonetampon1Km_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Zonetampon1Km_2.addFeatures(features_Zonetampon1Km_2);
var lyr_Zonetampon1Km_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Zonetampon1Km_2, 
                style: style_Zonetampon1Km_2,
                popuplayertitle: 'Zone tampon 1 Km',
                interactive: true,
                title: '<img src="styles/legend/Zonetampon1Km_2.png" /> Zone tampon 1 Km'
            });
var format_PMH_Sotouboua_3 = new ol.format.GeoJSON();
var features_PMH_Sotouboua_3 = format_PMH_Sotouboua_3.readFeatures(json_PMH_Sotouboua_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PMH_Sotouboua_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PMH_Sotouboua_3.addFeatures(features_PMH_Sotouboua_3);
var lyr_PMH_Sotouboua_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PMH_Sotouboua_3, 
                style: style_PMH_Sotouboua_3,
                popuplayertitle: 'PMH_Sotouboua',
                interactive: true,
                title: '<img src="styles/legend/PMH_Sotouboua_3.png" /> PMH_Sotouboua'
            });
var format_Btimentavecaccsleaubtiments_acces_eau__final_4 = new ol.format.GeoJSON();
var features_Btimentavecaccsleaubtiments_acces_eau__final_4 = format_Btimentavecaccsleaubtiments_acces_eau__final_4.readFeatures(json_Btimentavecaccsleaubtiments_acces_eau__final_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Btimentavecaccsleaubtiments_acces_eau__final_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Btimentavecaccsleaubtiments_acces_eau__final_4.addFeatures(features_Btimentavecaccsleaubtiments_acces_eau__final_4);
var lyr_Btimentavecaccsleaubtiments_acces_eau__final_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Btimentavecaccsleaubtiments_acces_eau__final_4, 
                style: style_Btimentavecaccsleaubtiments_acces_eau__final_4,
                popuplayertitle: 'Bâtiment avec accès à l\'eau — btiments_acces_eau__final',
                interactive: true,
                title: '<img src="styles/legend/Btimentavecaccsleaubtiments_acces_eau__final_4.png" /> Bâtiment avec accès à l\'eau — btiments_acces_eau__final'
            });
var format_Btimentsansaccesleaubtiments_acces_eau__final_5 = new ol.format.GeoJSON();
var features_Btimentsansaccesleaubtiments_acces_eau__final_5 = format_Btimentsansaccesleaubtiments_acces_eau__final_5.readFeatures(json_Btimentsansaccesleaubtiments_acces_eau__final_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Btimentsansaccesleaubtiments_acces_eau__final_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Btimentsansaccesleaubtiments_acces_eau__final_5.addFeatures(features_Btimentsansaccesleaubtiments_acces_eau__final_5);
var lyr_Btimentsansaccesleaubtiments_acces_eau__final_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Btimentsansaccesleaubtiments_acces_eau__final_5, 
                style: style_Btimentsansaccesleaubtiments_acces_eau__final_5,
                popuplayertitle: 'Bâtiment sans acces à l\'eau — btiments_acces_eau__final',
                interactive: true,
                title: '<img src="styles/legend/Btimentsansaccesleaubtiments_acces_eau__final_5.png" /> Bâtiment sans acces à l\'eau — btiments_acces_eau__final'
            });
var format_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6 = new ol.format.GeoJSON();
var features_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6 = format_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.readFeatures(json_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.addFeatures(features_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6);
var lyr_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6, 
                style: style_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6,
                popuplayertitle: 'Les trois localités prioritaires VF — village_sotouboua__reprojet',
                interactive: true,
                title: '<img src="styles/legend/LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.png" /> Les trois localités prioritaires VF — village_sotouboua__reprojet'
            });

lyr_Togo_Prefectures_0.setVisible(true);lyr_Sotoubou_cant_1.setVisible(true);lyr_Zonetampon1Km_2.setVisible(true);lyr_PMH_Sotouboua_3.setVisible(true);lyr_Btimentavecaccsleaubtiments_acces_eau__final_4.setVisible(true);lyr_Btimentsansaccesleaubtiments_acces_eau__final_5.setVisible(true);lyr_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.setVisible(true);
var layersList = [lyr_Togo_Prefectures_0,lyr_Sotoubou_cant_1,lyr_Zonetampon1Km_2,lyr_PMH_Sotouboua_3,lyr_Btimentavecaccsleaubtiments_acces_eau__final_4,lyr_Btimentsansaccesleaubtiments_acces_eau__final_5,lyr_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6];
lyr_Togo_Prefectures_0.set('fieldAliases', {'FID_1': 'FID_1', 'ADM2_FR_1': 'ADM2_FR_1', 'ADM2_PCO_1': 'ADM2_PCO_1', 'ADM1_FR_1': 'ADM1_FR_1', 'ADM1_PCO_1': 'ADM1_PCO_1', 'ADM0_FR_1': 'ADM0_FR_1', 'ADM0_PCO_1': 'ADM0_PCO_1', });
lyr_Sotoubou_cant_1.set('fieldAliases', {'ADM3_FR_1': 'ADM3_FR_1', 'ADM3_PCO_1': 'ADM3_PCO_1', 'ADM2_FR_1': 'ADM2_FR_1', 'ADM2_PCO_1': 'ADM2_PCO_1', 'ADM1_FR_1': 'ADM1_FR_1', 'ADM1_PCO_1': 'ADM1_PCO_1', 'ADM0_FR_1': 'ADM0_FR_1', 'ADM0_PCO_1': 'ADM0_PCO_1', 'ADM3_FR': 'ADM3_FR', 'ADM3_PCO': 'ADM3_PCO', });
lyr_Zonetampon1Km_2.set('fieldAliases', {'id': 'id', 'region_nom': 'region_nom', 'prefecture': 'prefecture', 'commune_no': 'commune_no', 'canton_nom': 'canton_nom', 'nom_locali': 'nom_locali', 'organisme': 'organisme', 'x': 'x', 'y': 'y', 'spatial re': 'spatial re', 'layer': 'layer', 'path': 'path', });
lyr_PMH_Sotouboua_3.set('fieldAliases', {'id': 'id', 'region_nom': 'region_nom', 'prefecture': 'prefecture', 'commune_no': 'commune_no', 'canton_nom': 'canton_nom', 'nom_locali': 'nom_locali', 'organisme': 'organisme', 'x': 'x', 'y': 'y', 'spatial re': 'spatial re', 'layer': 'layer', 'path': 'path', });
lyr_Btimentavecaccsleaubtiments_acces_eau__final_4.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'layer': 'layer', 'height': 'height', 'ref_BRN': 'ref_BRN', 'outdoor_se': 'outdoor_se', 'opening_ho': 'opening_ho', 'cuisine': 'cuisine', 'craft': 'craft', 'descriptio': 'descriptio', 'service_ti': 'service_ti', 'internet_a': 'internet_a', 'source_dat': 'source_dat', 'level': 'level', 'smoking': 'smoking', 'aeroway': 'aeroway', 'name_fr': 'name_fr', 'tourism': 'tourism', 'brand_wiki': 'brand_wiki', 'brand_wi_1': 'brand_wi_1', 'brand': 'brand', 'building_l': 'building_l', 'office': 'office', 'phone': 'phone', 'operator': 'operator', 'denominati': 'denominati', 'religion': 'religion', 'amenity': 'amenity', 'name': 'name', 'man_made': 'man_made', 'type': 'type', 'CLUSTER_ID': 'CLUSTER_ID', 'CLUSTER_SIZE': 'CLUSTER_SIZE', 'id': 'id', 'region_nom': 'region_nom', 'prefecture': 'prefecture', 'commune_no': 'commune_no', 'canton_nom': 'canton_nom', 'nom_locali': 'nom_locali', 'organisme': 'organisme', 'x': 'x', 'y': 'y', 'spatial re': 'spatial re', 'layer_2': 'layer_2', 'path': 'path', 'ACCES_EAU': 'ACCES_EAU', });
lyr_Btimentsansaccesleaubtiments_acces_eau__final_5.set('fieldAliases', {'fid': 'fid', 'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'layer': 'layer', 'height': 'height', 'ref_BRN': 'ref_BRN', 'outdoor_se': 'outdoor_se', 'opening_ho': 'opening_ho', 'cuisine': 'cuisine', 'craft': 'craft', 'descriptio': 'descriptio', 'service_ti': 'service_ti', 'internet_a': 'internet_a', 'source_dat': 'source_dat', 'level': 'level', 'smoking': 'smoking', 'aeroway': 'aeroway', 'name_fr': 'name_fr', 'tourism': 'tourism', 'brand_wiki': 'brand_wiki', 'brand_wi_1': 'brand_wi_1', 'brand': 'brand', 'building_l': 'building_l', 'office': 'office', 'phone': 'phone', 'operator': 'operator', 'denominati': 'denominati', 'religion': 'religion', 'amenity': 'amenity', 'name': 'name', 'man_made': 'man_made', 'type': 'type', 'CLUSTER_ID': 'CLUSTER_ID', 'CLUSTER_SIZE': 'CLUSTER_SIZE', 'id': 'id', 'region_nom': 'region_nom', 'prefecture': 'prefecture', 'commune_no': 'commune_no', 'canton_nom': 'canton_nom', 'nom_locali': 'nom_locali', 'organisme': 'organisme', 'x': 'x', 'y': 'y', 'spatial re': 'spatial re', 'layer_2': 'layer_2', 'path': 'path', 'ACCES_EAU': 'ACCES_EAU', });
lyr_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.set('fieldAliases', {'fid': 'fid', 'REGION': 'REGION', 'PREFECTURE': 'PREFECTURE', 'CANTON': 'CANTON', 'LOCALITE': 'LOCALITE', 'ADMIN': 'ADMIN', 'TYPE': 'TYPE', 'POPULATION': 'POPULATION', 'LATITUDE': 'LATITUDE', 'LONGITUDE': 'LONGITUDE', 'OBSERVATIO': 'OBSERVATIO', 'NV_CANTON': 'NV_CANTON', 'Nom_Canton': 'Nom_Canton', 'Nagbeni': 'Nagbeni', 'TYPE2': 'TYPE2', });
lyr_Togo_Prefectures_0.set('fieldImages', {'FID_1': 'Range', 'ADM2_FR_1': 'TextEdit', 'ADM2_PCO_1': 'TextEdit', 'ADM1_FR_1': 'TextEdit', 'ADM1_PCO_1': 'TextEdit', 'ADM0_FR_1': 'TextEdit', 'ADM0_PCO_1': 'TextEdit', });
lyr_Sotoubou_cant_1.set('fieldImages', {'ADM3_FR_1': 'TextEdit', 'ADM3_PCO_1': 'TextEdit', 'ADM2_FR_1': 'TextEdit', 'ADM2_PCO_1': 'TextEdit', 'ADM1_FR_1': 'TextEdit', 'ADM1_PCO_1': 'TextEdit', 'ADM0_FR_1': 'TextEdit', 'ADM0_PCO_1': 'TextEdit', 'ADM3_FR': 'TextEdit', 'ADM3_PCO': 'TextEdit', });
lyr_Zonetampon1Km_2.set('fieldImages', {'id': 'TextEdit', 'region_nom': 'TextEdit', 'prefecture': 'TextEdit', 'commune_no': 'TextEdit', 'canton_nom': 'TextEdit', 'nom_locali': 'TextEdit', 'organisme': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'spatial re': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_PMH_Sotouboua_3.set('fieldImages', {'id': 'TextEdit', 'region_nom': 'TextEdit', 'prefecture': 'TextEdit', 'commune_no': 'TextEdit', 'canton_nom': 'TextEdit', 'nom_locali': 'TextEdit', 'organisme': 'TextEdit', 'x': 'TextEdit', 'y': 'TextEdit', 'spatial re': 'TextEdit', 'layer': 'TextEdit', 'path': 'TextEdit', });
lyr_Btimentavecaccsleaubtiments_acces_eau__final_4.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'layer': '', 'height': '', 'ref_BRN': '', 'outdoor_se': '', 'opening_ho': '', 'cuisine': '', 'craft': '', 'descriptio': '', 'service_ti': '', 'internet_a': '', 'source_dat': '', 'level': '', 'smoking': '', 'aeroway': '', 'name_fr': '', 'tourism': '', 'brand_wiki': '', 'brand_wi_1': '', 'brand': '', 'building_l': '', 'office': '', 'phone': '', 'operator': '', 'denominati': '', 'religion': '', 'amenity': '', 'name': '', 'man_made': '', 'type': '', 'CLUSTER_ID': '', 'CLUSTER_SIZE': '', 'id': '', 'region_nom': '', 'prefecture': '', 'commune_no': '', 'canton_nom': '', 'nom_locali': '', 'organisme': '', 'x': '', 'y': '', 'spatial re': '', 'layer_2': '', 'path': '', 'ACCES_EAU': '', });
lyr_Btimentsansaccesleaubtiments_acces_eau__final_5.set('fieldImages', {'fid': '', 'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'layer': '', 'height': '', 'ref_BRN': '', 'outdoor_se': '', 'opening_ho': '', 'cuisine': '', 'craft': '', 'descriptio': '', 'service_ti': '', 'internet_a': '', 'source_dat': '', 'level': '', 'smoking': '', 'aeroway': '', 'name_fr': '', 'tourism': '', 'brand_wiki': '', 'brand_wi_1': '', 'brand': '', 'building_l': '', 'office': '', 'phone': '', 'operator': '', 'denominati': '', 'religion': '', 'amenity': '', 'name': '', 'man_made': '', 'type': '', 'CLUSTER_ID': '', 'CLUSTER_SIZE': '', 'id': '', 'region_nom': '', 'prefecture': '', 'commune_no': '', 'canton_nom': '', 'nom_locali': '', 'organisme': '', 'x': '', 'y': '', 'spatial re': '', 'layer_2': '', 'path': '', 'ACCES_EAU': '', });
lyr_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.set('fieldImages', {'fid': 'TextEdit', 'REGION': 'TextEdit', 'PREFECTURE': 'TextEdit', 'CANTON': 'TextEdit', 'LOCALITE': 'TextEdit', 'ADMIN': 'TextEdit', 'TYPE': 'TextEdit', 'POPULATION': 'TextEdit', 'LATITUDE': 'TextEdit', 'LONGITUDE': 'TextEdit', 'OBSERVATIO': 'TextEdit', 'NV_CANTON': 'TextEdit', 'Nom_Canton': 'TextEdit', 'Nagbeni': 'Range', 'TYPE2': 'TextEdit', });
lyr_Togo_Prefectures_0.set('fieldLabels', {'FID_1': 'no label', 'ADM2_FR_1': 'no label', 'ADM2_PCO_1': 'no label', 'ADM1_FR_1': 'no label', 'ADM1_PCO_1': 'no label', 'ADM0_FR_1': 'no label', 'ADM0_PCO_1': 'no label', });
lyr_Sotoubou_cant_1.set('fieldLabels', {'ADM3_FR_1': 'no label', 'ADM3_PCO_1': 'no label', 'ADM2_FR_1': 'no label', 'ADM2_PCO_1': 'no label', 'ADM1_FR_1': 'no label', 'ADM1_PCO_1': 'no label', 'ADM0_FR_1': 'no label', 'ADM0_PCO_1': 'no label', 'ADM3_FR': 'no label', 'ADM3_PCO': 'no label', });
lyr_Zonetampon1Km_2.set('fieldLabels', {'id': 'no label', 'region_nom': 'no label', 'prefecture': 'no label', 'commune_no': 'no label', 'canton_nom': 'no label', 'nom_locali': 'no label', 'organisme': 'no label', 'x': 'no label', 'y': 'no label', 'spatial re': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_PMH_Sotouboua_3.set('fieldLabels', {'id': 'no label', 'region_nom': 'no label', 'prefecture': 'no label', 'commune_no': 'no label', 'canton_nom': 'no label', 'nom_locali': 'no label', 'organisme': 'no label', 'x': 'no label', 'y': 'no label', 'spatial re': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_Btimentavecaccsleaubtiments_acces_eau__final_4.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'layer': 'no label', 'height': 'no label', 'ref_BRN': 'no label', 'outdoor_se': 'no label', 'opening_ho': 'no label', 'cuisine': 'no label', 'craft': 'no label', 'descriptio': 'no label', 'service_ti': 'no label', 'internet_a': 'no label', 'source_dat': 'no label', 'level': 'no label', 'smoking': 'no label', 'aeroway': 'no label', 'name_fr': 'no label', 'tourism': 'no label', 'brand_wiki': 'no label', 'brand_wi_1': 'no label', 'brand': 'no label', 'building_l': 'no label', 'office': 'no label', 'phone': 'no label', 'operator': 'no label', 'denominati': 'no label', 'religion': 'no label', 'amenity': 'no label', 'name': 'no label', 'man_made': 'no label', 'type': 'no label', 'CLUSTER_ID': 'no label', 'CLUSTER_SIZE': 'no label', 'id': 'no label', 'region_nom': 'no label', 'prefecture': 'no label', 'commune_no': 'no label', 'canton_nom': 'no label', 'nom_locali': 'no label', 'organisme': 'no label', 'x': 'no label', 'y': 'no label', 'spatial re': 'no label', 'layer_2': 'no label', 'path': 'no label', 'ACCES_EAU': 'no label', });
lyr_Btimentsansaccesleaubtiments_acces_eau__final_5.set('fieldLabels', {'fid': 'no label', 'full_id': 'no label', 'osm_id': 'no label', 'osm_type': 'no label', 'building': 'no label', 'layer': 'no label', 'height': 'no label', 'ref_BRN': 'no label', 'outdoor_se': 'no label', 'opening_ho': 'no label', 'cuisine': 'no label', 'craft': 'no label', 'descriptio': 'no label', 'service_ti': 'no label', 'internet_a': 'no label', 'source_dat': 'no label', 'level': 'no label', 'smoking': 'no label', 'aeroway': 'no label', 'name_fr': 'no label', 'tourism': 'no label', 'brand_wiki': 'no label', 'brand_wi_1': 'no label', 'brand': 'no label', 'building_l': 'no label', 'office': 'no label', 'phone': 'no label', 'operator': 'no label', 'denominati': 'no label', 'religion': 'no label', 'amenity': 'no label', 'name': 'no label', 'man_made': 'no label', 'type': 'no label', 'CLUSTER_ID': 'no label', 'CLUSTER_SIZE': 'no label', 'id': 'no label', 'region_nom': 'no label', 'prefecture': 'no label', 'commune_no': 'no label', 'canton_nom': 'no label', 'nom_locali': 'no label', 'organisme': 'no label', 'x': 'no label', 'y': 'no label', 'spatial re': 'no label', 'layer_2': 'no label', 'path': 'no label', 'ACCES_EAU': 'no label', });
lyr_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.set('fieldLabels', {'fid': 'no label', 'REGION': 'no label', 'PREFECTURE': 'no label', 'CANTON': 'no label', 'LOCALITE': 'no label', 'ADMIN': 'no label', 'TYPE': 'no label', 'POPULATION': 'no label', 'LATITUDE': 'no label', 'LONGITUDE': 'no label', 'OBSERVATIO': 'no label', 'NV_CANTON': 'no label', 'Nom_Canton': 'no label', 'Nagbeni': 'no label', 'TYPE2': 'no label', });
lyr_LestroislocalitsprioritairesVFvillage_sotouboua__reprojet_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});