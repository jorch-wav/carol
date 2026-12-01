# Bewick's wren (added 2026-12-01, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('bewickswren')

CALL_TYPES['bewickswren'] = {
    'Song': ['307445', '314413', '324443', '382222', '687852', '872208', '152456'],
    'Calls and song': ['383784'],
    'Call': ['687850', '383782'],
    'Alarm': ['977825'],
}

# Male from Audubon's plate 18 (Havell, 1827): warm rufous-brown above, long white eyebrow over a dark eye-line, greyish-white
# throat and belly with greyer flanks, long tail barred black on rufous, slender, slightly down-curved dark bill, pale legs.
# Small, slim wren with a long tail.
LOOKS['bewickswren'] = {'body': [3.1, 2.1, 1.9], 'head': 1.4, 'neck': 0.55, 'tail': 3.7,
                        'beak': {'len': 1.05, 'depth': 0.26, 'curve': 0.16, 'hook': 0},
                        'colors': {'body': '#8a5228', 'belly': '#e4dfd0', 'head': '#7a4622', 'wing': '#74482a', 'tail': '#5e3418',
                                   'beak': '#3a3228', 'beak2': '#5a4e3e', 'eye': '#1a120c', 'legs': '#b49c74'},
                        'accents': [
                            # long white eyebrow
                            {'at': [0.25, 0.42, 0.6], 'r': [0.85, 0.1, 0.14], 'rot': -0.1, 'color': '#ece2c6'},
                            # dark brown eye-line
                            {'at': [0.3, 0.24, 0.62], 'r': [0.75, 0.08, 0.14], 'rot': -0.1, 'color': '#4a2c16'},
                            # pale throat
                            {'at': [0.6, -0.6, 0.45], 'r': [0.6, 0.45, 0.4], 'rot': 0, 'color': '#ebe6da'},
                            # greyish flanks
                            {'body': True, 'at': [-0.6, -0.9, 1.4], 'r': [1.5, 0.6, 0.6], 'rot': 0, 'color': '#b4ae9c', 'layer': 0}]}

TAXONOMY['bewickswren'] = {'order': 'Passeriformes', 'family': 'Troglodytidae', 'genus': 'Thryomanes', 'species': 'bewickii',
                           'authority': '(Audubon, 1827)', 'original': 'Troglodytes bewickii Audubon, 1827',
                           'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                           'gbif_url': 'https://www.gbif.org/species/2493843'}

SCIENCE_BIRD['bewickswren'] = [
    {'title': 'Miller (1941). Behavior of the Bewick Wren. The Condor 43, 81-99', 'url': 'https://doi.org/10.2307/1364411'},
    {'title': 'Fish (1953). A method for the objective study of bird song and its application to the analysis of Bewick Wren songs. The Condor 55, 250-257',
     'url': 'https://doi.org/10.2307/1365036'},
]

MODEL_NOTES['bewickswren'] = (
    "Bewick's wren is a songbird with the usual two-sided syrinx, but no one has measured its syrinx, so how it shares "
    'notes between the sides is not known. One of our recordings hints that it uses both at once: steep down-slurs from '
    'about 6.5 to 3.5 kHz are overlaid by a separate sweep at 6-10 kHz that does not move like a harmonic. Carol uses its '
    'general songbird model (body 0: two independent sides, a throat cavity that follows the note, a beak that opens for '
    'high notes), fitted to Mexico City songs (buzzy harmonic notes from about 2.5 kHz, slurs and fast trills at 3-7 kHz) '
    'and calls. The dry clicks and rasping scolds are broadband noise rather than tones, so the model only roughly '
    'matches them.')

AREAS['bewickswren'] = ['CA', 'US', 'MX']
RANGE_TEXT['bewickswren'] = 'South-western Canada and the western USA to southern Mexico (Oaxaca); nearly gone east of the Mississippi'
