# Northern mockingbird (added 2026-11-30): executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('mockingbird')

CALL_TYPES['mockingbird'] = {
    'Song': ['1089514', '901003', '630434', '905259'],
    'Mimicry': ['798536', '696318', '653383'],
    'Chat call': ['806604', '636553', '636554'],
    'Call': ['802792'],
}

# Audubon pl. 21: grey upperparts, whitish underparts, blackish wings with a white patch and wing bars, long blackish
# tail with white outer feathers, pale yellow eye, slim black bill. Slender, long-tailed songbird.
LOOKS['mockingbird'] = {
    'body': [3.6, 2.2, 2.0], 'head': 1.4, 'neck': 0.7, 'tail': 4.2,
    'beak': {'len': 1.1, 'depth': 0.33, 'curve': 0.12, 'hook': 0.03},
    'colors': {'body': '#83817a', 'belly': '#e8e2d4', 'head': '#8a8882', 'wing': '#2e2e32', 'tail': '#1e1e20',
               'beak': '#161616', 'beak2': '#161616', 'eye': '#e0c840', 'legs': '#2a2a2a'},
    'accents': [
        # white wing patch (primary bases)
        {'body': True, 'at': [-0.4, 0.2, 1.9], 'r': [0.6, 0.3, 0.12], 'rot': -0.2, 'color': '#f2f1ec', 'layer': 0}],
}

TAXONOMY['mockingbird'] = {'order': 'Passeriformes', 'family': 'Mimidae', 'genus': 'Mimus', 'species': 'polyglottos',
                           'authority': '(Linnaeus, 1758)', 'original': 'Turdus polyglottos Linnaeus, 1758',
                           'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                           'gbif_url': 'https://www.gbif.org/species/5231677'}

SCIENCE_BIRD['mockingbird'] = [
    {'title': 'Zollinger & Suthers (2004). Motor mechanisms of a vocal mimic: implications for birdsong production. Proc. R. Soc. B 271, 483-491',
     'url': 'https://doi.org/10.1098/rspb.2003.2598'},
    {'title': 'Zollinger, Riede & Suthers (2008). Two-voice complexity from a single side of the syrinx in northern mockingbird Mimus polyglottos vocalizations. J. Exp. Biol. 211, 1978-1991',
     'url': 'https://doi.org/10.1242/jeb.014092'},
    {'title': 'Suthers, Goller & Hartley (1994). Motor dynamics of song production by mimic thrushes. J. Neurobiol. 25, 917-936',
     'url': 'https://doi.org/10.1002/neu.480250803'},
]

MODEL_NOTES['mockingbird'] = (
    'The mockingbird is one of the few songbirds whose syrinx has been measured while it sings. When it copies another '
    'species accurately, it also copies that species\' way of using the two sides of the syrinx, and where it uses a '
    'different motor pattern the copy differs in predictable ways (Zollinger & Suthers 2004). Monitoring airflow on '
    'each side showed that some sounds that look like two voices (frequency jumps, subharmonics, biphonation, chaos) '
    'can come from one side alone, from the nonlinear dynamics of its labia, while chaotic calls can use both sides '
    '(Zollinger et al. 2008). In its relatives the brown thrasher and grey catbird, the two sides take turns and also '
    'sing together, rarely in harmony (Suthers et al. 1994). Carol\'s songbird model has both: two independent sides '
    'with a side switch and a second voice, and a nonlinear labial oscillator that can jump, split and go rough. Each '
    'song and mimicry preset is one stretch of the bird\'s song, so it reflects whatever species it was copying then.')

AREAS['mockingbird'] = ['US', 'CA', 'MX']
INTRODUCED['mockingbird'] = ['HI']
RANGE_TEXT['mockingbird'] = 'South-eastern Canada and the USA to southern Mexico and the Greater Antilles; introduced to Hawaii'
