# Red-tailed hawk (added 2026-11-30): executed inside build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('hawk')

CALL_TYPES['hawk'] = {
    'Scream': ['973856', '914680', '577037', '565424', '373822', '483974', '173875'],
    'Alarm': ['809879'],
    'Call': ['1090861', '141540'],
    'Begging': ['819407'],
}

# Audubon pl. 51 (light adults): dark brown back and wings, brick-red tail, whitish underparts with a band of dark
# streaks across the belly, brownish head, short hooked dark bill with yellow cere, yellow legs.
LOOKS['hawk'] = {
    'body': [4.4, 2.8, 2.6], 'head': 1.5, 'neck': 0.6, 'tail': 3.0,
    'beak': {'len': 0.9, 'depth': 0.72, 'curve': 0.55, 'hook': 0.35},
    'colors': {'body': '#4a3a28', 'belly': '#eee4d0', 'head': '#6e5230', 'wing': '#3a2c1e', 'tail': '#8a3a1e',
               'beak': '#33333a', 'beak2': '#3c3c44', 'eye': '#6a3a1c', 'legs': '#e0b83a'},
    'accents': [
        # yellow cere at the base of the bill
        {'at': [1.3, -0.05, 0.2], 'r': [0.28, 0.2, 0.26], 'rot': 0, 'color': '#e0b83a'},
        # pale throat
        {'at': [0.6, -0.8, 0.55], 'r': [0.7, 0.5, 0.4], 'rot': 0.2, 'color': '#e8dcc4'},
        # dark-streaked belly band
        {'body': True, 'at': [1.2, -1.4, 2.1], 'r': [0.9, 0.35, 0.2], 'rot': -0.2, 'color': '#6a4a30', 'layer': 0}],
}

TAXONOMY['hawk'] = {'order': 'Accipitriformes', 'family': 'Accipitridae', 'genus': 'Buteo', 'species': 'jamaicensis',
                    'authority': '(Gmelin, 1788)', 'original': 'Falco jamaicensis Gmelin, 1788',
                    'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                    'gbif_url': 'https://www.gbif.org/species/2480542'}

SCIENCE_BIRD['hawk'] = [
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746',
     'url': 'https://doi.org/10.1111/evo.12988'},
]

MODEL_NOTES['hawk'] = (
    'The red-tail\'s scream, a hoarse "kee-eeee-arr" slurring down from a high start, is the cry film-makers use for '
    'almost any bird of prey on screen, bald eagles included (US National Park Service). Hawks call with the beak open, '
    'and closed-mouth calling is a feature of other lineages, mostly coos and booms (Riede et al. 2016), so Carol uses '
    'its open-mouth non-songbird model: two coupled membranes where the windpipe meets the bronchi (as for the '
    'kookaburra). No study of a hawk\'s or eagle\'s syrinx was found. In our recordings the scream is rough rather than '
    'clean: its energy sits mostly at about 2.1-4 kHz, strongest near 2.3-2.9 kHz, with many closely spaced partials, '
    'the kind of rasp the model makes with turbulence and irregular membrane motion. Alarm screams near a nest are '
    'noisier still; the begging calls of a young bird are cleaner harmonic notes near 3.4 kHz.')

AREAS['hawk'] = ['US', 'CA', 'MX', 'CAM']
RANGE_TEXT['hawk'] = 'Alaska and Canada south through Mexico and Central America to Panama and the West Indies'
