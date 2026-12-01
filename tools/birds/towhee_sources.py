# Canyon towhee (added 2026-12-01, Mexico City batch). Xeno-canto, quality A, CC BY-NC-SA 4.0: eight clips from Mexico City
# and the State of Mexico, two pair-reunion duets from Arizona (no Mexican duet recording exists on xeno-canto).
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "towhee": {
        "737287": "song: fast series of 6-7 chip notes, each a down-sweep ~6 to 2.5 kHz with overtones to ~9 kHz (Lomas de Bezares, Mexico City)",
        "579549": "song: rapid trill of ~12 hooked notes ~2.5-4 kHz with high partials to ~9 kHz, between soft chips (Parque Las Maravillas, Topilejo, Mexico City, 3,000 m)",
        "419031": "song: harmonic intro chip, then a trill of paired notes ~2-4.5 kHz with high sweeps to ~10 kHz (Alvaro Obregon, Mexico City)",
        "678347": "song: three phrases of a pure arched note ~3-4 kHz with a hooked note ~6-9 kHz above it (Volcan El Pino, Estado de Mexico, 2,700 m)",
        "809119": "dawn song: series of down-swept chips ~5 to 2.5 kHz with overtones ~7-9 kHz, between single chips (Lomas de Bezares, Mexico City)",
        "707931": "song: harmonic intro note, then a trill of ~12 hooked notes ~2.5-4 kHz (Tlahuac, Mexico City)",
        "459057": "chip calls: single sharp chips, a harmonic stack with f0 ~1.8 kHz and partials to ~9 kHz (bird alone on a perch; Lomas de Bezares, Mexico City)",
        "419032": "flight calls and song: chips and trills ~2.5-5 kHz (Alvaro Obregon, Mexico City)",
        "947327": "contact chips, then two pair-reunion duets: squeals ~7-9.5 kHz over dense chatter ~1.5-9 kHz (Sabino Canyon, Arizona, USA)",
        "816696": "pair-reunion duet: squeals ~6-9 kHz and chatter ~1.5-9 kHz; hiss above 10 kHz (Finisterra, Pima County, Arizona, USA)",
    },
})

# Canyon towhee plate: Baird, Cassin & Lawrence, The Birds of North America, Atlas (1860), pl. XXIX, Pipilo mesoleucus,
# lettered for the Pacific Railroad Surveys (35th parallel).
PLATES.update({
    "towhee": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsofnorthamer1860bair_0139.jp2",
        "work": "S. F. Baird, J. Cassin & G. N. Lawrence, The Birds of North America (Philadelphia: J. B. Lippincott, 1860), "
                "Atlas; plates first issued with the Reports of Explorations and Surveys for a Railroad from the Mississippi "
                "River to the Pacific Ocean (Pacific Railroad Surveys)",
        "artist": "not lettered on the plate",
        "volume": "Atlas",
        "plate": "XXIX (lettered 'U.S.P.R.R. Exp. & Surveys - 35th Parallel', 'Birds - Plate XXIX')",
        "name_on_plate": "Pipilo mesoleucus",
        "other_lettering": "pencilled 'Canon Finch' below (owner's note); the atlas list gives 'Pipilo mesoleucus, Baird - Canon Finch - New Mexico'",
        "gould_common_name": "Canon Finch",
        "artist_credit_on_plate": "none",
        "printer_on_plate": "Bowen & Co. Lith. & Col. Philada.",
        "copy": "Smithsonian Libraries copy (gift of Marcia Brady Tucker), Internet Archive birdsofnorthamer1860bair, leaf 0139",
        "source_page_url": "https://archive.org/details/birdsofnorthamer1860bair/page/n139/mode/1up",
        "source_file_url": "https://archive.org/download/birdsofnorthamer1860bair/birdsofnorthamer1860bair_jp2.zip/"
                           "birdsofnorthamer1860bair_jp2%2Fbirdsofnorthamer1860bair_0139.jp2",
        "bhl_url": None,
        "taxon_note": "Pipilo mesoleucus Baird, 1854 is the canyon towhee of Arizona and New Mexico, now the subspecies "
                      "Melozone fusca mesoleuca. Northern birds like this one have a rufous cap; Mexico City birds have a "
                      "plainer brown crown",
        "licence": "Public domain (published 1860 or earlier; anonymous lithograph by Bowen & Co., Philadelphia)",
        "processing": "JP2 -> RGB, cropped to the plate lettering (box 30,250,2460,3640, leaving out the pencilled note), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
