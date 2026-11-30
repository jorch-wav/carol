# Curve-billed thrasher / cuitlacoche (added 2026-11-30, Mexico City batch). All xeno-canto, central and southern Mexico
# (Mexico City area 2, Michoacan, Jalisco, Oaxaca 5), quality A, CC BY-NC-SA 4.0.
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "thrasher": {
        "927851": "song (male), long bout from an exposed perch: varied phrases ~2.3-4.5 kHz (Vuelta Aguda above Teotitlan del Valle, Oaxaca)",
        "1107040": "song: dense runs of varied notes ~2-4 kHz with sweeps to ~10 kHz (Loma Larga, San Miguel Peras, Oaxaca, 2,800 m)",
        "611110": "song: phrases of steep sweeps and harmonic notes ~2-6 kHz (Jardin Etnobotanico, Oaxaca City)",
        "1091249": "song: varied phrases ~2-4 kHz after a few clicks; another bird (female?) nearby (Chapala, Jalisco)",
        "620781": "song with mimicry of thick-billed kingbird: bursts of song ~2-4 kHz between single call-like notes (Teotitlan del Valle, Oaxaca)",
        "593444": "calls and dawn song (male): long series of 'whit-wheet' notes (Atecuaro, Morelia, Michoacan; rooster in the background)",
        "818080": "'whit-wheet' calls: paired steep up-sweeps ~1.5 -> 6 kHz with harmonics (Iztapalapa, Mexico City)",
        "678344": "'whit-wheet' calls among other birds' notes (Volcan El Pino, Estado de Mexico/Mexico City border, 2,700 m)",
        "554910": "'whit-wheet' calls; faint steady insect bands ~3 and ~5.5 kHz (San Agustin Etla, Oaxaca)",
    },
})

# Thrasher plate: Louis Agassiz Fuertes, colour plate in Bird-Lore vol. XVIII no. 5 (September-October 1916), facing p. 289.
PLATES.update({
    "thrasher": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdlore18nati_n321.jpg",
        "work": "Bird-Lore, vol. XVIII (New York: National Association of Audubon Societies, 1916), no. 5 (September-October), "
                "frontispiece to F. M. Chapman, 'Notes on the Plumage of North American Birds, fortieth paper'",
        "artist": "Louis Agassiz Fuertes",
        "volume": "XVIII",
        "plate": "unnumbered colour frontispiece facing p. 289",
        "name_on_plate": "1. Sennett's Thrasher. 2. San Lucas Thrasher. 3. Bendire's Thrasher. 4. Curve-billed Thrasher "
                         "(One-half natural size)",
        "gould_common_name": "Curve-billed Thrasher",
        "other_species_on_plate": "fig. 1 Sennett's thrasher (long-billed thrasher, Toxostoma longirostre sennetti), "
                                  "fig. 2 San Lucas thrasher (grey thrasher, T. cinereum), fig. 3 Bendire's thrasher (T. bendirei); "
                                  "fig. 4 (bottom) is this species",
        "artist_credit_on_plate": "signed 'Louis Agassiz Fuertes' (lower right)",
        "printer_on_plate": "none lettered",
        "artist_died": 1927,
        "copy": "American Museum of Natural History Library copy, digitised for the Biodiversity Heritage Library "
                "(Internet Archive birdlore18nati)",
        "source_page_url": "https://archive.org/details/birdlore18nati/page/n321/mode/1up",
        "source_file_url": "https://archive.org/download/birdlore18nati/page/n321.jpg",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1916 in the USA; artist died 1927; IA: NOT_IN_COPYRIGHT)",
        "processing": "IA page image (2154x3334) cropped to the plate and its caption (box 40,60,2110,3260), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
