# Noisy miner (added 2026-12-01, Melbourne batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Australasia'].append('noisyminer')

CALL_TYPES['noisyminer'] = {
    'Call': ['1173624', '1054929', '387136', '1173008'],
    'Alarm': ['1069593'],
    'Mobbing chorus': ['740464', '560843'],
    'Begging': ['937183'],
    'Dawn song': ['290092', '355030'],
}

# From Gould's plate (Birds of Australia vol. IV pl. 76, Myzantha garrula): grey above with darker wings, white below with
# grey scalloping on the breast, black crown and black cheek patch, whitish forehead, bare yellow skin behind the eye,
# olive-yellow panel in the folded wing, white-tipped tail, bright orange-yellow bill and legs. Body shape from the bell
# miner (same genus) but larger and longer-tailed.
LOOKS['noisyminer'] = {'body': [4.0, 2.3, 2.1], 'head': 1.45, 'neck': 0.85, 'tail': 3.3,
                       'beak': {'len': 1.25, 'depth': 0.45, 'curve': 0.18, 'hook': 0},
                       'colors': {'body': '#78756d', 'belly': '#e2ddd2', 'head': '#a3a199', 'wing': '#6b665c', 'tail': '#6e695f',
                                  'beak': '#e8b81e', 'beak2': '#d9a817', 'eye': '#2c2420', 'legs': '#dcb43c'},
                       'accents': [
                           # black crown
                           {'at': [0.0, 0.62, 0], 'r': [1.12, 0.55, 1.0], 'rot': 0, 'color': '#1f1e20'},
                           # black cheek patch below and behind the eye
                           {'at': [0.25, -0.22, 0.72], 'r': [0.62, 0.55, 0.28], 'rot': 0, 'color': '#1c1b1d'},
                           # bare yellow skin behind the eye
                           {'at': [0.18, 0.34, 0.74], 'r': [0.32, 0.22, 0.18], 'rot': 0, 'color': '#e3c43a'},
                           # whitish forehead and lores
                           {'at': [1.05, 0.22, 0.42], 'r': [0.42, 0.3, 0.38], 'rot': 0, 'color': '#e8e4da'},
                           # olive-yellow panel in the folded wing
                           {'body': True, 'at': [-0.8, 0.0, 2.1], 'r': [1.5, 0.3, 0.15], 'rot': -0.25, 'color': '#b09a3e', 'layer': 0},
                           # white tail tip
                           {'body': True, 'at': [-7.0, -3.6, 0], 'r': [0.6, 0.4, 1.0], 'rot': 0.5, 'color': '#e9e4d8', 'layer': 0}]}

TAXONOMY['noisyminer'] = {'order': 'Passeriformes', 'family': 'Meliphagidae', 'genus': 'Manorina', 'species': 'melanocephala',
                          'authority': '(Latham, 1801)', 'original': 'Gracula melanocephala Latham, 1801',
                          'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                          'gbif_url': 'https://www.gbif.org/species/2487365'}

SCIENCE_BIRD['noisyminer'] = [
    {'title': 'Holt, Barati & McDonald (2017). The complex acoustic repertoire of a highly social species, the Noisy Miner, Manorina melanocephala. Emu 117, 19-30',
     'url': 'https://doi.org/10.1080/01584197.2016.1252508'},
    {'title': 'Cunningham & Magrath (2017). Functionally referential alarm calls in noisy miners communicate about predator behaviour. Animal Behaviour 129, 171-179',
     'url': 'https://doi.org/10.1016/j.anbehav.2017.05.021'},
    {'title': 'Farrow, Barati & McDonald (2020). Cooperative bird discriminates between individuals based purely on their aerial alarm calls. Behavioral Ecology 31, 440-447',
     'url': 'https://doi.org/10.1093/beheco/arz182'},
    {'title': "Lowry, Lill & Wong (2012). How noisy does a noisy miner have to be? Amplitude adjustments of alarm calls in an avian urban 'adapter'. PLoS ONE 7, e29960",
     'url': 'https://doi.org/10.1371/journal.pone.0029960'},
]

MODEL_NOTES['noisyminer'] = (
    'The noisy miner is a songbird with the usual two-sided syrinx, but nobody has studied its syrinx, so how it shares '
    'its calls between the two sides is not known. What has been studied is what the calls mean: a large repertoire of '
    'mostly harsh single notes (Holt et al. 2017), broad-band "churr" alarms that rally the colony to mob, and a '
    'narrow-band whistled alarm for hawks overhead that tells others about the predator\'s behaviour (Cunningham & '
    'Magrath 2017) and even who is calling (Farrow et al. 2020). In our recordings, from Melbourne\'s suburbs and '
    'elsewhere in the south-east, most calls are fast up-sweeps starting near 2-3 kHz with strong harmonics to 7-9 kHz, '
    'the mobbing churr is a dense pulsed stack on a fundamental near 1.1 kHz, and the dawn-song notes sit near '
    '2.3-2.9 kHz. Carol uses its general songbird model (two independent sides, a nonlinear labial oscillator that can '
    'go rough, a throat and beak that filter the sound), fitted to calls, alarms, a mobbing chorus, begging and dawn '
    'song. The mobbing chorus is several birds at once, so the fit can only catch its overall texture. The whistled '
    'hawk alarm is not in the recordings used.')

AREAS['noisyminer'] = ['QLD', 'NSW', 'VIC', 'TAS', 'SA']
RANGE_TEXT['noisyminer'] = 'Eastern and south-eastern Australia, from north Queensland to south-east South Australia, and eastern Tasmania'
