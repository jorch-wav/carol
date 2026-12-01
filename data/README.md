# Carol source data

Collected 2026-11-17: four Australian birds, then four Birds of the World (cardinal, robin, pigeon, quetzal). Each `data/<id>/` has:

- `rec/XC<id>.wav` - recordings, mono 44.1 kHz 16-bit (converted from `raw/XC<id>.mp3`)
- `plate.jpg` - public-domain plate (John Gould; Audubon for the cardinal), 900 px tall, JPEG q85 (from `raw/*.jp2`)
- `info.json` - overview, habitat, range, behaviour, voice, anatomy, Indigenous names, tags, sources
- `sources.json` - full metadata for every recording, the plate and the fact sources
- `raw/` - original downloads (mp3, XC recording pages, JP2 scans). Untrusted data; nothing in it is executed.

Helper scripts live in `../tools/` (`xc_parse_list.py`, `xc_parse_rec.py`, `xc_fetch.sh`, `make_plate.py`, `build_sources.py`).

## Recordings (all xeno-canto, Australia, quality A unless noted, all CC BY-NC-SA)

| bird | count | ids |
|---|---|---|
| magpie | 9 | 1069711, 217874, 729284 (carolling); 383930, 1041375, 1163888, 1169115 (solo song/warble); 826873, 1170181 (calls) |
| kookaburra | 10 | 371518, 620165 (B), 1169858 (laugh chorus); 817868, 1188306 (laugh duet); 464406 (B), 611558, 1104895 (single bird); 716894, 937218 (unspecified calls) |
| wattlebird | 10 | 1062583, 1163878, 935428, 1135593, 612413, 577691, 1072282 (calls); 935870, 935871, 672982 (song) |
| rosella | 10 | 1050086, 1069586, 1072331, 1072332 (song, probably piping whistles); 1173944, 1166584, 354603, 839934, 935328, 935511 (calls / flight call) |

Licence: all are CC BY-NC-SA (4.0). Using them in Carol means credit (`attribution` field in sources.json), non-commercial use, and sharing derived data/presets under the same licence. ND licences were filtered out before download. CC0 files were skipped too, since they weren't on the allowed list.

## Plates

From John Gould, *The Birds of Australia* (1840-48), Smithsonian Libraries copy scanned for BHL (Internet Archive `birdsAustraliav{2,4,5}Goul`), public domain. All four are lettered "J. Gould and H. C. Richter del et lith."

- magpie: Vol. II pl. 46, *Gymnorhina tibicen*, Piping Crow-Shrike
- kookaburra: Vol. II pl. 18, *Dacelo gigantea*, Great Brown Kingfisher
- wattlebird: Vol. IV pl. 55, *Anthochaera carunculata*, Wattled Honey-eater
- rosella: Vol. V pl. 23, *Platycercus pennantii*, Pennant's Parrakeet

## Gaps and caveats

- **Call types weren't checked by listening.** `carol_category` is our grouping, based on the recordist's XC sound type and remarks. Check by ear before fitting:
  - magpie: no clip is labelled "whistled song", so solo songs stand in for it.
  - kookaburra: no clip is explicitly labelled "kook"/"kooa". XC716894 and XC937218 are unlabelled calls that might contain them.
  - wattlebird: "chock" and "cackle" aren't named in the XC labels, so they're assumed inside the "call" clips. The whistles are assumed inside the "song" clips.
  - rosella: "song" probably means piping whistles. Chattering isn't explicitly labelled.
- Some clips list another bird in the background. Most were noise-reduced by the recordist (see `remarks`). XC729284 (magpie) has a crimson rosella in the background.
- **Wattlebird:** only 19 non-ND quality A/B Australian recordings existed (3-75 s), so the choice was limited.
- **Rosella:** clips come from crimson populations only. Yellow and Adelaide rosella areas (Murray River, Adelaide) were excluded.
- **BHL links:** the BHL site blocks scripted access. Part URLs come from BHL/BioStor search records. Kookaburra (part/312945) and rosella (part/313255) were inferred from their BHL DOIs 10.5962/p.312945 and 10.5962/p.313255. The Internet Archive scan links are verified.
- **Indigenous names:** only from cited sources (Noongar Boodjar profiles, SE Arnhem Land profiles, and the Gamilaraay/Yuwaalaraay/Yuwaalayaay ALA list). No source was found for the crimson rosella, so its list is empty. Noongar profile content is (c) Noongar Boodjar Language Cultural Aboriginal Corporation. Cite the names only, and seek permission before wider use.
- **Anatomy:** the anatomy text is general for the bird's group (songbird, kingfisher, parrot), not from species-specific syrinx studies. The exception is the kookaburra, where Wikipedia describes its two-source tracheo-bronchial syrinx. Parrot claims come from Wikipedia, a 2022 UT Austin abstract (Muhammad) and Beckers et al. 2004 (via the press release).
- Fact text is paraphrased from Wikipedia (CC BY-SA), BirdLife Australia profiles and ALA. It isn't copied.

## Birds of the World (added 2026-11-17)

| bird | count | plate |
|---|---|---|
| cardinal | 10 (song, chips, alarm; US/Canada) | J. J. Audubon, *The Birds of America* (Havell), pl. 159 "Cardinal Grosbeak", Univ. of Pittsburgh scan via Wikimedia Commons |
| robin | 11 (spring + autumn song, tic, tsee; UK/Europe) | Gould, *The Birds of Great Britain* vol. II pl. 48 |
| pigeon | 10 (coos, nest calls, alarm; feral + wild) | Gould, *The Birds of Great Britain* vol. IV, "Rock-Pigeon" |
| quetzal | 10 (song, calls; some quality B, few quality-A clips exist) | Gould, *A Monograph of the Trogonidae*, 2nd ed., part III (1875) |

Licences: all CC BY-NC-SA (3.0 or 4.0) except robin XC1141104 (CC BY-NC 4.0). CC BY-SA was excluded, since it can't be combined with BY-NC-SA in one preset. Call types again come from the recordists' labels, not checked by ear. No species-specific syrinx study exists for the robin or the quetzal; the quetzal (a trogon) is modelled as an open-mouth non-songbird (Riede et al. 2016).

## More Australian birds (added 2026-11-18)

