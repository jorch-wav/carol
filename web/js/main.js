// Carol — app glue.
import { CarolAudio, PLAYER_KEYS } from './audio.js';
import { Knob, toNorm } from './knob.js';
import { compute, PART_INFO, mixHex } from './birdmodel.js';
import { View2D } from './view2d.js';
import { blendCalls, shapeCalls, shapeNeutral, MX_NEUTRAL } from './morph.js';
import { View3D } from './view3d.js';
import { Sono } from './sono.js';
const UNDER = ['sono', 'wave', 'motion', 'plate', 'info'];   // what can show under the bird
import { Wave } from './wave.js';
import { zoomable } from './zoom.js';
import { PlayBar } from './playbar.js';
import { Presets } from './presets.js';
import { Learn } from './learn.js';
import { Midi } from './midi.js';
import { Importer, store } from './importer.js';
import { scalePCs, snap, degree, homeNote, noteName } from './scales.js';
import { Tempo, ARP_RATES } from './tempo.js';
import { SettingsUI, loadSettings, saveSettings } from './settings.js';
import { Tour } from './tour.js';
import { FX_PARAMS, saveFile } from './fx.js';
import { Scene } from './scene.js';
import { Params, pidOf } from './params.js';
import { Edit } from './edit.js';
import { VOICES, SOUNDS } from './browse.js';
import { Motion, sineTable, LFO_N } from './motion.js';
import { XYPad } from './xy.js';
import { icon, applyIcons } from './icons.js';

const SECTIONS = ['LUNGS', 'SYRINX', 'WINDPIPE', 'THROAT', 'TONGUE', 'BEAK', 'PLAY', 'SHAPE', 'LFO', 'FX'];
// Inside a section, knobs that work together sit together (a little gap between groups): the air and the breath,
// the roughness pair, the labia, the two sides of the syrinx, delay time / feedback / mix, reverb size / mix...
const GROUPS = {
  LUNGS: [['pressure', 'breath', 'pulse'], ['turb', 'harsh']],
  SYRINX: [['tension', 'mass', 'closure'], ['two', 'two_int', 'split', 'coupling']],
  WINDPIPE: [['trachea', 'echo']],
  THROAT: [['oec', 'oec_track', 'oec_depth'], ['sac', 'sac_q']],
  TONGUE: [['tongue_h', 'tongue_p'], ['mouth_q', 'mouth']],
  BEAK: [['beak', 'beak_track']],
  PLAY: [['speed', 'sweep'], ['mode', 'volume']],
  SHAPE: [['attack', 'release'], ['glide', 'vmode']],
  LFO: [['lfo_rate', 'lfo_shape'], ['vibrato', 'tremolo']],
  FX: [['fx_cut', 'fx_res'], ['fx_dtime', 'fx_fb', 'fx_dmix'], ['fx_rsize', 'fx_rmix']],
};
/** A section's knobs in groups (anything not listed goes in a last group of its own). */
function grouped(sec, list) {
  const keys = list.map((p) => p.key), used = new Set();
  const gs = (GROUPS[sec] || []).map((g) => g.filter((k) => keys.includes(k) && !used.has(k) && used.add(k))).filter((g) => g.length);
  const rest = keys.filter((k) => !used.has(k)); if (rest.length) gs.push(rest);
  return gs.map((g) => g.map((k) => list.find((p) => p.key === k)));
}
// RANDOMISE: how far (of each knob's range) a body knob may move from the bird; the two that decide whether the
// syrinx sounds at all stay close, so a random bird still sings
const RAND_SPREAD = { pressure: 0.12, tension: 0.12, mass: 0.25 };
// player controls: not part of the bird, so no amber "real bird" dot
const STEPPED = { mode: ['ONE', 'GATE', 'LOOP', 'SUSTAIN'], vmode: ['POLY', 'MONO', 'LEGATO'], lfo_shape: ['SINE', 'TRI', 'SAW UP', 'SAW DN', 'SQUARE', 'RANDOM', 'DRAWN'] };
// Order for hardware knob pages and the Korg K1-K8.
const HW_ORDER = ['pressure', 'tension', 'mass', 'trachea', 'oec', 'tongue_h', 'beak', 'turb', 'breath', 'echo', 'oec_track', 'tongue_p', 'beak_track', 'two', 'two_int', 'split', 'coupling', 'oec_depth', 'mouth_q', 'pulse', 'speed', 'sweep', 'mode', 'volume', 'sac', 'sac_q', 'closure', 'mouth', 'attack', 'release', 'glide', 'vmode', 'lfo_rate', 'vibrato', 'tremolo', 'lfo_shape', 'fx_cut', 'fx_res', 'fx_dtime', 'fx_fb', 'fx_dmix', 'fx_rsize', 'fx_rmix'];
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const $ = (id) => document.getElementById(id);

class App {
  async init() {
    this.defs = await (await fetch('bodies.json')).json();
    // the built-in effects are knobs too (handled in the page, not the engine)
    for (const p of FX_PARAMS) this.defs.params.push({ ...p, bodies: this.defs.bodies.slice() });
    this.audio = new CarolAudio(this.defs);
    // the DRAWN LFO shape: kept between visits, sent to the engine now and whenever it changes
    const lt = ls.get('carol-lfo-table', null);
    this.lfoTable = Array.isArray(lt) && lt.length === LFO_N ? lt : sineTable();
    this.audio.setLfoTable(this.lfoTable);
    this.values = {}; this.knobs = {}; this.held = new Map(); this.latched = new Map(); this.nextId = 1;
    this.settings = loadSettings();
    // the player sections start folded (tap a title to open), so the bird's own knobs stay big
    if (!ls.get('carol-folded-v2', false)) { ls.set('carol-folded', [...new Set([...ls.get('carol-folded', []), 'SHAPE', 'LFO', 'FX'])]); ls.set('carol-folded-v2', true); }
    this.hold = false; this.sustainOn = false; this.learning = false; this.learnTarget = null;
    this.scale = ls.get('carol-scale', { type: 'bird', root: 0 });
    this.octave = 0; this.callIdx = 0; this.page = 0; this.bendV = 0;
    this.randomCalls = ls.get('carol-keys-random', false); this.lastRandom = -1;
    this.view = ls.get('carol-view', '2d');
    if (this.view === 'scope') this.view = 'sono';
    this.v2 = new View2D($('view2d'));
    this.v3 = new View3D($('view3d'));
    this.sono = new Sono($('sono'));
    // iPad / Mac: a tall bird column gets a live sonogram under the bird (see updateDual)
    // iPad / Mac: a tall bird column gets a second display under the bird (see updateDual); you pick which, or none
    {
      const u = document.createElement('div'); u.id = 'viewUnder';
      u.innerHTML = '<canvas data-u="sono"></canvas><canvas data-u="wave"></canvas><canvas data-u="motion"></canvas><figure data-u="plate"><img alt=""></figure><div data-u="info" class="vu-info"></div>'
        + `<div class="vu-pick">${UNDER.map((k) => `<button data-u="${k}">${k.toUpperCase()}</button>`).join('')}<button data-u="off" title="Hide this panel" aria-label="Hide this panel">${icon('close')}</button></div>`;
      $('view').append(u);
      const cv = (k) => u.querySelector(`[data-u="${k}"]`);
      this.under = { sono: new Sono(cv('sono')), wave: new Wave(cv('wave')), motion: new Motion(cv('motion'), this) };
      this.under.wave.panel = this.under.motion.panel = true;
      this.under.sono.fmax = 8000;
      this.underPick = ls.get('carol-under', 'sono');
      u.querySelectorAll('.vu-pick button').forEach((x) => x.onclick = () => this.setUnder(x.dataset.u));
    }
    this.wave = new Wave($('wave'));
    this.motion = new Motion($('motion'), this);
    this.playbar = new PlayBar(this);
    this.presets = new Presets(this);
    this.learn = new Learn(this);
    this.importer = new Importer(this);
    this.midi = new Midi(this);
    this.tempo = new Tempo(this);
    this.birdCache = {};
    this.arp = Object.assign({ on: false, mode: 'up', rate: '1/16' }, ls.get('carol-arp', {}), { on: false });
    this.morphWith = ls.get('carol-morph-with', null); this.morphAmt = 0;
    this.morphX = Object.assign({}, MX_NEUTRAL, ls.get('carol-morph-x', {})); this._wph = 0; this.moTab = ls.get('carol-morph-tab', 'x');
    // WANDER: MORPH drifts back and forth by itself (ten updates a second; the song re-blends a few times a second)
    setInterval(() => this.wanderTick(), 100);
    this.scene = new Scene(this);
    this.params = new Params(this);   // every control with a fixed ID: MIDI learn, project files, a plug-in later
    this.edit = new Edit(this);       // UNDO / REDO and A/B
    this.xy = new XYPad(this);
    document.getElementById('xyBtn').onclick = () => this.xy.show(!document.body.classList.contains('xy-on'));
    try { if (localStorage.getItem('carol-xy') === '1') this.xy.show(true); } catch {}
    this.settingsUI = new SettingsUI(this);
    this.tour = new Tour(this);
    applyIcons();
    this.buildMainKnob();
    this.bindTop();
    await this.refreshIndex();
    const last = ls.get('carol-bird', null);
    const shared = this.readShareLink();
    const first = this.index.find((b) => b.id === 'magpie') ? 'magpie' : this.index[0].id;
    await this.loadBird(shared ? shared.bird : this.index.find((b) => b.id === last) ? last : first);
    // a scene shared by link (?scene=...): open the SCENE tab with it
    // the mode: BIRD (one bird), MORPH (between two) or SCENE (a habitat full of birds); a shared scene opens SCENE
    document.addEventListener('click', (e) => { const b = e.target.closest('.mode-sw [data-mode]'); if (b) this.setMode(b.dataset.mode); });
    this.setMode(this.scene.readLink() ? 'scene' : ls.get('carol-mode', 'bird'), true);
    if (shared) this.applyTweaks(shared.t, true);
    this.setView(this.view);
    this.playbar.syncScale();
    addEventListener('resize', () => this.resize());
    new ResizeObserver(() => this.resize()).observe($('view'));
    this.resize();
    this.wake();
    this.midi.start();
    setInterval(() => this.arpPump(), 25);
    this.loop();
  }

  // ---------------------------------------------------------------- audio start
  /** The bird you play: on the Pi each voice is a full physical model (~10% of a core), and a fast ARP with release
   *  tails can fill all six while other things run, so it gets 4 voices, and 3 while the audio thread is busy
   *  (the audio thread reports its load each second). Elsewhere: Settings > Voices. */
  voiceGuard() {
    if (this._vg || !document.documentElement.classList.contains('pi')) return;
    this._vg = true; this.audio.profile(true);
    let cap = 4; this.audio.setMaxVoices(cap);
    setInterval(() => {
      const l = this.audio.load || 0, want = l > 0.45 ? 3 : l < 0.3 ? 4 : cap;
      if (want !== cap) { cap = want; this.audio.setMaxVoices(cap); }
    }, 1000);
  }
  wake() {
    const go = async () => {
      try { await this.audio.start(); } catch (e) { console.error(e); }
      if (this.audio.fx) this.audio.fx.tempo(this.tempo.bpm);
      this.voiceGuard();
      if (this.audio.running) done();
      else if (this.audio.ctx) this.audio.ctx.addEventListener('statechange', () => { if (this.audio.running) done(); });
    };
    const done = () => { $('start').hidden = true; removeEventListener('pointerdown', go, true); removeEventListener('keydown', go, true); };
    addEventListener('pointerdown', go, true); addEventListener('keydown', go, true);
    // iPhone: sound even with the ring/silent switch on silent (needs a real tap, so try on release too)
    const unmute = () => { this.audio.unmuteIOS(); if (this.audio._silent) { removeEventListener('touchend', unmute, true); removeEventListener('click', unmute, true); } };
    addEventListener('touchend', unmute, true); addEventListener('click', unmute, true);
    $('startBtn').onclick = go;
    // iPad/iPhone: after switching apps (or a call) the sound is paused ("interrupted"); any tap brings it back
    addEventListener('pointerdown', () => { const c = this.audio.ctx; if (c && c.state !== 'running' && this.audio.node) c.resume().catch(() => {}); }, true);
    go().then(() => { if (!this.audio.running) $('start').hidden = false; });
  }

