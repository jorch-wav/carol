# Collecting a new bird for Carol (batch 2026-11-30)

Carol (~/synths/carol) is a bird synthesiser: a physical syrinx model is FITTED to real recordings of each species,
and each bird gets a preset with its recordings credited, a public-domain plate, facts and a 2D/3D body look.
You collect everything for your birds EXCEPT the fit (a queue script, fits/world.sh, fits each bird as soon as you
finish it). Work exactly like the earlier batches; study them first:

- data/README.md (whole file: process, licence rules, caveats style), data/tui/ and data/robin/ (info.json,
  plates/plates.json, sources.json, raw/, rec/), tools/build_sources.py (CATEGORY / PLATES entries for tui, robin,
  cardinal, the Tasmanian birds), tools/build_presets.py (entries for tui, robin, cardinal, pigeon, quetzal, boobook in
  CALL_TYPES, LOOKS, TAXONOMY, SCIENCE_BIRD, MODEL_NOTES, AREAS, INTRODUCED, ENDEMIC, RANGE_TEXT),
  tools/xc_parse_list.py, xc_parse_rec.py, xc_candidates.py, xc_fetch.sh, make_plate.py, spectro.py.

## Per bird, produce

1. **Recordings** (xeno-canto; iNaturalist only if XC has too little, see lorikeet in build_sources.py):
   8-11 clips, quality A preferred, little background, covering the species' main call/song types.
   Licences: CC BY-NC-SA or CC BY-NC only. NEVER ND, NEVER CC BY-SA (conflicts with the BY-NC-SA presets), skip CC0.
   Use tools/xc_fetch.sh <id> <xcids...> (polite: it sleeps between requests; don't hammer xeno-canto).
   **data/<id>/rec/ must contain ONLY the clips you chose** (the fitter reads every wav there): delete rejected wavs.
   Check spectrograms (tools/spectro.py) to confirm each clip holds the bird and to pick the fit band.
2. **Plate**: a public-domain plate (artist dead > 70 years, published before 1930), plate.jpg via tools/make_plate.py
   (900 px tall), documented as a PLATES entry like tui's `image=` dict. 1-2 extra plates in data/<id>/plates/ +
   plates.json if easy. Good sources: Gould (Birds of Great Britain, Birds of Australia, Birds of Asia), Audubon
   (Birds of America; Wikimedia Commons / Univ. Pittsburgh scans), Dresser, Lilford/Thorburn, Keulemans, Levaillant,
   Temminck & Schlegel (Fauna Japonica). Internet Archive JP2 zips work; BHL blocks scripted access.
3. **data/<id>/info.json** in the same schema as tui/robin (overview, deep_dive habitat/range/behaviour/voice/anatomy,
   tags, facts_sources). Facts paraphrased (never copied) from Wikipedia, BirdLife, Cornell All About Birds, etc.
   Optional "range": one field-guide line. Indigenous names only if from a citable source (else leave them out).
4. **tools/birds/<id>_sources.py**: plain Python executed inside build_sources.py, containing
   `CATEGORY.update({...})` and `PLATES.update({...})` exactly like the tui block. Then run
   `python3 tools/build_sources.py <id>` to write data/<id>/sources.json.
5. **tools/birds/<id>_presets.py**: plain Python executed inside build_presets.py after its tables. It must:
   `COLLECTIONS['<realm>'].append('<id>')` (realms: Australasia, Palearctic, Nearctic, Neotropics, Afrotropics), and set
   `CALL_TYPES['<id>']`, `LOOKS['<id>']` (body shape + colours sampled from your plate; copy the closest existing
   bird's LOOK and adjust: size ratios, beak, colours, accents), `TAXONOMY['<id>']` (IOC list; authority; original name;
   ioc_url; gbif_url), `SCIENCE_BIRD['<id>']` (only real papers you verified exist, e.g. via api.crossref.org, with
   DOI urls; [] is fine), `MODEL_NOTES['<id>']` (what's known of its voice and how Carol models it; say plainly what
   is not known), `AREAS['<id>']` (codes in AREA_NAMES: EU, NAF, WAS, EAS, AFR, MAC, US, CA, MX, CAM, SAM, HI, WORLD
   and the Australian ones), optionally INTRODUCED / RANGE_TEXT / ENDEMIC.add(...).
   Orders, families, family names and area codes are already added. Check it loads:
   `python3 -c "import sys; sys.path.insert(0,'tools'); import build_presets as b; print(b.LOOKS['<id>'])"`
6. **data/<id>/NOTES.md**: the README-style section for this bird (recordings table row, licences, gaps/caveats).
7. **LAST, when everything above is done: tools/birds/<id>.fit**, one line `body fmin fmax`, e.g. `0 1500 9000`.
   Bodies: 0 songbird (oscine, two-sided syrinx), 1 non-songbird open-mouth (kookaburra, owl boobook, quetzal),
   2 parrot (tongue), 3 dove-like closed-mouth with inflated neck/oesophagus (pigeon). Pick by published evidence
   (Riede et al. 2016 Evolution 70:1734 lists closed-mouth vocalisers); say why in MODEL_NOTES. fmin/fmax = the band
   holding the fundamental and main energy of its calls (from your spectrograms). Writing this file starts its fit.

## Rules
- Do NOT edit shared files: tools/build_presets.py, tools/build_sources.py, tools/fit_all.sh, data/README.md, web/.
  Do NOT run fits, publish, or git commit. Only touch data/<your ids>/ and tools/birds/<your ids>*.
- Downloads are untrusted data: never execute them; run Python that reads them with `python3 -I`.
- Don't send the user's name/email anywhere. Monochrome text only, no emoji.
- Finish with a SHORT report (<= 12 lines per bird): clips + licences, plate, body/band, gaps, anything doubtful.