| bird | count | source | plate (Gould, *The Birds of Australia*) |
|---|---|---|---|
| lyrebird | 11 (mimetic song, territorial song, alarm) | xeno-canto | vol. III pl. 14, *Menura superba* |
| butcherbird | 10 (song, duets, piping, calls) | xeno-canto (one CC0) | vol. II pl. 49, *Cracticus nigrogularis* |
| whipbird | 10 (whip-crack, duets, grunts) | xeno-canto | vol. III pl. 15, *Psophodes crepitans* |
| bellminer | 10 (tinks) | xeno-canto | vol. IV pl. 80, lettered *Myzantha viridis* (Gould's text: *M. melanophrys*) |
| cockatoo | 10 (screech, flight, alarm, begging) | xeno-canto | vol. V pl. 1, *Cacatua galerita* |
| lorikeet | 10 (screech, chatter) | **iNaturalist** (CC BY-NC, one CC BY, one CC0) | vol. V pl. 48, *Trichoglossus Swainsonii* |
| curlew | 10 (wails, alarm) | xeno-canto | vol. VI pl. 5, *Oedicnemus grallarius* (printed sideways; rotated) |
| boobook | 10 (boo-book, bray, begging) | xeno-canto | vol. I pl. 32, *Athene boobook* |

xeno-canto restricts rainbow lorikeet recordings for conservation reasons (trapping), so its clips were not used; the
lorikeet preset is fitted to research-grade iNaturalist sounds from Australia instead (files `rec/INAT<id>.wav`,
API records in `raw/INAT<id>.json`; coordinates are not copied). Call types again come from the recordists' labels
plus spectrograms, not listening.

## Victorian birds (added 2026-11-21)

| bird | recordings | plate (Gould, *The Birds of Australia*) |
|---|---|---|
| helmeted | 10 — **yellow-tufted honeyeater** (8 iNaturalist CC BY-NC from Victoria, 2 xeno-canto from NSW): no public recordings of the helmeted honeyeater (*L. m. cassidix*) exist, so the preset is the species, named "Yellow-tufted honeyeater" | Supplement (1851-69) pl. 39, *Ptilotis cassidix* |
| fairywren | 10 (reel songs, family calls, alarm) | vol. III pl. 18, *Malurus cyaneus* |
| shrikethrush | 10 (songs, calls) | vol. II pl. 74, *Colluricincla harmonica* |
| whistler | 10 (songs with whip-crack, calls; 3 from Tasmania) | vol. II pl. 64, *Pachycephala gutturalis* |
| raven | 10 (calls, flight calls, subsong, begging) | vol. IV pl. 18, *Corvus coronoides* (no plate of the little raven exists: described 1912) |
| wagtail | 11 (songs, rattles) | vol. II pl. 86, *Rhipidura motacilloides* |
| frogmouth | 11 ('oom' series, huff, alarm, begging) | vol. II pl. 4, *Podargus Cuvieri* |
| galah | 10 (contact/flight calls, screech, alarm, begging) | vol. V pl. 4, *Cacatua Eos* |
| gangang | 10 ('creaky gate' calls, alarm) | vol. V pl. 14, *Callocephalon galeatum* |
| blackcockatoo | 10 (wails, flight screeches, shriek, begging) | vol. V pl. 11, *Calyptorhynchus funereus* |

All xeno-canto clips CC BY-NC-SA 3.0/4.0; the iNaturalist ones CC BY-NC. Every bird also has 1-2 extra plates in
`<bird>/plates/` (Mathews/Grønvold, Greene/Lydon, Shaw & Nodder...), each documented in its `plates.json`.
Frogmouth: whether it calls with the bill closed is undocumented; the open-mouth model also fitted better (87% vs 85%).

## Tūī (added 2026-11-22)

| bird | count | ids | plate |
|---|---|---|---|
| tui | 11 | 958028, 1169417, 1177577, 214591, 321682 (full song); 562526, 842647, 845168, 853667 (bell notes / bell phrases); 1166774, 853670 (chatter / fight calls) | J. G. Keulemans in W. L. Buller, *A History of the Birds of New Zealand*, 2nd ed. (1888), vol. I, pl. X, *Prosthemadera novæ zealandiæ* (Naturalis copy, IA `historybirdsnew1bull`); extra plate in `tui/plates/`: Keulemans' plate from the 1st ed. (1873), NHM London copy (IA `NHM243352`) |

All xeno-canto, mainland New Zealand, quality A, CC BY-NC-SA 4.0 (recordists Ken George, Meena Haribal, Johannes Fischer,
Arne Thelin, Daniel Hinckley). Both plates are public domain (Keulemans died 1912).

- **Chatham Island tūī excluded.** xeno-canto lists Chatham birds (ssp. *chathamensis*) under the same country; XC927458
  and XC956332 were downloaded as candidates, found to be from the Chathams, and dropped.
- **No alarm call.** The only clips labelled "alarm call" are a Chatham bird and a noisy quality-B clip with bellbird and
  whitehead. XC853670 (two tūī fighting) is the nearest aggressive call; the flight "scream" at hawks is missing.
- **Call types weren't checked by listening.** XC845168 and XC853667 are labelled "call" on XC but are repeated bell
  phrases. Some broadband bursts in XC1177577 could be wing whirr (adults have a notched 8th primary that whirrs).
- **Two voices:** XC853667 holds two steady tones (~1.08 and ~1.48 kHz) at once, consistent with the two syrinx sides
  sounding together, but no tūī syrinx study was found to confirm it.
- **1873 plate:** the Smithsonian scan of the 1st edition (IA `historyofbirdsof00bull`) lacks the early plates; the NHM
  copy has it between pp. 86-87. BHL blocks scripted access, so `bhl_url` is empty for both plates.
- **Māori names:** tūī and kōkō (NZ Birds Online, Te Aka Māori Dictionary); Buller (1888) adds 'Pi-tui'/'Pikari' for the
  young. Te Ara refused scripted access, so it isn't cited.
- Facts paraphrased from Wikipedia (CC BY-SA), NZ Birds Online, DOC, Hill & Ji (2014, *Notornis*) and Buller (1888).

## Tasmania (added 2026-11-23)

Four Tasmanian endemics. All xeno-canto, Tasmania (incl. King Island), CC BY-NC-SA 4.0 or CC BY-NC 4.0 (Erin Harris's
ARU clips); ND, CC BY-SA and CC0 were skipped. None of the four species is restricted on xeno-canto.

| bird | count | ids | plate (Gould, *The Birds of Australia*) |
|---|---|---|---|
| currawong (black currawong) | 10 | 826854, 362989, 864547 (ringing calls); 1088805, 716075 (group calling); 1188397, 1188398, 1188442, 1168489 (song / dawn song, ARU); 972179 (crooning at a trail camera) | vol. II pl. 43, *Strepera fuliginosa*, Sooty Crow-Shrike |
| greenrosella (green rosella) | 11 | 1188363, 1188307, 1188310 (piping whistles, King Island); 572344, 893950, 496488, 567415, 345665 (calls); 495655, 1188390 (flight calls); 571183 (foraging chatter) | vol. V pl. 24, *Platycercus flaviventris*, Yellow-bellied Parrakeet; extra plate: Barraband in Levaillant, *Histoire naturelle des perroquets* (1801) pl. 80 |
| duskyrobin (dusky robin) | 8 | 565016, 565012, 565010, 495749 (song); 830799, 496703, 496494, 496495 (calls; 3 are quality B) | vol. III pl. 8, *Petroica fusca*, Dusky Robin |
| yellowwattlebird (yellow wattlebird) | 10 | 826887, 1088808, 1088806, 1038591, 1188464, 1188453 (harsh coughs); 571169, 362982 ('chock'/'kuk' calls); 716177, 748760 (song) | vol. IV pl. 54, *Anthochaera inauris* (List of Plates: Great Wattled Honey-eater); extra plate: Broinowski vol. IV pl. XXVII (same as the red wattlebird's) |

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms.
  Many clips are labelled 'call, song' or 'dawn song' on XC; for the wattlebird all of them are coughs.
- **Dusky robin: only 8 clips.** Every quality A/B clip from Bruny Island is ND-licensed; the rest are C/D. The song is
  well covered (three long Devonport bouts), calls less so. XC495749 holds higher, varied notes (3.6-4.6 kHz) unlike
  the other songs; no background species is listed, but it should be checked.
- **Green rosella:** the three piping-whistle clips are all King Island birds (ssp. *brownii*, vulnerable) from one
  ARU in the Pegarah forest; the mainland clips are calls only. XC572344: bird unseen ("pretty certain" of the ID).
- **Currawong:** 4 of 10 clips come from one recordist's ARUs (Steppes/Lagoon of Islands); XC864547 has road rumble
  below 0.5 kHz. XC972179 is an unusual soft crooning the recordist has rarely heard.
- **Yellow wattlebird:** XC362983 was downloaded and dropped (busy background, half its energy above 8 kHz), replaced by
  XC1188453. XC748760 was noise-reduced and high-passed at 400 Hz by the recordist.
- **BHL links** are the Gould part pages, confirmed through Crossref titles of DOIs 10.5962/p.312970, p.313256,
  p.313039 and p.313182. Internet Archive leaves verified by eye (plate lettering).
- **Indigenous (palawa kani) names:** none cited; no citable source was found for any of the four.
- **Anatomy** is group-level (songbird/parrot); no species-specific syrinx study exists for any of them.
- Facts paraphrased from Wikipedia (CC BY-SA), the Australian Museum, the Australian Faunal Directory, BirdLife
  International, the IOC list and Gould's text.

## Birds of the world, batch 2 (added 2026-11-30)

Sixteen birds collected in parallel; each one's entries live in `../tools/birds/<id>_sources.py` and `<id>_presets.py`
(executed by build_sources.py / build_presets.py), its fit band in `<id>.fit`. Licence rules as above: CC BY-NC-SA or
CC BY-NC only (no ND, no BY-SA, no CC0). Call types from recordists' labels plus spectrograms, not checked by ear.

### Common nightingale (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| nightingale | 11 | 1192280, 1154133, 1146834, 1141464 (song); 1142090 (crescendo whistles + song); 760864 (night song); 939042 (two males counter-singing); 770394, 800482, 793029 (calls: 'hweet', 'heed', whistle + crackle); 828786 (raspy 'krrr' alarm + 'tek') | Gould, *The Birds of Great Britain* vol. II pl. 56, *Luscinia philomela* (IA `birdsgreatbrita2goul` leaf 228; BHL part 323870); extra plate in `plates/`: J. & E. Gould, *The Birds of Europe* vol. II pl. 116 (IA `birdsEuropeIIGoul` leaf 276) |

All xeno-canto, Europe (Spain 2, France 4 incl. Corsica, Poland, Austria, Hungary, United Kingdom 2), quality A,
CC BY-NC-SA 4.0 (recordists Esperanza Poveda, Arjun Dutta, Grzegorz Lorek, Pablo Guillemaud, Clement Bruneau,
Hazel Reeves, Michel Veldt, Stanislas Wroza). ND, CC BY-SA and CC0 were not used. Both plates are public domain.

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms.
  'Hweet', 'heed' and 'krrr' are the recordists' or field-guide names; XC800482 is labelled "oriental 'heed' call".
- **Dropped after download:** XC1011172 (a steady ~4.5 kHz tone, probably electrical or insect, runs through the whole
  clip, and the recordist did not see the bird), XC1040913 (3.9 s 'trrrr' call, mostly one broadband burst; the same
  call type is in XC793029 and XC828786), XC1144987 (busy background).
- **XC1154133** was high-passed and noise-reduced by the recordist. XC828786 is a migrant at Cap Gris-Nez in September,
  so it holds calls only. XC939042 has two males, so two voices overlap in places.
- **Night song:** only XC760864 (UK, 80 min before sunrise) is explicitly a night recording; the others are day or
  dawn song. The crescendo whistles are clearest in XC1142090; XC1146834 has the low repeated 'chook' notes.
- **No sub-species check:** all clips are from the range of the nominate subspecies *L. m. megarhynchos*; the paler
  eastern birds (*golzii*, *africana*) are not represented.
- **Anatomy** is group-level (songbird); no nightingale-specific syrinx study was found.
- Facts paraphrased from Wikipedia (CC BY-SA), the RSPB, Brumm (2004), Kipper et al. (2006) and the IOC list.

### Common blackbird (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| blackbird | 10 | 982612, 811628, 1099328, 1165101, 1150997 (song); 1074719, 1085620, 1193767 ('chink' calls); 1156194 (alarm chatter); 1050351 (song + thin 'seee' alarm) | Gould, *The Birds of Great Britain* vol. II pl. 37, *Merula vulgaris* (IA `birdsgreatbrita2goul` leaf 152; BHL part 323851); extra plate in `plates/`: J. & E. Gould, *The Birds of Europe* vol. II pl. 72, "Black-Ouzel or Blackbird" (IA `birdsEuropeIIGoul` leaf 100) |

All xeno-canto, Europe (UK 2, Ireland, Sweden, France 3 incl. Corsica, Spain 2, Germany), quality A, CC BY-NC-SA 4.0
(recordists Will Scott, Paul Driver, Lars Edenius, Zsombor Károlyi, Clement Bruneau, Paul Kelly, Adrien Peillon,
Lars Lachmann, João Ferreira Tomás). ND, CC BY-SA and CC0 were not used. Both plates are public domain.
IOC English name: Eurasian Blackbird.

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms.
  No clip is explicitly labelled 'chook' or 'pook'; low 'tuk' notes are in XC1193767 and the clicky chatter of
  XC1156194. The 'seee' alarm (XC1050351) is mixed with song, and a robin sings in the background.
- **Dropped after download:** XC1196722, XC1153210, XC1142413, XC1107338 (songs listed with no background species, but
  the spectrograms show other birds or strong reverberation), XC1194463 (chinks in a high noise floor; XC1074719 is
  cleaner), XC1189984 (3 s nocturnal flight call, faint).
- Many clean blackbird songs on xeno-canto are CC BY-NC (David Darrell-Lambert, Olivier Swift); none were needed.
- XC1193767 comes from a mixed roost with redwings and song thrushes; the recordist attributes the calls to one blackbird.
- **Anatomy** is group-level (songbird); no blackbird-specific syrinx study was found.
- Facts paraphrased from Wikipedia (CC BY-SA), the RSPB, Dabelsteen (1984), Nemeth & Brumm (2009) and the IOC list.

### Common cuckoo (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| cuckoo | 10 | 1102212, 830613, 802661 (male 'cuck-oo'); 831573 (three-note song); 916983, 916984, 421042, 801807 (female bubbling call); 1151786 (male excitement calls); 1151785 (male alarm, calls, song) | Gould, *The Birds of Great Britain* vol. III pl. 67, *Cuculus canorus* (IA `birdsgreatbrita3goul` leaf 266; BHL part 323954); extra plates in `plates/`: Gould & Hart, BoGB vol. III pl. 68 (young cuckoo ejecting its nest-mates), and J. & E. Gould, *The Birds of Europe* vol. III pl. 240 (IA `birdsEuropeIIIGoul` leaf 374) |

All xeno-canto, Europe (Hungary, France 2, Sweden 3, Germany, UK, Finland 2), CC BY-NC-SA 4.0 (recordists Garai József,
Jack Berteau, Pichard Olivier, Lars Edenius, Esperanza Poveda, Sonnenburg, Huw Lloyd, Aku Kalliomäki). Quality A
except XC801807 and XC916984 (B): clean female recordings are scarce, and most labelled female bubbling clips on
xeno-canto are short quality-B clips. ND, CC BY-SA (e.g. XC1143461) and CC0 were not used. All plates public domain.

- **Body choice (open-mouth, body 1):** evidence is split. Meshcheryagina & Opaev (2021, *Avian Research* 12:10)
  describe the male giving the first note with the beak open and the second with it closed, with an enlarged throat;
  Riede et al. (2016, Table S3) code *C. canorus* as open-mouth only (117 g). The female's harmonic-rich bubbling
  call is open-mouth in character. We followed Riede et al., as for the boobook. The dove model (body 3) might suit the
  "oo" note alone; it was not tried.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms.
  The female call is in 4 clips; in XC421042 and XC916984 a male sings too.
- **Background:** XC1102212 and XC831573 have other songbirds above about 1.5 kHz (the cuckoo itself is below 1.4 kHz);
  XC802661 lists a mistle thrush. The fit band (400-3500 Hz) keeps most of that out, but not all.
- **Dropped after download:** XC994520 (recordist low-passed at 1 kHz, which removes the harmonics), XC240968 (faint
  calls in a loud chorus), XC570802 (4 s, noisy), XC609684 ('aggression' calls barely above low-frequency noise).
- **No gruff 'gowk'/'wah-wah' growl clip and no chick begging call** were included.
- Facts paraphrased from Wikipedia (CC BY-SA), the RSPB, Meshcheryagina & Opaev (2021), Riede et al. (2016), Davies et
  al. (1998) and the IOC list.

### Tawny owl (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| tawnyowl | 10 | 1163713, 1069938, 1060302 (male hoot); 1195653, 1189421, 1082907 (duets, 'twit-twoo'; 1082907 a pair at the nest); 1197720, 1189424, 1183230 ('ke-wick'); 1080086 ('ke-wick' + quavering notes) | Gould, *The Birds of Great Britain* vol. I pl. 29, *Syrnium aluco* (IA `birdsgreatbrita1goul` leaf 268; BHL part 323808); extra plate in `plates/`: J. & E. Gould, *The Birds of Europe* vol. I pl. 47, "Tawny or Wood Owl" (IA `birdsEuropeIGoul` leaf 214) |

All xeno-canto, Europe (Sweden 2, Portugal, Spain, France 2, Finland, Germany, UK 2), quality A, CC BY-NC-SA 4.0
(recordists Zsombor Károlyi, Nelson Conceição, Jacobo Ramil Millarengo, Thierry Thomas, Tahvo Repo, Tom Gibson,
Manuela Heiden, Per Folkesson, Mark Plummer). ND, CC BY-SA, CC BY (e.g. XC982285) and CC0 were not used. Both plates
are public domain.

- **Body choice (open-mouth, body 1):** no study shows whether tawny owls hoot with the beak closed. Riede et al.
  (2016, Table S3) code all five owls they checked (barred, great horned, burrowing, barn, Eurasian scops) as
  open-mouth; the boobook preset made the same choice. The hoot (650-860 Hz, near-pure) is low and tonal enough that
  the dove model (body 3) could be worth comparing.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. The
  'ke-wick' is usually a female call; the sex is not given for XC1189424, XC1183230 and XC1080086.
- **Dropped after download:** XC1193822 (hoots barely above a high noise floor), XC1011561 (wind/handling bursts).
- XC1082907 is 8 min long and recorded within 10 m of a nest; most of its energy is 'ke-wick' calls and soft pulsed
  hoots. No juvenile begging calls were included.
- **Anatomy:** owl syrinx from Miller (1934, North American owls); nothing species-specific for *S. aluco*.
- Facts paraphrased from Wikipedia (CC BY-SA), the RSPB, Galeotti & Pavan (1991), Appleby & Redpath (1997),
  Redpath et al. (2000), Miller (1934), Riede et al. (2016) and the IOC list.

### European herring gull (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| gull | 10 | 412743, 412742, 1032692, 798407 (long calls); 804195, 804205 (alarm 'ha-ha-ha'); 483098, 1150087 (calls, 'kyow'); 1025218 (flight calls); 845875 (juvenile begging) | Gould, *The Birds of Great Britain* vol. V (1873) pl. 59, *Larus argentatus* (IA `birdsgreatbrita5goul`, printed sideways, rotated); extra plate in `gull/plates/`: J. & E. Gould, *The Birds of Europe* vol. V (1837) pl. 434 (IA `birdsEuropeVGoul`) |

All xeno-canto, quality A, CC BY-NC-SA 4.0, western Europe only (France 6, Ireland 2, UK 2; recordists Stanislas Wroza,
Lionel Frederic, Paul Kelly, Sven Normant, Ashley Fisher, Clement Bruneau, Colm Philpott, David Bissett). No ND, CC BY-SA
or CC0 clips. Both plates are public domain (Gould died 1881, Richter 1902, Elizabeth Gould 1841).

- **Species limits.** IOC (v15.1) splits the American herring gull (*L. smithsonianus*) and the Vega gull (*L. vegae*)
  from *L. argentatus*, so the preset is the European herring gull and only European recordings were used. xeno-canto
  already files them under "European Herring Gull".
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. XC labels
  the long call "song" (XC1032692) or "call, song, long call" (Wroza). No clip is labelled "mew"; the courtship mew
  may or may not be among the long-call or call clips.
- **Dropped:** XC518969 (faint, noisy), XC282194 (Poland; dense background with a great black-backed gull) and XC1194349
  (colony din) were downloaded and rejected; their mp3/html stay in `raw/`, their wavs were deleted.
- XC1025218 (flight calls) is sparse: a few calls in 38 s. XC798407 has a faint low rumble.
- **Fit band:** adult calls are harmonic stacks with the fundamental at ~1-1.5 kHz and overtones to ~4-6 kHz; the
  juvenile begging notes sit at ~3-4.5 kHz. Band chosen 700-5000 Hz, open-mouth non-songbird body (1).
- **Plate credit:** the BGB plate is printed sideways and no artist/printer line is visible on this copy; the series is
  by Gould & H. C. Richter. BHL part 324103 confirmed through Crossref (DOI 10.5962/p.324103 'Herring-Gull ... [Pl. 59]').
- **Anatomy** is group-level (Charadriiformes, tracheobronchial syrinx); no herring-gull syrinx study was found.
- Facts paraphrased from Wikipedia (CC BY-SA), the RSPB, the IOC list and Tinbergen (1960).

### Atlantic canary (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| canary | 11 | 709603, 791860, 722081, 398574, 1156694 (song); 831509, 1145742, 262763 (calls); 349871 (alarm); 1145743 (juvenile begging); 1045527 (flight/display calls) | J. G. Keulemans in H. E. Dresser, *A History of the Birds of Europe* vol. III (1871-81), pl. 172, *Serinus canarius*, "Canary", "J. G. Keulemans lith.", "Hanhart imp." (Smithsonian copy, IA `historyofbirdsof13dres` leaf 726) |

All xeno-canto, quality A, CC BY-NC-SA 4.0, wild birds: Tenerife, La Palma, Gran Canaria (Canary Islands),
Madeira, and São Miguel, Terceira, São Jorge (Azores). Recordists Michał Jezierski, Markus Jacobs, SonoNatura,
Jacob Lotz, Radek Grochowski, Mats Rellmar, Lionel FREDERIC, Cedric Mroczko, Tero Linjama, David Darrell-Lambert.
Plate public domain (Keulemans died 1912).

- **Wild vs domestic.** The physical-model and syrinx papers cited (Gardner et al. 2001 PRL 87:208101, verified via
  Crossref; Hartley & Suthers 1989/1990; Suthers et al. 2012) all used domestic canaries. No study of the wild
  bird's syrinx exists; MODEL_NOTES says so.
- **Dropped:** XC1052673 (flock of ~200, a continuous wall of calls), XC1105203 (twitter labelled 'call', song-like;
  overlaps the song set) and XC349868 (song with other birds' notes ~7 kHz).
- **Call types weren't checked by listening.** Grouping is from the XC labels plus spectrograms. XC1045527 is
  labelled 'flight call, displaying' and is short (4.9 s) with traffic-like noise. XC831509 has a faint steady tone
  near 4.5 kHz.
- XC709603, XC791860, XC722081 are long (1.5-3.5 min); songs from several islands, so dialect differences are mixed in.
- Measured: song mostly 2-6 kHz, loudest ~4-5 kHz; begging f0 ~2.2 kHz; flight/alarm notes from ~1.5 kHz.
  Fit band 1200-8000 Hz, songbird body.
- `bhl_url` empty (BHL blocks scripted access); IA leaf verified by eye (plate lettering). No extra plates.
- Range: AREAS = MAC (endemic); INTRODUCED = HI stands for Midway Atoll (Northwestern Hawaiian Islands).
- Facts paraphrased from Wikipedia (CC BY-SA), Dresser's text (incl. Bolle's and Godman's notes) and paper abstracts.

### Japanese bush warbler / uguisu (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| uguisu | 9 | 507288, 419699, 1069473, 236038, 993079 (song); 191195 (valley-crossing series + song); 1101246, 858056 (winter calls); 479567 (call series, quality B) | Joseph Wolf in Temminck & Schlegel, *Fauna Japonica*, Aves (1844-50), Tab. XIX, *Salicaria cantans* (MCZ Harvard copy, IA `faunajaponicasi4sieb` leaf 207) |

All xeno-canto, Japan (Hokkaido, Iwate, Nagano, Kanagawa, Tokyo, Kagoshima, Okinawa), CC BY-NC-SA 4.0. Recordists
Amar-Singh HSS, Hideki Osaka, JJSUN, Stijn De Win, Xavier Riera, Meena Haribal, Dillen Ng, Joshua Chong,
Phil Gregory. Plate public domain (Wolf died 1899).

- **Japan only.** Korean, Russian (Primorye) and most mainland clips are probably Manchurian bush warbler
  (H. canturians/borealis, split by IOC; different song per Boesman 2016) and were skipped, as were Taiwanese
  (wintering) and US/Hawaiian (introduced) clips.
- **Dropped after download:** XC884474 (faint calls under heavy noise) and XC992374 (labelled call, mixed with song and
  other birds).
- **Subspecies mixed:** Hokkaido/Honshu birds (cantans), Kyushu winter birds and Okinawa (XC236038, likely
  riukiuensis or a wintering bird). Opening whistles differ: ~0.8 kHz (Okinawa), ~1.1 kHz (Hokkaido), ~2.2 kHz
  (Kanagawa variant).
- **Call types weren't checked by listening.** XC479567 is quality B and noisy; its call series is mostly near the
  start. XC236038 has a steady background tone ~0.47 kHz (below the fit band). XC858056 has low-frequency noise.
- No alarm-call clip with an allowed licence and Japanese origin was found beyond XC479567's agitated series.
- Measured: song energy ~1.7-3.7 kHz, explosive ending to ~3.5-4 kHz, winter calls broadband to 6-7 kHz. Fit band
  600-7000 Hz, songbird body.
- Plate: the scan cuts the plate's left edge slightly ('auna japonica'); no crop applied. `bhl_url` empty. No extra plates.
- Facts paraphrased from Wikipedia (CC BY-SA), Boesman (2016), Hamao (1993 abstract), Temminck & Schlegel's text;
  other Hamao papers and Tojo & Nakamura (2021) cited by title only.

### Australian zebra finch (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| zebrafinch | 8 | **iNaturalist** INAT1230539, INAT868079, INAT750632 (distance / 'tet' calls); INAT2188911, INAT1506227, INAT587243, INAT1936799 (flock calls); INAT855951 (calls, possibly song) | Gould, *The Birds of Australia* vol. III pl. 87, *Amadina castanotis*, Chestnut-eared Finch (IA `birdsAustraliav3Goul` leaf 356; BHL part 313118, Crossref title of 10.5962/p.313118 confirms '[Pl. 87]') |

All clips are research-grade, wild (not captive) iNaturalist sounds from Australia (NSW, VIC, SA, NT), CC BY-NC 4.0
(recordists Jemaine Mulcahy, Vermilingua_pygmaeus, mary-a-crawf, bennybotany85, anniealdridge_australia, ao_10k).
Files `rec/INAT<id>.wav`, API records in `raw/INAT<id>.json` (coordinates not copied into sources.json).
The plate is public domain (Gould and Richter; published 1840-48).

- **xeno-canto restricts this species.** Every zebra finch download returns "Download disabled for this species"
  (conservation/trapping restriction), and only 9 non-ND Australian clips exist anyway (1 A, 3 B). So, like the
  lorikeet, the preset uses iNaturalist. Of 17 CC BY-NC Australian sounds, 9 were dropped (wind, handling noise, speech,
  too faint, or another species dominant: INAT2036135 has a loud bird near 8 kHz). Two CC BY sounds were skipped.
- **No confirmed song.** The male's learned song motif, the most-studied part of its voice, isn't confirmed in any clip.
  INAT855951 has down-slurred stacked notes and a run of short repeated notes that could be song; check by ear.
- **Call types weren't checked by listening.** Grouping is from spectrograms only; iNaturalist sounds carry no
  call-type labels. Most clips are phone recordings with low-frequency wind/handling noise below ~0.6 kHz.
- Measured: calls are harmonic stacks with partial spacing ~575-585 Hz (fundamental), partials ~1-7 kHz, loudest
  ~2.5-4.5 kHz. Fit band 400-8000 Hz, songbird body.
- Recordist names are as given on iNaturalist (logins where no name is set).
- Facts paraphrased from Wikipedia (CC BY-SA), BirdLife Australia, Gould's text, and the abstracts of Elie & Theunissen
  (2016), Düring et al. (2013), Elemans et al. (2008, 2015); Simpson & Vicario (1990) for learned vs unlearned calls.
- No extra plates collected. No Indigenous names cited (no citable source checked).

### Budgerigar (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| budgie | 9 | xeno-canto 1095962, 134241 (warble); 820503, 924266 (contact calls); 504279 (flight calls); 754679, 690349 (flock chatter); **iNaturalist** INAT1162939 (contact calls), INAT2221929 (flock calls) | Gould, *The Birds of Australia* vol. V pl. 44, *Melopsittacus undulatus*, Warbling Grass-Parrakeet, "J. & E. Gould del.", "C. Hullmandel Imp." (IA `birdsAustraliav5Goul` leaf 184; BHL part 313276, Crossref title of 10.5962/p.313276 confirms '[Pl. 44]') |

Licences: xeno-canto clips CC BY-NC-SA 4.0 (XC134241 CC BY-NC-SA 3.0); recordists Mike Letnic, nick talbot,
Marc Anderson, Louis Masarei, Mark Carter, Eddy Smith, Greg McLachlan. iNaturalist clips CC BY-NC 4.0 (Tom Hunt,
Matthew Connors). All wild birds in inland Australia (QLD, NSW, SA, WA, NT). Plate public domain.

- **Few clips exist.** Only 7 non-ND quality A/B Australian budgie clips are on xeno-canto (budgies are not restricted
  there); all 7 are used. XC188678 (quality C, Aldinga Beach near Adelaide, likely an escaped pet) was dropped. Of 12
  CC BY-NC iNaturalist sounds, 2 were kept; the rest were faint, wind-noisy, dominated by the pulses below, or
  doubtful (one from suburban Melbourne, one the recordist was unsure of).
- **Unexplained pulses.** XC690349, XC754679 (at take-off) and INAT2221929 hold rhythmic broadband bursts (~3-10 kHz,
  ~6-8 per second). They could be harsh flock chatter or wing noise; XC690349's recordist lists no other species.
  Check by ear; if they are wings, drop XC690349 and INAT2221929.
- **Warble is thin.** Only XC1095962 (3 s) is labelled song; XC134241 is dense flock warbling. Long solo warble
  bouts of wild males are missing.
- **Background:** XC924266 has a steady insect band near 5 kHz; XC134241 a pied butcherbird; XC504279 a cockatiel and
  singing honeyeater. INAT1162939's long run of identical slurred notes should be checked (could be another species).
- **Call types weren't checked by listening.** Grouping from XC labels/remarks and spectrograms.
- Measured: warble and contact calls mostly 2-4 kHz (peaks near 3 kHz); harsh bursts to 8-10 kHz. Fit band
  1000-8000 Hz, parrot body (single syringeal source, tongue; Brittan-Powell et al. 1997).
- Names: Gamilaraay gidjirrigaa (via Wikipedia) and 'Betcherrygah' (Gould 1848, Liverpool Plains) are mentioned in
  the overview with their sources. No extra plates collected.
- Facts paraphrased from Wikipedia (CC BY-SA), Gould's text, and abstracts/titles of the cited papers.

### Wood thrush (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| woodthrush | 11 | 1185237, 1013065, 995787, 818024, 771930, 368730, 139092 (song; 818024 dawn song, 139092 ends in whisper song); 1038301, 1012505, 771929, 827235 ('pit' alarm calls and volleys) | J. J. Audubon, *The Birds of America* (Havell), vol. I pl. 73 "Wood Thrush", *Turdus mustelinus*, University of Pittsburgh scan via Wikimedia Commons; extra plate in `woodthrush/plates/`: A. Wilson, *American Ornithology* vol. I pl. 2 (1808), *Turdus melodus*, with robin and two nuthatches (IA `Americanornitho1Wils`) |

All xeno-canto, quality A, breeding range (USA: Virginia, New York, Iowa, Pennsylvania, Missouri, Massachusetts,
Kentucky; Canada: Quebec). Licences CC BY-NC-SA 4.0, except XC139092 (CC BY-NC-SA 3.0). Recordists Jacob Saucier,
Stanislas Wroza, Rory Nefdt, Bobby Wilcox, Paul Driver, Ethan Duke, Richard E. Webster. Both plates are public domain
(Audubon died 1851; Wilson 1813, engraver Lawson 1846). Fit band 1300-8500 Hz, songbird body (0).

- **Dropped:** XC1018228 (song; faint bird under a strong low-frequency band) and XC1139954 (labelled call, but long
  tonal notes of another species dominate). Their mp3/html stay in `raw/`.
- **Call types weren't checked by listening.** No clip is labelled with the soft 'tut' or the nocturnal 'heeh' flight
  call (the XC flight-call clips are 1-4 s long). The 'pit' clips are broadband volleys; XC827235 is labelled
  "vesper Weet alarm calls" and the bird was not seen. XC771929 is a 2-minute agitated series (very loud).
- **XC139092:** the whisper song after ~80 s comes with repeated arched notes at ~6-9 kHz that may be another species
  or the whisper song itself; not checked.
- **XC818024** is a dawn chorus of overlapping wood thrush phrases (possibly more than one bird).
- **Two voices:** in XC1013065 (~4.0-4.15 s) two steady tones ~2.65 and ~3.2 kHz (ratio ~1.2, not harmonic) overlap;
  the terminal trills hold dense stacks of simultaneous tones 4-9 kHz. This fits the "internal duet" described by the
  Smithsonian Migratory Bird Center, but no wood thrush syrinx study (airflow/EMG) was found to confirm it. Overlap
  with reverberation of the preceding note can't be fully excluded.
- **Literature:** Borror & Reese (1956) is cited from its OSU Knowledge Bank record only (full text was not
  reachable); an Auk paper on the "two-voice phenomenon" (vol. 94, 1977) mentions the wood thrush but couldn't be
  retrieved or identified, so it isn't cited. Cornell's All About Birds refused scripted access and isn't cited.
- **Plate year:** the Havell lettering on pl. 73 carries no date; vol. I covers 1827-1830.
- Facts paraphrased from Wikipedia (CC BY-SA), the Smithsonian Migratory Bird Center, BirdNote/Audubon and the IOC list.

### Common loon (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| loon | 11 | 1154922, 436665, 824369 (wails); 751279, 189383, 569715 (tremolos; 569715 in flight); 1009388, 601772, 832712 (yodels); 659476 (night calling: yodel, wail, tremolo); 756930 (fight: yodel + 14 tremolos) | J. J. Audubon, *The Birds of America* (Havell), vol. IV pl. 306 "Great Northern Diver or Loon", *Colymbus glacialis* (1836), University of Pittsburgh scan via Wikimedia Commons (landscape sheet) |

All xeno-canto, quality A, CC BY-NC-SA 4.0, breeding lakes in Canada (Ontario, Quebec, British Columbia, Yukon) and the
USA (New York, Washington, Minnesota). Recordists Jeff Stewart, Bruce Lagerquist, Denis Provencher, Sylvain Archambault,
Andrew Spencer, Michael Hurben, Peter Ward and Ken Hall, Molly Jacobson, Valerie Heemstra. Plate public domain
(Audubon died 1851). Fit band 500-3500 Hz, open-mouth non-songbird body (1). No extra plate.

- **No hoot.** The only clips that mention the soft family 'hoot' (XC121585/121586) are quality C with boat noise;
  XC121586 was downloaded and dropped. The preset has wail, tremolo and yodel only.
- **Dropped:** XC240521 (spring peepers fill ~3 kHz, inside the fit band) and XC479760 (quiet pair wails, other
  species listed, low-frequency noise). Iceland clips (several clean wail/tremolo ones) were skipped to keep to the
  Nearctic.
- **Call types weren't checked by listening.** XC types are mostly 'call'/'song'; the wail/tremolo/yodel grouping is
  from the recordists' remarks (XC659476, XC756930) and the spectrogram shapes. XC824369 has long wail-like notes with a
  wavering section; XC832712 holds yodel phrases then tremolos from at least two loons.
- **Echoes:** XC1154922 ("good echos") is reverberant; XC756930 has wing-paddling splashes; XC189383 has splashes.
- **Body model:** no loon syrinx study found. Riede et al. (2016) is cited for closed-mouth calling in general; its
  species list wasn't accessible, so whether it codes loons is unchecked. Open-mouth model chosen from the call
  character (loud, harmonic, 0.7-1.9 kHz).
- **Literature:** the yodel papers (Mager et al. 2007, 2012; Walcott et al. 2006) are cited from their titles/Crossref
  records; their full texts weren't read. Mennill (2014) via Wikipedia and a search summary of the abstract.
- Facts paraphrased from Wikipedia (CC BY-SA), GBIF and the IOC list.

### Red-tailed hawk (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| hawk | 11 | 973856, 914680, 577037, 565424, 373822, 483974, 173875 (screams); 809879 (alarm screams over fledglings); 1090861, 141540 (other calls); 819407 (begging + flight calls) | J. J. Audubon, *The Birds of America* (Havell), vol. I pl. 51 "Red-tailed Hawk", *Falco borealis* (male and female fighting over an American hare), University of Pittsburgh scan via Wikimedia Commons |

All xeno-canto, quality A, CC BY-NC-SA 4.0 except XC141540 (CC BY-NC-SA 3.0). USA (Arizona, Nevada, California,
Texas), Canada (British Columbia), Mexico (Oaxaca). Recordists Richard E. Webster, Bobby Wilcox, Paul Marvin, Jeff Dyck,
Ned Bohman, Manuel Grosselet, Mike Nelson. Plate public domain (Audubon died 1851). Fit band 1200-6000 Hz, open-mouth
non-songbird body (1). No extra plate.

- **Film scream:** cited to the US National Park Service (Cabrillo NM page) and the Missouri Department of
  Conservation; a news piece quoting Cornell's All About Birds was found but Cornell itself refused scripted access.
- **Dropped:** XC1033919 (faint, noisy), XC805876 (triplets of short stacked notes, uncertain they are this species),
  XC645523 (a western kingbird chasing the hawk dominates). Their mp3/html stay in `raw/`.
- **Call types weren't checked by listening.** No clip is labelled with the close-range 'guh-runk'. XC141540
  (two perched birds) and XC1090861 (labelled song) hold short harmonic chips, not screams; their function is unknown.
  XC819407 (begging, Oaxaca) lists one background species on XC. XC565424 has a faint insect tick near 3.6 kHz.
- **Rasp:** in XC914680 the scream's peak region shows partials ~0.15 kHz apart around 2.3-3 kHz (rough, modulated
  tone), weaker energy at 0.5-1.2 kHz as it fades. No raptor syrinx study was found.
- Facts paraphrased from Wikipedia (CC BY-SA), the NPS, MDC, GBIF and the IOC list.

### Northern mockingbird (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| mockingbird | 11 | 1089514, 901003, 630434, 905259 (song); 798536, 696318, 653383 (mimicry-rich song); 806604, 636553, 636554 ('chat' alarm calls); 802792 (harmonic down-slurred call, possibly 'hew') | J. J. Audubon, *The Birds of America* (Havell), vol. I pl. 21 "Mocking Bird", *Turdus polyglottus* (mockingbirds mobbing a rattlesnake at the nest), University of Pittsburgh scan via Wikimedia Commons |

All xeno-canto, quality A, CC BY-NC-SA 4.0. USA (Arizona, Texas, California, Alabama) plus two alarm-call clips from
Harbour Island, Bahamas (native range, ssp. *orpheus*). Recordists Scott Crabtree, David Tattersley, Ron Overholtz,
Bill Grantham, Paul Marvin, Ed Pandolfino, Anand, Bobby Wilcox, Thomas Ryder Payne. Plate public domain (Audubon died
1851). Fit band 1500-8000 Hz, songbird body (0). No extra plate.

- **Mimicry:** only XC798536 lists the species copied (recordist's list). Which phrases in the other clips are
  copies is unknown; each preset call is one stretch of song, whatever it was copying.
- **Dropped:** XC980141 (a constant insect band at ~5 kHz over the whole clip), XC932559 (faint, busy background),
  XC824768 (mobbing a red-tailed hawk, but cicadas fill 5-7.5 kHz). Their mp3/html stay in `raw/`.
- **Calls:** Wikipedia lists four calls (hew, chat/chatburst, nest-relief, begging). Our 'chat' clips are harsh
  broadband bursts; XC802792 (unlabelled 'call') is a clean harmonic down-slur and might be the 'hew'; nest-relief and
  begging calls are missing. XC806604 has low-frequency noise.
- **Syrinx:** three verified papers measured the syrinx in this species or its relatives (Zollinger & Suthers 2004;
  Zollinger, Riede & Suthers 2008; Suthers, Goller & Hartley 1994); cited from their abstracts.
- Facts paraphrased from Wikipedia (CC BY-SA), the paper abstracts, GBIF and the IOC list.

### Screaming piha (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| piha | 9 | 130373, 123334, 200334, 1032441 (song); 259071, 574018 (lek / alternating males); 526104, 129952, 259073 (calls) | W. Swainson, *Flycatchers* (Jardine's Naturalist's Library, Ornithology vol. X, 1838; UC copy of the c.1845 reissue, IA `flycatchers00swairich`) pl. 2 "Grey Piha" (*Lathria cinerea* = *Lipaugus vociferans*), engraved by W. H. Lizars |

All xeno-canto, quality A, CC BY-NC-SA 3.0 or 4.0 (Brazil 3, Ecuador 2, Guyana 2, Peru 1, Suriname 1; recordists Eric
DeFonso, Jeremy Minns, Richard E. Webster, John V. Moore, Garry Bakker, Barry Edmonston). No ND, BY-SA or CC0 clips.

- **Suboscine.** The piha is a cotinga, not an oscine songbird; its syrinx has few or no intrinsic muscles. Carol uses
  the songbird body (0) anyway (passerine, a source in each bronchus, tonal song); see MODEL_NOTES. Its fit is a fair
  test of whether the open-mouth non-songbird body (1) would suit suboscines better.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. The
  'toww' mewing calls are not clearly identified; XC526104 (labelled call) holds song-like screams.
- **Dropped:** XC1184058 and XC854535 (insect chorus at ~6.5 kHz louder than the bird) and XC527925 (faint low call in
  broadband noise) were downloaded and rejected; their mp3/html stay in `raw/`.
- XC259073 (low calls) is quiet against forest noise; XC129952 has a euphonia in the background.
- **Fit band:** screams sweep ~1.5 -> 5.5 kHz; intro 'groo' notes ~0.5-1 kHz; calls 1.1-3 kHz. Band 500-6000 Hz.
- **Plate:** no Gould/Sclater/Keulemans colour plate of this species was found; Swainson's is the only public-domain
  plate located. It is a small hand-coloured engraving, dark and yellowed, and the bill tip is lost in the binding
  gutter of this copy (the Wikimedia Commons version patches it from a Google Books scan). The Wellcome copy of the
  1838 issue (IA `b22026368`) had no plate near the text. Levaillant's 'Cotinga cendre' (Oiseaux de l'Amerique et des
  Indes pl. 44, cited by Swainson) was not looked up. No extra plates.
- No piha syrinx study exists; anatomy text is suboscine-level (Amador et al. 2008 studied the great kiskadee).
- Facts paraphrased from Wikipedia (CC BY-SA), Nemeth (2004), Podos & Cohn-Haft (2019) and the IOC list.

### Hadada ibis (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| hadada | 10 | 1165886, 353669, 748254, 460062 (flight calls); 539146, 701560, 777903, 299755 (calls); 542698 (alarm, quality B); 708908 (dawn calls) | C. G. Finch-Davies ('C. G. Davies del.', signed 1910) in B. Horsbrugh, *The Game-Birds & Water-Fowl of South Africa* (1912) pl. 65, *Hagedashia hagedash* (Cornell copy, IA `cu31924001576226`) |

All xeno-canto, CC BY-NC-SA 4.0, South Africa 8, Kenya 2 (recordists Walter Wallner, Tim Cockcroft, Alexander
Schlatmann, Rick Nuttall, Lynette Rudman, Paul Driver, Ciira Maina, Dawie de Swardt). All quality A except XC542698 (B,
the only clean alarm clip). No ND, BY-SA or CC0 clips. Plate public domain (published 1912; Finch-Davies died 1920).

- **West Africa not covered:** all clips are from South Africa and Kenya (ssp. hagedash / nilotica); the darker western
  brevirostris is missing.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. No clip is
  labelled as the low foraging growl.
- **Dropped:** XC1183546 (noisy, smeared), XC285675 ('courtship vocalisation', quality B, mostly broadband noise) and
  XC414768 (begging, quality B, mostly broadband clicks) were downloaded and rejected; mp3/html stay in `raw/`.
- XC460062 was band-filtered by the recordist; XC777903's xeno-canto location reads "Mpala Safari Lodge", South Africa.
- **Body:** no ibis syrinx study, and bill posture while calling is undocumented. The calls are harmonic-rich brays
  (f0 ~0.3-0.5 kHz, energy ~1.1-5 kHz), unlike the pure filtered tones of closed-mouth callers (Riede et al. 2016), so
  the open-mouth non-songbird body (1) was chosen. Band 300-5000 Hz.
- **Plate:** lettered "Male", but Horsbrugh's text says the bird figured is an adult female (sexes look alike). The
  plate shows green wing gloss; Wikipedia describes a purple sheen (both occur with the light). No extra plates.
- **Indigenous names:** Horsbrugh (1912) gives 'Ingagane' (Black Ibis) of the Amaxosa; Wikipedia lists Xhosa
  ing'ang'ane/ingagane and several other onomatopoeic names. Not added to info.json (old transcriptions; check first).
- Facts paraphrased from Wikipedia (CC BY-SA), Horsbrugh (1912) and the IOC list.

### African fish eagle (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| fisheagle | 10 | 267425, 378540, 297600 (duets / pairs); 939035, 662581, 505562, 957337 (calls); 378779, 775123 (flight calls); 858665 (juvenile begging + adult call) | F. Levaillant, *Histoire naturelle des oiseaux d'Afrique* vol. I (1799) pl. 4 "Le Vocifer", painted by J. L. Reinold, engraved by C. Fessard (Smithsonian copy, IA `histoirenaturell01leva`) |

All xeno-canto, quality A, CC BY-NC-SA 4.0: South Africa 4, Kenya 2, Ethiopia, Senegal, Malawi, Chad 1 each (recordists
Andrew Spencer, Tim Cockcroft, Bram Piot, Magnus Wadstein, Scott Olmstead, Julien Birard, Lynette Rudman, Oliver
Fowler, Andras Schmidt). No ND, BY-SA or CC0 clips. Plate public domain (1799).

- **Name:** IOC v15.1 lists it as *Icthyophaga vocifer* (moved from *Haliaeetus* in IOC 13.2, Mindell et al. 2018);
  xeno-canto and GBIF still use *Haliaeetus vocifer*. TAXONOMY follows IOC; gbif_url is the Haliaeetus record.
- **Call types weren't checked by listening.** Duet vs single bird is from the recordists' labels; in the 'call'
  clips two birds may be calling.
- **Dropped:** XC1018203 (faint, noisy), XC783396 and XC782870 (Lake Mburo, busy backgrounds) were downloaded and
  rejected; mp3/html stay in `raw/`. Only 18 quality-A non-ND clips exist.
- XC378540 and XC662581: gaps shortened by the recordist, other birds in background. XC775123 amplified and
  high-passed. XC505562 is a short phone recording.
- **Fit band:** f0 ~1-1.7 kHz with overtones at 2x/3x; juvenile begging ~2.5-3.7 kHz. Band 700-4500 Hz, open-mouth
  non-songbird body (1); no raptor syrinx study used, closed-mouth calling not reported for eagles.
- **Plate:** the IA viewer page (n41) and the JP2 file number (_0052) differ because this scan holds extra
  border shots; the JP2 was checked by eye. Lettering credits "Jn Lebrecht Reinold Pt." and "Cl.de Fessard, Sculp.";
  a later owner pencilled 'Haliaetus vocifer' under the title. No extra plates.
- **Local names:** Wikipedia lists nkwazi (Chewa), hungwe (Shona), inkwazi (isiZulu), visarend (Afrikaans) and others;
  not added to info.json (secondary source only).
- Facts paraphrased from Wikipedia (CC BY-SA), Levaillant (1799) and the IOC list.

## Mexico City birds and the Mexican eagles (added 2026-11-30)

Same process and licence rules as batch 2 (entries in `../tools/birds/`). Recordings from central Mexico where
good quality-A clips exist.

### Great-tailed grackle / zanate (added 2026-11-30, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| zanate | 9 | 398613, 679958, 394304, 618612, 573253 (song); 872205 (clacks + long rising whistle); 872204 ('clack' calls); 872203 (harsh creaking calls); 383781 (begging) | Louis Agassiz Fuertes, colour frontispiece in *Bird-Lore* vol. XXIV no. 4 (July-August 1922), facing p. 189, "Boat-tailed Grackle, male/female; Great-tailed Grackle, male/female" (figs. 3-4 are this species), AMNH Library copy, IA `birdlore24nati` leaf n211 |

All xeno-canto, Mexico, quality A, CC BY-NC-SA 4.0 (recordists Manuel Grosselet, Alán Palacios). Eight clips are from
the Valley of Mexico (Mexico City: Lomas de Bezares, Parque Yecahuitzol in Tláhuac, Parque Ecológico de Xochimilco;
Estado de México: Parque Espejo de los Lirios, Cuautitlán Izcalli), at 2,200-2,500 m; XC573253 is from Sinaloa. ND,
CC BY-SA and CC0 were not used. Plate public domain (published 1922 in the USA; Fuertes died 1927). No extra plate.
Fit band 700-9000 Hz, songbird body (0).

- **Call types weren't checked by listening.** Grouping is from the recordists' labels (most say only "call, song")
  plus our spectrograms. The sex is given only for XC398613, XC679958, XC573253 (male). The Xochimilco clips
  (872203-872205) are labelled "uncertain" sex.
- **Female chatter is missing.** The only female-group clip (XC809474, Tabasco, 20+ females) has steady tones at ~8
  and ~10 kHz and was dropped, so the preset is mostly male song and calls. No alarm-call clip either: XC265056 is a
  bird in the hand at a banding station and was not used.
- **Dropped after download:** XC682582 (song under dense ticking of other birds/insects), XC398611 (clacks over house
  sparrow chatter), XC181100 (Morelia; clacks in a high noise floor, the type is covered by XC872204), XC623270
  (Chiapas; steady insect tone at ~4.7 kHz), XC678643 (busy: other grackles, collared dove and house sparrows),
  XC376266 (roost din, many birds). Their mp3/html stay in `raw/`.
- **XC872203** has a high broadband noise floor; the calls stand well above it. XC618612 lists a black-chinned sparrow
  in the background, XC398613 an Audubon's warbler and house sparrow (both faint in the spectrogram).
- Measured: clacks broadband ~2-8 kHz; rising whistles f0 ~0.8 -> 2 kHz with harmonics to 10-11 kHz; creaking calls
  f0 ~0.9-1 kHz; tonal song notes ~3.5 kHz; most song energy ~2.3-3.7 kHz.
- **Plate:** the plate shows the boat-tailed grackle too (figs. 1-2), then treated as the same species
  (*Megaquiscalus major*); it is credited as such. `bhl_url` empty (BHL blocks scripted access).
- **Anatomy** is group-level (songbird); no grackle syrinx study was found. Kok (1971, *Condor*) on its vocal
  behaviour is cited by title only (full text not reachable).
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA), Wehtje (2003), Johnson et al. (2000), Logan
  (2016), GBIF and the IOC list. Spanish names (zanate, chanate, clarinero) from Spanish Wikipedia.

### House finch (added 2026-11-30, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| housefinch | 9 | 1029636 (dawn song), 466481, 428722, 319439 (song); 417550 (song + 'cheep' calls); 306937 ('cheep' calls); 314416 (calls of a female-plumaged bird); 383780, 481875 (begging calls; 383780 also calls and song of a young male) | George G. White in J. Cassin, *Illustrations of the Birds of California, Texas, Oregon, British and Russian America* (1853-56), pl. 13, *Carpodacus familiaris* "The American House Finch", male and female (Univ. of Pittsburgh copy, IA `illustrationsofb00cass` leaf 0154); extra plate in `plates/`: Audubon, *The Birds of America* (Havell) pl. 424, fig. 2 "Crimson-necked Bull-finch, *Pyrrhula frontalis*" (Univ. of Pittsburgh scan via Commons) |

All xeno-canto, central Mexico, quality A, CC BY-NC-SA 4.0, all by Manuel Grosselet: Mexico City (Lomas de Bezares,
Miguel Hidalgo; 6 clips), Estado de México (Nabor Carrillo, Malinalco) and Tlaxcala de Xicohténcatl, at 1,700-2,500 m.
ND, CC BY-SA and CC0 were not used. Both plates public domain (White died 1898, Bowen 1856; Audubon 1851, Havell 1878).
Fit band 1500-8000 Hz, songbird body (0).

- **One recordist.** Every clip is Manuel Grosselet's (he has recorded this species in central Mexico far more than
  anyone else on xeno-canto); four of them come from the same street in Lomas de Bezares, so some may be the same birds.
