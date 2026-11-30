# Cassin's kingbird (added 2026-11-30). All xeno-canto, quality A, CC BY-NC-SA 4.0 (ND skipped): Mexico City
# (Iztapalapa, 2200 m) and the Oaxaca valley (1700-1800 m), plus Arizona and New Mexico for the alarm call, evening
# 'vesper' calling and flight display. Call types from the recordists' labels plus our spectrograms (not checked by
# ear). XC620778 (a second pre-dawn song bout from the same Oaxaca site as XC896639) was downloaded and dropped.
CATEGORY.update({
    "kingbird": {
        "687846": "calls: harsh 'chi-beer' notes, f0 ~2-3 kHz with partials to ~6 kHz (Iztapalapa, Mexico City, 2200 m)",
        "687845": "calls: series of harsh notes, then excited chattering bursts (Iztapalapa, Mexico City)",
        "896639": "dawn song at 05:20: series of arched harmonic notes (f0 ~1.5-3 kHz) building to a burry ending (San Agustín Etla, Oaxaca, 1700 m)",
        "624271": "song, at least two birds: dense runs of arched harmonic notes (San Agustín Etla, Oaxaca)",
        "565884": "song phrases in the afternoon (San Agustín Etla, Oaxaca)",
        "1191198": "calls and chatter bursts (Vuelta Aguda above Teotitlán del Valle, Oaxaca, 1800 m)",
        "537964": "single loud calls, well spaced (San Agustín Etla, Oaxaca; normalised and filtered by the recordist)",
        "1034117": "flight display after sunset: harsh calls given in level flight, plus two short whirring sounds, perhaps the wings (Hidalgo County, New Mexico)",
        "1034110": "alarm calls of perched birds taking off after a hawk: arched harsh notes, f0 ~1.5-2 kHz, partials to ~7 kHz (San Bernardino NWR, Arizona; yellow warbler behind)",
        "1034116": "'vesper' calling at dusk from a high perch: single sharp calls (Hidalgo County, New Mexico)",
    },
})

# Plate from the Mexican Boundary Survey, reissued in Baird's 1860 Atlas -- given as a full image dict like the tui's.
PLATES.update({
    "kingbird": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsofnorthamer1860bair_0215.jp2",
        "work": "S. F. Baird, J. Cassin & G. N. Lawrence, The Birds of North America (Philadelphia: J. B. Lippincott & Co., "
                "1860), Atlas of 100 plates, hand-coloured lithographs",
        "artist": None,
        "year": "1860 (plate first issued in Baird's Birds of the U.S. and Mexican Boundary Survey, 1859)",
        "volume": None,
        "plate": "48 (Atlas numbering; lettered 'Birds Pl. X' of the Mexican Boundary series)",
        "name_on_plate": "Tyrannus vociferans.",
        "other_lettering": "'United States & Mexican Boundary.' 'Birds Pl. X.'; 'Cassin's Flycatcher' added in pencil by a former owner",
        "gould_common_name": "Cassin's Flycatcher",
        "artist_credit_on_plate": "none lettered on this copy",
        "printer_on_plate": "none lettered on this copy",
        "artist_died": None,
        "note": "figured from a New Mexico specimen (Atlas explanation of plates); the concealed crown patch is shown raised. "
                "Artist and lithographer are not lettered; the Boundary Survey plates were drawn before 1859, so any artist "
                "died well over 70 years ago",
        "copy": "Smithsonian Libraries copy (S. F. Baird's own), digitised for the Biodiversity Heritage Library "
                "(Internet Archive birdsofnorthamer1860bair)",
        "source_page_url": "https://archive.org/details/birdsofnorthamer1860bair/page/n214/mode/1up",
        "source_file_url": "https://archive.org/download/birdsofnorthamer1860bair/birdsofnorthamer1860bair_jp2.zip/"
                           "birdsofnorthamer1860bair_jp2%2Fbirdsofnorthamer1860bair_0215.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1859/1860; BHL/IA: 'no known copyright restrictions')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
