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