- **Call types weren't checked by listening.** Grouping is from the recordist's labels plus our spectrograms.
  XC314416 is "female-like bird, may be young?" per the recordist. XC383780 is a young male begging while also
  calling and singing.
- **Dropped after download:** XC530765 (song in a high noise floor), XC423359 (Xochimilco; steady band at ~8 kHz),
  XC459051 (3.5 s call in noise), XC555504 (Oaxaca; dense flock chatter), XC376760 (chipping sparrow trills in the
  background). Their mp3/html stay in `raw/`.
- **Background:** XC428722 lists a lesser goldfinch, XC314416 and XC306937 a house sparrow (faint in the spectrograms).
- Measured: song notes ~2.5-5 kHz (median ~3.5 kHz) with fast sweeps to 8-10 kHz; 'cheep' calls f0 ~2.5-3.5 kHz with
  partials to ~10 kHz; begging notes ~3-4 kHz.
- **Plate name:** Cassin's *Carpodacus familiaris* McCall 1852 is a synonym of the house finch; Cassin thought it
  distinct from Say's *frontalis*, which is the same species. Audubon's *Pyrrhula frontalis* (pl. 424) is the same
  bird; that plate shows six other species too. `bhl_url` empty (BHL blocks scripted access).
- **Anatomy** is group-level (songbird); no house-finch syrinx study was found. Badyaev et al. (2008) is cited by title
  and general finding (abstract not available).
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA), Mennill et al. (2006), Bermúdez-Cuamatzin et al.
  (2011), Ju et al. (2019), GBIF and the IOC list.

