# Budgerigar (added 2026-11-30). xeno-canto (not restricted for this species) has only 7 non-ND quality A/B clips from
# Australia (all used; one C clip from Aldinga Beach, a likely escape, was dropped), plus two
# research-grade wild iNaturalist sounds (CC BY-NC). Call types from the recordists' labels plus our spectrograms
# (not checked by ear). Several clips carry rhythmic broadband pulses (~6-8 per second) whose source is unclear
# (harsh flock chatter or wing noise); see data/budgie/NOTES.md.
CATEGORY.update({
    "budgie": {
        "1095962": "warble song: fast-wobbling FM notes ~2-3.7 kHz (XC type: song; Fowlers Gap NSW)",
        "820503": "contact call: single warbled FM call ~2.7-3.7 kHz, one bird before take-off (Timber Creek NT)",
        "134241": "flock warbling and calls, dense FM chatter ~2-4 kHz (Longreach QLD; pied butcherbird in background)",
        "924266": "contact calls / short warbles ~1.8-3.5 kHz (Cosmo Newbery WA; steady insect band near 5 kHz)",
        "504279": "flight calls of passing flocks + wingbeats at a waterhole (Hale NT; a cockatiel joins the flock)",
        "754679": "foraging flock calls, then louder chatter (harsh broadband bursts) as the flock takes flight (Baldina SA; noise-reduced, HPF 250 Hz)",
        "690349": "harsh pulsed broadband bursts ~3-10 kHz (~7 per second), then contact calls ~3 kHz (Nombinnie NR NSW; bursts may be flock chatter or wing noise)",
    },
})
INAT.update({
    "budgie": {
        "1162939": "warbled contact calls ~2.5-3.5 kHz, then long series of repeated slurred notes ~2.5-4 kHz (Sturt NP, far west NSW)",
        "2221929": "flock calls: FM calls ~2.5-4 kHz under dense broadband pulses (recordist: 'so very noisy'; Ediacara SA)",
    },
})

PLATES.update({
    "budgie": dict(gould_name="Melopsittacus undulatus.", gould_common_name="Warbling Grass-Parrakeet", volume="V",
                   plate="44", ia_id="birdsAustraliav5Goul", leaf=184,
                   bhl_part="https://www.biodiversitylibrary.org/part/313276", printer="C. Hullmandel",
                   artist_credit="J. & E. Gould del."),
})
