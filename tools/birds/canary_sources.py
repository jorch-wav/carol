# Atlantic canary (added 2026-11-30). All xeno-canto, wild birds on the Canary Islands, Madeira and the Azores,
# quality A, CC BY-NC-SA 4.0 (ND skipped). Call types from the recordists' labels plus our spectrograms (not checked
# by ear). XC1052673 (flock of 200, a wall of overlapping calls), XC1105203 and XC349868 were downloaded and dropped.
CATEGORY.update({
    "canary": {
        "709603": "song, long bout from a powerline (Funchal suburb, Madeira; tonal slurs and trills ~1.5-5 kHz)",
        "791860": "song, long bout (Orotava Valley, Tenerife; adult male; trilled phrases ~3.5-5.5 kHz)",
        "722081": "song: long trilled phrases of repeated syllables (Jedey, La Palma; adult male; other canaries nearby)",
        "398574": "song: trill phrases switching syllable type (near Tejeda, Gran Canaria)",
        "1156694": "song, short clean bout: slurred notes and trills ~4-5 kHz (Fajã dos Cubres, São Jorge, Azores; adult male)",
        "831509": "contact calls from a bird in a small tree, short repeated phrases ~4-5 kHz (Ponta Delgada, São Miguel, Azores)",
        "1145742": "calls: short harmonic notes ~4-5 kHz (near Funchal, Madeira; adult)",
        "262763": "calls: down-slurred harmonic notes (Azores)",
        "349871": "alarm calls: slurred notes ~1.5-3 kHz with harmonics (Terceira, Azores)",
        "1145743": "juvenile begging calls: arched harmonic notes, f0 ~2.2 kHz (near Funchal, Madeira)",
        "1045527": "flight/display calls: short harmonic notes from ~1.5 kHz (Tenerife; XC type: flight call, displaying)",
    },
})

# Dresser's plate (Keulemans) -- not a Gould plate, so given as a full image dict like the tui's.
PLATES.update({
    "canary": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/historyofbirdsof13dres_0726.jp2",
        "work": "H. E. Dresser, A History of the Birds of Europe, including all the species inhabiting the Western "
                "Palaearctic Region (London: published by the author, 1871-1881), 8 vols, hand-coloured lithographs",
        "artist": "John Gerrard Keulemans",
        "year": "1871-1881",
        "volume": "III",
        "plate": "172 (printed top left; species no. 184 in the list of plates)",
        "name_on_plate": "Serinus canarius.",
        "other_lettering": "'CANARY.' (title)",
        "gould_common_name": "Canary",
        "artist_credit_on_plate": "J. G. Keulemans lith.",
        "printer_on_plate": "Hanhart imp.",
        "artist_died": 1912,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive historyofbirdsof13dres)",
        "source_page_url": "https://archive.org/details/historyofbirdsof13dres/page/n725/mode/1up",
        "source_file_url": "https://archive.org/download/historyofbirdsof13dres/historyofbirdsof13dres_jp2.zip/"
                           "historyofbirdsof13dres_jp2%2Fhistoryofbirdsof13dres_0726.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1871-1881; artist died 1912)",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
