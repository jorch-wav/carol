# Golden eagle (added 2026-11-30): executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('goldeneagle')

CALL_TYPES['goldeneagle'] = {
    'Alarm': ['860990', '453324'],
    'Call': ['449077', '341722', '462030'],
    'Flight call': ['605650'],
    'Nest': ['504830'],
    'Begging': ['504831', '449079', '929303'],
}

# Audubon pl. 181 (adult female): very dark brown body and wings, golden-buff crown and nape, dark tail with faint grey
# bars, bill dark at the tip and horn-grey at the base, yellow cere, hazel-brown eye, legs feathered in brown to the
# yellow toes. Plate colours are very dark; lifted a little so the 3D body still reads.
LOOKS['goldeneagle'] = {
    'body': [5.0, 3.0, 2.8], 'head': 1.5, 'neck': 0.7, 'tail': 3.0,
    'beak': {'len': 1.2, 'depth': 0.85, 'curve': 0.4, 'hook': 0.45},
    'colors': {'body': '#3a2812', 'belly': '#33230f', 'head': '#5a3e1c', 'wing': '#2a1d0e', 'tail': '#3a2a16',
               'beak': '#2c2c30', 'beak2': '#8a8a7c', 'eye': '#7a4a1c', 'legs': '#d8b040'},
    'accents': [
        # golden crown and nape (the 'golden' of the name)
        {'at': [-0.55, 0.15, 0], 'r': [0.95, 1.0, 0.9], 'rot': -0.3, 'color': '#b08a48'},
        # yellow cere at the base of the bill
        {'at': [1.3, -0.1, 0.2], 'r': [0.28, 0.22, 0.26], 'rot': 0, 'color': '#d8b040'},
        # feathered 'trousers' down the legs
        {'body': True, 'at': [0.5, -2.3, 0.75], 'r': [0.75, 0.8, 0.4], 'rot': 0, 'color': '#6e4c22', 'layer': 0}],
}

TAXONOMY['goldeneagle'] = {'order': 'Accipitriformes', 'family': 'Accipitridae', 'genus': 'Aquila', 'species': 'chrysaetos',
                           'authority': '(Linnaeus, 1758)', 'original': 'Falco chrysaetos Linnaeus, 1758',
                           'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                           'gbif_url': 'https://www.gbif.org/species/2480506'}

SCIENCE_BIRD['goldeneagle'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]

MODEL_NOTES['goldeneagle'] = (
    'The aguila real is Mexico\'s national bird: since colonial times Aquila chrysaetos has been taken to be the eagle '
    'on the Mexican flag and coat of arms (SEMARNAT, Gobierno de Mexico, 2016; CONANP 2018). For so big an eagle its '
    'voice is thin and quiet, "puppy-like" yelps, high "kee" or "kya" notes and chirps, mostly contact calls near the '
    'nest. Eagles are not songbirds: like other raptors they have a syrinx where the windpipe meets the bronchi with few '
    'muscles, and no study of an eagle\'s syrinx was found. They call with the bill open, and closed-mouth calling is a '
    'feature of other lineages, mostly coos and booms (Riede et al. 2016), so Carol uses its open-mouth non-songbird '
    'model (as for the red-tailed hawk and the African fish eagle). In our recordings, all from Europe because no clean '
    'American clip exists on xeno-canto, the adult alarm and contact calls are thin up-slurs to about 5 kHz followed by '
    'quick falling notes with a harmonic stack on about 1.3-1.9 kHz; young birds beg with long series of stacked falling '
    'notes, and a small chick with a level whistle near 3.7 kHz. How the eagle makes its stacked harmonics, and whether '
    'its two sides ever sound together, is not known.')

AREAS['goldeneagle'] = ['US', 'CA', 'MX', 'EU', 'NAF', 'WAS', 'EAS']
RANGE_TEXT['goldeneagle'] = 'Western North America south to central Mexico; Europe, North Africa and Asia'
