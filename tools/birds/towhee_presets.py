# Canyon towhee (added 2026-12-01, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('towhee')

CALL_TYPES['towhee'] = {
    'Song': ['737287', '579549', '419031', '678347', '809119', '707931'],
    'Chip': ['459057'],
    'Calls and song': ['419032'],
    'Duet': ['947327', '816696'],
}

# From Baird's plate XXIX (Pipilo mesoleucus, 1860; colours corrected for the yellowed paper): grey-brown above with a
# rufous cap, buff throat edged with dark streaks and a dark central breast spot, pale buff-white belly, cinnamon under
# the tail, long dark brown tail, short conical horn-coloured bill. A big, long-tailed sparrow (19-25 cm).
LOOKS['towhee'] = {'body': [4.1, 2.5, 2.3], 'head': 1.5, 'neck': 0.65, 'tail': 4.3,
                   'beak': {'len': 0.8, 'depth': 0.6, 'curve': 0.15, 'hook': 0},
                   'colors': {'body': '#6e6048', 'belly': '#e6dfcb', 'head': '#6a5a44', 'wing': '#6a5a40', 'tail': '#5a4a32',
                              'beak': '#a89a7c', 'beak2': '#958870', 'eye': '#5a3a1a', 'legs': '#a49270'},
                   'accents': [
                       # rufous cap
                       {'at': [0.1, 0.75, 0.4], 'r': [0.85, 0.4, 0.55], 'rot': 0, 'color': '#7a4422'},
                       # buff throat
                       {'at': [0.6, -0.7, 0.45], 'r': [0.6, 0.5, 0.4], 'rot': 0, 'color': '#dcc896'},
                       # dark breast spot
                       {'body': True, 'at': [3.85, -0.5, 0], 'r': [0.35, 0.35, 0.5], 'rot': 0, 'color': '#4a3e2e', 'layer': 0},
                       # cinnamon undertail coverts
                       {'body': True, 'at': [-3.4, -1.0, 0], 'r': [0.9, 0.7, 1.1], 'rot': 0.3, 'color': '#c8863c', 'layer': 0}]}

TAXONOMY['towhee'] = {'order': 'Passeriformes', 'family': 'Passerellidae', 'genus': 'Melozone', 'species': 'fusca',
                      'authority': '(Swainson, 1827)', 'original': 'Pipilo fusca Swainson, 1827',
                      'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                      'gbif_url': 'https://www.gbif.org/species/7341622'}

SCIENCE_BIRD['towhee'] = [
    {'title': 'Marshall (1964). Voice in communication and relationships among brown towhees. The Condor 66, 345-356',
     'url': 'https://doi.org/10.2307/1365427'},
    {'title': 'Zink & Dittmann (1991). Evolution of brown towhees: mitochondrial DNA evidence. The Condor 93, 98-105',
     'url': 'https://doi.org/10.2307/1368611'},
]

MODEL_NOTES['towhee'] = (
    'The canyon towhee is a songbird with the usual two-sided syrinx, but its syrinx has not been studied, so how it '
    'shares notes between the sides is not known. Its song is a fast run of chip-like notes, each a steep down-sweep '
    'from about 6 to 2.5 kHz, and some songs pair a pure low note near 3-4 kHz with a separate high hooked note at 6-9 kHz, '
    'which may be the two sides singing at once. Carol uses its general songbird model (body 0: two independent sides, a '
    'throat cavity that follows the note, a beak that opens for high notes), fitted to Mexico City songs and chips. The '
    'pair duet is two birds squealing and chattering together; the model is one bird, so it can only imitate one voice of '
    'it at a time, and the chatter is mostly noise.')

AREAS['towhee'] = ['US', 'MX']
RANGE_TEXT['towhee'] = 'Arizona, Colorado, New Mexico and Texas south through the Mexican highlands to Puebla and Oaxaca'
