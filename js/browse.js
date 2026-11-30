// Ways to browse the bird menu. PLACE is a field guide (region, then families in order), FAMILY is an encyclopedia
// (the tree of life: orders, then families), VOICE groups birds by how they make their sound (Carol's own view: the
// physics), SOUND by what they sound like (for players). Every group says why its birds belong together.

export const LENSES = [
  ['place', 'PLACE', 'Where it lives, like a field guide'],
  ['family', 'FAMILY', 'The tree of life, like an encyclopedia'],
  ['voice', 'VOICE', 'How it makes its sound'],
  ['sound', 'SOUND', 'What it sounds like'],
];

// orders, in the IOC sequence: English name and what their voices have in common
export const ORDERS = {
  Apodiformes: ['Swifts and hummingbirds', 'Hummingbirds are vocal learners like songbirds and parrots, with a syrinx of their own: sharp chips, buzzes and squeaky songs.'],
  Caprimulgiformes: ['Nightjars and frogmouths', 'Night birds with low, steady, pulsing calls.'],
  Cuculiformes: ['Cuckoos', 'Simple calls that carry a long way. Many cuckoos are raised by other birds, so their calls are inborn.'],
  Columbiformes: ['Pigeons and doves', 'They coo with the beak shut: the sound inflates the neck, which rings at one low note.'],
  Charadriiformes: ['Shorebirds and gulls', 'Wails and laughing calls that carry over open ground and water.'],
  Gaviiformes: ['Loons', 'Wails, tremolos and yodels that carry for kilometres across northern lakes.'],
  Pelecaniformes: ['Ibises, herons and pelicans', 'Mostly loud, harsh honks and brays.'],
  Accipitriformes: ['Hawks and eagles', 'Screams, yelps and ringing duets, often thinner than you would expect from such big birds.'],
  Strigiformes: ['Owls', 'Low hoots that carry at night; pairs often answer each other.'],
  Trogoniformes: ['Trogons and quetzals', 'Soft whistles and cackles from the forest canopy.'],
  Coraciiformes: ['Kingfishers and kin', 'Loud, simple calls; the kookaburra\'s laugh is a family chorus.'],
  Falconiformes: ['Falcons and caracaras', 'Sharp, rapid calls; the caracara throws its head right back to rattle.'],
  Psittaciformes: ['Parrots', 'Parrots keep learning calls all their lives and shape them with a thick, mobile tongue, a little like we do.'],
  Passeriformes: ['Perching birds', 'Over half of all birds. Songbirds learn their songs and steer each side of the syrinx with its own muscles; suboscines (cotingas, tyrant flycatchers) are born knowing theirs.'],
};

// one line per family: what its voices are like
export const FAMILY_VOICE = {
  Podargidae: 'Low "oom-oom-oom" at night, for minutes on end.',
  Cuculidae: 'Two-note calls you can hear a kilometre away.',
  Columbidae: 'Closed-beak coos.',
  Burhinidae: 'Eerie wailing choruses at night.',
  Laridae: 'Laughing long calls, the head thrown back.',
  Gaviidae: 'Wails, tremolos and yodels.',
  Threskiornithidae: 'Loud honks and brays, often in flight.',
  Accipitridae: 'Screams, yelps and duets.',
  Strigidae: 'Hoots, often as duets.',
  Trogonidae: 'Whistled series and soft cackles.',
  Alcedinidae: 'Loud rattles and laughs.',
  Falconidae: 'Rapid kekking and rattling calls.',
  Cacatuidae: 'Harsh screeches; some voices turn noisy and chaotic.',
  Psittacidae: 'Loud squawks and chatter.',
  Psittaculidae: 'Whistles, chatter and warbles.',
  Cotingidae: 'Suboscines; some are among the loudest birds alive.',
  Tyrannidae: 'Suboscines with sharp, inborn calls.',
  Menuridae: 'The greatest mimics, copying birds and anything else they hear.',
  Maluridae: 'High, fast, reeling trills.',
  Meliphagidae: 'Everything from bell notes to harsh coughs.',
  Psophodidae: 'Whistle and whip-crack duets.',
  Pachycephalidae: 'Rich whistles, often ending in a whip-crack.',
  Artamidae: 'Flute-like songs and group carolling.',
  Rhipiduridae: 'Sweet, chattering songs, even at night.',
  Corvidae: 'Croaks and caws from clever vocal learners.',
  Petroicidae: 'Simple whistled songs.',
  Cettiidae: 'Loud songs from deep cover.',
  Trochilidae: 'Sharp chips, buzzes and squeaky songs.',
  Troglodytidae: 'Small birds with loud, rich, fast songs.',
  Passerellidae: 'Chips, trills and pair duets.',
  Monarchidae: 'Clear calls; magpie-larks duet in tight pairs.',
  Zosteropidae: 'Thin, sweet contact calls and warbled song.',
  Sturnidae: 'Chatter, whistles, clicks and mimicry.',
  Passeridae: 'Chirps and cheeps, often in noisy groups.',
  Mimidae: 'They copy other birds and other sounds.',
  Turdidae: 'Flute-like songs; some sing two notes at once.',
  Muscicapidae: 'Includes the nightingale, with hundreds of song types.',
  Estrildidae: 'Soft, learned songs and nasal calls.',
  Fringillidae: 'Long, trilled songs.',
  Icteridae: 'Whistles, creaks and rattles.',
  Cardinalidae: 'Clear, slurred whistles.',
};

// how the sound is made (bird.voice, set by tools/build_presets.py from the body and family)
export const VOICES = [
  ['twovoice', 'Two-voiced singers', 'songbirds',
    'A songbird\'s syrinx has two sides, each with its own muscles, so it can sing two unrelated notes at once or hand a note from one side to the other.',
    'Try: on the Wood Thrush, turn up SECOND VOICE.'],
  ['tongue', 'Tongue shapers', 'parrots',
    'Parrots make a buzzy sound in the syrinx and shape it with a thick tongue, the way we shape vowels.',
    'Try: on the Galah, move TONGUE HEIGHT while you play.'],
  ['closed', 'Closed-beak cooers', 'doves',
    'Doves coo with the beak shut. The air inflates the neck, and the neck rings at one low note.',
    'Try: on a dove, turn NECK INFLATION.'],
  ['open', 'Open-mouth callers', 'owls, cuckoos, gulls, hawks, kingfishers...',
    'Most birds that are not songbirds or parrots: one sound source, shaped by the throat and an open beak.',
    'Try: on the Tawny Owl, turn THROAT SAC.'],
  ['simple', 'Simple-syrinx singers', 'suboscines',
    'Suboscines have few syrinx muscles and are born knowing their songs. Their pitch sweeps lean on air pressure more than muscle.',
    'Try: on the Screaming Piha, ride AIR PRESSURE.'],
];

// what it sounds like (bird.sound)
export const SOUNDS = [
  ['whistle', 'Whistles and flutes', 'Pure, flute-like tones and slides.'],
  ['warble', 'Warbles and trills', 'Fast, rich, many-note songs.'],
  ['bell', 'Bells and rings', 'Ringing notes that sound struck, like a bell.'],
  ['coo', 'Coos and hoots', 'Low, soft, round notes.'],
  ['wail', 'Wails and cries', 'Long, carrying cries.'],
  ['scream', 'Screams and squawks', 'Harsh, noisy, loud.'],
  ['chatter', 'Laughs, chatter and chirps', 'Quick repeated notes, rattles and laughs.'],
  ['mimic', 'Mimics', 'Birds that copy other birds and other sounds.'],
];
