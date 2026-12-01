# House sparrow (added 2026-12-01). All xeno-canto, Europe and the Caucasus (UK 3, France 2, Spain 3, Finland, Poland,
# Georgia), quality A, CC BY-NC-SA (4.0; XC122553 3.0). Call types from the recordists' labels plus our spectrograms
# (not checked by ear).
CATEGORY.update({
    "sparrow": {
        "1151381": "song: one male repeating single 'cheep' notes from a wire, ~4-5.5 kHz with harmonics (town hall, Brittany)",
        "1157657": "song: adult male's long runs of fast, rhythmic 'cheeps' ~4-5.5 kHz near his nest hole (León, Spain)",
        "1167340": "song: steady series of short down-swept chirps ~3-5 kHz, with a few louder notes near the end (Finland)",
        "1062518": "'chirrup' calls: separate harmonic chirps, each a fast down-and-up sweep around 3.5-4.2 kHz (Batumi, Georgia)",
        "1082700": "calls: varied chirps and short notes ~3-5 kHz (Rainham Marshes, London, February)",
        "1047611": "calls: loud single chirps from a village roof, energy ~4-6.5 kHz (Guadalajara, Spain)",
        "1086064": "flock chatter: dense overlapping chirps and squabbling near the nests ~3-5 kHz (Brittany)",
        "1151083": "group calls: several males and females on a roof with occupied nests, excited males (Salamanca, Spain)",
        "1082701": "male display: chirps mixed with long 'chur-r-r' rattles (Rainham Marshes, London)",
        "744180": "alarm: 'chur-r-r' rattles, rapid broadband pulses ~3-5.5 kHz (city garden, Głogów, Poland)",
        "122553": "alarm / anxiety calls: hard chirps and curved, nasal 'quer'-like notes ~3-4.5 kHz (male; Isles of Scilly)",
    },
})

PLATES.update({
    "sparrow": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsgreatbrita3goul_0134.jp2",
        "work": "John Gould, The Birds of Great Britain (London, 1862-1873), 5 vols, folio",
        "artist": "John Gould and Henry Constantine Richter",
        "volume": "III",
        "plate": "32 (BHL/List of Plates sequence; not printed on the plate)",
        "name_on_plate": "Passer domesticus, Ray",
        "gould_common_name": "Common or House Sparrow",
        "common_name_note": "Gould's English name from the text page and List of Plates; only the Latin name is lettered on the plate",
        "artist_credit_on_plate": "J. Gould and H. C. Richter, del. et lith.",
        "printer_on_plate": "Walter & Cohn, Imp.",
        "artist_died": 1902,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive birdsgreatbrita3goul)",
        "source_page_url": "https://archive.org/details/birdsgreatbrita3goul/page/n133/mode/1up",
        "source_file_url": "https://archive.org/download/birdsgreatbrita3goul/birdsgreatbrita3goul_jp2.zip/"
                           "birdsgreatbrita3goul_jp2%2Fbirdsgreatbrita3goul_0134.jp2",
        "bhl_url": "https://www.biodiversitylibrary.org/page/53040679",
        "licence": "Public domain (published 1862-1873; Gould died 1881, Richter 1902; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
