# Common starling (added 2026-12-01). All xeno-canto, Europe (UK 2, Ireland, France, Netherlands, Sweden, Estonia,
# Liechtenstein, Croatia, Poland), quality A, CC BY-NC-SA 4.0. Call types from the recordists' labels plus our
# spectrograms (not checked by ear).
CATEGORY.update({
    "starling": {
        "804847": "song with mimicry: whistles, rattles and copied calls (recordist lists coot, tree sparrow, great spotted woodpecker, buzzard, linnet, yellowhammer, mistle thrush), ends in high clicks (Estonia)",
        "1194292": "song from a suburban rooftop: whistles, clicks and impressions of local birds (Lancaster, England)",
        "1087374": "song: pure whistled sweeps ~2-6 kHz, then dense harmonic rattles (Ardèche, France)",
        "1079535": "song: varied, dense phrases, whistles, wheezes and rattles ~2-7 kHz (park, Eindhoven)",
        "990167": "song with mimicry, high and dense ~4.5-8.5 kHz; recordist hears at least 10 species copied incl. chaffinch, kite, curlew, greenfinch, jackdaw, greylag goose (garden treetop, Skåne, Sweden)",
        "820073": "song: bursts of harmonic rattles and wheezes with quiet gaps (Rosslare Harbour, Wexford)",
        "836746": "chorus: a large group singing together in a tree, then leaving as one (Cardiff; some traffic noise)",
        "835255": "flock chatter: >100 birds foraging in an urban garden, dense overlapping calls (Triesen, Liechtenstein)",
        "723689": "alarm: repeated harsh, broadband 'tcheer' screams with a few tonal notes (old willows by a pasture, Croatia)",
        "246008": "alarm / flight calls: sharp, very short broadband clicks, given after a sparrowhawk took a fledgling (Białowieża, Poland)",
    },
})

PLATES.update({
    "starling": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsgreatbrita3goul_0216.jp2",
        "work": "John Gould, The Birds of Great Britain (London, 1862-1873), 5 vols, folio",
        "artist": "John Gould and Henry Constantine Richter",
        "volume": "III",
        "plate": "53 (BHL/List of Plates sequence; not printed on the plate)",
        "name_on_plate": "Sturnus vulgaris, Linn.",
        "gould_common_name": "Starling",
        "common_name_note": "Gould's English name from the text page and List of Plates; only the Latin name is lettered on the plate. The next plate (54) shows the young",
        "artist_credit_on_plate": "J. Gould & H. C. Richter, del. et lith.",
        "printer_on_plate": "Walter Imp.",
        "artist_died": 1902,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive birdsgreatbrita3goul)",
        "source_page_url": "https://archive.org/details/birdsgreatbrita3goul/page/n215/mode/1up",
        "source_file_url": "https://archive.org/download/birdsgreatbrita3goul/birdsgreatbrita3goul_jp2.zip/"
                           "birdsgreatbrita3goul_jp2%2Fbirdsgreatbrita3goul_0216.jp2",
        "bhl_url": "https://www.biodiversitylibrary.org/page/53040761",
        "licence": "Public domain (published 1862-1873; Gould died 1881, Richter 1902; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
