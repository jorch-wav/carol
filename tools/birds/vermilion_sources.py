# Vermilion flycatcher (added 2026-12-01). All xeno-canto, CC BY-NC-SA 4.0 (ND, CC BY-SA, CC0 skipped); quality A except
# XC383045 (quality B, the only clean clip from the State of Mexico: Ciénegas de Lerma). Mexico: State of Mexico,
# Michoacán, Oaxaca (3), Tabasco; plus Texas (2) and Arizona (3) for the dawn song, flight song and female calls.
# No clip from Mexico City itself is on xeno-canto. Call types from the recordists' labels plus our spectrograms
# (not checked by ear). Downloaded and dropped: XC181096 (Morelia fledgling calls, low signal), XC744646 (Texcoco,
# quality B, busy and noisy), XC622251 (flight song over a steady insect tone and doves), XC622959 (broadband noise
# bursts), XC782415 (Monte Albán calls, three background species; its trilled calls are covered by XC941804).
CATEGORY.update({
    "vermilion": {
        "637198": "song at 06:30: accelerating 'pit-pit-pit' notes into a rising trilled 'pidddrreee' and a short wavering end, "
                  "notes ~3-6 kHz with harmonics above (San Agustín Etla, Oaxaca)",
        "651852": "songs at dawn, repeated (San Pablo Etla, Oaxaca; other birds' buzzy notes behind)",
        "457116": "songs in the evening; the second harmonic is strong (Presa del Bosque, Zitácuaro, Michoacán; another bird's paired notes near 3.5 kHz)",
        "809466": "songs (Puerto Ceiba, Paraíso, Tabasco; a steady insect band near 6 kHz)",
        "898083": "perched song in long series, with a call (Big Bend National Park, Texas; a faint insect tone near 5 kHz)",
        "941805": "a call and two songs from a perch, male (Leslie Canyon NWR, Arizona)",
        "778478": "pre-dawn song in the dark, bursts of songs with long gaps (shortened by the recordist) (Madera Canyon area, Arizona)",
        "299101": "flight song during the display flight, with bill snaps (Falcon County Park, Starr Co., Texas)",
        "924238": "calls: sharp, upslurred 'peent' notes, ~4-5.5 kHz (Santa Cruz Xoxocotlán, Oaxaca de Juárez)",
        "383045": "calls of a female or young bird: sharp 'peent' notes, ~3.5-5.5 kHz (Ciénegas de Lerma, State of Mexico; quality B)",
        "941804": "female calls: 'peent' notes, buzzy trilled calls, bill snaps and audible wingbeats, after interacting with a male "
                  "(San Bernardino NWR, Arizona)",
    },
})

# Cassin's Illustrations, plate 18: adult and young males from Texas / New Mexico, i.e. this species as now split.
PLATES.update({
    "vermilion": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/illustrationsofb00cass_0234.jp2",
        "work": "J. Cassin, Illustrations of the Birds of California, Texas, Oregon, British and Russian America (Philadelphia: "
                "J. B. Lippincott & Co., 1862 issue; first published 1853-1856), hand-coloured lithographs",
        "artist": "W. E. Hitchcock (on stone)",
        "year": "1853-1856 (this copy: 1862 issue)",
        "volume": None,
        "plate": "18",
        "name_on_plate": "Pyrocephalus rubineus. (Bodd.) - 'The Crowned Flycatcher'",
        "other_lettering": "'Cassin's Illustrations' top left, 'Plate 18' top right",
        "gould_common_name": "The Crowned Flycatcher (Cassin's text: The Scarlet-crowned Flycatcher)",
        "artist_credit_on_plate": "On Stone by Wm. E. Hitchcock",
        "printer_on_plate": "Lith. Printed & Col'd by J. T. Bowen, Phila.",
        "artist_died": None,
        "note": "adult male (top) and young male; Cassin figured birds from Texas and New Mexico, which belong to the vermilion "
                "flycatcher (Pyrocephalus obscurus) since the 2016 split of P. rubinus. Hitchcock's dates are not known to us; the "
                "plate was drawn before 1856, so its artist died well over 70 years ago",
        "copy": "University of Pittsburgh Library System copy (Internet Archive illustrationsofb00cass)",
        "source_page_url": "https://archive.org/details/illustrationsofb00cass/page/n233/mode/1up",
        "source_file_url": "https://archive.org/download/illustrationsofb00cass/illustrationsofb00cass_jp2.zip/"
                           "illustrationsofb00cass_jp2%2Fillustrationsofb00cass_0234.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1853-1856, reissued 1862)",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
