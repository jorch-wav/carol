# House finch (added 2026-11-30, Mexico City batch). All xeno-canto, central Mexico (Mexico City, Estado de Mexico,
# Tlaxcala), quality A, CC BY-NC-SA 4.0, recordist Manuel Grosselet. Call types from the recordist's labels plus our
# spectrograms (not checked by ear).
CATEGORY.update({
    "housefinch": {
        "1029636": "dawn song, long bout of warbled phrases ~2.5-5 kHz (male; Tlaxcala de Xicohtencatl, Tlaxcala)",
        "466481": "song: warbled phrases of slurred notes ~3-5 kHz with high sweeps to ~10 kHz (Lomas de Bezares, Mexico City)",
        "428722": "song (male): phrases of slurred notes ~2.5-5 kHz ending in a buzzy note (Nabor Carrillo, Estado de Mexico)",
        "319439": "song: long run of warbled phrases ~2.5-4.5 kHz (Malinalco, Estado de Mexico)",
        "417550": "song, then 'cheep' calls (male): arched notes, f0 ~3-4 kHz with harmonics (Lomas de Bezares, Mexico City)",
        "306937": "'cheep' calls: arched harmonic notes, f0 ~2.5-3 kHz, partials to ~10 kHz (Lomas de Bezares, Mexico City)",
        "314416": "calls of a female-plumaged (possibly young) bird: paired harmonic notes, f0 ~3-3.5 kHz (Lomas de Bezares, Mexico City)",
        "383780": "begging calls, calls and song of a young male, wing-fluttering while it called (Lomas de Bezares, Mexico City)",
        "481875": "begging calls: rapid paired harmonic notes, f0 ~3-4 kHz (Lomas de Bezares, Mexico City)",
    },
})

# House finch plate: Cassin, Illustrations of the Birds of California, Texas... (1853-56), pl. 13, Carpodacus familiaris.
PLATES.update({
    "housefinch": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/illustrationsofb00cass_0154.jp2",
        "work": "John Cassin, Illustrations of the Birds of California, Texas, Oregon, British and Russian America "
                "(Philadelphia: J. B. Lippincott, 1853-1856; this copy issued 1862)",
        "artist": "George G. White",
        "volume": "",
        "plate": "13 (lettered 'Plate 13'; 'Cassin's Illustrations')",
        "name_on_plate": "Carpodacus familiaris (M'Call)",
        "other_lettering": "'The American House Finch' (title, in script); male and female",
        "gould_common_name": "The American House Finch",
        "artist_credit_on_plate": "Geo. G. White del. / On Stone by Wm. E. Hitchcock / Lith. Printed & Col'd by J. T. Bowen, Phil.",
        "printer_on_plate": "J. T. Bowen, Philadelphia (lithographed, printed and coloured)",
        "artist_died": 1898,
        "copy": "University of Pittsburgh Library System copy (Internet Archive illustrationsofb00cass)",
        "source_page_url": "https://archive.org/details/illustrationsofb00cass",
        "source_file_url": "https://archive.org/download/illustrationsofb00cass/illustrationsofb00cass_jp2.zip/"
                           "illustrationsofb00cass_jp2%2Fillustrationsofb00cass_0154.jp2",
        "bhl_url": None,
        "taxon_note": "Carpodacus familiaris McCall, 1852 is a synonym of the house finch (Haemorhous mexicanus frontalis); "
                      "Cassin's text calls it 'The American House-Finch'",
        "licence": "Public domain (published 1853-1856; artist died 1898; printer J. T. Bowen died 1856)",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
