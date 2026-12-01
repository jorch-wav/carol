# Eurasian collared dove (added 2026-12-01). All xeno-canto, quality A, CC BY-NC-SA 4.0 (ND, CC BY-SA, CC0 skipped).
# No quality-A clip from Mexico exists (none at all from Mexico City / central Mexico); the Mexican quality-B clips
# XC381881, XC381882 (Nuevo León) and XC1196190 (Tijuana) were downloaded and dropped (cicada bands over the coos,
# wing claps, traffic rumble), as were XC621403 (Ireland: songbird chorus over the coos) and XC891811 (Crete: a steady
# hum at the coo's own pitch). Europe and native Asia (Xinjiang) instead. Call types from the recordists' labels plus
# our spectrograms (not checked by ear).
CATEGORY.update({
    "collareddove": {
        "1142928": "song: long bouts of three-note perch-coos, nearly pure tone ~0.5-0.56 kHz (Mijas, Málaga, Spain)",
        "659767": "song: perch-coos, f0 ~0.5 kHz with a weak 2nd harmonic (Arboussols, Pyrénées-Orientales, France)",
        "635436": "song: steady perch-coo bout, f0 ~0.51 kHz (Berkel en Rodenrijs, Netherlands)",
        "890276": "song in the native Asian range: perch-coos, f0 ~0.5 kHz (Turpan Desert Botanical Garden, Xinjiang, China; "
                  "noise-reduced and high-passed at 200 Hz by the recordist)",
        "918601": "duet at the nest site: the male's perch-coos, the female answering softly from the nest (Karlshamn, Sweden; "
                  "kitchen sounds in the background)",
        "366103": "nest coos of a pair breeding on two eggs: harmonic-rich coos (f0 ~0.5-0.6 kHz, partials to ~3 kHz) and clicks "
                  "(Arnhem, Netherlands; caller not known)",
        "726673": "two harsh 'kwurr' excitement calls, then perch-coos at ~0.47 kHz (Östhammar, Uppsala, Sweden)",
        "379502": "flight call: one nasal 'kwurr', f0 ~0.6 kHz with harmonics to ~4 kHz (Lurcy-Lévis, Allier, France)",
        "840250": "flight calls: series of 'kwurr' notes, f0 ~0.55-0.75 kHz (Eindhoven, Netherlands)",
        "800788": "alarm / excitement calls: loud harmonic 'kwurr' notes, f0 ~0.6-0.75 kHz, partials to ~3.5 kHz (Mora, Dalarna, Sweden)",
        "518421": "calls: harsh 'kwurr' notes and a few soft notes (Estany d'Ivars, Catalonia, Spain; another bird's buzzy notes near 1.5 kHz)",
    },
})

# Dresser's plate: Keulemans drew the wild collared dove of Turkey/Asia under the old name Turtur risorius
# (risoria is now the domestic Barbary dove). Figure 2 (front) is this species; figure 1 is the Isabelline turtle-dove.
PLATES.update({
    "collareddove": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/historyofbirdsof17dres_0082.jp2",
        "work": "H. E. Dresser, A History of the Birds of Europe, including all the species inhabiting the Western Palaearctic "
                "Region (London: the author, 1871-1881), hand-coloured lithographs",
        "artist": "J. G. Keulemans",
        "year": "1871-1881 (vol. VII)",
        "volume": "VII",
        "plate": "464",
        "name_on_plate": "2. Collared Turtle-Dove. Turtur risorius. (with 1. Isabelline Turtle-Dove. Turtur isabellinus.)",
        "other_lettering": "'464' top left",
        "gould_common_name": "Collared Turtle-Dove",
        "artist_credit_on_plate": "J. G. Keulemans lith.",
        "printer_on_plate": "Hanhart imp.",
        "artist_died": 1912,
        "note": "figure 2, in front, is the collared dove. Dresser's Turtur risorius is the wild collared dove of Turkey, Bulgaria and "
                "southern Asia (the species later named Streptopelia decaocto); his text calls it the probable parent of the domestic "
                "turtle dove and says that in Europe proper it lived only in Turkey",
        "copy": "Smithsonian Libraries copy, digitised for the Biodiversity Heritage Library (Internet Archive historyofbirdsof17dres)",
        "source_page_url": "https://archive.org/details/historyofbirdsof17dres/page/n81/mode/1up",
        "source_file_url": "https://archive.org/download/historyofbirdsof17dres/historyofbirdsof17dres_jp2.zip/"
                           "historyofbirdsof17dres_jp2%2Fhistoryofbirdsof17dres_0082.jp2",
        "bhl_url": None,
        "bhl_note": "BHL blocks scripted access, so no BHL page id was looked up",
        "licence": "Public domain (published 1871-1881; Keulemans died 1912; BHL/IA: 'no known copyright restrictions')",
        "processing": "JP2 -> RGB, resized to 900 px tall (Lanczos), JPEG quality 85, no crop (tools/make_plate.py)",
    }),
})
