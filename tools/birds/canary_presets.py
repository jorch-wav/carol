# Atlantic canary (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('canary')
CALL_TYPES['canary'] = {
    'Song': ['709603', '791860', '722081', '398574', '1156694'],
    'Call': ['831509', '1145742', '262763'],
    'Alarm': ['349871'],
    'Begging': ['1145743'],
    'Flight call': ['1045527'],
}
# wild male from Dresser/Keulemans: yellow-green face and breast, streaked grey-green back, dull yellow rump,
# whitish vent, dark-streaked flanks, small conical fleshy-brown bill
LOOKS['canary'] = {'body': [3.2, 2.3, 2.1], 'head': 1.5, 'neck': 0.5, 'tail': 2.9,
                   'beak': {'len': 0.7, 'depth': 0.55, 'curve': 0.1, 'hook': 0},
                   'colors': {'body': '#6e6a3e', 'belly': '#d8d070', 'head': '#a8a040', 'wing': '#4e4a34', 'tail': '#4a4630',
                              'beak': '#c8a890', 'beak2': '#b89880', 'eye': '#2a1c14', 'legs': '#a88a78'},
                   'accents': [{'at': [0.55, -0.45, 0.55], 'r': [0.7, 0.6, 0.45], 'rot': 0, 'color': '#c8be3a'},
                               {'at': [0.25, 0.4, 0.62], 'r': [0.6, 0.12, 0.15], 'rot': -0.1, 'color': '#c8c048'},
                               {'body': True, 'at': [2.0, 0.4, 0], 'r': [1.6, 1.6, 1.9], 'rot': -0.2, 'color': '#c8be3a', 'layer': 0},
                               {'body': True, 'at': [-1.4, -0.9, 0], 'r': [1.2, 0.8, 1.6], 'rot': 0.2, 'color': '#ece8cc', 'layer': 0},
                               {'body': True, 'at': [-2.4, 0.9, 0], 'r': [0.8, 0.6, 1.2], 'rot': 0.3, 'color': '#a8a048', 'layer': 0}]}
TAXONOMY['canary'] = {'order': 'Passeriformes', 'family': 'Fringillidae', 'genus': 'Serinus', 'species': 'canaria',
                      'authority': '(Linnaeus, 1758)', 'original': 'Fringilla canaria Linnaeus, 1758',
                      'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                      'gbif_url': 'https://www.gbif.org/species/2494303'}
SCIENCE_BIRD['canary'] = [
    {'title': 'Gardner, Cecchi, Magnasco, Laje & Mindlin (2001). Simple motor gestures for birdsongs. Phys. Rev. Lett. 87, 208101', 'url': 'https://doi.org/10.1103/PhysRevLett.87.208101'},
    {'title': 'Hartley & Suthers (1990). Lateralization of syringeal function during song production in the canary. J. Neurobiol. 21, 1236-1248', 'url': 'https://doi.org/10.1002/neu.480210808'},
    {'title': 'Hartley & Suthers (1989). Airflow and pressure during canary song: direct evidence for mini-breaths. J. Comp. Physiol. A 165, 15-26', 'url': 'https://doi.org/10.1007/BF00613795'},
    {'title': 'Suthers, Vallet & Kreutzer (2012). Bilateral coordination and the motor basis of female preference for sexual signals in canary song. J. Exp. Biol. 215, 2950-2959', 'url': 'https://doi.org/10.1242/jeb.071944'},
]
MODEL_NOTES['canary'] = ('The canary is where physical models of birdsong began: Gardner et al. (2001), with Mindlin\'s group, showed '
    'that a simple model of the syrinx driven by smooth "motor gestures" of air-sac pressure and muscle tension reproduces '
    'much of canary song, the same kind of model Carol uses. That work, and the syrinx studies (left side sings most '
    'syllables and the low notes, right side the high ones, with mini-breaths between syllables; Hartley & Suthers '
    '1989, 1990; Suthers et al. 2012), used domestic canaries; nobody has measured the wild island bird, so applying '
    'them here assumes the two sing alike (Bolle found the wild song similar but less rich). Carol uses its songbird '
    'model (body 0), fitted to wild recordings from the Canaries, Madeira and the Azores: trilled song phrases mostly at '
    '2-6 kHz, plus calls, alarm, begging and flight calls.')
AREAS['canary'] = ['MAC']
INTRODUCED['canary'] = ['HI']
ENDEMIC.add('canary')
RANGE_TEXT['canary'] = 'Canary Islands, Madeira and the Azores (endemic); introduced to Midway Atoll'
