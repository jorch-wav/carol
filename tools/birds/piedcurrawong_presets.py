# Pied currawong (added 2026-12-01, city batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Australasia'].append('piedcurrawong')

CALL_TYPES['piedcurrawong'] = {
    'Song': ['1173908', '871215', '832717', '754208'],
    'Whistle': ['831892', '512990'],
    'Call': ['580877', '793886'],
    'Group': ['541270'],
    'Begging': ['357123'],
}

# From Gould's plate (Birds of Australia vol. II pl. 42): sooty black all over, bright yellow eye, long heavy black
# bill with a slight hook, white wing patch, white undertail and tail base, broad white tail tip. Built from the black
# currawong's LOOK: a little slimmer, longer tail, more white.
LOOKS['piedcurrawong'] = {'body': [4.5, 2.5, 2.3], 'head': 1.55, 'neck': 1.0, 'tail': 3.9,
                          'beak': {'len': 2.3, 'depth': 0.7, 'curve': 0.12, 'hook': 0.14},
                          'colors': {'body': '#222124', 'belly': '#29272a', 'head': '#1e1d20', 'wing': '#201f22', 'tail': '#1f1e21',
                                     'beak': '#141414', 'beak2': '#141414', 'eye': '#f2c81e', 'legs': '#1c1c1e'},
                          'accents': [
                              # broad white tail tip
                              {'body': True, 'at': [-7.4, -3.75, 0], 'r': [1.1, 0.55, 0.9], 'rot': 0.5, 'color': '#f2efe8', 'layer': 0},
                              # white undertail coverts and tail base
                              {'body': True, 'at': [-4.4, -2.0, 0], 'r': [1.0, 0.5, 0.85], 'rot': 0.5, 'color': '#efebe3', 'layer': 0},
                              # white patch at the base of the primaries
                              {'body': True, 'at': [-2.4, 0.1, 2.0], 'r': [0.85, 0.4, 0.15], 'rot': -0.2, 'color': '#efede6', 'layer': 0}]}

TAXONOMY['piedcurrawong'] = {'order': 'Passeriformes', 'family': 'Artamidae', 'genus': 'Strepera', 'species': 'graculina',
                             'authority': '(Shaw, 1790)', 'original': 'Corvus graculinus Shaw, 1790',
                             'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                             'gbif_url': 'https://www.gbif.org/species/2489448'}

SCIENCE_BIRD['piedcurrawong'] = [
    {'title': 'Readshaw (1968). The distribution, abundance and seasonal movements of the pied currawong, Strepera graculina (Shaw), an important bird predator of Phasmatidae, in eastern Australia. Aust. J. Zool. 16, 37-47',
     'url': 'https://doi.org/10.1071/zo9680037'},
    {'title': 'Major, Gowing & Kendal (1996). Nest predation in Australian urban environments and the role of the pied currawong, Strepera graculina. Aust. J. Ecol. 21, 399-409',
     'url': 'https://doi.org/10.1111/j.1442-9993.1996.tb00626.x'},
    {'title': 'Menkhorst & Morley (2017). The Otway Forester Strepera graculina ashbyi: a neglected and misunderstood subspecies of the Pied Currawong. Aust. Field Ornithol. 34, 37-46',
     'url': 'https://doi.org/10.20938/af034037046'},
]

MODEL_NOTES['piedcurrawong'] = (
    'The pied currawong is a songbird with the usual two-sided syrinx, but no currawong syrinx has been studied, so how '
    'it shares its notes between the two sides is not known, and no study of its voice was found. Its ringing '
    '"curra-wong" calls are clean harmonic stacks much like those of the black currawong already in Carol: in our '
    'recordings a fundamental of about 0.65-0.85 kHz with the second harmonic (1.2-1.6 kHz) loudest, where the black '
    'currawong sits a little higher (about 0.88 kHz, loudest near 1.8 kHz). The pied bird adds a pure rising-and-falling '
    'wolf-whistle (about 1 to 2.75 kHz and back), arched whistles, a fast rattling flock call near 2 kHz and harsh '
    'begging notes. Carol uses its general songbird model (two independent sides, a nonlinear labial oscillator, a '
    'throat and beak that filter the sound), fitted to songs from the mainland and Lord Howe Island, whistles, calls, '
    'a calling flock and begging. The near-pure whistles suit the model well; the dense flock and the broadband begging '
    'notes are the hardest part to fit.')

AREAS['piedcurrawong'] = ['QLD', 'NSW', 'VIC', 'SA']
RANGE_TEXT['piedcurrawong'] = 'Eastern Australia from Cape York to western Victoria (recently south-eastern South Australia); Lord Howe Island'
