// SCENE tab: a soundscape you play like a synth. Pick a habitat as a realistic starting point (its birds, how sound
// carries there, its background), then tweak freely with the knobs: ACTIVITY, ECHO, AMBIENCE, WIDTH, DISTANCE, plus
// CALL AND RESPONSE (birds take turns, reply, duet) and MOVEMENT (still, hopping, fly-by, centre). Each bird has its own hidden
// spot (left-right and near-far, scattered when the habitat loads); WIDTH and DISTANCE scale those spots for all birds.
// BIRDS tiles light up while a bird sings (tap = mute, hold = solo / volume / pitch / remove). EXPERIMENTAL holds the
// stranger tools: TIME (tape speed), OCTAVES (spread the flock over octaves), KEYS (the keyboard steers the flock),
// TONE, TEMPO ECHO and FREEZE (a granular cloud over the last 4 seconds). (CHOIR and GRID were removed: too subtle.)
// The background sounds are made from filtered noise in the browser, so there is never a bird in them.
// The scene's birds use engine slots SLOT0.. on their own outputs (worklet outputs 1 and 2): their distance (level,
// air absorption, echo) and the room's echo and FREEZE apply to them only.
// CPU: each bird that is singing costs ~10% of a Pi 5 core (the audio thread), so maxVoices() caps how many sing at once.
import { icon } from './icons.js';
import { Knob } from './knob.js';
import { FX_PARAMS } from './fx.js';
import { noteName } from './scales.js';
import { XYPad } from './xypad.js';

const SLOT0 = 20, MAXBIRDS = 16;
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const seed = (str) => { let h = 2166136261; for (const c of str) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return (h >>> 0) / 4294967296; };

const REGIONS = ['Australia and New Zealand', 'Europe and Asia', 'The Americas', 'Africa'];
export const HABITATS = {
  tasmania: { name: 'Tasmanian bush', region: 'Australia and New Zealand', amb: 'breeze', acoustics: 'forest', birds: ['currawong', 'greenrosella', 'duskyrobin', 'yellowwattlebird', 'fairywren', 'shrikethrush', 'whistler', 'blackcockatoo'] },
  garden: { name: 'Aussie backyard', region: 'Australia and New Zealand', amb: 'town', acoustics: 'city', birds: ['magpie', 'wattlebird', 'lorikeet', 'wagtail', 'fairywren', 'kookaburra', 'galah', 'piedcurrawong', 'noisyminer', 'silvereye', 'magpielark'] },
  melbourne: { name: 'Melbourne morning', region: 'Australia and New Zealand', amb: 'town', acoustics: 'city', birds: ['magpie', 'noisyminer', 'wattlebird', 'littlewattlebird', 'lorikeet', 'magpielark', 'blackbird', 'raven', 'spotteddove', 'myna', 'starling', 'sparrow', 'silvereye', 'piedcurrawong', 'cockatoo'] },
  street: { name: 'City street', region: 'Australia and New Zealand', amb: 'town', acoustics: 'city', birds: ['myna', 'sparrow', 'starling', 'noisyminer', 'spotteddove', 'piedcurrawong', 'pigeon', 'magpie', 'magpielark', 'lorikeet', 'wattlebird'] },
  bush: { name: 'Fern gully', region: 'Australia and New Zealand', amb: 'creek', acoustics: 'forest', birds: ['lyrebird', 'whipbird', 'bellminer', 'kookaburra', 'shrikethrush', 'whistler', 'butcherbird', 'rosella'] },
  parrots: { name: 'Parrot roost', region: 'Australia and New Zealand', amb: 'cicadas', acoustics: 'open', birds: ['cockatoo', 'galah', 'lorikeet', 'rosella', 'gangang', 'blackcockatoo', 'greenrosella'] },
  night: { name: 'Bush at night', region: 'Australia and New Zealand', amb: 'night', acoustics: 'forest', birds: ['boobook', 'frogmouth', 'curlew'] },
  nz: { name: 'New Zealand bush', region: 'Australia and New Zealand', amb: 'drizzle', acoustics: 'forest', birds: ['tui'] },
  outback: { name: 'Outback waterhole', region: 'Australia and New Zealand', amb: 'cicadas', acoustics: 'open', birds: ['zebrafinch', 'budgie', 'galah', 'butcherbird', 'wagtail'] },
  europe: { name: 'European spring garden', region: 'Europe and Asia', amb: 'breeze', acoustics: 'city', birds: ['robin', 'blackbird', 'nightingale', 'cuckoo', 'pigeon'] },
  euronight: { name: 'Moonlit wood', region: 'Europe and Asia', amb: 'night', acoustics: 'forest', birds: ['tawnyowl', 'nightingale'] },
  canaries: { name: 'Canary Islands ravine', region: 'Europe and Asia', amb: 'breeze', acoustics: 'canyon', birds: ['canary', 'blackbird', 'robin'] },
  coast: { name: 'Harbour and gulls', region: 'Europe and Asia', amb: 'surf', acoustics: 'open', birds: ['gull'] },
  japan: { name: 'Spring in Japan', region: 'Europe and Asia', amb: 'creek', acoustics: 'forest', birds: ['uguisu'] },
  america: { name: 'Eastern woodland', region: 'The Americas', amb: 'breeze', acoustics: 'forest', birds: ['woodthrush', 'cardinal', 'mockingbird', 'hawk'] },
  lake: { name: 'Loon lake at dusk', region: 'The Americas', amb: 'night', acoustics: 'wetland', birds: ['loon', 'woodthrush'] },
  rainforest: { name: 'Rainforest canopy', region: 'The Americas', amb: 'cicadas', acoustics: 'forest', birds: ['piha', 'quetzal'] },
  cdmx: { name: 'City park, CDMX', region: 'The Americas', amb: 'planes', acoustics: 'city', birds: ['zanate', 'housefinch', 'incadove', 'rbrobin', 'thrasher', 'monkparakeet', 'kingbird', 'wwdove'] },
  backyard: { name: 'CDMX rooftops', region: 'The Americas', amb: 'planes', acoustics: 'city', birds: ['zanate', 'housefinch', 'collareddove', 'incadove', 'monkparakeet', 'vermilion', 'bewickswren', 'towhee', 'goldfinch', 'hummingbird', 'blackphoebe', 'rbrobin', 'kingbird', 'sparrow'] },
  highlands: { name: 'Mexican high country', region: 'The Americas', amb: 'wind', acoustics: 'canyon', birds: ['goldeneagle', 'caracara', 'thrasher', 'kingbird', 'rbrobin', 'wwdove'] },
  africa: { name: 'African riverbank', region: 'Africa', amb: 'creek', acoustics: 'wetland', birds: ['fisheagle', 'hadada'] },
};
// background sounds: all synthesised (filtered noise and tones), so none of them has a bird in it
export const AMBIENCES = {
  breeze: 'Soft breeze', wind: 'Gusty wind', creek: 'Running creek', rain: 'Steady rain', drizzle: 'After the rain',
  surf: 'Ocean waves', cicadas: 'Summer cicadas', night: 'Crickets at night', town: 'Distant traffic', planes: 'City sky, planes overhead', off: 'Silence',
};
// how sound carries: the room's echo, and how much distance dulls a call (hf)
export const ACOUSTICS = {
  forest: { name: 'Forest', hf: 0.7, wet: 1 },
  open: { name: 'Open', hf: 1, wet: 0.35 },
  canyon: { name: 'Canyon', hf: 0.85, wet: 1.1 },
  wetland: { name: 'Wetland', hf: 1, wet: 0.8 },
  city: { name: 'City', hf: 0.8, wet: 0.75 },
};
export const PLACES = { spread: 'Still: each bird stays in its spot', random: 'Hopping: a new spot for each call', fly: 'Fly-by: calls cross from one side to the other', centre: 'Centre: every bird in the middle' };
const PLACE_SHORT = { spread: 'STILL', random: 'HOPPING', fly: 'FLY-BY', centre: 'CENTRE' };

const DEFAULTS = {
  hab: 'tasmania', birds: null, acoustics: 'forest', sound: 'auto', place: 'spread',
  vol: 1, bvol: 1, busy: 0.5, space: 0.45, amb: 0.35, width: 0.8, depth: 0.7, natural: true, lab: true, showBirds: true, showSound: true,
  time: 0, olo: 0, ohi: 0, keys: true, ambFx: false, kglide: 0, kvoices: 1, tone: 0,
  gsize: 0.4, gdens: 0.5, gpitch: 0, gscat: 0.3, glevel: 1, grev: false, glayer: false,
  showFx: true, showAmbK: true, showVoice: true, voice: {}, ambEdit: {}, fold: { voice: true, ambsyn: true }, adetail: 0.5, atone: 0, amotion: 1, aspeed: 0, awidth: 1, aroom: 0,
};
// Three things, three sections: the BIRDS (how much they sing: FLOCK; where they are: POSITION), the AMBIENCE (the
// background sound) and the ROOM (the place both sound in: its echo, with one send for the birds and one for the
// ambience). [key, label, help, group]
// (optional [4] min, [5] max, [6] centre: double-tap returns there)
const KNOBS = [['busy', 'ACTIVITY', 'How often the birds sing', 'flock'],
  ['bvol', 'LEVEL', 'How loud the birds are, all together (the background has its own LEVEL; hold a bird for just that one)', 'flock', 0, 1.5, 1],
  ['width', 'WIDTH', 'How far left and right the birds are spread', 'pos'],
  ['depth', 'DISTANCE', 'How far away the birds are: low = all close, high = some far off (quieter, duller)', 'pos'],
  ['space', 'BIRDS', "How much of the room's echo you hear on the birds", 'echo']];
// EXPERIMENTAL knobs: [key, label, help, min, max, centre (double-tap returns there)]
const LAB_KNOBS = [['time', 'TAPE SPEED', 'Like a tape machine: slower is lower, faster is higher. 1x (12 o\'clock) is normal; down to 1/4 speed, up to 2x', -1, 1, 0, ['1/4', '', '1/2', '', '1x', '', '1.4x', '', '2x']]];
// OCTAVES: the flock spreads evenly between LOW and HIGH (octave steps, 0 at 12 o'clock)
const OCT_KNOBS = [['olo', 'OCTAVE LOW', 'The lowest octave a bird may be moved to', -2, 2, 0], ['ohi', 'OCTAVE HIGH', 'The highest octave a bird may be moved to', -2, 2, 0]];
const OCT_LABELS = ['-2', '-1', '0', '+1', '+2'];
const GRAIN_KNOBS = [['gsize', 'SIZE', 'Grain length: short grains crackle, long ones blur into a wash', 0, 1, 0.4], ['gdens', 'DENSITY', 'Grains a second: sparse sparkles to a dense cloud', 0, 1, 0.5],
  ['gpitch', 'PITCH', 'Grain pitch in semitones: centre is as frozen', -12, 12, 0], ['gscat', 'SCATTER', 'How far grains stray from the frozen moment, and how wide they spread', 0, 1, 0.3],
  ['glevel', 'LEVEL', 'How loud the cloud is', 0, 1.5, 1]];
const KEY_KNOBS = [['kglide', 'GLIDE', 'Birds slide into the notes you play (seconds)', 0, 1, 0], ['kvoices', 'VOICES', 'How many birds answer each key', 1, 3, 1, ['1', '2', '3']]];
// BIRD VOICE: every scene bird's own fitted voice, pushed the same way (an offset, so they stay different birds)
const VOICE_KNOBS = [['pressure', 'AIR', 'lungs', 'How hard they blow: louder and brighter, or softer'], ['breath', 'BREATH', 'lungs', 'Hiss of air through the syrinx'],
  ['turb', 'TURBULENCE', 'lungs', 'Rough, shaky airflow'], ['harsh', 'HARSHNESS', 'lungs', 'Screechy, chaotic vibration'],
  ['tension', 'TENSION', 'syrinx', 'Tighter: purer whistles; looser: buzzier pulses'], ['two', 'SECOND VOICE', 'syrinx', 'The other side of the syrinx joins in'],
  ['oec', 'THROAT', 'mouth', 'The throat resonance up or down'], ['beak', 'BEAK', 'mouth', 'Beak more open (brighter) or more closed']];
const MORE_LESS = ['LESS', '', '', '', '0', '', '', '', 'MORE'];
// AMBIENCE knobs: shape the background sound (it is all synthesised, see buildAmbience)
const AMB_KNOBS = [['amb', 'LEVEL', 'How loud the background sound is', 0, 1, 0.35, null, null, 'sound'],
  ['adetail', 'DETAIL', 'The close sounds (leaves, drops, crickets, foam, whistling wind, planes) against the steady bed under them', 0, 1, 0.5, null, null, 'sound'],
  ['atone', 'TONE', 'The background darker (left) or brighter (right)', -1, 1, 0, ['DARK', '', '', '', '', '', '', '', 'BRIGHT'], null, 'sound'],
  ['amotion', 'SWELL', 'How much it rises and falls: steady at 0, wild at the top. 12 o\'clock is natural', 0, 2, 1, null, null, 'motion'],
  ['aspeed', 'SPEED', 'How fast it moves, from gusts and waves to cricket chirps. 1x at 12 o\'clock', -1, 1, 0, ['1/4', '', '1/2', '', '1x', '', '2x', '', '4x'], null, 'motion'],
  ['awidth', 'WIDTH', 'One point in the middle (left) to all around you (right)', 0, 1.5, 1, null, null, 'sound'],
  ['aroom', 'AMBIENCE', 'How much of the background sound goes into the room\'s echo', 0, 1, 0, null, null, 'echo']];
const TONE_KNOBS = [['tone', 'TONE', 'The whole flock darker (left) or brighter and thinner (right); centre is open', -1, 1, 0, ['DARK', '', '', '', '', '', '', '', 'BRIGHT']]];