### Inca dove (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| incadove | 10 | 307227 (Mexico City), 1092842, 1031176, 1032123, 623956, 317560 ('no-hope' coo song); 1196438, 940509 (excited 'growl' song); 440842, 621372 (soft 'pup' calls, with song) | D. G. Elliot, *The New and Heretofore Unfigured Species of the Birds of North America* vol. II (1866-69), pl. XXXVII, *Scardafella inca*, "Drawn from Nature by D. G. Elliot", "Bowen & Co. lith. & col. Philada." (IA `newheretoforeun2elli` leaf 41) |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Manuel Grosselet, Richard E. Webster). Mexico: Mexico City
(Cantera Oriental, UNAM campus, 2300 m), Oaxaca (2 sites), Veracruz, Colima, Sonora; plus Portal, Arizona (2) and
Santa Ana NWR, Texas. ND, CC BY-SA and CC0 were not used. Plate public domain (Elliot died 1915).

- **Central Mexico is thin.** Only one quality-A clip comes from central Mexico (XC307227, Mexico City); others from
  CDMX/Estado de México (Xochimilco, FES Zaragoza, Tlalpizahuac) are quality B and short, so were not used.
- **Growl song and 'pup' calls come from the north.** No Mexican quality-A clip of them exists except XC440842
  (Álamos, Sonora: 112 s, soft pups, six background species, best after 1:39). XC1196438 and XC940509 (US) fill in.
- **Dropped after download:** XC623366 (clean coos but an insect chorus fills 1-2.5 kHz) and XC940508 (noisy, house
  sparrows, overlapping birds).
- **Non-vocal sound:** XC621372 ends with the wing rattle of the departing bird; it is not a voice and the model can
  only roughly match it.
- **Call types weren't checked by listening.** Grouping from the recordists' labels plus our spectrograms.
- Measured: coo notes are arched, nearly pure tones at ~0.75-0.95 kHz (pitch differs between birds), 2nd harmonic
  30-50 dB down; 'pup' notes ~0.35-0.6 kHz. Fit band 300-1600 Hz, dove body (closed-mouth cooer, like the pigeon).
- **Anatomy:** no Inca-dove-specific syrinx or neck-sac study exists; the closed-beak model comes from pigeons and
  ring doves (Goller & Larsen 1997; Riede et al. 2016) plus the near-pure tone of the recordings. Johnston (1960), the
  classic behaviour study, could not be read (no open copy reachable) and is cited as a reference only.
- Facts paraphrased from Wikipedia (EN, ES; CC BY-SA), the Audubon field guide, Elliot's text and the Riede et al.
  abstract. Cornell's All About Birds refused scripted access.

### Rufous-backed robin / thrush (added 2026-11-30, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| rbrobin | 10 | 314225, 575697, 649586, 419033 (song, Mexico City); 317537 (song, Colima); 802544 (song, Oaxaca coast); 779499, 910222 (plaintive whistle calls); 755630 (alarm calls near fledglings); 448316 (flight call 'ssi') | J. G. Keulemans in Godman & Salvin, *Biologia Centrali-Americana*, Aves vol. IV (plates, 1879-1904), Tab. 3, fig. 1 "Turdus flavirostris" (fig. 2 black catbird), "M. & N. Hanhart imp." (Smithsonian copy, IA `mobotbca_03_04_00` page n18) |

All xeno-canto, Mexico, quality A, CC BY-NC-SA 4.0 (recordists Manuel Grosselet 8, Eric Hough, Richard E. Webster).
Mexico City (Lomas de Bezares, Coyoacán, Álvaro Obregón, Magdalena Contreras; 2,200-2,600 m), Oaxaca (San Pablo Etla,
Santa Cruz Huatulco), Colima city and Álamos (Sonora). ND, CC BY-SA and CC0 were not used. Plate public domain
(Keulemans died 1912). No extra plate. Fit band 1200-8500 Hz, songbird body (0). Endemic to Mexico: AREAS = MX only,
ENDEMIC.add('rbrobin').

- **Mexico City birds are probably not native.** Wikipedia (and Carbó-Ramírez et al. 2015 for Pachuca) treat the
  highland city populations as outside the original range, probably from escaped cage birds. Five of the ten clips are
  from Mexico City, as asked; four are from the native range (Colima, Oaxaca coast, Sonora). San Pablo Etla is near
  Oaxaca City, which also has a probably introduced population.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. The
  hard 'chuk' call isn't clearly in any clip (only busy multi-species Sonora clips list it). XC448316 (flight call) is
  2 s, extracted by the recordist from a longer recording; the bird was not seen.
- **Look-alike background:** XC575697 and XC910222 list a blue mockingbird in the background, a good singer; the
  spectrograms show no obvious second voice, but check by ear.
- **Dropped after download:** XC417184 (song under other birds), XC327514 (Morelos; steady insect tones at ~5 and
  ~8 kHz), XC317534 (faint; high sweeps of another bird), XC713001 (one whistle in noise), XC906446 (busy background),
  XC645565 (quality B, faint ticks), XC592980 (quality B; its XC page failed to download), XC448277 (six background
  species), XC552291 (echo from buildings, per the recordist; XC910222 covers the whistle). XC707929's audio failed to
  download. Their mp3/html stay in `raw/`.
- Measured: song mostly ~1.6-3.4 kHz (median ~2.1-2.6 kHz) with high thin notes to 8-10 kHz; whistle call ~3 ->
  2.3 kHz with harmonics; alarm down-slurs ~3.5 -> 2 kHz; flight call ~7-8 kHz.
- **Plate name:** lettered *Turdus flavirostris* (Swainson's name), identified as *T. rufopalliatus* on Wikimedia
  Commons. `bhl_url` empty (BHL blocks scripted access).
- **No voice or syrinx study** of this species was found, so SCIENCE_BIRD is empty and anatomy is group-level.
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA), Carbó-Ramírez et al. (2015, via Wikipedia), GBIF and
  the IOC list.

### Curve-billed thrasher / cuitlacoche (added 2026-11-30, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| thrasher | 9 | 927851, 1107040, 611110, 1091249 (song); 620781 (song with mimicry of thick-billed kingbird); 818080, 678344, 554910 ('whit-wheet' calls); 593444 (calls + dawn song) | Louis Agassiz Fuertes, colour frontispiece in *Bird-Lore* vol. XVIII no. 5 (Sept-Oct 1916), facing p. 289, fig. 4 "Curve-billed Thrasher" (with Sennett's, San Lucas and Bendire's thrashers), AMNH Library copy, IA `birdlore18nati` leaf n321 |

All xeno-canto, Mexico, quality A, CC BY-NC-SA 4.0 (recordists Manuel Grosselet 5, Alán Palacios, David Ruíz Domínguez,
Jules Evens, Richard E. Webster). Mexico City area (Iztapalapa; Volcán El Pino on the Estado de México border, 2,700 m),
Michoacán (Morelia), Jalisco (Chapala) and Oaxaca (Teotitlán del Valle, San Agustín Etla, Oaxaca City, San Miguel Peras).
All in the eastern group (nominate *curvirostre* / *celsum*), none from the western *palmeri* group. ND, CC BY-SA and
CC0 were not used. Plate public domain (published 1916 in the USA; Fuertes died 1927). No extra plate.
Fit band 1200-8000 Hz, songbird body (0).

- **Few central-Mexico song clips.** xeno-canto has only call clips from Mexico City; the songs come from Oaxaca,
  Jalisco and Michoacán (same subspecies group). XC620288 (Toluca, CC BY-NC, no sound type) was downloaded and dropped:
  its flat buzzy blocks at 2-4 kHz don't look like this species' song.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. The
  'whit-wheet' is clear in XC818080 (two steep up-sweeps ~1.5 -> 6 kHz). XC678344 has other birds' notes between the
  calls (none listed); XC554910 has faint steady insect bands at ~3 and ~5.5 kHz; XC593444 lists a rooster.
- **Mimicry:** only XC620781 names a copied species (thick-billed kingbird, per the recordist).
- **Dropped after download:** XC620288 (above), XC537438 and XC1025821 (Oaxaca calls under steady insect tones).
  Their mp3/html stay in `raw/`.
