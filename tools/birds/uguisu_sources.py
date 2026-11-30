# Japanese bush warbler / uguisu (added 2026-11-30). All xeno-canto, Japan only (Korean, Russian and Taiwanese clips
# skipped: likely Manchurian bush warbler or wintering birds; Hawaiian clips skipped: introduced), CC BY-NC-SA 4.0,
# quality A except XC479567 (B). Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "uguisu": {
        "507288": "song: classic 'hō-hokekyo', long whistle ~1.1 kHz then explosive ending to ~3.7 kHz, repeated (Lake Onneto, Hokkaido)",
        "419699": "song: unusual 'hi-, ho to chi to' variant, whistle ~2.2 kHz, plus 'popo pop' notes (Ōiso, Kanagawa)",
        "1069473": "songs with whistle + flourish and short note runs (Shiga Kogen, Nagano)",
        "236038": "song: whistle ~0.8 kHz then 'hokekyo' (Tahio Dam, Okinawa; steady background tone ~0.47 kHz)",
        "993079": "songs, then a long 'kekyo-kekyo' valley-crossing series (Karuizawa, Nagano)",
        "191195": "valley-crossing song: accelerating 'tiktika' series, then the usual whistle + flourish (Mt Hachimantai, Iwate)",
        "1101246": "winter calls: short arched 'chak' notes ~3-4 kHz (Sakurajima, Kagoshima, December)",
        "858056": "winter 'chat' calls: short broadband clicks to ~6 kHz (Kasai Rinkai Park, Tokyo, December; low-frequency noise)",
        "479567": "call series: repeated descending notes ~2.5-3 kHz, then a longer agitated series (Nemuro, Hokkaido; noisy, quality B)",
    },
})

PLATES.update({
    "uguisu": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/faunajaponicasi4sieb_0207.jp2",
        "work": "C. J. Temminck & H. Schlegel, Fauna Japonica (Ph. F. von Siebold, ed.), Aves (Leiden, 1844-1850), "
                "hand-coloured lithographs",
        "artist": "Joseph Wolf",
        "year": "1844-1850",
        "volume": "Aves",
        "plate": "XIX ('Aves Tab. XIX', printed top right)",
        "name_on_plate": "Salicaria cantans.",
        "other_lettering": "'Fauna japonica' (top left, partly cut by the scan), 'Aves Tab. XIX.' (top right); figure of the bill",
        "gould_common_name": "Le riverain chanteur",
        "common_name_note": "French name from the text ('le riverain chanteur, Salicaria cantans. Pl. XIX'); only the Latin name is lettered on the plate",
        "artist_credit_on_plate": "Signed 'Wolf' in the stone (Joseph Wolf); no printer line on this copy.",
        "artist_died": 1899,
        "copy": "Harvard University, Museum of Comparative Zoology, Ernst Mayr Library copy, digitised for the Biodiversity Heritage Library (Internet Archive faunajaponicasi4sieb)",
        "source_page_url": "https://archive.org/details/faunajaponicasi4sieb/page/n206/mode/1up",
        "source_file_url": "https://archive.org/download/faunajaponicasi4sieb/faunajaponicasi4sieb_jp2.zip/"
                           "faunajaponicasi4sieb_jp2%2Ffaunajaponicasi4sieb_0207.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1844-1850; artist died 1899)",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
