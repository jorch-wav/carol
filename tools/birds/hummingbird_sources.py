# Berylline hummingbird (added 2026-12-01, Mexico City batch). Xeno-canto, CC BY-NC-SA (4.0; XC169395 3.0). Only a few
# good central-Mexico clips exist: four from Mexico City / State of Mexico (one quality B), one from Morelos, four from
# Oaxaca. Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "hummingbird": {
        "382221": "song: steady series of short notes, each a fast down-sweep ~12 to 7 kHz with a buzzy tail ~7-11 kHz (Lomas de Bezares, Mexico City)",
        "382220": "song: two runs of buzzy high notes ~7-12 kHz (quality B; same place and day as XC382221; Lomas de Bezares, Mexico City)",
        "564274": "song: repeated note, a sweep from ~9 kHz down to ~2 kHz then a buzzy pulse train centred ~8-10 kHz (bird ~4 m from the mic; Jardin Botanico, Oaxaca city)",
        "678631": "calls: bursts of three fast down-swept harmonic notes, f0 ~3 to 2.5 kHz with partials to ~14 kHz (El Seminario, east of Mexico City, Estado de Mexico)",
        "169395": "calls: sharp broadband notes ~3-12 kHz from a perched bird (Tepoztlan, Morelos)",
        "756935": "calls: clusters of rapid pulses ~2-12 kHz and short higher notes ~7-8 kHz (Soledad Etla, Oaxaca)",
        "1031179": "flight calls: short bursts of down-swept harmonic notes, f0 ~2 kHz (Teotitlan del Valle, Oaxaca)",
        "333647": "alarm calls: rhythmic bursts of fast harmonic notes ~3-12 kHz, traffic and people in the background (Tlalpan, Mexico City)",
        "611100": "alarm calls: long harmonic notes, f0 ~1.8 kHz with partials to ~16 kHz, and broadband buzzes (Jardin Botanico, Oaxaca city)",
    },
})

# Berylline hummingbird plate: Gould, A Monograph of the Trochilidae, vol. V (1861), Amazilia beryllina.
PLATES.update({
    "hummingbird": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/monographTrochi5Goul_0124.jp2",
        "work": "John Gould, A Monograph of the Trochilidae, or Family of Humming-Birds, 5 vols (London: the author, "
                "1849-1861)",
        "artist": "John Gould and Henry Constantine Richter",
        "volume": "V (1861)",
        "plate": "unnumbered (about no. 351 in the volume's list of plates, as read from the OCR)",
        "name_on_plate": "Amazilia beryllina",
        "other_lettering": "text page: 'Berylline Amazili'; the plant is Maxillaria warreana",
        "gould_common_name": "Berylline Amazili",
        "artist_credit_on_plate": "J. Gould and H. C. Richter, del. et lith.",
        "printer_on_plate": "Hullmandel & Walton, Imp.",
        "artist_died": 1902,
        "other_artists_died": {"John Gould": 1881},
        "copy": "Smithsonian Libraries copy, Internet Archive monographTrochi5Goul, leaf 0124",
        "source_page_url": "https://archive.org/details/monographTrochi5Goul/page/n124/mode/1up",
        "source_file_url": "https://archive.org/download/monographTrochi5Goul/monographTrochi5Goul_jp2.zip/"
                           "monographTrochi5Goul_jp2%2FmonographTrochi5Goul_0124.jp2",
        "bhl_url": None,
        "taxon_note": "Amazilia beryllina (Deppe, 1830) is now Saucerottia beryllina; Gould also lists the synonym "
                      "Ornismya arsinoe. Three birds are shown, the size of life",
        "licence": "Public domain (published 1849-1861; Gould died 1881, Richter 1902)",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
