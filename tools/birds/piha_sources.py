# Screaming piha (added 2026-11-30). All xeno-canto, Amazonia and the Guianas (Brazil, Peru, Ecuador, Guyana, Suriname),
# quality A, CC BY-NC-SA 3.0/4.0. Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "piha": {
        "130373": "song: 'pee-pee-yo' screams (arched sweeps ~1.5 -> 5.5 -> 1.5 kHz) with low intro notes ('typical natural song'; Cristalino, Mato Grosso)",
        "123334": "song: quiet low lead-in 'groo' notes (~0.5-1 kHz), then one explosive scream (close bird; Puerto Maldonado, Peru)",
        "200334": "song: repeated screams, bird singing ~15 m above the mic (Serra dos Carajas, Para)",
        "1032441": "song: two songs and an intro note, single bird 10 m up (Atta, Guyana)",
        "259071": "songs at a lek, several birds (Sacha Lodge, Ecuador; Moore et al. 2013 DVD)",
        "574018": "song: two males 'duetting' (alternating screams; Boven Suriname)",
        "526104": "calls, single bird overhead (XC type: call; song-like arched notes; Potaro-Siparuni, Guyana)",
        "129952": "sharp down-slurred calls ~2.2-3 kHz (Cristalino; rufous-bellied euphonia in background)",
        "259073": "low calls ~1.1-1.3 kHz, quiet (Yuturi Lodge, Ecuador; Moore et al. 2013 DVD)",
    },
})

# Plate: Swainson's 'Grey Piha' (Lathria cinerea = Lipaugus vociferans) in Jardine's Naturalist's Library,
# Flycatchers (1838; this copy the c.1845 reissue). No colour plate of the species by Gould/Sclater/Keulemans was found.
PLATES.update({
    "piha": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/flycatchers00swairich_0081.jp2",
        "work": "William Swainson, The Natural History of Flycatchers (The Naturalist's Library, ed. Sir William Jardine, "
                "Ornithology vol. X; Edinburgh: W. H. Lizars, 1838; this copy the reissue dated [1845?]), hand-coloured steel engravings",
        "artist": "William Swainson (drawing); engraved by W. H. Lizars",
        "year": "1838 (first issue); this copy c. 1845",
        "volume": "Ornithology vol. X (Flycatchers)",
        "plate": "2 (printed top right: 'PLATE 2.')",
        "name_on_plate": "Grey Piha",
        "other_lettering": "'Native of Brazil'; text page: 'Lathria cinerea, Swains. PLATE II.'",
        "gould_common_name": "Grey Piha",
        "common_name_note": "Swainson's Lathria cinerea is the screaming piha (Wikimedia Commons file 'Lipaugus vociferans 1845.jpg' "
                            "is the same plate)",
        "artist_credit_on_plate": "Lizars sc.",
        "printer_on_plate": "none lettered",
        "artist_died": 1859,
        "copy": "University of California Libraries copy (Internet Archive flycatchers00swairich)",
        "source_page_url": "https://archive.org/details/flycatchers00swairich/page/n80/mode/1up",
        "source_file_url": "https://archive.org/download/flycatchers00swairich/flycatchers00swairich_jp2.zip/"
                           "flycatchers00swairich_jp2%2Fflycatchers00swairich_0081.jp2",
        "bhl_url": None,
        "other_copies": ["https://commons.wikimedia.org/wiki/File:Lipaugus_vociferans_1845.jpg",
                         "https://archive.org/details/b22026368 (Wellcome copy of the 1838 issue; its plates were not found near the text)"],
        "licence": "Public domain (published 1838/c.1845; Swainson died 1855, Lizars 1859; IA: NOT_IN_COPYRIGHT)",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py); "
                      "the bill tip is lost in the binding gutter of this copy",
    }),
})
