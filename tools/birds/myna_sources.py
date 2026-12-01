# Common myna (added 2026-12-01, city batch). All xeno-canto, CC BY-NC-SA 4.0. Nine clips from its native range
# (India, Nepal; 7 quality A, 2 quality B) and one quality-A clip from introduced Sydney birds. Call types from the
# recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "myna": {
        "1189835": "song: dense run of gurgles, clicks and harmonic notes, most energy ~2.1-5 kHz (Ranibari Community Forest, Kathmandu, Nepal)",
        "464285": "song: repeated gurgling phrases ~2-3.2 kHz (Pune, Maharashtra; rose-ringed parakeet in background)",
        "577887": "song: bursts of chattering, gurgling notes ~0.5-5.6 kHz (Kothrud, Pune, suburban; quality B)",
        "1094485": "song/chatter, single bird in a fig tree: clicks, gurgles and rising whistles ~2.3-5.9 kHz (XC type: uncertain; Pong Wetland, Himachal Pradesh; large-billed crow in background)",
        "1094486": "chatter of two birds in a fig tree, long varied bouts ~1.6-5.8 kHz (XC type: uncertain; Pong Wetland, Himachal Pradesh; jungle babbler in background)",
        "816619": "two birds calling to each other in the rain: gurgling harmonic notes ~1.4-3.5 kHz (XC type: uncertain; city, among buildings, Bengaluru, Karnataka)",
        "187036": "calls: tonal whistled notes, descending ~2.9 -> 2 kHz and rising, with harmonics to ~6 kHz (Durgapur, West Bengal)",
        "331552": "alarm calls: harsh broadband rasps ~2-5 kHz (Deepnagar power station, Bhusawal, Maharashtra; steady ticking in background)",
        "651854": "pre-roost chorus: 30-50 birds calling at a communal roost in a eucalyptus grove, ~2-4 kHz (Rann Riders, Dasada, near the Little Rann of Kutch, Gujarat; quality B)",
        "331569": "calls of introduced birds: low gurgles (f0 ~0.6 kHz), whistles and harsh notes ~1-3 kHz (Earlwood, Sydney, Australia)",
    },
})

# Main plate: J. G. Keulemans in W. V. Legge, A History of the Birds of Ceylon (1878-80), pl. XXIX, the Sri Lankan
# form of the common myna (then Acridotheres melanosternus, now A. tristis melanosternus) with the Sri Lanka hill myna.
PLATES.update({
    "myna": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/historyofbirdsof02legg_0060.jp2",
        "work": "W. Vincent Legge, A History of the Birds of Ceylon (London: the author, 1878-1880), quarto, issued in parts",
        "artist": "John Gerrard Keulemans",
        "volume": "II (Internet Archive volume; Legge's list of plates places it to face p. 670)",
        "plate": "XXIX (from Legge's List of Plates; unnumbered on the plate)",
        "name_on_plate": "Eulabes ptilogenys. Acridotheres melanosternus.",
        "gould_common_name": "Common Myna (Legge's Ceylon form, A. tristis melanosternus)",
        "other_species_on_plate": "Eulabes ptilogenys, the Sri Lanka hill myna (Gracula ptilogenys), left; the common myna is the brown bird on the right",
        "artist_credit_on_plate": "monogram 'JGK' (J. G. Keulemans) on the stone; scale '4/5'; no lettered credit line",
        "printer_on_plate": "none lettered",
        "artist_died": 1912,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive historyofbirdsof02legg)",
        "source_page_url": "https://archive.org/details/historyofbirdsof02legg/page/n59/mode/1up",
        "source_file_url": "https://archive.org/download/historyofbirdsof02legg/historyofbirdsof02legg_jp2.zip/historyofbirdsof02legg_jp2%2Fhistoryofbirdsof02legg_0060.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1878-1880; artist died 1912; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
