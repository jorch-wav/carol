# Wood thrush (added 2026-11-30): executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('woodthrush')

CALL_TYPES['woodthrush'] = {
    'Song': ['1185237', '1013065', '995787', '818024', '771930', '368730', '139092'],
    'Pit call': ['1038301', '1012505', '771929', '827235'],
}

# Audubon pl. 73: cinnamon crown and nape, olive-brown back/wings/tail, white underparts with round dark spots,
# white eye-ring, dark upper and pale lower mandible, pink legs. Shape after the robin (plump thrush, short tail).
LOOKS['woodthrush'] = {
    'body': [3.9, 2.6, 2.4], 'head': 1.5, 'neck': 0.7, 'tail': 2.7,
    'beak': {'len': 1.05, 'depth': 0.38, 'curve': 0.06, 'hook': 0},
    'colors': {'body': '#7a5a2c', 'belly': '#ece3cf', 'head': '#8a4f22', 'wing': '#5e4220', 'tail': '#755928',
               'beak': '#3a3024', 'beak2': '#c9b27a', 'eye': '#1a1410', 'legs': '#e0b8a8'},
    # breast and flank spots (on the belly surface, both sides)
    'accents': [{'body': True, 'at': [2.3, -0.3, 1.67], 'r': [0.24, 0.2, 0.12], 'rot': 0, 'color': '#3a2c22', 'layer': 0},
                {'body': True, 'at': [1.7, -0.15, 1.86], 'r': [0.24, 0.2, 0.12], 'rot': 0, 'color': '#3a2c22', 'layer': 0},
                {'body': True, 'at': [2.0, -0.8, 1.88], 'r': [0.24, 0.2, 0.12], 'rot': 0, 'color': '#3a2c22', 'layer': 0},
                {'body': True, 'at': [1.3, -0.6, 2.08], 'r': [0.24, 0.2, 0.12], 'rot': 0, 'color': '#3a2c22', 'layer': 0},
                {'body': True, 'at': [1.5, -1.2, 1.96], 'r': [0.22, 0.18, 0.12], 'rot': 0, 'color': '#3a2c22', 'layer': 0},
                {'body': True, 'at': [0.8, -1.0, 2.12], 'r': [0.22, 0.18, 0.12], 'rot': 0, 'color': '#3a2c22', 'layer': 0},
                {'body': True, 'at': [0.9, -0.3, 2.07], 'r': [0.22, 0.18, 0.12], 'rot': 0, 'color': '#3a2c22', 'layer': 0}],
}

TAXONOMY['woodthrush'] = {'order': 'Passeriformes', 'family': 'Turdidae', 'genus': 'Hylocichla', 'species': 'mustelina',
                          'authority': '(Gmelin, 1789)', 'original': 'Turdus mustelinus Gmelin, 1789',
                          'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                          'gbif_url': 'https://www.gbif.org/species/2490872'}

SCIENCE_BIRD['woodthrush'] = [
    {'title': 'Borror & Reese (1956). Vocal gymnastics in wood thrush songs. Ohio Journal of Science 56, 177-182',
     'url': 'https://kb.osu.edu/items/04c0f9b0-f8c0-53eb-962f-5e5a78965d80'},
    {'title': 'Whitney (1985). Serial order in wood thrush song. Animal Behaviour 33, 1250-1265',
     'url': 'https://doi.org/10.1016/s0003-3472(85)80185-8'},
]

MODEL_NOTES['woodthrush'] = (
    'The wood thrush is the classic "internal duet": its song ends in a trill of rapid note pairs sung at the same '
    'time, which is why it sounds so ethereal. Songbirds have a sound source on each side of the syrinx with its own '
    'muscles, so each side can sing its own note. In our recordings two steady tones about 2.65 and 3.2 kHz, not '
    'harmonics of each other, overlap in one song, and the trills are dense stacks of simultaneous tones from about '
    '4 to 9 kHz. Nobody has yet recorded airflow or muscle activity in a wood thrush syrinx (the left/right studies '
    'were done on other songbirds), so the two-voice reading comes from the sound itself and from descriptions such as '
    'the Smithsonian Migratory Bird Center\'s. Carol fits its songbird model, second voice included, to the song '
    '(soft "bup" notes, the flute phrase at about 2-4 kHz and the trill) and to the agitated "pit" calls, broadband '
    'down-sweeps that test the model\'s fast pitch changes.')

AREAS['woodthrush'] = ['US', 'CA', 'MX', 'CAM']
RANGE_TEXT['woodthrush'] = 'Breeds in eastern North America; winters from southern Mexico to Panama'