export class Scene {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('scene');
    const old = ls.get('carol-scene', null);
    this.st = Object.assign({}, DEFAULTS, ls.get('carol-scene2', old ? { hab: old.habitat || 'tasmania' } : {}));
    if (this.st.slow && this.st.slow < 1) this.st.time = this.st.slow <= 0.25 ? -1 : -0.5;   // SLOW became TIME
    if (this.st.ospread > 0.05) { this.st.olo = -1; this.st.ohi = 1; }   // one OCTAVES knob became LOW and HIGH
    for (const k of ['tod', 'run', 'wind', 'rain', 'room', 'answer', 'turns', 'duets', 'mode', 'callback', 'map', 'slow', 'swarm', 'drift', 'flen', 'ospread', 'choir', 'grid']) delete this.st[k];   // settings of earlier versions
    if (!this.st.birds) this.st.birds = this.habitatBirds(this.st.hab);
    if (!this.st.labV2) { this.st.lab = true; this.st.labV2 = true; if (this.st.fold) this.st.fold.lab = false; }   // EXPERIMENTAL shows by default now
    this.xy = new XYPad(this);
    this.mine = ls.get('carol-scenes', []);
    this.playing = false; this.timer = null; this.birds = []; this.nextId = 1; this.sel = -1; this.inflight = [];
    this.imgs = {}; this.frozen = false; this.singing = []; this.gen = 0; this.menuOpen = false;
    this.ambLayers = {};
  }
  save() { ls.set('carol-scene2', this.st); this.app.showEdited && this.app.showEdited(); }
  /** The settings RESET TO BIRD puts back (not the habitat, its birds, or which panels show). */
  normal() {
    const n = {}; for (const [k, v] of Object.entries(DEFAULTS)) if (!['hab', 'birds', 'lab', 'labV2', 'xyMode', 'showBirds', 'showSound', 'showAmbK', 'showFx', 'showVoice', 'fold'].includes(k)) n[k] = v;
    n.voice = {}; n.ambEdit = {};   // fresh objects (never the DEFAULTS' own)
    n.acoustics = (this.hab() && this.hab().acoustics) || this.st.acoustics; return n;
  }
  /** How many scene settings differ from normal (shown on RESET TO BIRD). */
  changes() {
    const n = this.normal(), st = this.st;
    let c = Object.entries(n).filter(([k, v]) => k in st && typeof v !== 'object' && String(st[k]) !== String(v) && !(typeof v === 'number' && Math.abs(st[k] - v) < 0.004)).length;
    c += Object.values(st.voice || {}).filter((v) => Math.abs(v) > 0.004).length + Object.values(st.ambEdit || {}).reduce((m, o) => m + Object.keys(o).length, 0);
    for (const b of st.birds || []) c += (b.on === false) + ((b.vol ?? 1) !== 1) + ((b.pitch || 0) !== 0) + (b.fx === false);
    return c + (this.frozen ? 1 : 0) + (this.echoOn ? 1 : 0) + (this.solo != null ? 1 : 0);
  }
  /** The scene's VOLUME (its knob in the strip, or the Pi's slider while the scene is in front). */
  setVol(v, fromHw) {
    this.st.vol = Math.max(0, Math.min(1, v)); this.save();
    this.placeAll(); this.ambience(); this.grainParams();
    if (fromHw && this.volKnob) { this.volKnob.setValue(this.st.vol); this.volKnob.flash && this.volKnob.flash(); }
  }
  /** RESET SCENE: back to the habitat as it starts (its birds, where they sit, its room and background sound), and
   *  every scene knob, section and bird setting back to normal. A saved scene of your own keeps its birds. */
  resetScene() {
    const h = this.st.hab;
    this.resetAll();
    if (HABITATS[h]) this.loadHabitat(h);   // its own birds, room and sound again (restarts it if it was playing)
    else this.render();
    this.app.showEdited && this.app.showEdited();
    this.app.toast('Scene back to its start');
  }
  /** RESET TO BIRD: every bird in the scene back to itself, every scene knob and EXPERIMENTAL tool back to normal. */
  resetAll() {
    this.xy.hold = false; this.xy.release();
    if (this.frozen) this.freeze(false);
    if (this.echoOn) this.throwFx(false);
    Object.assign(this.st, this.normal());
    for (const b of this.st.birds) { b.on = true; b.vol = 1; b.pitch = 0; delete b.fx; }
    this.solo = null; this.sel = -1;
    const audio = this.app.audio;
    this.birds.forEach((x) => audio.setParams({ speed: this.speedOf() }, x.s));
    this.setAcoustics(); this.setTone(); this.placeAll(); this.grainParams();
    this.ambience(true); this.ambience(false, true); this.ambience();   // a fresh background: SYNTH edits gone
    this.birds.forEach((b) => this.applyVoice(b));
    this.save(); if (document.body.classList.contains('scene-full')) this.render();
  }
  hab() { return HABITATS[this.st.hab] || null; }
  have(id) { return this.app.index.some((b) => b.id === id); }
  /** A habitat's birds scattered over the map: one per cell of a grid, in a mixed-up order, each nudged off-centre
   *  (fixed per habitat, so a habitat always starts the same way). */
  habitatBirds(k) {
    const h = HABITATS[k]; if (!h) return [];
    const ids = h.birds.filter((id) => !this.app.index || !this.app.index.length || this.have(id));
    const n = ids.length, cols = Math.max(1, Math.ceil(Math.sqrt(n * 1.8))), rows = Math.max(1, Math.ceil(n / cols));
    let seed = [...k].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const cells = [...Array(cols * rows).keys()];
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    return ids.map((id, i) => {
      const c = cells[i] % cols, r = Math.floor(cells[i] / cols);
      return { id, x: n > 1 ? 0.04 + 0.92 * (c + 0.2 + 0.6 * rnd()) / cols : 0.5, y: 0.06 + 0.9 * (r + 0.15 + 0.7 * rnd()) / rows, vol: 1, pitch: 0, on: true };
    });
  }
  /** A habitat as a starting point: its birds and places, its background and its acoustics. Knobs stay as they are. */
  loadHabitat(k) {
    const h = HABITATS[k]; if (!h) return;
    this.st.hab = k; this.st.birds = this.habitatBirds(k); this.st.acoustics = h.acoustics || 'forest'; this.st.sound = 'auto';
    this.sel = -1; this.save(); this.setAcoustics(); this.restart();
  }
  sound() { return this.st.sound !== 'auto' && AMBIENCES[this.st.sound] ? this.st.sound : (this.hab() && this.hab().amb) || 'breeze'; }

  // ---------------------------------------------------------------- the page
  render() {
    const el = this.el, st = this.st;
    const keep = el.scrollTop;   // a rebuild must not move the page (it used to jump up a little on every button)
    const chips = (key, opts, cur) => opts.map(([v, l]) => `<button data-set="${key}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('');
    const scenes = REGIONS.map((r) => {
      const hs = Object.entries(HABITATS).filter(([, h]) => h.region === r && h.birds.some((id) => this.have(id)));
      return hs.length ? `<optgroup label="${r}">${hs.map(([k, h]) => `<option value="hab:${k}"${st.hab === k ? ' selected' : ''}>${esc(h.name)}</option>`).join('')}</optgroup>` : '';
    }).join('') + (this.mine.length ? `<optgroup label="My scenes">${this.mine.map((m, i) => `<option value="my:${i}"${st.hab === 'my:' + i ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</optgroup>` : '')
      + (st.hab === 'custom' ? '<option value="custom" selected>Your own mix</option>' : '');
    const sb = this.sel >= 0 && st.birds[this.sel];
    const sbName = sb ? this.nameOf(sb.id) : '';
    const nOn = st.birds.filter((b) => b.on).length;
    const sw = (k, label, on, help) => `<button class="sc-sw${on ? ' on' : ''}" data-tog="${k}" title="${esc(help)}"><i class="led"></i><span>${label}</span></button>`;
    const pi = document.documentElement.classList.contains('pi');
    el.innerHTML = `
      <div class="sc-bar">
        <div class="logo sc-logo">Carol<small>bird synthesiser</small></div>
        <div class="mode-sw">${this.app.modeSwitchHTML()}</div>
        <button class="sc-go${this.playing ? ' on' : ''}">${icon(this.playing ? 'stop' : 'play')}<span>${this.playing ? 'STOP' : 'PLAY'}</span></button>
        <div class="sc-lcd">
          <button class="sc-step" data-step="-1" title="Previous habitat">${icon('prev')}</button>
          <label class="sc-lcdm"><select class="sc-scenes" aria-label="Habitat">${scenes}</select><small class="sc-now">${esc(this.lcdText())}</small></label>
          <button class="sc-step" data-step="1" title="Next habitat">${icon('next')}</button>
        </div>
        <div class="sc-volk" title="VOLUME: the whole scene, every bird and the ambience (on the Pi: the slider)"></div>
        <div class="sc-tools">
          <button class="sc-b sc-menu${this.menuOpen ? ' on' : ''}" title="Choose what is on the panel; add a bird, save, share">${icon('sliders')}<span>PANEL</span></button>
        </div>
        ${this.menuOpen ? `<div class="sc-pop"><div class="sc-popc">
          <h5>ON THE PANEL</h5>
          ${sw('showBirds', 'BIRDS', st.showBirds, 'A tile per bird: lights up when it sings; tap to mute, hold for more')}
          ${sw('showFx', 'FX', st.showFx, 'The effects: filter, delay and reverb (the same knobs as on the bird panel)')}
          ${sw('showVoice', 'BIRD VOICE', st.showVoice, 'Reshape every bird\'s voice')}
          ${sw('showAmbK', 'AMBIENCE', st.showAmbK, 'The background sound: pick it and shape it')}
          ${sw('showSound', 'ROOM', st.showSound, 'The place they sound in, and how much echo')}
          ${sw('lab', 'EXPERIMENTAL', st.lab, 'Tape speed, octaves, keys, tone, tempo echo, freeze')}
          </div><div class="sc-popc"><h5>THIS SCENE</h5>
          <button class="sc-pa" data-act="add">${icon('plus')}<span>ADD A BIRD</span></button>
          <button class="sc-pa" data-act="save">${icon('download')}<span>SAVE SCENE</span></button>
          <button class="sc-pa" data-act="share">${icon('next')}<span>SHARE LINK</span></button>
          <button class="sc-pa" data-act="resetscene" title="The scene back to its habitat's start: its birds, room and sound, and every scene knob (the bird you play is left alone)">${icon('reset')}<span>RESET SCENE</span></button>
          <button class="sc-pa" data-act="reset" title="RESET TO BIRD: the bird you play and the whole scene back to normal">${icon('reset')}<span>RESET TO BIRD</span></button>
        </div></div>` : ''}
      </div>
      <div class="sc-body">
        <section class="sc-mod sc-main">
          <div class="sc-kgroup sc-kg-row sc-flock"><span>FLOCK</span><div class="sc-knobs" data-g="flock"></div>
            ${sw('natural', 'CALL AND<br>RESPONSE', st.natural, 'Birds take turns, answer each other and sing duets')}</div>
          <div class="sc-kgroup sc-kg-row sc-spacegrp"><span>POSITION</span><div class="sc-knobs" data-g="pos"></div>
            <div class="sc-placegrp">
              <button class="sc-sw sc-place" title="How the birds move left and right. Tap to change."><span>MOVEMENT</span></button>
              <div class="sc-leds">${Object.entries(PLACE_SHORT).map(([k, v]) => `<button data-place="${k}" class="${st.place === k ? 'on' : ''}" title="${esc(PLACES[k])}"><i class="led"></i>${v}</button>`).join('')}</div>
            </div>
          </div>
        </section>
        ${st.showBirds ? `<section class="sc-mod sc-birdsmod${st.fold.birds ? ' folded' : ''}"><div class="sc-modhead"><h4 data-fold="birds">BIRDS <i>${nOn} of ${st.birds.length} singing  ·  tap to mute, hold for more</i></h4>
          <div class="sc-quiet"><button data-act="new" title="A new, empty scene: pick its birds one by one">${icon('plus')}<span>NEW</span></button><button data-act="save" title="Save this scene to My scenes (in the list on the display)">${icon('download')}<span>SAVE</span></button></div></div>
          ${sb ? `<div class="sc-selbar"><b>${esc(sbName)}</b>
            <button data-bact="sing">HEAR IT</button><button data-bact="solo" class="${this.solo === this.sel ? 'on' : ''}">SOLO</button><button data-bact="fx" class="sc-press${sb.fx === false ? '' : ' on'}" title="This bird through the FX (filter, delay, reverb). Off: it skips them.">FX</button><button data-bact="del">REMOVE</button>
            <div class="sc-birdknobs"></div><button data-bact="close">DONE</button></div>` : ''}
          <div class="sc-birds"></div>
          ${st.showVoice ? `<div class="sc-sub sc-voicesub${st.fold.voice ? ' folded' : ''}"><h4 data-fold="voice">BIRD VOICE <i>reshape every bird's voice, starting from its own</i></h4><div class="sc-labrow sc-grouprow">
          <div class="sc-kgroup sc-kg-row"><span>LUNGS</span><div class="sc-vk" data-g="lungs"></div></div>
          <div class="sc-kgroup sc-kg-row"><span>SYRINX</span><div class="sc-vk" data-g="syrinx"></div></div>
          <div class="sc-kgroup sc-kg-row"><span>THROAT AND BEAK</span><div class="sc-vk" data-g="mouth"></div></div></div></div>` : ''}</section>` : ''}
        ${st.showVoice && !st.showBirds ? `<section class="sc-mod sc-voicemod${st.fold.voice ? ' folded' : ''}"><h4 data-fold="voice">BIRD VOICE <i>reshape every bird's voice, starting from its own</i></h4><div class="sc-labrow sc-grouprow">
          <div class="sc-kgroup sc-kg-row"><span>LUNGS</span><div class="sc-vk" data-g="lungs"></div></div>
          <div class="sc-kgroup sc-kg-row"><span>SYRINX</span><div class="sc-vk" data-g="syrinx"></div></div>
          <div class="sc-kgroup sc-kg-row"><span>THROAT AND BEAK</span><div class="sc-vk" data-g="mouth"></div></div></div></section>` : ''}
        ${st.showAmbK ? `<section class="sc-mod sc-ambmod${st.fold.amb ? ' folded' : ''}"><div class="sc-modhead"><h4 data-fold="amb">AMBIENCE <i>the background sound, all synthesised</i></h4>
          <select class="sc-amb" aria-label="Background sound"><option value="auto"${st.sound === 'auto' ? ' selected' : ''}>${esc(AMBIENCES[(this.hab() && this.hab().amb) || 'breeze'])} (habitat)</option>${Object.entries(AMBIENCES).map(([k, v]) => `<option value="${k}"${st.sound === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>
          <button class="sc-fx${st.ambFx ? ' on' : ''}" data-tog="ambFx" title="Send the background sound through the FX (off: it skips them)">FX</button></div>
          <div class="sc-labrow sc-grouprow">
          <div class="sc-kgroup sc-kg-row"><span>SOUND</span><div class="sc-ambknobs" data-g="sound"></div></div>
          <div class="sc-kgroup sc-kg-row"><span>MOTION</span><div class="sc-ambknobs" data-g="motion"></div></div></div>
          <div class="sc-sub${st.fold.ambsyn ? ' folded' : ''}"><h4 data-fold="ambsyn">SYNTH <i>each layer of this sound and its LFOs</i></h4><div class="sc-synth"></div></div></section>` : ''}
        ${st.showSound ? `<section class="sc-mod sc-roommod${st.fold.room ? ' folded' : ''}"><h4 data-fold="room">ROOM <i>the place the birds and the ambience sound in</i></h4><div class="sc-labrow sc-grouprow">
          <div class="sc-kgroup sc-kg-row sc-rooms"><span>PLACE</span>${Object.entries(ACOUSTICS).map(([k, a]) => `<button class="sc-sw sc-roomb${st.acoustics === k ? ' on' : ''}" data-room="${k}"><i class="led"></i><span>${a.name.toUpperCase()}</span></button>`).join('')}</div>
          <div class="sc-kgroup sc-kg-row"><span>ECHO</span><div class="sc-knobs" data-g="echo"></div><div class="sc-ambknobs" data-g="echo"></div></div></div></section>` : ''}
        ${st.showFx ? `<section class="sc-mod sc-fxmod${st.fold.fx ? ' folded' : ''}"><h4 data-fold="fx">FX <i>on every bird (a bird's own FX button lets it skip them)</i></h4><div class="sc-labrow sc-grouprow">
          <div class="sc-kgroup sc-kg-row"><span>FILTER</span><div class="sc-fxknobs" data-g="0"></div></div>
          <div class="sc-kgroup sc-kg-row"><span>DELAY</span><div class="sc-fxknobs" data-g="1"></div></div>
          <div class="sc-kgroup sc-kg-row"><span>REVERB</span><div class="sc-fxknobs" data-g="2"></div></div></div></section>` : ''}
        ${st.lab ? `<section class="sc-mod sc-lab${st.fold.lab ? ' folded' : ''}${pi ? '' : ' has-xy'}"><h4 data-fold="lab">EXPERIMENTAL</h4>
          <div class="sc-labbody"><div class="sc-labl">
          <div class="sc-labrow">
            <div class="sc-kgroup sc-kg-row"><span>PITCH</span><div class="sc-labknobs"></div><div class="sc-octknobs"></div></div>
            <div class="sc-kgroup sc-kg-row"><span>KEYS PLAY THE FLOCK</span>
              ${sw('keys', 'KEYS', st.keys, 'Keys and MIDI steer the flock: each key makes a bird sing that note, and held notes or chords set every bird\'s pitch')}
              <div class="sc-keyknobs"></div>
            </div>
            <div class="sc-kgroup sc-kg-row sc-toneecho"><span>TONE AND ECHO</span><div class="sc-toneknobs"></div>
              <button class="sc-sw sc-throw${this.echoOn ? ' on' : ''}" title="The flock echoes in time with TEMPO. Tap: on (tap again: off). Hold: only while held."><i class="led"></i><span>TEMPO ECHO</span></button></div>
          </div>
          <div class="sc-labrow">
            <div class="sc-kgroup sc-kg-row"><span>FREEZE</span>
              <div class="sc-freezesw"><button class="sc-sw sc-freeze${this.frozen ? ' on' : ''}" title="Tap: freeze the last 4 seconds into a cloud of grains (tap again to melt). Hold: frozen only while you hold."><i class="led"></i><span>${this.frozen ? 'FROZEN' : 'FREEZE'}</span></button>${sw('grev', 'REVERSE', st.grev, 'Grains play backwards')}${sw('glayer', 'LAYER', st.glayer, 'The birds keep singing over the cloud')}</div>
              <div class="sc-grainknobs"></div>
            </div>
          </div></div>
          ${pi ? '' : this.xy.html()}</div></section>` : ''}
      </div>`;
    this.wire();
    this.xy.wire(this.el);
    this.renderChips();
    this.meter();
    if (keep) { el.scrollTop = keep; requestAnimationFrame(() => { if (Math.abs(el.scrollTop - keep) > 1) el.scrollTop = keep; }); }
  }
  nameOf(id) { return (this.app.index.find((b) => b.id === id) || {}).name || id; }
  /** The display's second line: who is singing now (or why nothing is). */
  lcdText() {
    if (!this.playing) return 'Press PLAY';
    if (this.frozen) return 'FROZEN: tap FREEZE to melt';
    if (this.app.flock()) { const hn = this.app.heldNotes(); if (hn.length) return 'KEYS: ' + hn.map((n) => noteName(n)).join('  '); }
    const now = this.app.audio.now, ks = [...new Set(this.singing.filter((x) => x.from <= now && x.until > now).map((x) => x.k))];
    if (ks.length) return ks.slice(-2).map((k) => this.nameOf((this.st.birds[k] || {}).id)).join('  +  ');
    if (!this.st.birds.some((b) => b.on)) return 'All birds muted';
    return this.solo != null && this.st.birds[this.solo] ? 'SOLO: ' + this.nameOf(this.st.birds[this.solo].id) : 'Between calls';
  }
  /** One tile per bird: tap to mute or unmute; it lights up while the bird sings; the dot shows where you hear it. */
  renderChips() {
    const bl = this.el.querySelector('.sc-birds'); if (!bl) return;
    this.st.birds.forEach((sb, k) => {
      const b = this.app.index.find((x) => x.id === sb.id); if (!b) return;
      const btn = document.createElement('button');
      btn.className = 'sc-bird' + (sb.on ? ' on' : '') + (k === this.sel ? ' sel' : ''); btn.dataset.k = k;
      btn.innerHTML = `<img src="${esc(b.thumb || b.image)}" alt=""><span>${esc(b.name)}</span><i class="led"></i><i class="sc-pan"></i>`;
      let hold = null, held = false;
      btn.onpointerdown = () => { held = false; clearTimeout(hold); hold = setTimeout(() => { held = true; this.sel = this.sel === k ? -1 : k; this.render(); }, 450); };
      btn.onpointerup = btn.onpointercancel = btn.onpointerleave = () => clearTimeout(hold);
      btn.oncontextmenu = (e) => e.preventDefault();
      btn.onclick = () => {
        if (held) return;
        sb.on = !sb.on; this.save(); btn.classList.toggle('on', sb.on);
        const h = this.el.querySelector('.sc-birdsmod h4 i'); if (h) h.textContent = `${this.st.birds.filter((x) => x.on).length} of ${this.st.birds.length} singing  ·  tap to mute, hold for more`;
      };
      bl.appendChild(btn);
    });
    if (this.st.birds.length < MAXBIRDS) {
      const add = document.createElement('button'); add.className = 'sc-addtile'; add.title = 'Add a bird to this scene';
      add.innerHTML = `${icon('plus')}<span>${this.st.birds.length ? 'ADD A BIRD' : 'ADD THE FIRST BIRD'}</span>`;
      add.onclick = () => this.act('add'); bl.appendChild(add);
    }
    this.showPans();
    this.fitTiles();
    if (!this._tileRO) { this._tileRO = true; addEventListener('resize', () => this.fitTiles()); }
  }
  /** iPad / Mac: the tiles share the rows evenly (8 birds = 4 + 4, not 6 + 2). */
  fitTiles() {
    const bl = this.el.querySelector('.sc-birds'); if (!bl) return;
    const n = bl.children.length;
    if (document.documentElement.classList.contains('pi') || innerWidth <= 900 || !n) { bl.style.gridTemplateColumns = ''; return; }
    const most = Math.max(1, Math.floor((bl.clientWidth + 8) / 188)), rows = Math.ceil(n / most);
    bl.style.gridTemplateColumns = `repeat(${Math.ceil(n / rows)}, minmax(0, 1fr))`;
  }
  /** While the scene is on screen and playing: light the singing birds' tiles and name them on the display. */
  meter() {
    if (this._mraf) return;
    const frame = (t) => {
      this._mraf = null;
      if (t - (this._mt || 0) < 80) { this._mraf = requestAnimationFrame(frame); return; }
      this._mt = t;
      if (!document.body.classList.contains('scene-full') || !this.playing) { this.el.querySelectorAll('.sc-bird.sing').forEach((t) => t.classList.remove('sing')); const n = this.el.querySelector('.sc-now'); if (n) n.textContent = this.lcdText(); return; }
      const now = this.app.audio.now, lv = this.app.audio.levels || [];
      this.singing = this.singing.filter((x) => x.until > now - 0.2);
      const glow = {};
      for (const b of this.birds) {
        const k = b.k >= 0 ? b.k : b.partnerOf ? b.partnerOf.k : -1; if (k < 0) continue;
        const g = clamp((lv[b.s] || 0) / (0.12 * (b.gain || 0.5) + 1e-4), 0, 1);
        glow[k] = Math.max(glow[k] || 0, g);
      }
      for (const x of this.singing) if (x.from <= now && x.until > now) glow[x.k] = Math.max(glow[x.k] || 0, 0.35);
      this.el.querySelectorAll('.sc-bird').forEach((t) => {
        const g = Math.round((glow[t.dataset.k] || 0) * 10) / 10;
        if (t._g === g) return; t._g = g;
        t.classList.toggle('sing', g > 0.05); t.style.setProperty('--glow', g);
      });
      const n = this.el.querySelector('.sc-now'), txt = this.lcdText();
      if (n && n.textContent !== txt) n.textContent = txt;
      this.drawLfos();
      this._mraf = requestAnimationFrame(frame);
    };
    this._mraf = requestAnimationFrame(frame);
  }
  showPans() {
    for (const b of this.birds) {
      if (b.k < 0) continue;
      const i = this.el.querySelector(`.sc-bird[data-k="${b.k}"] .sc-pan`);
      if (i) i.style.setProperty('--pan', (b.pan || 0).toFixed(2));
    }
  }
  wire() {
    const el = this.el, st = this.st;
    el.querySelector('.sc-go').onclick = () => (this.playing ? this.stop() : this.start());
    const sel = el.querySelector('.sc-scenes');
    sel.onchange = (e) => this.pickScene(e.target.value);
    el.querySelectorAll('.sc-step').forEach((b) => b.onclick = () => {
      const opts = [...sel.options].filter((o) => o.value !== 'custom'); if (!opts.length) return;
      const i = opts.findIndex((o) => o.value === sel.value);
      this.pickScene(opts[(i + Number(b.dataset.step) + opts.length) % opts.length].value);
    });
    el.querySelector('.sc-menu').onclick = (e) => { e.stopPropagation(); this.menuOpen = !this.menuOpen; this.render(); };
    if (this.menuOpen && !this._menuClose) {   // a tap anywhere else closes the PANEL menu
      this._menuClose = (e) => { if (!e.target.closest('.sc-pop, .sc-menu')) { this.menuOpen = false; document.removeEventListener('pointerdown', this._menuClose, true); this._menuClose = null; this.render(); } };
      document.addEventListener('pointerdown', this._menuClose, true);
    }
    const amb = el.querySelector('.sc-amb'), room = el.querySelector('.sc-room');
    if (amb) amb.onchange = (e) => { st.sound = e.target.value; this.save(); this.ambience(); this.render(); };
    if (room) room.onchange = (e) => { st.acoustics = e.target.value; this.save(); this.setAcoustics(); this.placeAll(); };
    el.querySelectorAll('[data-room]').forEach((b) => b.onclick = () => { st.acoustics = b.dataset.room; this.save(); this.setAcoustics(); this.placeAll(); this.render(); });
    const setPlace = (p) => { st.place = p; this.save(); this.placeAll(); this.render(); };
    el.querySelector('.sc-place').onclick = () => { const ks = Object.keys(PLACES); setPlace(ks[(ks.indexOf(st.place) + 1) % ks.length]); };
    el.querySelectorAll('[data-place]').forEach((b) => b.onclick = () => setPlace(b.dataset.place));
    el.querySelectorAll('[data-set]').forEach((b) => b.onclick = () => {
      const k = b.dataset.set, v = b.dataset.v;
      st[k] = k === 'kvoices' ? Number(v) : v; this.save();
      this.render();
    });
    el.querySelectorAll('[data-tog]').forEach((b) => b.onclick = () => {
      const k = b.dataset.tog; st[k] = !st[k]; this.save();
      // a hidden panel never leaves the sound changed without a way to see why
      if (k === 'lab' && !st.lab) { if (this.frozen) this.freeze(false); }
      if (k === 'ambFx') this.ambience(false, true);
      if (k === 'grev') this.grainParams();
      if (k === 'glayer' && this.frozen) this.freeze(true);
      // plain on/off switches: light the LED in place, no rebuild
      if (['grev', 'glayer', 'ambFx'].includes(k)) { b.classList.toggle('on', !!st[k]); return; }
      if (k === 'natural' && this.playing) { this.restart(); return; }
      this.render();
    });
    el.querySelectorAll('[data-act]').forEach((b) => b.onclick = () => this.act(b.dataset.act));
    el.querySelectorAll('[data-bact]').forEach((b) => b.onclick = () => this.birdAct(b.dataset.bact));
    // knobs (big ones: --knob in carol.css / pi.css)
    const knob = (box, [key, label, help], get, set, min = 0, max = 1, centre, labels, scale, pid = 'scene.' + key) => {
      const k = new Knob({ key, label, min, max, help }, labels ? { onChange: (v) => set(v), steps: labels.length, stepLabels: labels, pid } : { onChange: (v) => set(v), scale, pid });
      if (centre !== undefined) k.setBird(centre);   // double-tap returns to the centre
      k.setValue(get()); box.appendChild(k.el); this.kns.push(k);
    };
    this.kns = [];
    const vk = el.querySelector('.sc-volk');
    if (vk) { knob(vk, ['vol', 'VOLUME', 'The whole scene: every bird and the ambience'], () => st.vol ?? 1, (v) => this.setVol(v), 0, 1, 1, null, null, 'scene.vol'); this.volKnob = this.kns.pop(); }
    for (const d of KNOBS) knob(el.querySelector(`[data-g="${d[3]}"]`) || document.createElement('div'), d, () => st[d[0]] ?? DEFAULTS[d[0]], (v) => this.setParam(d[0], v), d[4] ?? 0, d[5] ?? 1, d[6]);
    const lk = el.querySelector('.sc-labknobs');
    if (lk) for (const d of LAB_KNOBS) knob(lk, d, () => st[d[0]], (v) => this.setParam(d[0], v), d[3], d[4], d[5], null, d[6]);
    const ok = el.querySelector('.sc-octknobs');
    if (ok) for (const d of OCT_KNOBS) knob(ok, d, () => st[d[0]], (v) => this.setParam(d[0], v), d[3], d[4], d[5], OCT_LABELS);
    const gk = el.querySelector('.sc-grainknobs');
    if (gk) for (const d of GRAIN_KNOBS) knob(gk, d, () => st[d[0]], (v) => this.setParam(d[0], v), d[3], d[4], d[5]);
    requestAnimationFrame(() => this.hwMark());
    if (!el.onscroll) el.onscroll = () => { clearTimeout(this._hwScrollT); this._hwScrollT = setTimeout(() => this.hwFollow(), 200); };
    const kk = el.querySelector('.sc-keyknobs');
    if (kk) for (const d of KEY_KNOBS) knob(kk, d, () => st[d[0]], (v) => this.setParam(d[0], v), d[3], d[4], d[5], d[6]);
    // FX: the same effects as the bird panel's FX section (one set for everything), kept in step with it
    const fk = el.querySelector('.sc-fxknobs');
    const FX_GROUP = { fx_cut: 0, fx_res: 0, fx_dtime: 1, fx_fb: 1, fx_dmix: 1, fx_rsize: 2, fx_rmix: 2 };
    const FX_SHORT = { fx_cut: 'CUTOFF', fx_dtime: 'TIME', fx_dmix: 'MIX', fx_rsize: 'SIZE', fx_rmix: 'MIX' };   // the box says FILTER / DELAY / REVERB
    if (fk) for (const p0 of FX_PARAMS) {
      const p = { ...p0, label: FX_SHORT[p0.key] || p0.label, hwLabel: p0.label };
      const app = this.app;
      const k = new Knob(p, { pid: 'fx.' + p.key.slice(3), steps: p.steps || 0, stepLabels: p.stepLabels || [], onChange: (v) => {
        app.setValue(p.key, v, true);
        const bk = app.knobs && app.knobs[p.key]; if (bk && bk !== k && Math.abs(bk.value - v) > 1e-9) bk.setValue(v);
        app.showEdited && app.showEdited();
      } });
      k.setBird(p.default); k.setValue(app.values && app.values[p.key] !== undefined ? app.values[p.key] : p.default);
      el.querySelector(`.sc-fxknobs[data-g="${FX_GROUP[p.key] ?? 2}"]`).appendChild(k.el); this.kns.push(k);
    }
    const ak = el.querySelector('.sc-ambknobs');
    for (const d of AMB_KNOBS) { const box = el.querySelector(`.sc-ambknobs[data-g="${d[8]}"]`); if (box) knob(box, d, () => st[d[0]], (v) => this.setParam(d[0], v), d[3], d[4], d[5], null, d[6]); }
    for (const [key, label, g, help] of VOICE_KNOBS) {
      const box = el.querySelector(`.sc-vk[data-g="${g}"]`); if (!box) break;
      knob(box, [key, label, help], () => (st.voice || {})[key] || 0, (v) => this.setParam('voice.' + key, v), -1, 1, 0, null, MORE_LESS, 'scene.voice.' + key);
    }
    this.buildSynth();
    el.querySelectorAll('[data-fold]').forEach((h) => h.onclick = () => { const f = (st.fold ||= {}); f[h.dataset.fold] = !f[h.dataset.fold]; this.save(); this.render(); });
    const tk = el.querySelector('.sc-toneknobs');
    if (tk) for (const d of TONE_KNOBS) knob(tk, d, () => st[d[0]], (v) => this.setParam(d[0], v), d[3], d[4], d[5], null, d[6]);
    // FREEZE and TEMPO ECHO: a tap latches, a hold is momentary.
    const fz = el.querySelector('.sc-freeze');
    if (fz) {
      let t0 = 0, wasFrozen = false;
      fz.onpointerdown = (e) => { e.preventDefault(); try { fz.setPointerCapture(e.pointerId); } catch {} t0 = performance.now(); wasFrozen = this.frozen; if (!wasFrozen) this.freeze(true); fz.classList.add('on'); };
      fz.onpointerup = fz.onpointercancel = () => {
        const held = performance.now() - t0 > 400;
        if (wasFrozen || held) this.freeze(false);   // a hold lets go; a tap on a frozen cloud melts it
        this.render();
      };
    }
    const th = el.querySelector('.sc-throw');
    if (th) {
      let t1 = 0, was = false;
      th.onpointerdown = (e) => { e.preventDefault(); try { th.setPointerCapture(e.pointerId); } catch {} t1 = performance.now(); was = !!this.echoOn; if (!was) this.throwFx(true); th.classList.add('on'); };
      th.onpointerup = th.onpointercancel = () => { if (was || performance.now() - t1 > 400) this.throwFx(false); th.classList.toggle('on', !!this.echoOn); };
    }
    const bk = el.querySelector('.sc-birdknobs'), sb = st.birds[this.sel];
    if (bk && sb) {
      knob(bk, ['vol', 'VOLUME', 'This bird\'s level'], () => sb.vol, (v) => { sb.vol = v; this.save(); this.placeSel(); }, 0, 1.5, undefined, null, null, null);
      knob(bk, ['pitch', 'PITCH', 'Semitones up or down'], () => sb.pitch, (v) => { sb.pitch = Math.round(v); this.save(); }, -12, 12, undefined, null, null, null);
    }
  }
  /** The scene's fixed controls, for MIDI learn, project files and (later) a plug-in's parameter list. */
  paramDefs() {
    const G = { flock: 'FLOCK', pos: 'POSITION', echo: 'ROOM' }, out = [{ key: 'vol', label: 'VOLUME', group: 'VOLUME', min: 0, max: 1 }];
    for (const d of KNOBS) out.push({ key: d[0], label: d[1], group: G[d[3]] || 'FLOCK', min: d[4] ?? 0, max: d[5] ?? 1 });
    for (const [key, label] of VOICE_KNOBS) out.push({ key: 'voice.' + key, label, group: 'BIRD VOICE', min: -1, max: 1 });
    for (const d of AMB_KNOBS) out.push({ key: d[0], label: d[1], group: d[8] === 'echo' ? 'ROOM' : 'AMBIENCE', min: d[3], max: d[4], steps: 0 });
    for (const d of [...LAB_KNOBS, ...TONE_KNOBS]) out.push({ key: d[0], label: d[1], group: 'EXPERIMENTAL', min: d[3], max: d[4] });
    for (const d of OCT_KNOBS) out.push({ key: d[0], label: d[1], group: 'EXPERIMENTAL', min: d[3], max: d[4], steps: OCT_LABELS.length });
    for (const d of KEY_KNOBS) out.push({ key: d[0], label: 'KEYS ' + d[1], group: 'EXPERIMENTAL', min: d[3], max: d[4], steps: d[6] ? d[6].length : 0 });
    for (const d of GRAIN_KNOBS) out.push({ key: d[0], label: 'FREEZE ' + d[1], group: 'EXPERIMENTAL', min: d[3], max: d[4] });
    out.push({ key: 'xy.x', label: 'X', group: 'XY PAD', min: 0, max: 1 }, { key: 'xy.y', label: 'Y', group: 'XY PAD', min: 0, max: 1 });
    return out;
  }
  getParam(key) {
    const st = this.st;
    if (key.startsWith('voice.')) return (st.voice || {})[key.slice(6)] || 0;
    if (key === 'vol') return st.vol ?? 1;
    if (key.startsWith('xy.')) return this.xy.pos ? this.xy.pos[key === 'xy.x' ? 0 : 1] : 0.5;
    return st[key] ?? DEFAULTS[key];
  }
  /** Set one control (a knob turned, MIDI, a project file): the same path either way. */
  setParam(key, v) {
    const st = this.st;
    if (key === 'vol') { this.setVol(v); return; }
    if (key.startsWith('xy.')) { this.xy.cc(key === 'xy.x' ? 0 : 1, v); return; }
    if (key.startsWith('voice.')) { (st.voice ||= {})[key.slice(6)] = v; this.save(); this.birds.forEach((b) => this.applyVoice(b)); return; }
    if (['olo', 'ohi', 'kvoices'].includes(key)) v = Math.round(v);
    st[key] = v; this.save();
    if (KNOBS.some((d) => d[0] === key)) this.apply(key);
    else if (key === 'time') this.birds.forEach((x) => this.app.audio.setParams({ speed: this.speedOf() }, x.s));
    else if (GRAIN_KNOBS.some((d) => d[0] === key)) this.grainParams();
    else if (key === 'amb') this.ambience();
    else if (AMB_KNOBS.some((d) => d[0] === key)) this.ambShape();
    else if (key === 'tone') this.setTone();
  }
  /** A whole scene from a project file: its birds, habitat, sections and every setting. */
  loadState(o) {
    if (!o || typeof o !== 'object' || !Array.isArray(o.birds)) return;
    const was = this.playing; if (was) this.stop(true);
    this.st = Object.assign({}, DEFAULTS, JSON.parse(JSON.stringify(o)));
    this.st.voice ||= {}; this.st.ambEdit ||= {};
    this.sel = -1; this.solo = null; this.save();
    this.setAcoustics(); this.setTone && this.setTone(); this.grainParams && this.grainParams();
    this.render(); if (was) this.start();
  }
  /** A knob moved: make it heard now. */
  apply(key) {
    if (key === 'amb') this.ambience();
    if (key === 'space' || key === 'width' || key === 'depth' || key === 'bvol') this.placeAll();
  }
  placeSel() { const b = this.birds.find((x) => x.k === this.sel); if (b) this.placeBird(b); }
  pickScene(v) {
    if (v.startsWith('hab:')) return this.loadHabitat(v.slice(4));
    if (v.startsWith('my:')) { const m = this.mine[Number(v.slice(3))]; if (m) { Object.assign(this.st, JSON.parse(JSON.stringify(m.st)), { hab: v }); this.sel = -1; this.save(); this.setAcoustics(); this.restart(); } }
  }
  act(a) {
    if (this.menuOpen && a !== 'freeze' && a !== 'fx') { this.menuOpen = false; if (this._menuClose) { document.removeEventListener('pointerdown', this._menuClose, true); this._menuClose = null; } this.render(); }
    if (a === 'add') {
      if (this.st.birds.length >= MAXBIRDS) { this.app.toast(`Up to ${MAXBIRDS} birds in a scene`); return; }
      this.app.presets.pick((id) => {
        this.st.birds.push({ id, x: 0.15 + 0.7 * Math.random(), y: 0.15 + 0.6 * Math.random(), vol: 1, pitch: 0, on: true });
        if (!this.st.hab.startsWith('my:')) this.st.hab = 'custom';
        this.save(); this.restart();
      }, 'Pick a bird to add to the scene');
    } else if (a === 'new') {
      if (this.st.hab === 'custom' && this.st.birds.length && !confirm('Start a new scene? This mix is not saved.')) return;
      if (this.playing) this.stop(true);
      this.st.birds = []; this.st.hab = 'custom'; this.sel = -1; this.solo = null;
      this.save(); this.render(); this.app.toast('New scene: add its birds');
      this.act('add');
    } else if (a === 'save') {
      const mineAt = this.st.hab.startsWith('my:') ? Number(this.st.hab.slice(3)) : -1, cur = this.mine[mineAt];
      const name = (prompt('Name this scene', cur ? cur.name : (this.hab() && this.hab().name) || 'My scene') || '').trim(); if (!name) return;
      const st = JSON.parse(JSON.stringify(this.st)); delete st.hab;
      if (cur && cur.name === name.slice(0, 40)) cur.st = st;   // same name: your scene is updated
      else this.mine.push({ name: name.slice(0, 40), st });
      ls.set('carol-scenes', this.mine);
      this.st.hab = 'my:' + (cur && cur.name === name.slice(0, 40) ? mineAt : this.mine.length - 1); this.save(); this.render(); this.app.toast('Scene saved: ' + name);
    } else if (a === 'share') {
      const st = this.st, data = { b: st.birds.map((b) => [b.id, +b.x.toFixed(3), +b.y.toFixed(3), +(+b.vol).toFixed(2), b.pitch, b.on ? 1 : 0]),
        a: st.acoustics, s: st.sound, p: st.place, k: [st.busy, st.space, st.amb, st.width, st.depth].map((v) => +(+v).toFixed(2)), n: st.natural ? 1 : 0 };
      const url = location.origin + location.pathname + '?scene=' + btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/=+$/, '');
      navigator.clipboard.writeText(url).then(() => this.app.toast('Scene link copied'), () => prompt('Copy this link', url));
    } else if (a === 'freeze') { this.freeze(!this.frozen); this.render(); }
    else if (a === 'reset') this.app.resetToBird();
    else if (a === 'resetscene') this.resetScene();
  }
  /** A scene shared by link (?scene=...). */
  readLink() {
    const q = new URLSearchParams(location.search), v = q.get('scene'); if (!v) return false;
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(v))));
      const [busy, space, amb, width, depth] = d.k || [];
      Object.assign(this.st, { hab: 'custom', birds: d.b.filter((x) => this.have(x[0])).map(([id, x, y, vol, pitch, on]) => ({ id, x, y, vol, pitch, on: !!on })),
        acoustics: d.a || 'forest', sound: d.s || 'auto', place: d.p || 'spread', natural: d.n !== 0 },
        busy === undefined ? {} : { busy, space, amb, width, depth });
      this.save();
    } catch { return false; }
    q.delete('scene'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    return true;
  }
  birdAct(a) {
    const sb = this.st.birds[this.sel]; if (!sb) return;
    const b = this.birds.find((x) => x.k === this.sel);
    if (a === 'sing') { if (!this.playing) { this.start().then(() => { const bb = this.birds.find((x) => x.k === this.sel); bb && this.sing(bb, this.app.audio.now + 0.05); }); } else if (b) this.sing(b, this.app.audio.now + 0.05); return; }
    if (a === 'close') { this.sel = -1; this.render(); return; }
    if (a === 'mute') sb.on = !sb.on;
    if (a === 'fx') { sb.fx = sb.fx === false; this.save(); this.graph(); if (sb.fx === false) this.needNoFx(); this.birds.filter((x) => x.k === this.sel || (x.partnerOf && x.partnerOf.k === this.sel)).forEach((x) => this.placeBird(x)); this.render(); return; }
    if (a === 'solo') this.solo = this.solo === this.sel ? null : this.sel;
    if (a === 'del') { this.st.birds.splice(this.sel, 1); this.sel = -1; this.solo = null; if (!this.st.hab.startsWith('my:')) this.st.hab = 'custom'; this.save(); this.restart(); return; }
    this.save(); this.render();
  }

  /** How far away a bird sounds: its map distance, scaled by DEPTH (4 m to 200 m). */
  distM(y) { return 4 * Math.pow(50, y * this.st.depth); }
  // ---------------------------------------------------------------- sound
  bpm() { return (this.app.tempo && this.app.tempo.bpm) || 100; }
  /** TIME: tape speed, 1/4 (left) to 2x (right); calls get lower and slower or higher and faster together. */
  speedOf() { const t = this.st.time || 0; return clamp(t < 0 ? Math.pow(4, t) : Math.pow(2, t), 0.25, 2); }
  /** The audio graph for the scene's own outputs. Birds through the FX: dry + the room's echo, into the effects.
   *  Birds with FX off: the same, but past the effects (built only once one needs it). Both also feed FREEZE (a
   *  granular cloud, which goes through the effects); while frozen the live birds are muted. */
  graph() {
    const audio = this.app.audio, ctx = audio.ctx;
    if (this.g || !ctx) return;
    const G = (v = 1) => { const x = ctx.createGain(); x.gain.value = v; return x; };
    const verb = () => new AudioWorkletNode(ctx, 'carol-verb', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 2, channelCountMode: 'explicit', processorOptions: { module: ctx.carolModule } });
    this.verb = verb;
    const g = this.g = { dry: G(), conv: verb(), wet: G(0.7), sum: G(), thru: G(1), tap: G(1), gout: G(1) };
    // TONE: a low-pass and a high-pass, open at the centre
    const F = (type) => { const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = -3.01; return f; };
    g.lp = F('lowpass'); g.hp = F('highpass');
    audio.node.connect(g.dry, 1); audio.node.connect(g.conv, 2);
    g.dry.connect(g.sum); g.conv.connect(g.wet).connect(g.sum);
    g.sum.connect(g.lp).connect(g.hp);
    g.hp.connect(g.thru).connect(audio.fx.input);
    g.hp.connect(g.tap);
    // TEMPO ECHO: the flock feeds a tempo-synced echo (dotted 1/8) that rings on after it is switched off
    g.tsend = G(0); g.tdel = ctx.createDelay(2); g.tfb = G(0.55); g.ttone = F('lowpass'); g.ttone.frequency.value = 4200;
    g.hp.connect(g.tsend).connect(g.tdel); g.tdel.connect(g.ttone).connect(g.tfb).connect(g.tdel); g.ttone.connect(audio.fx.input);
    g.grain = new AudioWorkletNode(ctx, 'carol-grain', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 2, channelCountMode: 'explicit' });
    g.tap.connect(g.grain).connect(g.gout).connect(audio.fx.input);
    this.grainParams();
    this.setAcoustics(); this.setTone();
    if (this.st.birds.some((b) => b.fx === false)) this.needNoFx();
  }
  /** The second chain, for birds whose FX button is off. */
  needNoFx() {
    const audio = this.app.audio, ctx = audio.ctx, g = this.g;
    if (!g || g.dry2) return;
    const G = (v = 1) => { const x = ctx.createGain(); x.gain.value = v; return x; };
    const F = (type) => { const f = ctx.createBiquadFilter(); f.type = type; f.Q.value = -3.01; return f; };
    Object.assign(g, { dry2: G(), conv2: this.verb(), wet2: G(0.7), sum2: G(), thru2: G(this.frozen && !this.st.glayer ? 0 : 1), lp2: F('lowpass'), hp2: F('highpass') });
    audio.node.connect(g.dry2, 3); audio.node.connect(g.conv2, 4);
    g.dry2.connect(g.sum2); g.conv2.connect(g.wet2).connect(g.sum2);
    g.sum2.connect(g.lp2).connect(g.hp2);
    g.hp2.connect(g.thru2).connect(audio.fx.post);
    g.hp2.connect(g.tap); g.hp2.connect(g.tsend);
    this.setTone();
    this.setAcoustics();
  }
  grainParams() {
    if (!this.g) return;
    this.g.grain.port.postMessage({ p: { size: this.st.gsize, density: this.st.gdens, pitch: this.st.gpitch, scatter: this.st.gscat, reverse: !!this.st.grev } });
    this.g.gout.gain.setTargetAtTime((this.st.glevel ?? 1) * (this.st.vol ?? 1), this.app.audio.ctx.currentTime, 0.05);
  }
  /** TONE: left closes a low-pass (20 kHz down to 400 Hz), right opens a high-pass (up to 3 kHz). */
  setTone() {
    const g = this.g; if (!g) return;
    const t = this.st.tone || 0, now = this.app.audio.ctx.currentTime;
    const lp = t < 0 ? 20000 * Math.pow(400 / 20000, -t) : 20000, hp = t > 0 ? 20 * Math.pow(3000 / 20, t) : 20;
    for (const [f, v] of [[g.lp, lp], [g.lp2, lp], [g.hp, hp], [g.hp2, hp]]) if (f) f.frequency.setTargetAtTime(v, now, 0.03);
  }
  /** TEMPO ECHO: the flock into a dotted-eighth echo at the tempo (on, or only while held). */
  throwFx(on) {
    if (!this.g) { this.graph(); if (!this.g) return; }
    const g = this.g, now = this.app.audio.ctx.currentTime;
    if (on) g.tdel.delayTime.setValueAtTime(Math.min(1.9, 60 / this.bpm() * 0.75), now);
    g.tsend.gain.setTargetAtTime(on ? 1 : 0, now, 0.015);
    this.echoOn = on;
  }
  setAcoustics() {
    if (!this.g) return;
    const ctx = this.app.audio.ctx, a = this.st.acoustics in ACOUSTICS ? this.st.acoustics : 'forest', room = ROOMS[a];
    this.g.conv.port.postMessage(room); if (this.g.conv2) this.g.conv2.port.postMessage(room);
    this.g.wet.gain.setTargetAtTime(0.8 * ACOUSTICS[a].wet, ctx.currentTime, 0.1);
    if (this.g.wet2) this.g.wet2.gain.setTargetAtTime(0.8 * ACOUSTICS[a].wet, ctx.currentTime, 0.1);
  }
  /** FREEZE: the last 4 seconds become a cloud of grains (SIZE, DENSITY, PITCH, SCATTER); the live birds wait. */
  // ---------------------------------------------------------------- the Pi's hardware, while the scene fills the screen
  // Same layout as for a bird: the main encoder scrolls (it moves along, like it moves along the birds) and its click
  // plays / stops; the four small knobs turn the four knobs marked on screen, presses 1/2 page through them.
  /** The scene's knobs in reading order: row by row, left to right. */
  hwList() {
    const ks = (this.kns || []).filter((k) => k.el.isConnected && k.el.offsetParent);
    const r = new Map(ks.map((k) => [k, k.el.getBoundingClientRect()]));
    return ks.sort((a, b) => (Math.abs(r.get(a).top - r.get(b).top) > 40 ? r.get(a).top - r.get(b).top : r.get(a).left - r.get(b).left));
  }
  hwPageKnobs() { const l = this.hwList(); this.hwAt = Math.min(this.hwAt || 0, Math.max(0, l.length - 1)); return l.slice(this.hwAt, this.hwAt + 4); }
  hwMark() {
    const on = document.body.classList.contains('scene-full') && document.documentElement.classList.contains('pi'), page = on ? this.hwPageKnobs() : [];   // Pi hardware knobs only
    for (const k of this.kns || []) k.el.classList.toggle('hw-on', page.includes(k));
  }
  hwKnob(i, d) {
    const k = this.hwPageKnobs()[i]; if (!k) return;
    const now = performance.now(), dt = now - ((this._hwT ||= [])[i] || 0); this._hwT[i] = now;
    if (k.steps) { k.nudge(Math.sign(d)); return; }
    k.setU(k.u + d * (dt < 40 ? 3 : dt < 90 ? 2 : 1) / 40, true); k.flash();
  }
  /** Quad knob presses 1 / 2: the next / previous four knobs, brought into view. */
  hwPage(d) {
    const l = this.hwList(); if (!l.length) return;
    let at = (this.hwAt || 0) + 4 * d;
    if (at >= l.length) at = 0; else if (at < 0) at = Math.floor((l.length - 1) / 4) * 4;
    this.hwAt = at; this.hwMark();
    const page = l.slice(at, at + 4), box = this.el.getBoundingClientRect(), r = page[0].el.getBoundingClientRect();
    if (r.top < box.top || r.bottom > box.bottom) { this._hwHold = performance.now(); this.el.scrollBy({ top: r.top - box.top - 50, behavior: 'smooth' }); }
    this.app.toast('KNOBS: ' + page.map((k) => k.p.hwLabel || k.p.label).join(' · '));
  }
  /** The main encoder: scroll the panel (fast turns go further). */
  hwScroll(d) {
    const max = this.el.scrollHeight - this.el.clientHeight; if (max <= 0) return;
    const now = performance.now(), fast = now - (this._encT || 0) < 60; this._encT = now;
    const step = Math.round(this.el.clientHeight / 6) * (fast ? 2 : 1);
    this._scrollTo = Math.max(0, Math.min(max, (this._scrollTo ?? this.el.scrollTop) + Math.sign(d) * step));
    this.el.scrollTo({ top: this._scrollTo, behavior: 'smooth' });
    clearTimeout(this._scrollEnd); this._scrollEnd = setTimeout(() => { this._scrollTo = null; }, 400);
  }
  /** After scrolling: the small knobs take the first four knobs in full view (not after a page press, which scrolled itself). */
  hwFollow() {
    if (!document.body.classList.contains('scene-full')) return;
    if (performance.now() - (this._hwHold || 0) < 800) return;
    const l = this.hwList(), box = this.el.getBoundingClientRect();
    const i = l.findIndex((k) => { const r = k.el.getBoundingClientRect(); return r.top >= box.top - 4 && r.bottom <= box.bottom + 4; });
    if (i >= 0 && i !== this.hwAt) { this.hwAt = i; this.hwMark(); }
  }
  hwPlay() { if (this.playing) this.stop(); else this.start(); }
  freeze(on) {
    if (!this.g) { this.graph(); if (!this.g) return; }
    const ctx = this.app.audio.ctx, t = ctx.currentTime, g = this.g, r = (p, v) => { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + 0.05); };
    const mute = on && !this.st.glayer;   // LAYER: the birds keep singing over the cloud
    r(g.thru.gain, mute ? 0 : 1); if (g.thru2) r(g.thru2.gain, mute ? 0 : 1);
    g.grain.port.postMessage({ freeze: on });
    this.frozen = on;
    this.app.showEdited && this.app.showEdited();
  }
  /** One bird's place: where you hear it (WIDTH, BIRDS:), how far (DEPTH: level, dullness), how much echo (SPACE). */
  placeBird(b) {
    const audio = this.app.audio, st = this.st, sb = st.birds[b.k] || b.spec, pos = b.spec || sb;
    const dm = this.distM(pos.y), ac = ACOUSTICS[st.acoustics] || ACOUSTICS.forest;
    const bv = st.bvol ?? 1;   // the birds' LEVEL (FLOCK)
    const gain = Math.min(1, Math.pow(6 / dm, 0.8)) * 0.9 * (sb.vol ?? 1) * (b.spec ? 0.85 : 1) * (st.vol ?? 1) * bv;
    const lp = 20000 * Math.pow(6 / dm, 0.45) * ac.hf;
    const send = (0.15 + 0.85 * pos.y * st.depth) * st.space * 1.4 * (st.vol ?? 1) * bv;   // (their echo follows them)
    if (st.place === 'spread') b.pan = clamp((pos.x - 0.5) * 2 * st.width, -1, 1);
    else if (st.place === 'centre') b.pan = 0;
    else if (b.pan === undefined) b.pan = 0;
    audio.setPan(b.s, b.pan); b.gain = gain;
    const owner = st.birds[b.partnerOf ? b.partnerOf.k : b.k];
    audio.setSpace(b.s, gain, lp >= 18000 ? 0 : lp, send, owner && owner.fx === false);
  }
  placeAll() { for (const b of this.birds) this.placeBird(b); this.showPans(); }
  restart() { const was = this.playing; if (was) this.stop(true); this.render(); if (was) this.start(); }

  async start() {
    const app = this.app, audio = app.audio;
    if (this.playing) this.stop(true);
    const gen = ++this.gen;
    await audio.start().catch(() => {});
    if (!audio.ctx || gen !== this.gen) return;
    this.graph(); this.setAcoustics(); audio.levelsOn(true); audio.profile(true);   // its load steers maxVoices()
    audio.onDead = (s) => { const b = this.birds.find((x) => x.s === s); if (b) { audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s); this.placeBird(b); this.applyVoice(b); } };
    this.playing = true; this.render();
    this.app.renderModes && this.app.renderModes();
    this.birds = []; this.solo = this.solo ?? null;
    const specs = this.st.birds.map((sb, k) => ({ k, sb }));
    // DUETS: a duetting species alone on the map gets a partner beside it (not saved; drawn small)
    const extra = [];
    if (this.st.natural) {
      for (const { k, sb } of specs) {
        if (this.st.birds.filter((x) => x.id === sb.id).length > 1) continue;
        const ix = this.app.index.find((x) => x.id === sb.id);
        const f = ((ix && ix.tags && ix.tags.features) || []).join(' ');
        if (/duet|carol|group singer|twit-twoo/i.test(f)) extra.push({ k, spec: { id: sb.id, x: clamp(sb.x + 0.07, 0, 1), y: clamp(sb.y + 0.05, 0, 1), vol: sb.vol, pitch: sb.pitch, on: true } });
      }
    }
    let s = SLOT0;
    const load = async (id) => { const data = await app.birdData(id).catch(() => null); return data; };
    for (const { k, sb } of specs) {
      const data = await load(sb.id); if (gen !== this.gen) return; if (!data) continue;
      audio.loadBird(data, s); audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s);
      const b = { k, s: s++, data, id: sb.id, next: audio.now + 0.5 + Math.random() * 3, busyUntil: 0, oct: seed(sb.id + k) * 2 - 1 };
      this.birds.push(b); this.placeBird(b); this.applyVoice(b);
    }
    for (const { k, spec } of extra) {
      const owner = this.birds.find((x) => x.k === k); if (!owner) continue;
      audio.loadBird(owner.data, s); audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s);
      const p = { k: -1, s: s++, data: owner.data, id: spec.id, spec, partnerOf: owner, next: Infinity, busyUntil: 0, oct: owner.oct };
      (owner.partners ||= []).push(spec); owner.partner = p;
      this.birds.push(p); this.placeBird(p); this.applyVoice(p);
    }
    // OCTAVES: each bird's place between LOW (0) and HIGH (1), spread evenly, in a mixed-up but fixed order
    const own = this.birds.filter((x) => x.k >= 0).sort((a, b) => seed(a.id + a.k) - seed(b.id + b.k));
    own.forEach((x, i) => { x.oct = own.length > 1 ? i / (own.length - 1) : 0.5; });
    for (const x of this.birds) if (x.partnerOf) x.oct = x.partnerOf.oct;
    this.ambience();
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 100);
    this.render();
  }
  stop(quiet) {
    const audio = this.app.audio;
    this.playing = false; this.gen++; this.singing = [];
    clearInterval(this.timer); this.timer = null;
    audio.unqueue('scene');
    for (const b of this.birds) { audio.allOff(b.s); audio.setPan(b.s, 0); audio.freeSlot(b.s); }
    this.birds = []; this.inflight = [];
    this.xy.release();
    if (this.frozen) this.freeze(false);
    this.ambience(true);
    audio.levelsOn(false);
    this.app.renderModes && this.app.renderModes();
    if (!quiet) this.render();
  }

  // ---------------------------------------------------------------- who sings when
  tick() {
    const audio = this.app.audio, now = audio.now, st = this.st;
    // the audio device was suspended (another app took it, the screen slept...): wake it up
    if (audio.ctx && audio.ctx.state !== 'running' && performance.now() - (this._resumeT || 0) > 2000) { this._resumeT = performance.now(); audio.ctx.resume().catch(() => {}); }
    this.inflight = this.inflight.filter((x) => x > now);
    if (this.frozen && !st.glayer) return;   // the cloud plays; the birds wait (and cost nothing)
    const cap = this.maxVoices();
    for (const b of this.birds) {
      if (b.k < 0 || now < b.next) continue;
      const sb = st.birds[b.k]; if (!sb) continue;
      // the gap to this bird's next call: random (birds don't keep time). ACTIVITY: from a quiet morning (a call every
      // ~16 s) through a busy chorus (half way: ~4 s) to an overwhelming wall of birds at the top (~0.3 s)
      const a = st.busy, mean = 0.25 + 16 * (1 - a) * (1 - a);
      b.next = now + 0.05 + 0.55 * (1 - a) + -Math.log(1 - Math.random()) * mean;
      if (!sb.on || (this.solo != null && this.solo !== b.k)) continue;
      if (this.inflight.length >= cap) { b.next = now + 0.2 + Math.random() * 0.6; continue; }   // too many at once: try again shortly
      // NATURAL: wait for a gap if someone else is singing (birds really do avoid overlapping)
      if (st.natural) {   // (less and less near the top of ACTIVITY: a crowd stops being polite)
        const busy = this.birds.filter((o) => o !== b && o.busyUntil > now);
        if (busy.length && Math.random() < 0.85 * (1 - a * a * a)) { b.next = Math.max(...busy.map((o) => o.busyUntil)) + 0.2 + Math.random() * 0.7; continue; }
      }
      this.sing(b, now + 0.05);
    }
  }
  /** How many calls may sound at once. Each singing bird is a full physical model (~10% of a Pi 5 core) and the
   *  audio thread has one core. The limit adapts: the audio thread reports its load once a second (audio.load);
   *  while it stays light the limit rises (Pi up to 6, others 16), and it backs off before the sound could break up.
   *  (The FREEZE cloud is plain buffer playback, so it doesn't count.) */
  maxVoices() {
    const pi = document.documentElement.classList.contains('pi'), lo = pi ? 3 : 6, hi = pi ? 6 : 16;
    if (this.cap == null) this.cap = pi ? 4 : 10;
    const now = performance.now(), load = this.app.audio.load;
    if (load != null && now - (this._capT || 0) > 1000) {
      this._capT = now;
      if (load > 0.5) this.cap = Math.max(lo, this.cap - 1);
      else if (load < 0.33 && this.inflight.length >= this.cap - 1) this.cap = Math.min(hi, this.cap + 1);
    }
    return this.cap;
  }
  /** The note a call is played at: the bird's own pitch, moved by OCTAVES and its PITCH; then the held keys (KEYS)
   *  ; then TAPE SPEED (slower is lower). A key's own note (want) is played exactly. */
  noteFor(b, c, want) {
    if (want !== undefined) return want;
    const sb = this.st.birds[b.k] || b.spec || {};
    let note = 69 + 12 * Math.log2(c.ref_hz / 440) + (Math.random() - 0.5) * 0.6;
    const lo = Math.min(this.st.olo || 0, this.st.ohi || 0), hi = Math.max(this.st.olo || 0, this.st.ohi || 0);
    note += 12 * (lo + Math.min(hi - lo, Math.floor((b.oct ?? 0.5) * (hi - lo + 1)))) + (sb.pitch || 0);   // each octave from LOW to HIGH gets its share of birds
    const held = this.app.flock() ? this.app.heldNotes() : [];
    if (held.length) {   // one of the held notes, in the octave nearest the bird's own
      const h = held[Math.floor(Math.random() * held.length)];
      return h + 12 * Math.round((note - h) / 12);
    }
    return note + 12 * Math.log2(this.speedOf());
  }
  /** KEYS: a key (or an ARP step) makes the bird nearest that note sing it, now. */
  keyDown(n, vel = 0.85, at) {
    if (!this.playing || (this.frozen && !this.st.glayer)) return;
    const now = this.app.audio.now, t = Math.max(now + 0.02, at || 0);
    const pitchOf = (b) => { const cs = b.data.calls; return 69 + 12 * cs.reduce((s, c) => s + Math.log2(c.ref_hz / 440), 0) / cs.length; };
    const free = this.birds.filter((b) => b.k >= 0 && this.st.birds[b.k] && this.st.birds[b.k].on && (this.solo == null || this.solo === b.k));
    if (!free.length) return;
    // not one already singing if possible; among the rest, near the note (a little random so it isn't always the same bird)
    const pool = free.filter((b) => b.busyUntil < t).length ? free.filter((b) => b.busyUntil < t) : free;
    pool.sort((a, b) => Math.abs(pitchOf(a) - n) - Math.abs(pitchOf(b) - n));
    const b = pool[Math.min(pool.length - 1, Math.floor(Math.random() * Math.min(3, pool.length)))];
    this.inflight = this.inflight.filter((x) => x > now);
    // VOICES: one to three birds answer each key (different birds, never past the voice limit)
    const n2 = Math.min(this.st.kvoices || 1, pool.length);
    const chosen = [b, ...pool.filter((x) => x !== b).slice(0, n2 - 1)];
    for (const x of chosen) { if (this.inflight.length >= this.maxVoices()) break; this.sing(x, t + (x === b ? 0 : 0.01 + Math.random() * 0.04), n, vel); }
  }
  sing(b, at, want, vel) {
    const audio = this.app.audio, st = this.st, calls = b.data.calls;
    let ci = Math.floor(Math.random() * calls.length);
    if (b.partnerOf && calls.length > 1) ci = (b.lastCi + 1 + Math.floor(Math.random() * (calls.length - 1))) % calls.length;   // a duet partner answers with another call
    const c = calls[ci];
    const sp = this.speedOf(), dur = c.f.length * c.hop / sp;
    const id = 900000 + this.nextId++, note = this.noteFor(b, c, want), w = st.width;
    if (st.place === 'random') { b.pan = (Math.random() * 2 - 1) * w; audio.setPan(b.s, b.pan, at - 0.01); }
    else if (st.place === 'fly') {   // across the field during the call, from one side towards the other
      const p0 = (Math.random() < 0.5 ? -1 : 1) * w * (0.6 + 0.4 * Math.random()), p1 = -p0 * (0.4 + 0.6 * Math.random());
      const steps = Math.max(2, Math.round(dur / 0.08));
      for (let k = 0; k <= steps; k++) audio.setPan(b.s, p0 + (p1 - p0) * k / steps, at - 0.01 + dur * k / steps);
      b.pan = p1;
    }
    if (st.place === 'random' || st.place === 'fly') setTimeout(() => this.showPans(), 60);
    // GLIDE: only for notes the keys play (the birds' own calls jump as they really do)
    const gl = want !== undefined ? (st.kglide || 0) : 0;
    if (gl !== (b.glide || 0)) { audio.setParams({ glide: gl }, b.s, at - 0.005); b.glide = gl; }
    audio.noteOn(id, ci, this.app.tune(note), vel ?? 0.55 + 0.4 * Math.random(), at, b.s, 'scene');
    audio.noteOff(id, at + dur + 0.2, b.s, 'scene');
    b.busyUntil = at + dur; b.lastCi = ci;
    { const k = b.k >= 0 ? b.k : b.partnerOf ? b.partnerOf.k : -1; if (k >= 0) { this.singing.push({ k, from: at, until: at + dur }); if (this.singing.length > 64) this.singing.shift(); } } this.inflight.push(at + dur + 0.3); this.lastSing = at + dur;
    const now = audio.now;
    // DUETS: the partner joins in, alternating or overlapping
    if (st.natural && want === undefined && b.partner && Math.random() < 0.85 && this.inflight.length < this.maxVoices()) { b.partner.lastCi = ci; this.sing(b.partner, at + Math.min(dur * 0.6, 0.15 + Math.random() * 0.8)); }
    // ANSWER: another bird of the same kind replies after a short gap (countersinging)
    if (st.natural && !b.partnerOf && want === undefined) {
      for (const o of this.birds) if (o !== b && o.k >= 0 && o.id === b.id && Math.random() < 0.7) o.next = Math.min(o.next, at + dur + 0.3 + Math.random() * 1.0);
      if (Math.random() < 0.15) { const others = this.birds.filter((o) => o !== b && o.k >= 0); const o = others[Math.floor(Math.random() * others.length)]; if (o) o.next = Math.min(o.next, at + dur + 0.6 + Math.random() * 1.5); }
    }
    return now;
  }
  // ---------------------------------------------------------------- background sounds: the habitat's, plus weather
  /** BIRD VOICE on one scene bird: its own fitted settings, each pushed by the knob (up to half the range either way). */
  applyVoice(b) {
    const v = this.st.voice || {}, vals = {};
    for (const [key] of VOICE_KNOBS) {
      const p = this.app.defs.params.find((q) => q.key === key); if (!p || !p.bodies.includes(b.data.body)) continue;
      const own = b.data.params[key] ?? p.default, lo = Math.min(p.min, p.max), hi = Math.max(p.min, p.max);
      vals[key] = Math.max(lo, Math.min(hi, own + (v[key] || 0) * (hi - lo) * 0.5));
    }
    this.app.audio.setParams(vals, b.s);
  }
  /** AMBIENCE > SYNTH edits (per sound) on a freshly built background. */
  applyAmbEdits(a) {
    const ed = (this.st.ambEdit || {})[a.kind]; if (!ed) return;
    for (const [k, v] of Object.entries(ed)) this.ambOp(a, k, v, true);
  }
  /** One SYNTH edit on the live background. Keys: "<layer>.<what>", "<layer>.lfo<n>.<rate|depth|shape>", "comb.<f|fb|mix>", "drive", "gate.<depth|div>". */
  ambOp(a, key, v, now) {
    const ctx = this.app.audio.ctx, t = ctx.currentTime, set = (p, x) => (now ? (p.value = x) : p.setTargetAtTime(x, t, 0.05));
    if (key.startsWith('comb.')) { if (a.comb) a.comb.port.postMessage({ [key.slice(5)]: v }); return; }
    if (key === 'drive') { a.drive.curve = driveCurve(v); return; }
    if (key.startsWith('gate.')) { this.ambGate(a); return; }
    const parts = key.split('.'), L = a.layers[Number(parts[0])]; if (!L) return;
    if (parts[1].startsWith('lfo')) {
      const l = L.lfos.find((x) => x.id === parts[0] + '.' + parts[1]); if (!l) return;
      if (parts[2] === 'rate') { l.rate = v; this.ambShape(); }
      else if (parts[2] === 'depth') { l.depth = v; this.ambShape(); }
      else if (parts[2] === 'shape') this.lfoShape(l, v);
      return;
    }
    const what = parts[1], c = L.ctrls.find((x) => x.id === key);
    if (c) { set(c.param, v); return; }
    if (what === 'TYPE' && L.filter) { L.type = v; L.filter.type = v; L.filter.Q.value = qOf(v, this.ambRes(a, L)); }
    else if (what === 'RES' && L.filter) set(L.filter.Q, qOf(L.type, v));
    else if (what === 'PAN') set(L.pan.pan, v);
    else if (what === 'DRIFT') set(L.driftG.gain, v);
    else if (what === 'COLOUR' && L.colour) { L.colour = v; this.swapSource(L, noiseBuffer(ctx, v)); }
    else if (L.drops && (what === 'DENS' || what === 'DPITCH' || what === 'DSIZE')) {
      clearTimeout(L._dropT);   // a new loop of drops takes a moment to make: wait until the knob settles
      L._dropT = setTimeout(() => {
        const ed = ((this.st.ambEdit || {})[a.kind]) || {}, i = L.i, d = L.drops;
        const per = Math.round(ed[`${i}.DENS`] ?? d.perSec), pr = ed[`${i}.DPITCH`] ?? 1, sz = ed[`${i}.DSIZE`] ?? 1;
        this.swapSource(L, dropsBuffer(ctx, per, d.lo * pr, Math.min(16000, d.hi * pr), sz, per === d.perSec && pr === 1 && sz === 1));
      }, now ? 0 : 250);
    }
  }
  ambRes(a, L) { const ed = ((this.st.ambEdit || {})[a.kind]) || {}; return ed[`${L.i}.RES`] ?? L.res0 ?? 0.2; }
  /** A layer's source with a new sound (noise colour, or a new loop of drops). */
  swapSource(L, buf) {
    const ctx = this.app.audio.ctx, old = L.src; if (!old || !L.into) return;
    const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = buf.duration; s.start(0, Math.random() * buf.duration);
    s.connect(L.into); L.src = s;
    try { old.stop(ctx.currentTime + 0.02); setTimeout(() => { try { old.disconnect(); } catch {} }, 200); } catch {}
    const a = this.ambLayers.base; if (a) a.nodes.push(s);
  }
  /** LFO SHAPE: sine, triangle, square, saw, or random steps (a held random value, a new one 16 times a cycle). */
  lfoShape(l, shape) {
    const ctx = this.app.audio.ctx; l.shape = shape;
    if (shape === 'random') {
      if (l.rnd) return;
      try { l.o.disconnect(); } catch {}
      const r = ctx.createBufferSource(); r.buffer = rndBuffer(ctx); r.loop = true; r.playbackRate.value = l.rate; r.connect(l.g); r.start(); l.rnd = r;
    } else {
      if (l.rnd) { try { l.rnd.stop(); l.rnd.disconnect(); } catch {} l.rnd = null; l.o.connect(l.g); }
      l.o.type = shape;
    }
    this.ambShape();
  }
  /** TEMPO GATE: the background chopped in time with TEMPO (DEPTH, and a 1/4, 1/8 or 1/16 rate). */
  ambGate(a) {
    const ctx = this.app.audio.ctx, ed = ((this.st.ambEdit || {})[a.kind]) || {}, depth = ed['gate.depth'] ?? 0, div = ed['gate.div'] ?? 8;
    const bpm = (this.app.tempo && this.app.tempo.bpm) || 100, t = ctx.currentTime;
    a.gOsc.frequency.setTargetAtTime(bpm / 60 * (div / 4) / 2, t, 0.02);   // one cycle = one step on, one step off
    a.gDepth.gain.setTargetAtTime(depth / 2, t, 0.05); a.gate.gain.setTargetAtTime(1 - depth / 2, t, 0.05);
    a.gateBpm = bpm;
  }
  /** AMBIENCE > SYNTH: first the whole sound's CHARACTER (COMB, DRIVE, TEMPO GATE), then a box per layer: its noise
   *  colour and filter type (switches), LEVEL, FREQ, RES, PAN, DRIFT (and DENSITY / PITCH / SIZE for drops), and each
   *  of its LFOs with a screen, a SHAPE switch, RATE and DEPTH. Every change is remembered per sound. */
  buildSynth() {
    const box = this.el.querySelector('.sc-synth'); if (!box || (this.st.fold || {}).ambsyn) return;
    const a = this.ambLayers && this.ambLayers.base;
    if (!a) { box.innerHTML = `<p class="sc-note">${this.sound() === 'off' ? 'Silence: pick a sound above.' : 'Press PLAY to open up this sound.'}</p>`; return; }
    const all = (this.st.ambEdit ||= {}), ed = all[a.kind] || {};
    const keep = () => { all[a.kind] = ed; };   // the sound's edits are stored once one is made
    const edit = (k, v) => { ed[k] = v; keep(); this.ambOp(a, k, v); this.save(); this.app.showEdited && this.app.showEdited(); };
    const seg = (k, opts, cur) => `<div class="sc-seg" data-k="${k}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    const TYPES = [['lowpass', 'LOW'], ['bandpass', 'BAND'], ['highpass', 'HIGH'], ['notch', 'NOTCH']];
    const COLOURS = [['white', 'WHITE'], ['pink', 'PINK'], ['brown', 'BROWN']];
    const SHAPES = [['sine', 'SIN'], ['triangle', 'TRI'], ['square', 'SQR'], ['sawtooth', 'SAW'], ['random', 'RND']];
    const FREQ = { lowpass: 'CUTOFF', highpass: 'LOW CUT', bandpass: 'CENTRE', notch: 'NOTCH' };
    box.innerHTML = `<div class="sc-labrow sc-grouprow sc-char">
        <div class="sc-kgroup sc-kg-row"><span>COMB</span><div class="sc-lk" data-g="comb"></div></div>
        <div class="sc-kgroup sc-kg-row"><span>DRIVE</span><div class="sc-lk" data-g="drive"></div></div>
        <div class="sc-kgroup sc-kg-row"><span>TEMPO GATE</span>${seg('gate.div', [[4, '1/4'], [8, '1/8'], [16, '1/16']], ed['gate.div'] ?? 8)}<div class="sc-lk" data-g="gate"></div></div></div>
      <div class="sc-layers">${a.layers.map((L, i) => `<div class="sc-kgroup sc-kg-row sc-layer"><span>${esc(L.name)}</span>
        <div class="sc-lsw">${L.colour ? seg(`${i}.COLOUR`, COLOURS, L.colour) : ''}${L.filter ? seg(`${i}.TYPE`, TYPES, L.type) : ''}</div>
        <div class="sc-lk" data-l="${i}"></div>
        ${L.lfos.map((l) => `<div class="sc-lfo"><small>LFO · ${l.what}</small><canvas data-lfo="${l.id}"></canvas>${seg(`${l.id}.shape`, SHAPES, l.shape)}<div class="sc-lk" data-lfok="${l.id}"></div></div>`).join('')}</div>`).join('')}</div>`;
    const mk = (into, p, base, val, on) => { const k = new Knob(p, { onChange: on }); k.setBird(base); k.setValue(val); into.appendChild(k.el); this.kns.push(k); return k; };
    const K = (into, key, label, min, max, base, log, help) => mk(into, { key: 'ae' + key, label, min, max, log: !!log, help: help || label }, base, ed[key] ?? base, (v) => edit(key, v));
    const cb = box.querySelector('[data-g="comb"]');
    K(cb, 'comb.f', 'PITCH', 30, 2000, 110, true, 'The note the noise rings at');
    K(cb, 'comb.fb', 'RING', 0, 0.97, 0.8, false, 'How long and pure it rings');
    K(cb, 'comb.mix', 'MIX', 0, 1, 0, false, 'How much of the ringing you hear (0: off)');
    K(box.querySelector('[data-g="drive"]'), 'drive', 'DRIVE', 0, 1, 0, false, 'Saturation: grit and weight');
    K(box.querySelector('[data-g="gate"]'), 'gate.depth', 'DEPTH', 0, 1, 0, false, 'How hard the background is chopped in time with TEMPO');
    a.layers.forEach((L, i) => {
      const into = box.querySelector(`[data-l="${i}"]`);
      for (const c of L.ctrls) {
        const label = c.label === 'FREQ' ? FREQ[L.type] || 'FREQ' : c.label;
        mk(into, { key: 'ae' + c.id, label, min: c.min, max: c.max, log: !!c.log, help: label }, c.base, ed[c.id] ?? c.base, (v) => edit(c.id, v));
        if (c.label === 'FREQ') K(into, `${i}.RES`, 'RES', 0, 1, L.res0 ?? 0.2, false, 'Resonance: a sharper, ringing filter');
      }
      if (L.drops) {
        K(into, `${i}.DENS`, 'DENSITY', 1, 150, L.drops.perSec, true, 'Drops a second');
        K(into, `${i}.DPITCH`, 'PITCH', 0.25, 4, 1, true, 'Higher, smaller drops or lower, bigger ones');
        K(into, `${i}.DSIZE`, 'SIZE', 0.3, 4, 1, true, 'How long each drop rings');
      }
      K(into, `${i}.PAN`, 'PAN', -1, 1, 0, false, 'Left or right');
      K(into, `${i}.DRIFT`, 'DRIFT', 0, 1, 0, false, 'Wanders left and right by itself');
      for (const l of L.lfos) {
        const k2 = box.querySelector(`[data-lfok="${l.id}"]`);
        mk(k2, { key: 'ar' + l.id, label: 'RATE', min: l.rate0 / 8, max: l.rate0 * 8, log: true, help: 'How fast this LFO moves' }, l.rate0, l.rate, (v) => edit(l.id + '.rate', v));
        mk(k2, { key: 'ad' + l.id, label: 'DEPTH', min: 0, max: l.depth0 * 3, help: 'How far this LFO moves the sound' }, l.depth0, l.depth, (v) => edit(l.id + '.depth', v));
      }
    });
    box.querySelectorAll('.sc-seg').forEach((g) => g.querySelectorAll('button').forEach((bt) => bt.onclick = () => {
      const k = g.dataset.k, v = /^\d+$/.test(bt.dataset.v) ? Number(bt.dataset.v) : bt.dataset.v;
      edit(k, v); g.querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === bt));
      if (k.endsWith('.TYPE')) this.buildSynth();   // the FREQ knob's name follows the filter type
    }));
  }
  /** The LFO screens: one cycle of each LFO's wave (its height is DEPTH), with a dot riding it. */
  drawLfos() {
    const a = this.ambLayers && this.ambLayers.base, ctx = this.app.audio.ctx; if (!a || !ctx) return;
    if (this.app.tempo && a.gateBpm !== this.app.tempo.bpm) this.ambGate(a);   // TEMPO moved: the gate follows
    const cvs = this.el.querySelectorAll('canvas[data-lfo]'); if (!cvs.length) return;
    const sp = Math.pow(4, this.st.aspeed ?? 0), sw = this.st.amotion ?? 1;
    for (const cv of cvs) {
      const l = a.lfos.find((x) => x.id === cv.dataset.lfo); if (!l) continue;
      const W = cv.width = cv.clientWidth * 2, H = cv.height = cv.clientHeight * 2, g = cv.getContext('2d');
      if (!W || !H) continue;
      const amp = Math.min(1, l.depth / (l.depth0 * 3 || 1) * 3) * (l.rate < 4 ? Math.min(1, sw) : 1) * 0.42;
      const sh = l.shape || l.type;
      const wave = (ph) => sh === 'random' ? RND_STEPS[Math.min(15, Math.floor(ph * 16))] : sh === 'square' ? (ph < 0.5 ? 1 : -1) : sh === 'sawtooth' ? 2 * ph - 1 : sh === 'triangle' ? 1 - 4 * Math.abs(ph - 0.5) : Math.sin(2 * Math.PI * ph);
      g.clearRect(0, 0, W, H); g.strokeStyle = 'rgba(241,236,226,.12)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, H / 2); g.lineTo(W, H / 2); g.stroke();
      g.strokeStyle = '#f2a93b'; g.lineWidth = 2.5; g.beginPath();
      for (let x = 0; x <= W; x += 2) { const y = H / 2 - wave(x / W) * amp * H; x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
      const ph = (ctx.currentTime * l.rate * sp) % 1, y = H / 2 - wave(ph) * amp * H;
      g.fillStyle = '#ffcf7a'; g.beginPath(); g.arc(ph * W, y, 5, 0, 2 * Math.PI); g.fill();
    }
  }
  /** The AMBIENCE knobs on the playing background: DETAIL, TONE, SWELL, SPEED, WIDTH and IN THE ROOM. */
  ambShape(rewire) {
    const a = this.ambLayers && this.ambLayers.base, ctx = this.app.audio.ctx; if (!a || !ctx) return;
    const st = this.st, t = ctx.currentTime, set = (p, v) => p.setTargetAtTime(v, t, 0.08);
    const d = st.adetail ?? 0.5; set(a.bed.gain, Math.min(1, 2 * (1 - d))); set(a.det.gain, Math.min(1, 2 * d));
    const tone = st.atone ?? 0; set(a.lo.gain, -9 * tone); set(a.hi.gain, 9 * tone);
    const sw = st.amotion ?? 1, sp = Math.pow(4, st.aspeed ?? 0);
    for (const l of a.lfos) { if (l.rate < 4) set(l.g.gain, l.depth * sw); set(l.rnd ? l.rnd.playbackRate : l.o.frequency, l.rate * sp); }
    this.ambGate(a);
    const w = st.awidth ?? 1; a.wa.forEach((x) => set(x.gain, (1 + w) / 2)); a.wb.forEach((x) => set(x.gain, (1 - w) / 2));
    // IN THE ROOM: a send into the scene's own room echo (the chain that matches its FX button)
    if (rewire || !a.roomTo) {
      try { a.room.disconnect(); } catch {}
      if (!this.g) this.graph();
      const g = this.g; if (g) { if (!st.ambFx) this.needNoFx(); a.roomTo = st.ambFx ? g.conv : g.conv2; if (a.roomTo) a.room.connect(a.roomTo); }
    }
    set(a.room.gain, 1.5 * (st.aroom ?? 0));
  }
  ambience(off, rewire) {
    const ctx = this.app.audio.ctx; if (!ctx) return;
    // its FX button: through the effects, or straight past them (the default)
    if (rewire) { const a = this.ambLayers.base; if (a) { a.out.disconnect(); a.out.connect(this.st.ambFx ? this.app.audio.fx.input : this.app.audio.fx.post); this.ambShape(true); } return; }
    const kind = off || !this.playing || this.sound() === 'off' ? null : this.sound();
    const cur = this.ambLayers.base;
    if (cur && cur.kind !== kind) {   // crossfade out the old one
      cur.out.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
      (cur.timers || []).forEach((t) => clearTimeout(t));
      setTimeout(() => { try { cur.nodes.forEach((n) => n.stop && n.stop()); cur.out.disconnect(); cur.room.disconnect(); } catch {} }, 2500);
      delete this.ambLayers.base;
    }
    if (kind && !this.ambLayers.base) { const a = buildAmbience(ctx, kind); a.out.connect(this.st.ambFx ? this.app.audio.fx.input : this.app.audio.fx.post); this.ambLayers.base = a; this.applyAmbEdits(a); this.ambShape(true); this.buildSynth(); }
    const a = this.ambLayers.base;
    if (a) a.out.gain.setTargetAtTime(0.5 * this.st.amb * this.st.amb * (this.st.vol ?? 1), ctx.currentTime, 0.3);
  }
}

/** One background sound, made from noise (nothing recorded, so no birds in it). */
function buildAmbience(ctx, kind) {
  const out = ctx.createGain(); out.gain.value = 0;
  const nodes = [], lfos = [], layers = [];
  // the chain: layers -> bed / detail -> mix -> COMB -> DRIVE -> TONE tilt -> WIDTH -> TEMPO GATE -> level (out);
  // out also feeds the send into the ROOM's echo
  const bed = ctx.createGain(), det = ctx.createGain(), mix = ctx.createGain();
  let comb = null;
  try { comb = new AudioWorkletNode(ctx, 'carol-comb', { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 2, channelCountMode: 'explicit' }); } catch {}
  const drive = ctx.createWaveShaper(); drive.curve = driveCurve(0);
  const lo = ctx.createBiquadFilter(); lo.type = 'lowshelf'; lo.frequency.value = 250;
  const hi = ctx.createBiquadFilter(); hi.type = 'highshelf'; hi.frequency.value = 2500;
  const split = ctx.createChannelSplitter(2), merge = ctx.createChannelMerger(2);
  const wa = [ctx.createGain(), ctx.createGain()], wb = [ctx.createGain(), ctx.createGain()];
  wb.forEach((x) => { x.gain.value = 0; });
  const gate = ctx.createGain();
  bed.connect(mix); det.connect(mix);
  (comb ? mix.connect(comb) : mix).connect(drive).connect(lo).connect(hi).connect(split);
  split.connect(wa[0], 0).connect(merge, 0, 0); split.connect(wa[1], 1).connect(merge, 0, 1);
  split.connect(wb[0], 0).connect(merge, 0, 1); split.connect(wb[1], 1).connect(merge, 0, 0);
  merge.connect(gate).connect(out);
  // TEMPO GATE: a square wave at the tempo (its edges softened so it doesn't click) pulling the level down
  const gOsc = ctx.createOscillator(); gOsc.type = 'square'; gOsc.frequency.value = 2;
  const gSoft = ctx.createBiquadFilter(); gSoft.type = 'lowpass'; gSoft.frequency.value = 40; gSoft.Q.value = -3.01;
  const gDepth = ctx.createGain(); gDepth.gain.value = 0;
  gOsc.connect(gSoft).connect(gDepth).connect(gate.gain); gOsc.start(); nodes.push(gOsc);
  const room = ctx.createGain(); room.gain.value = 0; out.connect(room);
  const shape = { bed, det, lo, hi, wa, wb, room, lfos, layers, comb, drive, gate, gOsc, gDepth };
  // Every recipe is built from named LAYERS: source (noise colour, drops or a tone) -> filter -> level -> pan.
  // The helpers register each layer's parts and its LFOs, so AMBIENCE > SYNTH can show them as knobs and screens.
  let cur = null;
  const layer = (name) => {
    cur = { name, ctrls: [], lfos: [], i: layers.length };
    cur.pan = ctx.createStereoPanner();
    // DRIFT: the layer wanders left and right on its own slow LFO (off until turned up)
    const dOsc = ctx.createOscillator(); dOsc.frequency.value = 0.03 + 0.06 * Math.random(); cur.driftG = ctx.createGain(); cur.driftG.gain.value = 0;
    dOsc.connect(cur.driftG).connect(cur.pan.pan); dOsc.start(); nodes.push(dOsc);
    layers.push(cur); return cur;
  };
  const ctl = (label, param, min, max, log) => { const c = { id: `${layers.length - 1}.${label}`, label, param, base: param.value, min, max, log }; cur && cur.ctrls.push(c); return c; };
  const src = (kind) => {
    const s = ctx.createBufferSource(); s.buffer = noiseBuffer(ctx, kind); s.loop = true; s.loopEnd = s.buffer.duration; s.start(0, Math.random() * s.buffer.duration); nodes.push(s);
    if (cur && !cur.src) { cur.src = s; cur.colour = kind; }
    return s;
  };
  const drops = (perSec, lo2, hi2) => {
    const s = ctx.createBufferSource(); s.buffer = dropsBuffer(ctx, perSec, lo2, hi2, 1); s.loop = true; s.loopEnd = s.buffer.duration; s.start(0, Math.random() * s.buffer.duration); nodes.push(s);
    if (cur) { cur.src = s; cur.drops = { perSec, lo: lo2, hi: hi2 }; }
    return s;
  };
  const filt = (type, f, q = 0.7) => {
    const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q;
    if (cur && !cur.filter) { cur.filter = b; cur.type = type; cur.res0 = resOf(type, q); }
    ctl('FREQ', b.frequency, 40, 14000, true);
    return b;
  };
  const gain = (v, quiet) => { const g = ctx.createGain(); g.gain.value = v; if (v > 0 && !quiet) ctl('LEVEL', g.gain, 0, Math.max(1, v * 3)); return g; };
  const cst = (v, param) => { const c = ctx.createConstantSource(); c.offset.value = v; c.connect(param); c.start(); nodes.push(c); ctl('LEVEL', c.offset, 0, Math.max(1, v * 3)); return c; };
  const lfo = (rate, depth, param, type = 'sine') => {
    const o = ctx.createOscillator(), g = ctx.createGain(); g.gain.value = depth; o.type = type; o.frequency.value = rate; o.connect(g).connect(param); o.start(); nodes.push(o);
    const l = { o, g, rate, depth, rate0: rate, depth0: depth, type, shape: type, id: `${layers.length - 1}.lfo${cur ? cur.lfos.length : 0}`, what: param.maxValue > 100 && param.maxValue < 1e6 ? 'SWEEP' : rate >= 4 ? 'PULSE' : 'SWELL' };
    lfos.push(l); cur && cur.lfos.push(l); return o;
  };
  // a layer's chain ends in its panner, then the bed (steady) or the detail (close sounds)
  const route = (to) => (s, ...n) => { let x = s; if (cur) cur.into = n[0]; for (const y of n) x = x.connect(y); x.connect(cur.pan).connect(to); return n[n.length - 1]; };
  const chain = route(bed), detail = route(det);
  switch (kind) {
    case 'breeze': {   // dark noise rising and falling in slow gusts, plus rustling leaves on top
      layer('GUSTS'); const g = gain(0.55), lp = filt('lowpass', 900); chain(src('pink'), lp, g); lfo(0.07, 0.35, g.gain); lfo(0.11, 350, lp.frequency);
      layer('LEAVES'); const leaves = gain(0.07); detail(src('white'), filt('highpass', 3500), leaves); lfo(0.13, 0.05, leaves.gain);
      break;
    }
    case 'wind': {   // strong gusts that also whistle (a resonance sliding up and down)
      layer('GUSTS'); const g = gain(0.7), lp = filt('lowpass', 700); chain(src('brown'), lp, g); lfo(0.09, 0.5, g.gain); lfo(0.05, 400, lp.frequency);
      layer('WHISTLE'); const bp = filt('bandpass', 900, 9), w = gain(0.18); detail(src('white'), bp, w); lfo(0.06, 500, bp.frequency); lfo(0.09, 0.15, w.gain);
      break;
    }
    case 'creek': {   // running water: bands of noise, each wobbling quickly
      for (const [f, q, name] of [[500, 1.2, 'LOW WATER'], [1200, 1.5, 'MID WATER'], [2600, 2, 'SPLASHES'], [4200, 2.5, 'SPRAY']]) {
        layer(name); const bp = filt('bandpass', f, q), g = gain(1.1);
        (f > 2000 ? detail : chain)(src('pink'), bp, g); lfo(5 + Math.random() * 9, 0.75, g.gain); lfo(0.3 + Math.random(), f * 0.25, bp.frequency);
      }
      break;
    }
    case 'rain': {   // a steady hiss of many drops, a soft roar under it, and closer drops on top
      layer('HISS'); chain(src('white'), filt('bandpass', 4500, 0.6), gain(0.4));
      layer('ROAR'); chain(src('brown'), filt('lowpass', 400), gain(0.6));
      layer('DROPS'); detail(drops(45, 2500, 6000), filt('highpass', 1500), gain(0.9));
      break;
    }
    case 'drizzle': {   // water dripping off leaves after rain, with a little air moving
      layer('DRIPS'); detail(drops(5, 1200, 3800), filt('highpass', 300), gain(1.8));
      layer('AIR'); const g = gain(0.4); chain(src('pink'), filt('lowpass', 700), g); lfo(0.08, 0.2, g.gain);
      break;
    }
    case 'surf': {   // waves: a swell every ~8 s, the roar rising and the foam hissing on the break
      layer('ROAR'); const roar = gain(0.0), lp = filt('lowpass', 500); chain(src('brown'), lp, roar);
      cst(0.45, roar.gain); lfo(0.12, 0.4, roar.gain); lfo(0.12, 300, lp.frequency);
      layer('FOAM'); const foam = gain(0.0); detail(src('white'), filt('bandpass', 3000, 0.5), foam);
      cst(0.08, foam.gain); lfo(0.12, 0.08, foam.gain, 'sawtooth');
      break;
    }
    case 'cicadas': {   // a buzzing band pulsing fast, swelling in and out in slow waves
      layer('BUZZ'); const bp = filt('bandpass', 5200, 4), g = gain(0); detail(src('white'), bp, g);
      cst(0.7, g.gain); lfo(180, 0.55, g.gain, 'square'); lfo(0.15, 0.3, g.gain);
      layer('AIR'); chain(src('pink'), filt('lowpass', 600), gain(0.25));
      break;
    }
    case 'night': {   // still air and crickets chirping in short pulses
      layer('AIR'); const g = gain(0.6); chain(src('pink'), filt('lowpass', 450), g); lfo(0.05, 0.2, g.gain);
      for (const [f, pr, cr, name] of [[4600, 28, 0.9, 'CRICKET 1'], [5300, 32, 1.3, 'CRICKET 2']]) {
        layer(name); const o = ctx.createOscillator(); o.frequency.value = f; ctl('PITCH', o.frequency, 1500, 12000, true);
        const gate2 = gain(0);
        lfo(pr, 0.02, gate2.gain, 'square'); lfo(cr, 0.02, gate2.gain, 'square');
        o.connect(gate2).connect(cur.pan).connect(det); o.start(); nodes.push(o);
      }
      break;
    }
    case 'town': {   // a far-off low hum of traffic, rising and falling now and then
      layer('HUM'); const g = gain(0.6); chain(src('brown'), filt('lowpass', 250), g); lfo(0.03, 0.2, g.gain);
      layer('TRAFFIC'); detail(src('pink'), filt('bandpass', 700, 0.8), gain(0.06));
      break;
    }
    case 'planes': {   // big-city air: moving air and a far traffic hum, and now and then a plane passing over
      layer('HUM'); const g = gain(0.5); chain(src('brown'), filt('lowpass', 220), g); lfo(0.025, 0.15, g.gain);
      layer('AIR'); const air = gain(0.3), lp = filt('lowpass', 1100); chain(src('pink'), lp, air); lfo(0.06, 0.15, air.gain); lfo(0.09, 300, lp.frequency);
      layer('TRAFFIC'); chain(src('pink'), filt('bandpass', 650, 0.7), gain(0.05));
      // the first plane soon, then one every 1-3 minutes
      const timers = [];
      const next = (wait) => timers.push(setTimeout(() => { flyover(ctx, det); next(60000 + Math.random() * 120000); }, wait));
      next(6000 + Math.random() * 14000);
      return { kind, out, nodes, timers, ...shape };
    }
  }
  return { kind, out, nodes, ...shape };
}
/** RES 0..1 for a filter: low / high-pass Q is in dB (-3 flat, up to +24 a sharp peak), band / notch Q is a width. */
function qOf(type, r) { return type === 'lowpass' || type === 'highpass' ? -3 + 27 * r : 0.3 * Math.pow(80, r); }
function resOf(type, q) { return type === 'lowpass' || type === 'highpass' ? Math.max(0, Math.min(1, (q + 3) / 27)) : Math.max(0, Math.min(1, Math.log(q / 0.3) / Math.log(80))); }
/** DRIVE: a soft saturation curve (0 = clean). */
function driveCurve(d) {
  const n = 1024, c = new Float32Array(n), k = 1 + d * 24;
  for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; c[i] = d < 0.01 ? x : Math.tanh(k * x) / Math.tanh(k); }
  return c;
}

