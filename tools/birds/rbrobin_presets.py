# Rufous-backed robin / thrush (added 2026-11-30, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Neotropics'].append('rbrobin')

CALL_TYPES['rbrobin'] = {
    'Song': ['314225', '575697', '649586', '419033', '317537', '802544'],
    'Whistle': ['779499', '910222'],
    'Alarm': ['755630'],
    'Flight call': ['448316'],
}

# Keulemans' plate (Biologia Centrali-Americana, Aves Tab. 3, fig. 1): grey-olive head, wings and tail, chestnut back,
# orange-chestnut breast and flanks, white throat streaked black, white belly, yellow bill and eye-ring, yellowish legs.
# American-robin-sized thrush; shape from the blackbird's look.
LOOKS['rbrobin'] = {'body': [4.4, 2.7, 2.5], 'head': 1.55, 'neck': 0.7, 'tail': 3.4,
                    'beak': {'len': 1.2, 'depth': 0.42, 'curve': 0.08, 'hook': 0.03},
                    'colors': {'body': '#7a4a24', 'belly': '#ece6d6', 'head': '#5e5c54', 'wing': '#5a5850', 'tail': '#3e3c3a',
                               'beak': '#e0b43a', 'beak2': '#d0a030', 'eye': '#2a1a10', 'legs': '#c8a050'},
                    'accents': [
                        # yellow eye-ring
                        {'at': [0.42, 0.25, 0.62], 'r': [0.24, 0.24, 0.14], 'rot': 0, 'color': '#e6c040'},
                        # white throat (black streaks not modelled)
                        {'at': [0.55, -0.5, 0.5], 'r': [0.6, 0.45, 0.4], 'rot': 0, 'color': '#e8e4da'},
                        # orange-chestnut breast and flanks
                        {'body': True, 'at': [1.6, -0.1, 0], 'r': [1.8, 1.6, 2.0], 'rot': -0.2, 'color': '#c27a34', 'layer': 0}]}

TAXONOMY['rbrobin'] = {'order': 'Passeriformes', 'family': 'Turdidae', 'genus': 'Turdus', 'species': 'rufopalliatus',
                       'authority': 'Lafresnaye, 1840', 'original': 'Turdus rufo-palliatus Lafresnaye, 1840',
                       'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                       'gbif_url': 'https://www.gbif.org/species/2490741'}

SCIENCE_BIRD['rbrobin'] = []

MODEL_NOTES['rbrobin'] = (
    'The rufous-backed robin is a Turdus thrush, a songbird with the usual two-sided syrinx; its voice and syrinx have '
    'not been studied, so how it uses the two sides is not known. Its song is a leisurely warble of short phrases, some '
    'repeated two or three times, and its commonest call a plaintive, down-slurred whistle. In our recordings the song '
    'sits mostly at about 1.6-3.4 kHz with thin high notes to 8-10 kHz, the whistle falls from about 3 to 2.3 kHz with '
    'harmonics, and the thin flight call is near 7-8 kHz. Carol uses its general songbird model (two independent sides, '
    'a throat cavity that follows the note, a beak that opens for high notes), as for the blackbird and wood thrush, '
    'fitted to songs from Mexico City and the native range, whistles, alarm calls and one flight call.')

AREAS['rbrobin'] = ['MX']
ENDEMIC.add('rbrobin')
RANGE_TEXT['rbrobin'] = 'Endemic to Mexico (Pacific slope and interior, Sonora to Oaxaca); city populations in Mexico City, Pachuca and Oaxaca; rare visitor to the south-western USA'
