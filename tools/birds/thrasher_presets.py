# Curve-billed thrasher / cuitlacoche (added 2026-11-30, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('thrasher')

CALL_TYPES['thrasher'] = {
    'Song': ['927851', '1107040', '611110', '1091249'],
    'Mimicry': ['620781'],
    'Whit-wheet': ['818080', '678344', '554910', '593444'],
}

# Fuertes' Bird-Lore plate (1916, fig. 4): grey-brown above, buff-grey breast with soft darker spots, paler belly, faint
# pale wing bars, long dark tail, orange eye, long down-curved blackish bill, dark legs. Shape from the mockingbird's
# look: similar size, heavier body, shorter tail, much longer curved bill.
LOOKS['thrasher'] = {
    'body': [3.9, 2.5, 2.3], 'head': 1.45, 'neck': 0.7, 'tail': 3.8,
    'beak': {'len': 1.75, 'depth': 0.36, 'curve': 0.55, 'hook': 0.02},
    'colors': {'body': '#6b6451', 'belly': '#b3a68c', 'head': '#655a4c', 'wing': '#5b5444', 'tail': '#4e4a42',
               'beak': '#25221e', 'beak2': '#25221e', 'eye': '#e8801c', 'legs': '#4e4840'},
    'accents': [
        # buff-grey spotted breast
        {'body': True, 'at': [1.6, -0.3, 0], 'r': [1.5, 1.3, 1.8], 'rot': -0.2, 'color': '#9c8b70', 'layer': 0},
        # pale wing bar
        {'body': True, 'at': [-0.3, 0.4, 1.95], 'r': [0.6, 0.08, 0.1], 'rot': -0.2, 'color': '#d8d0c0', 'layer': 0}],
}

TAXONOMY['thrasher'] = {'order': 'Passeriformes', 'family': 'Mimidae', 'genus': 'Toxostoma', 'species': 'curvirostre',
                        'authority': '(Swainson, 1827)', 'original': 'Orpheus curvirostris Swainson, 1827',
                        'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                        'gbif_url': 'https://www.gbif.org/species/5231688'}

SCIENCE_BIRD['thrasher'] = [
    {'title': 'Suthers, Goller & Hartley (1994). Motor dynamics of song production by mimic thrushes. J. Neurobiol. 25, 917-936',
     'url': 'https://doi.org/10.1002/neu.480250803'},
    {'title': 'Suthers, Goller & Hartley (1996). Motor stereotypy and diversity in songs of mimic thrushes. J. Neurobiol. 30, 231-245',
     'url': 'https://doi.org/10.1002/(SICI)1097-4695(199606)30:2<231::AID-NEU5>3.0.CO;2-6'},
]

MODEL_NOTES['thrasher'] = (
    'No one has measured the curve-billed thrasher\'s syrinx, but its close relative the brown thrasher is one of the '
    'best-studied songbirds: airflow in each half of its syrinx shows the two sides taking turns within a song and '
    'sometimes sounding together, seldom in harmony, with the right side making the higher notes (Suthers et al. 1994, '
    '1996). Carol\'s songbird model has exactly that: two independent sides with a side switch and a second voice. '
    'The loud "whit-wheet" call is a pair of steep up-sweeps from about 1.5 to 6 kHz, which tests how fast the model '
    'can glide; the song is a fast run of varied notes at about 2-4.5 kHz with some copied phrases. Its long curved '
    'bill may shape the sound too, but that has not been studied; Carol\'s beak is a simple open-close filter.')

AREAS['thrasher'] = ['US', 'MX']
RANGE_TEXT['thrasher'] = 'South-western USA (Arizona to west Texas, Colorado and Kansas) through most of Mexico to Oaxaca'
