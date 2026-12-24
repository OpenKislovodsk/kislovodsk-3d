"""Unlit source-material overrides for cars in the map's vertex-colour fleet."""

LEXUS = '2021_lexus_es350_f_sport_lexuses_f_sport2019_low'

MODEL_PAINT = {
    'BMW': {
        'marina_bay_blue_metallic': '395b82',
        'jean_blue': '252b35',
        'windows': '405565',
        'headlights_glass': '78909c',
        'grille1': '24272a',
        'grille2': '26292c',
        'color_m08': '33383d',
        'color_m01': '81858a',
        'color_m02': 'a5a9af',
        'rims1': '9ba1a8',
    },
    'Bugatti': {
        '0093_aliceblue': '456c88',
        '0096_skyblue': '426b89',
        '0131_silver': '456c88',
        'vehicle_generic': '315674',
        'vehicle_generi01': '2d3844',
        'translucent_glass_gray': '3a505e',
        'black': '303439',
        'vehiclelights': 'bdcbd0',
        'paintablechironw': '66727e',
        '2476235_06513949': '50565f',
        'rotor0': '34393e',
        'brakes_s_lod0': '414850',
        'aluminum': 'a6aab1',
        'material_1': '26282a',
        'grille_2': '25282c',
    },
    'Lexus': {
        LEXUS + 'carpaint': '315779',
        LEXUS + 'glass_dark': '3d5463',
        LEXUS + 'glass_darkb': '3d5463',
        LEXUS + 'glass_lens': 'a5b6bf',
        LEXUS + 'glass_clear': '697d8a',
        LEXUS + 'plasticglossy': '33393e',
        LEXUS + 'plasticblack': '2c3337',
        LEXUS + 'rimbright': 'bbc2c9',
        LEXUS + 'glass_red': 'a7333c',
    },
    'Mitsubishi': {
        'rb1mtl': 'c02c30',
        'rb1mtl.001': 'ad282d',
        'material.001': '32373d',
        'material.002': '344b5d',
        'material.005': '3b4550',
    },
    'Porsche': {
        'wire_057008136': '919da7',
        'wire_135006006': 'a72c36',
        'wire_135059008': 'a9b8c8',
        'glassmatredlights': 'af2937',
        'glassredlights': '8a2930',
    },
    'Lincoln': {
        'pristine_white': '354b62',
        'windows': '394e5d',
        'windows2': '394e5d',
        'frontwindows': '394e5d',
        'chrome': 'a9afb4',
        'brakelights_glass': 'a3343b',
        'headlights_glass': '90a5b0',
        '2018_lincoln_continental_remap__spec': '2c3239',
    },
}

# Keep matching panel and glazing edges at source resolution where a
# separate per-material decimation would open cracks at their seams.
BODY_MATERIALS = {
    'BMW': {'marina_bay_blue_metallic', 'windows', 'color_m08', 'headlights_glass'},
    'Bugatti': {'0096_skyblue', '0093_aliceblue', '0131_silver', 'translucent_glass_gray'},
    'Lexus': {LEXUS + 'carpaint', LEXUS + 'glass_dark', LEXUS + 'glass_darkb'},
    'Lincoln': {'pristine_white', 'windows', 'windows2', 'frontwindows'},
    'Porsche': {'wheeltire', 'glasswinds', 'glassmatredlights'},
}
