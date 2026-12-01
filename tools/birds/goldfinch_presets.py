# Lesser goldfinch (added 2026-12-01, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('goldfinch')

CALL_TYPES['goldfinch'] = {
    'Song': ['678358', '678359', '419038', '587177', '331908'],
    'Calls and song': ['428720', '428721'],
    'Call': ['428724', '587174'],
    'Begging': ['755164'],
}

# Black-backed male, fig. 1 of the Boundary Survey plate (1859): glossy black cap, back, wings and tail, bright yellow
# throat and underparts, white patch at the base of the primaries and white in the tail, short conical grey bill.
# Tiny finch (9-12 cm), short notched tail.
LOOKS['goldfinch'] = {'body': [2.9, 2.1, 1.9], 'head': 1.45, 'neck': 0.45, 'tail': 2.3,
                      'beak': {'len': 0.62, 'depth': 0.5, 'curve': 0.15, 'hook': 0},
                      'colors': {'body': '#1c1b18', 'belly': '#f2d630', 'head': '#161616', 'wing': '#141414', 'tail': '#181818',
                                 'beak': '#6e6c68', 'beak2': '#8a8680', 'eye': '#2a1a12', 'legs': '#8a8078'},
                      'accents': [
                          # yellow throat and lower face below the black cap
                          {'at': [0.55, -0.6, 0.45], 'r': [0.7, 0.5, 0.42], 'rot': 0, 'color': '#f2d630'},
                          # white wing patch (base of the primaries)
                          {'body': True, 'at': [-0.6, 0.3, 1.75], 'r': [0.55, 0.3, 0.18], 'rot': -0.2, 'color': '#f2f0e8', 'layer': 0},
                          # yellow flanks and breast
                          {'body': True, 'at': [1.2, -0.6, 0], 'r': [1.5, 1.3, 1.7], 'rot': -0.2, 'color': '#f0d22c', 'layer': 0}]}

TAXONOMY['goldfinch'] = {'order': 'Passeriformes', 'family': 'Fringillidae', 'genus': 'Spinus', 'species': 'psaltria',
                         'authority': '(Say, 1822)', 'original': 'Fringilla psaltria Say, 1822',
                         'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                         'gbif_url': 'https://www.gbif.org/species/5231647'}

SCIENCE_BIRD['goldfinch'] = [
    {'title': 'Coutlee (1971). Vocalizations in the genus Spinus. Animal Behaviour 19, 556-565',
     'url': 'https://doi.org/10.1016/s0003-3472(71)80112-4'},
]

MODEL_NOTES['goldfinch'] = (
    'The lesser goldfinch is a songbird with the usual two-sided syrinx, but no one has studied its syrinx, so how it '
    'divides notes between the sides is not known. Its song is a rambling jumble of chips, slurs, trills and buzzes at '
    'about 2.5-8 kHz with sweeps to 10 kHz, often borrowing other birds\' calls; its plaintive whistles are nearly pure, '
    'level or falling tones near 3.5-5 kHz, and some calls are harmonic stacks with a fundamental near 2-3 kHz. Carol '
    'uses its general songbird model (body 0: two independent sides, a throat cavity that follows the note, a beak that '
    'opens for high notes), fitted to Mexico City-area songs, calls and begging. The imitations of other species and the '
    'broadband "chig" notes are only roughly matched.')

AREAS['goldfinch'] = ['US', 'MX', 'CAM', 'SAM']
RANGE_TEXT['goldfinch'] = 'Western USA through Mexico and Central America to Venezuela and Peru'