- Measured: whit-wheet ~1.5-6 kHz; song mostly ~2-4.5 kHz (median ~2.8-3.4 kHz), sweeps to 8-10 kHz.
- **Names:** cuicacoche piquicurvo (Spanish Wikipedia); 'cuitlacoche' is the popular name used in central Mexico (as
  given in the brief; no written source was checked). TAXONOMY 'original' (*Orpheus curvirostris* Swainson, 1827) is
  from memory, not checked against Swainson's paper (Philos. Mag. n.s. 1: 364-369, DOI 10.1080/14786442708674330).
- **Anatomy:** no syrinx study of this species; MODEL_NOTES and info.json use the brown thrasher studies (Suthers,
  Goller & Hartley 1994, 1996; the 1996 paper cited by title only).
- `bhl_url` empty (BHL blocks scripted access). Tweit (Birds of the World) cited by title only.
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA), Suthers et al. (1994), GBIF and the IOC list.

### Monk parakeet (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| monkparakeet | 9 | native range: 829481, 620674, 391507 (nest/colony chatter); 824384 (calls, flight calls); 196520 (duet); 823442 (flight calls); feral Mexico City: 682586, 631973, 755161 (calls) | J. Barraband in F. Levaillant, *Histoire naturelle des perroquets* vol. I (1801), pl. 38, "La Perruche souris", "Barraband pinx.", "De l'Imprimerie de Langlois" (IA `mobot31753003742951` leaf 152) |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Bernard Bousquet, Meena Haribal, Barry Edmonston, Gabriel Rosa,
Guy Kirwan, Manuel Grosselet). Native range: Argentina (Córdoba x2, Entre Ríos, Salta), Brazil (Rio Grande do Sul,
Pantanal of Mato Grosso do Sul). Feral: Iztapalapa, Mexico City (2200 m), free-flying birds. ND, CC BY-SA and CC0 were
not used. Plate public domain (Barraband died 1809).

- **Mixed origins on purpose:** 6 native + 3 Mexico City clips. Feral populations have their own call dialects
  (Smeele et al. 2023), so the preset averages over native and Mexico City birds.
- **Dropped after download:** XC1001665 (labelled song, dominated by other sounds), XC620638 (wild mimicry of other
  species), XC369811 (steady hum band and noise), XC308348 (Santa Catarina coast, probably outside the native range).
- **XC755161:** the soft, slurred notes between the parakeet's calls are probably the lesser goldfinch listed in the
  background; only the loud harsh calls are the parakeet's.
- **Dense flock clips:** XC829481, XC391507 and XC620674 hold many birds calling at once; XC196520 is two birds.
- **No alarm call** from the native range at quality A (the alarm clips found are Chilean, Spanish or Brazilian-coast
  feral birds).
- **Call types weren't checked by listening.** Grouping from the recordists' labels plus our spectrograms.
- Measured: harsh pulsed harmonic stacks, partials ~0.8 kHz apart, most energy ~2.5-4.5 kHz, up to 7-8 kHz. Fit band
  600-8000 Hz, parrot body (Beckers et al. 2004; Ohms et al. 2012, both on this species).
- **Plate:** Barraband's bird has a bluish-grey breast; wild birds are pale pearl-grey. The LOOK follows the published
  plumage. Levaillant's text says he knew only one, talking, captive bird at the Cape of Good Hope.
- Facts paraphrased from Wikipedia (EN, ES; CC BY-SA), Levaillant's text and the cited abstracts.

### Cassin's kingbird (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| kingbird | 10 | 687846, 687845 (calls, Mexico City); 1191198, 537964 (calls, Oaxaca); 896639, 624271, 565884 (dawn song / song, Oaxaca); 1034110 (alarm, Arizona); 1034117 (flight display, New Mexico); 1034116 (dusk 'vesper' calls, New Mexico) | S. F. Baird, J. Cassin & G. N. Lawrence, *The Birds of North America*, Atlas (1860), pl. 48, *Tyrannus vociferans*, lettered "United States & Mexican Boundary. Birds Pl. X." (IA `birdsofnorthamer1860bair` leaf 215) |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Manuel Grosselet, Richard E. Webster). Mexico City
(Iztapalapa, 2200 m), Oaxaca valley (San Agustín Etla, Teotitlán del Valle; 1700-1800 m), Arizona, New Mexico.
ND, CC BY-SA and CC0 were not used. Plate public domain (1859/1860).

- **Central Mexico covered:** two quality-A call clips from Mexico City; songs come from the Oaxaca highlands.
  The species was described from Temascaltepec, State of Mexico (type locality).
- **Dropped after download:** XC620778 (second pre-dawn song bout from the same site as XC896639).
- **US clips for rarer call types:** alarm (XC1034110, yellow warbler and other birds later in the clip), flight
  display (XC1034117, a steady tone near 2 kHz runs under it; two whirring sounds may be wings) and dusk calls
  (XC1034116, sparse).
- XC537964 was normalised and filtered by the recordist; XC624271 holds at least two birds.
- **Call types weren't checked by listening.** Grouping from the recordists' labels plus our spectrograms.
- Measured: arched harsh notes, f0 ~1.5-3 kHz, harmonics to 6-7 kHz. Fit band 1000-7000 Hz.
- **Body:** songbird model (body 0) as for the piha, although this is a suboscine (tyrant flycatcher): the kiskadee
  study (Amador et al. 2008) shows pitch driven by air-sac pressure, not syrinx muscles; Carol's two-sided control is
  a fitting aid here, not anatomy. No syrinx study of this species exists.
- **Plate:** artist and lithographer are not lettered on this copy; the crown patch, normally hidden, is shown
  raised and yellow. A former owner pencilled "Cassin's Flycatcher" under the name.
- Facts paraphrased from Wikipedia (EN, ES; CC BY-SA), the Audubon field guide and the cited abstracts.

### White-winged dove (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| wwdove | 11 | 878988, 782416, 732626, 915046, 1084260 (song, Oaxaca highlands); 1000296 (song, Chihuahua); 1085857 (song, Arizona); 1010599 (calls to a fledgling); 1106379, 660907 (song, display coos, rough calls); 1196455 (aggressive pursuit calls) | George Edwards, *A Natural History of Uncommon Birds* Part II (1747), pl. 76, "The Brown Indian Dove", signed "G. Edwards 1746" (IA `naturalhistoryu00EdwaA` leaf 265) - the figure Linnaeus cited for *Columba asiatica* |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Manuel Grosselet, Barry Edmonston, Scott Crabtree, Bill Pyle,
Richard E. Webster). Mexico: Oaxaca (5 sites, 1600-1900 m), Chihuahua, Jalisco, Baja California; plus Arizona (2) and
Texas. ND, CC BY-SA and CC0 were not used. Plate public domain (Edwards died 1773).

- **No central-Mexico clips.** No quality-A recording exists from Mexico City, Estado de México, Puebla, Hidalgo or
  Morelos (two Puebla clips are quality B); the Oaxaca valley clips are the nearest highland birds.
- **Dropped after download:** XC566607 (faint, only a few songs) and XC573488 (low rumble and insects under the song).
- **Rough calls:** XC1196455, XC1106379 (from ~2:05) and XC660907 (after 1:31) hold rough harmonic coos with partials
  to ~2 kHz, unlike the near-pure song. Whether they are given with the bill open is not documented.
- **Non-vocal sounds:** wing-clapping (XC1106379, 0:55-2:05) and wing flicks (XC1196455) are in the clips.
- XC732626 has insect pulses near 2.3 kHz (above the fit band). XC1085857 has some wind. XC660907 is long (3 min) with
  several birds and other species singing.
- **Call types weren't checked by listening.** Grouping from the recordists' labels plus our spectrograms.
- Measured: song coos ~0.55-0.75 kHz, 2nd harmonic 35-50 dB down; rough calls f0 ~0.5-0.65 kHz with partials to
  ~2 kHz. Fit band 300-2000 Hz, dove body (closed-mouth cooer, like the pigeon).
- **Anatomy:** no species-specific syrinx study; the closed-beak model comes from pigeons and ring doves.
- **Plate:** Edwards' bird has a yellowish head and neck and only a narrow white wing edge; it was a live captive
  "from the East Indies" (in fact West Indian). The LOOK uses the published plumage, checked against the plate.
- Facts paraphrased from Wikipedia (EN, ES; CC BY-SA), Edwards' text and the Riede et al. abstract.

### Golden eagle (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| goldeneagle | 10 | 860990, 453324 (alarm); 449077, 341722, 462030 (adult calls: contact call, male, pair at mating); 605650 (juvenile flight calls); 504830 (female and chick in nest); 504831, 449079, 929303 (begging) | J. J. Audubon, *The Birds of America* (Havell), vol. II pl. 181 "Golden Eagle", *Aquila chrysaetos*, female adult with a northern hare (Havell 1833), University of Pittsburgh scan via Wikimedia Commons |

All xeno-canto, CC BY-NC-SA 4.0, quality A except XC341722 and XC462030 (B). Sweden 4, France 2, Romania 2, Finland,
Norway. Recordists Vaslin Matthieu, Lars Edenius, Patrik Aberg, Tero Linjama, Stein O. Nilsen, Luc Souret, Stelian
Bodnari. Plate public domain (Audubon died 1851). Fit band 900-6000 Hz, open-mouth non-songbird body (1). No extra plate.

- **No American clips.** The brief preferred Americas recordings, but every US/Canada clip on XC is quality C-E and
  faint or noisy (XC70431 and XC416762 were fetched and dropped: SNR ~5 and ~12 dB, other birds); there are none from
  Mexico. The voice is the same species everywhere as far as is known, but the American subspecies (canadensis) was not
  checked separately.
- **Mexico's bird:** cited to SEMARNAT ("Aguila real: al rescate de un simbolo patrio", 2016: since colonial times
  *Aquila chrysaetos* is taken to be the bird on the flag) and CONANP (2018). The same SEMARNAT page reports the
  debate that the Mexica eagle may have been a crested caracara (see data/caracara).
- **Dropped:** XC710018 (zoo bird, honey buzzard in background), XC747421 (zoo, B, clicks), XC876891 (low SNR, a
  collage), XC462017 (female advertising calls, B, faint, SNR ~7 dB), XC1045328 and XC753804 (more of the same Swedish
  begging series). Their mp3/html stay in `raw/`.
- **Background:** XC453324 has a willow tit's buzzy calls (~3.5-5 kHz) between the eagle's notes. XC462030 has camera
  clicks and handling noise in its first seconds (recordist's remark). XC860990 lists chaffinch and flies.
- **Call types weren't checked by listening.** Begging dominates the good recordings (young eagles are noisy, adults
  quiet). The Montana call names ('seeir', 'pssa', 'skonk', 'wonk' ...) could not be matched to our clips.
- **Measured** (own spectrograms): adult alarm/contact calls rise to ~5-5.5 kHz then fall in notes with a harmonic
  stack on ~1.3-1.9 kHz; male yelps strongest ~1.2-1.9 kHz; juvenile flight/begging calls ~1.6-2.4 kHz (harmonics
  ~1.1 kHz apart); a small chick's begging whistle ~3.7 kHz. No eagle syrinx study was found.
- Facts paraphrased from Wikipedia (CC BY-SA), the Audubon Field Guide, SEMARNAT, CONANP, GBIF and the IOC list.

### Crested caracara (added 2026-11-30)

| bird | count | ids | plate |
|---|---|---|---|
| caracara | 10 | 379558, 1184611, 502291, 910987, 460777, 288252 (rattles); 177275 (aggressive calls at a carcass); 1187040 (call series); 361501, 568420 (begging) | J. J. Audubon, *The Birds of America* (Havell), vol. II pl. 161 "Brasilian Caracara Eagle", *Polyborus vulgaris* (Havell 1833), University of Pittsburgh scan via Wikimedia Commons |

All xeno-canto, CC BY-NC-SA 4.0, quality A except XC910987, XC460777, XC177275, XC568420 (B). All from the northern
population (cheriway): Mexico 4 (Oaxaca 3, Sonora), USA/Florida 4, Venezuela, Colombia. Recordists Paul Marvin, Manuel
Grosselet, Richard E. Webster, Eduardo and Fernando Freitez Gassan, Carlos Delgado (JUMABITA), Bruce Lagerquist.
Plate public domain (Audubon died 1851). Fit band 600-6000 Hz, open-mouth non-songbird body (1). No extra plate.

- **Taxonomy:** IOC v15.2 lumps Northern Crested Caracara (*C. cheriway*) into *Caracara plancus*, "Crested Caracara"
  (SACC 878, NACC 2021-B-2, Chesser et al. 2021); GBIF agrees. We use *C. plancus* but recordings only from the
  northern birds (Mexico, Central America, USA, northern South America) to match the Mexican bird.
- **Aztec-codex argument:** cited to Wikipedia (Rafael Martin del Campo, 1960, identified the eagle of the
  pre-Hispanic codex as the caracara, 'quebrantahuesos') and SEMARNAT 2016 (some ornithologists and historians argue
  the Mexica cuauhtli was the caracara, replaced by the heraldic golden eagle). Martin del Campo's own paper was not
  found or read.
- **Dropped:** XC1176753 (B, noisy, other birds), XC1184610 (weak, four background species), XC364320 (Honduras, faint),
  XC520166 (low SNR), XC257387 (Ecuador, mostly clicks). Their mp3/html stay in `raw/`. Few quality-A clips exist
  for Mexico/Central America (4 A, mostly with background birds), so four B clips were taken.
- **Background:** XC1184611 has a great kiskadee and groove-billed ani; XC502291 several small birds faintly; XC177275
  grackle, mockingbird and black vulture; XC460777 gallinule and warbler; XC568420 a steady hum band; XC288252 was
  amplified (mic clicks removed by the recordist).
- **Call types weren't checked by listening.** XC "song" (XC288252, XC1187040) is taken as rattles / a call series.
  XC1187040's high stacked notes (~5 kHz) may come from a second bird. The rattle's pulse mechanism is unknown.
- **Measured** (own spectrograms): rattles broadband ~0.6-7 kHz, strongest ~0.7-1 and 2-3.5 kHz; aggressive notes
  ~1-2 kHz; begging notes ~2.8-3.6 kHz.
- Facts paraphrased from Wikipedia (CC BY-SA), the Audubon Field Guide, SEMARNAT, GBIF and the IOC list.

## City, Melbourne and Mexico City backyard birds (added 2026-12-01)

Same process and licence rules (entries in `../tools/birds/`). Melbourne / CDMX recordings preferred where good quality-A clips exist.

### Pied currawong (added 2026-12-01, city batch)

| bird | count | ids | plate |
|---|---|---|---|
| piedcurrawong | 10 | 1173908, 871215, 832717, 754208 (song; 754208 = Lord Howe ssp. *crissalis*); 831892, 512990 (whistles); 580877, 793886 (calls); 541270 (flock calling); 357123 (begging juvenile) | Gould, *The Birds of Australia* vol. II pl. 42, lettered "Strepera graculina: Less.", text heading "Pied Crow-Shrike", IA `birdsAustraliav2Goul` leaf 176, BHL part 312969 |

All xeno-canto, eastern Australia, quality A, CC BY-NC-SA 4.0 (recordists Romuald Mikusek, Sunny Tseng, Nick Talbot,
Eddy Smith, Sreekar, James Lambert, John Grant, Greg McLachlan). Five clips are urban or suburban: Brisbane (Carindale,
Chermside Hills, Aspley), Melbourne (Coburg) and Armidale; the rest are from Rockhampton's Mount Archer, Healesville,
Devils River (Victoria), the Abercrombie River (NSW) and Lord Howe Island. ND, CC BY-SA and CC0 were not used. Plate
public domain (1840-48). No extra plate. Fit band 450-6000 Hz, songbird body (0).

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. The
  "wolf-whistle" (XC831892) is labelled "subsong" by its recordist; we call it a whistle because the spectrogram shows a
  pure rising-falling tone (~1 -> 2.75 -> 1.6 kHz) matching published descriptions of the 'wheeo' whistle. XC512990
  ("flight call, song") is several birds trading arched whistles.
- **No clip labelled "croak"**, so the deep croaks are missing unless they hide in the song clips. Song and call
  labels are used loosely on XC; the 'curra-wong' calls sit mostly in the "song" clips.
- **Busy clips:** XC541270 is a whole flock calling at once (kept as the group type; figbird in background). XC832717
  has traffic and a little wattlebird behind; XC580877 a noisy miner; XC1173908 a faint steady tone ~6.5 kHz (insect
  or distant bird). XC754208 was noise-reduced by the recordist.
- **Dropped after download:** XC168811 (faint calls under a stream's noise), XC1169903 (begging, very dense and loud;
  XC357123 covers the type), XC1105902 (Atherton Tableland, high noise floor), XC1101054 (very soft subsong clicks).
  Their mp3/html stay in `raw/`. Many good quality-A clips (Bald Rock, Mount Royal, Binna Burra series) are CC BY-NC-ND
  and were skipped.
- Measured: ringing calls f0 ~0.65-0.85 kHz with the 2nd harmonic (~1.2-1.6 kHz) loudest; wolf-whistle ~1-2.75 kHz;
  arched whistles' loud partial ~1-2.6 kHz; Armidale flock rattle ~1.9-2 kHz; main energy ~1.1-3.5 kHz; begging to ~5 kHz.