/** A plane passing overhead (25-45 s): jet roar swelling from far off and fading away, getting brighter as it
 *  comes close; a turbine whine that drops in pitch as it passes (Doppler); a low rumble; moving across the sky. */
export function flyover(ctx, dest) {
  const t0 = ctx.currentTime + 0.1, dur = 25 + Math.random() * 20, mid = t0 + dur * (0.45 + 0.1 * Math.random()), end = t0 + dur;
  const dir = Math.random() < 0.5 ? -1 : 1, peak = 0.35 + 0.35 * Math.random();
  const pan = ctx.createStereoPanner(); pan.pan.setValueAtTime(-0.9 * dir, t0); pan.pan.linearRampToValueAtTime(0.9 * dir, end);
  const env = ctx.createGain(); env.gain.setValueAtTime(peak * 0.004, t0);
  env.gain.exponentialRampToValueAtTime(peak, mid); env.gain.exponentialRampToValueAtTime(peak * 0.002, end - 0.5); env.gain.linearRampToValueAtTime(0, end);
  env.connect(pan).connect(dest);
  const stops = [];
  const noise = (kind) => { const s = ctx.createBufferSource(); s.buffer = noiseBuffer(ctx, kind); s.loop = true; s.start(t0, Math.random() * 5); s.stop(end + 0.2); stops.push(s); return s; };
  // the roar: dull far away, brighter overhead
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.5;
  lp.frequency.setValueAtTime(250, t0); lp.frequency.exponentialRampToValueAtTime(1800, mid); lp.frequency.exponentialRampToValueAtTime(220, end);
  const roar = ctx.createGain(); roar.gain.value = 6; noise('brown').connect(lp); noise('pink').connect(lp); lp.connect(roar).connect(env);
  // the rumble underneath
  const lo = ctx.createBiquadFilter(); lo.type = 'lowpass'; lo.frequency.value = 110;
  const rum = ctx.createGain(); rum.gain.value = 5; noise('brown').connect(lo).connect(rum).connect(env);
  // the turbine whine, falling in pitch as the plane goes past
  const f0 = 1800 + Math.random() * 1400, osc = ctx.createOscillator(); osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(f0 * 1.07, t0); osc.frequency.setValueAtTime(f0 * 1.06, mid - dur * 0.12);
  osc.frequency.linearRampToValueAtTime(f0 * 0.94, mid + dur * 0.12); osc.frequency.setValueAtTime(f0 * 0.94, end);
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 14; bp.frequency.value = f0;
  const whine = ctx.createGain(); whine.gain.setValueAtTime(0.0005, t0); whine.gain.exponentialRampToValueAtTime(0.13, mid); whine.gain.exponentialRampToValueAtTime(0.0005, end);
  osc.connect(bp).connect(whine).connect(pan); osc.start(t0); osc.stop(end + 0.2); stops.push(osc);
  setTimeout(() => { try { pan.disconnect(); } catch {} }, (dur + 1) * 1000);
}

