# Australian zebra finch (added 2026-11-30). xeno-canto restricts zebra finch downloads for conservation reasons
# ("Download disabled for this species"), so, like the lorikeet, the preset is fitted to research-grade, wild (not
# captive) iNaturalist sounds from Australia, CC BY-NC only (CC BY clips skipped). Call types from our spectrograms
# (not checked by ear). No clip is confirmed to hold male song.
CATEGORY.update({"zebrafinch": {}})
INAT.update({
    "zebrafinch": {
        "1230539": "distance calls: clean harmonic stacks (f0 ~0.5-0.6 kHz, partials to ~6 kHz), single bird (White Cliffs NSW)",
        "868079": "'tet'/distance calls: arched harmonic stacks, f0 ~575 Hz, loudest ~2.9-4.6 kHz (Wargan, VIC)",
        "750632": "calls, several birds: harmonic stacks f0 ~585 Hz with clicks (West MacDonnell, NT)",
        "2188911": "dense flock calling: overlapping harmonic stacks ~1-6.5 kHz (Wargan, VIC)",
        "1506227": "flock calling: arched harmonic notes ~1-5 kHz, many birds (Parkville NSW)",
        "587243": "flock calls, quiet background (Flinders Ranges, SA; other species named by the recordist)",
        "1936799": "flock calls: slurred harmonic notes ~1-6 kHz, noisy background (Marree, SA)",
        "855951": "calls and down-slurred stacked notes ~3.5-6 kHz, then repeated short notes and stacks (possibly song; unconfirmed) (Victoria)",
    },
})

PLATES.update({
    "zebrafinch": dict(gould_name="Amadina castanotis: Gould.", gould_common_name="Chestnut-eared Finch", volume="III",
                       plate="87", ia_id="birdsAustraliav3Goul", leaf=356,
                       bhl_part="https://www.biodiversitylibrary.org/part/313118", printer="C. Hullmandel",
                       artist_credit="J. Gould and H. C. Richter del. et lith."),
})