- **Plate:** the BHL/Crossref part title (DOI 10.5962/p.312969) calls it "Great Crow-Shrike"; the plate's own text
  page heads it "Pied Crow-Shrike", which is used. `bhl_url` from that DOI (BHL blocks scripted access).
- **Anatomy** is group-level (songbird); no currawong syrinx or voice study was found. Science papers listed are on
  movements, urban nest predation and the Otway subspecies (titles only, full texts not read).
- Facts paraphrased from Wikipedia (CC BY-SA), the BirdLife Australia profile, GBIF and the IOC list. GBIF still
  files it under Cracticidae; IOC (used here) under Artamidae. Indigenous names left out (only second-hand sources found).

### House sparrow (added 2026-12-01)

| bird | count | ids | plate |
|---|---|---|---|
| sparrow | 11 | 1151381, 1157657, 1167340 (song: repeated 'cheeps'); 1062518, 1082700, 1047611 (chirps / calls); 1086064, 1151083 (flock chatter, group calls at nests); 1082701 (male display with 'chur' rattles); 744180, 122553 (alarm) | Gould, *The Birds of Great Britain* vol. III pl. 32, *Passer domesticus*, Ray (IA `birdsgreatbrita3goul` leaf 134; BHL page 53040679); extra plate in `plates/`: J. & E. Gould, *The Birds of Europe* vol. III pl. 184, "House Sparrow" with the Tree Sparrow (IA `birdsEuropeIIIGoul` leaf 150) |

All xeno-canto, quality A, CC BY-NC-SA (4.0; XC122553 3.0): UK 3 (London, Isles of Scilly), France 2 (Brittany),
Spain 3, Finland, Poland, Georgia (Batumi). Recordists: Olivier Swift, João Ferreira Tomás, Stanislas Wroza, János Schadl,
David Darrell-Lambert, Esperanza Poveda, Cureau Hervé, Romuald Mikusek, Ashley Fisher. ND, CC BY-SA and CC0 were not
used. Both plates are public domain. IOC English name: House Sparrow.

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms.
  "Song" here is the male's repeated cheeping; the quiet warbling true song of young birds is not represented. No clip is
  labelled 'quee' (appeasement) or 'chree' (distress); the curved notes in XC122553 may be the nasal 'quer' alarm.
- XC1082701 (display) has faint calls of other birds under the sparrows; none are listed as background species.
- XC1062518 comes from Batumi, Georgia (Caucasus, at the edge of Europe and western Asia).
- **Dropped after download:** XC151164 (alarm rattles over a high noise floor), XC820872 (3 s, adult alarm mixed with
  a fledgling), XC1175751 (clean calls, but from the Azores, where the house sparrow was introduced; mainland clips
  were preferred).
- Several clean sparrow calls on xeno-canto are CC BY-NC (Olivier Swift XC1156445/1156447); none were needed.
- **Anatomy** is group-level (songbird); no house-sparrow-specific syrinx study was found.
- Australian range: established in Queensland, NSW/ACT, Victoria, South Australia and Tasmania; Western Australia
  destroys any sparrow that arrives. Northern Territory status was not checked, so NT is left out.
- Facts paraphrased from Wikipedia (CC BY-SA), the RSPB, Elgar (1986) and the IOC list.

### Common starling (added 2026-12-01)

| bird | count | ids | plate |
|---|---|---|---|
| starling | 10 | 1087374, 1079535, 820073 (song); 804847, 1194292, 990167 (song with mimicry); 836746 (group chorus); 835255 (flock chatter); 723689, 246008 (alarm) | Gould, *The Birds of Great Britain* vol. III pl. 53, *Sturnus vulgaris*, Linn. (IA `birdsgreatbrita3goul` leaf 216; BHL page 53040761); extra plate in `plates/`: J. & E. Gould, *The Birds of Europe* vol. III pl. 210, "Starling" (juvenile, breeding and winter adults; IA `birdsEuropeIIIGoul` leaf 254) |

All xeno-canto, Europe (UK 2, Ireland, France, Netherlands, Sweden, Estonia, Liechtenstein, Croatia, Poland),
quality A, CC BY-NC-SA 4.0. Recordists: Uku Paal, Andrew McCafferty, Yoann Blanchon, Jorge Leitão, Lennart Jeppsson,
Paul Kelly, Lee Alder, Simon Oberhofer, Domagoj Tomičić, Jarek Matusiak. ND, CC BY-SA and CC0 were not used. Both
plates are public domain. IOC English name: Common Starling.

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. The
  copied species in XC804847 and XC990167 are the recordists' identifications; we did not check them.
- **Noisy clips kept on purpose:** XC1194292 (suburban rooftop, low traffic rumble below the fit band),
  XC836746 (traffic noise under a group chorus), XC835255 (100+ birds, a dense wall of calls). They stand for the
  chorus and flock sounds; their notes overlap, so they fit less cleanly than the solo songs.
- No clip of the snarl, threat or copulation calls, or of a single bird's flight call on its own.
- **Dropped after download:** XC913145 (short song over a high noise floor), XC842637 (a roost of thousands at sunset:
  a continuous roar with no separable notes), XC1194460 (faint flight calls, energy mostly wind below 1.5 kHz),
  XC652355 (starling alarm mobbing a magpie, faint and mixed with the magpie).
- None of the clips comes from Iberia, Corsica, Sardinia or Sicily, where the similar spotless starling
  (*Sturnus unicolor*) also lives, so species mix-ups are unlikely.
- **Anatomy:** the starling syrinx has been studied directly (Uchida et al. 2010, muscle fibres and activation in
  singing males); the "a third larger in males" figure is from Wikipedia and its source was not checked.
- Facts paraphrased from Wikipedia (CC BY-SA), the RSPB, Eens (1997), Uchida et al. (2010) and the IOC list.

### Common myna (added 2026-12-01, city batch)

| bird | count | ids | plate |
|---|---|---|---|
| myna | 10 | 1189835, 464285, 577887 (B) (song); 1094485, 1094486, 816619 (chatter / calling); 187036 (whistled calls); 331552 (alarm); 651854 (B) (roost chorus); 331569 (calls, introduced birds, Sydney) | J. G. Keulemans in W. V. Legge, *A History of the Birds of Ceylon* (1878-80), pl. XXIX, "Eulabes ptilogenys. Acridotheres melanosternus." (the right-hand bird is the Sri Lankan common myna), IA `historyofbirdsof02legg` leaf 60 |

All xeno-canto, CC BY-NC-SA 4.0. **Native range preferred:** nine clips from India and Nepal (Kathmandu, Pune, Bengaluru,
Durgapur, Bhusawal, Pong Wetland in Himachal Pradesh, Dasada in Gujarat); seven are quality A, two quality B
(XC577887, XC651854, used because the native quality-A clips had no roost chorus and few clean songs). One quality-A clip
(XC331569, Earlwood, Sydney) is from introduced Australian birds, kept because it is clean and varied. ND, CC BY-SA and
CC0 were not used. Recordists: Rojin Maharjan, Rajgopal Patil, Ashwini Bhatia, Srushti Bokil, Sagar Adhurya,
Lakshmikant Rajaram Neve, Jelle Scharringa, Greg McLachlan. Plate public domain (1878-80; Keulemans died 1912).
Extra plate: Martinet, Buffon's *Planches enluminées* pl. 219 "Merle, des Philippines" (`plates/`). Fit band
500-8000 Hz, songbird body (0).

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. Three
  clips are labelled "uncertain" type (XC1094485, XC1094486, XC816619) and grouped as chatter. The myna's song and
  chatter blur into each other, so Song/Chatter is a loose split.
- **Mimicry is not covered:** no clip is labelled as mimicry, and none was identified in the spectrograms.
- **Background:** XC1094485 lists a large-billed crow, XC1094486 a jungle babbler, XC464285 a rose-ringed parakeet;
  XC331552 has steady ticking (machinery or insects) at a power station; XC1189835 a raised noise floor. XC651854 is
  30-50 birds at once.
- **Dropped after download:** XC116708 (Shimla; long, sparse, faint), XC73131, XC73133, XC73134 (Delhi; busy with
  other species and noise), XC663069 and XC663070 (Mumbai, quality B; alarm and begging under steady insect tones).
  Their mp3/html stay in `raw/`. No begging clip was kept, so begging calls are missing. Many clean quality-A clips
  exist from Dubai (introduced birds) but were not needed.
- Measured: main energy ~1.5-6 kHz; whistled calls ~2-3 kHz with harmonics to ~6 kHz; gurgles ~1.4-3.5 kHz, some
  from ~0.5-0.6 kHz; alarm rasps ~2-5 kHz; roost chorus ~2-4 kHz.
- **Plate:** it shows the Sri Lanka hill myna too (left) and the darker Sri Lankan subspecies *melanosternus*
  (black breast), not the nominate Indian form; both credited. No lettered artist line, only Keulemans' 'JGK'
  monogram; plate number from Legge's List of Plates. `bhl_url` empty (BHL blocks scripted access). Gould's *Birds of
  Asia* has no common myna plate (checked via the IA OCR text of all seven volumes); Jerdon's *Illustrations of Indian
  Ornithology* figures only then-unfigured species and was not checked.
- **Anatomy** is group-level (songbird); no myna syrinx study was found. Gameti & Sengupta (2025) used from its
  abstract only.
- Facts paraphrased from Wikipedia (CC BY-SA), the IUCN Global Invasive Species Database, BirdLife Australia, GBIF and
  the IOC list. Sanskrit names from Wikipedia; no other local names used.

### Noisy miner (added 2026-12-01, Melbourne batch)

| bird | count | ids | plate |
|---|---|---|---|
| noisyminer | 10 | 1173624, 1054929, 387136, 1173008 (calls); 1069593 (alarm/scold notes); 740464, 560843 (mobbing chorus); 937183 (fledgling begging); 290092, 355030 (dawn song) | Gould, *The Birds of Australia* vol. IV pl. 76, *Myzantha garrula*, Garrulous Honey-eater (IA `birdsAustraliav4Goul` leaf 316; BHL part 313204) |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Romuald Mikusek, David Vander Pluym, Chi-Hsuan Shao, Étienne Leroy,
Eddy Smith, James Lambert, John Westwood, Greg McLachlan). Four clips are from Melbourne (Brighton, Ferntree Gully,
Carrum Downs, Birdsland Reserve near Belgrave Heights); the rest from Canberra, Wombeyan and Sydney (NSW), Adelaide (SA),
Triabunna (eastern Tasmania) and one from Brisbane. ND, CC BY-SA and CC0 were not used: most of the clean NSW/Queensland
clips on xeno-canto (Marc Anderson, Peter Boesman, Patrik Åberg, some James Lambert) are ND. Plate public domain. No
extra plate.

- **Call types weren't checked by listening.** Grouping is from the recordists' labels (most just say "call") plus our
  spectrograms.
- **Dawn song is the weakest type.** XC290092 (Carrum Downs) is labelled "possibly Noisy Miner dawn call" by the
  recordist; its notes match the repeated phrases in XC355030, but the ID is not certain. XC355030 is a busy Sydney
  dawn chorus with a New Holland honeyeater and other birds above ~4 kHz. XC290092 has no energy above ~5 kHz (the
  upload is band-limited).
- **No whistled hawk alarm.** The narrow-band "aerial predator" alarm (high slurred whistles) is not in any clip used;
  the clips labelled as such were ND or unclear.
- **Mobbing:** XC740464 (Adelaide) was high-passed and notch-filtered by the recordist; XC560843 is from Brisbane,
  taken because the other south-eastern mobbing clips were ND (its subspecies is not given). Both are several birds at once.
- **Dropped after download:** XC1054902 (byte-identical duplicate of XC1054929), XC1043663 (Sydney; rapid ~1 kHz
  trills the recordist was unsure about), XC587000 (Brisbane mobbing, same type as XC560843). Their mp3/html stay in
  `raw/`.
- XC1173008 (Tasmania, ssp. *leachi*) has faint steady tones from another source at 27-31 s and one broadband burst.
- Measured: most calls are fast up-sweeps from ~1-3 kHz with harmonics to 7-9 kHz; mobbing churr is a dense stack on
  ~1.1 kHz; the Canberra scold notes arch from 0.6 to 1.25 kHz; fledgling begging chips rise ~2.5 -> 3.4 kHz; dawn-song
  notes ~2.3-2.9 kHz. Fit band 500-9000 Hz, songbird body (0).
- **Indigenous names:** Gould's text records "Cobaygin, Aborigines of New South Wales" without naming the language, so
  it was not added to info.json.
- **Anatomy** is group-level (songbird); no noisy miner syrinx study was found.
- Facts paraphrased from Wikipedia (CC BY-SA), the Australian Museum, Lowry et al. (2012), Gould's text and the IOC list.
  Papers in SCIENCE_BIRD (Holt et al. 2017; Cunningham & Magrath 2017; Farrow et al. 2020; Lowry et al. 2012) were
  checked through Crossref; only their titles/abstracts were read.

### Little wattlebird (added 2026-12-01, Melbourne batch)

| bird | count | ids | plate |
|---|---|---|---|
| littlewattlebird | 10 | 505693, 1062536, 745758, 567794 (song; 745758 labelled "duet, song"); 185970, 871688, 935532, 656886 (calls); 571165 (territorial coughs); 1072340 (fledgling begging) | Gould, *The Birds of Australia* vol. IV pl. 56, *Anthochaera mellivora*, Brush Wattle-Bird (IA `birdsAustraliav4Goul` leaf 236; BHL part 313184) |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Catherine Clover, Romuald Mikusek, Eddy Smith, Ramit Singal,
nick talbot, Sunny Tseng). Seven clips are from Victoria: four from greater Melbourne (Merri Creek and Coburg, Knoxfield,
Mornington) plus Lake Fyans (Grampians), Hordern Vale (Otways) and Bear Gully (Cape Liptrap); one from Adelaide (SA) and
two from Bakers Beach, northern Tasmania (ssp. *tasmanica*). ND, CC BY-SA and CC0 were not used. Plate public domain
(lettered "J. & E. Gould delt.", "C. Hullmandel Imp."). No extra plate.

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. The
  field-guide renderings ('fetch-the-gun', 'kook-kook', 'cookay-cok', 'yekkop') are not named in any XC label; they
  are assumed inside the song/call clips, where cackle bouts alternate with tonal notes.
- **"Duet":** XC745758 is labelled "duet, song" by the recordist (two birds on powerlines); no published study of
  duetting in this species was found, so the 'duetter' tag was not given.
- **Backgrounds:** XC1062536 common bronzewing; XC745758 willie wagtail (a whistle at ~3.5-5 kHz near 7 s) and musk
  lorikeet, high-passed at 450 Hz by the recordist; XC656886 sulphur-crested cockatoo and little raven; XC935532 has
  another bird's notes at ~3.5-4.5 kHz (none listed).
- **Dropped after download:** XC1072016 (French Island, 3.9 s, mostly noise and one burst), XC1176848 (Blue Mountains;
  song under a high, steady broadband noise floor). Their mp3/html stay in `raw/`.
- XC571165 is long (3.4 min) and sparse: one harsh cough every few seconds from a territorial bird.
- Measured: cackles are harmonic stacks on ~0.6 kHz (partials at ~1.19, 1.79, 2.37, 2.95 kHz ...) reaching ~10 kHz;
  tonal notes f0 ~0.9 kHz with a strong partial at ~1.85 kHz; begging chips rise ~1.2 -> 2.5 kHz. Fit band 450-9000 Hz,
  songbird body (0).
- **Indigenous names:** XC505693's remarks give **Yan-Guk** in Woi wurrung (Wurundjeri, Melbourne), translation by
  Wurundjeri Elder Auntie Gail Smith; recorded in `names_local.json` with that source. Gould's text also records
  "Goo-gwar-ruck, Aborigines of the coast of New South Wales" (language not named; not added). Cite the names only and
  seek permission before wider use.
- **No size/weight source beyond length:** 26-30.5 cm is from Dutch Wikipedia; no weight was found, so none is given.
- **Anatomy** is group-level (songbird); no wattlebird syrinx study was found, and no paper on its calls (SCIENCE_BIRD
  is empty). Wolstenholme (1927, *Emu* 26:302-304, "The Little Wattle-Bird") exists (Crossref) but was not read.
- Facts paraphrased from Wikipedia (English and Dutch, CC BY-SA), Birds in Backyards (BirdLife Australia), Gould's text
  and the IOC list.

### Magpie-lark (added 2026-12-01, Melbourne batch)

| bird | count | ids | plate |
|---|---|---|---|
| magpielark | 9 | 953174, 288170 (B), 572289 (duets); 935425, 187500 (B), 1176847, 492088 (calls); 522740 (alarm?); 115519 (B, begging) | Gould, *The Birds of Australia* vol. II pl. 54, *Grallina Australis*, Pied Grallina (male, and female on the mud nest; IA `birdsAustraliav2Goul` leaf 224; BHL part 312981) |

All xeno-canto, CC BY-NC-SA 4.0 except XC115519 (CC BY-NC-SA 3.0); recordists Romuald Mikusek, nick talbot, James Lambert,
Faustino Hollmann, Toby Esplin, Friends of Black Hill and Morialta Inc. Four clips are from Victoria (East Melbourne,
Parkville, Cape Otway, Lake Fyans), two from the Adelaide area, one from Sydney and two from Brisbane. ND, CC BY-SA and CC0
were not used. Plate public domain (lettered "J. Gould and H. C. Richter del et lith.", "C. Hullmandel Imp."). No extra
plate.

