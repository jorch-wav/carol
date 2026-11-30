# Monk parakeet (added 2026-11-30). All xeno-canto, quality A, CC BY-NC-SA 4.0 (ND skipped). Six clips from the
# native range (Argentina: Córdoba, Entre Ríos, Salta; Brazil: Rio Grande do Sul, Pantanal) and three of the feral
# Mexico City population (Iztapalapa, 2200 m; free-flying birds recorded by Manuel Grosselet). Call types from the
# recordists' labels plus our spectrograms (not checked by ear). Dropped after download: XC1001665 (labelled song,
# but the clip is dominated by other clicks and calls), XC620638 (wild mimicry of other species: interesting, but
# not the parakeet's own voice), XC369811 (steady hum band and noise), XC308348 (Santa Catarina coast, probably
# outside the native range).
CATEGORY.update({
    "monkparakeet": {
        "829481": "harsh chattering calls of several birds near their nest; pulsed harmonic stacks ~1.5-7 kHz (José de la Quintana, Córdoba)",
        "824384": "calls and flight calls: harsh pulsed 'quak' notes, harmonics ~0.8 kHz apart (El Palmar NP, Entre Ríos)",
        "620674": "chatter ('song' on XC): squawks and rasps from a colony (La Para, Mar Chiquita, Córdoba; rufous hornero behind)",
        "391507": "greeting chatter: a pair arrives at the nest, then a group of 7-8 joins and all call together (Anta, Salta)",
        "196520": "duet: rapid alternating calls of two birds, ~2-4 kHz (Passo do Lontra, Pantanal, Mato Grosso do Sul)",
        "823442": "flight calls of a passing flock (Barra do Quaraí, Rio Grande do Sul)",
        "682586": "calls of feral birds, loud harsh single calls (Iztapalapa, Mexico City, 2200 m)",
        "631973": "single loud harsh calls repeated every few seconds, feral (Iztapalapa, Mexico City)",
        "755161": "a lone feral bird feeding on a flower, giving loud harsh calls; the soft slurred notes are probably the lesser goldfinch listed behind (Iztapalapa, Mexico City)",
    },
})

# Barraband's plate in Levaillant -- not a Gould plate, so given as a full image dict like the tui's.
PLATES.update({
    "monkparakeet": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/mobot31753003742951_0152.jp2",
        "work": "François Levaillant, Histoire naturelle des perroquets (Paris: Levrault, Schoell et Cie, 1801-1805), "
                "2 vols, colour-printed engravings retouched by hand",
        "artist": "Jacques Barraband",
        "year": "1801",
        "volume": "I",
        "plate": "38 (lettered 'Pl. 38'; text heading 'Planche XXXVIII')",
        "name_on_plate": "La Perruche souris",
        "other_lettering": "'Barraband pinx.', 'De l'Imprimerie de Langlois'",
        "gould_common_name": "Mouse Parakeet",
        "artist_credit_on_plate": "Barraband pinx.",
        "printer_on_plate": "De l'Imprimerie de Langlois",
        "artist_died": 1809,
        "note": "Levaillant's only specimen was a tame, talking bird he saw alive at the Cape of Good Hope; the plate's "
                "breast is bluer than a wild bird's pale grey",
        "copy": "Harvard University, Museum of Comparative Zoology, Ernst Mayr Library copy, digitised for the Biodiversity "
                "Heritage Library (Internet Archive mobot31753003742951)",
        "source_page_url": "https://archive.org/details/mobot31753003742951/page/n151/mode/1up",
        "source_file_url": "https://archive.org/download/mobot31753003742951/mobot31753003742951_jp2.tar/"
                           "mobot31753003742951_jp2%2Fmobot31753003742951_0152.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1801; artist died 1809; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, cropped to the leaf (box 330,150,3950,5720; drops the binding and scanner background), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
