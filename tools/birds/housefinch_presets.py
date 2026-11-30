# House finch (added 2026-11-30, Mexico City batch). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Nearctic'].append('housefinch')

CALL_TYPES['housefinch'] = {
    'Song': ['1029636', '466481', '428722', '319439', '417550'],
    'Cheep': ['306937'],
    'Call': ['314416'],
    'Begging': ['383780', '481875'],
}

# Adult male from Cassin's plate 13 (1856): red forehead, eyebrow, throat, breast and rump; grey-brown back and wings,
# whitish streaky belly, brown ear patch, stubby horn-coloured conical bill. Canary-sized finch, square-tipped tail.
LOOKS['housefinch'] = {'body': [3.3, 2.3, 2.1], 'head': 1.5, 'neck': 0.5, 'tail': 3.0,
                       'beak': {'len': 0.68, 'depth': 0.6, 'curve': 0.18, 'hook': 0},
                       'colors': {'body': '#6e5a44', 'belly': '#ddd0b4', 'head': '#c0453a', 'wing': '#5e4c38', 'tail': '#5a4a38',
                                  'beak': '#9a8a70', 'beak2': '#8a7a62', 'eye': '#20140e', 'legs': '#a08470'},
                       'accents': [
                           # brown ear patch below the red eyebrow
                           {'at': [0.3, -0.1, 0.62], 'r': [0.5, 0.32, 0.18], 'rot': 0, 'color': '#7a5e48'},
                           # red throat and breast
                           {'body': True, 'at': [2.0, 0.3, 0], 'r': [1.5, 1.5, 1.8], 'rot': -0.2, 'color': '#c24a3c', 'layer': 0},
                           # red rump
                           {'body': True, 'at': [-2.4, 0.9, 0], 'r': [0.8, 0.6, 1.2], 'rot': 0.3, 'color': '#b8402e', 'layer': 0}]}

TAXONOMY['housefinch'] = {'order': 'Passeriformes', 'family': 'Fringillidae', 'genus': 'Haemorhous', 'species': 'mexicanus',
                          'authority': '(Statius Müller, 1776)', 'original': 'Fringilla mexicana Statius Müller, 1776',
                          'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                          'gbif_url': 'https://www.gbif.org/species/8323485'}

SCIENCE_BIRD['housefinch'] = [
    {'title': 'Bermúdez-Cuamatzin, Ríos-Chelén, Gil & Garcia (2011). Experimental evidence for real-time song frequency shift in response to urban noise in a passerine bird. Biol. Lett. 7, 36-38',
     'url': 'https://doi.org/10.1098/rsbl.2010.0437'},
    {'title': 'Badyaev, Young, Oh & Addison (2008). Evolution on a local scale: developmental, functional, and genetic bases of divergence in bill form and associated changes in song structure between adjacent habitats. Evolution 62, 1951-1964',
     'url': 'https://doi.org/10.1111/j.1558-5646.2008.00428.x'},
    {'title': 'Mennill, Badyaev, Jonart & Hill (2006). Male house finches with elaborate songs have higher reproductive performance. Ethology 112, 174-180',
     'url': 'https://doi.org/10.1111/j.1439-0310.2006.01145.x'},
]

MODEL_NOTES['housefinch'] = (
    'The house finch is a songbird with the usual two-sided syrinx, but its syrinx has not been measured directly, so '
    'how it shares notes between the two sides is not known. What is known is that the beak takes part: in a population '
    'that evolved bigger, seed-cracking bills, songs had slower trills and narrower frequency ranges (Badyaev et al. '
    '2008), and males raise their lowest notes when city noise rises (Bermudez-Cuamatzin et al. 2011). Carol uses its '
    'general songbird model (two independent sides, a throat cavity that follows the note, a beak that opens for high '
    'notes), fitted to Mexico City-area songs (fast slurred notes at about 2.5-5 kHz), "cheep" calls (arched harmonic '
    'notes near 2.5-3.5 kHz) and begging calls. The buzzy end notes are rough and only partly tonal.')

AREAS['housefinch'] = ['US', 'CA', 'MX']
INTRODUCED['housefinch'] = ['HI']
RANGE_TEXT['housefinch'] = 'South-western USA to southern Mexico (Oaxaca); introduced to eastern North America and Hawaii'
