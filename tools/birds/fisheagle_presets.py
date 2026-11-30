# African fish eagle (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Afrotropics'].append('fisheagle')

CALL_TYPES['fisheagle'] = {
    'Duet': ['267425', '378540', '297600'],
    'Call': ['939035', '662581', '505562', '957337'],
    'Flight call': ['378779', '775123'],
    'Begging': ['858665'],
}

# Adult, after Levaillant's 'Le Vocifer' (1799; colours corrected for the yellowed paper): white head, breast and tail,
# chestnut belly and shoulders, black-brown wings, dark hooked bill with a yellow cere and bare yellow face, yellow feet.
LOOKS['fisheagle'] = {'body': [4.8, 2.8, 2.6], 'head': 1.6, 'neck': 0.9, 'tail': 2.6,
                      'beak': {'len': 1.4, 'depth': 0.85, 'curve': 0.35, 'hook': 0.45},
                      'colors': {'body': '#8a3e1c', 'belly': '#843a1a', 'head': '#f2eee4', 'wing': '#2b2822', 'tail': '#ece8dc',
                                 'beak': '#2a2724', 'beak2': '#2a2724', 'eye': '#5a3a22', 'legs': '#e2b13a'},
                      'accents': [{'body': True, 'at': [2.9, 1.1, 0], 'r': [1.6, 1.7, 2.1], 'rot': -0.3, 'color': '#f2eee4', 'layer': 0},
                                  {'body': True, 'at': [0.3, 1.3, 2.0], 'r': [1.6, 0.6, 0.35], 'rot': -0.2, 'color': '#7a3418', 'layer': 0},
                                  {'at': [1.35, -0.1, 0.35], 'r': [0.35, 0.25, 0.15], 'rot': 0, 'color': '#e8c040'},
                                  {'at': [1.05, 0.2, 0.6], 'r': [0.3, 0.22, 0.15], 'rot': 0, 'color': '#e6c35a'}]}

# IOC v15.1 places the species in Icthyophaga (moved from Haliaeetus in IOC 13.2, after Mindell et al. 2018);
# GBIF still lists it as Haliaeetus vocifer.
TAXONOMY['fisheagle'] = {'order': 'Accipitriformes', 'family': 'Accipitridae', 'genus': 'Icthyophaga', 'species': 'vocifer',
                         'authority': '(Daudin, 1800)', 'original': 'Falco vocifer Daudin, 1800',
                         'ioc_url': 'https://www.worldbirdnames.org/new/bow/raptors/',
                         'gbif_url': 'https://www.gbif.org/species/2480454'}

SCIENCE_BIRD['fisheagle'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]

MODEL_NOTES['fisheagle'] = (
    'Eagles are not songbirds: like other raptors they have a tracheobronchial syrinx with a membrane on each side and '
    'few syrinx muscles. No fish-eagle syrinx study exists. The calls are given with the bill open, often with the head '
    'thrown back, and closed-mouth calling is not reported for hawks and eagles, so Carol uses its open-mouth '
    'non-songbird model (the same as the kookaburra and the stone-curlew). The famous "weee-ah, hyo-hyo-hyo" is a long '
    'ringing note followed by quick arched yelps, with a fundamental of about 1-1.7 kHz and clear overtones at two and '
    'three times that; pairs often call together in a duet, the male\'s voice shriller than the female\'s. '
    'Levaillant named the bird "le Vocifer" for its habit of crying loudly.')

AREAS['fisheagle'] = ['AFR']
ENDEMIC.add('fisheagle')
RANGE_TEXT['fisheagle'] = 'Africa south of the Sahara, wherever there are lakes, large rivers, dams or estuaries'
