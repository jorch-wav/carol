# Screaming piha (added 2026-11-30). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Neotropics'].append('piha')

CALL_TYPES['piha'] = {
    'Song': ['130373', '123334', '200334', '1032441'],
    'Lek': ['259071', '574018'],
    'Call': ['526104', '129952', '259073'],
}

# A plain grey, thrush-sized cotinga. Swainson's hand-coloured engraving (1838/c.1845) is dark and yellowed with
# age, so the greys are the plate's slate tones lightened towards the published description: medium grey above,
# paler grey below (palest on the throat), browner wings and tail, black upper and dusky lower mandible.
LOOKS['piha'] = {'body': [3.9, 2.4, 2.2], 'head': 1.5, 'neck': 0.7, 'tail': 3.4,
                 'beak': {'len': 1.05, 'depth': 0.5, 'curve': 0.12, 'hook': 0.1},
                 'colors': {'body': '#7d8286', 'belly': '#a9adad', 'head': '#7a7f84', 'wing': '#6c6a63', 'tail': '#66655f',
                            'beak': '#1e1e1e', 'beak2': '#4c4442', 'eye': '#6a5a4a', 'legs': '#3f453c'},
                 'accents': [{'at': [0.5, -1.0, 0.45], 'r': [0.6, 0.45, 0.4], 'rot': 0, 'color': '#b9bcbb'}]}

TAXONOMY['piha'] = {'order': 'Passeriformes', 'family': 'Cotingidae', 'genus': 'Lipaugus', 'species': 'vociferans',
                    'authority': '(Wied-Neuwied, 1820)', 'original': 'Muscicapa vociferans Wied-Neuwied, 1820',
                    'ioc_url': 'https://www.worldbirdnames.org/new/bow/cotingas/',
                    'gbif_url': 'https://www.gbif.org/species/2486506'}

SCIENCE_BIRD['piha'] = [
    {'title': 'Nemeth (2004). Measuring the sound pressure level of the song of the screaming piha Lipaugus vociferans: one of the loudest birds in the world? Bioacoustics 14, 225-228',
     'url': 'https://doi.org/10.1080/09524622.2004.9753527'},
    {'title': 'Podos & Cohn-Haft (2019). Extremely loud mating songs at close range in white bellbirds. Current Biology 29, R1068-R1069',
     'url': 'https://doi.org/10.1016/j.cub.2019.09.028'},
    {'title': 'Amador, Goller & Mindlin (2008). Frequency modulation during song in a suboscine does not require vocal muscles. J. Neurophysiol. 99, 2383-2389',
     'url': 'https://doi.org/10.1152/jn.01002.2007'},
]

MODEL_NOTES['piha'] = (
    'The screaming piha is a passerine but not a songbird: it is a suboscine (a cotinga), and its syrinx differs from '
    'the oscine songbirds\'. Suboscines have few or no intrinsic syrinx muscles and do not learn their songs; in one '
    'suboscine studied, the great kiskadee, the pitch sweeps of the song come from changes in air pressure, not from '
    'syrinx muscles (Amador et al. 2008). Nobody has studied the piha\'s syrinx. Carol still uses its songbird model '
    'here, because the piha is a passerine with a sound source in each bronchus and its song is tonal: one or two soft, '
    'low "groo" notes, then the explosive "pee-pee-yo", whistles that sweep from about 1.5 kHz up to 5.5 kHz and back '
    'within a fraction of a second. The songbird model\'s independent two-sided control is more than a piha has, so '
    'treat its side switch and second voice as fitting aids, not anatomy. The song is one of the loudest of any bird, '
    'above 110 dB at 1 m (Nemeth 2004), beaten only by the white bellbird, another cotinga (Podos & Cohn-Haft 2019).')

AREAS['piha'] = ['SAM']
ENDEMIC.add('piha')
RANGE_TEXT['piha'] = 'Amazon rainforest and the Guianas; also the Atlantic Forest of north-east Brazil'
