# Noisy miner (added 2026-12-01, Melbourne batch). All xeno-canto, south-eastern Australia (4 of the 10 clips from Melbourne's
# suburbs and the Dandenongs; one mobbing clip from Brisbane), quality A, CC BY-NC-SA 4.0. Call types from the recordists' labels plus our spectrograms
# (not checked by ear).
CATEGORY.update({
    "noisyminer": {
        "1173624": "calls: fast up-sweeps from ~2 kHz with harmonics to ~9 kHz, several birds (Birdsland Reserve, Belgrave Heights, Victoria)",
        "1054929": "calls: sharp up-sweeps from ~2 kHz with harmonics, a burst of harsh chatter mid-clip (Brighton, Bayside, Melbourne)",
        "387136": "calls: three birds calling together, rapid up-sweeps ~2-3 kHz with harmonics to ~7 kHz (Wombeyan, NSW; high-passed by the recordist)",
        "1173008": "calls: bursts of rising harmonic up-sweeps, f0 ~1-1.5 kHz with partials to ~9 kHz, several birds; faint steady tones from another source at 27-31 s (Triabunna, eastern Tasmania; ssp. leachi)",
        "1069593": "alarm/scold notes: four arched harmonic notes, f0 ~0.6 -> 1.25 -> 0.6 kHz with partials to ~9 kHz (Black Mountain, Canberra)",
        "740464": "mobbing chorus: a family group alarm-calling at a predator on the ground, dense pulsed 'churr' stack on ~1.1 kHz (Happy Valley, Adelaide, SA; high-pass and notch filtered by the recordist)",
        "560843": "mobbing calls: a small flock mobbing together, dense arched harmonic notes on ~1.1 kHz with partials to ~9 kHz (Aspley, Brisbane, Queensland)",
        "937183": "fledgling begging: rising chips ~2.5 -> 3.4 kHz repeated about twice a second, with adult calls (Ferntree Gully, Knox, Melbourne)",
        "290092": "dawn song: series of harmonic notes ~2.8 and ~2.3 kHz before sunrise; recordist says 'possibly' noisy miner (Carrum Downs, Melbourne)",
        "355030": "dawn chorus: repeated 3-note phrases ~2.6-2.9 kHz among other birds, New Holland honeyeater audible (Earlwood, Sydney)",
    },
})

# Noisy miner plate: Gould, The Birds of Australia vol. IV pl. 76, lettered "Myzantha garrula: Vig. & Horsf."
# (BHL part 313204, confirmed through Crossref DOI 10.5962/p.313204 'Myzantha garrula, Garrulous Honey-eater, [Pl. 76]').
PLATES.update({
    "noisyminer": dict(gould_name="Myzantha garrula: Vig. & Horsf.", gould_common_name="Garrulous Honey-eater", volume="IV",
                       plate="76", ia_id="birdsAustraliav4Goul", leaf=316,
                       bhl_part="https://www.biodiversitylibrary.org/part/313204", printer="C. Hullmandel"),
})
