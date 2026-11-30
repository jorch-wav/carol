# Pied currawong (added 2026-12-01, city batch). All xeno-canto, eastern Australia (Brisbane, Melbourne, Armidale,
# Rockhampton, Victorian and NSW forest, Lord Howe Island), quality A, CC BY-NC-SA 4.0. Call types from the
# recordists' labels plus our spectrograms (not checked by ear).
CATEGORY.update({
    "piedcurrawong": {
        "1173908": "song: ringing 'curra-wong' phrases, harmonic stacks f0 ~0.8 kHz with the 2nd harmonic ~1.6 kHz loudest (Devils River, Murrindindi Shire, Victoria; faint insect/bird tone ~6.5 kHz)",
        "871215": "song, two birds (XC type: duet, song): short ringing harmonic phrases ~0.8 + 1.6 kHz (Maroondah Reservoir, Healesville, Victoria)",
        "832717": "song: harsh ringing phrases ~1.2-2.1 kHz in a suburban park, traffic behind (Coburg, Melbourne; little wattlebird in background)",
        "754208": "song, male, Lord Howe Island ssp. crissalis: clear notes ~0.65 + 1.25 kHz (Stevens Reserve; noise-reduced by the recordist)",
        "831892": "whistle (XC type: subsong): pure rising-falling 'wheeo' wolf-whistle, ~1 -> 2.75 -> 1.6 kHz (Carindale, Brisbane)",
        "512990": "arched whistles from several birds answering each other (XC type: flight call, song), loud partial ~1 -> 2.6 kHz (Mount Archer, Rockhampton, Queensland)",
        "580877": "calls: harmonic pre-roost calls at dusk ~1.2-2.4 kHz (Chermside Hills Reserve, Brisbane; noisy miner in background)",
        "793886": "winter flock call: fast rattling series of harmonic notes ~1.9-2 kHz (Armidale, NSW)",
        "541270": "group calling: a flock of currawongs calling together, dense overlapping notes ~1.5-3.4 kHz (Aspley, Brisbane; Australasian figbird in background)",
        "357123": "begging calls of a juvenile: harsh broadband notes ~1.4-5 kHz (Abercrombie River, NSW)",
    },
})

# Gould's plate. The plate is lettered "Strepera graculina: Less."; Gould's text page heads it "Pied Crow-Shrike"
# (the BHL/Crossref part title says "Great Crow-Shrike"). BHL part id verified via its DOI 10.5962/p.312969.
PLATES.update({
    "piedcurrawong": dict(gould_name="Strepera graculina: Less.", gould_common_name="Pied Crow-Shrike", volume="II",
                          plate="42", ia_id="birdsAustraliav2Goul", leaf=176,
                          bhl_part="https://www.biodiversitylibrary.org/part/312969", printer="C. Hullmandel"),
})
