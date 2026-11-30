# Hadada ibis (added 2026-11-30). All xeno-canto, South Africa (8) and Kenya (2), quality A except the alarm clip (B),
# CC BY-NC-SA 4.0. Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "hadada": {
        "1165886": "flight calls 'haa-haa-de-dah', two birds (dense braying harmonic stacks, f0 ~0.3-0.5 kHz, strongest ~1.4 kHz; Swellendam)",
        "353669": "flight calls, flock over open grassland (overlapping brays; Bathurst, Eastern Cape)",
        "748254": "flight calls, close and loud (long harmonic brays; Mpala, Laikipia, Kenya)",
        "460062": "calls of a single bird leaving its perch and flying off (recordist band-filtered it; Wartburg, KwaZulu-Natal)",
        "539146": "calls of a pair answering each other before roosting (suburban garden near Makhanda)",
        "701560": "single 'haaa' calls from a house roof near the nest (Durban)",
        "777903": "call series (Mpala Safari Lodge)",
        "299755": "three loud harsh call bursts from a feeding bird (Nyandarua, Kenya)",
        "542698": "alarm calls, repeated arched notes (quality B; Bloemfontein)",
        "708908": "dawn calls: short single notes from the roost before flying out (XC type: dawn song; near Makhanda)",
    },
})

# Plate: C. G. Finch-Davies (as 'C. G. Davies') in Horsbrugh, The Game-Birds & Water-Fowl of South Africa (1912), pl. 65.
PLATES.update({
    "hadada": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/cu31924001576226_0302.jp2",
        "work": "Boyd Horsbrugh, The Game-Birds & Water-Fowl of South Africa (London: Witherby & Co., 1912), "
                "with coloured plates by Sergeant C. G. Davies",
        "artist": "Claude Gibney Finch-Davies (signed 'C.G.D. 1910')",
        "year": "1912 (painted 1910)",
        "volume": None,
        "plate": "65 (printed top right: 'PLATE 65')",
        "name_on_plate": "Hagedashia hagedash",
        "other_lettering": "'HADADA IBIS (HAGEDASHIA HAGEDASH) Male.' (the text page says the bird figured is an adult female)",
        "gould_common_name": "Hadada Ibis",
        "artist_credit_on_plate": "C. G. Davies del.",
        "printer_on_plate": "Witherby & Co. imp.",
        "artist_died": 1920,
        "copy": "Cornell University Library copy (Internet Archive cu31924001576226)",
        "source_page_url": "https://archive.org/details/cu31924001576226/page/n302/mode/1up",
        "source_file_url": "https://archive.org/download/cu31924001576226/cu31924001576226_jp2.zip/"
                           "cu31924001576226_jp2%2Fcu31924001576226_0302.jp2",
        "bhl_url": None,
        "other_copies": ["https://commons.wikimedia.org/wiki/File:HagedashiaHagedashDavies.jpg"],
        "licence": "Public domain (published 1912; artist died 1920; Wikimedia Commons: public domain)",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