/** The echo of a kind of place, made from shaped noise: forest (dense, dark), open (almost dry), canyon (distinct
 *  echoes off rock, then a long tail), wetland (bright, airy), city (short slap-backs off walls). */
/** Each room's echo for the scene's reverb (worklet.js carol-verb): tail length, how fast highs die, and its distinct
 *  early reflections (a canyon's far walls, a city's slap-back off buildings). */
const ROOMS = {
  forest: { gain: 0.495, rt60: 1.8, damp: 0.6, size: 1, early: [[0.012, 0.3], [0.023, 0.25], [0.037, 0.2], [0.051, 0.18], [0.068, 0.14]] },
  open: { gain: 0.263, rt60: 0.5, damp: 0.4, size: 0.7, early: [[0.006, 0.45]] },
  canyon: { gain: 0.507, rt60: 3.6, damp: 0.5, size: 1.6, early: [[0.32, 0.55], [0.58, 0.38], [0.93, 0.26], [1.4, 0.16]] },
  wetland: { gain: 0.331, rt60: 1.3, damp: 0.25, size: 1.2, early: [[0.004, 0.5], [0.019, 0.2]] },
  city: { gain: 0.335, rt60: 1.4, damp: 0.45, size: 0.9, early: [[0.06, 0.5], [0.11, 0.35], [0.19, 0.25], [0.27, 0.15]] },
};

