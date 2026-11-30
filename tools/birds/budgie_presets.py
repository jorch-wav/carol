# Budgerigar (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Australasia'].append('budgie')
CALL_TYPES['budgie'] = {
    'Warble': ['1095962', '134241'],
    'Contact call': ['820503', '924266', 'INAT1162939'],
    'Flight call': ['504279'],
    'Chatter': ['754679', '690349', 'INAT2221929'],
}
# wild-type bird from Gould's plate: green body, yellow face, black-scalloped yellow back and wings, cobalt tail,
# violet cheek patch, black throat spots, blue cere (male), olive-grey hooked bill, blue-grey feet
LOOKS['budgie'] = {'body': [3.4, 2.2, 2.0], 'head': 1.35, 'neck': 0.6, 'tail': 4.4,
                   'beak': {'len': 0.7, 'depth': 0.6, 'curve': 0.6, 'hook': 0.3},
                   'colors': {'body': '#8fbf4e', 'belly': '#9cc85a', 'head': '#e8d65e', 'wing': '#8c8a3e', 'tail': '#2c4a8c',
                              'beak': '#c9b98e', 'beak2': '#b5a67c', 'eye': '#d8d4c8', 'legs': '#8a96a8'},
                   'accents': [{'at': [0.55, -0.6, 0.5], 'r': [0.6, 0.5, 0.42], 'rot': 0, 'color': '#f0e070'},
                               {'at': [0.5, -0.75, 0.72], 'r': [0.16, 0.2, 0.1], 'rot': 0, 'color': '#4a50a8'},
                               {'at': [0.7, -0.95, 0.45], 'r': [0.11, 0.11, 0.1], 'rot': 0, 'color': '#1a1a1a'},
                               {'at': [0.85, -0.98, 0.2], 'r': [0.11, 0.11, 0.1], 'rot': 0, 'color': '#1a1a1a'},
                               {'at': [1.12, 0.2, 0], 'r': [0.2, 0.13, 0.22], 'rot': 0, 'color': '#4a62a8'},
                               {'body': True, 'at': [2.4, 1.2, 0], 'r': [1.2, 0.9, 1.6], 'rot': -0.4, 'color': '#a09a40', 'layer': 0},
                               {'body': True, 'at': [-0.3, 0.9, 1.5], 'r': [1.7, 0.8, 0.6], 'rot': -0.1, 'color': '#55542a', 'layer': 0}]}
TAXONOMY['budgie'] = {'order': 'Psittaciformes', 'family': 'Psittaculidae', 'genus': 'Melopsittacus', 'species': 'undulatus',
                      'authority': '(Shaw, 1805)', 'original': 'Psittacus undulatus Shaw, 1805',
                      'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                      'gbif_url': 'https://www.gbif.org/species/2479798'}
SCIENCE_BIRD['budgie'] = [
    {'title': 'Brittan-Powell, Dooling, Larsen & Heaton (1997). Mechanisms of vocal production in budgerigars (Melopsittacus undulatus). J. Acoust. Soc. Am. 101, 578-589', 'url': 'https://doi.org/10.1121/1.418121'},
    {'title': 'Tu, Osmanski & Dooling (2011). Learned vocalizations in budgerigars (Melopsittacus undulatus): the relationship between contact calls and warble song. J. Acoust. Soc. Am. 129, 2289-2297', 'url': 'https://doi.org/10.1121/1.3557035'},
    {'title': 'Farabaugh, Linzenbold & Dooling (1994). Vocal plasticity in budgerigars (Melopsittacus undulatus): evidence for social factors in the learning of contact calls. J. Comp. Psychol. 108, 81-92', 'url': 'https://doi.org/10.1037/0735-7036.108.1.81'},
    {'title': 'Hile, Plummer & Striedter (2000). Male vocal imitation produces call convergence during pair bonding in budgerigars, Melopsittacus undulatus. Animal Behaviour 59, 1209-1218', 'url': 'https://doi.org/10.1006/anbe.1999.1438'},
    {'title': 'Gaunt & Gaunt (1985). Electromyographic studies of the syrinx in parrots (Aves, Psittacidae). Zoomorphology 105, 1-11', 'url': 'https://doi.org/10.1007/BF00312067'},
]
MODEL_NOTES['budgie'] = ('Budgerigars call by vibrating the membranes of a parrot syrinx as a single sound source: birds breathing '
    'helium-oxygen air (Brittan-Powell et al. 1997) showed a contact-call fundamental matched to the windpipe\'s resonance '
    'and only weak filtering by the windpipe, and like other parrots they can reshape the sound with the tongue '
    '(Beckers et al. 2004, in the monk parakeet). So Carol uses its parrot model (body 2). The male\'s warble and the '
    'learned contact calls are fast-wobbling tones mostly at 2-4 kHz; flock chatter adds harsh broadband bursts. The '
    'warble is long and varied, so each preset call is one short stretch of it. Several wild recordings also hold '
    'rhythmic broadband pulses of unclear origin (harsh chatter or wing noise), which the model can only roughly match.')
AREAS['budgie'] = ['QLD', 'NSW', 'VIC', 'SA', 'WA', 'NT']
RANGE_TEXT['budgie'] = 'Drier inland Australia (nomadic); rare near the wetter coasts'
