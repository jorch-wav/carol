# Common cuckoo (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('cuckoo')

CALL_TYPES['cuckoo'] = {
    'Cuck-oo': ['1102212', '830613', '802661'],
    'Three-note': ['831573'],
    'Bubbling': ['916983', '916984', '421042', '801807'],
    'Excited': ['1151786'],
    'Alarm': ['1151785'],
}

# Adult male (grey morph), colours sampled from Gould's plate (Birds of Great Britain vol. III pl. 67): blue-grey
# head, throat and upperparts, dark slate wings and long graduated tail with white spots, white belly barred black,
# yellow-orange eye and eye-ring, dark bill with a yellow base, yellow feet. Slim, long-winged, very long tail.
LOOKS['cuckoo'] = {'body': [4.6, 2.3, 2.1], 'head': 1.35, 'neck': 0.8, 'tail': 4.8,
                   'beak': {'len': 1.05, 'depth': 0.42, 'curve': 0.25, 'hook': 0.05},
                   'colors': {'body': '#8f989d', 'belly': '#ebe7de', 'head': '#a3abaf', 'wing': '#5c6164', 'tail': '#4b4e51',
                              'beak': '#2c2a28', 'beak2': '#d8b02a', 'eye': '#e89a1e', 'legs': '#e2b83a'},
                   'accents': [{'at': [0.42, 0.25, 0.62], 'r': [0.24, 0.24, 0.14], 'rot': 0, 'color': '#efc23a'},
                               {'body': True, 'at': [1.0, -1.25, 0], 'r': [1.9, 0.75, 1.75], 'rot': -0.15, 'color': '#d4d0c8', 'layer': 0},
                               {'body': True, 'at': [-3.0, 0.3, 0], 'r': [1.8, 0.12, 0.5], 'rot': -0.1, 'color': '#f2f0ea', 'layer': 0}]}

TAXONOMY['cuckoo'] = {'order': 'Cuculiformes', 'family': 'Cuculidae', 'genus': 'Cuculus', 'species': 'canorus',
                      'authority': 'Linnaeus, 1758', 'original': 'Cuculus canorus Linnaeus, 1758',
                      'ioc_url': 'https://www.worldbirdnames.com/bird/common-cuckoo',
                      'gbif_url': 'https://www.gbif.org/species/5231918'}

SCIENCE_BIRD['cuckoo'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746 (Table S3: common cuckoo coded open-mouth)',
     'url': 'https://doi.org/10.1111/evo.12988'},
    {'title': 'Meshcheryagina & Opaev (2021). Previously unknown behavior in parasitic cuckoo females: male-like vocalization during migratory activity. Avian Research 12, 10',
     'url': 'https://doi.org/10.1186/s40657-021-00246-9'},
    {'title': 'Davies, Kilner & Noble (1998). Nestling cuckoos, Cuculus canorus, exploit hosts with begging calls that mimic a brood. Proc. R. Soc. B 265, 673-678',
     'url': 'https://doi.org/10.1098/rspb.1998.0346'},
]

MODEL_NOTES['cuckoo'] = (
    'Cuckoos are not songbirds; their syrinx sits where the windpipe meets the bronchi and has few muscles, and no '
    'study has measured a cuckoo\'s syrinx in action. Is the "cuck-oo" a closed-mouth coo like a dove\'s? The '
    'evidence is split. Video of calling males shows the first note given with the beak slightly open and the second '
    'with it closed, the throat swelling while the bird calls (Meshcheryagina & Opaev 2021); but the large survey of '
    'closed-mouth calling coded the common cuckoo as an open-mouth caller (Riede et al. 2016), which also found '
    'closed-mouth calling almost only in birds bigger than the 117 g cuckoo, and the female\'s bubbling call, a fast '
    'trill near 1.2-2.2 kHz with strong harmonics, is clearly not filtered by a closed throat sac. Carol follows the '
    'survey and uses its open-mouth non-songbird model (two coupled membranes, the same as the owls, kookaburra and '
    'quetzal) for all the calls. The male\'s notes are near-pure hoots at about 600-680 Hz ("cuck") and 500-550 Hz '
    '("oo"); a dove-style closed-mouth model might suit the "oo" alone, and that is not tested here.')

AREAS['cuckoo'] = ['EU', 'NAF', 'WAS', 'EAS', 'AFR']
RANGE_TEXT['cuckoo'] = 'Breeds across Europe and Asia from Ireland and North Africa to Japan; winters in Africa and southern Asia'
