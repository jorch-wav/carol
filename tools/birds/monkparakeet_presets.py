# Monk parakeet (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Neotropics'].append('monkparakeet')
CALL_TYPES['monkparakeet'] = {
    'Nest chatter': ['829481', '620674', '391507'],
    'Call': ['824384', '682586', '631973', '755161'],
    'Duet': ['196520'],
    'Flight call': ['823442'],
}
# wild-type bird: bright green above, pale grey forehead, face, throat and breast (finely scalloped), yellowish-green
# belly, blue flight feathers, long tapering green tail, orange hooked bill, dark eye, grey feet. Barraband's plate
# paints the grey too blue, so the greys follow the published description.
LOOKS['monkparakeet'] = {'body': [3.8, 2.5, 2.3], 'head': 1.45, 'neck': 0.6, 'tail': 4.2,
                         'beak': {'len': 0.75, 'depth': 0.75, 'curve': 0.65, 'hook': 0.35},
                         'colors': {'body': '#5f9e36', 'belly': '#b4c46a', 'head': '#6aa83a', 'wing': '#4a8a32', 'tail': '#4f9440',
                                    'beak': '#e8984a', 'beak2': '#d88a40', 'eye': '#3a2618', 'legs': '#8a8c88'},
                         'accents': [{'at': [0.55, -0.5, 0.55], 'r': [0.8, 0.8, 0.55], 'rot': 0, 'color': '#b9bdba'},
                                     {'at': [0.95, 0.45, 0], 'r': [0.45, 0.35, 0.6], 'rot': 0, 'color': '#c2c6c2'},
                                     {'body': True, 'at': [2.1, -0.4, 0], 'r': [1.4, 1.4, 1.8], 'rot': 0, 'color': '#aeb3ad', 'layer': 0},
                                     {'body': True, 'at': [-1.4, 0.3, 1.7], 'r': [1.4, 0.4, 0.4], 'rot': -0.2, 'color': '#3a5aa8', 'layer': 0}]}
TAXONOMY['monkparakeet'] = {'order': 'Psittaciformes', 'family': 'Psittacidae', 'genus': 'Myiopsitta', 'species': 'monachus',
                            'authority': '(Boddaert, 1783)', 'original': 'Psittacus monachus Boddaert, 1783',
                            'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                            'gbif_url': 'https://www.gbif.org/species/2479407'}
SCIENCE_BIRD['monkparakeet'] = [
    {'title': 'Ohms, Beckers, ten Cate & Suthers (2012). Vocal tract articulation revisited: the case of the monk parakeet. J. Exp. Biol. 215, 85-92', 'url': 'https://doi.org/10.1242/jeb.064717'},
    {'title': 'Beckers, Nelson & Suthers (2004). Vocal-tract filtering by lingual articulation in a parrot. Current Biology 14, 1592-1597', 'url': 'https://doi.org/10.1016/j.cub.2004.08.057'},
    {'title': 'Smeele, Tyndel, Aplin & McElreath (2023). Multilevel Bayesian analysis of monk parakeet contact calls shows dialects between European cities. Behavioral Ecology 35, arad093', 'url': 'https://doi.org/10.1093/beheco/arad093'},
    {'title': 'Larsen & Goller (2002). Direct observation of syringeal muscle function in songbirds and a parrot. J. Exp. Biol. 205, 25-35', 'url': 'https://doi.org/10.1242/jeb.205.1.25'},
]
MODEL_NOTES['monkparakeet'] = ('The monk parakeet is the parrot whose voice has been studied most closely. Like other parrots it has a '
    'single sound source in the syrinx, and the sound is then shaped by the windpipe, mouth and a big, mobile tongue: '
    'moving the tongue shifts the mouth\'s resonances much as we shape vowels (Beckers et al. 2004), and X-ray films of '
    'calling birds show the tongue rising and falling, the beak opening wider for louder calls, and even the windpipe '
    'shortening (Ohms et al. 2012). So Carol uses its parrot model (body 2). Its calls are harsh, pulsed harmonic '
    'stacks with partials about 0.8 kHz apart, loudest at about 2.5-4.5 kHz. The preset is fitted to six native-range '
    'recordings from Argentina and southern Brazil and three of the feral birds of Mexico City; feral populations '
    'develop their own call "dialects" (Smeele et al. 2023), which this mix does not try to separate.')
AREAS['monkparakeet'] = ['SAM']
INTRODUCED['monkparakeet'] = ['MX', 'US', 'EU']
RANGE_TEXT['monkparakeet'] = 'Argentina, Uruguay, Paraguay, s Bolivia and s Brazil; introduced to Mexico City and 90+ Mexican cities, the USA and Europe'
