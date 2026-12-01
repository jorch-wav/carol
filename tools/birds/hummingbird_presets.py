# Berylline hummingbird (added 2026-12-01, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Neotropics'].append('hummingbird')

CALL_TYPES['hummingbird'] = {
    'Song': ['382221', '382220', '564274'],
    'Call': ['678631', '169395', '756935'],
    'Flight call': ['1031179'],
    'Alarm': ['333647', '611100'],
}

# From Gould's plate (Monograph of the Trochilidae vol. V, 1861): glittering green head, throat and breast, bronze back
# turning purplish-bronze on the rump, chestnut wing bases and vent, coppery-rufous to purplish tail, straight bill black
# above and flesh-pink below with a dark tip, tiny dark feet. Small (8-10 cm), short tail, long straight bill.
LOOKS['hummingbird'] = {'body': [2.6, 1.8, 1.6], 'head': 1.25, 'neck': 0.4, 'tail': 2.1,
                        'beak': {'len': 2.6, 'depth': 0.2, 'curve': 0.02, 'hook': 0},
                        'colors': {'body': '#6a6a30', 'belly': '#4e9a46', 'head': '#4c7a34', 'wing': '#6a4a32', 'tail': '#7a3422',
                                   'beak': '#141414', 'beak2': '#c88a80', 'eye': '#141010', 'legs': '#2a2420'},
                        'accents': [
                            # glittering green throat
                            {'at': [0.5, -0.55, 0.45], 'r': [0.6, 0.45, 0.4], 'rot': 0, 'color': '#3fae4e'},
                            # chestnut wing bases (primaries and secondaries)
                            {'body': True, 'at': [-0.4, 0.4, 1.5], 'r': [0.9, 0.35, 0.2], 'rot': -0.2, 'color': '#9a4024', 'layer': 0},
                            # purplish-bronze rump
                            {'body': True, 'at': [-2.0, 0.9, 0], 'r': [0.8, 0.5, 1.0], 'rot': 0.3, 'color': '#6a4232', 'layer': 0},
                            # chestnut vent
                            {'body': True, 'at': [-2.0, -0.9, 0], 'r': [0.7, 0.5, 0.9], 'rot': 0.3, 'color': '#8a3a22', 'layer': 0}]}

TAXONOMY['hummingbird'] = {'order': 'Apodiformes', 'family': 'Trochilidae', 'genus': 'Saucerottia', 'species': 'beryllina',
                           'authority': '(Deppe, 1830)', 'original': 'Trochilus beryllinus Deppe, 1830',
                           'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                           'gbif_url': 'https://www.gbif.org/species/5788537'}

SCIENCE_BIRD['hummingbird'] = [
    {'title': 'Riede & Olson (2020). The vocal organ of hummingbirds shows convergence with songbirds. Sci. Rep. 10, 2007',
     'url': 'https://doi.org/10.1038/s41598-020-58843-5'},
    {'title': "Monte, Cerwenka, Ruthensteiner, Gahr & Düring (2020). The hummingbird syrinx morphome: a detailed three-dimensional description of the black jacobin's vocal organ. BMC Zool. 5, 7",
     'url': 'https://doi.org/10.1186/s40850-020-00057-3'},
    {'title': 'Baptista & Schuchmann (1990). Song learning in the Anna hummingbird (Calypte anna). Ethology 84, 15-26',
     'url': 'https://doi.org/10.1111/j.1439-0310.1990.tb00781.x'},
    {'title': 'Jarvis et al. (2000). Behaviourally driven gene expression reveals song nuclei in hummingbird brain. Nature 406, 628-632',
     'url': 'https://doi.org/10.1038/35020570'},
]

MODEL_NOTES['hummingbird'] = (
    'Hummingbirds learn their songs, like songbirds and parrots (Baptista & Schuchmann 1990), but their syrinx evolved '
    'separately. It is two-sided and songbird-like in its muscles, tympanum and extra cartilages, and labia and membranes '
    'vibrate in the airflow (Riede & Olson 2020, who studied four North American species; Monte et al. 2020 for the black '
    'jacobin), but it sits in the neck, the windpipe is short, and nothing shows that the two sides split the notes by '
    'pitch as songbirds do. So Carol uses its open-mouth non-songbird body (body 1: two coupled sources, no songbird '
    'pitch split), not the songbird one; this is a modelling choice, since no one has measured the berylline '
    "hummingbird's syrinx or how much it opens its bill to call. Its voice spans a very wide range: calls are rapid "
    'harmonic stacks with a fundamental near 1.8-3 kHz and partials up to 14-16 kHz, and songs are fast, buzzy high '
    'notes at about 7-12 kHz. The fit band runs from 1.5 to 12 kHz (Carol compares spectra up to 12 kHz), so the highest '
    'partials are left out, and the buzzy pulse trains are only roughly matched.')

AREAS['hummingbird'] = ['MX', 'CAM']
RANGE_TEXT['hummingbird'] = 'Mexican highlands from Sonora to Chiapas, south to Guatemala, El Salvador and Honduras; rare in south-eastern Arizona'
