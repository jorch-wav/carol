# Lesser goldfinch (added 2026-12-01, Mexico City batch). All xeno-canto, Mexico City and the State of Mexico, quality A,
# CC BY-NC-SA 4.0. Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "goldfinch": {
        "678358": "song: jumble of chips, harmonic down-sweeps from ~10 kHz, buzzy trills and level notes ~3.5-5 kHz (Volcan El Pino, Estado de Mexico, 2,700 m)",
        "678359": "song: twittering chips, short trills and slurred notes ~3-8 kHz (Volcan El Pino, Estado de Mexico)",
        "419038": "song with mimicry (per recordist): harmonic notes from f0 ~2 kHz, steep sweeps and trills ~2.5-10 kHz (UNAM Botanical Garden, Mexico City)",
        "587177": "song with imitations (per recordist): rising slurs ~2.5-5 kHz, fast trills and level notes ~3.5-5 kHz (Iztapalapa, Mexico City)",
        "331908": "song (as labelled): plaintive falling whistles ~4.5 to 3.5 kHz and triple 'chig' notes ~3-8 kHz (UNAM Botanical Garden, Mexico City)",
        "428720": "calls and song: falling whistles ~5 to 3.5 kHz, slurs, buzzy notes and chips (Nabor Carrillo, Texcoco, Estado de Mexico)",
        "428721": "calls and song: whistles, harmonic calls and chips ~3-8 kHz (Nabor Carrillo, Texcoco, Estado de Mexico)",
        "428724": "calls: plaintive falling whistles ~4.5 to 3.5 kHz and triple broadband 'chig' notes ~2-9 kHz (Nabor Carrillo, Texcoco, Estado de Mexico)",
        "587174": "calls: level whistles ~4 kHz, rising harmonic calls (f0 ~2-3.5 kHz) and 'chig' notes (Iztapalapa, Mexico City)",
        "755164": "begging calls of a young bird: rapid harmonic notes ~4-6 kHz (Iztapalapa, Mexico City)",
    },
})

# Lesser goldfinch plate: Baird, Cassin & Lawrence, The Birds of North America, Atlas (1860), pl. LIV, first issued as
# Birds pl. XVI of the United States and Mexican Boundary Survey; fig. 1 Chrysomitris mexicanus (black-backed male).
PLATES.update({
    "goldfinch": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsofnorthamer1860bair_0239.jp2",
        "work": "S. F. Baird, J. Cassin & G. N. Lawrence, The Birds of North America (Philadelphia: J. B. Lippincott, 1860), "
                "Atlas; plate first issued in S. F. Baird, Birds of the Boundary, in the Report on the United States and "
                "Mexican Boundary Survey (1859)",
        "artist": "not lettered on the plate",
        "volume": "Atlas",
        "plate": "LIV in the atlas list (lettered 'United States & Mexican Boundary', 'Birds', 'Pl. XVI'); fig. 1",
        "name_on_plate": "1. Chrysomitris mexicanus - 2. Spermophila moreletii (Male). 3. Spermophila moreletii (Female)",
        "other_lettering": "pencilled '1 - Mexican Goldfinch, 2 - Little Seed-eater' below (owner's note); the atlas list gives "
                           "'Chrysomitris mexicanus, Bonap. - Mexican Goldfinch'",
        "gould_common_name": "Mexican Goldfinch",
        "artist_credit_on_plate": "none",
        "printer_on_plate": "none lettered on this copy",
        "other_species_on_plate": "figs. 2-3 white-collared seedeater (Spermophila moreletii, male and female)",
        "copy": "Smithsonian Libraries copy (gift of Marcia Brady Tucker), Internet Archive birdsofnorthamer1860bair, leaf 0239",
        "source_page_url": "https://archive.org/details/birdsofnorthamer1860bair/page/n239/mode/1up",
        "source_file_url": "https://archive.org/download/birdsofnorthamer1860bair/birdsofnorthamer1860bair_jp2.zip/"
                           "birdsofnorthamer1860bair_jp2%2Fbirdsofnorthamer1860bair_0239.jp2",
        "bhl_url": None,
        "taxon_note": "Chrysomitris mexicanus (Bonaparte's 'Mexican Goldfinch') is the black-backed form of the lesser "
                      "goldfinch, Spinus psaltria psaltria, the form found in Mexico City",
        "licence": "Public domain (published 1859-1860; anonymous lithograph)",
        "processing": "JP2 -> RGB, cropped to the printed lettering (box 40,150,2840,3610, leaving out the pencilled note), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
