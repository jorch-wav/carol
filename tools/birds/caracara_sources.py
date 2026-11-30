# Crested caracara (added 2026-11-30). All xeno-canto, CC BY-NC-SA 4.0; quality A except XC910987, XC460777, XC177275,
# XC568420 (B). All from the northern population (ssp. cheriway, once the species Northern Crested Caracara): Mexico 4,
# USA (Florida) 4, Venezuela, Colombia. Call types from the recordists' labels plus our spectrograms (not by ear).
CATEGORY.update({
    "caracara": {
        "379558": "rattle calls: bursts of harsh broadband pulses ~0.6-7 kHz, strongest ~0.7 and ~2.5-3.5 kHz (Brevard Co., Florida)",
        "1184611": "rattle calls: six-pulse bursts, energy ~1-5 kHz (San Juan Guelavia, Oaxaca, Mexico; a great kiskadee and "
                   "groove-billed ani call in the background)",
        "502291": "rattles and harsh calls in a brief, strong interaction between two birds in flight (Alamos, Sonora, Mexico; "
                  "other birds faint in the background)",
        "910987": "rattle calls: pulsed bursts strongest ~2-3.5 kHz (Soledad Etla, Oaxaca, Mexico; XC quality B)",
        "460777": "rattles of a pair attempting to mate: dense pulse trains strongest ~3.2 kHz (Orlando Wetlands, Florida; XC B)",
        "288252": "rattles of two birds perched on cacti, the last call from one in flight (amplified, mic clicks removed by "
                  "the recordist; Cerro Saroche, Lara, Venezuela; XC type: song)",
        "177275": "harsh calls and rattles, aggressive towards vultures at an armadillo carcass (Viera Wetlands, Florida; "
                  "grackle, mockingbird and black vulture in the background; XC quality B)",
        "1187040": "call series: low falling notes ~1.8 kHz alternating with quick stacked notes near 5 kHz (Olaya, Antioquia, "
                   "Colombia; XC type: song)",
        "361501": "begging calls of unseen nestlings in a palm, adult perched above: thin level notes ~2.8-3.1 kHz with an "
                  "overtone near 6 kHz (Kissimmee Prairie, Florida)",
        "568420": "begging calls of a juvenile: thin notes ~3.1-3.6 kHz (San Agustin Etla, Oaxaca, Mexico; steady background "
                  "hum; XC quality B)",
    },
})

# Plate: Audubon, The Birds of America (Havell edition), pl. 161 'Brasilian Caracara Eagle', University of Pittsburgh
# scan via Commons. Audubon knew the bird from Florida (the northern population); lettered Polyborus vulgaris.
PLATES.update({
    "caracara": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/161_Brasilian_Caracara_Eagle_3840px.jpg",
        "work": "John James Audubon, The Birds of America (London, 1827-1838), Havell double-elephant folio edition, 4 vols",
        "artist": "John James Audubon",
        "year": "1833 (lettered on the plate)",
        "volume": "II",
        "plate": "161 (lettered 'PLATE CLXI'; issued in Number 33, lettered 'No 33')",
        "name_on_plate": "Polyborus vulgaris",
        "other_lettering": "'Brasilian Caracara Eagle' (title)",
        "gould_common_name": "Brasilian Caracara Eagle",
        "common_name_note": "Audubon's English name; he knew the bird from Florida (northern population)",
        "artist_credit_on_plate": "Drawn from Nature by J. J. Audubon F.R.S. F.L.S. / "
                                  "Engraved, Printed & Coloured by R. Havell, London, 1833.",
        "printer_on_plate": "R. Havell, London (engraved, printed and coloured, 1833)",
        "artist_died": 1851,
        "copy": "University of Pittsburgh copy (Darlington Digital Library), via Wikimedia Commons",
        "source_page_url": "https://commons.wikimedia.org/wiki/File:161_Brasilian_Caracara_Eagle.jpg",
        "original_source_url": "https://images.library.pitt.edu/cgi-bin/i/image/image-idx?view=entry;cc=audimg;entryid=x-aud0161",
        "source_file_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/161_Brasilian_Caracara_Eagle.jpg/"
                           "3840px-161_Brasilian_Caracara_Eagle.jpg",
        "full_resolution_url": "https://upload.wikimedia.org/wikipedia/commons/3/35/161_Brasilian_Caracara_Eagle.jpg",
        "bhl_url": None,
        "other_copies": ["https://commons.wikimedia.org/wiki/File:Caracara_cheriway_by_Audubon.jpg"],
        "licence": "Public domain (published 1833; artist died 1851; Wikimedia Commons: Public domain)",
        "processing": "Commons 3840 px rendition of the 11096x16008 scan, cropped to the trimmed sheet edge (box 145,160,3668,5392), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
