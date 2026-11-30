# White-winged dove (added 2026-11-30). All xeno-canto, quality A, CC BY-NC-SA 4.0 (ND skipped). No quality-A clip
# exists from Mexico City or its neighbouring states (Puebla clips are quality B), so the song comes from the
# Oaxaca highlands (1600-1900 m), Chihuahua and Arizona; calls and display/aggressive coos from Jalisco, Baja
# California, Arizona and Texas. Call types from the recordists' labels plus our spectrograms (not checked by ear).
# XC566607 (faint, few songs) and XC573488 (low rumble and insects) were downloaded and dropped.
CATEGORY.update({
    "wwdove": {
        "878988": "song: full 'who-cooks-for-you' phrases and shorter songs, tonal coos ~0.55-0.75 kHz (Oaxaca city, 1900 m)",
        "782416": "song, repeated phrases (Monte Albán, Oaxaca, 1900 m)",
        "732626": "song, repeated phrases (San Pablo Etla, Oaxaca, 1600 m; insect pulses near 2.3 kHz, above the band)",
        "915046": "song: long phrase then shorter ones (San Agustín Etla, Oaxaca, 1800 m)",
        "1084260": "song, repeated phrases (Teotitlán del Valle, Oaxaca, 1700 m; red tanager behind)",
        "1000296": "song of a single bird calling from a roof (Satevó mission, Chihuahua)",
        "1085857": "song from inside palm fronds, close (Tucson, Arizona; some wind)",
        "1010599": "calls: long, steady tonal coos ~0.6 kHz while feeding a fledgling (Sabino Canyon, Arizona)",
        "1196455": "aggressive pursuit calls: rough harmonic coos (f0 ~0.5-0.65 kHz, partials to ~2 kHz) and wing flicks (Starr County, Texas)",
        "1106379": "full and partial song, a wing-clapping fight, then display coos of a male pursuing another (Cabo Corrientes, Jalisco)",
        "660907": "several birds singing from cardón cacti; a rough harmonic call after 1:31 (Ensenada, Baja California)",
    },
})

# Edwards' etching (type illustration behind Linnaeus' Columba asiatica) -- given as a full image dict like the tui's.
PLATES.update({
    "wwdove": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/naturalhistoryu00EdwaA_0265.jp2",
        "work": "George Edwards, A Natural History of Uncommon Birds, and of Some Other Rare and Undescribed Animals "
                "(London: printed for the author, 1743-1751), 4 parts, hand-coloured etchings; plate 76 is in Part II (1747)",
        "artist": "George Edwards",
        "year": "1747 (plate signed 1746)",
        "volume": "Part II",
        "plate": "76 (number engraved below the image)",
        "name_on_plate": "Turtur Indicus fuscus",
        "other_lettering": "no name on the plate itself (only 'G. Edwards 1746' on the stone and the number 76); "
                           "name from Edwards' Latin index ('Turtur, Indicus, fuscus') and text heading 'The Brown Indian Dove'",
        "gould_common_name": "Brown Indian Dove",
        "artist_credit_on_plate": "G. Edwards 1746 (etched signature)",
        "printer_on_plate": "none lettered",
        "artist_died": 1773,
        "note": "Edwards drew a live bird said to come from the East Indies; Linnaeus (1758) based Columba asiatica partly on "
                "this figure, hence the misleading name 'asiatica' (Wikipedia, White-winged dove: taxonomy)",
        "copy": "National Library Board, Singapore copy (Internet Archive naturalhistoryu00EdwaA)",
        "source_page_url": "https://archive.org/details/naturalhistoryu00EdwaA/page/n264/mode/1up",
        "source_file_url": "https://archive.org/download/naturalhistoryu00EdwaA/naturalhistoryu00EdwaA_jp2.zip/"
                           "naturalhistoryu00EdwaA_jp2%2Fnaturalhistoryu00EdwaA_0265.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1747; artist died 1773; IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, cropped to the leaf (box 20,60,3755,5065; drops the dark scan border), resized to 900 px "
                      "tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