  // ---------------------------------------------------------------- birds
  async refreshIndex() {
    const idx = await (await fetch('presets/index.json')).json();
    const mine = await store.all();
    this.userBirds = Object.fromEntries(mine.map((b) => [b.id, b]));
    this.index = idx.birds.concat(mine.map((b) => ({ id: b.id, name: b.name, sci: b.sci, body: b.body, tags: b.tags, collection: 'My Birds', match: b.match && b.match.total })));
    this.collections = (idx.collections || []).map((c) => typeof c === 'string' ? { name: c } : c);
    this.areaNames = idx.area_names || {};
    if (mine.length) this.collections.push({ name: 'My Birds', region: 'Your recordings', count: mine.length });
    // My Presets: a bird plus your knob changes, saved on this device
    this.myPresets = ls.get('carol-mypresets', []);
    for (const m of this.myPresets) {
      const base = this.index.find((b) => b.id === m.base);
      if (base) this.index.push({ id: m.id, name: m.name, sci: base.name, body: base.body, image: base.image, thumb: base.thumb, image_caption: base.image_caption, collection: 'My Presets', mine: true, voice: base.voice, sound: base.sound, order: base.order, family: base.family, areas: base.areas, introduced: base.introduced });
    }
    if (this.myPresets.length) this.collections.push({ name: 'My Presets', region: 'saved sounds', count: this.myPresets.length });
  }
  async loadBird(id) {
    const prevLook = this.bird && this.bird.look, prevVals = { ...this.values };
    const mine = (this.myPresets || []).find((m) => m.id === id);
    if (mine) { await this.loadBird(mine.base); this.applyTweaks(mine.t, true); ls.set('carol-bird', id); this.toast(mine.name); return; }
    const b = this.userBirds[id] || await (await fetch(`presets/${id}.json`)).json();
    this.bird = b;
    ls.set('carol-bird', id);
    this.audio.loadBird(b);
    this.callIdx = Math.min(ls.get('carol-call-' + id, 0), b.calls.length - 1);
    // header
    $('birdName').textContent = b.name; $('birdSci').textContent = b.sci || '';
    $('birdChip').classList.toggle('long', b.name.length > 16);   // wraps onto two lines, a size smaller
    this.showPlate();
    $('matchBadge').innerHTML = b.match ? `<b>${Math.round(b.match.total)}%</b>MATCH TO BIRD` : '';
    this.buildPanel();
    this.renderUnderInfo();
    if (this.xy && this.xy.map && !this.xy.map.firstChild) this.xy.renderMap();   // the play-bar XY pad's pickers
    if (this.edit && !this.edit.busy) this.edit.dropBird();
    // morph: the bird reshapes from the old one, and the knobs both birds share glide to their new settings
    if (prevLook && prevLook !== b.look) {
      this.morph = { from: prevLook, to: b.look, t0: performance.now() };
      const glide = {};
      for (const [k, kn] of Object.entries(this.knobs)) if (prevVals[k] !== undefined && !kn.steps) glide[k] = [toNorm(kn.p, prevVals[k]), kn.u];
      this.knobGlide = { keys: glide, t0: performance.now() };
      for (const [k, [u0]] of Object.entries(glide)) this.knobs[k].setU(u0, false);
    }
    // new bird: reframe both views right away, zoom back to 1
    this.v2.box = null; this.v2.zoom = 1; this.v2.pan = [0, 0]; this.v3.snap = true; this.v3.dist = 1;
    // restore this bird's tweaks
    const tweaks = ls.get('carol-tweaks-' + id, {});
    for (const [k, v] of Object.entries(tweaks)) if (this.knobs[k]) { this.knobs[k].setValue(v); this.setValue(k, v, false); }
    this.showEdited();
    this.playbar.syncScale(); this.playbar.renderPads(); this.playbar.renderCall();
    if (this.learn.openNow) this.learn.show(this.learn.tab);
    this._callsMorphed = false; this._callsWant = null;
    this.morphAmt = 0; this.sendMorph();
    if (this.tour && !this.tour.el.hidden) this.tour.close();
    this.toast(b.name);
  }
  /** Any bird's preset (the scene and MORPH use it), fetched once. */
  async birdData(id) {
    if (!id || (this.bird && id === this.bird.id)) return this.bird;
    if (!this.birdCache[id]) this.birdCache[id] = this.userBirds[id] || await (await fetch(`presets/${id}.json`)).json();
    return this.birdCache[id];
  }
  // ---------------------------------------------------------------- plates (each bird has a small gallery)
  /** A bird's plates (preset or index entry). */
  plates(b) {
    return (b.plates && b.plates.length ? b.plates : b.image ? [{ image: b.image, caption: b.image_caption || b.name, artist: '' }] : []).slice();
  }
  /** Which plate to show: the one you picked for this bird, else your preferred artist, else the first. */
  plateIndex(b) {
    const list = this.plates(b); if (!list.length) return -1;
    const pick = ls.get('carol-plate-' + b.id, null);
    if (pick !== null && pick < list.length) return pick;
    const pref = this.settings.prefArtist;
    const i = pref ? list.findIndex((p) => (p.artist || '').includes(pref)) : -1;
    return i >= 0 ? i : 0;
  }
  plateOf(b) { const list = this.plates(b), i = this.plateIndex(b); return i >= 0 ? list[i] : null; }
  setPlate(b, i) {
    const n = this.plates(b).length; if (!n) return;
    ls.set('carol-plate-' + b.id, ((i % n) + n) % n);
    if (this.bird && b.id === this.bird.id) this.showPlate();
    if (!this.presets.el.hidden) this.presets.showPlate();
  }
  /** Swipe on the plate: the bird's next / previous plate, with a moment's label saying whose it is. */
  swipePlate(d) {
    const b = this.bird, list = this.plates(b); if (list.length < 2) return;
    this.setPlate(b, this.plateIndex(b) + d);
    const p = this.plateOf(b), i = this.plateIndex(b), badge = $('plBadge');
    badge.textContent = `${(p.artist || '').split(/[;(]/)[0].trim()}${p.year ? ' · ' + p.year : ''} · ${i + 1}/${list.length}`;
    badge.hidden = false; badge.classList.remove('fade'); void badge.offsetWidth; badge.classList.add('fade');
    clearTimeout(this._badgeT); this._badgeT = setTimeout(() => { badge.hidden = true; }, 1800);
  }
  /** Show the chosen plate in the top bar thumbnail and the PLATE view. */
  showPlate() {
    const b = this.bird, p = this.plateOf(b), list = this.plates(b), i = this.plateIndex(b);
    const th = $('birdThumb'); if (p) { th.src = p.image; th.style.display = ''; } else th.style.display = 'none';
    const pi = $('plateImg'); if (p) pi.src = p.image; else pi.removeAttribute('src');
    const ui = document.querySelector('#viewUnder img'); if (ui) { if (p) ui.src = p.image; else ui.removeAttribute('src'); }
    $('plateCap').textContent = p ? p.caption : 'No illustration for this bird.';   // full credits: Learn > Sources
  }
  morphLook(now) {
    const m = this.morph;
    if (!m) { const a = this.morphNow(); return a > 0 && this.morphB && this.morphB.id === this.morphWith ? lerpLook(this.bird.look, this.morphB.look, a) : this.bird.look; }
    const t = Math.min(1, (now - m.t0) / 1100), e = t * t * (3 - 2 * t);
    if (t >= 1) { this.morph = null; return this.bird.look; }
    return lerpLook(m.from, m.to, e);
  }
  morphKnobs(now) {
    const g = this.knobGlide; if (!g) return;
    const t = Math.min(1, (now - g.t0) / 900), e = t * t * (3 - 2 * t);
    for (const [k, [u0, u1]] of Object.entries(g.keys)) if (this.knobs[k]) this.knobs[k].setU(u0 + (u1 - u0) * e, false);
    if (t >= 1) this.knobGlide = null;
  }
  stepsOf(key) { return STEPPED[key] ? STEPPED[key].length : 0; }
  birdValue(p) { return PLAYER_KEYS.includes(p.key) ? p.default : (this.bird.params[p.key] ?? p.default); }
  buildPanel() {
    const box = $('knobs'); box.innerHTML = ''; this.knobs = {}; this.values = {};
    const body = this.bird.body;
    const ps = this.defs.params.filter((p) => p.bodies.includes(body));
    this.hwKnobs = HW_ORDER.filter((k) => ps.some((p) => p.key === k));
    for (const sec of SECTIONS) {
      const list = ps.filter((p) => p.section === sec);
      if (!list.length) continue;
      const s = document.createElement('div'); s.className = 'section';
      s.innerHTML = `<h3>${sec}</h3><div class="grid"></div>`;
      // tap a section title to fold it away
      const folded = new Set(ls.get('carol-folded', []));
      s.classList.toggle('collapsed', folded.has(sec));
      s.querySelector('h3').onclick = () => {
        const f = new Set(ls.get('carol-folded', []));
        f.has(sec) ? f.delete(sec) : f.add(sec);
        ls.set('carol-folded', [...f]);
        s.classList.toggle('collapsed', f.has(sec));
        this.fitKnobs();
      };
      const g = s.querySelector('.grid');
      for (const grp of grouped(sec, list)) {
        const gEl = document.createElement('div'); gEl.className = 'kgrp'; gEl.style.gridTemplateRows = `repeat(${Math.min(3, grp.length)}, auto)`; g.appendChild(gEl);
      for (const p of grp) {
        const k = new Knob(p, {
          pid: pidOf(p.key),
          steps: p.steps || (STEPPED[p.key] ? STEPPED[p.key].length : 0), stepLabels: p.stepLabels || STEPPED[p.key] || [],
          onChange: (v) => this.setValue(p.key, v, true),
          onTouch: () => this.hint(p),
        });
        const bv = this.birdValue(p);
        k.setBird(PLAYER_KEYS.includes(p.key) || p.key.startsWith('fx_') ? null : bv);
        if (p.key.startsWith('fx_')) this.audio.setFx(p.key, bv);
        k.setValue(bv);
        this.values[p.key] = bv;
        this.knobs[p.key] = k;
        gEl.appendChild(k.el);
      }
      }
      box.appendChild(s);
    }
    this.buildMorph(box);
    this.showSustain();
    this.markPage();
    this.fitKnobs();
  }
  /** MORPH mode's panel: this bird's drawing (FROM) and the other's (INTO) either side of the morphing bird,
   *  and below them RANDOMISE, the MORPH knob and a line of help. */
  buildMorph(box) {
    const s = document.createElement('div'); s.className = 'section morph';
    const w = this.morphWith && this.index.find((b) => b.id === this.morphWith);
    const card = (name, cls, label, title) => `<button class="mo-card ${cls}" title="${title}"><canvas class="mo-still"></canvas>${name ? '' : `<span class="mo-plus">${icon('plus')}</span>`}<small>${label}</small><b>${name || 'PICK A BIRD'}</b></button>`;
    s.innerHTML = `<h3>MORPH</h3>${card(this.bird.name, 'mo-a', 'FROM', 'This bird: tap to choose another')}${card(w && w.name, 'mo-b', 'INTO', 'The bird to morph into: tap to choose (or turn the main knob)')}
      <div class="mo-foot"><button class="mo-rnd" title="Random body: every body knob jumps somewhere new (RESET TO BIRD undoes it)">${icon('shuffle')}<span>RANDOMISE</span></button><div class="mo-knob"></div>
      <div class="mo-x" data-tab="${this.moTab}"><div class="mo-tabs"><button data-mt="x">EXPERIMENT</button><button data-mt="fx">FX</button></div>
        <div class="mo-pane mo-pane-x"><div class="mo-xknobs"></div><button class="mo-sw mo-rev${this.morphX.reverse ? ' on' : ''}" title="Sing every call backwards"><i class="led"></i><span>REVERSE</span></button></div>
        <div class="mo-pane mo-pane-fx"><div class="mo-fxg"><span>FILTER</span><div data-g="0"></div></div><div class="mo-fxg"><span>DELAY</span><div data-g="1"></div></div><div class="mo-fxg"><span>REVERB</span><div data-g="2"></div></div></div></div></div>`;
    s.querySelector('.mo-a').onclick = () => this.presets.open();
    s.querySelector('.mo-b').onclick = () => this.presets.pick((id) => this.morphInto(id), 'Pick a bird to morph into');
    const k = new Knob({ key: 'morph', label: 'MORPH', min: 0, max: 1, help: 'Blend this bird into the other: its body, look and song. 0 = this bird, 10 = the other one' }, { pid: 'morph.amount', onChange: (v) => { this.morphAmt = v; this.sendMorph(); this.showEdited(); } });
    k.setBird(0); k.setValue(this.morphAmt);
    this.knobs.morph = k;
    s.querySelector('.mo-knob').appendChild(k.el);
    s.querySelector('.mo-rnd').onclick = () => this.randomise();
    // EXPERIMENT: shapers for the song, and WANDER to let MORPH drift by itself
    const x = this.morphX, xk = s.querySelector('.mo-xknobs');
    const ctU = (c) => (c <= 1 ? c : 1 + (c - 1) / 2), ctV = (v) => (v <= 1 ? v : 1 + (v - 1) * 2);   // CONTOUR: 1x at 12 o'clock, 3x at the top
    for (const [key, label, help, min, max, centre, get, set, labels, scale] of [
      ['oct', 'OCTAVE', 'Move the bird down (as far as 4 octaves) or up (2) by octaves; notes already sounding follow', -4, 2, 0, () => x.oct, (v) => this.setMorphX('oct', Math.round(v)), ['-4', '-3', '-2', '-1', '0', '+1', '+2']],
      ['contour', 'CONTOUR', 'The melody: flat as a monotone (left), as sung (12 o\'clock), or every swoop exaggerated (right)', 0, 2, 1, () => ctU(x.contour), (v) => this.setMorphX('contour', ctV(v)), null, ['FLAT', '', '', '', '1x', '', '', '', 'WILD']],
      ['scramble', 'SCRAMBLE', 'Chop every call into pieces and shuffle them: more pieces further right', 0, 1, 0, () => x.scramble, (v) => this.setMorphX('scramble', v)],
      ['wander', 'WANDER', 'MORPH drifts back and forth by itself, this far either side of the knob', 0, 1, 0, () => x.wander, (v) => this.setMorphX('wander', v)],
      ['wspeed', 'SPEED', 'How fast WANDER drifts: a minute there and back (left) to a fast wobble (right)', 0, 1, 0.35, () => x.wspeed, (v) => this.setMorphX('wspeed', v), null, ['SLOW', '', '', '', '', '', '', '', 'FAST']],
    ]) {
      const pid = pidOf('mx_' + key);
      const k = new Knob({ key: 'mx_' + key, label, min, max, help }, labels ? { pid, steps: labels.length, stepLabels: labels, onChange: set } : { pid, onChange: set, scale });
      k.setBird(centre); k.setValue(get()); xk.appendChild(k.el); this.knobs['mx_' + key] = k;
    }
    const rev = s.querySelector('.mo-rev'); rev.onclick = () => { this.setMorphX('reverse', !x.reverse); rev.classList.toggle('on', x.reverse); };
    // FX: the same effects as the bird panel (one set for everything), kept in step with it
    const box2 = s.querySelector('.mo-x');
    s.querySelectorAll('[data-mt]').forEach((b) => { b.classList.toggle('on', b.dataset.mt === this.moTab); b.onclick = () => {
      this.moTab = b.dataset.mt; ls.set('carol-morph-tab', this.moTab); box2.dataset.tab = this.moTab;
      s.querySelectorAll('[data-mt]').forEach((c) => c.classList.toggle('on', c === b)); this.page = 0; this.markPage();
    }; });
    const FXG = { fx_cut: 0, fx_res: 0, fx_dtime: 1, fx_fb: 1, fx_dmix: 1, fx_rsize: 2, fx_rmix: 2 }, SHORT = { fx_cut: 'CUTOFF', fx_dtime: 'TIME', fx_dmix: 'MIX', fx_rsize: 'SIZE', fx_rmix: 'MIX' };
    this.moFx = {};
    for (const p0 of this.defs.params.filter((q) => q.key.startsWith('fx_'))) {
      const p = { ...p0, label: SHORT[p0.key] || p0.label };
      const k = new Knob(p, { pid: pidOf(p.key), steps: p.steps || 0, stepLabels: p.stepLabels || [], onChange: (v) => { this.setValue(p.key, v, true); const bk = this.knobs[p.key]; if (bk) bk.setValue(v); this.showEdited(); } });
      k.setBird(p0.default); k.setValue(this.values[p.key] ?? p0.default);
      s.querySelector(`.mo-fxg [data-g="${FXG[p.key]}"]`).appendChild(k.el); this.moFx[p.key] = k;
    }
    box.appendChild(s);
    if (this.mode === 'morph') requestAnimationFrame(() => this.drawStills());
  }
  /** The small still drawings of the two birds (2D, not singing). */
  async drawStills() {
    const sec = document.querySelector('.section.morph'); if (!sec || this.mode !== 'morph') return;
    const B = this.morphWith ? await this.birdData(this.morphWith).catch(() => null) : null;
    const tele = new Float32Array(20), t = performance.now() / 1000;
    for (const [cls, b] of [['.mo-a', this.bird], ['.mo-b', B]]) {
      const cv = sec.querySelector(cls + ' .mo-still'); if (!cv || !b || !cv.isConnected) continue;
      const v = new View2D(cv); v.labels = false; v.resize(); if (cv.width < 4) continue;
      const vals = {}; for (const p of this.defs.params) vals[p.key] = b.params[p.key] ?? p.default;
      v.draw(compute(b.body, b.look, vals, tele, t));
    }
  }
  /** Rebuild the knob panel but keep every knob where it is. */
  buildPanelKeep() {
    const keep = { ...this.values };
    this.buildPanel();
    for (const [k, v] of Object.entries(keep)) if (this.knobs[k]) { this.knobs[k].setValue(v); this.values[k] = v; }
    this.showEdited();
  }
  /** The body knobs MORPH blends and RANDOMISE moves: the bird's own settings, not the player controls or effects. */
  bodyKeys() { return this.defs.params.filter((p) => p.index !== undefined && !PLAYER_KEYS.includes(p.key) && !p.key.startsWith('fx_') && !p.key.startsWith('lfo') && p.bodies.includes(this.bird.body)).map((p) => p.key); }
  /** Send the blend to the engine: body knobs (and the fitted reference they're measured against) part way to the other bird. */
  async sendMorph() {
    if (!this.bird) return;
    const m = this.morphNow(), A = this.bird.params;
    let B = null;
    if ((m > 0 || this.morphX.wander > 0) && this.morphWith) { B = this.morphB && this.morphB.id === this.morphWith ? this.morphB : (this.morphB = await this.birdData(this.morphWith).catch(() => null)); }
    const mix = (a, b) => (B && b !== undefined ? a + (b - a) * m : a);
    const own = {}, now = {};
    for (const k of this.bodyKeys()) { own[k] = mix(A[k] ?? this.defs.params.find((p) => p.key === k).default, B && B.params[k]); now[k] = mix(this.values[k] ?? own[k], B && B.params[k]); }
    // the engine measures knob moves from the bird's own settings: give it the blended bird as that reference
    this.audio.setParams(own); this.audio.setFit(own.tension ?? 0.3, own.pressure ?? 1);
    if (now.mass !== undefined) now.mass -= this.bendV * (this.settings.bendRange || 2);
    this.audio.setParams(now);
    this.morphing = !!B;
    this.morphVals = B ? now : null;
    this.morphCalls(B ? m : 0, B);
  }
  /** MORPH as it is right now: the knob, plus WANDER drifting it back and forth (folded back inside 0..1). */
  morphNow() {
    let m = this.morphAmt || 0; const x = this.morphX;
    if (x.wander > 0 && this.morphWith) { m += x.wander * Math.sin(this._wph); if (m < 0) m = -m; if (m > 1) m = 2 - m; }
    return Math.max(0, Math.min(1, m));
  }
  wanderTick() {
    const x = this.morphX, on = x.wander > 0 && this.morphWith && this.bird;
    if (on) { this._wph += 2 * Math.PI * this.wanderRate() * 0.1; this.sendMorph(); this._wandering = true; }
    else if (this._wandering) { this._wandering = false; this.sendMorph(); }
  }
  /** SPEED: 0.02 Hz (almost a minute there and back) up to 1 Hz (a wobble). */
  wanderRate() { return 0.02 * Math.pow(50, this.morphX.wspeed ?? 0.35); }
  morphXChanges() { const x = this.morphX, n = MX_NEUTRAL; return Object.keys(n).filter((k) => k !== 'wspeed' && String(x[k]) !== String(n[k])).length; }
  setMorphX(k, v) { this.morphX[k] = v; ls.set('carol-morph-x', this.morphX); this.sendMorph(); this.showEdited(); }
  /** The song morphs too: this bird's calls reshaped towards the other bird's (a few times a second while turning). */
  morphCalls(m, B) {
    if (!(m > 0) && !this._callsMorphed && shapeNeutral(this.morphX)) return;
    this._callsWant = [m, B, this.bird];
    if (this._callsT) return;
    this._callsT = setTimeout(() => {
      this._callsT = null;
      const [mm, BB, bird] = this._callsWant; if (bird !== this.bird) return;
      this.audio.setCalls(shapeCalls(blendCalls(bird.calls, mm > 0 && BB ? BB.calls : [], mm), this.morphX), 0);
      this._callsMorphed = mm > 0 || !shapeNeutral(this.morphX);
    }, this._wandering ? 400 : 90);
  }
  /** RANDOMISE: every body knob jumps to a new place near the bird (RESET TO BIRD brings it back). */
  randomise() {
    const before = Object.fromEntries(this.bodyKeys().map((k) => [pidOf(k), this.values[k]]).filter(([, v]) => Number.isFinite(v)));
    for (const k of this.bodyKeys()) {
      const kn = this.knobs[k]; if (!kn) continue;
      const p = kn.p, sp = RAND_SPREAD[k] ?? 0.35, u0 = toNorm(p, this.birdValue(p));
      kn.setU(u0 + (Math.random() * 2 - 1) * sp, true); kn.flash();
    }
    this.edit.group('RANDOMISE', before);
    this.toast('Random ' + this.bird.name.toLowerCase() + ': RESET TO BIRD brings it back');
  }
  /** Size the knobs to the space they have: one row of sections on wide screens
   *  (2 or 3 knob rows, whichever gives bigger knobs), stacked sections on a phone. */
  /** Wide, short screens (the Pi, a phone on its side): big knobs in a strip that scrolls sideways. */
  wideShort() { return innerWidth > innerHeight && innerHeight < 800 && innerWidth >= 560; }
  stripMode() { return this.wideShort() && ls.get('carol-knob-layout', 'strip') === 'strip'; }
  setKnobLayout(m) { ls.set('carol-knob-layout', m); this.fitKnobs(); }
  fitStrip(box, secs, counts) {
    const work = document.querySelector('.work');
    if (innerWidth > 900) work.style.gridTemplateColumns = '';   // the view keeps its usual width
    const H = box.clientHeight - 44, big = innerHeight >= 600;
    const kmax = big ? 104 : 96, want = big ? 82 : 56;
    let rows = 1, k = Math.floor(H - 36 - 64);
    for (const r of [3, 2]) { const kk = Math.floor((H - 36) / r - 64); if (kk >= want) { rows = r; k = kk; break; } }
    k = Math.max(40, Math.min(kmax, k));
    box.style.setProperty('--knob', k + 'px');
    secs.forEach((s) => s.querySelectorAll('.kgrp').forEach((g) => { g.style.gridTemplateRows = `repeat(${Math.min(rows, g.children.length)}, auto)`; }));
  }
  /** The chip bar over the knobs: jump to a section; switch between big knobs and see-all. */
  renderKbar() {
    const bar = $('kbar'), box = $('knobs'), on = this.wideShort() && this.viewSize !== 'big' && this.viewSize !== 'full' && this.viewSize !== 'hidden';
    document.body.classList.toggle('kbar-on', on);
    document.body.classList.toggle('kstrip', on && this.stripMode());
    if (!on) return;
    const strip = this.stripMode();
    const secs = [...box.children].filter((s) => !s.classList.contains('morph'));
    bar.innerHTML = (strip ? secs.map((s, i) => `<button data-i="${i}">${s.querySelector('h3').textContent}</button>`).join('') : '') +
      `<button class="kb-mode" data-mode="${strip ? 'fit' : 'strip'}">${strip ? 'SEE ALL' : 'BIG KNOBS'}</button>`;
    bar.querySelectorAll('[data-i]').forEach((b) => b.onclick = () => { const s = secs[Number(b.dataset.i)]; if (s.classList.contains('collapsed')) s.querySelector('h3').click(); box.scrollTo({ left: s.offsetLeft - box.offsetLeft - 4, behavior: 'smooth' }); });
    bar.querySelector('[data-mode]').onclick = (e) => this.setKnobLayout(e.target.dataset.mode);
    // sit over the knobs column
    bar.style.left = box.offsetLeft + 'px'; bar.style.top = box.offsetTop + 'px'; bar.style.width = box.clientWidth + 'px';
    this.markKbar();
    if (!this._kbScroll) { this._kbScroll = true; box.addEventListener('scroll', () => this.markKbar(), { passive: true }); }
  }
  markKbar() {
    const box = $('knobs'), bar = $('kbar'); if (!document.body.classList.contains('kstrip')) return;
    const x = box.scrollLeft + box.offsetLeft + 12;
    const secs = [...box.children].filter((s) => !s.classList.contains('morph')); let cur = 0;
    secs.forEach((s, i) => { if (s.offsetLeft <= x) cur = i; });
    bar.querySelectorAll('[data-i]').forEach((b) => b.classList.toggle('on', Number(b.dataset.i) === cur));
  }
  fitKnobs() {
    const box = $('knobs'); this.renderKbar();
    if (!box || !box.children.length || this.viewSize === 'big' || this.viewSize === 'full') return;
    const work = document.querySelector('.work');
    const secs = [...box.children].filter((s) => !s.classList.contains('morph'));
    const groups = secs.map((s) => s.classList.contains('collapsed') ? [] : [...s.querySelectorAll('.kgrp')].map((g) => g.children.length));
    const counts = groups.map((g) => g.reduce((a, b) => a + b, 0));
    const setRows = (rows) => secs.forEach((s) => s.querySelectorAll('.kgrp').forEach((g) => { g.style.gridTemplateRows = `repeat(${Math.min(rows, g.children.length)}, auto)`; }));
    const clamp = (v) => Math.max(40, Math.min(120, Math.floor(v)));
    const panel = !document.documentElement.classList.contains('pi') && !document.body.classList.contains('kstrip') && (innerWidth > 900 || (innerWidth > 700 && innerHeight > 900));   // + iPads held upright
    if (!panel && document.body.classList.contains('kjust')) {
      document.body.classList.remove('kjust'); work.style.gridTemplateRows = '';
      secs.forEach((s) => { s.style.flex = ''; s.classList.remove('line-end', 'line-last'); s.querySelectorAll('.kgrp').forEach((g) => { g.style.flexGrow = ''; }); });
    }
    if (document.body.classList.contains('kstrip')) { this.fitStrip(box, secs, counts); return; }
    if (innerWidth <= 600) {   // phones: stacked sections, 4 (or 5) knobs across
      work.style.gridTemplateColumns = '';
      const per = document.body.classList.contains('pb-open') ? 5 : 4;
      box.style.setProperty('--knob', Math.max(40, Math.min(72, Math.floor((box.clientWidth - 8) / per - 30))) + 'px');
      secs.forEach((s) => s.querySelectorAll('.kgrp').forEach((g) => { g.style.gridTemplateRows = ''; }));
      return;
    }
    if (panel) { this.fitPanel(box, work, secs, groups); return; }
    // Pack sections into lines (they may wrap) and find the biggest knob that fits.
    // For each knob size and rows-per-section, lay the sections out left to right.
    const fits = (W, H, k, rows) => {
      let lineW = 0, lineH = 0, total = 0;
      for (let i = 0; i < counts.length; i++) {
        const n = counts[i], r = n ? Math.min(rows, Math.max(...groups[i])) : 0;
        const c = groups[i].reduce((a, g) => a + Math.ceil(g / Math.min(rows, g)), 0);   // each group packs its own columns
        const w = Math.max(c * (k + 24) + Math.max(0, c - 1) * 4 + Math.max(0, groups[i].length - 1) * 10, 86) + 13;   // knob columns + gaps + group gaps + padding/border
        const h = (n ? r * (k + 62) : 0) + 34;
        if (lineW + w > W && lineW > 0) { total += lineH; lineW = 0; lineH = 0; }
        lineW += w; lineH = Math.max(lineH, h);
      }
      return total + lineH <= H;
    };
    const tablet = innerWidth <= 900, hidden = this.viewSize === 'hidden';
    const total = work.clientWidth, H = box.clientHeight - 12;
    let best = { k: 0, rows: 3, vw: 0 };
    // the bird panel keeps one width per screen size (chosen once), so it doesn't jump between birds
    const sizeKey = `${total}x${H}`;
    if (this._vwKey !== sizeKey) { this._vwKey = sizeKey; this._vwF = null; }
    const widths = tablet || hidden ? [0] : this._vwF ? [this._vwF] : [0.44, 0.4, 0.36, 0.32, 0.3, 0.28, 0.26];
    for (const f of widths) {
      const vw = tablet ? 0 : hidden ? 46 : Math.max(300, total * f), W = (tablet ? box.clientWidth : total - vw) - 14;
      for (const rows of [1, 2, 3, 4, 5]) {
        let lo = 40, hi = 120;                      // largest k that fits (binary search)
        if (!fits(W, H, lo, rows)) continue;
        while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (fits(W, H, mid, rows)) lo = mid; else hi = mid; }
        if (lo > best.k + 2) best = { k: lo, rows, vw };   // a narrower view must earn its keep
      }
    }
    if (!best.k) best = { k: 40, rows: 3, vw: tablet ? 0 : Math.max(300, total * (this._vwF || 0.3)) };
    if (!tablet && !hidden && !this._vwF) this._vwF = best.vw / total;
    if (!tablet && !hidden) { const cols = `${Math.round(best.vw)}px 1fr`; if (work.style.gridTemplateColumns !== cols) work.style.gridTemplateColumns = cols; }
    if (tablet) work.style.gridTemplateColumns = '';
    box.style.setProperty('--knob', clamp(best.k) + 'px');
    setRows(best.rows);
  }
  /** iPad / Mac: a fixed front panel. Sections are split into balanced lines (no ragged rows),
   *  every line fills the width, the lines share the height, knobs sit on an even grid. */
  fitPanel(box, work, secs, groups) {
    document.body.classList.add('kjust');
    const hidden = this.viewSize === 'hidden', total = work.clientWidth, H0 = box.clientHeight - 8;
    const SLOT = 24, LINE_H = 62, HEAD = 34, PAD = 21, GGAP = 10;   // knob slot = k + SLOT wide, k + LINE_H tall
    // one section's knob columns and fixed overhead for a given number of knob rows
    const cols = (gs, r) => gs.map((g) => Math.ceil(g / Math.min(r, g)));
    const shape = (gs, r) => gs.length ? { c: cols(gs, r).reduce((a, b) => a + b, 0), ov: PAD + (gs.length - 1) * GGAP, r: Math.min(r, Math.max(...gs)) } : { c: 0, ov: 96, r: 0 };
    // split items into L ordered lines, minimising the biggest line (items: {c, ov}); k = knob size to test
    const split = (items, L, k) => {
      const w = items.map((s) => s.c * (k + SLOT) + s.ov), n = w.length;
      // dp[i][l] = best max-width for first i items in l lines
      const dp = Array.from({ length: n + 1 }, () => Array(L + 1).fill(Infinity)), cut = Array.from({ length: n + 1 }, () => Array(L + 1).fill(0));
      dp[0][0] = 0;
      for (let i = 1; i <= n; i++) for (let l = 1; l <= L; l++) {
        let sum = 0;
        for (let j = i; j >= 1; j--) { sum += w[j - 1]; const v = Math.max(dp[j - 1][l - 1], sum); if (v < dp[i][l]) { dp[i][l] = v; cut[i][l] = j - 1; } }
      }
      let bestL = 1; for (let l = 1; l <= L; l++) if (dp[n][l] < dp[n][bestL]) bestL = l;
      const lines = []; let i = n, l = bestL;
      while (l > 0) { const j = cut[i][l]; lines.unshift([j, i]); i = j; l--; }
      return { max: dp[n][bestL], lines };
    };
    const sizeKey = `${total}x${work.clientHeight}x${hidden}`;
    if (this._vwKey !== sizeKey) { this._vwKey = sizeKey; this._vwF = null; }
    // portrait (an iPad held upright): the bird on top, the knobs underneath, full width
    const port = !hidden && innerHeight > innerWidth * 1.1, WH = work.clientHeight;
    const widths = hidden ? [0] : this._vwF ? [this._vwF] : port ? [0.4, 0.36, 0.32, 0.28, 0.24] : [0.4, 0.36, 0.32, 0.3, 0.28, 0.26, 0.24];
    let best = null;
    for (const f of widths) {
      const vw = hidden ? 46 : port ? Math.round(WH * f) : Math.max(280, total * f), W = port ? total - 14 : total - vw - 14;
      const H = port ? WH - vw - 8 : H0;
      for (const r of [1, 2, 3]) {
        const items = groups.map((gs) => shape(gs, r));
        for (let L = 1; L <= Math.min(6, items.length); L++) {
          // the tallest section in each line sets that line's height; find the largest k that fits both ways
          let lo = 40, hi = 130, got = null;
          const ok = (k) => {
            const sp = split(items, L, k); if (sp.max > W) return null;
            const h = sp.lines.reduce((a, [j, i]) => a + Math.max(...items.slice(j, i).map((s) => s.r)) * (k + LINE_H) + HEAD, 0);
            return h <= H ? sp : null;
          };
          if (!ok(lo)) continue;
          while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (ok(mid)) lo = mid; else hi = mid; }
          got = ok(lo);
          if (!best || lo > best.k + 2) best = { k: lo, r, vw, items, lines: got.lines };
        }
      }
    }
    if (!best) { const items = groups.map((gs) => shape(gs, 2)); best = { k: 40, r: 2, vw: hidden ? 46 : port ? Math.round(WH * 0.28) : Math.max(280, total * 0.28), items, lines: split(items, 4, 40).lines }; }
    if (!hidden && !this._vwF) this._vwF = best.vw / (port ? WH : total);
    if (port) {
      if (work.style.gridTemplateColumns !== 'minmax(0, 1fr)') work.style.gridTemplateColumns = 'minmax(0, 1fr)';
      const r = `${Math.round(best.vw)}px minmax(0, 1fr)`;   // important: beats the <=900 px stacked rows
      if (work.style.gridTemplateRows !== r || !work.style.getPropertyPriority('grid-template-rows')) work.style.setProperty('grid-template-rows', r, 'important');
    } else {
      if (work.style.gridTemplateRows) work.style.gridTemplateRows = '';
      if (!hidden) { const c = `${Math.round(best.vw)}px 1fr`; if (work.style.gridTemplateColumns !== c) work.style.gridTemplateColumns = c; }
    }
    box.style.setProperty('--knob', Math.min(120, best.k) + 'px');
    // each section's share of its line: knob columns at the line's knob size, plus its own overhead
    const k = best.k;
    best.lines.forEach(([j, i], li) => {
      const ws = best.items.slice(j, i).map((s) => s.c * (k + SLOT) + s.ov), sum = ws.reduce((a, b) => a + b, 0);
      for (let x = j; x < i; x++) {
        const s = secs[x];
        s.style.flex = `0 0 ${(ws[x - j] / sum * 100 - 0.02).toFixed(3)}%`;
        s.classList.toggle('line-end', x === i - 1);
        s.classList.toggle('line-last', li === best.lines.length - 1);
        s.querySelectorAll('.kgrp').forEach((g) => {
          const rr = Math.min(best.r, g.children.length);
          g.style.gridTemplateRows = `repeat(${rr}, auto)`;
          g.style.flexGrow = String(Math.ceil(g.children.length / rr));
          g.classList.toggle('odd2', rr === 2 && g.children.length % 2 === 1);   // the odd knob sits centred in its column
        });
      }
    });
  }
  setLfoTable(t) { this.lfoTable = t; ls.set('carol-lfo-table', t.map((x) => +x.toFixed(3))); this.audio.setLfoTable(t); }
  setValue(key, v, user) {
    this.values[key] = v;
    if (key === 'mode') this.showSustain();
    if (this.moFx && this.moFx[key] && Math.abs(this.moFx[key].value - v) > 1e-9) this.moFx[key].setValue(v);   // MORPH's FX knobs follow
    if (key.startsWith('fx_')) this.audio.setFx(key, v);
    if (this.morphing && this.morphB && this.morphNow() > 0 && this.morphB.params[key] !== undefined && this.bodyKeys().includes(key)) v = v + (this.morphB.params[key] - v) * this.morphNow();
    if (key === 'mass') v = v - this.bendV * (this.settings.bendRange || 2);
    this.audio.setParam(key, v);
    if (user) {
      const t = {};
      for (const [k, val] of Object.entries(this.values)) {
        const p = this.defs.params.find((q) => q.key === k);
        if (Math.abs(toNorm(p, val) - toNorm(p, this.birdValue(p))) > 0.004) t[k] = val;
      }
      ls.set('carol-tweaks-' + this.bird.id, t);
      this.showEdited();
    }
  }
  /** The reset button sits on the bird's name and only shows once a knob differs from the fitted bird. */
  showEdited() {
    const n = (this.bird ? Object.keys(this.currentTweaks()).length : 0) + (this.morphAmt > 0 ? 1 : 0) + this.morphXChanges() + (this.scene && this.scene.changes ? this.scene.changes() : 0), el = $('resetBtn');
    if (!el) return;
    const was = !el.hidden;
    el.hidden = n === 0; document.getElementById('birdChip').classList.toggle('edited', n > 0);
    $('resetN').textContent = n === 1 ? '1 change' : `${n} changes`;
    $('resetDot').textContent = n > 9 ? '9+' : String(n);
    if (n && !was) { el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); }
  }
  resetToBird() {
    if (!this.edit.busy) { const before = this.getState(); this.edit.whole('RESET TO BIRD', before, () => this.resetToBird()); }
    for (const p of this.defs.params) if (this.knobs[p.key]) { this.knobs[p.key].setValue(this.birdValue(p)); this.setValue(p.key, this.birdValue(p), false); }
    ls.set('carol-tweaks-' + this.bird.id, {});
    if (this.morphAmt || this.morphXChanges()) { this.morphAmt = 0; this.knobs.morph && this.knobs.morph.setValue(0); this.morphX = { ...MX_NEUTRAL }; ls.set('carol-morph-x', {}); this.buildPanelKeep(); this.sendMorph(); }
    // the scene too: its birds, knobs and EXPERIMENTAL tools back to normal
    const sc = this.scene && this.scene.changes() > 0;
    if (sc) this.scene.resetAll();
    this.showEdited();
    this.toast('Back to the real ' + this.bird.name.toLowerCase() + (sc ? ', and the scene back to normal' : ''));
  }
  hint(p) {
    const part = Object.entries(PART_INFO).find(([, v]) => v.knobs.includes(p.key));
    this.v2.sel = this.v3.sel = part ? part[0] : null;
    clearTimeout(this._hl); this._hl = setTimeout(() => { this.v2.sel = this.v3.sel = null; }, 2500);
  }

  // ---------------------------------------------------------------- playing
  currentCall() { return this.bird && this.bird.calls[this.callIdx]; }
  /** The call a key press plays: the chosen one, or (RANDOM) any of the bird's calls, never twice in a row. */
  keyCall() {
    const n = this.bird.calls.length;
    if (!this.randomCalls || n < 2) return this.callIdx;
    let i = Math.floor(Math.random() * (n - 1)); if (i >= this.lastRandom && this.lastRandom >= 0) i++;
    return (this.lastRandom = Math.min(n - 1, i));
  }
  setRandomCalls(on) { this.randomCalls = on; ls.set('carol-keys-random', on); this.playbar.renderCall(); this.toast(on ? 'Keys play a random call' : 'Keys play ' + (this.currentCall()?.name || '')); }
  selectCall(i) {
    this.callIdx = i; ls.set('carol-call-' + this.bird.id, i);
    this.playbar.renderCall();
    [...$('pads').children].forEach((p, k) => p.classList.toggle('sel', k === i));
  }
  callNote(i) { const c = this.bird.calls[i]; return 69 + 12 * Math.log2(c.ref_hz / 440); }
  homeNote() { return homeNote(this.scale, this.bird) ?? Math.round(this.callNote(this.callIdx)); }
  keyCentre() { return this.homeNote() + 12 * this.octave; }
  pcs() { return scalePCs(this.scale, this.bird); }
  /** Hardware keyboards: C4 lands on the bird's home note's octave. */
  hwNote(n) { const h = this.homeNote(); return n + 12 * Math.round((h - 60) / 12) + 12 * this.octave; }
  /** Concert pitch: shift every note by the A4 setting. */
  tune(n) { const a4 = this.settings.a4 || 440; return a4 === 440 ? n : n + 12 * Math.log2(a4 / 440); }
  holding() { return this.hold || this.sustainOn; }
  /** Keep within the voice limit: the oldest latched, then the oldest held notes give way. */
  makeRoom() {
    const max = this.settings.voices || 6;
    while (this.held.size + this.latched.size >= max) {
      const [k, h] = this.latched.size ? this.latched.entries().next().value : this.held.entries().next().value;
      (this.latched.has(k) ? this.latched : this.held).delete(k); this.noteEnd(h);
    }
  }
  noteEnd(h) {
    if (!h.flock && !h.arp) this.audio.noteOff(h.id);
    if (h.n !== null) this.playbar.light(h.n, false);
    if (h.out !== undefined && !h.arp) this.midi.noteOut(h.out, 0, false);
  }
  /** Keys steer the scene's birds (EXPERIMENTAL > KEYS) instead of playing the bird on screen. */
  flock() { return !!(this.scene && this.scene.playing && this.scene.st.lab && this.scene.st.keys); }   // only while EXPERIMENTAL is on the panel
  /** Notes held now (keys, MIDI, HOLD), lowest first. */
  heldNotes() { return [...this.held.values(), ...this.latched.values()].map((h) => h.n).filter((n) => n !== null && n !== undefined).sort((a, b) => a - b); }
  releaseLatched() { for (const h of this.latched.values()) this.noteEnd(h); this.latched.clear(); }
  press(src, note, vel, isTouch, rawNote) {
    if (!this.bird) return;
    this.release(src, true);
    if (this.holding() && this.held.size === 0) this.releaseLatched();
    this.makeRoom();
    const n = snap(note, this.pcs());
    const id = this.nextId++;
    const call = this.keyCall();
    const flock = this.flock();
    const h = { id, n, call, note: this.tune(n), vel, out: n, flock, arp: this.arp.on };
    this.held.set(src, h);
    // ARP plays held keys one at a time (arpPump); with the scene following the keys, they steer the flock instead
    if (!this.arp.on) {
      if (flock) this.scene.keyDown(n, vel); else this.audio.noteOn(id, call, h.note, vel);
      this.midi.noteOut(n, vel, true);
    }
    if (!isTouch) this.playbar.light(n, true);
    this.lastNote = n;
  }
  playCall(src, i) {
    this.release(src, true);
    if (this.holding() && this.held.size === 0) this.releaseLatched();
    this.makeRoom();
    const id = this.nextId++, n = this.callNote(i);
    const h = { id, n: null, call: i, note: this.tune(n), vel: 0.9, out: Math.round(n) };
    this.held.set(src, h);
    this.audio.noteOn(id, i, h.note, 0.9);
    this.midi.noteOut(h.out, 0.9, true);
  }
  release(src, replacing) {
    const h = this.held.get(src); if (!h) return;
    this.held.delete(src);
    if (!replacing && this.holding()) { h.next = undefined; this.latched.set(src + ':' + h.id, h); return; }
    this.noteEnd(h);
  }
  // ---------------------------------------------------------------- ARP: held keys one at a time, in time
  setArp(o) {
    Object.assign(this.arp, o); ls.set('carol-arp', { mode: this.arp.mode, rate: this.arp.rate });
    if (o.on !== undefined) {
      $('arpBtn').classList.toggle('on', this.arp.on); this.audio.unqueue('arp');
      this.arpNext = null; this.arpI = -1;
      // keys already down: switch them over (no hanging notes)
      for (const h of this.held.values()) { if (!h.flock && !h.arp) this.audio.noteOff(h.id); h.arp = this.arp.on; h.next = undefined; }
    }
    this.playbar.renderArp();
  }
  arpPeriod() { return 60 / (this.tempo.bpm || 100) * ((ARP_RATES.find((r) => r[0] === this.arp.rate) || ARP_RATES[3])[1]); }
  arpPump() {
    if (!this.arp.on || !this.audio.ctx) return;
    const notes = this.heldNotes(), now = this.audio.now;
    if (!notes.length) { this.arpNext = null; this.arpI = -1; this.arpDir = 1; return; }
    const per = this.arpPeriod();
    if (this.arpNext === null || this.arpNext < now) this.arpNext = now + 0.02;
    while (this.arpNext < now + 0.1) {
      const n = this.arpStep(notes), at = this.arpNext, vel = 0.85;
      if (this.flock()) this.scene.keyDown(n, vel, at);
      else {
        const id = this.nextId++;
        this.audio.noteOn(id, this.keyCall(), this.tune(n), vel, at, 0, 'arp');
        this.audio.noteOff(id, at + per * 0.85, 0, 'arp');
      }
      this.midi.noteOut(n, vel, true, at); this.midi.noteOut(n, 0, false, at + per * 0.85);
      const light = n; setTimeout(() => { this.playbar.light(light, true); setTimeout(() => this.playbar.light(light, false), per * 700); }, Math.max(0, (at - now) * 1000));
      this.arpNext += per;
    }
  }
  /** The next note: UP, DOWN, UP-DOWN (no repeated ends) or RANDOM. */
  arpStep(notes) {
    const k = notes.length, m = this.arp.mode;
    if (m === 'random') { let i = Math.floor(Math.random() * k); if (k > 1 && i === this.arpI) i = (i + 1) % k; this.arpI = i; return notes[i]; }
    if (m === 'down') { this.arpI = this.arpI <= 0 || this.arpI >= k ? k - 1 : this.arpI - 1; return notes[this.arpI]; }
    if (m === 'updown' && k > 1) {
      this.arpDir = this.arpDir || 1;
      let i = this.arpI + this.arpDir;
      if (i >= k) { this.arpDir = -1; i = k - 2; } else if (i < 0) { this.arpDir = 1; i = 1; }
      this.arpI = Math.max(0, Math.min(k - 1, i)); return notes[this.arpI];
    }
    this.arpI = (this.arpI + 1) % k; return notes[this.arpI];
  }
  // ---------------------------------------------------------------- record, program change, preset files
  async toggleRec() {
    const b = $('recBtn');
    if (!this.recording) {
      await this.audio.start().catch(() => {});
      if (!this.audio.startRec()) return;
      this.recording = performance.now(); b.classList.add('on');
      this._recT = setInterval(() => { const s = Math.floor((performance.now() - this.recording) / 1000); b.innerHTML = `${icon('stop')}<span> ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}</span>`; }, 250);
      return;
    }
    clearInterval(this._recT); this.recording = 0; b.classList.remove('on'); b.innerHTML = icon('rec') + '<span class="long"> REC</span>';
    const blob = await this.audio.stopRec();
    if (!blob) return this.toast('Nothing recorded');
    const d = new Date(), stamp = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}-${String(d.getHours()).padStart(2, '0')}${String(d.getMinutes()).padStart(2, '0')}${String(d.getSeconds()).padStart(2, '0')}`;
    await saveFile(blob, `carol-${this.bird.id}-${stamp}.wav`);
  }
  /** MIDI program change: 0 = the first bird in the menu, then the next ones (My Presets last). */
  programChange(n) { const b = this.index[n % this.index.length]; if (b) this.loadBird(b.id); }
  async exportPreset() {
    const name = (this.myPresets || []).find((m) => m.id === ls.get('carol-bird'))?.name || this.bird.name;
    const obj = { format: 'carol-preset', version: 1, name, bird: this.bird.id, t: this.currentTweaks() };
    if (this.bird.user) obj.user_bird = this.bird;
    await saveFile(new Blob([JSON.stringify(obj, null, 1)], { type: 'application/json' }), `${name.replace(/[^\w\- ]+/g, '').trim() || 'carol'}.carol.json`);
  }
  async importPreset(file) {
    let o; try { o = JSON.parse(await file.text()); } catch { return 'That file isn\'t a Carol preset.'; }
    if (o && o.format === 'carol-state') { const err = await this.setState(o); return err || 'Opened the project: everything is as it was saved.'; }
    if (!o || o.format !== 'carol-preset' || typeof o.bird !== 'string') return 'That file isn\'t a Carol preset.';
    if (o.user_bird && o.user_bird.id === o.bird && Array.isArray(o.user_bird.calls)) { await store.put({ ...o.user_bird, user: true }); }
    else if (!this.index.some((b) => b.id === o.bird)) return `This preset needs a bird Carol doesn't have (${o.bird}).`;
    const t = Object.fromEntries(Object.entries(o.t || {}).filter(([k, v]) => this.defs.params.some((p) => p.key === k) && Number.isFinite(v)));
    const list = ls.get('carol-mypresets', []);
    const id = 'my-' + Date.now().toString(36);
    list.push({ id, name: String(o.name || 'Imported').slice(0, 40), base: o.bird, t }); ls.set('carol-mypresets', list);
    await this.refreshIndex(); await this.loadBird(id);
    return `Imported "${o.name}" into My Presets.`;
  }
  setHold(on) { this.hold = on; $('holdBtn').classList.toggle('on', on); if (!on && !this.sustainOn) this.releaseLatched(); }
  /** SUSTAIN on the play bar: KEY MODE SUSTAIN (a held key keeps the call going) or ONE (each key plays the call once). */
  setSustainMode(on) {
    const v = on ? 3 : 0, k = this.knobs.mode;
    if (k) k.setValue(v); this.setValue('mode', v, true);
  }
  showSustain() { const b = $('susBtn'); if (b) b.classList.toggle('on', Math.round(this.values.mode ?? 3) === 3); }
  sustain(on) { this.sustainOn = on; if (!on && !this.hold) this.releaseLatched(); }
  /** MIDI "all notes off" (CC 123): release every MIDI note still down, the normal way (the call plays its ending;
   *  HOLD and the sustain pedal still apply). The Pi's keys bridge sends it whenever the last key comes up. */
  allNotesOff() { for (const src of [...this.held.keys()]) if (src.startsWith('midi')) this.release(src); }
  panic() { this.audio.allOff(); this.audio.unqueue('arp'); this.held.clear(); this.latched.clear(); }
  bend(b) { this.bendV = b; this.setValue('mass', this.values.mass ?? 0, false); }
  // ---------------------------------------------------------------- settings, MIDI learn
  settingsChanged(k) {
    if (['midiIn', 'midiOut'].includes(k) && this.midi.acc) this.midi.bind();
    if (k === 'sync') this.tempo.show();
    if (k === 'prefArtist') this.showPlate();
  }
  /** MIDI learn. on: touch any knob (bird, MORPH, SCENE, FX), then move a controller; as many as you like.
   *  target: learn just that control (the knob's menu, or Settings' list), then stop by itself. */
  setLearning(on, target) {
    this.learning = on; this.learnTarget = null; this._learnOnce = !!(on && target);
    document.body.classList.toggle('learning', on);
    $('learnBar').hidden = !on;
    document.querySelectorAll('.kn.learn-target').forEach((e) => e.classList.remove('learn-target'));
    if (this._learnPick) { document.removeEventListener('pointerdown', this._learnPick, true); this._learnPick = null; }
    if (on) {
      this._learnPick = (e) => { const el = e.target.closest && e.target.closest('.kn[data-pid]'); if (el) this.learnTo(el.dataset.pid); };
      document.addEventListener('pointerdown', this._learnPick, true);
      if (target) this.learnTo(target);
    }
    this.learnBarText();
  }
  learnTo(id) {
    this.learnTarget = id;
    document.querySelectorAll('.kn.learn-target').forEach((e) => e.classList.remove('learn-target'));
    for (const k of this.params.knobs(id)) k.el.classList.add('learn-target');
    this.learnBarText();
  }
  learnBarText() {
    const sp = $('learnBar') && $('learnBar').querySelector('span'); if (!sp) return;
    sp.textContent = this.learnTarget ? `MIDI LEARN: now move a controller for ${this.params.label(this.learnTarget)}` : 'MIDI LEARN: touch a knob, then move a controller';
  }
  /** Link a controller ("cc:<ch>:<n>") to a control's ID; one controller per control. */
  bindCC(cc, id) {
    id = pidOf(id);
    const l = { ...this.settings.learn };
    for (const [c, k] of Object.entries(l)) if (pidOf(k) === id) delete l[c];
    l[cc] = id; this.settings.learn = l; saveSettings(this.settings);
    const [, ch, n] = cc.split(':');
    this.toast(`CC ${n} (ch ${Number(ch) + 1}) → ${this.params.label(id)}`);
    for (const k of this.params.knobs(id)) k.flash();
    if (this._learnOnce) { this.setLearning(false); return; }
    this.learnTarget = null;
    document.querySelectorAll('.kn.learn-target').forEach((e) => e.classList.remove('learn-target'));
    this.learnBarText();
  }
  unbindCC(id) {
    id = pidOf(id); const l = { ...this.settings.learn };
    for (const [c, k] of Object.entries(l)) if (pidOf(k) === id) delete l[c];
    this.settings.learn = l; saveSettings(this.settings);
  }
  /** The controller linked to a control, as "CC 21 · ch 1" (or ''). */
  ccOf(id) {
    id = pidOf(id); const e = Object.entries(this.settings.learn || {}).find(([, k]) => pidOf(k) === id);
    if (!e) return ''; const [, ch, n] = e[0].split(':'); return `CC ${n} · ch ${Number(ch) + 1}`;
  }
  /** A learned controller moved (0..1). */
  ccToParam(id, u) {
    if (id === 'volume' || id === 'bird.volume') { this.ccToKnob('volume', u); return; }
    this.params.setU(pidOf(id), u);
  }
  /** Long-press a knob: its menu (MIDI learn, forget, back to its own setting). */
  knobMenu(kn) {
    const id = kn.el.dataset.pid; if (!id) return;
    this.closeKnobMenu();
    const m = document.createElement('div'); m.className = 'kn-menu';
    const midi = !!navigator.requestMIDIAccess, cc = this.ccOf(id);
    m.innerHTML = `<b>${this.params.label(id)}</b><small>${cc ? 'MIDI: ' + cc : midi ? 'No MIDI controller linked' : 'No MIDI in this browser'}</small>`
      + (midi ? `<button data-k="learn">${cc ? 'LEARN AGAIN' : 'MIDI LEARN'}</button>` : '')
      + (cc ? '<button data-k="forget">FORGET MIDI</button>' : '')
      + (kn.birdU !== null ? '<button data-k="reset">BACK TO ITS OWN SETTING</button>' : '')
      + (midi ? '' : '<p>MIDI works on the Pi, in Chrome or Edge, and on iPhone/iPad in the Web MIDI Browser app.</p>');
    document.body.appendChild(m);
    const r = kn.el.getBoundingClientRect(), mr = m.getBoundingClientRect();
    m.style.left = Math.max(8, Math.min(innerWidth - mr.width - 8, r.left + r.width / 2 - mr.width / 2)) + 'px';
    m.style.top = (r.bottom + mr.height + 8 < innerHeight ? r.bottom + 6 : Math.max(8, r.top - mr.height - 6)) + 'px';
    m.querySelectorAll('button').forEach((b) => b.onclick = () => {
      this.closeKnobMenu();
      if (b.dataset.k === 'learn') this.setLearning(true, id);
      else if (b.dataset.k === 'forget') { this.unbindCC(id); this.toast('MIDI link removed: ' + this.params.label(id)); }
      else if (b.dataset.k === 'reset') kn.resetToBird();
    });
    this._kmClose = (e) => { if (!m.contains(e.target)) this.closeKnobMenu(); };
    setTimeout(() => document.addEventListener('pointerdown', this._kmClose, true), 0);
    this._km = m;
  }
  closeKnobMenu() {
    if (this._km) { this._km.remove(); this._km = null; }
    if (this._kmClose) { document.removeEventListener('pointerdown', this._kmClose, true); this._kmClose = null; }
  }
  // ---------------------------------------------------------------- the whole state (project files; a plug-in's state later)
  getState() {
    return {
      format: 'carol-state', version: 1, saved: new Date().toISOString(),
      bird: this.bird.id, user_bird: this.bird.user ? this.bird : undefined,
      mode: this.mode, call: this.callIdx,
      params: this.params.snapshot(),
      morph: { with: this.morphWith || null, x: { ...this.morphX } },
      scene: JSON.parse(JSON.stringify(this.scene.st)),
      play: { scale: { ...this.scale }, octave: this.octave, bpm: this.tempo.bpm },
      midi: { learn: { ...this.settings.learn } },
    };
  }
  /** Put everything back from getState()'s object. Returns '' or what went wrong. */
  async setState(o) {
    if (!o || o.format !== 'carol-state' || typeof o.bird !== 'string') return 'That file isn\'t a Carol project.';
    if (o.user_bird && o.user_bird.id === o.bird && Array.isArray(o.user_bird.calls)) { await store.put({ ...o.user_bird, user: true }); await this.refreshIndex(); }
    else if (!this.index.some((b) => b.id === o.bird)) return `This project needs a bird Carol doesn't have (${o.bird}).`;
    this.scene.loadState(o.scene);
    ls.set('carol-tweaks-' + o.bird, {});
    await this.loadBird(o.bird);
    if (Number.isInteger(o.call)) this.selectCall(Math.min(o.call, this.bird.calls.length - 1));
    // MORPH: the other bird and the EXPERIMENT shapers, then the knobs below
    this.morphX = Object.assign({}, MX_NEUTRAL, (o.morph && o.morph.x) || {}); ls.set('carol-morph-x', this.morphX);
    if (o.morph && o.morph.with && this.index.some((b) => b.id === o.morph.with)) this.morphInto(o.morph.with); else this.buildPanelKeep();
    for (const [id, v] of Object.entries(o.params || {})) if (!id.startsWith('scene.') && !id.startsWith('morph.') || id === 'morph.amount') this.params.set(id, v);
    if (o.play) {
      if (o.play.scale) this.setScale(o.play.scale);
      if (Number.isFinite(o.play.octave)) this.setOctave(o.play.octave);
      if (Number.isFinite(o.play.bpm) && this.settings.sync === 'off') this.tempo.set(o.play.bpm);
    }
    // MIDI links in the file join yours (a controller you already use keeps its job)
    if (o.midi && o.midi.learn) { const l = { ...this.settings.learn }; for (const [c, id] of Object.entries(o.midi.learn)) if (!l[c] && this.params.get(id)) l[c] = pidOf(id); this.settings.learn = l; saveSettings(this.settings); }
    if (['bird', 'morph', 'scene'].includes(o.mode)) this.setMode(o.mode);
    this.sendMorph(); this.showEdited();
    return '';
  }
  async exportState() {
    const d = new Date(), name = `Carol ${this.bird.name} ${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    await saveFile(new Blob([JSON.stringify(this.getState(), null, 1)], { type: 'application/json' }), `${name.replace(/[^\w\- ]+/g, '').trim()}.carol.json`);
  }
  ccToKnob(key, u) {
    // the Pi's slider follows the mode: the scene's VOLUME while it is in front, otherwise the bird's
    if (key === 'volume' && this.mode === 'scene' && this.scene) { this.scene.setVol(u, true); return; }
    const k = this.knobs[key]; if (k) { k.setU(u, true); }
  }
  // ---------------------------------------------------------------- my presets, share links
  currentTweaks() { return ls.get('carol-tweaks-' + this.bird.id, {}); }
  applyTweaks(t, persist) {
    for (const [k, v] of Object.entries(t || {})) if (this.knobs[k] && Number.isFinite(v)) { this.knobs[k].setValue(v); this.setValue(k, v, false); }
    if (persist) ls.set('carol-tweaks-' + this.bird.id, { ...this.currentTweaks(), ...t });
    this.showEdited();
  }
  async saveMyPreset() {
    if (!this.bird || this.bird.user === undefined && !this.bird.id) return null;
    const n = (this.myPresets || []).filter((m) => m.base === this.bird.id).length + 1;
    const name = prompt('Name for this sound', `My ${this.bird.name.toLowerCase()} ${n}`);
    if (!name) return null;
    const list = ls.get('carol-mypresets', []);
    list.push({ id: 'my-' + Date.now().toString(36), name: name.slice(0, 40), base: this.bird.id, t: this.currentTweaks() });
    ls.set('carol-mypresets', list);
    await this.refreshIndex();
    this.toast('Saved: ' + name);
    return name;
  }
  deleteMyPreset(id) { ls.set('carol-mypresets', ls.get('carol-mypresets', []).filter((m) => m.id !== id)); return this.refreshIndex(); }
  shareLink() {
    const t = this.currentTweaks(), q = new URLSearchParams({ bird: this.bird.id });
    if (Object.keys(t).length) q.set('t', btoa(JSON.stringify(Object.fromEntries(Object.entries(t).map(([k, v]) => [k, Math.round(v * 1e4) / 1e4])))).replace(/=+$/, ''));
    return location.origin + location.pathname + '?' + q;
  }
  async copyShareLink() {
    if (this.bird.user) return 'Your imported birds live only on this device, so they can\'t be shared by link.';
    const url = this.shareLink();
    try { await navigator.clipboard.writeText(url); return 'Link copied: ' + url; } catch { prompt('Copy this link', url); return url; }
  }
  readShareLink() {
    const q = new URLSearchParams(location.search), bird = q.get('bird');
    if (!bird || !this.index.some((b) => b.id === bird)) return null;
    let t = {};
    try { t = q.get('t') ? JSON.parse(atob(q.get('t'))) : {}; } catch { t = {}; }
    const keep = new URLSearchParams(location.search); keep.delete('bird'); keep.delete('t');
    history.replaceState(null, '', location.pathname + (keep.toString() ? '?' + keep : ''));
    return { bird, t };
  }
  expression(v) { if (this.knobs.turb) { this.knobs.turb.setU(v, true); } }
  setScale(s) { Object.assign(this.scale, s); ls.set('carol-scale', this.scale); this.playbar.syncScale(); }
  setOctave(o) { this.octave = Math.max(-3, Math.min(3, o)); this.playbar.syncScale(); }

  // ---------------------------------------------------------------- hardware
  neoKey(i, down) {
    const src = 'neo' + i;
    if (!down) { this.release(src); return; }
    const pcs = this.pcs(), home = this.homeNote() + 12 * this.octave;
    this.press(src, degree(i, home, pcs), 0.85, false);
  }
  // ---------------------------------------------------------------- modes
  modeSwitchHTML() {
    const m = this.mode || 'bird', on = this.scene && this.scene.playing;
    return [['bird', 'BIRD', 'One bird: its body, voice and effects'], ['morph', 'MORPH', 'Blend this bird into another, or throw its body somewhere new'],
      ['scene', 'SCENE', on ? 'A habitat full of birds (playing now)' : 'A habitat full of birds singing by themselves']]
      .map(([k, l, t]) => `<button data-mode="${k}" class="${m === k ? 'on' : ''}" title="${t}" role="tab" aria-selected="${m === k}">${k === 'scene' ? `<i class="led${on ? ' on' : ''}"></i>` : ''}${l}</button>`).join('');
  }
  renderModes() { const h = this.modeSwitchHTML(); document.querySelectorAll('.mode-sw').forEach((el) => { el.innerHTML = h; }); }
  setMode(m, first) {
    if (!['bird', 'morph', 'scene'].includes(m)) m = 'bird';
    const was = this.mode; this.mode = m; ls.set('carol-mode', m);
    document.body.classList.toggle('scene-full', m === 'scene');
    document.body.classList.toggle('mode-morph', m === 'morph');
    if (m === 'scene') this.scene.render();
    // MORPH shows the bird changing in 2D between the two birds' drawings; the view you had comes back after
    if (m === 'morph' && this.view !== '2d') { this._viewBefore = this.view; this.setView('2d'); }
    else if (m !== 'morph' && was === 'morph' && this._viewBefore) { this.setView(this._viewBefore); this._viewBefore = null; }
    if (m === 'morph') requestAnimationFrame(() => this.drawStills());
    this.renderModes();
    if (was !== m || first) { this.page = 0; this.markPage(); }
    requestAnimationFrame(() => { this.scene.hwMark(); this.fitKnobs && this.fitKnobs(); this.resize(); });
  }
  pageKeys() {
    if (this.mode === 'morph') return this.morphKeys().slice(this.page * 4, this.page * 4 + 4); return this.hwKnobs.slice(this.page * 4, this.page * 4 + 4); }
  markPage() {
    // the dashed boxes mark what the Pi's four hardware knobs turn: Pi only
    const keys = this.pageKeys && document.documentElement.classList.contains('pi') ? this.pageKeys() : [];
    for (const [k, kn] of Object.entries(this.knobs)) kn.el.style.outline = keys.includes(k) ? '1px dashed rgba(242,169,59,.45)' : '';
    for (const [k, kn] of Object.entries(this.moFx || {})) kn.el.style.outline = keys.includes(k) ? '1px dashed rgba(242,169,59,.45)' : '';
    // big-knob strip: bring the hardware knobs' page into view
    if (document.body.classList.contains('kstrip') && keys[0] && this.knobs[keys[0]]) {
      const box = $('knobs'), el = this.knobs[keys[0]].el, x = el.offsetLeft - box.offsetLeft;
      if (x < box.scrollLeft || x + el.offsetWidth > box.scrollLeft + box.clientWidth) box.scrollTo({ left: x - 40, behavior: 'smooth' });
    }
  }
  /** The Pi's quad knobs: about 40 clicks end to end, faster when you turn fast. */
  /** The scene fills the screen: the Pi's controls work the scene, not the bird hidden behind it. */
  sceneHw() { return this.mode === 'scene' && !!this.scene && this.presets.el.hidden; }
  hwKnob(i, d) {
    if (this.sceneHw()) { this.scene.hwKnob(i, d); return; }
    const k = this.knobs[this.pageKeys()[i]]; if (!k) return;
    const now = performance.now(), dt = now - (this._hwT?.[i] || 0); (this._hwT ||= [])[i] = now;
    const accel = dt < 40 ? 3 : dt < 90 ? 2 : 1;
    if (k.steps) { k.nudge(Math.sign(d)); return; }
    k.setU(k.u + d * accel / 40, true); k.flash();
  }
  morphKeys() { return (this.moTab === 'fx' ? ['morph', 'fx_cut', 'fx_res', 'fx_dtime', 'fx_fb', 'fx_dmix', 'fx_rsize', 'fx_rmix'] : ['morph', 'mx_oct', 'mx_contour', 'mx_scramble', 'mx_wander', 'mx_wspeed']).filter((k) => this.knobs[k]); }
  /** The Pi's small knob presses (the same on every Pi-keys instrument): 1 / 2 = octave down / up, 3 = HOLD,
   *  4 = the next four knobs for the small knobs to turn. */
  hwKnobPress(i) {
    if (i < 2) {
      this.setOctave(this.octave + (i === 1 ? 1 : -1));
      this.toast(`PI KEYS · OCTAVE ${this.octave > 0 ? '+' : ''}${this.octave}`);
      return;
    }
    if (i === 2) { this.setHold(!this.hold); this.toast(this.hold ? 'HOLD ON: notes keep sounding' : 'HOLD OFF'); return; }
    if (this.sceneHw()) { this.scene.hwPage(1); return; }
    const pages = Math.max(1, Math.ceil((this.mode === 'morph' ? this.morphKeys() : this.hwKnobs).length / 4));
    this.page = (this.page + 1) % pages;
    this.markPage(); this.toast('KNOBS: ' + this.pageKeys().map((k) => this.knobs[k].p.label).join(' · '));
  }
  hwEncoder(d) { if (!this.presets.el.hidden) this.presets.step(d > 0 ? 1 : -1); else if (this.sceneHw()) this.scene.hwScroll(d); else if (this.mode === 'morph') this.stepMorph(d > 0 ? 1 : -1); else this.stepBird(d > 0 ? 1 : -1); }
  /** MORPH mode: the main encoder moves along the bird to morph into. */
  stepMorph(d) {
    const ids = this.index.map((b) => b.id);
    const cur = this._morphStep ?? Math.max(0, ids.indexOf(this.morphWith));
    const i = ((cur + d) % ids.length + ids.length) % ids.length; this._morphStep = i;
    const b = this.index[i]; this.toast('INTO ' + b.name);
    clearTimeout(this._morphT);
    this._morphT = setTimeout(() => { this._morphStep = null; this.morphInto(b.id); }, 220);
  }
  morphInto(id) { this.morphWith = id; ls.set('carol-morph-with', id); this.morphB = null; this.buildPanelKeep(); this.birdData(id).then((b) => { this.morphB = b; this.sendMorph(); }).catch(() => {}); }
  /** The BIRD knob / main encoder: straight to the next bird (no menu), which morphs into place. */
  stepBird(d) {
    const ids = this.index.map((b) => b.id);
    const cur = this._stepTarget ?? Math.max(0, ids.indexOf(ls.get('carol-bird', this.bird && this.bird.id)));
    const i = ((cur + d) % ids.length + ids.length) % ids.length;
    this._stepTarget = i;
    const b = this.index[i];
    this.toast(`${b.name} · ${b.collection || ''}`);
    clearTimeout(this._stepT);
    this._stepT = setTimeout(() => { this._stepTarget = null; this.loadBird(b.id); }, 180);   // turning fast: load where you stop
  }
  hwClick() {
    if (!this.presets.el.hidden) { this.presets.confirm(true); return; }
    if (this.sceneHw()) { this.scene.hwPlay(); return; }
    // preview the selected call
    this.playCall('enc', this.callIdx); setTimeout(() => this.release('enc'), 50);
  }
  korgKnob(i, u) { const k = this.knobs[this.hwKnobs[i]]; if (k) { k.setU(u, true); k.flash(); } }

  // ---------------------------------------------------------------- UI
  /** Previous / next bird arrows (the on-screen stand-in for the Pi's BIRD encoder). */
  buildMainKnob() {
    $('birdPrev').onclick = () => this.stepBird(-1);
    $('birdNext').onclick = () => this.stepBird(1);
  }
  bindTop() {
    $('birdChip').onclick = () => this.presets.open();
    $('resetBtn').onclick = () => this.resetToBird();
    $('learnBtn').onclick = () => this.learn.open();
    $('setBtn').onclick = () => this.settingsUI.open();
    $('holdBtn').onclick = () => this.setHold(!this.hold);
    $('susBtn').onclick = () => this.setSustainMode(Math.round(this.values.mode ?? 3) !== 3);
    $('arpBtn').onclick = () => this.setArp({ on: !this.arp.on });
    $('recBtn').onclick = () => this.toggleRec();
    $('learnDone').onclick = () => this.setLearning(false);
    this.edit.mount($('matchBadge'));
    document.addEventListener('knoblong', (e) => this.knobMenu(e.detail));   // long-press any knob: MIDI learn etc.
    $('saveMineBtn').onclick = () => this.saveMyPreset().then(() => this.presets.el.hidden || this.presets.render());
    zoomable($('plate'), $('plateImg'), { onSwipe: (d) => this.swipePlate(d) });
    $('viewHud').addEventListener('pointerdown', (e) => { e.stopPropagation(); const h = $('viewHud'); clearTimeout(this._hud); if (h.classList.contains('open')) { h.innerHTML = ''; h.classList.remove('open'); } else h.classList.add('open'); });
    document.querySelectorAll('#viewSize button').forEach((b) => b.onclick = () => this.setViewSize(this.viewSize === b.dataset.size ? '' : b.dataset.size));
    this.setViewSize(ls.get('carol-viewsize', ''));
    document.querySelectorAll('#viewSeg button').forEach((b) => b.onclick = () => { this.setView(b.dataset.view); $('viewSeg').classList.remove('open'); });
    // the Pi: one VIEW button opens the six views as a list (they don't fit side by side at finger size)
    $('viewBtn').onclick = (e) => { e.stopPropagation(); $('viewSeg').classList.toggle('open'); };
    document.addEventListener('pointerdown', (e) => { if (!e.target.closest('#viewSeg, #viewBtn')) $('viewSeg').classList.remove('open'); });
    // a single tap on the bird panel (not on a part, not a drag or pinch) hides / shows its floating buttons
    {
      const view = $('view'); let t0 = null, n = 0;
      view.addEventListener('pointerdown', (e) => { n++; t0 = n === 1 ? { x: e.clientX, y: e.clientY, t: performance.now(), tgt: e.target } : null; });
      const end = (e) => {
        n = Math.max(0, n - 1);
        if (!t0 || e.type === 'pointercancel') { t0 = null; return; }
        const tap = Math.hypot(e.clientX - t0.x, e.clientY - t0.y) < 10 && performance.now() - t0.t < 350;
        const tgt = t0.tgt; t0 = null;
        if (!tap || tgt.closest('button, #viewSeg, .view-size, select, a') || document.body.dataset.viewsize === 'hidden') return;
        if (tgt.id === 'view2d' && this.v2.sel) return; // tapped a body part: that shows its info instead
        clearTimeout(this._bareT);
        // the second tap of a double tap does something else (resets zoom; in 3D hides the readouts)
        const now = performance.now(), second = now - (this._tapEnd || 0) < 330; this._tapEnd = second ? 0 : now;
        if (!second) this._bareT = setTimeout(() => view.classList.toggle('bare'), 300);
      };
      view.addEventListener('pointerup', end); view.addEventListener('pointercancel', end);
      view.addEventListener('dblclick', () => clearTimeout(this._bareT));
      view.addEventListener('pointerdown', () => { if (performance.now() - (this._lastViewTap || 0) < 300) clearTimeout(this._bareT); this._lastViewTap = performance.now(); });
    }
    $('view2d').addEventListener('pointerdown', (e) => {
      const r = e.target.getBoundingClientRect();
      const part = this.v2.hit(e.clientX - r.left, e.clientY - r.top, this.model ? this.model.parts : []);
      this.v2.sel = part; this.showPart(part);
    });
    addEventListener('keydown', (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
      if (e.metaKey || e.ctrlKey) {   // shortcuts never play notes
        if (e.key.toLowerCase() === 'z') { e.preventDefault(); e.shiftKey ? this.edit.redo() : this.edit.undo(); }
        else if (e.key.toLowerCase() === 'y') { e.preventDefault(); this.edit.redo(); }
        return;
      }
      const map = 'awsedftgyhujkolp;'; const i = map.indexOf(e.key);
      if (i >= 0 && !e.repeat) this.press('kb' + e.key, this.keyCentre() - 7 + i, 0.85, false);
      if (e.key === 'Escape') { this.presets.close(); this.learn.close(); this.settingsUI.close(); this.tour.close(); this.setLearning(false); this.setViewSize(''); }
      if (e.key === ' ' && e.target === document.body) { e.preventDefault(); this.scene.playing ? this.scene.stop() : this.scene.start(); }
    });
    addEventListener('keyup', (e) => this.release('kb' + e.key));
  }
  showPart(part) {
    const hud = $('viewHud');
    if (!part) { hud.innerHTML = ''; return; }
    const info = PART_INFO[part];
    const names = info.knobs.filter((k) => this.knobs[k]).map((k) => this.knobs[k].p.label);
    hud.innerHTML = `<b>${info.label}</b> — ${info.text}<span class="hud-knobs"><br>${names.length ? 'Knobs: ' + names.join(', ') : ''}</span>`;
    hud.classList.remove('open');
    for (const k of info.knobs) this.knobs[k] && this.knobs[k].flash();
    clearTimeout(this._hud); this._hud = setTimeout(() => { hud.innerHTML = ''; this.v2.sel = null; }, 6000);
  }
  /** While a call plays, show on each knob the call moves where its value really is right now. */
  liveKnobs(t) {
    const on = t && t[0] > 0.5;
    const live = { pressure: t && t[1], tension: t && t[2], beak: t && t[8], oec: t && t[9], tongue_h: t && t[16], closure: t && t[17] };
    for (const [k, v] of Object.entries(live)) {
      const kn = this.knobs[k]; if (!kn) continue;
      kn.setLive(on && v ? toNorm(kn.p, v) : null);
    }
  }
  /** Bird panel size: '' normal, 'big' (knobs hidden), 'full' (whole screen). */
  setViewSize(m) {
    if (m === 'hidden') $('view').classList.remove('bare');
    this.viewSize = m; ls.set('carol-viewsize', m);
    document.body.dataset.viewsize = m;
    document.querySelectorAll('#viewSize button').forEach((b) => {
      const on = b.dataset.size === m; b.classList.toggle('on', on);
      const ic = { hidden: 'hide', big: 'expand', full: 'full' }, tip = { hidden: 'Hide the bird', big: 'Big bird: hide the knobs', full: 'Full screen' };
      b.innerHTML = icon(on ? (m === 'hidden' ? 'show' : 'shrink') : ic[b.dataset.size]);
      b.title = on ? (m === 'hidden' ? 'Show the bird' : 'Back to the synth') : tip[b.dataset.size];
    });
    requestAnimationFrame(() => this.resize());
  }
  setView(v) {
    this.view = v; ls.set('carol-view', v);
    document.querySelectorAll('#viewSeg button').forEach((b) => b.classList.toggle('on', b.dataset.view === v));
    const vb = document.querySelector(`#viewSeg button[data-view="${v}"]`);
    $('viewBtn').innerHTML = `<span>${vb ? vb.textContent : v.toUpperCase()}</span>${icon('down')}`;
    $('view2d').classList.toggle('on', v === '2d');
    $('view3d').classList.toggle('on', v === '3d');
    if (v === '3d') this.v3.hintAt = performance.now();
    $('sono').classList.toggle('on', v === 'sono');
    $('wave').classList.toggle('on', v === 'wave');
    $('motion').classList.toggle('on', v === 'motion');
    $('plate').classList.toggle('on', v === 'plate');
    this.resize();
  }
  // send screen measurements to the Pi's page server (local/Tailscale only), to fix layout on real devices
  diag(h) {
    if (!/(\.ts\.net|localhost|127\.0\.0\.1)$/.test(location.hostname)) return;
    clearTimeout(this._diagT);
    this._diagT = setTimeout(() => {
      const pr = document.createElement('div');
      pr.style.cssText = 'position:fixed;top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);left:0;width:1px;visibility:hidden';
      document.body.appendChild(pr); const r = pr.getBoundingClientRect(); pr.remove();
      const app = document.getElementById('app').getBoundingClientRect(), pb = document.querySelector('.playbar').getBoundingClientRect();
      const q = { ua: /iPhone|iPad/.test(navigator.userAgent) ? (navigator.userAgent.match(/(iPhone|iPad)[^)]*OS (\d+)/) || []).slice(1).join('-') : 'other', st: navigator.standalone ? 1 : 0,
        iw: innerWidth, ih: innerHeight, oh: outerHeight, sw: screen.width, sh: screen.height, vv: visualViewport ? Math.round(visualViewport.height) : 0,
        ch: document.documentElement.clientHeight, bh: Math.round(document.body.getBoundingClientRect().height), sat: Math.round(r.top), sab: Math.round(innerHeight - r.bottom),
        apph: h, appb: Math.round(app.bottom), pbb: Math.round(pb.bottom), dpr: devicePixelRatio };
      fetch('diag?' + new URLSearchParams(q)).catch(() => {});
    }, 1200);
  }
  resize() {
    if (this.mode === 'morph') { clearTimeout(this._stillT); this._stillT = setTimeout(() => this.drawStills(), 150); }
    // the real visible height (iOS home-screen apps disagree with 100vh / 100dvh)
    const h = innerHeight; // the html.standalone rule (carol.css) works around the iOS 26 short-viewport bug
    document.documentElement.style.setProperty('--app-h', h + 'px');
    this.diag(h);
    // phones: the 2D/3D/PLATE switch sits on the bird view to keep the top bar to one row
    const seg = $('viewSeg'), phone = innerWidth <= 900;
    if (phone && seg.parentElement.id !== 'view') $('view').appendChild(seg);
    else if (!phone && seg.parentElement.id === 'view') document.querySelector('.top-buttons').insertBefore(seg, $('learnBtn'));
    this.updateDual();
    this.v2.resize(); this.v3.resize(); this.sono.resize(); this.wave.resize(); this.motion.resize(); this.fitKnobs();
  }
  /** Tall narrow bird view (iPad / Mac landscape, BIRD mode, 2D or 3D): the bird on top, a live sonogram filling the rest. */
  /** INFO under the bird: the overview of the bird on screen (the same words as the bird menu and LEARN). */
  renderUnderInfo() {
    const el = document.querySelector('#viewUnder .vu-info'), b = this.bird; if (!el || !b) return;
    const ix = this.index.find((x) => x.id === b.id) || {}, info = b.info || {}, dd = info.deep_dive || {};
    const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const voice = (VOICES.find((v) => v[0] === ix.voice) || [])[1], sounds = (ix.sound || []).map((k) => (SOUNDS.find((x) => x[0] === k) || [])[1]).filter(Boolean);
    const m = b.match && b.match.total != null ? Math.round(b.match.total) : null;
    const row = (k, v) => v ? `<p class="vi-row"><span>${k}</span>${v}</p>` : '';
    const more = [['HABITAT', dd.habitat], ['RANGE', dd.range], ['BEHAVIOUR', dd.behaviour], ['VOICE', dd.voice]].filter(([, t]) => t);
    el.innerHTML = `<h3>${esc(b.name)}</h3><p class="vi-sci"><i>${esc(b.sci)}</i> ${esc(ix.authority || (b.taxonomy || {}).authority || '')}</p>
      ${row('FAMILY', ix.family_name ? `${esc(ix.family_name)} <i>${esc(ix.family)}</i>` : esc(info.family || ''))}
      ${row('LIVES', ix.range ? (ix.endemic ? '<em>ENDEMIC</em> ' : '') + esc(ix.range) : '')}
      ${row('VOICE', esc(voice || ''))}${row('SOUNDS', esc(sounds.join(' · ')))}
      ${row('MATCH', m != null ? `${m}% to the real recordings` : '')}
      ${info.overview ? `<p class="vi-over">${esc(info.overview)}</p>` : b.user ? '<p class="vi-over">A bird you imported: its overview lives with the recording you made it from.</p>' : ''}
      ${more.map(([h, t]) => `<details><summary>${h}</summary><p>${esc(t)}</p></details>`).join('')}
      ${b.user ? '' : '<button class="rocker vi-learn">LEARN MORE</button>'}`;
    const lb = el.querySelector('.vi-learn'); if (lb) lb.onclick = () => this.learn.open();
    el.scrollTop = 0;
  }
  setUnder(k) {
    this.underPick = k; ls.set('carol-under', k);
    if (k !== 'off') ls.set('carol-under-last', k);
    this.resize();
  }
  updateDual() {
    const v = $('view'), w = v.clientWidth, h = v.clientHeight, b = document.body, pick = this.underPick;
    const tall = !document.documentElement.classList.contains('pi') && (this.view === '2d' || this.view === '3d') && !this.viewSize
      && !b.classList.contains('mode-morph') && !b.classList.contains('scene-full') && w >= 260 && h > w * 1.25;
    const on = tall && pick !== 'off';
    v.classList.toggle('tall', tall);
    // hidden: only the tab strip stays, along the bottom of the bird view; tap a tab to open the panel
    document.querySelectorAll('#viewUnder [data-u]').forEach((x) => x.classList.toggle(x.tagName === 'BUTTON' ? 'sel' : 'on', x.dataset.u === pick));
    const scope = this.view === 'wave' || (on && pick === 'wave');   // the engine sends scope data only while a WAVE display shows
    if (scope !== this._scope) { this._scope = scope; this.audio.scopeOn(scope); }
    const top = on ? Math.round(Math.min(h * 0.6, w * 0.95)) : tall ? h - 34 : 0;
    if (on !== !!this.dual || top !== this._dualTop) {
      this.dual = on; this._dualTop = top;
      v.classList.toggle('dual', on);
      if (tall) v.style.setProperty('--view-top', top + 'px'); else v.style.removeProperty('--view-top');
    }
    if (on && this.under[pick]) this.under[pick].resize();   // every time: the column's width can change without its height
  }
  toast(t) {
    const el = $('toast'); el.textContent = t; el.hidden = false;
    clearTimeout(this._toast); this._toast = setTimeout(() => { el.hidden = true; }, 1600);
  }
  loop() {
    const fps = Number(new URLSearchParams(location.search).get('fps') || 30);
    let last = performance.now(), acc = 0, active = 0;
    // light on the Pi: full speed only while something sounds or a finger is on the screen; a slow 12 fps
    // breathing otherwise; nothing at all while the bird panel is out of sight (hidden, or the scene fills the screen)
    addEventListener('pointerdown', () => { active = performance.now(); }, true);
    addEventListener('pointermove', () => { active = performance.now(); }, { capture: true, passive: true });
    const frame = (now) => {
      requestAnimationFrame(frame);
      if (this.audio.tele && this.audio.tele[0] > 0.5 || this.morph || this.knobGlide || this.morphX.wander > 0) active = now;
      const hidden = this.viewSize === 'hidden' || document.body.classList.contains('scene-full');
      const want = hidden ? 4 : now - active < 1500 ? fps : Math.min(fps, 12);
      acc += now - last; const dt = (now - last) / 1000; last = now;
      if (acc < 1000 / want - 2) return;
      acc = 0;
      if (hidden) return;
      // the knobs' live arcs: 15 times a second is plenty, and keeps the drawing smooth on the Pi
      if (this.bird && !document.hidden && (this._lk = !this._lk)) this.liveKnobs(this.audio.tele);
      if (!this.bird || this.view === 'plate' || document.hidden) return;
      if (this.view === 'sono') { this.sono.draw(this.audio.analyser, this.audio.tele, dt); return; }
      if (this.view === 'motion') { this.motion.draw(this.audio.tele); return; }
      if (this.view === 'wave') { this.wave.draw(this.audio.scope, this.audio.tele, { closure: this.values.closure }); return; }
      const cc = this.currentCall();
      this.model = compute(this.bird.body, this.morphLook(now), this.morphNow() > 0 && this.morphVals ? Object.assign({}, this.values, this.morphVals) : this.values, this.audio.tele, now / 1000, { refHz: cc && cc.ref_hz });
      this.morphKnobs(now);
      if (this.view === '2d') this.v2.draw(this.model); else this.v3.draw(this.model, Math.min(0.1, dt * 2), this.audio.tele);
      if (this.dual) {
        const u = this.under[this.underPick];
        if (this.underPick === 'sono') u.draw(this.audio.analyser, this.audio.tele, dt);
        else if (this.underPick === 'wave') u.draw(this.audio.scope, this.audio.tele, { closure: this.values.closure });
        else if (this.underPick === 'motion') u.draw(this.audio.tele);
      }
      this.frames = (this.frames || 0) + 1;
    };
    requestAnimationFrame(frame);
  }
}

