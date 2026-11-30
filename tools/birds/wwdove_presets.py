# White-winged dove (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('wwdove')
CALL_TYPES['wwdove'] = {
    'Song': ['878988', '782416', '732626', '915046', '1084260', '1000296', '1085857'],
    'Call': ['1010599'],
    'Display coo': ['1106379', '660907'],
    'Aggressive call': ['1196455'],
}
# Edwards' plate plus the published description: stocky dove, olive/greyish-brown above, buffy-brown head and breast,
# blue-grey belly, white edge along the folded wing, blackish flight feathers, short rounded tail with white
# corners, black cheek streak, crimson eye in bare blue skin, blackish bill, pinkish-red feet
LOOKS['wwdove'] = {'body': [4.0, 2.6, 2.4], 'head': 1.25, 'neck': 1.0, 'tail': 2.6,
                   'beak': {'len': 0.95, 'depth': 0.34, 'curve': 0.1, 'hook': 0.04},
                   'colors': {'body': '#8c806c', 'belly': '#a9a6a6', 'head': '#a38a68', 'wing': '#7c7262', 'tail': '#6c6862',
                              'beak': '#262628', 'beak2': '#262628', 'eye': '#c0222c', 'legs': '#d0606a'},
                   'accents': [{'at': [0.5, 0.3, 0.72], 'r': [0.36, 0.3, 0.2], 'rot': 0, 'color': '#3f74c4'},
                               {'at': [0.2, -0.45, 0.75], 'r': [0.38, 0.08, 0.2], 'rot': 0.4, 'color': '#1e1c1c'},
                               {'at': [-0.15, -1.1, 0.75], 'r': [0.9, 0.7, 0.3], 'rot': 0.3, 'color': '#9a7a8e'},
                               {'body': True, 'at': [1.4, -0.3, 0], 'r': [1.3, 1.3, 1.7], 'rot': 0, 'color': '#b39a7c', 'layer': 0},
                               {'body': True, 'at': [0.2, 0.1, 2.05], 'r': [1.6, 0.17, 0.12], 'rot': -0.2, 'color': '#f2f0ea', 'layer': 0},
                               {'body': True, 'at': [-1.7, 0.35, 1.9], 'r': [1.2, 0.35, 0.3], 'rot': -0.25, 'color': '#2e2a28', 'layer': 0}]}
TAXONOMY['wwdove'] = {'order': 'Columbiformes', 'family': 'Columbidae', 'genus': 'Zenaida', 'species': 'asiatica',
                      'authority': '(Linnaeus, 1758)', 'original': 'Columba asiatica Linnaeus, 1758',
                      'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                      'gbif_url': 'https://www.gbif.org/species/2495370'}
SCIENCE_BIRD['wwdove'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746', 'url': 'https://doi.org/10.1111/evo.12988'},
    {'title': 'Goller & Larsen (1997). In situ biomechanics of the syrinx and sound generation in pigeons. J. Exp. Biol. 200, 2165-2176', 'url': 'https://doi.org/10.1242/jeb.200.16.2165'},
]
MODEL_NOTES['wwdove'] = ('No one has studied the white-winged dove\'s syrinx or filmed it cooing, so Carol follows its relatives: '
    'pigeons and ring doves coo with the bill shut into an inflated oesophagus, which filters the sound down to its '
    'fundamental (Goller & Larsen 1997; Riede et al. 2016 list doves among the closed-mouth callers). The song fits: '
    'its "who-cooks-for-you" coos are near-pure tones at about 0.55-0.75 kHz with only a faint second harmonic. So Carol '
    'uses its dove body (body 3), like the pigeon. The aggressive "errUah"-type calls and display coos are rougher, with '
    'strong partials up to about 2 kHz, which the closed-beak filter would normally remove; whether the bird opens its '
    'bill for them is not documented, so the dove model may match them less well. Wing claps and flapping in some '
    'recordings are not vocal and are not modelled.')
AREAS['wwdove'] = ['MX', 'US', 'CAM']
RANGE_TEXT['wwdove'] = 'South-western USA through Mexico and Central America to Panama; Greater Antilles; introduced to Florida'
