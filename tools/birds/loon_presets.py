# Common loon (added 2026-11-30): executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('loon')

CALL_TYPES['loon'] = {
    'Wail': ['1154922', '436665', '824369'],
    'Tremolo': ['751279', '189383', '569715'],
    'Yodel': ['1009388', '601772', '832712'],
    'Night calls': ['659476'],
    'Fight': ['756930'],
}

# Audubon pl. 306, adult in breeding plumage: glossy blue-green black head and neck, striped white necklace,
# black back chequered white, white underparts, black dagger bill, red eye. Long low body, very short tail.
LOOKS['loon'] = {
    'body': [5.2, 2.4, 2.4], 'head': 1.5, 'neck': 1.3, 'tail': 1.2,
    'beak': {'len': 2.5, 'depth': 0.6, 'curve': 0.02, 'hook': 0},
    'colors': {'body': '#1c1c18', 'belly': '#ece8dc', 'head': '#143437', 'wing': '#22221c', 'tail': '#1a1a16',
               'beak': '#1a1a1a', 'beak2': '#262626', 'eye': '#c0281c', 'legs': '#3a3a36'},
    'accents': [
        # striped white necklace on the throat/neck side
        {'at': [-0.35, -1.55, 0.95], 'r': [0.55, 0.32, 0.3], 'rot': -0.3, 'color': '#e8e4da'},
        # white spots/chequers on the black back
        {'body': True, 'at': [-1.5, 1.3, 1.79], 'r': [0.24, 0.18, 0.14], 'rot': 0, 'color': '#e8e4da', 'layer': 0},
        {'body': True, 'at': [-0.5, 1.5, 1.76], 'r': [0.24, 0.18, 0.14], 'rot': 0, 'color': '#e8e4da', 'layer': 0},
        {'body': True, 'at': [0.5, 1.3, 1.9], 'r': [0.24, 0.18, 0.14], 'rot': 0, 'color': '#e8e4da', 'layer': 0},
        {'body': True, 'at': [-1.0, 0.8, 2.12], 'r': [0.24, 0.18, 0.14], 'rot': 0, 'color': '#e8e4da', 'layer': 0},
        {'body': True, 'at': [0.2, 0.7, 2.19], 'r': [0.24, 0.18, 0.14], 'rot': 0, 'color': '#e8e4da', 'layer': 0},
        {'body': True, 'at': [-2.2, 1.0, 1.83], 'r': [0.24, 0.18, 0.14], 'rot': 0, 'color': '#e8e4da', 'layer': 0}],
}

TAXONOMY['loon'] = {'order': 'Gaviiformes', 'family': 'Gaviidae', 'genus': 'Gavia', 'species': 'immer',
                    'authority': '(Brünnich, 1764)', 'original': 'Colymbus immer Brünnich, 1764',
                    'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                    'gbif_url': 'https://www.gbif.org/species/2481962'}

SCIENCE_BIRD['loon'] = [
    {'title': 'Mager, Walcott & Piper (2007). Male common loons, Gavia immer, communicate body mass and condition through dominant frequencies of territorial yodels. Animal Behaviour 73, 683-690',
     'url': 'https://doi.org/10.1016/j.anbehav.2006.10.009'},
    {'title': 'Walcott, Mager & Piper (2006). Changing territories, changing tunes: male loons, Gavia immer, change their vocalizations when they change territories. Animal Behaviour 71, 673-683',
     'url': 'https://doi.org/10.1016/j.anbehav.2005.07.011'},
    {'title': 'Mager & Walcott (2014). Dynamics of an aggressive vocalization in the common loon (Gavia immer): a review. Waterbirds 37 (sp1), 37-46',
     'url': 'https://doi.org/10.1675/063.037.sp106'},
    {'title': 'Mennill (2014). Variation in the vocal behavior of common loons (Gavia immer): insights from landscape-level recordings. Waterbirds 37 (sp1), 26-36',
     'url': 'https://doi.org/10.1675/063.037.sp105'},
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]

MODEL_NOTES['loon'] = (
    'Loons are not songbirds, and nobody has studied the loon syrinx, so Carol uses its general non-songbird model: '
    'two coupled membranes where the windpipe meets the bronchi (the same model as the kookaburra and the curlew). '
    'Closed-mouth calling into an inflated throat has evolved many times, mostly in large birds (Riede et al. 2016), '
    'but we found no report of it in loons, and their calls are not the soft low hoots it produces: they are loud, '
    'clear harmonic tones that carry for kilometres across a lake, so the open-mouth model is used. In our recordings '
    'the wail glides from about 0.7 up to 1.1 kHz and jumps to a second note near 1.9 kHz, the tremolo wavers around '
    '0.75-1.3 kHz, and the male\'s yodel repeats phrases near 1.6-1.9 kHz. A male\'s yodel pitch tracks his body mass '
    '(Mager et al. 2007), and he changes his yodel when he takes over a new territory (Walcott et al. 2006). The soft '
    'family "hoot" is missing: no clean recording of it was found.')

AREAS['loon'] = ['CA', 'US', 'MX', 'EU']
RANGE_TEXT['loon'] = 'Breeds on northern lakes of Alaska, Canada, the northern USA, Greenland and Iceland; winters on coasts south to Mexico and western Europe'
