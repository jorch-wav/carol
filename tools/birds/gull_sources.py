# European herring gull (added 2026-11-30). All xeno-canto, western Europe (France, Ireland, UK), quality A,
# CC BY-NC-SA 4.0. Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "gull": {
        "412743": "long calls, adult (XC: call, song, long call; harmonic stacks, f0 ~1-1.4 kHz, overtones to ~6 kHz; Le Touquet)",
        "412742": "long calls, adult (same recordist and site as XC412743; series of arched harmonic notes)",
        "1032692": "long-call bouts, adult (XC type: song; dense harmonic notes ~1.1-2.9 kHz, Donville-les-Bains, Normandy)",
        "798407": "normal and long calls ('Normal and long call.'; Tacumshin, Wexford; faint low rumble)",
        "804195": "alarm 'ha-ha-ha' series from a nesting adult (repeated arched harmonic notes, f0 ~1.2-1.4 kHz; Glénan islands)",
        "804205": "alarm calls from a nesting adult, with softer chuckling notes (Glénan islands)",
        "483098": "repeated 'kyow' calls from a rooftop nest site (unedited; f0 ~1.1-1.4 kHz; Isles of Scilly)",
        "1150087": "call series, single bird (down-slurred harmonic notes; Finistere, Brittany)",
        "1025218": "flight calls, bird flying over a housing estate (sparse; Cork)",
        "845875": "begging calls of a juvenile (first-year; thin, high notes ~3-4.5 kHz; West Mersea, Essex)",
    },
})

# Plate: Gould, The Birds of Great Britain vol. V (1873), Herring Gull (BHL part 'Herring-Gull [Pl. 59]'),
# printed sideways on the leaf and rotated upright. Extra plate (Birds of Europe, 1837) in data/gull/plates/.
PLATES.update({
    "gull": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/birdsgreatbrita5goul_0244.jp2",
        "work": "John Gould, The Birds of Great Britain (London, 1862-1873), 5 vols, folio",
        "artist": "John Gould and Henry Constantine Richter",
        "year": "1873 (vol. V)",
        "volume": "V",
        "plate": "59 (BHL part title 'Herring-Gull, Laurus argentatus [Pl. 59]'; not printed on the plate)",
        "name_on_plate": "Larus argentatus, Brunn.",
        "gould_common_name": "Herring Gull",
        "common_name_note": "Gould's English name from the text page heading; only the Latin name is lettered on the plate",
        "artist_credit_on_plate": "no credit line visible on this copy (the plate is printed sideways); "
                                  "the series' plates are by J. Gould & H. C. Richter",
        "printer_on_plate": "not visible on this copy",
        "artist_died": 1902,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive birdsgreatbrita5goul)",
        "source_page_url": "https://archive.org/details/birdsgreatbrita5goul/page/n243/mode/1up",
        "source_file_url": "https://archive.org/download/birdsgreatbrita5goul/birdsgreatbrita5goul_jp2.zip/"
                           "birdsgreatbrita5goul_jp2%2Fbirdsgreatbrita5goul_0244.jp2",
        "bhl_url": "https://www.biodiversitylibrary.org/part/324103",
        "bhl_doi": "10.5962/p.324103",
        "licence": "Public domain (published 1873; Gould died 1881, Richter 1902; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, rotated 90 degrees clockwise (printed sideways), resized to 900 px tall (Lanczos), "
                      "JPEG quality 85, no crop (tools/make_plate.py --rotate=-90)",
    }),
})
