# Common cuckoo (added 2026-11-30). All xeno-canto, Europe (Hungary, France, Sweden, Germany, UK, Finland),
# quality A except the female clips XC801807 and XC916984 (B; few clean female recordings exist), CC BY-NC-SA 4.0.
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "cuckoo": {
        "1102212": "male song 'cuck-oo' (~600 + ~495 Hz), regular series (Ajka, Hungary; other birds above 1.5 kHz)",
        "830613": "male song 'cuck-oo' (~645 + ~525 Hz), clean series (Chatellerault, France)",
        "831573": "male song with a third note ('cuck-cuck-oo', XC: three notes song) (Roanne, France; other birds above 1.5 kHz)",
        "802661": "male song 'cuck-oo' (~550 Hz second note) with strong harmonics (Umea, Sweden; mistle thrush in background)",
        "916983": "female bubbling call: fast trill, fundamental ~2.1-2.2 kHz with harmonics (Norrkoping, Sweden, late evening)",
        "916984": "female bubbling call after male song notes (XC: duet; quality B; Norrkoping, Sweden)",
        "421042": "female bubbling call (~1.3-2 kHz) with male song (Dahme-Spreewald, Germany, dawn)",
        "801807": "female bubbling song, 'typical female song', two bouts (~1.5-2.3 kHz; quality B; Shropshire)",
        "1151786": "male excitement calls: stuttering 'cuck-cuck-cuck' with harmonics, reacting to a female (Leivonmaki, Finland)",
        "1151785": "male alarm clicks, calls and song (Leivonmaki, Finland, midnight)",
    },
})

PLATES.update({
    "cuckoo": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsgreatbrita3goul_0266.jp2",
        "work": "John Gould, The Birds of Great Britain (London, 1862-1873), 5 vols, folio",
        "artist": "John Gould and Henry Constantine Richter",
        "volume": "III",
        "plate": "67 (BHL sequence; not printed on the plate; Gould's second cuckoo plate, the young bird ejecting its nest-mates, is pl. 68)",
        "name_on_plate": "Cuculus canorus, Linn.",
        "gould_common_name": "Cuckoo",
        "common_name_note": "Gould's English name from the text page; only the Latin name is lettered on the plate",
        "artist_credit_on_plate": "J. Gould and H. C. Richter, del. et lith.",
        "printer_on_plate": "Walter & Cohn, Imp.",
        "artist_died": 1902,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive birdsgreatbrita3goul)",
        "source_page_url": "https://archive.org/details/birdsgreatbrita3goul/page/n265/mode/1up",
        "source_file_url": "https://archive.org/download/birdsgreatbrita3goul/birdsgreatbrita3goul_jp2.zip/"
                           "birdsgreatbrita3goul_jp2%2Fbirdsgreatbrita3goul_0266.jp2",
        "bhl_url": "https://www.biodiversitylibrary.org/part/323954",
        "bhl_doi": "10.5962/p.323954",
        "licence": "Public domain (published 1862-1873; Gould died 1881, Richter 1902; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
