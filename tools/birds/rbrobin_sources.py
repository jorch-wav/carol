# Rufous-backed robin / thrush (added 2026-11-30, Mexico City batch). All xeno-canto, Mexico (Mexico City 5, Oaxaca 2,
# Colima, Sonora 2), quality A, CC BY-NC-SA 4.0. Call types from the recordists' labels plus our spectrograms (not
# checked by ear). The Mexico City birds probably descend from escaped cage birds (outside the original range).
CATEGORY.update({
    "rbrobin": {
        "314225": "song: short warbled phrases ~1.7-3.4 kHz with high thin notes to ~10 kHz (Lomas de Bezares, Mexico City)",
        "575697": "song, long bout: low warbled phrases ~1.6-2.8 kHz (Lomas de Bezares, Mexico City; blue mockingbird listed in the background)",
        "649586": "song (male): a few phrases incl. a looping note ~2-8 kHz (Coyoacan, Mexico City)",
        "419033": "song: phrases ~1.8-2.8 kHz spaced by pauses (Alvaro Obregon, Mexico City; house sparrow in the background)",
        "317537": "song: warbled phrases ~1.7-3.4 kHz (Colima city, Colima; native range)",
        "802544": "song: rich phrases ~1.8-3.2 kHz with harmonic notes and down-sweeps (Santa Cruz Huatulco, Oaxaca coast; native range)",
        "779499": "plaintive whistle calls 'teeeuu': down-slurred tones ~3 -> 2.3 kHz with harmonics (Magdalena Contreras, Mexico City)",
        "910222": "plaintive whistle calls: down-slurred tones ~2.9 -> 2.2 kHz with harmonics to ~8 kHz (San Pablo Etla, Oaxaca)",
        "755630": "alarm calls of an adult with fledglings nearby: short down-slurs ~3.5 -> 2 kHz (Alamos, Sonora; native range)",
        "448316": "flight call 'ssi': a single thin rising-then-level note ~6-8 kHz, bird not seen (Alamos, Sonora)",
    },
})

# Rufous-backed robin plate: Keulemans, Godman & Salvin, Biologia Centrali-Americana, Aves, vol. IV (plates), Tab. 3.
PLATES.update({
    "rbrobin": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/mobotbca_03_04_00_n18.jpg",
        "work": "F. D. Godman & O. Salvin (eds.), Biologia Centrali-Americana: Aves (London: R. H. Porter / Dulau & Co., "
                "1879-1904), vol. IV (plates)",
        "artist": "John Gerrard Keulemans",
        "volume": "IV",
        "plate": "3 (lettered 'Aves Tab. 3', 'Biol. Centr.-Am.'; fig. 1)",
        "name_on_plate": "Fig. 1 Turdus flavirostris. Fig. 2 Melanoptila glabrirostris",
        "gould_common_name": "Rufous-backed Robin (lettered Turdus flavirostris)",
        "other_species_on_plate": "fig. 2 black catbird (Melanoptila glabrirostris)",
        "artist_credit_on_plate": "J. G. Keulemans lith. / M. & N. Hanhart imp.",
        "printer_on_plate": "M. & N. Hanhart",
        "artist_died": 1912,
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive mobotbca_03_04_00)",
        "source_page_url": "https://archive.org/details/mobotbca_03_04_00/page/n18/mode/1up",
        "source_file_url": "https://archive.org/download/mobotbca_03_04_00/page/n18.jpg",
        "commons_url": "https://commons.wikimedia.org/wiki/File:Turdus_rufopalliatus_-_Melanoptila_glabrirostris_-_Biologia_Centrali-Americana.jpg",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "taxon_note": "Turdus flavirostris Swainson is a synonym of Turdus rufopalliatus Lafresnaye, 1840 (identification as on Wikimedia Commons)",
        "licence": "Public domain (published 1879-1904; artist died 1912; BHL/IA: 'no longer under copyright protection')",
        "processing": "IA page image (3648x5907) cropped above the colour bar (box 0,0,3648,4720), resized to 900 px tall "
                      "(Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
