# Australian zebra finch (added 2026-11-30). Executed inside build_presets.py after its tables.
COLLECTIONS['Australasia'].append('zebrafinch')
CALL_TYPES['zebrafinch'] = {
    'Distance call': ['INAT1230539', 'INAT868079', 'INAT750632'],
    'Flock calls': ['INAT2188911', 'INAT1506227', 'INAT587243', 'INAT1936799'],
    'Calls': ['INAT855951'],
}
# male, from Gould's plate: grey-brown above, chestnut cheek, black tear stripe, barred grey throat, black breast band,
# chestnut white-spotted flanks, red-orange conical bill, orange legs, black and white barred tail coverts
LOOKS['zebrafinch'] = {'body': [3.1, 2.3, 2.1], 'head': 1.55, 'neck': 0.45, 'tail': 2.3,
                       'beak': {'len': 0.85, 'depth': 0.72, 'curve': 0.12, 'hook': 0},
                       'colors': {'body': '#837266', 'belly': '#efe0cf', 'head': '#8a8480', 'wing': '#7b675a', 'tail': '#3a3634',
                                  'beak': '#d9653a', 'beak2': '#c95a32', 'eye': '#a8302a', 'legs': '#d98a5a'},
                       'accents': [{'at': [0.0, -0.2, 0.75], 'r': [0.55, 0.48, 0.3], 'rot': 0, 'color': '#c0743c'},
                                   {'at': [0.5, -0.38, 0.62], 'r': [0.07, 0.38, 0.12], 'rot': 0.1, 'color': '#1c1a1a'},
                                   {'at': [0.62, -0.34, 0.55], 'r': [0.07, 0.34, 0.12], 'rot': 0.1, 'color': '#f2eee8'},
                                   {'body': True, 'at': [2.1, 0.9, 0], 'r': [1.5, 1.5, 1.85], 'rot': -0.2, 'color': '#9a9490', 'layer': 0},
                                   {'body': True, 'at': [2.35, 0.1, 0], 'r': [0.5, 0.75, 1.7], 'rot': -0.2, 'color': '#2a2626', 'layer': 0},
                                   {'body': True, 'at': [0.0, -0.7, 1.75], 'r': [1.4, 0.65, 0.5], 'rot': 0, 'color': '#a8603a', 'layer': 0}]}
TAXONOMY['zebrafinch'] = {'order': 'Passeriformes', 'family': 'Estrildidae', 'genus': 'Taeniopygia', 'species': 'castanotis',
                          'authority': '(Gould, 1837)', 'original': 'Amadina castanotis Gould, 1837',
                          'ioc_url': 'https://www.worldbirdnames.org/new/ioc-lists/master-list-2/',
                          'gbif_url': 'https://www.gbif.org/species/4845808'}
SCIENCE_BIRD['zebrafinch'] = [
    {'title': 'Elie & Theunissen (2016). The vocal repertoire of the domesticated zebra finch: a data-driven approach to decipher the information-bearing acoustic features of communication signals. Animal Cognition 19, 285-315', 'url': 'https://doi.org/10.1007/s10071-015-0933-6'},
    {'title': 'Simpson & Vicario (1990). Brain pathways for learned and unlearned vocalizations differ in zebra finches. J. Neurosci. 10, 1541-1556', 'url': 'https://doi.org/10.1523/JNEUROSCI.10-05-01541.1990'},
    {'title': 'Düring, Ziegler, Thompson, Ziegler, Faber, Müller, Scharff & Elemans (2013). The songbird syrinx morphome: a three-dimensional, high-resolution, interactive morphological map of the zebra finch vocal organ. BMC Biology 11, 1', 'url': 'https://doi.org/10.1186/1741-7007-11-1'},
    {'title': 'Elemans, Mead, Rome & Goller (2008). Superfast vocal muscles control song production in songbirds. PLoS ONE 3, e2581', 'url': 'https://doi.org/10.1371/journal.pone.0002581'},
    {'title': 'Elemans et al. (2015). Universal mechanisms of sound production and control in birds and mammals. Nature Communications 6, 8978', 'url': 'https://doi.org/10.1038/ncomms9978'},
]
MODEL_NOTES['zebrafinch'] = ('The zebra finch is the songbird whose voice is best understood, and the bird Carol\'s model comes from: '
    'Mindlin\'s group reconstructed the air-sac pressure and syrinx tension behind zebra finch song (Perl et al. 2011), '
    'its syrinx has been mapped in 3D (Düring et al. 2013) and its calls catalogued (Elie & Theunissen 2016). Carol uses its '
    'songbird model (two-sided syrinx, throat and beak filter). Its calls are buzzy harmonic stacks: in these recordings a '
    'fundamental of about 575 Hz with partials up to 6-7 kHz, loudest near 2.5-4.5 kHz, so the model must keep a low '
    'source rich in overtones rather than a pure whistle. xeno-canto restricts zebra finch downloads (trapping), so the fit '
    'uses wild iNaturalist recordings from Australia; they hold contact and flock calls, and no clip is confirmed to contain '
    'the male\'s learned song, so the song itself is not modelled here.')
AREAS['zebrafinch'] = ['QLD', 'NSW', 'VIC', 'SA', 'WA', 'NT']
