# Crested caracara (added 2026-11-30): executed inside build_presets.py after its tables.
COLLECTIONS['Neotropics'].append('caracara')

CALL_TYPES['caracara'] = {
    'Rattle': ['379558', '1184611', '502291', '910987', '460777', '288252'],
    'Aggressive': ['177275'],
    'Call': ['1187040'],
    'Begging': ['361501', '568420'],
}

# Audubon pl. 161 (Florida birds): black cap with a shaggy crest, bare red-orange face, big pale bluish-horn hooked bill,
# whitish cheeks and neck, buff breast barred black, blackish-brown body and wings, pale creamy tail with dark bars and
# a black tip, long yellow legs.
LOOKS['caracara'] = {
    'body': [4.2, 2.6, 2.4], 'head': 1.4, 'neck': 1.1, 'tail': 2.8,
    'beak': {'len': 1.35, 'depth': 0.9, 'curve': 0.3, 'hook': 0.35},
    'colors': {'body': '#24170c', 'belly': '#2e1e10', 'head': '#e6d8b8', 'wing': '#1e130a', 'tail': '#d4c8a4',
               'beak': '#c8c4ae', 'beak2': '#bcb8a2', 'eye': '#8a5a2a', 'legs': '#e2c24a'},
    'crest': {'len': 0.7, 'back': 1.1, 'w': 0.8, 'color': '#1a120a'},
    'accents': [
        # black cap
        {'at': [-0.15, 0.7, 0], 'r': [1.15, 0.55, 0.98], 'rot': -0.1, 'color': '#1a120a'},
        # bare red-orange face
        {'at': [0.85, -0.05, 0.5], 'r': [0.55, 0.42, 0.3], 'rot': 0, 'color': '#c83a1c'},
        # buff breast barred black (seen as one warm patch)
        {'body': True, 'at': [2.3, 0.7, 0], 'r': [1.4, 1.5, 1.95], 'rot': -0.3, 'color': '#b88e50', 'layer': 0}],
}

# IOC v15.2 treats the northern birds (formerly Caracara cheriway, Northern Crested Caracara) as part of C. plancus
# (SACC 878, NACC 2021-B-2; Chesser et al. 2021); GBIF also lists cheriway as a synonym. Our recordings are all cheriway.
TAXONOMY['caracara'] = {'order': 'Falconiformes', 'family': 'Falconidae', 'genus': 'Caracara', 'species': 'plancus',
                        'authority': '(J. F. Miller, 1777)', 'original': 'Falco plancus J. F. Miller, 1777',
                        'ioc_url': 'https://www.worldbirdnames.org/new/bow/falcons/',
                        'gbif_url': 'https://www.gbif.org/species/2480989'}

SCIENCE_BIRD['caracara'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]

MODEL_NOTES['caracara'] = (
    'The caracara\'s rattle is given with the bill open and the head thrown right back, often by both birds of a pair. '
    'Caracaras are falcons (Falconidae), not songbirds: no study of a falcon\'s or caracara\'s syrinx was found, and '
    'closed-mouth calling is a feature of other lineages, mostly coos and booms (Riede et al. 2016), so Carol uses its '
    'open-mouth non-songbird model (as for the hawk and the eagles). In our recordings each rattle is a burst of rapid, '
    'harsh pulses, broadband from about 0.6 to 7 kHz with its strongest energy near 0.7-1 and 2-3.5 kHz, which the model '
    'makes as fast pulsed, rough, irregular membrane motion rather than a clean tone; begging nestlings give thin level '
    'notes near 3 kHz. How the pulses are made (by the syrinx alone or by pulsed breathing) is not known. In Mexico the '
    'bird is the quebrantahuesos: in 1960 the ornithologist Rafael Martin del Campo identified the eagle of the '
    'pre-Hispanic codices as this caracara, and SEMARNAT (2016) notes the argument that the sacred bird of the ancient '
    'Mexicans was replaced by the golden eagle of European heraldry; the golden eagle remains the official bird.')

AREAS['caracara'] = ['US', 'MX', 'CAM', 'SAM']
RANGE_TEXT['caracara'] = 'Southern USA and Mexico through Central America and Cuba to Tierra del Fuego and the Falklands'