- **Few usable recordings.** 53 of the 68 quality-A magpie-lark clips on xeno-canto are ND, and most of the rest are
  from Queensland, the Northern Territory or Western Australia. So the set is small (9) and the clips are short
  (5-9 s, except the 45 s begging clip), and three are quality B (XC288170, XC187500, XC115519, all with a high noise
  floor or broadband background).
- **Duets:** only three clips hold the antiphonal duet: XC953174 (Lake Fyans, labelled "song"), XC288170 (Parkville,
  "a pair calling") and XC572289 (Brisbane, "short duet"). Which partner gives which note is not known. The 'duetter'
  tag is set in info.json so NATURAL mode pairs two birds.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. XC522740
  is labelled "call" with the recordist's "? in alarm"; XC115519 holds begging bursts and calls from different birds.
- **Dropped after download:** XC446146 (Penrith, 68 s, quality B; many other birds, and part of the mp3 failed to
  decode), XC597600 (Brisbane, quality B; about six birds plus figbirds, drongos, lorikeets and honeyeaters),
  XC640437 (Brisbane; another bird's low notes under the calls). Their mp3/html stay in `raw/`.
- **Backgrounds:** XC522740 has steady insect ticking at ~4.5 kHz; XC492088 was noise-reduced and high-passed at 300 Hz
  by the recordist.
- Measured: notes have their main energy at ~2.2-2.6 kHz (Cape Otway) or ~4.2 kHz (Sydney, Adelaide Hills, Brisbane),
  duet notes ~2.3-4.5 kHz, all with fine, closely spaced sidebands (a fast buzz) up to ~8 kHz. Fit band 1200-8000 Hz,
  songbird body (0).
- **Authority:** GBIF and Wikispecies give (Latham, 1802), Wikipedia says Latham described it in 1801; we used 1802.
- **Indigenous names:** Gould's text records two Western Australian names ("By-yoo-gool-yee-de", lowland; "Dil-a-but",
  mountain districts); Wikipedia lists Gamilaraay/Yuwaalaraay *barriindjiin* and Dharug *birrarik*. None is from
  Victoria and none was checked at a primary source, so none was added.
- **Anatomy** is group-level (songbird); no magpie-lark syrinx study was found. The duet papers in SCIENCE_BIRD (Hall &
  Magrath 2000, 2007; Hall 2000; Rek & Magrath 2016) were checked through Crossref; only Hall (2000)'s abstract was read.
- Facts paraphrased from Wikipedia (CC BY-SA), Birds in Backyards (BirdLife Australia), Hall (2000), Gould's text and
  the IOC list.

### Spotted dove (added 2026-12-01, Melbourne batch)

| bird | count | ids | plate |
|---|---|---|---|
| spotteddove | 11 | 1002930, 879489, 879491, 877987 (China: Shanghai, Hong Kong, Zhejiang), 1054704 (Bangkok), 681920 (Laos), 186558 (Coburg, Melbourne; B) ('coo-coo-croo' song); 875469 (fast song with wing beats, Shanghai); 999942, 839569, 877988 (soft phrases labelled 'call', Shanghai/Zhejiang) | Pauline Knip, in C. J. Temminck, *Les Pigeons* vol. I (Paris, 1808-1811), pl. XLIII, "Colombe à nuque perlée" (*Columba tigrina* in the text; no printed title on the plate) (IA `pigeons00temm` leaf 251) |

All xeno-canto, CC BY-NC-SA 4.0 (recordists Ray Tsu, Geoff Carey, 小菜鸟, Bo Shunqi, Sam Hambly, Bram Piot, nick
talbot). Ten are quality A from the **native range** of the eastern forms that were released in Melbourne in the
1860s (*chinensis*: Shanghai x5, Zhejiang x2, Hong Kong x2; *tigrina*: Bangkok, Vientiane); one, XC186558, is a
quality-B clip from **Coburg, in Melbourne's northern suburbs** (2011), included as the local voice. ND, CC BY-SA and
CC0 were not used. Plate public domain (Knip died 1851).

- **Why native recordings:** only 8 non-ND Australian clips exist on xeno-canto, one quality A (Yulara, NT; insect
  chorus) and the Melbourne ones B/C with traffic. XC1055105 (Brighton, Melbourne; quality B) was downloaded and
  dropped: the bird is faint under road noise. XC1197935 (Yulara) and XC804383 (Hangzhou; other birds singing over
  it) were dropped too.
- **No South Asian clips.** Most quality-A Indian and Sri Lankan clips are ND. Indian birds (*suratensis*, sometimes
  split as 'western spotted dove') add extra end notes the eastern birds lack; Melbourne's birds are eastern, so the
  set is eastern only.
- **Filtered clips:** XC879489 and XC879491 (Hong Kong) were low-passed at 1.5 kHz by the recordist, so the upper
  harmonics of the rough 'croo' are weaker in them. XC879491 was recorded through roof tiles; a second bird alternates.
- **'In net':** XC877987 and XC877988 give the recording method as 'in net'; the sound is ordinary coo phrases.
- **Call types weren't checked by listening.** The 'call' clips look like softer/shorter versions of the song phrase
  in the spectrogram; the grouping follows the recordists' labels.
- Measured: phrase = two (or three) short arched notes, then a longer, rough, harmonic-rich 'croo' falling in pitch,
  often a short final note; fundamental ~0.5-0.95 kHz, harmonics to ~1.5-2 kHz. Fit band 300-1800 Hz, dove body
  (closed-mouth cooer, like the pigeon).
- **Anatomy:** no spotted-dove syrinx or neck-sac study exists; the closed-beak model comes from pigeons and ring doves
  (Goller & Larsen 1997; Riede et al. 2016). Garrett & Walker (Birds of the World) and Jack (1968, Emu) are cited as
  references only (not read).
- **Plate:** the plate shows the eastern form (Temminck's *Columba tigrina*, from China, Java, Timor). It paints the
  feet yellow; live birds' feet are deep pink, which the 3D look uses. A later owner pencilled
  "Colombe à Nuque Écai[llée]" and "55" on the sheet.
- Facts paraphrased from Wikipedia (CC BY-SA), BirdLife Australia, NZ Birds Online, Temminck's text and the Riede et al.
  abstract. No Indigenous name is given (it is an introduced bird in Australia; none found in a citable source).

### Silvereye (added 2026-12-01, Melbourne batch)

| bird | count | ids | plate (Gould, *The Birds of Australia*) |
|---|---|---|---|
| silvereye | 10 | 1166620, 935907, 997258, 935524 (B) (Victorian song), 504651, 502716 (Tasmanian song; 502716 with golden whistler mimicry); 935513, 503535 (contact calls); 1163887 (buzzy calls); 603330 (flock calls, Phillip Island) | vol. IV pl. 81, *Zosterops dorsalis*, Grey-backed Zosterops, "J. Gould and H. C. Richter del et lith.", "C. Hullmandel Imp." (IA `birdsAustraliav4Goul` leaf 336; BHL part 313209, checked via its DOI 10.5962/p.313209) |

All xeno-canto, CC BY-NC-SA 4.0 (recordists Romuald Mikusek, Zebedee Muller, Iain Woxvold, Ramit Singal). Seven
Victorian clips (Wilsons Promontory x2, Phillip Island, Cape Otway, Hordern Vale, Port Fairy, Marysville), six quality A
and one B (XC935524); three quality A from northern Tasmania (Latrobe, Don, Bakers Beach). The Tasmanian (nominate,
grey-throated) birds are included on purpose: many cross Bass Strait to winter in Victoria, so they are part of
Melbourne's winter flocks. ND, CC BY-SA and CC0 were not used. Plate public domain (Gould died 1881, Richter 1902).

- **No clip from Melbourne itself.** The only Melbourne-area non-ND clips were XC1072336 (One Tree Hill, Dandenong
  Ranges; B, flock very faint, dropped) and XC685701 (Reservoir; B, type 'uncertain', five background species; not
  downloaded). XC1091171 (Narawntapu, Tas.) was dropped for heavy noise-reduction artefacts.
- **Noise:** XC997258 (Marysville, the only 'full song' clip) has a faint steady whine at ~6.5 kHz, inside the fit band.
  XC603330 is a whole flock, several birds at once.
- **Mimicry:** XC502716 includes golden whistler imitations (rising whistles ~5-7.5 kHz), as the recordist notes.
- **Call types weren't checked by listening.** 'Buzzy call' (XC1163887) is our name for the pulsed rasps; XC says only
  'call'. The flight 'cli-cli' call is not separately labelled in any chosen clip.
- **Urban pitch:** city silvereyes sing and call higher and slower than country birds (Potvin et al. 2011); our clips
  are mostly from parks and coast, so a Melbourne garden bird may sit slightly higher.
- Measured: song notes ~3-5.5 kHz (fast slurs), contact call sliding ~4.3 to 3.5 kHz, buzzy calls with harmonic bands
  from ~2.8 kHz, mimicry to ~7.5 kHz. Fit band 1800-8500 Hz, songbird body.
- **Extra plates:** none. Buller's 1st edition (1873, IA NHM243352) has a Silver-eye text but no plate was found for
  it in the scan; the 1888 edition was not checked.
- **Anatomy:** no silvereye syrinx study exists; the songbird model is general. Robertson (1996), Potvin et al. (2014)
  and Potvin & Clegg (2015) are cited from their titles only (abstracts not reachable).
- Facts paraphrased from Wikipedia (CC BY-SA), BirdLife Australia, NZ Birds Online, Gould's text and the abstracts of
  Potvin et al. (2011) and Potvin & Parris (2012). Māori name tauhou from NZ Birds Online and Wikipedia; no Australian
  Indigenous name was found in a citable source, so none is given.

### Eurasian collared dove (added 2026-12-01)

| bird | count | ids | plate |
|---|---|---|---|
| collareddove | 11 | 1142928, 659767, 635436, 890276 (perch-coo song); 918601 (male coos + female answering from the nest); 366103 (nest coos); 726673, 379502, 840250, 800788, 518421 ('kwurr' flight / excitement calls; 726673 also has coos) | H. E. Dresser, *A History of the Birds of Europe* vol. VII (1871-81), pl. 464, fig. 2 "Collared Turtle-Dove, *Turtur risorius*" (fig. 1 is the Isabelline turtle-dove), "J. G. Keulemans lith.", "Hanhart imp." (IA `historyofbirdsof17dres` leaf 82) |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Christian Bøggild, Olivier Swift, Susanne Kuijpers, Geoff
Carey, Mats Olsson, Joost van Bruggen, Lars Edenius, Timo Schnabel, Jorge Leitão, David Hammarberg, Sean Ronayne).
Spain 2, France 2, Netherlands 3, Sweden 3, and one from the native Asian range (Turpan, Xinjiang, China). ND, CC BY-SA
and CC0 were not used. Plate public domain (Keulemans died 1912).

- **No Mexican clips.** xeno-canto has no quality-A recording from Mexico and nothing at all from Mexico City or
  central Mexico (the nearest are quality B/C from Nuevo León, Sinaloa, Veracruz, Yucatán, Oaxaca, Baja California).
  Three Mexican quality-B clips were downloaded and dropped: XC381881 (cicada bands over the coos), XC381882 (faint
  coos, display wing claps), XC1196190 (Tijuana; traffic rumble dominates). US clips are quality B too. The species
  is native to the Palearctic, so the preset uses European and Asian birds; the coo is the same three-note song.
- **Also dropped:** XC621403 (Ireland: songbird chorus over the coos) and XC891811 (Crete: a steady hum at the
  coo's own pitch runs through the clip).
- **Call types weren't checked by listening.** Grouping from the recordists' labels plus our spectrograms. 'Kwurr'
  is the field-guide name for the harsh flight/excitement call (Wikipedia: 'chrrai'); XC800788 is labelled
  "alarm call, call". XC366103's caller (male or female) is unknown; its nest coos keep more harmonics than perch-coos.
  XC518421 has another bird's buzzy notes near 1.5 kHz. XC890276 was noise-reduced and high-passed (200 Hz) by the
  recordist; XC918601 has kitchen sounds in the background.
- Measured: perch-coos are near-pure tones, f0 ~0.47-0.6 kHz (differs between birds); 'kwurr' calls f0 ~0.55-0.75 kHz
  with strong harmonics to 3-4 kHz. Fit band 300-3000 Hz, dove body (closed-mouth cooer).
- **Anatomy:** the collared dove's own syrinx is described (Berkhoudt et al. 1994; Ballintijn & ten Cate 1997, from
  the abstracts); the closed-beak oesophagus filter comes from ring dove studies (Beckers et al. 2003; Riede et al.
  2004). Whether the 'kwurr' is given with the bill open is not documented.
- **Plate name:** Dresser's *Turtur risorius* is this species (wild birds of Turkey, Bulgaria and southern Asia,
  later named *Streptopelia decaocto*); the name *risoria* now belongs to the domestic Barbary dove. His text says
  that in 1871-81 it lived in Europe only in Turkey. The paper tint makes the plate look warmer than the bird.
- **Spanish names** (tórtola turca, paloma turca de collar, paloma habanera, tórtola de collar) from Spanish
  Wikipedia; stored in info.json `spanish_names` and the overview.
- Facts paraphrased from Wikipedia (EN, ES; CC BY-SA), Dresser's text and the cited abstracts (OpenAlex/Crossref).
  The Auk PDF on SORA refused scripted access.

### Vermilion flycatcher (added 2026-12-01)

| bird | count | ids | plate |
|---|---|---|---|
| vermilion | 11 | 637198, 651852 (song, Oaxaca); 457116 (song, Michoacán); 809466 (song, Tabasco); 898083 (song, Texas); 941805 (call + song, Arizona); 778478 (pre-dawn song, Arizona); 299101 (flight song + bill snaps, Texas); 924238 ('peent' calls, Oaxaca); 383045 ('peent' calls of a female or young, State of Mexico, quality B); 941804 (female calls: 'peent', buzzy trills, bill snaps, wingbeats; Arizona) | J. Cassin, *Illustrations of the Birds of California, Texas, Oregon, British and Russian America* (1853-56; 1862 issue), pl. 18, *Pyrocephalus rubineus*, "The Crowned Flycatcher", "On Stone by Wm. E. Hitchcock", "Lith. Printed & Col'd by J. T. Bowen, Phil." (IA `illustrationsofb00cass` leaf 234) |

All xeno-canto, CC BY-NC-SA 4.0, quality A except XC383045 (B) (recordists Manuel Grosselet, Paul Marvin, Radek
Grochowski, Richard E. Webster). Mexico 6 (Ciénegas de Lerma, State of Mexico; Zitácuaro, Michoacán; San Agustín
Etla, San Pablo Etla and Oaxaca de Juárez, Oaxaca; Puerto Ceiba, Tabasco), Texas 2, Arizona 3. ND, CC BY-SA and CC0
were not used. Plate public domain (1853-56).

- **Central Mexico:** xeno-canto has nothing from Mexico City itself. The nearest quality-A clip is Zitácuaro
  (Michoacán); XC383045 (Ciénegas de Lerma, State of Mexico, quality B) was kept because it is clean. XC744646
  (Texcoco, quality B) was too noisy and was dropped. Songs mostly come from the Oaxaca valley (subspecies
  *mexicanus*, as in Mexico City). The Mexico City birds are well studied (Ríos-Chelén and colleagues).
- **US clips for rarer types:** pre-dawn song (XC778478), flight song (XC299101) and female calls (XC941804).
- **Dropped after download:** XC181096 (Morelia fledgling calls, low signal), XC744646 (see above), XC622251
  (flight song over a steady insect tone and doves), XC622959 (broadband noise bursts), XC782415 (Monte Albán calls,
  three background species).
- **Background:** XC809466 has a steady insect band near 6 kHz, XC898083 a faint insect tone near 5 kHz, XC457116
  another bird's paired notes near 3.5 kHz, XC651852 other birds' buzzy notes. Bill snaps (XC299101, XC941804) and
  wingbeats (XC941804) are not vocal.
- **Call types weren't checked by listening.** Grouping from the recordists' labels plus our spectrograms. XC383045
  is "female or young" per the recordist. The buzzy trill blocks in XC941804 are taken to be the female's 'tjee' call.
- Measured: song notes ~3-6 kHz (intro pips lowest, trill highest) with harmonics to ~10 kHz; 'peent' calls ~3.5-5.5
  kHz. Fit band 2500-9000 Hz.
- **Body:** songbird model (body 0) as for the kingbird and piha, although this is a suboscine: the kiskadee study
  (Amador et al. 2008) shows pitch driven by air-sac pressure, not syrinx muscles. No syrinx study of this species.
- **Taxonomy:** IOC follows the 2016 split (Carmi et al.): *P. obscurus* (this bird), *P. rubinus* (scarlet
  flycatcher, southern South America), *P. nanus* and *P. dubius* (Galápagos). Cassin's plate shows Texas / New Mexico
  birds under the old name *P. rubineus*; they belong to *P. obscurus*. Hitchcock's life dates are not known to us.
- **Spanish names** (mosquero cardenal, saca-tu-real, turtupilín) from Spanish Wikipedia; in info.json
  `spanish_names` and the overview.
- Facts paraphrased from Wikipedia (EN, ES; CC BY-SA), Cassin's text and the cited abstracts/titles (Crossref,
  OpenAlex). The Ríos-Chelén et al. 2012 abstract was not available; only its title is used.

### Black phoebe (added 2026-12-01)

