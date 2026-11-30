# Tawny owl (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('tawnyowl')

CALL_TYPES['tawnyowl'] = {
    'Hoot': ['1163713', '1069938', '1060302'],
    'Twit-twoo': ['1195653', '1189421', '1082907'],
    'Ke-wick': ['1197720', '1189424', '1183230'],
    'Calls': ['1080086'],
}

# Rufous-brown morph, colours sampled from Gould's plate (Birds of Great Britain vol. I pl. 29): warm brown upperparts
# streaked dark, white scapular spots, buff underparts with dark streaks, orange-tan facial disc rimmed dark, pale
# 'eyebrows', dark eyes, pale horn bill, feathered buff feet. Copied from the boobook look and made bigger-headed.
LOOKS['tawnyowl'] = {'body': [3.9, 3.0, 2.8], 'head': 2.15, 'neck': 0.35, 'tail': 2.2,
                     'beak': {'len': 0.6, 'depth': 0.55, 'curve': 0.75, 'hook': 0.3},
                     'colors': {'body': '#7a5a42', 'belly': '#c7a582', 'head': '#7a5a42', 'wing': '#74563f', 'tail': '#6a4e3a',
                                'beak': '#e2d6a6', 'beak2': '#d6c890', 'eye': '#17110e', 'legs': '#e6d6bc'},
                     'accents': [{'at': [0.7, 0.05, 0.75], 'r': [0.95, 0.95, 0.3], 'rot': 0, 'color': '#c98e58'},
                                 {'at': [0.95, 0.42, 0.62], 'r': [0.6, 0.2, 0.2], 'rot': 0.2, 'color': '#efe6d6'},
                                 {'body': True, 'at': [-0.6, 0.4, 2.0], 'r': [0.18, 0.15, 0.12], 'rot': 0, 'color': '#f1e9da', 'layer': 0},
                                 {'body': True, 'at': [-1.3, 0.2, 2.0], 'r': [0.18, 0.15, 0.12], 'rot': 0, 'color': '#f1e9da', 'layer': 0}]}

TAXONOMY['tawnyowl'] = {'order': 'Strigiformes', 'family': 'Strigidae', 'genus': 'Strix', 'species': 'aluco',
                        'authority': 'Linnaeus, 1758', 'original': 'Strix aluco Linnaeus, 1758',
                        'ioc_url': 'https://www.worldbirdnames.com/bird/tawny-owl',
                        'gbif_url': 'https://www.gbif.org/species/9282206'}

SCIENCE_BIRD['tawnyowl'] = [
    {'title': 'Miller (1934). The vocal apparatus of some North American owls. Condor 36, 204-213', 'url': 'https://doi.org/10.2307/1363856'},
    {'title': 'Riede, Eliason, Miller, Goller & Clarke (2016). Coos, booms, and hoots: the evolution of closed-mouth vocal behavior in birds. Evolution 70, 1734-1746 (Table S3: all owls checked coded open-mouth)',
     'url': 'https://doi.org/10.1111/evo.12988'},
    {'title': 'Galeotti & Pavan (1991). Individual recognition of male tawny owls (Strix aluco) using spectrograms of their territorial calls. Ethol. Ecol. Evol. 3, 113-126',
     'url': 'https://doi.org/10.1080/08927014.1991.9525378'},
    {'title': 'Appleby & Redpath (1997). Variation in the male territorial hoot of the tawny owl Strix aluco in three English populations. Ibis 139, 152-158',
     'url': 'https://doi.org/10.1111/j.1474-919X.1997.tb04515.x'},
    {'title': 'Redpath, Appleby & Petty (2000). Do male hoots betray parasite loads in tawny owls? J. Avian Biol. 31, 457-462',
     'url': 'https://doi.org/10.1034/j.1600-048X.2000.310404.x'},
]

MODEL_NOTES['tawnyowl'] = (
    'Owls have a bronchial syrinx: two sound sources a little way down the two bronchi (Miller 1934). Nobody has '
    'shown whether the tawny owl hoots with its beak closed and throat inflated, as doves do. The large survey of '
    'closed-mouth calling coded every owl it checked, including the closely related barred owl, as an open-mouth '
    'caller (Riede et al. 2016), and the female\'s "ke-wick" is a rough, harmonic-rich call that a closed throat '
    'sac would filter out. So Carol uses its open-mouth non-songbird model, as for the boobook. In our recordings '
    'the male\'s hoot is a near-pure tone at about 650-860 Hz with a slow tremolo in its last note, and the '
    '"ke-wick" rises through about 0.95-1.5 kHz with strong harmonics. Each male\'s hoot is individually '
    'recognisable (Galeotti & Pavan 1991), so the fitted hoot is one bird\'s voice rather than a species average.')

AREAS['tawnyowl'] = ['EU', 'NAF', 'WAS']
RANGE_TEXT['tawnyowl'] = 'Resident in Europe (not Ireland), North Africa, Turkey and the Caucasus to Iran and western Siberia'
