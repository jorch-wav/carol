# Inca dove (added 2026-11-30). All xeno-canto, quality A, CC BY-NC-SA 4.0 (ND skipped): six Mexican song clips
# (Mexico City, Oaxaca, Veracruz, Colima), plus excited 'growl' song and soft 'pup' calls from Sonora, Arizona and
# Texas (no Mexican clip of those is quality A). Call types from the recordists' labels plus our spectrograms (not
# checked by ear). XC623366 (insect chorus over the coo's band) and XC940508 (noisy, house sparrows) were dropped.
CATEGORY.update({
    "incadove": {
        "307227": "song: 'no-hope' coos, two arched tonal notes ~0.75-0.9 kHz (Cantera Oriental, UNAM campus, Mexico City; 2300 m)",
        "1092842": "song: long series of 'no-hope' coos ~0.85-0.97 kHz (Actopan, Veracruz)",
        "1031176": "song: 'no-hope' coos ~0.73-0.78 kHz (Teotitlán del Valle, Oaxaca)",
        "1032123": "song: long series of coos ~0.78-0.85 kHz (Teotitlán del Valle, Oaxaca; low traffic rumble)",
        "623956": "song: coos ~0.85-0.88 kHz, faint 2nd harmonic (Bajos de Chila, Oaxaca)",
        "317560": "song: arched coos ~0.9-0.98 kHz (Colima)",
        "1196438": "excited 'growl' song: rough, pulsed coos ~0.7-1 kHz, two birds (Santa Ana NWR, Texas)",
        "940509": "excited song joined by steady soft 'pup' notes; regular song of another bird behind (Portal, Arizona)",
        "440842": "soft 'pup' call series (~0.35-0.6 kHz) leading to growl song, then strong songs; two birds (Álamos, Sonora)",
        "621372": "one song, then soft 'pup' calls, then the rattling wings of the departing bird (Portal, Arizona)",
    },
})

# Elliot's plate (Bowen lithograph) -- not a Gould plate, so given as a full image dict like the tui's.
PLATES.update({
    "incadove": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/newheretoforeun2elli_0041.jp2",
        "work": "Daniel Giraud Elliot, The New and Heretofore Unfigured Species of the Birds of North America (New York: published "
                "by the author, 1866-1869), 2 vols, imperial folio, hand-coloured lithographs",
        "artist": "Daniel Giraud Elliot",
        "year": "1866-1869 (vol. II dated 1869)",
        "volume": "II",
        "plate": "37 (XXXVII in the systematic index in vol. I; not printed on the plate, which carries the species no. 50)",
        "name_on_plate": "Scardafella inca.",
        "other_lettering": "none besides the name; Elliot's text heading calls it 'Little Dove'",
        "gould_common_name": "Little Dove",
        "artist_credit_on_plate": "Drawn from Nature by D. G. Elliot, F.Z.S.",
        "printer_on_plate": "Bowen & Co. lith. & col. Philada.",
        "artist_died": 1915,
        "note": "Elliot: 'the first figures of the S. Inca', drawn from specimens collected at Laredo, Texas; "
                "two birds, one perched and one on its nest, life-size, with sweet briar (Rosa rubiginosa)",
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive newheretoforeun2elli)",
        "source_page_url": "https://archive.org/details/newheretoforeun2elli/page/n40/mode/1up",
        "source_file_url": "https://archive.org/download/newheretoforeun2elli/newheretoforeun2elli_jp2.zip/"
                           "newheretoforeun2elli_jp2%2Fnewheretoforeun2elli_0041.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1866-1869; artist died 1915; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
