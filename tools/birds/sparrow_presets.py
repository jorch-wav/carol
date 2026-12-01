# House sparrow (added 2026-12-01). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('sparrow')

CALL_TYPES['sparrow'] = {
    'Song': ['1151381', '1157657', '1167340'],
    'Chirp': ['1062518', '1082700', '1047611'],
    'Chatter': ['1086064', '1151083'],
    'Display': ['1082701'],
    'Alarm': ['744180', '122553'],
}

# Breeding male from Gould's plate (Birds of Great Britain vol. III pl. 32): grey crown and rump, chestnut band from
# the eye to the nape, chestnut back and wings streaked black, white wing bar, pale grey cheek, black lores and bib,
# grey underparts, black conical bill, pinkish-brown legs. Stockier than the zebra finch, with a deeper bill.
LOOKS['sparrow'] = {'body': [3.6, 2.5, 2.3], 'head': 1.6, 'neck': 0.5, 'tail': 2.8,
                    'beak': {'len': 0.75, 'depth': 0.72, 'curve': 0.14, 'hook': 0},
                    'colors': {'body': '#7a4a30', 'belly': '#b8b2a6', 'head': '#82817a', 'wing': '#6a4632', 'tail': '#4e4440',
                               'beak': '#2e2c2a', 'beak2': '#3a3836', 'eye': '#1e1612', 'legs': '#b08a74'},
                    'accents': [
                        # chestnut band from behind the eye to the nape
                        {'at': [-0.2, 0.05, 0.62], 'r': [0.6, 0.22, 0.2], 'rot': 0, 'color': '#8a4a30'},
                        # pale grey cheek
                        {'at': [0.25, -0.3, 0.72], 'r': [0.45, 0.35, 0.25], 'rot': 0, 'color': '#d6d2c8'},
                        # black lores
                        {'at': [0.6, 0.05, 0.6], 'r': [0.25, 0.08, 0.1], 'rot': 0, 'color': '#1e1c1a'},
                        # black bib on the throat and upper breast
                        {'at': [0.55, -0.75, 0.0], 'r': [0.4, 0.45, 0.5], 'rot': 0, 'color': '#262422'},
                        {'body': True, 'at': [2.4, 0.5, 0], 'r': [0.55, 0.9, 1.4], 'rot': -0.2, 'color': '#2a2826', 'layer': 0},
                        # white wing bar
                        {'body': True, 'at': [-0.3, 0.4, 1.95], 'r': [0.6, 0.08, 0.1], 'rot': -0.2, 'color': '#ece4d4', 'layer': 0},
                        # grey rump
                        {'body': True, 'at': [-2.3, 0.9, 0], 'r': [0.8, 0.6, 1.2], 'rot': 0.3, 'color': '#8a8478', 'layer': 0}]}

TAXONOMY['sparrow'] = {'order': 'Passeriformes', 'family': 'Passeridae', 'genus': 'Passer', 'species': 'domesticus',
                       'authority': '(Linnaeus, 1758)', 'original': 'Fringilla domestica Linnaeus, 1758',
                       'ioc_url': 'https://www.worldbirdnames.com/bird/house-sparrow',
                       'gbif_url': 'https://www.gbif.org/species/5231190'}

SCIENCE_BIRD['sparrow'] = [
    {'title': 'Elgar (1986). House sparrows establish foraging flocks by giving chirrup calls if the resources are divisible. Animal Behaviour 34, 169-174',
     'url': 'https://doi.org/10.1016/0003-3472(86)90020-5'},
]

MODEL_NOTES['sparrow'] = (
    'The house sparrow is a songbird with the usual two-sided syrinx, but no study has measured its syrinx directly, '
    'so how it uses the two sides is not known. Almost everything it says is built from one note, the "cheep" or '
    '"chirrup": in our recordings a short harmonic sweep that dips and rises, with most of its energy between about '
    '3 and 6 kHz. Males repeat it at the nest as their song, flocks overlap it into a chatter, and chirps recruit '
    'flock-mates to food (Elgar 1986). The aggressive and alarm "chur-r-r" is a rattle of fast, broadband pulses. '
    'Carol uses its general songbird model (two independent sides, a throat cavity that follows the note, a beak that '
    'opens for high notes), fitted to songs, single chirps, flock chatter, a male display and alarm rattles. The '
    'rattles and dense chatter are noisy and only partly tonal, so they are the hardest part to fit.')

AREAS['sparrow'] = ['EU', 'NAF', 'WAS', 'SAS']
INTRODUCED['sparrow'] = ['QLD', 'NSW', 'VIC', 'TAS', 'SA', 'NZ', 'US', 'CA', 'MX', 'CAM', 'SAM', 'AFR', 'HI', 'WORLD']
RANGE_TEXT['sparrow'] = ('Europe, North Africa and Asia east to Siberia and the Indian subcontinent; introduced to the '
                         'Americas, southern Africa, eastern and southern Australia (kept out of Western Australia), '
                         'New Zealand, Hawaii and towns worldwide')
