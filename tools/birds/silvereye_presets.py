# Silvereye (added 2026-12-01, Melbourne batch). Executed inside build_presets.py after its tables.
COLLECTIONS['Australasia'].append('silvereye')
CALL_TYPES['silvereye'] = {
    'Song': ['1166620', '935907', '997258', '935524', '504651', '502716'],
    'Contact call': ['935513', '503535'],
    'Buzzy call': ['1163887'],
    'Flock calls': ['603330'],
}
# from Gould's plate (pl. 81, Zosterops dorsalis): tiny warbler-shaped bird; olive-green crown, nape, wings and tail,
# grey back, broad white eye-ring, olive-yellow throat, pale grey-buff breast, chestnut-buff flanks, whitish belly,
# fine pointed dark bill with a paler base, brown eye, grey-brown legs. Shape after the fairywren (shorter tail).
LOOKS['silvereye'] = {'body': [3.0, 2.1, 2.0], 'head': 1.4, 'neck': 0.5, 'tail': 2.6,
                      'beak': {'len': 0.75, 'depth': 0.28, 'curve': 0.06, 'hook': 0},
                      'colors': {'body': '#8a8a84', 'belly': '#e4dbcf', 'head': '#8c8c3e', 'wing': '#6e7a38', 'tail': '#5c6236',
                                 'beak': '#3e3a36', 'beak2': '#8a7e74', 'eye': '#5a3a26', 'legs': '#7e746c'},
                      'accents': [
                          # white eye-ring
                          {'at': [0.38, 0.23, 0.56], 'r': [0.27, 0.27, 0.13], 'rot': 0, 'color': '#f4f3ee'},
                          # olive-yellow throat
                          {'at': [0.55, -0.48, 0.45], 'r': [0.55, 0.42, 0.38], 'rot': 0, 'color': '#c2b04a'},
                          # chestnut-buff flanks
                          {'body': True, 'at': [0.2, -0.6, 1.55], 'r': [1.3, 0.6, 0.5], 'rot': 0, 'color': '#c08c62', 'layer': 0},
                          # olive wing edge over the grey back
                          {'body': True, 'at': [-0.2, 0.45, 1.75], 'r': [1.3, 0.45, 0.3], 'rot': -0.15, 'color': '#7c8a40', 'layer': 0}]}
TAXONOMY['silvereye'] = {'order': 'Passeriformes', 'family': 'Zosteropidae', 'genus': 'Zosterops', 'species': 'lateralis',
                         'authority': '(Latham, 1801)', 'original': 'Sylvia lateralis Latham, 1801',
                         'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                         'gbif_url': 'https://www.gbif.org/species/2489396'}
SCIENCE_BIRD['silvereye'] = [
    {'title': 'Robertson (1996). Vocal mate recognition in a monogamous, flock-forming bird, the silvereye, Zosterops lateralis. Anim. Behav. 51, 303-311', 'url': 'https://doi.org/10.1006/anbe.1996.0030'},
    {'title': 'Potvin, Parris & Mulder (2011). Geographically pervasive effects of urban noise on frequency and syllable rate of songs and calls in silvereyes (Zosterops lateralis). Proc. R. Soc. B 278, 2464-2469', 'url': 'https://doi.org/10.1098/rspb.2010.2296'},
    {'title': 'Potvin & Parris (2012). Song convergence in multiple urban populations of silvereyes (Zosterops lateralis). Ecol. Evol. 2, 1977-1984', 'url': 'https://doi.org/10.1002/ece3.320'},
    {'title': 'Potvin, Mulder & Parris (2014). Silvereyes decrease acoustic frequency but increase efficacy of alarm calls in urban noise. Anim. Behav. 98, 27-33', 'url': 'https://doi.org/10.1016/j.anbehav.2014.09.026'},
    {'title': 'Potvin & Clegg (2015). The relative roles of cultural drift and acoustic adaptation in shaping syllable repertoires of island bird populations change with time since colonization. Evolution 69, 368-380', 'url': 'https://doi.org/10.1111/evo.12573'},
]
MODEL_NOTES['silvereye'] = ('The silvereye is a songbird, so Carol uses its songbird model (body 0): a two-sided syrinx that can make fast '
    'slurs. Its voice is well studied as behaviour but not as mechanics: Potvin and colleagues showed that city silvereyes '
    'across south-eastern Australia, Melbourne included, sing both their learned songs and their innate contact calls '
    'higher and slower than country birds, and lower their alarm calls in noise; but nobody has looked inside a silvereye\'s '
    'syrinx, so the songbird picture (each side a separate voice, worked by its own muscles) is borrowed from studied '
    'species such as canaries and zebra finches. Carol is fitted to Victorian and Tasmanian recordings: the quick, sweet '
    'warbled song (mostly 3-5.5 kHz), the thin, down-slurred "creee" contact call (about 4.3 to 3.5 kHz), the buzzy, '
    'pulsed rasps of agitated birds and a calling flock. A flock is many birds at once, which one model voice can only '
    'approximate.')
AREAS['silvereye'] = ['QLD', 'NSW', 'VIC', 'TAS', 'SA', 'WA', 'NZ']
RANGE_TEXT['silvereye'] = ('Eastern, southern and south-western Australia, Tasmania (many Tasmanian birds winter in Victoria); '
                           'New Zealand (self-introduced, 1850s), Lord Howe and Norfolk Islands, New Caledonia, Vanuatu, Fiji')
