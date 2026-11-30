# Common nightingale (added 2026-11-30). All xeno-canto, Europe (Spain, France incl. Corsica, Poland, Austria,
# Hungary, United Kingdom), quality A, CC BY-NC-SA 4.0. Call types from the recordists' labels plus our spectrograms
# (not checked by ear).
CATEGORY.update({
    "nightingale": {
        "1192280": "song: long bout of varied strophes, whistles and trills ~1.5-9 kHz (male; Cordoba, Andalusia)",
        "1154133": "song: strophes with rapid trills and buzzy notes (Neusiedler See, Austria; recordist HPF/NR)",
        "1146834": "song: repeated low 'chook' notes ~2-3 kHz, then trills and whistles (shrubby forest edge, Poland)",
        "1141464": "song: dense strophes with trills and broadband rattles (near Seville)",
        "1142090": "song opening with the crescendo series of pure whistles ~1.2-1.5 kHz ('piu piu'), then mixed strophes (Provence)",
        "760864": "night song in darkness, 80 min before sunrise: long rapid trill series (male; Knepp, West Sussex)",
        "939042": "two newly arrived males counter-singing over territory, with croaking notes (Knepp, West Sussex)",
        "770394": "calls: rising whistled 'hweet' ~4 kHz followed by short trilled bursts (Hungary, July)",
        "800482": "'heed' calls: short tonal notes ~3.2 kHz, regularly repeated (XC: oriental 'heed' call; Corsica)",
        "828786": "alarm calls: raspy 'krrr' bursts ~0.6-3 kHz and 'tek' clicks (migrant at Cap Gris-Nez, September)",
        "793029": "calls: whistles and crackling 'krrr' bursts ~0.5-4 kHz, two call types (Camargue, Arles)",
    },
})

PLATES.update({
    "nightingale": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsgreatbrita2goul_0228.jp2",
        "work": "John Gould, The Birds of Great Britain (London, 1862-1873), 5 vols, folio",
        "artist": "John Gould and Henry Constantine Richter",
        "volume": "II",
        "plate": "56 (BHL/List of Plates sequence; not printed on the plate)",
        "name_on_plate": "Luscinia philomela.",
        "gould_common_name": "Nightingale",
        "common_name_note": "Gould's English name from the text page and List of Plates; only the Latin name is lettered on the plate",
        "artist_credit_on_plate": "J. Gould & H. C. Richter, del. et lith.",
        "printer_on_plate": "Walter, Imp.",
        "artist_died": 1902,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive birdsgreatbrita2goul)",
        "source_page_url": "https://archive.org/details/birdsgreatbrita2goul/page/n227/mode/1up",
        "source_file_url": "https://archive.org/download/birdsgreatbrita2goul/birdsgreatbrita2goul_jp2.zip/"
                           "birdsgreatbrita2goul_jp2%2Fbirdsgreatbrita2goul_0228.jp2",
        "bhl_url": "https://www.biodiversitylibrary.org/part/323870",
        "bhl_doi": "10.5962/p.323870",
        "licence": "Public domain (published 1862-1873; Gould died 1881, Richter 1902; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
