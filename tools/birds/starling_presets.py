# Common starling (added 2026-12-01). Executed inside tools/build_presets.py after its tables.
COLLECTIONS['Palearctic'].append('starling')

CALL_TYPES['starling'] = {
    'Song': ['1087374', '1079535', '820073'],
    'Mimicry': ['804847', '1194292', '990167'],
    'Chorus': ['836746'],
    'Flock': ['835255'],
    'Alarm': ['723689', '246008'],
}

# Breeding male from Gould's plate (Birds of Great Britain vol. III pl. 53): black glossed blue-violet on the head and
# throat and bottle-green on the back and breast, buff-tipped back and wing feathers, dark wings edged buff, yellow
# pointed bill, reddish-pink legs. Shape from the blackbird's look: a little smaller, much shorter tail, longer
# straight pointed bill, flatter head.
LOOKS['starling'] = {'body': [4.0, 2.6, 2.4], 'head': 1.45, 'neck': 0.7, 'tail': 2.3,
                     'beak': {'len': 1.4, 'depth': 0.4, 'curve': 0.02, 'hook': 0},
                     'colors': {'body': '#263830', 'belly': '#262c30', 'head': '#2c3042', 'wing': '#38393a', 'tail': '#2e2c2c',
                                'beak': '#e2b850', 'beak2': '#d2aa60', 'eye': '#2a2018', 'legs': '#b8806a'},
                     'accents': [
                         # violet sheen on the throat and neck
                         {'at': [0.3, -0.6, 0.3], 'r': [0.6, 0.45, 0.6], 'rot': 0, 'color': '#3e2c4a'},
                         # bottle-green gloss on the back
                         {'body': True, 'at': [0.5, 1.0, 0], 'r': [1.4, 0.6, 1.2], 'rot': 0, 'color': '#2a4a3a', 'layer': 0},
                         # buff feather tips on the back and wings
                         {'body': True, 'at': [-0.5, 0.6, 1.9], 'r': [1.0, 0.25, 0.15], 'rot': -0.2, 'color': '#8a7444', 'layer': 0}]}

TAXONOMY['starling'] = {'order': 'Passeriformes', 'family': 'Sturnidae', 'genus': 'Sturnus', 'species': 'vulgaris',
                        'authority': 'Linnaeus, 1758', 'original': 'Sturnus vulgaris Linnaeus, 1758',
                        'ioc_url': 'https://www.worldbirdnames.com/bird/common-starling',
                        'gbif_url': 'https://www.gbif.org/species/9809229'}

SCIENCE_BIRD['starling'] = [
    {'title': 'Eens (1997). Understanding the complex song of the European starling: an integrated ethological approach. Advances in the Study of Behavior 26, 355-434',
     'url': 'https://doi.org/10.1016/S0065-3454(08)60384-8'},
    {'title': 'Uchida, Meyers, Cooper & Goller (2010). Fibre architecture and song activation rates of syringeal muscles are not lateralized in the European starling. J. Exp. Biol. 213, 1069-1078',
     'url': 'https://doi.org/10.1242/jeb.038885'},
]

MODEL_NOTES['starling'] = (
    'The starling is a songbird with the usual two-sided syrinx, and one of the few whose syrinx has been studied '
    'directly: both sides have the same superfast muscles and can be driven equally fast, but they are used for '
    'different parts of the sound (Uchida et al. 2010). A song bout runs from pure whistles through repeated, often '
    'copied phrases to clicks and a high finale (Eens 1997); in our recordings it spans about 1.5-8.5 kHz. Carol uses '
    'its general songbird model (two independent sides, a throat cavity that follows the note, a beak that opens for '
    'high notes), fitted to songs, mimicry, a group chorus, flock chatter and alarms. The whistles fit well; the clicks, '
    'rattles, harsh alarm screams and dense flock noise are broadband and only partly tonal, so they are the hardest '
    'part. Copied sounds are fitted as the starling makes them, not as the original species does.')

AREAS['starling'] = ['EU', 'WAS', 'NAF']
INTRODUCED['starling'] = ['QLD', 'NSW', 'VIC', 'TAS', 'SA', 'NZ', 'US', 'CA', 'MX', 'SAM', 'AFR']
RANGE_TEXT['starling'] = ('Europe and western Asia, wintering south to North Africa and northern India; introduced to '
                          'North America, south-eastern Australia and Tasmania (kept out of Western Australia), '
                          'New Zealand, South Africa and Argentina')
