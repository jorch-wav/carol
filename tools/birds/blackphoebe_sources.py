# Black phoebe (added 2026-12-01). All xeno-canto, quality A, CC BY-NC-SA 4.0 (ND, CC BY-SA, CC0 skipped). Mexico 6:
# State of Mexico (Sierra Morelos park, Toluca), Morelos, Oaxaca (3), Sinaloa; plus California (3) and Arizona (dawn
# song). No clip from Mexico City itself is on xeno-canto. Call types from the recordists' labels plus our
# spectrograms (not checked by ear). Downloaded and dropped: XC391570 (Tuxtla Gutiérrez 'peek' calls, high noise
# floor) and XC277742 (Arcata pre-dawn roost calls and song, iPhone recording with strong hiss and low rumble).
CATEGORY.update({
    "blackphoebe": {
        "754227": "song from a treetop: alternating burry 'tee-hee' / 'tee-hoo' phrases, notes ~4.5-7.5 kHz "
                  "(Parque Sierra Morelos, Toluca, State of Mexico)",
        "559241": "song: arched two-part phrases ~4-6 kHz, harmonics above (Los Mochis, Sinaloa; a faint steady insect tone near 4.4 kHz)",
        "1002899": "song: long, fast series of alternating phrases (Sand Creek Rd, Colusa County, California)",
        "875440": "song very close to a nest before laying (Folsom Lake State Park, California; another bird's low trills behind)",
        "486800": "song, then slower phrases and calls (Tijuana River Valley, San Diego, California)",
        "632219": "dawn song before sunrise: very long, fast bout of alternating phrases (Portal, Arizona; interval shortened by the "
                  "recordist; other birds lower down)",
        "665525": "calls: series of sharp, downslurred 'tsip' notes, ~6 to 3.5 kHz with a harmonic (Minas, San Miguel Tilquiápam, Oaxaca)",
        "840765": "calls given while flying out after insects: 'tsip' notes with a buzzy tail (Güendulain, Oaxaca)",
        "1084262": "calls: long series of 'tsip' notes (Santiago Ixtaltepec, Teotitlán del Valle, Oaxaca)",
        "325494": "begging calls of two juveniles (thin buzzy notes ~5-6 kHz) and an adult's calls (Mazatepec, Morelos)",
    },
})

# Main plate: Audubon octavo edition (single species); extra plate in plates/: the Havell plate it was reduced from.
PLATES.update({
    "blackphoebe": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/NYPL_b13559627-108317_rocky_mountain_flycatcher.tiff",
        "work": "J. J. Audubon, The Birds of America, from Drawings made in the United States and their Territories (octavo "
                "edition; New York: J. J. Audubon / Philadelphia: J. B. Chevalier, 1840-1844), hand-coloured lithographs",
        "artist": "John James Audubon",
        "year": "1840",
        "volume": "I",
        "plate": "60 (part No. 12)",
        "name_on_plate": "Rocky Mountain Flycatcher. (Swamp Oak. Quercus Aquatica.) Male",
        "other_lettering": "'No. 12' top left, 'Pl. 60' top right",
        "gould_common_name": "Rocky Mountain Flycatcher",
        "artist_credit_on_plate": "Drawn from Nature by J. J. Audubon F.R.S. F.L.S.",
        "printer_on_plate": "Lith'd Printed & Col'd by J. T. Bowen, Philad'a",
        "artist_died": 1851,
        "note": "Audubon's Rocky Mountain Flycatcher (Muscicapa / Tyrannula nigricans) is the black phoebe; the octavo plate is "
                "reduced from Havell pl. 434 fig. 6 (see plates/)",
        "copy": "New York Public Library, General Research Division (NYPL image ID 108317, catalogue b13559627), via Wikimedia Commons",
        "source_page_url": "https://digitalcollections.nypl.org/items/510d47d9-725a-a3d9-e040-e00a18064a99",
        "source_file_url": "https://commons.wikimedia.org/wiki/File:Rocky_Mountain_Flycatcher,_male._(Swamp_Oak._Quercus_Aquatica.)_(NYPL_b13559627-108317).tiff",
        "bhl_url": None,
        "bhl_note": "not a BHL scan",
        "licence": "Public domain (published 1840; Audubon died 1851; Wikimedia Commons: PD-old / PD-scan)",
        "processing": "TIFF -> RGB, cropped to the plate page (box 200,280,2220,3580; drops the facing text page, book edge and colour "
                      "chart), resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