/** Blend two birds' looks (sizes, beaks, colours; crests and streamers grow or shrink away). */
function lerpLook(a, b, t) {
  if (!a || !b) return b || a;
  const num = (x, y) => x + (y - x) * t;
  const any = (x, y) => {
    if (typeof x === 'number' && typeof y === 'number') return num(x, y);
    if (typeof x === 'string' && typeof y === 'string' && x[0] === '#' && y[0] === '#') return mixHex(x, y, t);
    if (Array.isArray(x) && Array.isArray(y)) return x.length === y.length && typeof x[0] === 'number' ? x.map((v, i) => num(v, y[i])) : (t < 0.5 ? x : y);
    if (x && y && typeof x === 'object' && typeof y === 'object') { const o = {}; for (const k of new Set([...Object.keys(x), ...Object.keys(y)])) o[k] = k in x && k in y ? any(x[k], y[k]) : (k in y ? y[k] : x[k]); return o; }
    return t < 0.5 ? x : y;
  };
  const out = any(a, b);
  // a crest or tail streamers only one bird has: grow in / shrink away
  for (const k of ['crest', 'streamers']) {
    if (a[k] && !b[k]) out[k] = { ...a[k], len: a[k].len * (1 - t) };
    else if (!a[k] && b[k]) out[k] = { ...b[k], len: b[k].len * t };
  }
  return out;
}

