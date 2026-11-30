# Common nightingale (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('nightingale')

CALL_TYPES['nightingale'] = {
    'Song': ['1192280', '1154133', '1146834', '1141464'],
    'Crescendo': ['1142090'],
    'Night song': ['760864'],
    'Counter-song': ['939042'],
    'Call': ['770394', '800482', '793029'],
    'Alarm': ['828786'],
}

# Colours sampled from Gould's plate (Birds of Great Britain vol. II pl. 56): warm brown upperparts, rufous tail,
# buff-white underparts and throat, dark eye with a pale ring, pinkish-brown legs. Robin-like shape, a little
# slimmer, with a longer tail.
LOOKS['nightingale'] = {'body': [4.0, 2.5, 2.3], 'head': 1.5, 'neck': 0.6, 'tail': 3.2,
                        'beak': {'len': 1.05, 'depth': 0.36, 'curve': 0.06, 'hook': 0},
                        'colors': {'body': '#74523a', 'belly': '#e0d2b8', 'head': '#6a4c36', 'wing': '#7b5438', 'tail': '#924f2e',
                                   'beak': '#4a3c32', 'beak2': '#a8907a', 'eye': '#16110e', 'legs': '#b89a86'},
                        'accents': [{'at': [0.75, -0.6, 0.5], 'r': [0.7, 0.55, 0.42], 'rot': 0.2, 'color': '#ece3d2'},
                                    {'at': [0.42, 0.25, 0.62], 'r': [0.2, 0.2, 0.12], 'rot': 0, 'color': '#e8dcc6'},
                                    {'body': True, 'at': [1.2, -1.0, 0], 'r': [1.7, 0.9, 1.9], 'rot': -0.2, 'color': '#c9b293', 'layer': 0}]}

TAXONOMY['nightingale'] = {'order': 'Passeriformes', 'family': 'Muscicapidae', 'genus': 'Luscinia', 'species': 'megarhynchos',
                           'authority': 'C. L. Brehm, 1831', 'original': 'Luscinia megarhynchos C. L. Brehm, 1831',
                           'ioc_url': 'https://www.worldbirdnames.com/bird/common-nightingale',
                           'gbif_url': 'https://www.gbif.org/species/7660710'}

SCIENCE_BIRD['nightingale'] = [
    {'title': 'Brumm (2004). The impact of environmental noise on song amplitude in a territorial bird. J. Anim. Ecol. 73, 434-440',
     'url': 'https://doi.org/10.1111/j.0021-8790.2004.00814.x'},
    {'title': 'Kipper, Mundry, Sommer, Hultsch & Todt (2006). Song repertoire size is correlated with body measures and arrival date in common nightingales, Luscinia megarhynchos. Animal Behaviour 71, 211-217',
     'url': 'https://doi.org/10.1016/j.anbehav.2005.04.011'},
]

MODEL_NOTES['nightingale'] = (
    'The nightingale is a songbird, so it has the two-sided songbird syrinx, but no study has measured its syrinx '
    'directly, and how it shares its notes between the two sides is not known. Its song is built from a very large '
    'set of song types (about 190 on average per male): pure whistles, rapid trills, buzzes and gurgles at about '
    '1-9 kHz, including the famous slow crescendo of sobbing whistles at about 1.2-1.5 kHz. Carol uses its general '
    'songbird model (two independent sides, a throat cavity that follows the note, a beak that opens for high notes) '
    'and fits it to songs, the crescendo, night song and the calls: a whistled "hweet" near 3-4 kHz and a croaking '
    '"krrr" alarm, which is noisy and only partly tonal, so the model can catch its rhythm better than its texture.')

AREAS['nightingale'] = ['EU', 'NAF', 'WAS', 'AFR']
RANGE_TEXT['nightingale'] = 'Breeds in Europe, North Africa and western to central Asia; winters in tropical Africa'
