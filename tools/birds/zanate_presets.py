# Great-tailed grackle / zanate (added 2026-11-30, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('zanate')

CALL_TYPES['zanate'] = {
    'Song': ['398613', '679958', '394304', '618612', '573253'],
    'Whistle': ['872205'],
    'Clack': ['872204'],
    'Creak': ['872203'],
    'Begging': ['383781'],
}

# Adult male from Fuertes' Bird-Lore plate (1922, fig. 3): black with a purple sheen on head and breast and a blue-green
# gloss on the wings, long keeled tail, bright yellow eye, long straight black bill, black legs. Slimmer and much
# longer-tailed than the raven; bill long and pointed.
LOOKS['zanate'] = {'body': [4.2, 2.3, 2.1], 'head': 1.4, 'neck': 0.85, 'tail': 4.8,
                   'beak': {'len': 1.55, 'depth': 0.42, 'curve': 0.1, 'hook': 0.02},
                   'colors': {'body': '#1b1920', 'belly': '#1e1b24', 'head': '#2b2038', 'wing': '#1f2a33', 'tail': '#1c1d24',
                              'beak': '#121212', 'beak2': '#121212', 'eye': '#f2d22a', 'legs': '#161616'},
                   'accents': [
                       # purple sheen spreading from the head over the breast
                       {'body': True, 'at': [1.2, 0.5, 0], 'r': [1.3, 0.9, 1.0], 'rot': 0, 'color': '#2e2240', 'layer': 0}]}

TAXONOMY['zanate'] = {'order': 'Passeriformes', 'family': 'Icteridae', 'genus': 'Quiscalus', 'species': 'mexicanus',
                      'authority': '(Gmelin, 1788)', 'original': 'Corvus mexicanus Gmelin, 1788',
                      'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                      'gbif_url': 'https://www.gbif.org/species/9476062'}

SCIENCE_BIRD['zanate'] = [
    {'title': 'Kok (1971). Vocal behavior of the great-tailed grackle (Quiscalus mexicanus prosopidicola). The Condor 73, 348-363',
     'url': 'https://doi.org/10.2307/1365762'},
    {'title': 'Allan & Suthers (1994). Lateralization and motor stereotypy of song production in the brown-headed cowbird. J. Neurobiol. 25, 1154-1166',
     'url': 'https://doi.org/10.1002/neu.480250910'},
]

MODEL_NOTES['zanate'] = (
    'The great-tailed grackle is a songbird with the usual two-sided syrinx, but nobody has measured its syrinx while '
    'it sings, so how it splits its sounds between the two sides is not known. In its relative the brown-headed cowbird '
    '(also an icterid) the two sides share out the song in a fixed, stereotyped way (Allan & Suthers 1994). Its voice '
    'has two very different parts: clear rising whistles (a fundamental from about 0.8 to 2 kHz with strong harmonics '
    'up to 10 kHz in our Mexico City recordings) and harsh clacks, creaks and rattles that are short broadband bursts '
    'at about 2-8 kHz. Carol uses its general songbird model (two independent sides, a nonlinear labial oscillator that '
    'can go rough, a throat and beak that filter the sound), fitted to songs, whistles, clacks, creaking calls and '
    'begging calls. The noisy clacks and rattles are only partly tonal, so they are the hardest part to fit.')

AREAS['zanate'] = ['US', 'MX', 'CAM', 'SAM']
RANGE_TEXT['zanate'] = 'Southern and south-western USA through Mexico and Central America to Venezuela, Colombia, Ecuador and Peru; still spreading north'
