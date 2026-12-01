# Spotted dove (added 2026-12-01, Melbourne batch). Executed inside build_presets.py after its tables.
COLLECTIONS['Indomalaya'].append('spotteddove')
CALL_TYPES['spotteddove'] = {
    'Song': ['1002930', '879489', '879491', '877987', '1054704', '681920', '186558'],
    'Fast song': ['875469'],
    'Soft call': ['999942', '839569', '877988'],
}
# from Knip's plate (Temminck, Les Pigeons pl. XLIII): slim, long-tailed dove; blue-grey crown, vinous-pink face and
# breast, whitish belly and vent, warm brown back and wings with dark feather centres, blue-grey wing coverts, broad
# black half-collar on the hind neck spotted with white, blackish tail with broad white corners, dark grey bill,
# orange-red eye; feet deep pink (the plate paints them yellow; the live bird's are pink)
LOOKS['spotteddove'] = {'body': [4.0, 2.4, 2.25], 'head': 1.2, 'neck': 1.0, 'tail': 3.6,
                        'beak': {'len': 0.85, 'depth': 0.3, 'curve': 0.1, 'hook': 0.03},
                        'colors': {'body': '#7a5a42', 'belly': '#d6c4bc', 'head': '#97a0ae', 'wing': '#6e5240', 'tail': '#3a3532',
                                   'beak': '#4e4c50', 'beak2': '#4e4c50', 'eye': '#d0602e', 'legs': '#c8646e'},
                        'accents': [{'at': [0.2, -0.6, 0.6], 'r': [0.7, 0.6, 0.45], 'rot': 0, 'color': '#a87a86'},
                                    {'at': [-0.35, -1.15, 0.72], 'r': [0.8, 0.6, 0.3], 'rot': 0.3, 'color': '#1e1c1c'},
                                    {'at': [-0.2, -1.0, 0.8], 'r': [0.09, 0.09, 0.06], 'rot': 0, 'color': '#efebe4'},
                                    {'at': [-0.5, -1.15, 0.8], 'r': [0.09, 0.09, 0.06], 'rot': 0, 'color': '#efebe4'},
                                    {'at': [-0.3, -1.35, 0.78], 'r': [0.09, 0.09, 0.06], 'rot': 0, 'color': '#efebe4'},
                                    {'at': [-0.6, -1.45, 0.75], 'r': [0.09, 0.09, 0.06], 'rot': 0, 'color': '#efebe4'},
                                    {'body': True, 'at': [1.4, -0.3, 0], 'r': [1.4, 1.3, 1.7], 'rot': 0, 'color': '#a87480', 'layer': 0},
                                    {'body': True, 'at': [0.1, 0.45, 1.9], 'r': [1.3, 0.45, 0.35], 'rot': -0.15, 'color': '#7c8496', 'layer': 0},
                                    {'body': True, 'at': [-2.2, -0.1, 0.9], 'r': [0.9, 0.3, 0.5], 'rot': -0.2, 'color': '#efe9df', 'layer': 0}]}
TAXONOMY['spotteddove'] = {'order': 'Columbiformes', 'family': 'Columbidae', 'genus': 'Spilopelia', 'species': 'chinensis',
                           'authority': '(Scopoli, 1786)', 'original': 'Columba chinensis Scopoli, 1786',
                           'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                           'gbif_url': 'https://www.gbif.org/species/6101224'}
SCIENCE_BIRD['spotteddove'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746', 'url': 'https://doi.org/10.1111/evo.12988'},
    {'title': 'Goller & Larsen (1997). In situ biomechanics of the syrinx and sound generation in pigeons. J. Exp. Biol. 200, 2165-2176', 'url': 'https://doi.org/10.1242/jeb.200.16.2165'},
    {'title': 'Jack (1968). The Spotted Dove, Streptopelia chinensis, and its subspecies in Australia. Emu 67, 298', 'url': 'https://doi.org/10.1071/mu967294e'},
    {'title': 'Garrett & Walker (2020). Spotted Dove (Streptopelia chinensis), version 1.0. Birds of the World, Cornell Lab of Ornithology', 'url': 'https://doi.org/10.2173/bow.spodov.01'},
]
MODEL_NOTES['spotteddove'] = ('Nobody has studied the spotted dove\'s syrinx or filmed it cooing, so Carol borrows from its relatives: '
    'pigeons and ring doves coo with the bill shut into an inflated oesophagus that filters the sound towards its '
    'fundamental (Goller & Larsen 1997; Riede et al. 2016 list pigeons and doves among the closed-mouth callers). The '
    'recordings fit that picture: the fundamental of the "coo-coo-croo" sits at about 0.5-0.95 kHz, low for a bird '
    'of 150-200 g. So Carol uses its dove body (body 3), like the pigeon. Each phrase has two short, arched, clear notes '
    'and then a longer "croo" that is rough and rich in harmonics (up to about 2 kHz) and falls in pitch; how the dove '
    'makes that roughness (two sound sources, or an irregular vibration of one) is not known; Carol fits it with the same '
    'single dove voice. Recordings come from the native range of the eastern forms that were released '
    'in Melbourne (Shanghai, Zhejiang, Hong Kong, Bangkok, Vientiane), plus one from suburban Melbourne; Indian birds, '
    'which add extra end notes, are not included. The wing claps of the display flight are not vocal and not modelled.')
AREAS['spotteddove'] = ['SAS', 'SEA', 'EAS']
INTRODUCED['spotteddove'] = ['VIC', 'NSW', 'QLD', 'SA', 'WA', 'TAS', 'NZ', 'HI', 'US']
RANGE_TEXT['spotteddove'] = ('South and Southeast Asia to China and Taiwan; introduced to Australia (Melbourne 1860s; now eastern and '
                             'southern cities, Perth), northern New Zealand, Hawaii and southern California')
