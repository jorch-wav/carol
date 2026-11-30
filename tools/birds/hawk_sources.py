# Red-tailed hawk (added 2026-11-30). All xeno-canto, USA/Canada/Mexico, quality A, CC BY-NC-SA 3.0/4.0.
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "hawk": {
        "973856": "screams: two in flight, rough down-slurred tone ~2-2.9 kHz with partials (wintering dark-rufous adult, ssp. calurus; Arizona)",
        "914680": "screams: two in flight, about 20 m away; rasping tone ~2.3-3 kHz with close side-bands, fading to ~0.5-1.2 kHz (Nevada)",
        "577037": "screams: one perched, two in flight (Tijuana River Valley, California)",
        "565424": "screams: adult perched with two juveniles (Jamul, California; faint insect tick ~3.6 kHz)",
        "373822": "screams of a pair, one perched, one flying (XC type: call, song; British Columbia; other birds faint in background)",
        "483974": "three screams, last one in flight (Tijuana River Valley, California; faint background)",
        "173875": "two flight screams (Hollenbeck Canyon, California)",
        "809879": "alarm screams: adult circling over recently fledged young, noisy broadband (~2.5-10 kHz; 'slightly hoarse'; Nevada)",
        "1090861": "series of short harmonic notes ~2.6 kHz with partials (XC type: song; Salinas, California)",
        "141540": "calls of two birds perched together: short harmonic chips ~2.5-4 kHz, not screams (Lost Maples, Texas; XC CC BY-NC-SA 3.0)",
        "819407": "begging calls + flight calls: repeated harmonic notes ~3.4 kHz (Oaxaca, Mexico)",
    },
})

# Red-tailed hawk plate: Audubon, The Birds of America (Havell edition), pl. 51, University of Pittsburgh scan via Commons.
PLATES.update({
    "hawk": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/51_Red-tailed_Hawk_3840px.jpg",
        "work": "John James Audubon, The Birds of America (London, 1827-1838), Havell double-elephant folio edition, 4 vols",
        "artist": "John James Audubon",
        "volume": "I",
        "plate": "51 (lettered 'PLATE LI'; issued in Number 11, lettered 'No. 11')",
        "name_on_plate": "Falco borealis, Gmel.",
        "other_lettering": "'Red-tailed Hawk' (title), 'Male 1. Female 2.', 'American Hare Lepus americanus'",
        "gould_common_name": "Red-tailed Hawk",
        "artist_credit_on_plate": "Drawn from Nature & Published by John J. Audubon, F.R.S. F.L.S. / "
                                  "Engraved, Printed, & Coloured, by R. Havell.",
        "printer_on_plate": "R. Havell (engraved, printed and coloured; no date lettered)",
        "artist_died": 1851,
        "copy": "University of Pittsburgh copy (Darlington Digital Library), via Wikimedia Commons",
        "source_page_url": "https://commons.wikimedia.org/wiki/File:51_Red-tailed_Hawk.jpg",
        "original_source_url": "https://images.library.pitt.edu/cgi-bin/i/image/image-idx?view=entry;cc=audimg;entryid=x-aud0051",
        "source_file_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/51_Red-tailed_Hawk.jpg/"
                           "3840px-51_Red-tailed_Hawk.jpg",
        "full_resolution_url": "https://upload.wikimedia.org/wikipedia/commons/a/a8/51_Red-tailed_Hawk.jpg",
        "bhl_url": None,
        "licence": "Public domain (published 1827-1838; artist died 1851; Wikimedia Commons: Public domain)",
        "processing": "Commons 3840 px rendition of the 11168x16104 scan, cropped to the trimmed sheet edge (box 175,165,3650,5355), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
