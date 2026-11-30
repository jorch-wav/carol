# Wood thrush (added 2026-11-30). All xeno-canto, USA and Canada (breeding range), quality A, CC BY-NC-SA 3.0/4.0.
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "woodthrush": {
        "1185237": "song: bup notes + flute phrases ~2-4 kHz + trills to ~8 kHz (Bull Run Mountains, Virginia)",
        "1013065": "song: close male; phrases ~2-3.2 kHz with dense trills to ~9 kHz; overlapping non-harmonic tones ~2.65 + 3.2 kHz (Cap Tourmente, Quebec)",
        "995787": "song: flute phrases ~2-3.5 kHz with short trills (Westchester County, New York; some low-frequency noise)",
        "818024": "dawn song, about 15 m away (Stephens State Forest, Iowa; a busy dawn chorus of thrush phrases)",
        "771930": "song: clean phrases ~1.5-3.5 kHz, trills ~5-9 kHz (Montgomery County, Pennsylvania)",
        "368730": "song: sparse phrases (Ozark woods, Missouri; some clicks/handling noise)",
        "139092": "song, then whisper song after ~80 s when a second wood thrush approached (Pennsylvania; XC CC BY-NC-SA 3.0)",
        "1038301": "alarm 'pit-pit' volleys (broadband down-sweeps ~9 to <2 kHz) + low 'bup' notes ~2 kHz; response to pishing, possibly near nest (Massachusetts)",
        "1012505": "alarm calls and volleys (XC type: alarm call, call, volleys; Quebec)",
        "771929": "'pit' calls: long agitated series of broadband down-sweeps ~9-1.5 kHz (XC type: call; Pennsylvania)",
        "827235": "evening 'weet'/'pit' alarm volleys, bird unseen, low in the forest (Daniel Boone NF, Kentucky)",
    },
})

# Wood thrush plate: Audubon, The Birds of America (Havell edition), pl. 73, University of Pittsburgh scan via Commons.
PLATES.update({
    "woodthrush": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/73_Wood_Thrush_3840px.jpg",
        "work": "John James Audubon, The Birds of America (London, 1827-1838), Havell double-elephant folio edition, 4 vols",
        "artist": "John James Audubon",
        "volume": "I",
        "plate": "73 (lettered 'PLATE LXXIII'; issued in Number 15, lettered 'No. 15')",
        "name_on_plate": "Turdus mustelinus, Gmel.",
        "other_lettering": "'Wood Thrush' (title), 'Male 1. Female 2.', 'Dog-wood. Cornus florida' (plant)",
        "gould_common_name": "Wood Thrush",
        "artist_credit_on_plate": "Drawn from Nature and Published by John J. Audubon, F.R.S. F.L.S. / "
                                  "Engraved Printed & Coloured by R. Havell.",
        "printer_on_plate": "R. Havell (engraved, printed and coloured; no date lettered)",
        "artist_died": 1851,
        "copy": "University of Pittsburgh copy (Darlington Digital Library), via Wikimedia Commons",
        "source_page_url": "https://commons.wikimedia.org/wiki/File:73_Wood_Thrush.jpg",
        "original_source_url": "https://images.library.pitt.edu/cgi-bin/i/image/image-idx?view=entry;cc=audimg;entryid=x-aud0073",
        "source_file_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/73_Wood_Thrush.jpg/"
                           "3840px-73_Wood_Thrush.jpg",
        "full_resolution_url": "https://upload.wikimedia.org/wikipedia/commons/9/9a/73_Wood_Thrush.jpg",
        "bhl_url": None,
        "licence": "Public domain (published 1827-1838; artist died 1851; Wikimedia Commons: Public domain)",
        "processing": "Commons 3840 px rendition of the 11144x16128 scan, cropped to the plate mark (box 1085,1380,2805,4085), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
