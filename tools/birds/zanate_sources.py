# Great-tailed grackle / zanate (added 2026-11-30, Mexico City batch). All xeno-canto, Mexico (8 of 9 from Mexico City and
# Estado de Mexico, one from Sinaloa), quality A, CC BY-NC-SA 4.0. Call types from the recordists' labels plus our
# spectrograms (not checked by ear).
CATEGORY.update({
    "zanate": {
        "398613": "male song, long bout: clacks, dry rattles and rising harmonic whistles (f0 ~1.2 -> 2 kHz); a female arrives after 1 min (Lomas de Bezares, Mexico City)",
        "679958": "male song: clacks, rattles and whistles (Parque Espejo de los Lirios, Cuautitlan Izcalli, Estado de Mexico; ssp. mexicanus)",
        "394304": "song: dry click rattles and clacks, faint whistles (Lomas de Bezares, Mexico City)",
        "618612": "song: stacked harmonic notes on ~3.5 kHz with clicks between (Parque Yecahuitzol, Tlahuac, Mexico City)",
        "573253": "male call and song: clacks, then a click series and tonal notes ~3.5 kHz (near Maviri, Ahome, Sinaloa)",
        "872205": "calls and song: clacks, then a long rising harmonic whistle, f0 ~0.8 -> 1.8 kHz with partials to ~11 kHz (Parque Ecologico de Xochimilco, Mexico City)",
        "872204": "'clack' calls: single broadband clacks ~2-8 kHz, repeated every few seconds (Parque Ecologico de Xochimilco, Mexico City)",
        "872203": "harsh 'creaking' calls: harmonic stacks with f0 ~0.9-1 kHz and partials to ~10 kHz (Parque Ecologico de Xochimilco, Mexico City; high noise floor)",
        "383781": "begging calls: a young bird following a female, harsh harmonic notes ~2-7 kHz (Lomas de Bezares, Mexico City)",
    },
})

# Zanate plate: Louis Agassiz Fuertes, colour plate in Bird-Lore vol. XXIV no. 4 (July-August 1922), facing p. 189.
PLATES.update({
    "zanate": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdlore24nati_n211.jpg",
        "work": "Bird-Lore, vol. XXIV (New York: National Association of Audubon Societies, 1922), no. 4 (July-August), "
                "frontispiece to F. M. Chapman, 'Notes on the Plumage of North American Birds, sixty-fourth paper'",
        "artist": "Louis Agassiz Fuertes",
        "volume": "XXIV",
        "plate": "unnumbered colour frontispiece facing p. 189",
        "name_on_plate": "1. Boat-tailed Grackle, male. 2. Boat-tailed Grackle, female. 3. Great-tailed Grackle, male. "
                         "4. Great-tailed Grackle, female",
        "gould_common_name": "Great-tailed Grackle",
        "other_species_on_plate": "figs. 1-2 boat-tailed grackle (Quiscalus major); figs. 3-4 are the great-tailed grackle "
                                  "(then Megaquiscalus major macrourus)",
        "artist_credit_on_plate": "signed 'Louis Agassiz Fuertes' (lower right)",
        "printer_on_plate": "none lettered",
        "artist_died": 1927,
        "copy": "American Museum of Natural History Library copy, digitised for the Biodiversity Heritage Library "
                "(Internet Archive birdlore24nati)",
        "source_page_url": "https://archive.org/details/birdlore24nati/page/n211/mode/1up",
        "source_file_url": "https://archive.org/download/birdlore24nati/page/n211.jpg",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1922 in the USA; artist died 1927; IA: NOT_IN_COPYRIGHT)",
        "processing": "IA page image (2164x3459) cropped to the plate and its caption (box 120,400,2060,3250), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
