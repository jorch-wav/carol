# Vermilion flycatcher (added 2026-12-01). Executed inside build_presets.py after its tables.
COLLECTIONS['Neotropics'].append('vermilion')
CALL_TYPES['vermilion'] = {
    'Song': ['637198', '651852', '457116', '809466', '898083', '941805'],
    'Pre-dawn song': ['778478'],
    'Flight song': ['299101'],
    "'Peent' call": ['924238', '383045'],
    'Female calls': ['941804'],
}
# from Cassin's plate (adult male) plus the published description: scarlet crown (a slight crest) and underparts,
# dark brown mask through the eye, nape, back, wings and tail; black bill and feet, dark eye. Small and compact.
LOOKS['vermilion'] = {'body': [3.3, 2.2, 2.05], 'head': 1.35, 'neck': 0.5, 'tail': 2.8,
                      'beak': {'len': 0.75, 'depth': 0.3, 'curve': 0.06, 'hook': 0.08},
                      'colors': {'body': '#4e4436', 'belly': '#d6301a', 'head': '#d93a1e', 'wing': '#4a3e2e', 'tail': '#2e261c',
                                 'beak': '#1c1a16', 'beak2': '#241f1a', 'eye': '#1a1410', 'legs': '#1e1a14'},
                      'crest': {'len': 0.45, 'back': 0.3, 'w': 0.8, 'color': '#d93a1e'},
                      'accents': [{'at': [0.15, 0.0, 0.62], 'r': [0.75, 0.2, 0.32], 'rot': 0, 'color': '#4a3a2c'},
                                  {'at': [-0.55, 0.15, 0.45], 'r': [0.5, 0.55, 0.5], 'rot': 0, 'color': '#4e4436'},
                                  {'body': True, 'at': [1.2, -0.3, 0], 'r': [1.2, 1.25, 1.6], 'rot': 0, 'color': '#dc361c', 'layer': 0},
                                  {'body': True, 'at': [-0.5, 0.3, 1.55], 'r': [1.7, 0.7, 0.5], 'rot': -0.15, 'color': '#3e3428', 'layer': 0}]}
TAXONOMY['vermilion'] = {'order': 'Passeriformes', 'family': 'Tyrannidae', 'genus': 'Pyrocephalus', 'species': 'obscurus',
                         'authority': 'Gould, 1839', 'original': 'Pyrocephalus obscurus Gould, 1839',
                         'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                         'gbif_url': 'https://www.gbif.org/species/8959307'}
SCIENCE_BIRD['vermilion'] = [
    {'title': 'Ríos-Chelén, Quirós-Guerrero, Gil & Macías Garcia (2012). Dealing with urban noise: vermilion flycatchers sing longer songs in noisier territories. Behav. Ecol. Sociobiol. 67, 145-152',
     'url': 'https://doi.org/10.1007/s00265-012-1434-0'},
    {'title': 'Rivera-Cáceres, Macías Garcia, Quirós-Guerrero & Ríos-Chelén (2011). An interactive playback experiment shows song bout size discrimination in the suboscine vermilion flycatcher. Ethology 117, 1120-1127',
     'url': 'https://doi.org/10.1111/j.1439-0310.2011.01968.x'},
    {'title': 'Carmi, Witt, Jaramillo & Dumbacher (2016). Phylogeography of the Vermilion Flycatcher species complex. Mol. Phylogenet. Evol. 102, 152-173',
     'url': 'https://doi.org/10.1016/j.ympev.2016.05.029'},
    {'title': 'Amador, Goller & Mindlin (2008). Frequency modulation during song in a suboscine does not require vocal muscles. J. Neurophysiol. 99, 2383-2389',
     'url': 'https://doi.org/10.1152/jn.01002.2007'},
    {'title': 'Kroodsma & Konishi (1991). A suboscine bird (eastern phoebe, Sayornis phoebe) develops normal song without auditory feedback. Animal Behaviour 42, 477-487',
     'url': 'https://doi.org/10.1016/S0003-3472(05)80047-8'},
]
MODEL_NOTES['vermilion'] = (
    'The vermilion flycatcher is a passerine but not a songbird: like the kingbirds it is a suboscine tyrant '
    'flycatcher, with fewer syrinx muscles than an oscine songbird and a song it is not thought to learn (a deafened '
    'eastern phoebe, another tyrant flycatcher, still developed normal song; Kroodsma & Konishi 1991). In the great '
    'kiskadee the pitch of the song follows the air-sac pressure and stayed the same after the syrinx muscles were '
    'denervated (Amador et al. 2008). Nobody has studied this species\' syrinx. Carol uses its songbird model (body 0), '
    'as for Cassin\'s kingbird and the screaming piha: a passerine sound source in each bronchus, which handles the fast '
    'pips and trills; the independent two-sided control is more than a tyrant flycatcher is known to use, so treat the '
    'side switch and second voice as fitting aids, not anatomy. The song notes and \'peent\' calls sit at about '
    '3-6 kHz, with harmonics to about 10 kHz; the female\'s buzzy trilled calls are fitted too. Bill snaps and '
    'wingbeats in some clips are not vocal and are not modelled.')
AREAS['vermilion'] = ['US', 'MX', 'CAM', 'SAM']
RANGE_TEXT['vermilion'] = ('South-western USA through Mexico (incl. Mexico City) and parts of Central America; '
                           'north-western and northern South America')
