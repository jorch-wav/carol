# Cassin's kingbird (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('kingbird')
CALL_TYPES['kingbird'] = {
    'Call': ['687846', '687845', '1191198', '537964'],
    'Dawn song': ['896639', '624271', '565884'],
    'Alarm': ['1034110'],
    'Flight display': ['1034117'],
    'Dusk call': ['1034116'],
}
# from the plate plus the published description: dark grey head, darker cheeks, small white chin, grey breast,
# olive-grey back, bright yellow belly, brownish-black wings with pale edges, blackish square tail with a buffy tip,
# broad black bill, dark eye, black feet. Crown patch normally hidden, so not drawn.
LOOKS['kingbird'] = {'body': [4.0, 2.4, 2.2], 'head': 1.5, 'neck': 0.6, 'tail': 3.2,
                     'beak': {'len': 1.0, 'depth': 0.42, 'curve': 0.08, 'hook': 0.12},
                     'colors': {'body': '#6e705c', 'belly': '#f0d83c', 'head': '#56585c', 'wing': '#4a463e', 'tail': '#2e2a26',
                                'beak': '#1c1c1c', 'beak2': '#262626', 'eye': '#1a1410', 'legs': '#1e1e1e'},
                     'accents': [{'at': [0.35, -0.05, 0.6], 'r': [0.6, 0.35, 0.4], 'rot': 0, 'color': '#45474b'},
                                 {'at': [0.8, -0.75, 0.3], 'r': [0.4, 0.3, 0.35], 'rot': 0, 'color': '#ecebe6'},
                                 {'body': True, 'at': [2.1, -0.2, 0], 'r': [1.3, 1.3, 1.8], 'rot': 0, 'color': '#6e7072', 'layer': 0},
                                 {'body': True, 'at': [-0.6, 0.3, 1.6], 'r': [1.8, 0.7, 0.5], 'rot': -0.15, 'color': '#5c574c', 'layer': 0}]}
TAXONOMY['kingbird'] = {'order': 'Passeriformes', 'family': 'Tyrannidae', 'genus': 'Tyrannus', 'species': 'vociferans',
                        'authority': 'Swainson, 1826', 'original': 'Tyrannus vociferans Swainson, 1826',
                        'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                        'gbif_url': 'https://www.gbif.org/species/5229681'}
SCIENCE_BIRD['kingbird'] = [
    {'title': 'Amador, Goller & Mindlin (2008). Frequency modulation during song in a suboscine does not require vocal muscles. J. Neurophysiol. 99, 2383-2389',
     'url': 'https://doi.org/10.1152/jn.01002.2007'},
    {'title': 'Kroodsma & Konishi (1991). A suboscine bird (eastern phoebe, Sayornis phoebe) develops normal song without auditory feedback. Animal Behaviour 42, 477-487',
     'url': 'https://doi.org/10.1016/S0003-3472(05)80047-8'},
]
MODEL_NOTES['kingbird'] = (
    'Cassin\'s kingbird is a passerine but not a songbird: like the screaming piha it is a suboscine, here a tyrant '
    'flycatcher, with fewer syrinx muscles than oscine songbirds and a song it does not need to learn (a deafened '
    'eastern phoebe, another tyrant flycatcher, still developed normal song; Kroodsma & Konishi 1991). In the great '
    'kiskadee, a close relative of the kingbirds, the pitch of song and calls follows the air-sac pressure and stayed '
    'the same after the syrinx muscles were denervated (Amador et al. 2008), and those authors reproduced it with a '
    'two-mass model of the vibrating folds. Nobody has studied this species\' syrinx. Carol uses its songbird model '
    '(body 0), as for the piha: a passerine sound source in each bronchus, which handles harsh, harmonic-rich notes; '
    'its independent two-sided control is more than a tyrant flycatcher is known to use, so treat the side switch and '
    'second voice as fitting aids, not anatomy. The calls ("chi-beer") and the dawn song are arched, harsh notes with a '
    'fundamental at about 1.5-3 kHz and strong harmonics up to 6-7 kHz.')
AREAS['kingbird'] = ['US', 'MX', 'CAM']
RANGE_TEXT['kingbird'] = 'Western USA and the Mexican highlands (resident in central Mexico, incl. Mexico City); winters to Guatemala'