// A synth panel, not a web page: no browser right-click / long-press menu anywhere.
if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) document.documentElement.classList.add('standalone');
addEventListener('contextmenu', (e) => e.preventDefault(), { capture: true });
// The page never zooms; only the bird panel does (its own pinch / wheel zoom).
const inBird = (t) => t && t.closest && t.closest('#view');
// the bird panel's views zoom themselves, so the page itself never zooms (it could get stuck zoomed in)
for (const g of ['gesturestart', 'gesturechange', 'gestureend']) addEventListener(g, (e) => e.preventDefault(), { passive: false });
addEventListener('touchmove', (e) => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
addEventListener('wheel', (e) => { if (e.ctrlKey && !inBird(e.target)) e.preventDefault(); }, { passive: false });
let lastTouchEnd = 0;
// no double-tap page zoom anywhere, the bird panel included (its own double-taps use pointer timing, not this)
addEventListener('touchend', (e) => { const now = Date.now(); if (now - lastTouchEnd < 300) e.preventDefault(); lastTouchEnd = now; }, { passive: false });
// safety net: if the browser zoomed the page anyway, snap it back to 1 (re-applying the viewport resets it)
if (window.visualViewport) visualViewport.addEventListener('resize', () => {
  if (visualViewport.scale > 1.01) {
    const m = document.querySelector('meta[name=viewport]'), c = m.content;
    m.content = c.replace('maximum-scale=1', 'maximum-scale=1.01'); setTimeout(() => { m.content = c; }, 30);
  }
});

const app = new App();
window.carol = app;
// ?diag=1: the timing meter. iPhone/iPad: the same, without the box, as a keep-alive (keys and knobs lagged without it)
{ const q = new URLSearchParams(location.search), ua = navigator.userAgent;
  const ios = /iP(hone|ad|od)/.test(ua) || (/Macintosh/.test(ua) && 'ontouchend' in document);
  if (q.get('diag') || (ios && q.get('keepalive') !== '0')) import('./diag.js').then((m) => m.diag(app, !!q.get('diag'))); }
app.init().catch((e) => { console.error(e); document.body.insertAdjacentHTML('beforeend', `<pre style="position:fixed;top:0;left:0;color:#f88;z-index:99">${e.stack || e}</pre>`); });
