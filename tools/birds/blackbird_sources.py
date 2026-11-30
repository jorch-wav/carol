# Common (Eurasian) blackbird (added 2026-11-30). All xeno-canto, Europe (UK, Ireland, Sweden, France incl. Corsica,
# Spain, Germany), quality A, CC BY-NC-SA 4.0. Call types from the recordists' labels plus our spectrograms
# (not checked by ear).
CATEGORY.update({
    "blackbird": {
        "982612": "song: whistled motifs ~1.5-3 kHz, each followed by a high twitter to ~8 kHz (male, dawn; Bempton, Yorkshire)",
        "811628": "song: long dawn bout, motifs + twitters (Beddgelert, Wales)",
        "1099328": "song: low fluted motifs ~1.5-2.5 kHz, soft twitters (northern Sweden, evening)",
        "1165101": "song: motifs then dense twitter up to ~8 kHz (male; Corte, Corsica, evening)",
        "1150997": "song: short strophes with rising and falling whistles ~1.5-4 kHz and harmonics (Brittany)",
        "1074719": "'chink-chink' calls in regular bursts at dusk (male; Tacumshin, Co. Wexford, January)",
        "1156194": "alarm chatter: rapid broadband 'chook/chink' clicks with tonal notes ~3 kHz (male, late evening; Brittany)",
        "1050351": "song with thin, high 'seee' alarm calls ~7-8 kHz aimed at a second male (Berlin; robin in background)",
        "1085620": "'chink' calls: sharp harmonic notes ~4.5 kHz in fast series, three males disputing territory at dusk (Madrid region)",
        "1193767": "dusk calls at a mixed thrush roost: 'chink' and soft 'tuk' notes from a single bird (Sierra de Bejar)",
    },
})

PLATES.update({
    "blackbird": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsgreatbrita2goul_0152.jp2",
        "work": "John Gould, The Birds of Great Britain (London, 1862-1873), 5 vols, folio",
        "artist": "John Gould and Henry Constantine Richter",
        "volume": "II",
        "plate": "37 (BHL/List of Plates sequence; not printed on the plate)",
        "name_on_plate": "Merula vulgaris, Ray",
        "gould_common_name": "Blackbird",
        "common_name_note": "Gould's English name from the text page and List of Plates; only the Latin name is lettered on the plate",
        "artist_credit_on_plate": "J. Gould & H. C. Richter, del. et lith.",
        "printer_on_plate": "Walter, Imp.",
        "artist_died": 1902,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive birdsgreatbrita2goul)",
        "source_page_url": "https://archive.org/details/birdsgreatbrita2goul/page/n151/mode/1up",
        "source_file_url": "https://archive.org/download/birdsgreatbrita2goul/birdsgreatbrita2goul_jp2.zip/"
                           "birdsgreatbrita2goul_jp2%2Fbirdsgreatbrita2goul_0152.jp2",
        "bhl_url": "https://www.biodiversitylibrary.org/part/323851",
        "bhl_doi": "10.5962/p.323851",
        "licence": "Public domain (published 1862-1873; Gould died 1881, Richter 1902; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
