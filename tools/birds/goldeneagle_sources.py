# Golden eagle (added 2026-11-30). All xeno-canto, CC BY-NC-SA 4.0; quality A except XC341722 and XC462030 (B).
# Europe only (Sweden 4, France 2, Romania 2, Finland, Norway): no usable Americas clip exists on XC (US/Canada/Mexico
# recordings are quality C-E, faint or noisy). Call types from the recordists' labels plus our spectrograms (not by ear).
CATEGORY.update({
    "goldeneagle": {
        "860990": "alarm calls: adult female at a goat carcass calling at another female; thin up-slur to ~5.5 kHz, then "
                  "short falling notes with a harmonic stack on ~1.9 kHz (Aude, France)",
        "453324": "alarm calls: adult at a baiting site as a white-tailed eagle flew over; up-slur then falling 'kya' notes "
                  "~1.3-5 kHz (Vasterbotten, Sweden; a willow tit's buzzy calls ~3.5-5 kHz in between)",
        "449077": "adult contact call (0-33 s, low harmonic yelps on ~1.5 kHz) then a near-fledged juvenile calling on the "
                  "nest (Gotland, Sweden)",
        "341722": "calls of an adult male: rough harmonic yelps, strongest ~1.2-1.9 kHz, overtones to ~4 kHz (Ahtari, Finland)",
        "462030": "calls of a pair: the male flies in to the calling female and they mate; chirps and yelps ~1-3 kHz "
                  "(camera clicks and handling noise at the start; Kvaloya, Norway; XC quality B)",
        "605650": "flight calls of a juvenile: stacked harmonic yelps, strongest ~1.6-2.1 kHz (Var, France)",
        "504830": "female and chick in the nest: arched 'kya' notes rising to ~5 kHz, then falling harmonic notes on ~1.3 kHz "
                  "(Suceava, Romania)",
        "504831": "chick begging for food while the female guards prey the male brought: level whistled notes ~3.6-3.8 kHz "
                  "with falling tails (Suceava, Romania)",
        "449079": "begging calls of a near-fledged juvenile on the nest; adult calls at 10-12 s and 41-43 s (Gotland, Sweden)",
        "929303": "begging calls of a fledged juvenile to an adult: steep falling notes, harmonics ~1.1 kHz apart, strongest "
                  "~2-2.4 kHz (Umea, Sweden)",
    },
})

# Golden eagle plate: Audubon, The Birds of America (Havell edition), pl. 181, University of Pittsburgh scan via Commons.
PLATES.update({
    "goldeneagle": dict(image={
        "file": "plate.jpg",
        "raw_file": "raw/181_Golden_Eagle_3840px.jpg",
        "work": "John James Audubon, The Birds of America (London, 1827-1838), Havell double-elephant folio edition, 4 vols",
        "artist": "John James Audubon",
        "year": "1833 (lettered on the plate)",
        "volume": "II",
        "plate": "181 (lettered 'PLATE CLXXXI'; issued in Number 37, lettered 'No 37')",
        "name_on_plate": "Aquila chrysaetos",
        "other_lettering": "'Golden Eagle' (title), 'Female adult.', 'Northern Hare.'",
        "gould_common_name": "Golden Eagle",
        "artist_credit_on_plate": "Drawn from Nature by J. J. Audubon F.R.S. F.L.S. / "
                                  "Engraved, Printed & Coloured, by R. Havell. 1833.",
        "printer_on_plate": "R. Havell (engraved, printed and coloured, 1833)",
        "artist_died": 1851,
        "copy": "University of Pittsburgh copy (Darlington Digital Library), via Wikimedia Commons (file named '181 Goldon Eagle.jpg')",
        "source_page_url": "https://commons.wikimedia.org/wiki/File:181_Goldon_Eagle.jpg",
        "original_source_url": "https://images.library.pitt.edu/cgi-bin/i/image/image-idx?view=entry;cc=audimg;entryid=x-aud0181",
        "source_file_url": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/181_Goldon_Eagle.jpg/"
                           "3840px-181_Goldon_Eagle.jpg",
        "full_resolution_url": "https://upload.wikimedia.org/wikipedia/commons/6/6c/181_Goldon_Eagle.jpg",
        "bhl_url": None,
        "other_copies": [
            "https://commons.wikimedia.org/wiki/File:Golden_eagle_(falco_chrysaetos),_female_adult,_(with)_northern_hare_-_drawn_from_nature_by_J.J._Audubon,_F.R.S.F.L.S._;_engraved,_%26_coloured_by_R._Havell,_1833._LCCN92517328.jpg",
            "https://lccn.loc.gov/92517328",
        ],
        "licence": "Public domain (published 1833; artist died 1851; Wikimedia Commons: Public domain)",
        "processing": "Commons 3840 px rendition of the 11096x16064 scan, cropped to the trimmed sheet edge (box 158,158,3688,5408), "
                      "resized to 900 px tall (Lanczos), JPEG quality 85 (tools/make_plate.py)",
    }),
})
