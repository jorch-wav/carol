# Common loon (added 2026-11-30). All xeno-canto, Canada and USA, quality A, CC BY-NC-SA 4.0.
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "loon": {
        "1154922": "wails: long notes rising ~0.7 -> 1.1 kHz, then a higher note ~1.8-1.9 kHz (XC type: call; small lake with strong echoes; Ontario)",
        "436665": "wail: one long note ~0.75-0.9 kHz with harmonics (single adult, immature nearby; Washington)",
        "824369": "wail-like long harmonic notes ~1.3 kHz with a wavering (tremolo-like) section (XC type: call; Quebec)",
        "751279": "tremolos: wavering stacked notes, f0 ~0.75 kHz with harmonics (XC type: song; one of four resting birds calling; Quebec)",
        "189383": "tremolos during a pair's display, with splashing (Yukon)",
        "569715": "flight tremolos, three birds flying over (Minnesota)",
        "1009388": "yodel: rising introductory notes, then repeated phrases ~1.9 kHz (XC type: song; Quebec)",
        "601772": "yodels: rising intro, then repeated phrases ~1.7 kHz (XC type: call; British Columbia, 1992 cassette)",
        "659476": "night calling: yodels, wails and tremolos from one close bird (Cranberry Lake, New York)",
        "756930": "aggressive encounter: one yodel in the upright 'vulture' posture, then 14 tremolos with wing-paddling (Quebec)",
        "832712": "yodel phrases ~1.6-1.8 kHz then tremolos; at least two loons (XC type: song; New York)",
    },
})

# Loon plate: Audubon, The Birds of America (Havell edition), pl. 306, University of Pittsburgh scan via Commons.
PLATES.update({
    "loon": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/306_Great_Northern_Diver_or_Loon_3840px.jpg",
        "work": "John James Audubon, The Birds of America (London, 1827-1838), Havell double-elephant folio edition, 4 vols",
        "artist": "John James Audubon",
        "volume": "IV",
        "plate": "306 (lettered 'PLATE CCCVI'; issued in Number 62, lettered 'No. 62')",
        "name_on_plate": "Colymbus glacialis, L.",
        "other_lettering": "'Great Northern Diver or Loon' (title), 'Adult 1. Young in Winter 2.'",
        "gould_common_name": "Great Northern Diver or Loon",
        "artist_credit_on_plate": "Drawn from Nature by J. J. Audubon, F.R.S. F.L.S. / "
                                  "Engraved, Printed & Coloured, by R. Havell, 1836.",
        "printer_on_plate": "R. Havell, 1836 (engraved, printed and coloured)",
        "artist_died": 1851,
        "copy": "University of Pittsburgh copy (Darlington Digital Library), via Wikimedia Commons",
        "source_page_url": "https://commons.wikimedia.org/wiki/File:306_Great_Northern_Diver_or_Loon.jpg",
        "original_source_url": "https://images.library.pitt.edu/cgi-bin/i/image/image-idx?view=entry;cc=audimg;entryid=x-aud0306",
        "source_file_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/306_Great_Northern_Diver_or_Loon.jpg/"
                           "3840px-306_Great_Northern_Diver_or_Loon.jpg",
        "full_resolution_url": "https://upload.wikimedia.org/wikipedia/commons/e/ec/306_Great_Northern_Diver_or_Loon.jpg",
        "bhl_url": None,
        "licence": "Public domain (published 1836; artist died 1851; Wikimedia Commons: Public domain)",
        "processing": "Commons 3840 px rendition of the 15952x11088 scan (landscape sheet), cropped to the trimmed sheet edge "
                      "(box 105,105,3735,2560), resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
