# Bewick's wren (added 2026-12-01, Mexico City batch). All xeno-canto, Mexico City, quality A, CC BY-NC-SA (4.0; XC152456
# 3.0). Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "bewickswren": {
        "307445": "song: buzzy intro, rising slur, then a fast trill of down-slurred notes ~4-6 kHz (La Cantera Oriental, REPSA, UNAM, Mexico City)",
        "314413": "song: high arched note to ~7 kHz, then a trill of notes ~3-5 kHz (Lomas de Bezares, Mexico City)",
        "324443": "song: short intro, then a trill of hooked down-slurs ~3.5-5 kHz (Milpa Alta, Mexico City, 2,900 m)",
        "382222": "song: buzzy harmonic note from ~2.5 kHz, then steep down-slurs ~6.5 to 3.5 kHz with a second sweep at 6-10 kHz (Lomas de Bezares, Mexico City)",
        "687852": "song: falling slur from ~7 kHz, then a buzzy trill ~3-4 kHz (Coyoacan, Mexico City)",
        "872208": "song: short intro, then a trill of down-sweeps ~3.5-6 kHz (Parque Ecologico de Xochimilco, Mexico City)",
        "152456": "song: clicks, a hooked rising note to ~6.5 kHz, then a trill ~3.5-5 kHz; higher noise floor below 2 kHz (Pedregal de San Angel, Mexico City)",
        "383784": "calls and song: buzzy calls, a low note ~3.5 kHz and a trill ~5-6 kHz (Lomas de Bezares, Mexico City)",
        "687850": "calls: long series of dry, clicky broadband notes ~3-7 kHz (Coyoacan, Mexico City)",
        "383782": "buzzy calls: harsh broadband buzzes ~2-9 kHz (Lomas de Bezares, Mexico City)",
        "977825": "alarm calls: rasping broadband scolds ~3-8 kHz from an agitated bird at close range (Viveros de Coyoacan, Mexico City)",
    },
})

# Bewick's wren plate: Audubon, The Birds of America (Havell), pl. 18 (No. 4, 1827), Univ. of Pittsburgh scan via Commons.
PLATES.update({
    "bewickswren": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/18_Havell_3840px.jpg",
        "work": "John James Audubon, The Birds of America (London, 1827-1838), Havell double-elephant folio edition, 4 vols",
        "artist": "John James Audubon",
        "year": "1827 (first issued in Number 4; this copy is a later state, see taxon_note)",
        "volume": "I",
        "plate": "18 (lettered 'PLATE XVIII'; 'No. 4')",
        "name_on_plate": "Bewick's Wren, Troglodytes Bewickii, Aud. Male.",
        "other_lettering": "'Iron Wood or Wahoo. Ulmus alata.' (the plant)",
        "gould_common_name": "Bewick's Wren",
        "artist_credit_on_plate": "Drawn from nature by J. J. Audubon F.R.S. F.L.S. / Engraved, Printed, & Coloured, by R. Havell.",
        "printer_on_plate": "Robert Havell Jr., London (engraved, printed and coloured)",
        "artist_died": 1851,
        "other_artists_died": {"Robert Havell Jr. (engraver)": 1878},
        "copy": "University of Pittsburgh copy (Darlington Digital Library), via Wikimedia Commons",
        "source_page_url": "https://commons.wikimedia.org/wiki/File:18_Bewick%27s_Wren.jpg",
        "source_file_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7c/18_Bewick%27s_Wren.jpg/3840px-18_Bewick%27s_Wren.jpg",
        "bhl_url": None,
        "taxon_note": "Audubon described the species on this plate as Troglodytes bewickii (1827); it is now Thryomanes bewickii. "
                      "The first state of the plate (1827, e.g. National Gallery of Art copy in plates/) is lettered "
                      "'Bewick's Long-tailed Wren', 'Plant Vulgo Iron Wood' and 'Plate 18'; this Pittsburgh copy is a "
                      "re-lettered later state ('Bewick's Wren', 'PLATE XVIII')",
        "licence": "Public domain (published 1827-1838; artist died 1851, engraver 1878; Wikimedia Commons: Public domain)",
        "processing": "Commons 3840 px rendition of the 11168x16128 scan, cropped to the plate mark (box 1060,1415,2765,4115), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
