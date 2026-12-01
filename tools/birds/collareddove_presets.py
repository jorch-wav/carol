# Eurasian collared dove (added 2026-12-01). Executed inside build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('collareddove')
CALL_TYPES['collareddove'] = {
    'Perch-coo': ['1142928', '659767', '635436', '890276'],
    'Duet': ['918601'],
    'Nest coo': ['366103'],
    "'Kwurr' call": ['726673', '379502', '840250', '800788', '518421'],
}
# from Keulemans' plate (fig. 2) plus the published description: slim, long-tailed dove, pinkish buff-grey head and
# breast, sandy-brown back and wing coverts, blackish primaries, pale grey tail with white tips, narrow black
# half-collar edged white on the hind neck, black bill, red eye, red feet
LOOKS['collareddove'] = {'body': [4.0, 2.35, 2.2], 'head': 1.15, 'neck': 1.0, 'tail': 3.8,
                         'beak': {'len': 0.75, 'depth': 0.3, 'curve': 0.1, 'hook': 0.03},
                         'colors': {'body': '#c6b59c', 'belly': '#dccab3', 'head': '#d2c1ab', 'wing': '#a08e6c', 'tail': '#b8b2a0',
                                    'beak': '#26262a', 'beak2': '#26262a', 'eye': '#b0302a', 'legs': '#b8443a'},
                         'accents': [{'at': [-0.5, -0.95, 0.62], 'r': [0.6, 0.26, 0.38], 'rot': 0.5, 'color': '#ece8dc'},
                                     {'at': [-0.55, -0.88, 0.66], 'r': [0.55, 0.17, 0.36], 'rot': 0.5, 'color': '#202020'},
                                     {'body': True, 'at': [1.3, -0.4, 0], 'r': [1.2, 1.2, 1.6], 'rot': 0, 'color': '#d9c4b0', 'layer': 0},
                                     {'body': True, 'at': [-1.5, 0.15, 1.7], 'r': [1.0, 0.3, 0.4], 'rot': -0.3, 'color': '#4a4a40', 'layer': 0},
                                     {'body': True, 'at': [-0.4, -0.2, 1.75], 'r': [0.9, 0.35, 0.3], 'rot': -0.2, 'color': '#a9adaa', 'layer': 0}]}
TAXONOMY['collareddove'] = {'order': 'Columbiformes', 'family': 'Columbidae', 'genus': 'Streptopelia', 'species': 'decaocto',
                            'authority': '(Frivaldszky, 1838)', 'original': 'Columba risoria var. decaocto Frivaldszky, 1838',
                            'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                            'gbif_url': 'https://www.gbif.org/species/2495696'}
SCIENCE_BIRD['collareddove'] = [
    {'title': 'Berkhoudt, Ballintijn, Nuijens & ten Cate (1994). The syrinx of the collared dove (Streptopelia decaocto): structure, inter-individual variation and development. Netherlands Journal of Zoology 45, 455-479',
     'url': 'https://doi.org/10.1163/156854295x00410'},
    {'title': 'Ballintijn & ten Cate (1997). Sex differences in the vocalizations and syrinx of the collared dove (Streptopelia decaocto). The Auk 114, 22-39',
     'url': 'https://doi.org/10.2307/4089062'},
    {'title': 'Ballintijn & ten Cate (1997). Vocal development and its differentiation in a non-songbird: the collared dove (Streptopelia decaocto). Behaviour 134, 595-621',
     'url': 'https://doi.org/10.1163/156853997x00548'},
    {'title': 'Ballintijn & ten Cate (1999). Acoustic differentiation in the coo-vocalizations of the collared dove. Bioacoustics 10, 1-17',
     'url': 'https://doi.org/10.1080/09524622.1999.9753415'},
    {'title': 'Ballintijn & ten Cate (1999). Variation in number of elements in the perch-coo vocalization of the collared dove (Streptopelia decaocto) and what it may tell about the sender. Behaviour 136, 847-864',
     'url': 'https://doi.org/10.1163/156853999501603'},
    {'title': 'Slabbekoorn & ten Cate (1999). Collared dove responses to playback: slaves to the rhythm. Ethology 105, 377-391',
     'url': 'https://doi.org/10.1046/j.1439-0310.1999.00420.x'},
    {'title': 'Beckers, Suthers & ten Cate (2003). Pure-tone birdsong by resonance filtering of harmonic overtones. PNAS 100, 7372-7376',
     'url': 'https://doi.org/10.1073/pnas.1232227100'},
    {'title': 'Riede, Beckers, Blevins & Suthers (2004). Inflation of the esophagus and vocal tract filtering in ring doves. J. Exp. Biol. 207, 4025-4036',
     'url': 'https://doi.org/10.1242/jeb.01256'},
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]
MODEL_NOTES['collareddove'] = (
    'The collared dove is one of the few doves whose syrinx has been studied: a tracheobronchial syrinx with two pairs '
    'of tracheal muscles and three kinds of membrane, built for vibrating membranes rather than a whistle (Berkhoudt et '
    'al. 1994); the female\'s is a smaller copy of the male\'s, and she coos higher and with more overtones (Ballintijn & '
    'ten Cate 1997). In ring doves of the same genus the coo is made with the bill and nostrils shut, into an inflated '
    'upper oesophagus; the trachea and this sac strip the harmonics from the syrinx sound and leave a nearly pure tone '
    '(Beckers et al. 2003; Riede et al. 2004), and doves are among the closed-mouth callers listed by Riede et al. '
    '(2016). The collared dove\'s perch-coos fit that picture: in our recordings they are almost pure tones at about '
    '0.48-0.6 kHz, so Carol uses its dove body (body 3), like the pigeon and the Inca dove. Nobody has filmed this '
    'species\' neck while cooing, so the closed-beak filter is borrowed from the ring dove. The harsh "kwurr" given in '
    'flight and when excited is very different, fundamental about 0.55-0.75 kHz with strong harmonics to 3-4 kHz; '
    'whether it is made with the bill open is not documented, and the dove body may match it less well than the coos. '
    'Nest coos (XC366103) also keep more harmonics than perch-coos. Wing clatter in the display flight is not vocal and '
    'is not modelled.')
AREAS['collareddove'] = ['EU', 'NAF', 'WAS', 'EAS', 'SAS', 'MAC']
INTRODUCED['collareddove'] = ['US', 'CA', 'MX']
RANGE_TEXT['collareddove'] = ('Europe and North Africa to China and India (spread across Europe in the 20th century); '
                              'introduced to North America, incl. Mexico City, the Caribbean and Japan')
