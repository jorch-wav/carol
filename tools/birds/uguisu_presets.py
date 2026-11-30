# Japanese bush warbler / uguisu (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('uguisu')
CALL_TYPES['uguisu'] = {
    'Song': ['507288', '419699', '1069473', '236038', '993079'],
    'Valley-crossing': ['191195'],
    'Call': ['1101246', '858056', '479567'],
}
# from Wolf's plate in Fauna Japonica: plain olive-brown above, warmer rump/tail, pale eyebrow over a dark eye-stripe,
# greyish-white below with buffish flanks, fine dark bill, pale horn legs
LOOKS['uguisu'] = {'body': [3.3, 2.1, 1.9], 'head': 1.35, 'neck': 0.6, 'tail': 3.4,
                   'beak': {'len': 0.85, 'depth': 0.3, 'curve': 0.06, 'hook': 0.03},
                   'colors': {'body': '#7a6a4c', 'belly': '#e2dccb', 'head': '#6e6048', 'wing': '#6e5e42', 'tail': '#7a6650',
                              'beak': '#5a4a3a', 'beak2': '#8a7660', 'eye': '#2a1c14', 'legs': '#c8b090'},
                   'accents': [{'at': [0.3, 0.45, 0.6], 'r': [0.7, 0.1, 0.14], 'rot': -0.1, 'color': '#e0d8b8'},
                               {'at': [0.3, 0.27, 0.62], 'r': [0.65, 0.08, 0.14], 'rot': -0.1, 'color': '#3a3028'},
                               {'at': [0.6, -0.6, 0.45], 'r': [0.6, 0.45, 0.4], 'rot': 0, 'color': '#e8e2d2'},
                               {'body': True, 'at': [-0.6, -0.9, 1.4], 'r': [1.6, 0.7, 0.6], 'rot': 0, 'color': '#cfc49c', 'layer': 0}]}
TAXONOMY['uguisu'] = {'order': 'Passeriformes', 'family': 'Cettiidae', 'genus': 'Horornis', 'species': 'diphone',
                      'authority': '(Kittlitz, 1830)', 'original': 'Sylvia diphone Kittlitz, 1830',
                      'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                      'gbif_url': 'https://www.gbif.org/species/8351644'}
SCIENCE_BIRD['uguisu'] = [
    {'title': 'Hamao (1993). Individual identification of male Japanese Bush Warblers Cettia diphone by song. Jpn. J. Ornithol. 41, 1-7', 'url': 'https://doi.org/10.3838/jjo.41.1'},
    {'title': 'Hamao (2015). Rapid change in song structure in introduced Japanese Bush-Warblers (Cettia diphone) in Hawai\'i. Pacific Science 69, 59', 'url': 'https://doi.org/10.2984/69.1.4'},
    {'title': 'Boesman (2016). Notes on the vocalizations of Japanese Bush-warbler (Cettia diphone). HBW Alive Ornithological Notes 254', 'url': 'https://doi.org/10.2173/bow-on.100254'},
]
MODEL_NOTES['uguisu'] = ('No one has studied the uguisu\'s syrinx, so Carol uses its general songbird model (body 0). The song is a '
    'good test of it: a slow, pure whistle (here about 0.8-2.2 kHz, depending on the bird and region) that suddenly '
    'breaks into the fast, wide "hokekyo" sweeps up to about 3.5-4 kHz, which in the model is a jump in muscle tension and '
    'air pressure rather than a change of instrument. Each male sings his own 2-4 patterns (Hamao 1993), so the presets '
    'mix several individuals from Hokkaido to Okinawa, plus the "kekyo-kekyo" valley-crossing series and the dry winter '
    'calls, which are short broadband clicks the model can only roughly match.')
AREAS['uguisu'] = ['EAS']
INTRODUCED['uguisu'] = ['HI']
RANGE_TEXT['uguisu'] = 'Japan, Sakhalin and the Kurils; winters south to southern China and Taiwan; introduced to Hawaii'