// noise loops are made once and shared
const bufs = {};
function noiseBuffer(ctx, kind) {
  const key = kind + ctx.sampleRate;
  if (bufs[key]) return bufs[key];
  const sr = ctx.sampleRate, buf = ctx.createBuffer(2, sr * 6, sr);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c); let b0 = 0, b1 = 0, b2 = 0, br = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'white') d[i] = w * 0.5;
      else if (kind === 'brown') { br = (br + 0.02 * w) / 1.02; d[i] = br * 3.5; }
      else { b0 = 0.997 * b0 + 0.029 * w; b1 = 0.985 * b1 + 0.032 * w; b2 = 0.95 * b2 + 0.048 * w; d[i] = (b0 + b1 + b2 + w * 0.02) * 0.6; }
    }
  }
  return (bufs[key] = buf);
}
/** Drops: short decaying pings at random times and pitches, scattered left and right. */
function dropsBuffer(ctx, perSec, fLo, fHi, size = 1, cache = true) {
  const key = `drops${perSec}-${fLo}-${fHi}-${size}-${ctx.sampleRate}`;
  if (cache && bufs[key]) return bufs[key];
  const sr = ctx.sampleRate, len = sr * 6, buf = ctx.createBuffer(2, len, sr);
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  for (let k = 0; k < perSec * 6; k++) {
    const at = Math.floor(Math.random() * len), f = fLo * Math.pow(fHi / fLo, Math.random()), a = 0.05 + 0.25 * Math.random() ** 2;
    const pan = Math.random(), dec = sr * (0.006 + 0.02 * Math.random()) * size, n = Math.floor(dec * 5);
    for (let i = 0; i < n; i++) {
      const j = (at + i) % len, s = Math.sin(2 * Math.PI * f * (1 + 0.3 * i / n) * i / sr) * Math.exp(-i / dec) * a;
      L[j] += s * (1 - pan); R[j] += s * pan;
    }
  }
  if (cache) bufs[key] = buf;
  return buf;
}
// RANDOM LFO shape: 16 held random steps, one second long (played at the LFO's rate)
const RND_STEPS = Array.from({ length: 16 }, () => Math.random() * 2 - 1);
function rndBuffer(ctx) {
  const key = 'rnd' + ctx.sampleRate; if (bufs[key]) return bufs[key];
  const b = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = RND_STEPS[Math.floor(i * 16 / d.length)];
  return (bufs[key] = b);
}
