# Magpie-lark (added 2026-12-01, Melbourne batch). All xeno-canto, CC BY-NC-SA (4.0; XC115519 3.0). Four of the nine clips
# are from Victoria (East Melbourne, Parkville, Cape Otway, Lake Fyans), the rest from Sydney, the Adelaide Hills/Adelaide
# and Brisbane. Few clean non-ND clips exist (53 of the 68 quality-A clips are ND), so three are quality B.
# Call types from the recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "magpielark": {
        "953174": "duet ('song'): two alternating note types, a level harmonic note with main energy ~2.6-4.2 kHz and a wavy slurred note ~2.3-3.5 kHz, about two notes a second (Lake Fyans, Grampians, Victoria)",
        "288170": "duet (quality B): a pair calling next to a wetland, paired notes ~2.7-4.3 kHz alternating; high noise floor below 2 kHz (Parkville, Melbourne)",
        "572289": "short duet ('song'): six paired notes ~2.5-4.5 kHz (Aspley, Brisbane, Queensland)",
        "935425": "calls near a nest being built: 'pee-wee'-type notes, a level whistle at ~2.2 kHz with a buzzy band of sidebands to ~8 kHz (Cape Otway, Victoria)",
        "187500": "calls (quality B): a male calling while feeding on a lawn, three double notes ~3-4.5 kHz; high noise floor (East Melbourne)",
        "1176847": "calls: a run of nine identical notes, main energy ~4.2 kHz (Centennial Park, Sydney)",
        "492088": "calls from a rooftop: five notes with main energy ~4.2 kHz and a low lead-in at ~0.6-0.9 kHz; noise-reduced and high-passed at 300 Hz by the recordist (Littlehampton, Adelaide Hills, SA)",
        "522740": "alarm(?) calls: three loud notes, main energy ~4.4 kHz, from a bird leaving its perch as the recordist approached; steady insect ticking at ~4.5 kHz in the background (Aspley, Brisbane, Queensland)",
        "115519": "begging calls (quality B): harsh broadband begging bursts from one bird and calls from another, three birds on power lines (Athelstone, Adelaide, SA)",
    },
})

# Magpie-lark plate: Gould, The Birds of Australia vol. II pl. 54, lettered "Grallina Australis." (Pied Grallina;
# BHL part 312981, confirmed through Crossref DOI 10.5962/p.312981 'Grallina Australis, Pied Grallina, [Pl. 54]').
# Male above, female on the mud nest.
PLATES.update({
    "magpielark": dict(gould_name="Grallina Australis.", gould_common_name="Pied Grallina", volume="II", plate="54",
                       ia_id="birdsAustraliav2Goul", leaf=224, bhl_part="https://www.biodiversitylibrary.org/part/312981",
                       printer="C. Hullmandel"),
})
