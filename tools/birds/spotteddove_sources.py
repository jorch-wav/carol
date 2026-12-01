# Spotted dove (added 2026-12-01, Melbourne batch). All xeno-canto, CC BY-NC-SA 4.0 (ND skipped). Ten clips from the
# native range of the eastern forms that were brought to Melbourne (chinensis: Shanghai, Zhejiang, Hong Kong; tigrina:
# Bangkok, Vientiane), all quality A, plus one quality-B suburban Melbourne clip (Coburg). Call types from the
# recordists' labels plus our spectrograms (not checked by ear). XC804383 (other birds over the coos), XC1197935
# (Yulara NT; loud insects) and XC1055105 (Brighton, Melbourne; traffic, very faint bird) were dropped.
CATEGORY.update({
    "spotteddove": {
        "1002930": "dawn song: 'coo-coo-croo' phrases, two short arched notes then a rough falling 'croo', f0 ~0.5-0.65 kHz, harmonics to ~2 kHz (Tianlin, Shanghai)",
        "879489": "song: steady 'coo-coo-croo' phrases ~0.6-0.75 kHz (Pak Sha O, Hong Kong; recordist's low-pass at 1.5 kHz)",
        "879491": "song from a village roof: phrases ~0.55-0.75 kHz with rich harmonics, a second bird alternating (Pak Sha O, Hong Kong; low-pass 1.5 kHz)",
        "877987": "song: coos ~0.6-0.9 kHz, two arched notes, a buzzy 'croo' and a short final note (Haiyan, Zhejiang)",
        "1054704": "song: 'coo-coo-croo' ~0.5-0.75 kHz, harmonics to ~1.5 kHz (Bang Sue, Bangkok, Thailand)",
        "681920": "song: phrases of two arched notes ~0.75-0.8 kHz and two short lower notes (Phou Phanang, Vientiane, Laos)",
        "186558": "coos labelled 'call': one bird answered by another (Coburg, Melbourne suburbs, Victoria; quality B, broadband noise)",
        "875469": "fast song: quick runs of short phrases ~0.65-0.75 kHz; XC type 'song, wing beats' (Tianlin, Shanghai)",
        "999942": "soft phrases labelled 'call': an arched note then short falling notes ~0.6-0.85 kHz, long bout (Shanghai Botanical Garden)",
        "839569": "phrases labelled 'call': short, rough coos ~0.55-0.65 kHz (Outer Ring Forest Belt, Minhang, Shanghai)",
        "877988": "short bout labelled 'call': clear arched 'coo' then a harmonic 'croo' ~0.6-0.75 kHz (Haiyan, Zhejiang)",
    },
})

# Knip's plate in Temminck's Les Pigeons -- not a Gould plate, so given as a full image dict like the tui's.
PLATES.update({
    "spotteddove": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/pigeons00temm_0251.jp2",
        "work": "C. J. Temminck & Pauline Knip (née de Courcelles), Les Pigeons, vol. I (Paris, 1808-1811), folio, "
                "coloured plates after Mme Knip's paintings",
        "artist": "Pauline Knip (née de Courcelles)",
        "year": "1808-1811",
        "volume": "I",
        "plate": "XLIII (43; engraved top right)",
        "name_on_plate": None,
        "other_lettering": "no printed title; a later owner's pencil note 'Colombe à Nuque Écai[llée]' (cut off at the edge) and '55'",
        "gould_common_name": "Colombe à nuque perlée (Temminck's text: Columba tigrina)",
        "artist_credit_on_plate": None,
        "printer_on_plate": None,
        "artist_died": 1851,
        "note": "Temminck named this bird Columba tigrina here and lumped Sonnerat's 'Tourterelle grise de la Chine' "
                "with it; his specimens came from China, Bengal, Java, Timor and Batavia. It shows the eastern spotted "
                "dove (the tigrina/chinensis forms the Australian birds descend from). One bird on a lichen-covered stump.",
        "copy": "Harvard University, Museum of Comparative Zoology, Ernst Mayr Library copy, digitised for the "
                "Biodiversity Heritage Library (Internet Archive pigeons00temm)",
        "source_page_url": "https://archive.org/details/pigeons00temm/page/n250/mode/1up",
        "source_file_url": "https://archive.org/download/pigeons00temm/pigeons00temm_jp2.zip/"
                           "pigeons00temm_jp2%2Fpigeons00temm_0251.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1808-1811; artist died 1851; BHL/IA: 'no longer under copyright protection')",
        "processing": "JP2 -> RGB, cropped to the page (70,80,2290,3400) to drop the binding, resized to 900 px tall "
                      "(Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
