# Hadada ibis (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Afrotropics'].append('hadada')

CALL_TYPES['hadada'] = {
    'Flight call': ['1165886', '353669', '748254', '460062'],
    'Call': ['539146', '701560', '777903', '299755'],
    'Alarm': ['542698'],
    'Dawn call': ['708908'],
}

# Colours sampled from Finch-Davies' plate (Horsbrugh 1912, pl. 65): olive-grey head and neck, brown-olive body,
# iridescent green wing coverts and bronze back, near-black tail, dark decurved bill with a red ridge,
# pale buff malar stripe, dark legs with red toes.
LOOKS['hadada'] = {'body': [4.6, 2.5, 2.3], 'head': 1.25, 'neck': 1.7, 'tail': 2.4,
                   'beak': {'len': 3.4, 'depth': 0.5, 'curve': 0.65, 'hook': 0},
                   'colors': {'body': '#6f6243', 'belly': '#6b5f3a', 'head': '#7a6d48', 'wing': '#4f6a4c', 'tail': '#1c1817',
                              'beak': '#262019', 'beak2': '#262019', 'eye': '#2a1e16', 'legs': '#3a2222'},
                   'accents': [{'at': [0.35, -0.55, 0.55], 'r': [0.7, 0.13, 0.12], 'rot': -0.35, 'color': '#d9cfa4'},
                               {'at': [1.6, -0.45, 0.2], 'r': [0.5, 0.07, 0.1], 'rot': -0.6, 'color': '#b2302a'},
                               {'body': True, 'at': [-1.9, 1.3, 1.7], 'r': [2.0, 0.6, 0.35], 'rot': -0.2, 'color': '#4a3518', 'layer': 0}]}

TAXONOMY['hadada'] = {'order': 'Pelecaniformes', 'family': 'Threskiornithidae', 'genus': 'Bostrychia', 'species': 'hagedash',
                      'authority': '(Latham, 1790)', 'original': 'Tantalus hagedash Latham, 1790',
                      'ioc_url': 'https://www.worldbirdnames.org/new/bow/pelicans/',
                      'gbif_url': 'https://www.gbif.org/species/5229203'}

SCIENCE_BIRD['hadada'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]

MODEL_NOTES['hadada'] = (
    'The hadada is an ibis, far from the songbirds: like other non-songbirds it has a tracheobronchial syrinx with a '
    'membrane on each side and few muscles. Nobody has studied an ibis syrinx in action, and whether the hadada calls '
    'with the bill open has not been described. Its calls, though, are the opposite of the pure, filtered hoots of '
    'closed-mouth callers such as doves (Riede et al. 2016): loud, braying harmonic stacks with a fundamental of only '
    'about 300-500 Hz and dozens of overtones, strongest near 1.4-1.6 kHz and reaching 4-5 kHz. So Carol uses its '
    'open-mouth non-songbird model (the same as the kookaburra and the stone-curlew). The famous "haa-haa-de-dah" is '
    'given mostly in flight, often by several birds at once.')

AREAS['hadada'] = ['AFR']
ENDEMIC.add('hadada')
RANGE_TEXT['hadada'] = 'Africa south of the Sahara, from Senegal and Ethiopia to the Cape; spreading into towns and gardens'
