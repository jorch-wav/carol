# Little wattlebird (added 2026-12-01, Melbourne batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Australasia'].append('littlewattlebird')

CALL_TYPES['littlewattlebird'] = {
    'Song': ['505693', '1062536', '745758', '567794'],
    'Call': ['185970', '871688', '935532', '656886'],
    'Cough': ['571165'],
    'Begging': ['1072340'],
}

# From Gould's plate (Birds of Australia vol. IV pl. 56, Anthochaera mellivora): slim, long-tailed, dark grey-brown above
# with fine white streaks, paler grey throat and breast heavily streaked white, rufous patch in the wing, white-tipped
# tail feathers, long slightly curved black bill, dark grey legs; no wattles. Eye blue-grey (Birds in Backyards).
# Shape from the red wattlebird, slimmer and longer-tailed.
LOOKS['littlewattlebird'] = {'body': [3.9, 2.0, 1.85], 'head': 1.25, 'neck': 1.0, 'tail': 3.9,
                             'beak': {'len': 1.9, 'depth': 0.36, 'curve': 0.3, 'hook': 0},
                             'colors': {'body': '#554f4a', 'belly': '#9b9189', 'head': '#55514e', 'wing': '#5f564d', 'tail': '#56504b',
                                        'beak': '#2a2624', 'beak2': '#2a2624', 'eye': '#7d8b96', 'legs': '#4c4845'},
                             'accents': [
                                 # pale, white-streaked throat and breast
                                 {'body': True, 'at': [2.2, 0.2, 0], 'r': [1.0, 1.2, 1.5], 'rot': -0.4, 'color': '#8e857c', 'layer': 0},
                                 # rufous wing patch
                                 {'body': True, 'at': [-0.6, -0.1, 1.95], 'r': [1.0, 0.3, 0.15], 'rot': -0.2, 'color': '#9a5a32', 'layer': 0},
                                 # pale tail tip
                                 {'body': True, 'at': [-7.5, -3.65, 0], 'r': [0.5, 0.35, 0.9], 'rot': 0.5, 'color': '#d8d2c8', 'layer': 0}]}

TAXONOMY['littlewattlebird'] = {'order': 'Passeriformes', 'family': 'Meliphagidae', 'genus': 'Anthochaera', 'species': 'chrysoptera',
                                'authority': '(Latham, 1801)', 'original': 'Merops chrysoptera Latham, 1801',
                                'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                                'gbif_url': 'https://www.gbif.org/species/2487149'}

SCIENCE_BIRD['littlewattlebird'] = []

MODEL_NOTES['littlewattlebird'] = (
    'The little wattlebird is a songbird with the usual two-sided syrinx, but no study has looked at its syrinx or '
    'measured its calls, so how it makes its cackles is not known. Gould (1848) watched males call: they jerk the tail '
    'up, throw the head back and swell the throat, as if the harsh, guttural notes took great effort; a swollen throat '
    'fits the way songbirds enlarge the cavity above the syrinx to shape their sound. In our recordings, mostly from '
    'Melbourne and elsewhere in Victoria, the cackles are dense harmonic stacks on a fundamental near 0.6 kHz reaching '
    'about 10 kHz, the tonal "yekkop"-type notes have a fundamental near 0.9 kHz, and fledglings beg with a chip rising '
    'from about 1.2 to 2.5 kHz. Carol uses its general songbird model (two independent sides, a nonlinear labial '
    'oscillator that can go rough, a throat and beak that filter the sound), fitted to songs, calls, territorial coughs '
    'and begging. The rough, noisy cackles are only partly tonal, so they are the hardest part to fit.')

AREAS['littlewattlebird'] = ['QLD', 'NSW', 'VIC', 'TAS', 'SA']
RANGE_TEXT['littlewattlebird'] = 'Coastal south-eastern Australia, from south-east Queensland to south-east South Australia and Kangaroo Island, and Tasmania'
