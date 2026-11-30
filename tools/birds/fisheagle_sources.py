# African fish eagle (added 2026-11-30). All xeno-canto, quality A, CC BY-NC-SA 4.0; South Africa 4, Kenya 2, Ethiopia,
# Senegal, Malawi, Chad. Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "fisheagle": {
        "267425": "duet of a pair before dawn: 'weee-ah, hyo-hyo-hyo' (f0 ~1.1-1.6 kHz, overtones at 2x and 3x; Lake Awassa, Ethiopia)",
        "378540": "duet: two birds calling in a valley (gaps shortened by the recordist; oriole and greenbul in background; Port Alfred)",
        "297600": "calls, probably a pair (Djoudj NP, Senegal)",
        "939035": "ringing call series: long note then quick yelps (Liwonde, Malawi)",
        "662581": "calls of one of a pair perched by a river (gaps shortened; greenbul and dove in background; Bushmans River)",
        "505562": "calls from a tall tree by the Letaba River (short; phone recording; Kruger NP)",
        "957337": "calls (Salamat, Chad)",
        "378779": "flight calls: an adult circling high answered by an adult and an immature perched below (Port Alfred)",
        "775123": "flight calls: several birds overhead (amplified, high-passed by the recordist; Lake Naivasha, Kenya)",
        "858665": "begging calls of a young bird (~2.5-3.7 kHz notes), then an adult's loud call (Lake Naivasha, Kenya)",
    },
})

# Plate: 'Le Vocifer', Levaillant, Histoire naturelle des oiseaux d'Afrique vol. I (1799) pl. 4.
PLATES.update({
    "fisheagle": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/histoirenaturell01leva_0052.jp2",
        "work": "Francois Levaillant, Histoire naturelle des oiseaux d'Afrique (Paris: J. J. Fuchs, 1799-1808), 6 vols, folio, "
                "colour-printed engravings finished by hand",
        "artist": "Johann Lebrecht Reinold (painter); engraved by Claude Fessard",
        "year": "1799 (vol. I)",
        "volume": "I",
        "plate": "4 (printed top right: 'Planche 4.'; top left 'Tome 1er')",
        "name_on_plate": "Le Vocifer.",
        "other_lettering": "pencilled 'Haliaetus vocifer' below the title (a later owner's note)",
        "gould_common_name": "Le Vocifer",
        "common_name_note": "Levaillant's French name; he chose it for the bird's habit of crying loudly",
        "artist_credit_on_plate": "Jn Lebrecht Reinold Pt. / Cl.de Fessard, Sculp.",
        "printer_on_plate": "none lettered",
        "copy": "Smithsonian Libraries copy (former owners H. B. Tristram and G. E. Shelley), digitised for the Biodiversity "
                "Heritage Library (Internet Archive histoirenaturell01leva)",
        "source_page_url": "https://archive.org/details/histoirenaturell01leva/page/n41/mode/1up",
        "source_file_url": "https://archive.org/download/histoirenaturell01leva/histoirenaturell01leva_jp2.zip/"
                           "histoirenaturell01leva_jp2%2Fhistoirenaturell01leva_0052.jp2",
        "bhl_url": None,
        "other_copies": ["https://commons.wikimedia.org/wiki/File:Le_Vocifer.jpg"],
        "licence": "Public domain (published 1799; IA/BHL: 'Not in copyright')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
