# Common (Eurasian) blackbird (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('blackbird')

CALL_TYPES['blackbird'] = {
    'Song': ['982612', '811628', '1099328', '1165101', '1150997'],
    'Chink': ['1074719', '1085620', '1193767'],
    'Alarm': ['1156194'],
    'Seee': ['1050351'],
}

# Adult male, colours sampled from Gould's plate (Birds of Great Britain vol. II pl. 37): sooty black all over,
# slightly browner wings, orange-yellow bill and eye-ring, dark brown legs. A thrush: longer than the robin, long tail.
LOOKS['blackbird'] = {'body': [4.5, 2.6, 2.4], 'head': 1.55, 'neck': 0.75, 'tail': 3.6,
                      'beak': {'len': 1.35, 'depth': 0.45, 'curve': 0.08, 'hook': 0.03},
                      'colors': {'body': '#232022', 'belly': '#262324', 'head': '#211e20', 'wing': '#2b2625', 'tail': '#1f1c1e',
                                 'beak': '#e3a21e', 'beak2': '#d4901a', 'eye': '#2a1a10', 'legs': '#4a3a30'},
                      'accents': [{'at': [0.42, 0.25, 0.62], 'r': [0.24, 0.24, 0.14], 'rot': 0, 'color': '#e3b03a'}]}

TAXONOMY['blackbird'] = {'order': 'Passeriformes', 'family': 'Turdidae', 'genus': 'Turdus', 'species': 'merula',
                         'authority': 'Linnaeus, 1758', 'original': 'Turdus merula Linnaeus, 1758',
                         'ioc_url': 'https://www.worldbirdnames.com/bird/eurasian-blackbird',
                         'gbif_url': 'https://www.gbif.org/species/2490719'}

SCIENCE_BIRD['blackbird'] = [
    {'title': 'Dabelsteen (1984). An analysis of the full song of the blackbird Turdus merula with respect to message coding and adaptations for acoustic communication. Ornis Scandinavica 15, 227-239',
     'url': 'https://doi.org/10.2307/3675931'},
    {'title': 'Nemeth & Brumm (2009). Blackbirds sing higher-pitched songs in cities: adaptation to habitat acoustics or side-effect of urbanization? Animal Behaviour 78, 637-641',
     'url': 'https://doi.org/10.1016/j.anbehav.2009.06.016'},
]

MODEL_NOTES['blackbird'] = (
    'The blackbird is a songbird with the usual two-sided syrinx, but no study has measured its syrinx directly, so '
    'how it shares notes between the two sides is not known. Each song phrase has two parts: a loud, low, fluted '
    'motif (about 1.5-3 kHz in our recordings) that carries far, then a soft, high twitter up to about 8 kHz that '
    'only carries a short way (Dabelsteen 1984); city blackbirds pitch their songs higher than forest birds (Nemeth & '
    'Brumm 2009). Carol uses its general songbird model (two independent sides, a throat cavity that follows the note, '
    'a beak that opens for high notes), fitted to songs, "chink" calls, the alarm chatter and the thin "seee" '
    'alarm. The clicky chatter is broadband and only partly tonal, so it is the hardest part to fit.')

AREAS['blackbird'] = ['EU', 'NAF', 'WAS', 'MAC']
INTRODUCED['blackbird'] = ['VIC', 'NSW', 'SA', 'TAS', 'NZ']
RANGE_TEXT['blackbird'] = 'Europe, North Africa and the Atlantic islands east to Central Asia; introduced to south-eastern Australia and New Zealand'
