# Black phoebe (added 2026-12-01). Executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('blackphoebe')
CALL_TYPES['blackphoebe'] = {
    'Song': ['754227', '559241', '1002899', '875440', '486800'],
    'Dawn song': ['632219'],
    "'Tsip' call": ['665525', '840765', '1084262'],
    'Begging': ['325494'],
}
# from Audubon's octavo plate plus the published description: sooty black-brown head, breast, back, wings and tail
# (head darkest), pale edges to the wing feathers, white belly and undertail meeting the black breast in an inverted V,
# brown eye, black bill and legs. Slim, upright, longish tail.
LOOKS['blackphoebe'] = {'body': [3.6, 2.2, 2.0], 'head': 1.3, 'neck': 0.55, 'tail': 3.3,
                        'beak': {'len': 0.8, 'depth': 0.3, 'curve': 0.05, 'hook': 0.08},
                        'colors': {'body': '#3c3933', 'belly': '#efeee8', 'head': '#2c2a27', 'wing': '#36332e', 'tail': '#2a2825',
                                   'beak': '#151515', 'beak2': '#1c1c1c', 'eye': '#2a1c14', 'legs': '#1a1a1a'},
                        'accents': [{'body': True, 'at': [1.4, -0.35, 0], 'r': [1.0, 1.15, 1.5], 'rot': 0, 'color': '#33302c', 'layer': 0},
                                    {'body': True, 'at': [-0.5, 0.3, 1.5], 'r': [1.7, 0.7, 0.5], 'rot': -0.15, 'color': '#2f2c28', 'layer': 0},
                                    {'body': True, 'at': [-0.4, 0.05, 1.75], 'r': [1.2, 0.08, 0.1], 'rot': -0.2, 'color': '#a9a59a', 'layer': 0}]}
TAXONOMY['blackphoebe'] = {'order': 'Passeriformes', 'family': 'Tyrannidae', 'genus': 'Sayornis', 'species': 'nigricans',
                           'authority': '(Swainson, 1827)', 'original': 'Tyrannula nigricans Swainson, 1827',
                           'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                           'gbif_url': 'https://www.gbif.org/species/2483612'}
SCIENCE_BIRD['blackphoebe'] = [
    {'title': 'Ferree, Sadhu, Holland & Wu (2021). Vocal coordination of provisioning in Black Phoebes (Sayornis nigricans). Wilson J. Ornithol. 133, 318-325',
     'url': 'https://doi.org/10.1676/20-00085'},
    {'title': 'Kroodsma & Konishi (1991). A suboscine bird (eastern phoebe, Sayornis phoebe) develops normal song without auditory feedback. Animal Behaviour 42, 477-487',
     'url': 'https://doi.org/10.1016/S0003-3472(05)80047-8'},
    {'title': 'Amador, Goller & Mindlin (2008). Frequency modulation during song in a suboscine does not require vocal muscles. J. Neurophysiol. 99, 2383-2389',
     'url': 'https://doi.org/10.1152/jn.01002.2007'},
]
MODEL_NOTES['blackphoebe'] = (
    'The black phoebe is a passerine but not a songbird: a suboscine tyrant flycatcher, with fewer syrinx muscles than '
    'an oscine songbird. Its closest well-studied relative, the eastern phoebe, developed normal song even when deafened '
    'young (Kroodsma & Konishi 1991), so phoebe song is thought to be inborn, and in the great kiskadee, another tyrant '
    'flycatcher, song pitch follows the air-sac pressure and survives denervation of the syrinx muscles (Amador et al. '
    '2008). Nobody has studied the black phoebe\'s syrinx. Carol uses its songbird model (body 0), as for Cassin\'s '
    'kingbird and the vermilion flycatcher: a passerine sound source in each bronchus, which handles the thin, burry '
    'song notes and sharp downslurred calls; its independent two-sided control is more than a phoebe is known to use, '
    'so treat the side switch and second voice as fitting aids, not anatomy. In our recordings the alternating '
    '"tee-hee, tee-hoo" song phrases sit at about 4.5-7.5 kHz and the "tsip" calls sweep down from about 6 to 3.5 kHz.')
AREAS['blackphoebe'] = ['US', 'MX', 'CAM', 'SAM']
RANGE_TEXT['blackphoebe'] = ('Western USA and Mexico (incl. the Valley of Mexico) through Central America; '
                             'Andes from Venezuela to north-western Argentina')
