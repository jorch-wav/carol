# Inca dove (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('incadove')
CALL_TYPES['incadove'] = {
    'Coo': ['307227', '1092842', '1031176', '1032123', '623956', '317560'],
    'Growl song': ['1196438', '940509'],
    'Pup call': ['440842', '621372'],
}
# from Elliot's plate: small, slim, long-tailed dove, grey-brown with dark-edged ('scaled') feathers, greyer head,
# pinkish-buff breast, buff belly, rufous primaries, dark tail with white outer tips, blackish bill, red eye, pink feet
LOOKS['incadove'] = {'body': [3.5, 2.3, 2.1], 'head': 1.15, 'neck': 0.85, 'tail': 4.3,
                     'beak': {'len': 0.7, 'depth': 0.3, 'curve': 0.1, 'hook': 0.03},
                     'colors': {'body': '#8a7a66', 'belly': '#c9a684', 'head': '#a39684', 'wing': '#766653', 'tail': '#5e5246',
                                'beak': '#2c2622', 'beak2': '#2c2622', 'eye': '#b8342a', 'legs': '#d07a7a'},
                     'accents': [{'body': True, 'at': [1.3, -0.4, 0], 'r': [1.2, 1.2, 1.6], 'rot': 0, 'color': '#c4a491', 'layer': 0},
                                 {'body': True, 'at': [-0.5, -1.0, 0], 'r': [1.6, 0.9, 1.5], 'rot': 0.1, 'color': '#cba57c', 'layer': 0},
                                 {'body': True, 'at': [-0.3, 0.5, 1.6], 'r': [1.6, 0.8, 0.6], 'rot': -0.15, 'color': '#6b5a48', 'layer': 0},
                                 {'body': True, 'at': [-1.5, 0.15, 1.7], 'r': [0.9, 0.3, 0.4], 'rot': -0.3, 'color': '#b4703c', 'layer': 0}]}
TAXONOMY['incadove'] = {'order': 'Columbiformes', 'family': 'Columbidae', 'genus': 'Columbina', 'species': 'inca',
                        'authority': '(Lesson, 1847)', 'original': 'Chamaepelia inca Lesson, 1847',
                        'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                        'gbif_url': 'https://www.gbif.org/species/2495863'}
SCIENCE_BIRD['incadove'] = [
    {'title': 'Johnston (1960). Behavior of the Inca Dove. Condor 62, 7-24', 'url': 'https://doi.org/10.2307/1365655'},
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746', 'url': 'https://doi.org/10.1111/evo.12988'},
    {'title': 'Goller & Larsen (1997). In situ biomechanics of the syrinx and sound generation in pigeons. J. Exp. Biol. 200, 2165-2176', 'url': 'https://doi.org/10.1242/jeb.200.16.2165'},
]
MODEL_NOTES['incadove'] = ('Nobody has studied the Inca dove\'s syrinx or filmed it cooing, so Carol borrows from its relatives: '
    'pigeons and ring doves coo with the bill shut into an inflated oesophagus that filters the sound down to its '
    'fundamental (Goller & Larsen 1997; Riede et al. 2016 list doves among the closed-mouth callers). The Inca dove\'s '
    'recordings agree: each note of the two-note "no-hope" coo is an arched, almost pure tone at about 0.75-0.95 kHz, '
    'its second harmonic 30-50 dB weaker. So Carol uses its dove body (body 3), like the pigeon, but the coo sits about '
    'an octave higher than a pigeon\'s, as suits a bird of only 30-60 g; closed-mouth calling is otherwise mostly found '
    'in larger birds (Riede et al. 2016), and how far this small dove\'s neck actually swells is not documented. The '
    'rough, pulsed "growl" song and the soft, low "pup" calls (about 0.35-0.6 kHz) are fitted too. The dry rattle of '
    'its wings on take-off is not a vocal sound and is not modelled.')
AREAS['incadove'] = ['MX', 'US', 'CAM']
RANGE_TEXT['incadove'] = 'South-western USA through Mexico (common in Mexico City) to Costa Rica'
