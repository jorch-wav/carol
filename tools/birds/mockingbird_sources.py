# Northern mockingbird (added 2026-11-30). All xeno-canto, USA (two call clips from the Bahamas), quality A, CC BY-NC-SA 4.0.
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "mockingbird": {
        "1089514": "song: repeated phrases ~1.8-3.8 kHz with display flights and chases (Molino Basin, Arizona)",
        "901003": "song: varied repeated phrases ~1.9-6 kHz (Groves, Texas)",
        "630434": "song: repeated phrases incl. fast steep sweeps to ~9 kHz (Laguna Niguel, California)",
        "905259": "song, long bout from a pasture bird (Hartselle, Alabama)",
        "798536": "mimicry song: copies of California gnatcatcher, common poorwill, California scrub-jay, western kingbird, wrentit, swallows, Say's phoebe, ash-throated flycatcher, phainopepla and more (recordist's list; San Diego County)",
        "696318": "song: long sequence with lots of imitation (Sacramento, California)",
        "653383": "mimicry song with periodic wing-display hops, bird ~6 m away (Laguna Niguel, California)",
        "806604": "harsh 'chat' calls: broadband bursts ~2-8 kHz near dependent young (Yuma, Arizona; low-frequency noise)",
        "636553": "raspy alarm 'chat' calls, broadband ~2-9 kHz (Harbour Island, Bahamas; ssp. orpheus range)",
        "636554": "raspy alarm 'chat' calls in bursts, ~3.5-8 kHz (Harbour Island, Bahamas)",
        "802792": "repeated harmonic down-slurred calls, f0 ~2 -> 1.5 kHz with partials to ~10 kHz (possibly the 'hew' call; San Diego County)",
    },
})

# Mockingbird plate: Audubon, The Birds of America (Havell edition), pl. 21, University of Pittsburgh scan via Commons.
PLATES.update({
    "mockingbird": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/21_Mocking_Bird_3840px.jpg",
        "work": "John James Audubon, The Birds of America (London, 1827-1838), Havell double-elephant folio edition, 4 vols",
        "artist": "John James Audubon",
        "volume": "I",
        "plate": "21 (lettered 'PLATE XXI'; issued in Number 5, lettered 'No. 5')",
        "name_on_plate": "Turdus polyglottus, Linn.",
        "other_lettering": "'Mocking Bird' (title), 'Males 1. Females 2.', 'Florida Jessamine Gelseminum nitidum' (plant); "
                           "the scene shows the birds mobbing a rattlesnake at their nest",
        "gould_common_name": "Mocking Bird",
        "artist_credit_on_plate": "Drawn from Nature and Published by John J. Audubon, F.R.S. F.L.S. / "
                                  "Engraved, Printed and Coloured by R. Havell.",
        "printer_on_plate": "R. Havell (engraved, printed and coloured; no date lettered)",
        "artist_died": 1851,
        "copy": "University of Pittsburgh copy (Darlington Digital Library), via Wikimedia Commons",
        "source_page_url": "https://commons.wikimedia.org/wiki/File:21_Mocking_Bird.jpg",
        "original_source_url": "https://images.library.pitt.edu/cgi-bin/i/image/image-idx?view=entry;cc=audimg;entryid=x-aud0021",
        "source_file_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a1/21_Mocking_Bird.jpg/"
                           "3840px-21_Mocking_Bird.jpg",
        "full_resolution_url": "https://upload.wikimedia.org/wikipedia/commons/a/a1/21_Mocking_Bird.jpg",
        "bhl_url": None,
        "licence": "Public domain (published 1827-1838; artist died 1851; Wikimedia Commons: Public domain)",
        "processing": "Commons 3840 px rendition of the 11224x16128 scan, cropped to the plate mark (box 290,390,3550,4975), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
