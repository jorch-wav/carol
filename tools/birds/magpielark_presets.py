# Magpie-lark (added 2026-12-01, Melbourne batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Australasia'].append('magpielark')

CALL_TYPES['magpielark'] = {
    'Duet': ['953174', '288170', '572289'],
    'Call': ['935425', '187500', '1176847', '492088'],
    'Alarm': ['522740'],
    'Begging': ['115519'],
}

# Male from Gould's plate (Birds of Australia vol. II pl. 54, Grallina Australis): glossy black head, throat, upper
# breast, back and wings; white eyebrow and white patch on the side of the neck; white belly, rump and wing patches;
# white tail with a broad black end band; thin whitish bill, pale iris, black legs. Slimmer and smaller than the
# Australian magpie (shape adapted from the magpie's LOOK).
LOOKS['magpielark'] = {'body': [3.9, 2.2, 2.0], 'head': 1.35, 'neck': 0.9, 'tail': 3.0,
                       'beak': {'len': 1.15, 'depth': 0.38, 'curve': 0.05, 'hook': 0},
                       'colors': {'body': '#17171a', 'belly': '#f2f0ea', 'head': '#141416', 'wing': '#18181b', 'tail': '#efede6',
                                  'beak': '#e8e2d2', 'beak2': '#d9d2c0', 'eye': '#efe6c4', 'legs': '#232323'},
                       'accents': [
                           # white eyebrow (male)
                           {'at': [0.3, 0.52, 0.62], 'r': [0.72, 0.13, 0.2], 'rot': -0.1, 'color': '#f4f2ec'},
                           # white patch on the side of the neck, behind the black face
                           {'at': [-0.55, -0.55, 0.72], 'r': [0.6, 0.55, 0.35], 'rot': 0, 'color': '#f4f2ec'},
                           # black throat and upper breast over the white belly
                           {'body': True, 'at': [3.0, 0.6, 0], 'r': [0.9, 1.0, 1.6], 'rot': -0.5, 'color': '#141416', 'layer': 0},
                           # white wing patch
                           {'body': True, 'at': [-0.3, 0.4, 2.05], 'r': [1.3, 0.35, 0.15], 'rot': -0.2, 'color': '#f2f0ea', 'layer': 0},
                           # black band at the end of the white tail
                           {'body': True, 'at': [-6.9, -3.45, 0], 'r': [0.85, 0.5, 1.0], 'rot': 0.5, 'color': '#141416', 'layer': 0}]}

TAXONOMY['magpielark'] = {'order': 'Passeriformes', 'family': 'Monarchidae', 'genus': 'Grallina', 'species': 'cyanoleuca',
                          'authority': '(Latham, 1802)', 'original': 'Corvus cyanoleucus Latham, 1802',
                          'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                          'gbif_url': 'https://www.gbif.org/species/2486655'}

SCIENCE_BIRD['magpielark'] = [
    {'title': 'Hall & Magrath (2000). Duetting and mate-guarding in Australian magpie-larks (Grallina cyanoleuca). Behavioral Ecology and Sociobiology 47, 180-187',
     'url': 'https://doi.org/10.1007/s002650050009'},
    {'title': 'Hall (2000). The function of duetting in magpie-larks: conflict, cooperation, or commitment? Animal Behaviour 60, 667-677',
     'url': 'https://doi.org/10.1006/anbe.2000.1517'},
    {'title': 'Hall & Magrath (2007). Temporal coordination signals coalition quality. Current Biology 17, R406-R407',
     'url': 'https://doi.org/10.1016/j.cub.2007.04.022'},
    {'title': "Rek & Magrath (2016). Multimodal duetting in magpie-larks: how do vocal and visual components contribute to a cooperative signal's function? Animal Behaviour 117, 35-42",
     'url': 'https://doi.org/10.1016/j.anbehav.2016.04.024'},
]

MODEL_NOTES['magpielark'] = (
    'The magpie-lark is a songbird with the usual two-sided syrinx, but nobody has studied its syrinx, so how it makes '
    'its notes is not known. Its voice has been studied as behaviour: mates sing an antiphonal duet, each giving about '
    'one note a second half a second out of step with the other, so "pee-o" and "wit" lock into one phrase. Duets '
    'threaten intruders more than solos and are not used to guard paternity (Hall 2000; Hall & Magrath 2000), and '
    'pairs that time their notes more precisely are taken as stronger rivals (Hall & Magrath 2007); the wing-raising '
    'that goes with them adds a visual part (Rek & Magrath 2016). In our recordings each note is a short whistle with its '
    'main energy at about 2.2-2.6 kHz or near 4.2 kHz, with a fast buzz that spreads fine sidebands up to about 8 kHz. '
    'Carol uses its general songbird model (two independent sides, a nonlinear labial oscillator, a throat and beak that '
    'filter the sound), fitted to duets, calls, an alarm and begging. Each preset call is one bird\'s note; Carol\'s '
    'NATURAL mode pairs two magpie-larks to rebuild the duet. Few clean, openly licensed recordings exist, so three of '
    'the nine clips are quality B.')

AREAS['magpielark'] = ['QLD', 'NSW', 'VIC', 'SA', 'WA', 'NT', 'NG']
RANGE_TEXT['magpielark'] = 'All of mainland Australia, southern New Guinea and Timor; only a vagrant to Tasmania; introduced to Lord Howe Island'