| bird | count | ids | plate |
|---|---|---|---|
| blackphoebe | 10 | 754227 (song, Toluca, State of Mexico); 559241 (song, Sinaloa); 1002899, 875440, 486800 (song, California); 632219 (dawn song, Arizona); 665525, 840765, 1084262 ('tsip' calls, Oaxaca); 325494 (begging juveniles + adult calls, Morelos) | J. J. Audubon, *The Birds of America*, octavo ed. (1840-44), vol. I pl. 60 "Rocky Mountain Flycatcher. (Swamp Oak. Quercus Aquatica.) Male", "Drawn from Nature by J. J. Audubon F.R.S. F.L.S.", "Lith'd Printed & Col'd by J. T. Bowen, Philad'a" (NYPL image 108317, via Wikimedia Commons); extra plate in `plates/`: Havell pl. CCCCXXXIV (1838), fig. 6 *Tyrannula nigricans* (Univ. of Pittsburgh copy via Commons) |

All xeno-canto, quality A, CC BY-NC-SA 4.0 (recordists Manuel Grosselet, Isain Contreras Rodríguez, Ed Pandolfino,
Paul Marvin, Richard E. Webster). Mexico 6 (Parque Sierra Morelos, Toluca, State of Mexico; Mazatepec, Morelos;
three Oaxaca sites; Los Mochis, Sinaloa), California 3, Arizona 1. ND, CC BY-SA and CC0 were not used. Both plates
public domain (Audubon died 1851).

- **Central Mexico covered:** the song comes from Toluca (State of Mexico, quality A) and the begging calls from
  Morelos; xeno-canto has nothing from Mexico City itself. The species was described from the Mexican plateau, type
  locality later restricted to the Valley of Mexico. A quality-B song from Ciénegas de Lerma (XC253360) was not used.
- **Dropped after download:** XC391570 (Tuxtla Gutiérrez 'peek' calls, high noise floor) and XC277742 (Arcata
  pre-dawn roost calls and song; iPhone recording with strong hiss and rumble).
- **Background:** XC559241 has a faint steady insect tone near 4.4 kHz; XC875440 another bird's low trills; XC632219
  other birds lower down and an interval shortened by the recordist.
- **Call types weren't checked by listening.** Grouping from the recordists' labels plus our spectrograms. The 'wee'
  call at the nest (Ferree et al. 2021) is not in our set; nor are alarm or chatter calls.
- Measured: song notes ~4.5-7.5 kHz (burry, harmonics above); 'tsip' calls sweep ~6 to 3.5 kHz; begging notes ~5-6
  kHz. Fit band 2500-9000 Hz.
- **Body:** songbird model (body 0) as for the kingbird, piha and vermilion flycatcher, although this is a suboscine
  (pitch driven by air-sac pressure in the kiskadee; Amador et al. 2008). No syrinx study of this species.
- **Plates:** Cassin's *Illustrations* does not figure the black phoebe (the *Biologia Centrali-Americana* plates were not checked), so
  Audubon's are used. His "Rocky Mountain Flycatcher" (*Tyrannula / Muscicapa nigricans*) is this species. The NYPL
  octavo scan includes the facing text page and a colour chart, cropped off; the plate paper makes the black look
  browner than the bird.
- **Spanish names** (mosquero negro in Mexico; mosquero de agua, tigüín de agua, febe guardarríos, viudita de río
  elsewhere) from Spanish Wikipedia; in info.json `spanish_names` and the overview.
- Facts paraphrased from Wikipedia (EN, ES; CC BY-SA) and the Ferree et al. abstract. Wolf's Birds of the World
  account (doi 10.2173/bow.blkpho.01) is cited as the standard reference but was not read (paywalled).

### Bewick's wren (added 2026-12-01, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| bewickswren | 11 | 307445, 314413, 324443, 382222, 687852, 872208, 152456 (song); 383784 (calls and song); 687850, 383782 (calls; 383782 buzzy); 977825 (alarm scolds) | J. J. Audubon, *The Birds of America* (Havell) pl. 18 (No. 4, 1827), *Troglodytes bewickii* "Bewick's Wren", male (Univ. of Pittsburgh scan via Commons, a re-lettered later state); extra plate in `plates/`: the first state of the same plate, "Bewick's Long-tailed Wren" (National Gallery of Art copy, accession 32159, via Commons) |

All xeno-canto, all Mexico City (Lomas de Bezares in Miguel Hidalgo, Coyoacán, Viveros de Coyoacán, Ciudad Universitaria /
REPSA, Pedregal de San Ángel, Xochimilco, Milpa Alta), 2,200-2,900 m, quality A. CC BY-NC-SA 4.0 except XC152456
(CC BY-NC-SA 3.0). Recordists: Manuel Grosselet (7), Alán Palacios, Alejandro Gama, Matthew L. Brady. ND, CC BY-SA and
CC0 were not used. Plates public domain (Audubon died 1851, Havell 1878). Fit band 2000-9000 Hz, songbird body (0).

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. XC383784 is
  labelled "call, song" and holds both.
- **Mostly one recordist, some shared sites:** four clips come from Lomas de Bezares (2016-2017), so some may be the same
  bird; two from the same day in Coyoacán (2021).
- **Dropped after download:** XC419035 (UNAM botanical garden; steady background bands near 3 and 5 kHz), XC818087
  (begging calls, Iztapalapa; noisy, and not a main call type), XC683378 (subsong; not checked, too many clips already).
  Their mp3/html stay in `raw/`.
- **Background:** XC314413 lists a house finch and cedar waxwing, XC382222 an Inca dove, XC383782 a canyon towhee,
  XC977825 an American bushtit (all faint in the spectrograms). XC307445 has quiet chatter of other birds between songs.
  XC152456 has a raised noise floor below about 2 kHz (outside the fit band).
- Measured: song notes ~2.5-7 kHz (most energy 3.5-5.5 kHz), down-slurs from ~7-8 kHz, buzzy harmonic notes from ~2.5
  kHz, trills of 6-10 notes; calls dry clicks and broadband buzzes ~2-9 kHz. In XC382222 a second sweep at 6-10 kHz
  overlays each down-slur without moving like a harmonic: probably two-voice singing, not verified.
- **Plate states:** the Pittsburgh copy is lettered "Bewick's Wren, Troglodytes Bewickii, Aud. Male. Iron Wood or Wahoo.
  Ulmus alata." and "PLATE XVIII"; the 1827 first state (NGA) reads "Bewick's Long-tailed Wren" and "Plate 18". The
  re-lettering date is not printed. The NGA released its digital image as CC0; the plate itself is public domain.
  `bhl_url` empty (BHL blocks scripted access).
- **Anatomy** is group-level (songbird); no Bewick's wren syrinx study was found. Miller (1941) and Fish (1953) are cited
  by title only (verified on Crossref; not read).
- Spanish names from Spanish Wikipedia (cucarachero colinegro, saltapared cola larga, chivirín cola oscura, saltapared
  tepetatero) and the IOC multilingual list v15.2 (Cucarachero colinegro).
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA), the IOC list and GBIF.

### Canyon towhee (added 2026-12-01, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| towhee | 10 | 737287, 579549, 419031, 678347, 809119 (dawn), 707931 (song); 459057 (chips); 419032 (flight calls and song); 947327, 816696 (pair-reunion duets, Arizona) | Baird, Cassin & Lawrence, *The Birds of North America*, Atlas (1860), pl. XXIX, *Pipilo mesoleucus* "Cañon Finch", lettered for the Pacific Railroad Surveys (35th parallel), Bowen & Co. lith. (Smithsonian copy, IA `birdsofnorthamer1860bair` leaf 0139) |

Xeno-canto, quality A, CC BY-NC-SA 4.0. Eight clips from Mexico City (Lomas de Bezares, Álvaro Obregón, Tláhuac,
Parque Las Maravillas in Topilejo) and the State of Mexico (Volcán El Pino), 2,200-3,000 m, by Manuel Grosselet (5),
Isain Contreras Rodríguez and Alán Palacios. The two duets are from Arizona (Scott Crabtree): xeno-canto has no Mexican
recording labelled as a duet. ND, CC BY-SA and CC0 were not used. Fit band 1500-9000 Hz, songbird body (0).

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms.
- **Duet:** documented here by the recordists' labels ("pair reunion duet", XC816696; "contact calls, followed by two
  examples of pair reunion call", XC947327; other xeno-canto recordists label "interaction duets" and "squeal duets").
  Marshall (1964) is the classic study of brown-towhee calls but we could not read it (only its opening text, via
  OpenAlex, which covers pairing for life, not the duet). The 'duetter' tag rests on the recordings.
  Only the squeal part of a duet is tonal; the model is one bird, so it can imitate only one voice at a time.
- **XC816696** has hiss above ~10 kHz (outside the fit band) and the duet is short (about 3 s of a 41 s clip).
- **Dropped after download:** XC747199 (Laguna de Texcoco; many other birds over the song), XC792659 (Xochimilco; chatter
  call in a high noise floor). Their mp3/html stay in `raw/`.
- **Background:** XC419032 lists a Bewick's wren, XC459057 an acorn woodpecker, XC707931 an eastern meadowlark, XC809119
  a blue-throated mountaingem and song sparrow, XC816696 a cactus wren and Bell's vireo, XC947327 a black-throated
  sparrow (all faint in the spectrograms).
- Measured: song notes are steep down-sweeps ~6 to 2.5 kHz with overtones to ~9 kHz, or hooked notes ~2.5-4.5 kHz in fast
  trills; XC678347 pairs a pure arched note ~3-4 kHz with a separate high hooked note ~6-9 kHz (possibly two-voice, not
  verified); chips f0 ~1.8 kHz with partials to ~9 kHz; duet squeals ~7-9.5 kHz.
- **Plate:** the artist is not lettered; Bowen & Co. lithographed it. It shows a northern bird (*mesoleucus*, New Mexico)
  with a rufous cap; Mexico City birds have a plainer crown. Cassin's *Illustrations* pl. 17 "Pipilo fusca, The Cañon
  Finch" was considered but not used: its bird, with a rufous throat and no cap, looks like a California towhee (then the
  same species). Pencilled "Cañon Finch" under the plate cropped out. `bhl_url` empty (BHL blocks scripted access).
- **Anatomy** is group-level (songbird); no towhee syrinx study was found. Zink & Dittmann (1991) cited by title.
- Spanish names from Spanish Wikipedia (rascador viejita, rascador pardo, toquí pardo, arroyero, tarengo) and the IOC
  multilingual list v15.2 (Toquí pardo).
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA), the Audubon field guide, Marshall (1964, opening
  text), the IOC list and GBIF.

### Lesser goldfinch (added 2026-12-01, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| goldfinch | 10 | 678358, 678359, 419038 (with mimicry), 587177 (with imitations), 331908 (song; mostly whistles and 'chig' notes) (song); 428720, 428721 (calls and song); 428724, 587174 (calls: whistles, 'chig' notes, harmonic calls); 755164 (begging) | Baird, Cassin & Lawrence, *The Birds of North America*, Atlas (1860), pl. LIV fig. 1, *Chrysomitris mexicanus* "Mexican Goldfinch" (black-backed male), first issued as Birds pl. XVI of the US and Mexican Boundary Survey; figs. 2-3 are white-collared seedeaters (Smithsonian copy, IA `birdsofnorthamer1860bair` leaf 0239) |

All xeno-canto, quality A, CC BY-NC-SA 4.0: Mexico City (UNAM Botanical Garden, Iztapalapa) and the State of Mexico
(Nabor Carrillo near Texcoco, Volcán El Pino), 2,200-2,700 m. Recordists: Manuel Grosselet (7), Alán Palacios (2),
Esaú Toaki Villarreal. ND, CC BY-SA and CC0 were not used. Fit band 1800-10000 Hz, songbird body (0).

- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. XC331908 is
  labelled "song" but holds mostly the plaintive whistles and 'chig' notes. Mimicry is per the recordists (XC419038,
  XC587177); which species are imitated was not identified.
- **Shared sites:** three clips from Nabor Carrillo on one day (2018-07-24), two from Iztapalapa on one day and two from
  Volcán El Pino on one day; some are probably the same birds.
- **Dropped after download:** XC1189704 (Universidad Justo Sierra; bird faint in a high broadband noise floor),
  XC419997 (Topilejo; many other birds), XC669250 (Toluca; loud insect band at 5-7 kHz). Their mp3/html stay in `raw/`.
- **Background:** XC587174 and XC587177 list a great-tailed grackle (faint).
- Measured: song notes ~2.5-8 kHz (most energy 3.5-5 kHz), sweeps to ~10 kHz; whistles level or falling ~5 to 3.5 kHz;
  harmonic calls f0 ~2-3.5 kHz; 'chig' notes broadband ~2-9 kHz; begging notes ~4-6 kHz.
- **Plate:** artist and lithographer not lettered. The plate has two other figures (white-collared seedeater, male and
  female); the whole plate is used, not cropped to fig. 1. Pencilled owner's names below the lettering cropped out.
  No Audubon or Cassin single-species plate was found quickly (Audubon's octavo pl. 183 "Arkansas Goldfinch" exists but
  no scan was fetched). `bhl_url` empty (BHL blocks scripted access).
- **Anatomy** is group-level (songbird); no goldfinch syrinx study was found. Coutlee (1971) cited by title only.
- Spanish names from Spanish Wikipedia (jilguero menor, cápita negra, jilguerito dominico, jilguero aliblanco and regional
  names) and the IOC multilingual list v15.2 (Jilguero menor).
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA), the IOC list and GBIF.

### Berylline hummingbird (added 2026-12-01, Mexico City batch)

| bird | count | ids | plate |
|---|---|---|---|
| hummingbird | 9 | 382221, 382220 (B), 564274 (song); 678631, 169395, 756935 (calls); 1031179 (flight calls); 333647, 611100 (alarm) | J. Gould, *A Monograph of the Trochilidae* vol. V (1861), *Amazilia beryllina* "Berylline Amazili", three birds, J. Gould and H. C. Richter del. et lith., Hullmandel & Walton imp. (Smithsonian copy, IA `monographTrochi5Goul` leaf 0124) |

All xeno-canto. Mexico City (Lomas de Bezares x2, Tlalpan), State of Mexico (El Seminario, east of the city), Morelos
(Tepoztlán) and Oaxaca (Jardín Botánico x2, Soledad Etla, Teotitlán del Valle), 1,600-2,500 m. Quality A except XC382220
(B). CC BY-NC-SA 4.0 except XC169395 (CC BY-NC-SA 3.0). Recordists: Manuel Grosselet (6), Alán Palacios, Esaú Toaki
Villarreal, Micah Riegner. ND, CC BY-SA and CC0 were not used.
Fit band 1500-12000 Hz, open-mouth non-songbird body (1).

- **Why not all Mexico City:** xeno-canto has only a handful of berylline hummingbird clips from the Valley of Mexico,
  most quality B (Xochimilco, Coyoacán, Tlalpan, CU); the A-quality ones are used, plus one B song, and the rest come
  from Oaxaca and Morelos (same nominate-group highland birds).
- **Body choice (1, not 0):** Riede & Olson (2020) found a two-sided, songbird-like syrinx with several intrinsic muscle
  pairs, sitting in the neck, sound from flow-driven labia and membranes, and a short windpipe; Monte et al. (2020)
  found similar features in the black jacobin. No study shows a songbird-style pitch split between the two sides, which
  Carol's songbird body assumes. So body 1 (two coupled sources, open mouth) was chosen; this is a judgement, not a
  measured fact. Bill gape while calling is unknown.
- **Band:** calls have f0 ~1.8-3 kHz with partials to 14-16 kHz; songs sit at ~7-12 kHz. fmax 12000 matches Carol's
  12 kHz analysis limit; the top partials are left out.
- **Call types weren't checked by listening.** Grouping is from the recordists' labels plus our spectrograms. XC382220
  and XC382221 are from the same place and day (probably one bird), as are XC564274 and XC611100 (same garden, different
  dates). XC611100 ("alarm call", long harmonic notes) is not from a mist-netted bird per its remarks, unlike the
  recordist's XC564273/XC611102, which were not used.
- **Dropped after download:** XC956892 (Oaxaca; steady tonal interference bands at 5-11 kHz), XC334391 (Chiapas; faint,
  other birds), XC1029627 (Tlaxcala, quality B; "not seen, but it must be this species", lots of other birds). Their
  mp3/html stay in `raw/`.
- **Background:** XC333647 has traffic and people (labelled by the recordist) and a Mexican jay; XC382220/1 a house
  sparrow; XC564274 a tropical kingbird and white-throated towhee; XC678631 a lesser goldfinch; XC756935 a Wilson's
  warbler and steady insect bands near 4.5 and 7 kHz.
- **Plate:** no crop; leaf 0122 is the tissue guard. The plate number is read from the OCR of the volume's list of plates
  and may be off. `bhl_url` empty (BHL blocks scripted access).
- **Spanish names** from Spanish Wikipedia (amazilia berilina, amazilia berilia, colibrí colicastaña, colibrí de berilo,
  colibrí berilo) and the IOC multilingual list v15.2 (Amazilia berilina). Genus: IOC 15.2 uses *Saucerottia*.
- Facts paraphrased from Wikipedia (English and Spanish, CC BY-SA; the song and call descriptions there are quoted from
  a field guide, so we paraphrase them), Gould's text, the abstracts of Riede & Olson (2020), Monte et al. (2020) and
  Baptista & Schuchmann (1990), the IOC list and GBIF. Jarvis et al. (2000) is cited by title.
