# European herring gull (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('gull')

CALL_TYPES['gull'] = {
    'Long call': ['412743', '412742', '1032692', '798407'],
    'Alarm': ['804195', '804205'],
    'Call': ['483098', '1150087'],
    'Flight call': ['1025218'],
    'Begging': ['845875'],
}

# Adult in breeding plumage, colours sampled from Gould's plate (Birds of Great Britain vol. V pl. 59):
# white head and body, pale blue-grey mantle, black wingtips with white "mirrors", yellow bill with a red
# gonys spot, pale yellow eye, flesh-pink legs.
LOOKS['gull'] = {'body': [4.7, 2.6, 2.4], 'head': 1.35, 'neck': 1.0, 'tail': 2.1,
                 'beak': {'len': 1.7, 'depth': 0.6, 'curve': 0.1, 'hook': 0.2},
                 'colors': {'body': '#f3f1ec', 'belly': '#f7f5f0', 'head': '#f7f5f1', 'wing': '#9aa6b2', 'tail': '#f1efea',
                            'beak': '#efcc3c', 'beak2': '#e9c232', 'eye': '#e9dc8a', 'legs': '#e6b2a6'},
                 'accents': [{'body': True, 'at': [-2.9, 0.62, 1.95], 'r': [0.95, 0.36, 0.3], 'rot': -0.18, 'color': '#1d1d1f', 'layer': 0},
                             {'body': True, 'at': [-3.5, 0.7, 2.0], 'r': [0.2, 0.12, 0.2], 'rot': -0.18, 'color': '#f5f4f0', 'layer': 0},
                             {'at': [2.35, -0.5, 0.18], 'r': [0.18, 0.12, 0.1], 'rot': 0, 'color': '#d8382a'}]}

TAXONOMY['gull'] = {'order': 'Charadriiformes', 'family': 'Laridae', 'genus': 'Larus', 'species': 'argentatus',
                    'authority': 'Pontoppidan, 1763', 'original': 'Larus argentatus Pontoppidan, 1763',
                    'ioc_url': 'https://www.worldbirdnames.org/new/bow/gulls/',
                    'gbif_url': 'https://www.gbif.org/species/2481139'}

SCIENCE_BIRD['gull'] = [
    {'title': 'Tinbergen (1960). Comparative studies of the behaviour of gulls (Laridae): a progress report. Behaviour 15, 1-69',
     'url': 'https://doi.org/10.1163/156853960X00098'},
    {'title': 'Frings, Frings, Jumber, Busnel, Giban & Gramet (1958). Reactions of American and French species of Corvus and Larus to recorded communication signals tested reciprocally. Ecology 39, 126-131',
     'url': 'https://doi.org/10.2307/1929974'},
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]

MODEL_NOTES['gull'] = (
    'Gulls are not songbirds: like other shorebirds they have a tracheobronchial syrinx with a vibrating membrane '
    'on each side, worked by far fewer muscles than a songbird\'s. Nobody has measured a herring gull\'s syrinx in '
    'action, so how the two sides share the work is not known. The calls are given with the bill wide open (the '
    'long call starts with the head bowed and ends with it thrown up, mouth agape), and closed-mouth calling is not '
    'reported for gulls, so Carol uses its open-mouth non-songbird model, the same as the kookaburra and the '
    'stone-curlew. In our recordings the calls are rich harmonic stacks: the fundamental sits at about 1-1.5 kHz with '
    'overtones up to 4-5 kHz; the begging calls of young gulls are thinner and higher (about 3-4.5 kHz).')

AREAS['gull'] = ['EU']
RANGE_TEXT['gull'] = 'Coasts and lakes of north-western Europe, from Iceland and Britain to Scandinavia and north-west Russia'
