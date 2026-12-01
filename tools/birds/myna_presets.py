# Common myna (added 2026-12-01, city batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Indomalaya'].append('myna')

CALL_TYPES['myna'] = {
    'Song': ['1189835', '464285', '577887'],
    'Chatter': ['1094485', '1094486', '816619'],
    'Whistle': ['187036'],
    'Alarm': ['331552'],
    'Roost': ['651854'],
    'Call': ['331569'],   # introduced birds, Sydney
}

# From Keulemans' plate in Legge's Birds of Ceylon (pl. XXIX, the Sri Lankan form) and the species' usual colours:
# glossy black head, warm brown body and wings, bare yellow skin behind the eye, yellow bill and legs, white patch at
# the base of the primaries, white vent and tail tip. A stocky, short-tailed starling; built from the blackbird's LOOK.
LOOKS['myna'] = {'body': [4.2, 2.6, 2.4], 'head': 1.55, 'neck': 0.7, 'tail': 2.6,
                 'beak': {'len': 1.25, 'depth': 0.45, 'curve': 0.1, 'hook': 0},
                 'colors': {'body': '#5e3e27', 'belly': '#6b4a32', 'head': '#1c1a1b', 'wing': '#4a3322', 'tail': '#211c1b',
                            'beak': '#f0c21c', 'beak2': '#e2b018', 'eye': '#8a4a22', 'legs': '#e8b830'},
                 'accents': [
                     # bare yellow skin around and behind the eye
                     {'at': [0.22, 0.25, 0.66], 'r': [0.42, 0.3, 0.2], 'rot': 0, 'color': '#f0c62a'},
                     # black of the head running onto the throat and upper breast
                     {'body': True, 'at': [2.6, 0.3, 0], 'r': [1.3, 1.4, 1.75], 'rot': -0.2, 'color': '#232020', 'layer': 0},
                     # white patch at the base of the primaries
                     {'body': True, 'at': [-1.8, 0.2, 2.0], 'r': [0.55, 0.3, 0.15], 'rot': -0.2, 'color': '#f1eee6', 'layer': 0},
                     # white vent and undertail
                     {'body': True, 'at': [-3.2, -1.7, 0], 'r': [0.9, 0.55, 0.8], 'rot': 0.4, 'color': '#f0ece2', 'layer': 0},
                     # white tail tip
                     {'body': True, 'at': [-6.1, -3.0, 0], 'r': [0.55, 0.35, 0.9], 'rot': 0.5, 'color': '#efebe2', 'layer': 0}]}

TAXONOMY['myna'] = {'order': 'Passeriformes', 'family': 'Sturnidae', 'genus': 'Acridotheres', 'species': 'tristis',
                    'authority': '(Linnaeus, 1766)', 'original': 'Paradisea tristis Linnaeus, 1766',
                    'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                    'gbif_url': 'https://www.gbif.org/species/2489005'}

SCIENCE_BIRD['myna'] = [
    {'title': 'Gameti & Sengupta (2025). A comparative account of calls of common myna in different human-influenced environments. Ecocycles 11, 1-10',
     'url': 'https://doi.org/10.19040/ecocycles.v11i1.465'},
    {'title': 'Hindwood (1948). A communal roost of the Indian myna. Emu 47, 315-317',
     'url': 'https://doi.org/10.1071/mu947310h'},
]

MODEL_NOTES['myna'] = (
    'The common myna is a songbird (a starling) with the usual two-sided syrinx, so Carol uses its songbird body; no '
    'one has studied the myna syrinx itself, so how it shares sounds between the two sides is not known. Its voice is a '
    'jumble of very different sounds: whistled notes near 2-3 kHz with harmonics to about 6 kHz, gurgles that are '
    'harmonic stacks over about 1.4-3.5 kHz (some starting as low as 0.5-0.6 kHz), clicks, and harsh broadband '
    'alarm rasps at about 2-5 kHz, all in our recordings. City birds in India call higher than semi-rural ones '
    '(Gameti & Sengupta 2025). Carol uses its general songbird model (two independent sides, a nonlinear labial '
    'oscillator that can go rough, a throat and beak that filter the sound), fitted to songs, chatter, whistles, '
    'alarm, a roost chorus and one Sydney clip. The whistles fit best; the rasps, clicks and the many-bird roost chorus '
    'are only partly tonal and are the hardest to fit. Its mimicry is not modelled.')

AREAS['myna'] = ['SAS', 'WAS', 'SEA', 'EAS']
INTRODUCED['myna'] = ['QLD', 'NSW', 'VIC', 'NZ', 'AFR', 'HI', 'US', 'EU']
RANGE_TEXT['myna'] = ('Iran and Central Asia through the Indian subcontinent to southern China and Indochina; introduced to '
                      'eastern Australia, New Zealand, South Africa, Hawaii, Florida, the Middle East, many islands and parts of Europe')
