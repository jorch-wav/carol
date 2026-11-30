// SCENE tab: a living soundscape on a map. Birds sit where you drag them: left/right is where you hear them, up is
// farther away (quieter, duller, more echo: the physics of sound outdoors). Each bird sings on its own engine slot.
//   NATURE: time of day (the dawn chorus, owls at night), the habitat's acoustics (forest, open, canyon, wetland,
//           city), weather (wind, rain), and behaviour (answering, taking turns, duets).
//   LAB:    choir (snap every call to a key or a chord progression), grid (sing in tempo), slow (play at 1/2 or
//           1/4 speed, an octave or two down, the way scientists listen), swarm, drift (voices slowly mutate),
//           freeze (loop a moment), call back (whistle and the birds answer at your pitch).
// The background sounds are made from filtered noise in the browser, so there is never a bird in them.
// The scene's birds use engine slots SLOT0.. on their own outputs (worklet outputs 1 and 2), so the habitat's
// acoustics and FREEZE apply to them only; the bird on screen (slot 0) and the sequencer are untouched.
import { icon } from './icons.js';
import { SCALES, scalePCs, snap } from './scales.js';

const SLOT0 = 20, MAXBIRDS = 16;
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

const REGIONS = ['Australia and New Zealand', 'Europe and Asia', 'The Americas', 'Africa'];
export const HABITATS = {
  tasmania: { name: 'Tasmanian forest', region: 'Australia and New Zealand', amb: 'breeze', acoustics: 'forest', birds: ['currawong', 'greenrosella', 'duskyrobin', 'yellowwattlebird', 'fairywren', 'shrikethrush', 'whistler', 'blackcockatoo'] },
  garden: { name: 'Australian garden', region: 'Australia and New Zealand', amb: 'town', acoustics: 'city', birds: ['magpie', 'wattlebird', 'lorikeet', 'wagtail', 'fairywren', 'kookaburra', 'galah'] },
  bush: { name: 'Eastern bush', region: 'Australia and New Zealand', amb: 'creek', acoustics: 'forest', birds: ['lyrebird', 'whipbird', 'bellminer', 'kookaburra', 'shrikethrush', 'whistler', 'butcherbird', 'rosella'] },
  parrots: { name: 'Parrot flock', region: 'Australia and New Zealand', amb: 'cicadas', acoustics: 'open', birds: ['cockatoo', 'galah', 'lorikeet', 'rosella', 'gangang', 'blackcockatoo', 'greenrosella'] },
  night: { name: 'Night', region: 'Australia and New Zealand', amb: 'night', acoustics: 'forest', tod: 22, birds: ['boobook', 'frogmouth', 'curlew'] },
  nz: { name: 'New Zealand bush', region: 'Australia and New Zealand', amb: 'drizzle', acoustics: 'forest', birds: ['tui'] },
  outback: { name: 'Outback waterhole', region: 'Australia and New Zealand', amb: 'cicadas', acoustics: 'open', birds: ['zebrafinch', 'budgie', 'galah', 'butcherbird', 'wagtail'] },
  europe: { name: 'European garden', region: 'Europe and Asia', amb: 'breeze', acoustics: 'city', birds: ['robin', 'blackbird', 'nightingale', 'cuckoo', 'pigeon'] },
  euronight: { name: 'European night wood', region: 'Europe and Asia', amb: 'night', acoustics: 'forest', tod: 23, birds: ['tawnyowl', 'nightingale'] },
  canaries: { name: 'Canary Islands', region: 'Europe and Asia', amb: 'breeze', acoustics: 'canyon', birds: ['canary', 'blackbird', 'robin'] },
  coast: { name: 'Seaside', region: 'Europe and Asia', amb: 'surf', acoustics: 'open', birds: ['gull'] },
  japan: { name: 'Japanese spring wood', region: 'Europe and Asia', amb: 'creek', acoustics: 'forest', birds: ['uguisu'] },
  america: { name: 'North American woods', region: 'The Americas', amb: 'breeze', acoustics: 'forest', birds: ['woodthrush', 'cardinal', 'mockingbird', 'hawk'] },
  lake: { name: 'Northern lake at dusk', region: 'The Americas', amb: 'night', acoustics: 'wetland', tod: 19.5, birds: ['loon', 'woodthrush'] },
  rainforest: { name: 'Tropical rainforest', region: 'The Americas', amb: 'cicadas', acoustics: 'forest', birds: ['piha', 'quetzal'] },
  cdmx: { name: 'Mexico City park', region: 'The Americas', amb: 'town', acoustics: 'city', birds: ['zanate', 'housefinch', 'incadove', 'rbrobin', 'thrasher', 'monkparakeet', 'kingbird', 'wwdove'] },
  highlands: { name: 'Mexican highlands', region: 'The Americas', amb: 'wind', acoustics: 'canyon', birds: ['goldeneagle', 'caracara', 'thrasher', 'kingbird', 'rbrobin', 'wwdove'] },
  africa: { name: 'African river', region: 'Africa', amb: 'creek', acoustics: 'wetland', birds: ['fisheagle', 'hadada'] },
};
// background sounds: all synthesised (filtered noise and tones), so none of them has a bird in it
export const AMBIENCES = {
  breeze: 'Breeze in leaves', wind: 'Strong wind', creek: 'Creek', rain: 'Rain', drizzle: 'Drips after rain',
  surf: 'Ocean surf', cicadas: 'Summer cicadas', night: 'Night insects', town: 'Distant town', off: 'None',
};
// how sound carries in each kind of place (the scene's echo, and how much the distance dulls a call)
export const ACOUSTICS = {
  forest: { name: 'Forest', about: 'Leaves and trunks scatter high notes, so far birds sound dull; a soft, dense echo. Forest birds tend to sing slower, purer whistles that carry through it.', hf: 0.7, wet: 1 },
  open: { name: 'Open country', about: 'Little to bounce off: dry and clear, but sound fades fast. Open-country birds tend to use fast trills and buzzes.', hf: 1, wet: 0.35 },
  canyon: { name: 'Canyon', about: 'Rock walls throw back distinct echoes, then a long tail.', hf: 0.85, wet: 1.1 },
  wetland: { name: 'Wetland', about: 'Water reflects sound well: bright and carrying, with an airy echo.', hf: 1, wet: 0.8 },
  city: { name: 'City', about: 'Hard walls give short slap-back echoes; traffic hum masks low notes (city birds often sing higher).', hf: 0.8, wet: 0.75 },
};

// when each bird sings (hours, 0-24): most sing at dawn (the dawn chorus) and less by day; owls and stone-curlews at
// night; some sing day and night; kookaburras, ibises and gulls are loudest at dawn and dusk
const NOCT = new Set(['boobook', 'frogmouth', 'tawnyowl', 'curlew']);
const DAYNIGHT = new Set(['nightingale', 'wagtail', 'loon', 'mockingbird', 'butcherbird']);
const CREPUSCULAR = new Set(['kookaburra', 'hadada', 'gull']);
const near = (h, c, w) => { const d = ((h - c + 36) % 24) - 12; return Math.exp(-0.5 * (d / w) ** 2); };
const dayness = (h) => clamp((h - 5.8) / 1.2, 0, 1) * clamp((19.2 - h) / 1.2, 0, 1);
const nightness = (h) => clamp((h - 19.3) / 1.2, 0, 1) + clamp((4.8 - h) / 1.2, 0, 1);
export function activity(id, h) {
  if (NOCT.has(id)) return 0.03 + 0.9 * nightness(h) + 0.4 * near(h, 19.8, 0.9) + 0.25 * near(h, 4.5, 0.9);
  if (DAYNIGHT.has(id)) return 0.3 + 0.7 * near(h, 5.6, 1.1) + 0.3 * dayness(h) + 0.45 * nightness(h);
  if (CREPUSCULAR.has(id)) return 0.04 + 1.1 * near(h, 5.5, 0.9) + 0.9 * near(h, 18.6, 0.9) + 0.25 * dayness(h);
  return 0.02 + 1.05 * near(h, 5.7, 1.0) + 0.35 * dayness(h) + 0.5 * near(h, 18.3, 0.9);
}
export const phaseName = (h) => (h < 4.5 || h >= 20.5 ? 'NIGHT' : h < 7.2 ? 'DAWN' : h < 17.3 ? 'DAY' : 'DUSK');
const hhmm = (h) => `${String(Math.floor(h) % 24).padStart(2, '0')}:${String(Math.floor((h % 1) * 60)).padStart(2, '0')}`;

const DEFAULTS = {
  hab: 'tasmania', birds: null, acoustics: 'forest', room: 0.6, sound: 'auto', amb: 0.35, tod: 6, run: false, wind: 0, rain: 0,
  busy: 0.5, answer: true, turns: true, duets: true, mode: 'nature',
  choir: 'off', grid: 'off', slow: 1, swarm: 0, drift: 0, flen: 2, callback: false,
};
// sliders: key, label, min, max, step, how to show the value
const SLIDERS = {
  tod: ['TIME OF DAY', 0, 24, 0.25, (v) => `${hhmm(v)} ${phaseName(v)}`],
  room: ['ECHO', 0, 1, 0.01, (v) => Math.round(v * 100) + '%'],
  amb: ['BACKGROUND LEVEL', 0, 1, 0.01, (v) => Math.round(v * 100) + '%'],
  wind: ['WIND', 0, 1, 0.01, (v) => (v < 0.05 ? 'calm' : v < 0.4 ? 'breezy' : v < 0.75 ? 'windy' : 'gale')],
  rain: ['RAIN', 0, 1, 0.01, (v) => (v < 0.05 ? 'dry' : v < 0.4 ? 'drizzle' : v < 0.75 ? 'rain' : 'downpour')],
  busy: ['BUSY', 0, 1, 0.01, (v) => Math.round(v * 100) + '%'],
  swarm: ['SWARM', 0, 1, 0.01, (v) => (v < 0.02 ? 'off' : Math.round(v * 100) + '%')],
  drift: ['DRIFT', 0, 1, 0.01, (v) => (v < 0.02 ? 'off' : Math.round(v * 100) + '%')],
  vol: ['VOLUME', 0, 1.5, 0.01, (v) => Math.round(v * 100) + '%'],
  pitch: ['PITCH', -12, 12, 1, (v) => (v > 0 ? '+' : '') + v + ' st'],
};
const DRIFT_KEYS = ['tension', 'mass', 'oec', 'beak', 'turb', 'two', 'two_int', 'closure'];

export class Scene {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('scene');
    const old = ls.get('carol-scene', null);
    this.st = Object.assign({}, DEFAULTS, ls.get('carol-scene2', old ? { hab: old.habitat || 'tasmania' } : {}));
    if (!this.st.birds) this.st.birds = this.habitatBirds(this.st.hab);
    this.mine = ls.get('carol-scenes', []);
    this.playing = false; this.timer = null; this.birds = []; this.nextId = 1; this.sel = -1; this.inflight = [];
    this.imgs = {}; this.frozen = false; this.heard = '';
    this.ambLayers = {};
  }
  save() { ls.set('carol-scene2', this.st); }
  hab() { return HABITATS[this.st.hab] || null; }
  have(id) { return this.app.index.some((b) => b.id === id); }
  /** A habitat's birds, spread over the map: across evenly (shuffled), at mixed distances. */
  habitatBirds(k) {
    const h = HABITATS[k]; if (!h) return [];
    const ids = h.birds.filter((id) => !this.app.index || !this.app.index.length || this.have(id));
    return ids.map((id, i) => ({ id, x: ids.length > 1 ? 0.1 + 0.8 * ((i * 0.618 + 0.13) % 1) : 0.5, y: 0.12 + 0.7 * ((i * 0.381 + 0.27) % 1), vol: 1, pitch: 0, on: true }));
  }
  loadHabitat(k) {
    const h = HABITATS[k]; if (!h) return;
    this.st.hab = k; this.st.birds = this.habitatBirds(k); this.st.acoustics = h.acoustics || 'forest'; this.st.sound = 'auto';
    if (h.tod !== undefined) this.st.tod = h.tod;
    this.sel = -1; this.save(); this.restart();
  }
  sound() {
    if (this.st.sound !== 'auto' && AMBIENCES[this.st.sound]) return this.st.sound;
    const base = (this.hab() && this.hab().amb) || 'breeze';
    return phaseName(this.st.tod) === 'NIGHT' && base !== 'surf' && base !== 'creek' ? 'night' : base;
  }

  // ---------------------------------------------------------------- the page
  render() {
    const el = this.el, st = this.st, lab = st.mode === 'lab';
    const chips = (key, opts, cur) => `<div class="sc-chips">${opts.map(([v, l]) => `<button data-set="${key}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
    const tog = (key, label) => `<button class="sc-tog${st[key] ? ' on' : ''}" data-tog="${key}">${label}</button>`;
    const slider = (key, val = st[key], tgt = '') => { const [l] = SLIDERS[key]; return `<div class="sc-sl" data-sl="${key}" ${tgt}><div class="sl-top"><span>${l}</span><b></b></div><div class="sl-track"><i></i><em></em></div></div>`; };
    const scenes = REGIONS.map((r) => {
      const hs = Object.entries(HABITATS).filter(([, h]) => h.region === r && h.birds.some((id) => this.have(id)));
      return hs.length ? `<optgroup label="${r}">${hs.map(([k, h]) => `<option value="hab:${k}"${st.hab === k ? ' selected' : ''}>${esc(h.name)}</option>`).join('')}</optgroup>` : '';
    }).join('') + (this.mine.length ? `<optgroup label="My scenes">${this.mine.map((m, i) => `<option value="my:${i}"${st.hab === 'my:' + i ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</optgroup>` : '')
      + (st.hab === 'custom' ? '<option value="custom" selected>Your own mix</option>' : '');
    const sb = this.sel >= 0 && st.birds[this.sel];
    const sbName = sb ? (this.app.index.find((b) => b.id === sb.id) || {}).name || sb.id : '';
    const key = this.choirKey();
    el.innerHTML = `
      <div class="sc-map"><canvas></canvas>
        <button class="sc-go${this.playing ? ' on' : ''}">${icon(this.playing ? 'stop' : 'play')} ${this.playing ? 'STOP' : 'START'}</button>
        <button class="sc-exp" title="Bigger / smaller">${icon(document.body.classList.contains('scene-full') ? 'shrink' : 'expand')}</button>
        <div class="sc-hint">Drag birds: left / right, near / far. Tap one for its settings, tap twice to make it sing.</div>
      </div>
      <div class="sc-side">
        <div class="sc-mode"><button data-mode="nature" class="${lab ? '' : 'on'}">NATURE</button><button data-mode="lab" class="${lab ? 'on' : ''}">LAB</button></div>
        <div class="sc-panel">
          <section class="sc-sec"><h4>SCENE</h4>
            <select class="sc-scenes">${scenes}</select>
            <div class="sc-row2"><button data-act="add">+ BIRD</button><button data-act="save">SAVE</button><button data-act="share">SHARE</button></div>
          </section>
          ${sb ? `<section class="sc-sec sc-selbird"><h4>${esc(sbName.toUpperCase())}</h4>
            <div class="sc-row2"><button data-bact="sing">SING</button><button data-bact="mute" class="${sb.on ? '' : 'on'}">${sb.on ? 'MUTE' : 'MUTED'}</button><button data-bact="solo" class="${this.solo === this.sel ? 'on' : ''}">SOLO</button><button data-bact="del">REMOVE</button></div>
            ${slider('vol', sb.vol, 'data-bird="1"')}${slider('pitch', sb.pitch, 'data-bird="1"')}
            <p class="sc-note">${this.distText(sb)}</p></section>` : ''}
          ${lab ? `
          <section class="sc-sec"><h4>CHOIR</h4>${chips('choir', [['off', 'OFF'], ['scale', 'SCALE'], ['chords', 'CHORDS']], st.choir)}
            <p class="sc-note">Every call snaps to ${esc(key.label)}${st.choir === 'chords' ? ', moving through a chord progression' : ''}. Change the key with SCALE in the play bar.</p></section>
          <section class="sc-sec"><h4>GRID</h4>${chips('grid', [['off', 'OFF'], ['1', '1/4'], ['0.5', '1/8'], ['0.25', '1/16']], st.grid)}
            <p class="sc-note">Calls start on the beat, at ${Math.round(this.bpm())} BPM (the SEQ tempo).</p></section>
          <section class="sc-sec"><h4>SLOW</h4>${chips('slow', [['1', '1x'], ['0.5', '1/2'], ['0.25', '1/4']], st.slow)}
            <p class="sc-note">Played slower and lower, like a tape slowed down: fast trills become melodies.</p></section>
          <section class="sc-sec">${slider('swarm')}${slider('drift')}<p class="sc-note">SWARM: far more calls than nature, short and scattered. DRIFT: each bird's voice slowly mutates.</p></section>
          <section class="sc-sec"><h4>FREEZE</h4><div class="sc-row2"><button class="sc-freeze${this.frozen ? ' on' : ''}" data-act="freeze">${this.frozen ? 'FROZEN: TAP TO MELT' : 'FREEZE'}</button></div>
            ${chips('flen', [['1', '1 s'], ['2', '2 s'], ['4', '4 s']], st.flen)}</section>
          <section class="sc-sec"><h4>CALL BACK</h4><div class="sc-row2">${tog('callback', st.callback ? 'LISTENING' : 'WHISTLE TO THEM')}</div>
            <p class="sc-note sc-heard">${esc(this.heard || 'Whistle a note into the microphone: the bird closest to your pitch answers you, at your pitch.')}</p></section>
          ` : `
          <section class="sc-sec">${slider('tod')}<div class="sc-row2">${tog('run', st.run ? 'TIME RUNNING' : 'RUN TIME')}</div>
            <p class="sc-note">Most birds sing hardest at dawn (the dawn chorus); owls and stone-curlews take the night.</p></section>
          <section class="sc-sec"><h4>PLACE</h4>${chips('acoustics', Object.entries(ACOUSTICS).map(([k, a]) => [k, a.name.toUpperCase()]), st.acoustics)}
            <p class="sc-note">${esc((ACOUSTICS[st.acoustics] || ACOUSTICS.forest).about)}</p>${slider('room')}</section>
          <section class="sc-sec"><h4>BACKGROUND</h4><select class="sc-amb"><option value="auto"${st.sound === 'auto' ? ' selected' : ''}>Habitat's own: ${esc(AMBIENCES[this.sound()])}</option>${Object.entries(AMBIENCES).map(([k, v]) => `<option value="${k}"${st.sound === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select>${slider('amb')}</section>
          <section class="sc-sec"><h4>WEATHER</h4>${slider('wind')}${slider('rain')}<p class="sc-note">Birds sing less in strong wind, and go quiet in rain.</p></section>
          <section class="sc-sec"><h4>BEHAVIOUR</h4>${slider('busy')}
            <div class="sc-row2">${tog('answer', 'ANSWER')}${tog('turns', 'TAKE TURNS')}${tog('duets', 'DUETS')}</div>
            <p class="sc-note">ANSWER: neighbours of the same kind reply. TAKE TURNS: birds avoid singing over each other (they really do). DUETS: pairs sing together, like owls' twit-twoo.</p></section>
          `}
        </div>
      </div>`;
    this.cv = el.querySelector('canvas'); this.ctx2 = this.cv.getContext('2d');
    this.wire(); this.sizeMap(); this.loop();
  }
  wire() {
    const el = this.el, st = this.st;
    el.querySelector('.sc-go').onclick = () => (this.playing ? this.stop() : this.start());
    el.querySelector('.sc-exp').onclick = () => this.expand(!document.body.classList.contains('scene-full'));
    el.querySelectorAll('[data-mode]').forEach((b) => b.onclick = () => { st.mode = b.dataset.mode; this.save(); this.render(); });
    el.querySelector('.sc-scenes').onchange = (e) => this.pickScene(e.target.value);
    const amb = el.querySelector('.sc-amb');
    if (amb) amb.onchange = (e) => { st.sound = e.target.value; this.save(); this.ambience(); this.render(); };
    el.querySelectorAll('[data-set]').forEach((b) => b.onclick = () => {
      const k = b.dataset.set, v = b.dataset.v;
      st[k] = ['slow', 'flen'].includes(k) ? Number(v) : v; this.save();
      if (k === 'acoustics') this.setAcoustics();
      if (k === 'slow' || k === 'acoustics') this.placeAll();
      if (k === 'slow') this.birds.forEach((x) => this.app.audio.setParams({ speed: this.speedOf() }, x.s));
      if (k === 'flen' && this.frozen) { this.freeze(false); this.freeze(true); }
      this.render();
    });
    el.querySelectorAll('[data-tog]').forEach((b) => b.onclick = () => {
      const k = b.dataset.tog; st[k] = !st[k]; this.save();
      if (k === 'callback') this.listen(st.callback);
      if (k === 'duets' && this.playing) this.restart();
      this.render();
    });
    el.querySelectorAll('[data-act]').forEach((b) => b.onclick = () => this.act(b.dataset.act));
    el.querySelectorAll('[data-bact]').forEach((b) => b.onclick = () => this.birdAct(b.dataset.bact));
    el.querySelectorAll('.sc-sl').forEach((s) => this.wireSlider(s));
    // the map
    const cv = this.cv;
    cv.onpointerdown = (e) => this.down(e);
    cv.onpointermove = (e) => this.move(e);
    cv.onpointerup = cv.onpointercancel = (e) => this.up(e);
    if (!this._ro) { this._ro = new ResizeObserver(() => this.sizeMap()); }
    this._ro.disconnect(); this._ro.observe(el.querySelector('.sc-map'));
  }
  /** A finger-sized slider (knobs are too fiddly here). */
  wireSlider(s) {
    const key = s.dataset.sl, [, min, max, step, fmt] = SLIDERS[key], bird = s.dataset.bird ? this.st.birds[this.sel] : null;
    const get = () => (bird ? bird[key] : this.st[key]);
    const show = () => { const v = get(), u = (v - min) / (max - min); s.querySelector('b').textContent = fmt(v); s.querySelector('i').style.width = (u * 100) + '%'; s.querySelector('em').style.left = (u * 100) + '%'; };
    const set = (e) => {
      const r = s.querySelector('.sl-track').getBoundingClientRect();
      let v = min + clamp((e.clientX - r.left) / r.width, 0, 1) * (max - min); v = Math.round(v / step) * step;
      if (bird) bird[key] = v; else this.st[key] = v;
      show(); this.changed(key, bird);
    };
    show();
    s.onpointerdown = (e) => { e.preventDefault(); try { s.setPointerCapture(e.pointerId); } catch {} s.dragging = true; set(e); };
    s.onpointermove = (e) => { if (s.dragging) set(e); };
    s.onpointerup = s.onpointercancel = () => { s.dragging = false; this.save(); if (key === 'tod') this.render(); };
  }
  changed(key, bird) {
    if (bird) { const b = this.birds.find((x) => x.k === this.sel); if (b) this.placeBird(b); return; }
    if (key === 'room') this.placeAll();
    if (key === 'amb' || key === 'wind' || key === 'rain') this.ambience();
    if (key === 'tod' && this.st.sound === 'auto') this.ambience();
    if (key === 'drift' && this.st.drift < 0.02) this.resetDrift();
  }
  wantFull() {
    const small = document.documentElement.classList.contains('pi') || innerWidth <= 700;
    return ls.get('carol-scene-full-' + (small ? 'small' : 'big'), small);
  }
  expand(on) {
    const small = document.documentElement.classList.contains('pi') || innerWidth <= 700;
    ls.set('carol-scene-full-' + (small ? 'small' : 'big'), on);
    document.body.classList.toggle('scene-full', on);
    requestAnimationFrame(() => { this.sizeMap(); this.render(); this.app.resize && this.app.resize(); });
  }
  pickScene(v) {
    if (v.startsWith('hab:')) return this.loadHabitat(v.slice(4));
    if (v.startsWith('my:')) { const m = this.mine[Number(v.slice(3))]; if (m) { Object.assign(this.st, JSON.parse(JSON.stringify(m.st)), { hab: v }); this.sel = -1; this.save(); this.restart(); } }
  }
  act(a) {
    if (a === 'add') {
      if (this.st.birds.length >= MAXBIRDS) { this.app.toast(`Up to ${MAXBIRDS} birds in a scene`); return; }
      this.app.presets.pick((id) => {
        this.st.birds.push({ id, x: 0.2 + 0.6 * Math.random(), y: 0.15 + 0.5 * Math.random(), vol: 1, pitch: 0, on: true });
        if (!this.st.hab.startsWith('my:')) this.st.hab = 'custom';
        this.sel = this.st.birds.length - 1; this.save(); this.restart();
      }, 'Pick a bird to add to the scene');
    } else if (a === 'save') {
      const name = (prompt('Name this scene', (this.hab() && this.hab().name) || 'My scene') || '').trim(); if (!name) return;
      const st = JSON.parse(JSON.stringify(this.st)); delete st.hab;
      this.mine.push({ name: name.slice(0, 40), st }); ls.set('carol-scenes', this.mine);
      this.st.hab = 'my:' + (this.mine.length - 1); this.save(); this.render(); this.app.toast('Scene saved: ' + name);
    } else if (a === 'share') {
      const st = this.st, data = { b: st.birds.map((b) => [b.id, +b.x.toFixed(3), +b.y.toFixed(3), +b.vol.toFixed(2), b.pitch, b.on ? 1 : 0]),
        a: st.acoustics, r: st.room, s: st.sound, l: st.amb, t: st.tod, w: st.wind, n: st.rain, u: st.busy };
      const url = location.origin + location.pathname + '?scene=' + btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/=+$/, '');
      navigator.clipboard.writeText(url).then(() => this.app.toast('Scene link copied'), () => prompt('Copy this link', url));
    } else if (a === 'freeze') { this.freeze(!this.frozen); this.render(); }
  }
  /** A scene shared by link (?scene=...). */
  readLink() {
    const q = new URLSearchParams(location.search), v = q.get('scene'); if (!v) return false;
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(v))));
      Object.assign(this.st, { hab: 'custom', birds: d.b.filter((x) => this.have(x[0])).map(([id, x, y, vol, pitch, on]) => ({ id, x, y, vol, pitch, on: !!on })),
        acoustics: d.a, room: d.r, sound: d.s, amb: d.l, tod: d.t, wind: d.w, rain: d.n, busy: d.u });
      this.save();
    } catch { return false; }
    q.delete('scene'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    return true;
  }
  birdAct(a) {
    const sb = this.st.birds[this.sel]; if (!sb) return;
    const b = this.birds.find((x) => x.k === this.sel);
    if (a === 'sing') { if (!this.playing) { this.start().then(() => { const bb = this.birds.find((x) => x.k === this.sel); bb && this.sing(bb, this.app.audio.now + 0.05); }); } else if (b) this.sing(b, this.app.audio.now + 0.05); return; }
    if (a === 'mute') sb.on = !sb.on;
    if (a === 'solo') this.solo = this.solo === this.sel ? null : this.sel;
    if (a === 'del') { this.st.birds.splice(this.sel, 1); this.sel = -1; this.solo = null; if (!this.st.hab.startsWith('my:')) this.st.hab = 'custom'; this.save(); this.restart(); return; }
    this.save(); this.render();
  }

  // ---------------------------------------------------------------- the map
  sizeMap() {
    if (!this.cv) return;
    const r = this.cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (r.width < 2) return;
    this.cv.width = Math.round(r.width * d); this.cv.height = Math.round(r.height * d); this.dpr = d;
  }
  /** map coordinates (0..1; y = 0 near you, 1 far) <-> canvas pixels */
  px(b) { const W = this.cv.width, H = this.cv.height, m = this.margin(); return [m + b.x * (W - 2 * m), H - m * 1.6 - b.y * (H - m * 3.3)]; }
  margin() { return 34 * (this.dpr || 1) * (document.documentElement.classList.contains('pi') ? 1.4 : 1); }
  radius(b) { return (document.documentElement.classList.contains('pi') ? 38 : 28) * (this.dpr || 1) * (1 - 0.35 * b.y); }
  hit(e) {
    const r = this.cv.getBoundingClientRect(), d = this.dpr || 1, x = (e.clientX - r.left) * d, y = (e.clientY - r.top) * d;
    const all = this.st.birds;
    for (let k = all.length - 1; k >= 0; k--) { const [bx, by] = this.px(all[k]); if (Math.hypot(x - bx, y - by) < this.radius(all[k]) + 10 * d) return { k, x, y }; }
    return { k: -1, x, y };
  }
  down(e) {
    e.preventDefault(); try { this.cv.setPointerCapture(e.pointerId); } catch {}
    const h = this.hit(e);
    this.drag = h.k >= 0 ? { k: h.k, x0: e.clientX, y0: e.clientY, t0: performance.now(), moved: false } : null;
    if (h.k < 0 && this.sel >= 0) { this.sel = -1; this.render(); }
  }
  move(e) {
    const d = this.drag; if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 8) return;
    d.moved = true;
    const r = this.cv.getBoundingClientRect(), dp = this.dpr || 1, m = this.margin(), W = this.cv.width, H = this.cv.height;
    const b = this.st.birds[d.k];
    b.x = clamp(((e.clientX - r.left) * dp - m) / (W - 2 * m), 0, 1);
    b.y = clamp((H - m * 1.6 - (e.clientY - r.top) * dp) / (H - m * 3.3), 0, 1);
    const rb = this.birds.find((x) => x.k === d.k); if (rb) this.placeBird(rb);
  }
  up() {
    const d = this.drag; this.drag = null; if (!d) return;
    if (d.moved) { this.save(); if (this.sel === d.k) this.render(); return; }
    const now = performance.now();
    if (this.lastTap && this.lastTap.k === d.k && now - this.lastTap.t < 350) {   // tap twice: sing now
      this.lastTap = null; this.sel = d.k; this.birdAct('sing'); return;
    }
    this.lastTap = { k: d.k, t: now };
    if (this.sel !== d.k) { this.sel = d.k; this.render(); }
  }
  distM(y) { return 4 * Math.pow(50, y); }
  distText(b) { const d = this.distM(b.y); return `${Math.round(d)} m away, ${b.x < 0.4 ? 'to your left' : b.x > 0.6 ? 'to your right' : 'in front of you'}.`; }
  img(id) {
    if (this.imgs[id]) return this.imgs[id];
    const b = this.app.index.find((x) => x.id === id), im = new Image();
    im.src = (b && (b.thumb || b.image)) || ''; this.imgs[id] = im; return im;
  }
  loop() {
    if (this._raf) return;
    const frame = () => {
      this._raf = null;
      if (!this.el.classList.contains('on') || !this.cv || !this.cv.isConnected) return;
      this.tickTime(); this.draw();
      this._raf = requestAnimationFrame(frame);
    };
    this._raf = requestAnimationFrame(frame);
  }
  /** RUN TIME: a day passes in 8 minutes. */
  tickTime() {
    const now = performance.now(), dt = this._tt ? (now - this._tt) / 1000 : 0; this._tt = now;
    if (!this.st.run || !this.playing) return;
    const before = phaseName(this.st.tod);
    this.st.tod = (this.st.tod + dt * 24 / 480) % 24;
    if (phaseName(this.st.tod) !== before) { this.ambience(); this.render(); }
    const s = this.el.querySelector('[data-sl="tod"]'); if (s) { const u = this.st.tod / 24; s.querySelector('b').textContent = SLIDERS.tod[4](this.st.tod); s.querySelector('i').style.width = u * 100 + '%'; s.querySelector('em').style.left = u * 100 + '%'; }
    if ((this._ts = (this._ts || 0) + dt) > 10) { this._ts = 0; this.save(); }
  }
  draw() {
    const c = this.ctx2, W = this.cv.width, H = this.cv.height, d = this.dpr || 1, h = this.st.tod, m = this.margin();
    if (!W || !H) return;
    // the sky: night blue, dawn amber, day neutral, dusk rose (kept dim so the birds stand out)
    const keys = [[0, [12, 16, 30]], [4.5, [22, 20, 36]], [5.8, [74, 48, 34]], [7.5, [44, 42, 38]], [17, [44, 42, 38]], [18.6, [70, 40, 42]], [20.3, [22, 20, 36]], [24, [12, 16, 30]]];
    let k = 0; while (k < keys.length - 2 && h > keys[k + 1][0]) k++;
    const [h0, c0] = keys[k], [h1, c1] = keys[k + 1], t = (h - h0) / (h1 - h0 || 1);
    const sky = c0.map((v, i) => Math.round(v + (c1[i] - v) * t));
    const g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, `rgb(${sky})`); g.addColorStop(1, `rgb(${sky.map((v) => Math.round(v * 0.55))})`);
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // distance lines
    c.font = `600 ${Math.round(13 * d)}px CarolLabel, sans-serif`; c.textBaseline = 'bottom';
    for (const dm of [10, 25, 50, 100, 200]) {
      const y = Math.log(dm / 4) / Math.log(50), [, py] = this.px({ x: 0, y });
      c.strokeStyle = 'rgba(241,236,226,.08)'; c.lineWidth = d; c.beginPath(); c.moveTo(m * 0.5, py); c.lineTo(W - m * 0.5, py); c.stroke();
      c.fillStyle = 'rgba(241,236,226,.32)'; c.fillText(`${dm} m`, m * 0.5 + 4 * d, py - 3 * d);
    }
    // you
    const yx = W / 2, yy = H - m * 0.55;
    c.fillStyle = 'rgba(242,169,59,.75)'; c.beginPath(); c.moveTo(yx, yy - 12 * d); c.lineTo(yx - 10 * d, yy + 6 * d); c.lineTo(yx + 10 * d, yy + 6 * d); c.closePath(); c.fill();
    c.fillStyle = 'rgba(241,236,226,.5)'; c.textBaseline = 'middle'; c.fillText('YOU', yx + 16 * d, yy);
    // time of day, top left
    c.font = `700 ${Math.round(15 * d)}px CarolLabel, sans-serif`; c.fillStyle = 'rgba(241,236,226,.6)'; c.textBaseline = 'top';
    c.fillText(`${hhmm(h)}  ${phaseName(h)}  ·  ${(ACOUSTICS[this.st.acoustics] || {}).name || ''}${this.st.rain > 0.05 ? '  ·  RAIN' : ''}${this.st.wind > 0.4 ? '  ·  WIND' : ''}`, m * 0.5, 10 * d);
    // the birds
    const lv = this.app.audio.levels || [];
    this.st.birds.forEach((sb, k2) => {
      const [x, y] = this.px(sb), R = this.radius(sb), rb = this.birds.find((q) => q.k === k2);
      const level = rb ? (lv[rb.s] || 0) : 0;
      if (rb) rb.glow = Math.max(level * 6, (rb.glow || 0) * 0.85);
      const glow = rb ? clamp(rb.glow, 0, 1) : 0;
      if (glow > 0.04) { c.strokeStyle = `rgba(242,169,59,${0.6 * glow})`; c.lineWidth = 3 * d; c.beginPath(); c.arc(x, y, R + 6 * d + 14 * d * glow, 0, 6.283); c.stroke(); }
      if (rb && rb.partners) for (const p of rb.partners) { const [px2, py2] = this.px(p); c.strokeStyle = 'rgba(241,236,226,.25)'; c.setLineDash([4 * d, 4 * d]); c.beginPath(); c.moveTo(x, y); c.lineTo(px2, py2); c.stroke(); c.setLineDash([]);
        c.fillStyle = 'rgba(241,236,226,.35)'; c.beginPath(); c.arc(px2, py2, R * 0.45, 0, 6.283); c.fill(); }
      const im = this.img(sb.id);
      c.save(); c.beginPath(); c.arc(x, y, R, 0, 6.283); c.clip();
      c.fillStyle = '#efe6d2'; c.fillRect(x - R, y - R, 2 * R, 2 * R);
      if (im.complete && im.naturalWidth) { const s = Math.max(2 * R / im.naturalWidth, 2 * R / im.naturalHeight) * 1.15; c.drawImage(im, x - im.naturalWidth * s / 2, y - im.naturalHeight * s * 0.42, im.naturalWidth * s, im.naturalHeight * s); }
      if (!sb.on || (this.solo != null && this.solo !== k2)) { c.fillStyle = 'rgba(20,19,18,.6)'; c.fillRect(x - R, y - R, 2 * R, 2 * R); }
      c.restore();
      c.strokeStyle = k2 === this.sel ? '#f2a93b' : sb.on ? 'rgba(242,169,59,.55)' : 'rgba(241,236,226,.25)'; c.lineWidth = (k2 === this.sel ? 4 : 2) * d;
      c.beginPath(); c.arc(x, y, R, 0, 6.283); c.stroke();
      if (k2 === this.sel) {
        const b = this.app.index.find((q) => q.id === sb.id);
        c.font = `700 ${Math.round(14 * d)}px CarolLabel, sans-serif`; c.textBaseline = 'top'; c.textAlign = 'center'; c.fillStyle = '#f1ece2';
        const label = (b ? b.name : sb.id).toUpperCase(), lw = c.measureText(label).width;
        c.fillText(label, clamp(x, lw / 2 + 6 * d, W - lw / 2 - 6 * d), y + R + 6 * d); c.textAlign = 'left';
      }
    });
    if (this.frozen) { c.font = `700 ${Math.round(18 * d)}px CarolLabel, sans-serif`; c.fillStyle = 'rgba(159,211,255,.9)'; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText('FROZEN', W / 2, 10 * d); c.textAlign = 'left'; }
  }

  // ---------------------------------------------------------------- sound
  bpm() { return (this.app.seq && this.app.seq.st && this.app.seq.st.bpm) || 100; }
  speedOf() { return clamp(this.st.slow * (1 + this.st.swarm), 0.25, 2); }
  /** The audio graph for the scene's own outputs: dry + the habitat's echo, then FREEZE, then the effects. */
  graph() {
    const audio = this.app.audio, ctx = audio.ctx;
    if (this.g || !ctx) return;
    const G = (v = 1) => { const x = ctx.createGain(); x.gain.value = v; return x; };
    const g = this.g = { dry: G(), conv: ctx.createConvolver(), wet: G(0.7), sum: G(), thru: G(1), fin: G(1), delay: ctx.createDelay(8), fb: G(0), fout: G(0), out: G(1) };
    audio.node.connect(g.dry, 1); audio.node.connect(g.conv, 2);
    g.dry.connect(g.sum); g.conv.connect(g.wet).connect(g.sum);
    g.sum.connect(g.thru).connect(g.out);
    g.sum.connect(g.fin).connect(g.delay); g.delay.connect(g.fb).connect(g.delay); g.delay.connect(g.fout).connect(g.out);
    g.out.connect(audio.fx.input);
    this.setAcoustics();
  }
  setAcoustics() {
    if (!this.g) return;
    const ctx = this.app.audio.ctx, a = this.st.acoustics in ACOUSTICS ? this.st.acoustics : 'forest';
    this.g.conv.buffer = impulse(ctx, a);
    this.g.wet.gain.setTargetAtTime(0.8 * ACOUSTICS[a].wet, ctx.currentTime, 0.1);
  }
  /** FREEZE: the last few seconds of the scene loop; the live birds go quiet until you melt it. */
  freeze(on) {
    if (!this.g) { this.graph(); if (!this.g) return; }
    const ctx = this.app.audio.ctx, t = ctx.currentTime, g = this.g, r = (p, v) => { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + 0.03); };
    if (on) { g.delay.delayTime.setValueAtTime(this.st.flen, t); r(g.fin.gain, 0); r(g.fb.gain, 1); r(g.fout.gain, 1); r(g.thru.gain, 0); }
    else { r(g.fin.gain, 1); r(g.fb.gain, 0); r(g.fout.gain, 0); r(g.thru.gain, 1); }
    this.frozen = on;
  }
  /** One bird's place: level, how much distance dulls it, how much of it reaches the echo. */
  placeBird(b) {
    const audio = this.app.audio, sb = this.st.birds[b.k] || b.spec;
    const pos = b.spec || sb;
    const dm = this.distM(pos.y), ac = ACOUSTICS[this.st.acoustics] || ACOUSTICS.forest;
    const gain = Math.min(1, Math.pow(6 / dm, 0.8)) * 0.9 * (sb.vol ?? 1) * (b.spec ? 0.85 : 1);
    const lp = 20000 * Math.pow(6 / dm, 0.45) * ac.hf;
    const send = (0.12 + 0.88 * pos.y) * this.st.room * 1.2;
    audio.setPan(b.s, clamp((pos.x - 0.5) * 2.2, -1, 1));
    audio.setSpace(b.s, gain, lp >= 18000 ? 0 : lp, send);
  }
  placeAll() { for (const b of this.birds) this.placeBird(b); }
  restart() { const was = this.playing; if (was) this.stop(true); this.render(); if (was) this.start(); }

  async start() {
    const app = this.app, audio = app.audio;
    await audio.start().catch(() => {});
    if (!audio.ctx) return;
    this.graph(); audio.levelsOn(true);
    this.playing = true; this.render();
    this.birds = []; this.solo = this.solo ?? null;
    const specs = this.st.birds.map((sb, k) => ({ k, sb }));
    // DUETS: a duetting species alone on the map gets a partner beside it (not saved; drawn small)
    const extra = [];
    if (this.st.duets) {
      for (const { k, sb } of specs) {
        if (this.st.birds.filter((x) => x.id === sb.id).length > 1) continue;
        const ix = this.app.index.find((x) => x.id === sb.id);
        const f = ((ix && ix.tags && ix.tags.features) || []).join(' ');
        if (/duet|carol|group singer|twit-twoo/i.test(f)) extra.push({ k, spec: { id: sb.id, x: clamp(sb.x + 0.07, 0, 1), y: clamp(sb.y + 0.05, 0, 1), vol: sb.vol, pitch: sb.pitch, on: true } });
      }
    }
    let s = SLOT0;
    const load = async (id) => { const data = await app.seq.birdData(id).catch(() => null); return data; };
    for (const { k, sb } of specs) {
      const data = await load(sb.id); if (!data || !this.playing) continue;
      audio.loadBird(data, s); audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s);
      const b = { k, s: s++, data, id: sb.id, next: audio.now + 0.5 + Math.random() * 3, busyUntil: 0, drift: {} };
      this.birds.push(b); this.placeBird(b);
    }
    for (const { k, spec } of extra) {
      const owner = this.birds.find((x) => x.k === k); if (!owner) continue;
      audio.loadBird(owner.data, s); audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s);
      const p = { k: -1, s: s++, data: owner.data, id: spec.id, spec, partnerOf: owner, next: Infinity, busyUntil: 0, drift: {} };
      (owner.partners ||= []).push(spec); owner.partner = p;
      this.birds.push(p); this.placeBird(p);
    }
    this.ambience();
    this.timer = setInterval(() => this.tick(), 100);
    this.render();
  }
  stop(quiet) {
    const audio = this.app.audio;
    this.playing = false;
    clearInterval(this.timer); this.timer = null;
    audio.unqueue('scene');
    for (const b of this.birds) { audio.allOff(b.s); audio.setPan(b.s, 0); audio.freeSlot(b.s); }
    this.birds = []; this.inflight = [];
    if (this.frozen) this.freeze(false);
    this.ambience(true);
    audio.levelsOn(false);
    if (!quiet) this.render();
  }

  // ---------------------------------------------------------------- who sings when
  tick() {
    const audio = this.app.audio, now = audio.now, st = this.st;
    this.inflight = this.inflight.filter((t) => t > now);
    if (st.drift > 0.02) this.driftStep();
    const weather = (1 - 0.85 * st.rain) * (1 - 0.5 * st.wind);
    const swarm = st.swarm, cap = document.documentElement.classList.contains('pi') ? 12 : 24;
    for (const b of this.birds) {
      if (b.k < 0 || now < b.next) continue;
      const sb = st.birds[b.k]; if (!sb) continue;
      // how often: BUSY, the time of day, the weather, and SWARM way past nature
      const act = Math.max(0.005, activity(b.id, st.tod) * weather);
      const mean = (2.5 + 16 * (1 - st.busy)) / act / (1 + 40 * swarm * swarm);
      b.next = now + (swarm > 0.3 ? 0.05 : 0.6) + -Math.log(1 - Math.random()) * mean;
      if (!sb.on || (this.solo != null && this.solo !== b.k)) continue;
      if (act < 0.05 && Math.random() > act * 10) continue;
      if (this.inflight.length >= (swarm > 0.02 ? cap : 64)) continue;
      // TAKE TURNS: wait for a gap if someone else is singing (birds really do avoid overlapping)
      if (st.turns && swarm < 0.3) {
        const busy = this.birds.filter((o) => o !== b && o.busyUntil > now);
        if (busy.length && Math.random() < 0.85) { b.next = Math.max(...busy.map((o) => o.busyUntil)) + 0.2 + Math.random() * 0.7; continue; }
      }
      this.sing(b, this.gridTime(now + 0.05));
    }
  }
  gridTime(t) {
    if (this.st.grid === 'off') return t;
    const step = 60 / this.bpm() * Number(this.st.grid);
    return Math.ceil(t / step) * step;
  }
  /** The note a call is played at: the bird's own pitch (or your whistle's), then CHOIR, SLOW, PITCH. */
  noteFor(b, c, want) {
    const sb = this.st.birds[b.k] || b.spec || {};
    let note = want ?? (69 + 12 * Math.log2(c.ref_hz / 440) + (Math.random() - 0.5) * 0.6);
    note += sb.pitch || 0;
    if (this.st.swarm > 0.02) note += (Math.random() - 0.5) * 14 * this.st.swarm;
    if (this.st.choir !== 'off') note = snap(Math.round(note), this.choirPCs());
    note -= 12 * Math.log2(1 / this.st.slow);
    return note;
  }
  choirKey() {
    const sc = this.app.scale || { type: 'pentatonic', root: 0 };
    const type = sc.type === 'bird' || sc.type === 'chromatic' ? 'pentatonic' : sc.type, root = sc.type === 'bird' ? 0 : sc.root || 0;
    return { type, root, label: `${['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'][root]} ${(SCALES[type] || SCALES.pentatonic).label.toLowerCase()}` };
  }
  choirPCs() {
    const k = this.choirKey();
    if (this.st.choir !== 'chords') return scalePCs({ type: k.type, root: k.root });
    // a progression, one chord every two bars: I - V - vi - IV
    const bar = 4 * 60 / this.bpm(), i = Math.floor(this.app.audio.now / (2 * bar)) % 4;
    const [r, minor] = [[0, false], [7, false], [9, true], [5, false]][i];
    return [0, minor ? 3 : 4, 7].map((x) => (k.root + r + x) % 12);
  }
  sing(b, at, want) {
    const audio = this.app.audio, st = this.st, calls = b.data.calls;
    let ci = Math.floor(Math.random() * calls.length);
    if (b.partnerOf && calls.length > 1) ci = (b.lastCi + 1 + Math.floor(Math.random() * (calls.length - 1))) % calls.length;   // a duet partner answers with another call
    const c = calls[ci];
    const sp = this.speedOf(), dur = c.f.length * c.hop / sp;
    const id = 900000 + this.nextId++, note = this.noteFor(b, c, want);
    audio.noteOn(id, ci, this.app.tune(note), 0.55 + 0.4 * Math.random() * (1 - 0.5 * st.swarm), at, b.s, 'scene');
    audio.noteOff(id, at + dur + 0.2, b.s, 'scene');
    b.busyUntil = at + dur; b.lastCi = ci; this.inflight.push(at + dur + 0.3); this.lastSing = at + dur;
    const now = audio.now;
    // DUETS: the partner joins in, alternating or overlapping
    if (st.duets && b.partner && Math.random() < 0.85) { b.partner.lastCi = ci; this.sing(b.partner, at + Math.min(dur * 0.6, 0.15 + Math.random() * 0.8)); }
    // ANSWER: another bird of the same kind replies after a short gap (countersinging)
    if (st.answer && !b.partnerOf && st.swarm < 0.3) {
      for (const o of this.birds) if (o !== b && o.k >= 0 && o.id === b.id && Math.random() < 0.7) o.next = Math.min(o.next, at + dur + 0.3 + Math.random() * 1.0);
      if (Math.random() < 0.15) { const others = this.birds.filter((o) => o !== b && o.k >= 0); const o = others[Math.floor(Math.random() * others.length)]; if (o) o.next = Math.min(o.next, at + dur + 0.6 + Math.random() * 1.5); }
    }
    return now;
  }
  /** DRIFT: each bird's voice wanders away from its own settings, slowly (a smooth random walk per knob). */
  driftStep() {
    const t = performance.now(); if (this._dt && t - this._dt < 250) return; this._dt = t;
    const defs = this.app.defs.params, amt = this.st.drift;
    for (const b of this.birds) {
      const vals = {};
      for (const key of DRIFT_KEYS) {
        const p = defs.find((q) => q.key === key); if (!p) continue;
        const w = b.drift[key] = clamp((b.drift[key] || 0) * 0.985 + (Math.random() - 0.5) * 0.12, -1, 1);
        const base = b.data.params[key] ?? p.default;
        vals[key] = clamp(base + w * amt * 0.5 * (p.max - p.min), p.min, p.max);
      }
      this.app.audio.setParams(vals, b.s);
    }
  }
  resetDrift() {
    for (const b of this.birds) {
      const vals = {}; for (const key of DRIFT_KEYS) if (b.data.params[key] !== undefined) vals[key] = b.data.params[key];
      b.drift = {}; this.app.audio.setParams(vals, b.s);
    }
  }

  // ---------------------------------------------------------------- CALL BACK: whistle and they answer
  async listen(on) {
    if (!on) { if (this.mic) { clearInterval(this.mic.timer); this.mic.stream.getTracks().forEach((t) => t.stop()); this.mic = null; } this.heard = ''; return; }
    const audio = this.app.audio;
    try {
      if (!this.playing) await this.start();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
      const ctx = audio.ctx, src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser();
      an.fftSize = 4096; an.smoothingTimeConstant = 0.2; src.connect(an);
      const bins = new Float32Array(an.frequencyBinCount), hz = ctx.sampleRate / an.fftSize;
      const lo = Math.floor(450 / hz), hi = Math.ceil(8000 / hz);
      let seg = [], quiet = 0;
      const timer = setInterval(() => {
        an.getFloatFrequencyData(bins);
        let pk = lo; for (let i = lo; i < hi; i++) if (bins[i] > bins[pk]) pk = i;
        const sorted = Array.from(bins.subarray(lo, hi)).sort((a, b) => a - b), med = sorted[sorted.length >> 1];
        // ignore while the birds sing (or just did), so they don't answer themselves through the speakers
        const lv = audio.levels || [], loud = this.birds.some((b) => (lv[b.s] || 0) > 0.01) || audio.now < (this.lastSing || 0) + 1.2;
        const tonal = !loud && bins[pk] > -62 && bins[pk] - med > 28;
        if (tonal) { seg.push(pk * hz); quiet = 0; } else if (seg.length) {
          if (++quiet > 2) {
            if (seg.length >= 4) this.answer(seg.sort((a, b) => a - b)[seg.length >> 1]);
            seg = []; quiet = 0;
          }
        }
      }, 40);
      this.mic = { stream, timer };
      this.heard = 'Listening: whistle a note.'; this.render();
    } catch (e) {
      this.st.callback = false; this.save(); this.heard = 'No microphone: ' + (e && e.message ? e.message : 'not allowed');
      this.render();
    }
  }
  answer(f) {
    const audio = this.app.audio;
    const cands = this.birds.filter((b) => b.k >= 0 && this.st.birds[b.k] && this.st.birds[b.k].on);
    if (!cands.length) return;
    const pitchOf = (b) => { const cs = b.data.calls; return cs.reduce((s, c) => s + Math.log2(c.ref_hz), 0) / cs.length; };
    cands.sort((a, b) => Math.abs(pitchOf(a) - Math.log2(f)) - Math.abs(pitchOf(b) - Math.log2(f)));
    const b = cands[Math.random() < 0.7 ? 0 : Math.min(1, cands.length - 1)];
    const want = 69 + 12 * Math.log2(f / 440);
    this.sing(b, audio.now + 0.4 + Math.random() * 0.6, want);
    const name = (this.app.index.find((x) => x.id === b.id) || {}).name || b.id;
    this.heard = `Heard ${(f / 1000).toFixed(2)} kHz: the ${name.toLowerCase()} answers.`;
    const p = this.el.querySelector('.sc-heard'); if (p) p.textContent = this.heard;
  }

  // ---------------------------------------------------------------- background sounds: the habitat's, plus weather
  ambience(off) {
    const ctx = this.app.audio.ctx; if (!ctx) return;
    const want = off || !this.playing ? {} : {
      base: this.sound() === 'off' ? null : this.sound(),
      wind: this.st.wind > 0.03 ? 'wind' : null,
      rain: this.st.rain > 0.03 ? 'rain' : null,
    };
    const levels = { base: 0.5 * this.st.amb * this.st.amb, wind: 0.6 * this.st.wind, rain: 0.6 * this.st.rain };
    for (const layer of ['base', 'wind', 'rain']) {
      const cur = this.ambLayers[layer], kind = want[layer] || null;
      if (cur && cur.kind !== kind) {   // crossfade out the old one
        cur.out.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
        setTimeout(() => { try { cur.nodes.forEach((n) => n.stop && n.stop()); cur.out.disconnect(); } catch {} }, 2500);
        delete this.ambLayers[layer];
      }
      if (kind && !this.ambLayers[layer]) { const a = buildAmbience(ctx, kind); a.out.connect(this.app.audio.fx.input); this.ambLayers[layer] = a; }
      const a = this.ambLayers[layer];
      if (a) a.out.gain.setTargetAtTime(levels[layer], ctx.currentTime, 0.3);
    }
  }
}

/** One background sound, made from noise (nothing recorded, so no birds in it). */
function buildAmbience(ctx, kind) {
  const out = ctx.createGain(); out.gain.value = 0;
  const nodes = [];
  const src = (buf) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = buf.duration; s.start(0, Math.random() * buf.duration); nodes.push(s); return s; };
  const filt = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const gain = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const lfo = (rate, depth, param, type = 'sine') => { const o = ctx.createOscillator(), g = gain(depth); o.type = type; o.frequency.value = rate; o.connect(g).connect(param); o.start(); nodes.push(o); return o; };
  const pink = noiseBuffer(ctx, 'pink'), brown = noiseBuffer(ctx, 'brown'), white = noiseBuffer(ctx, 'white');
  const chain = (s, ...n) => { let x = s; for (const y of n) x = x.connect(y); x.connect(out); return n[n.length - 1]; };
  switch (kind) {
    case 'breeze': {   // dark noise rising and falling in slow gusts, plus rustling leaves on top
      const g = gain(0.55), lp = filt('lowpass', 900); chain(src(pink), lp, g); lfo(0.07, 0.35, g.gain); lfo(0.11, 350, lp.frequency);
      const leaves = gain(0.07); chain(src(white), filt('highpass', 3500), leaves); lfo(0.13, 0.05, leaves.gain);
      break;
    }
    case 'wind': {   // strong gusts that also whistle (a resonance sliding up and down)
      const g = gain(0.7), lp = filt('lowpass', 700); chain(src(brown), lp, g); lfo(0.09, 0.5, g.gain); lfo(0.05, 400, lp.frequency);
      const bp = filt('bandpass', 900, 9), w = gain(0.18); chain(src(white), bp, w); lfo(0.06, 500, bp.frequency); lfo(0.09, 0.15, w.gain);
      break;
    }
    case 'creek': {   // running water: bands of noise, each wobbling quickly
      for (const [f, q] of [[500, 1.2], [1200, 1.5], [2600, 2], [4200, 2.5]]) {
        const bp = filt('bandpass', f, q), g = gain(1.1);
        chain(src(pink), bp, g); lfo(5 + Math.random() * 9, 0.75, g.gain); lfo(0.3 + Math.random(), f * 0.25, bp.frequency);
      }
      break;
    }
    case 'rain': {   // a steady hiss of many drops, a soft roar under it, and closer drops on top
      chain(src(white), filt('bandpass', 4500, 0.6), gain(0.4));
      chain(src(brown), filt('lowpass', 400), gain(0.6));
      chain(src(dropsBuffer(ctx, 45, 2500, 6000)), filt('highpass', 1500), gain(0.9));
      break;
    }
    case 'drizzle': {   // water dripping off leaves after rain, with a little air moving
      chain(src(dropsBuffer(ctx, 5, 1200, 3800)), gain(1.8));
      const g = gain(0.4); chain(src(pink), filt('lowpass', 700), g); lfo(0.08, 0.2, g.gain);
      break;
    }
    case 'surf': {   // waves: a swell every ~8 s, the roar rising and the foam hissing on the break
      const roar = gain(0.0), lp = filt('lowpass', 500); chain(src(brown), lp, roar);
      const foam = gain(0.0); chain(src(white), filt('bandpass', 3000, 0.5), foam);
      const swell = ctx.createConstantSource(); swell.offset.value = 0.45; swell.connect(roar.gain); swell.start(); nodes.push(swell);
      lfo(0.12, 0.4, roar.gain); lfo(0.12, 300, lp.frequency);
      const fo = ctx.createConstantSource(); fo.offset.value = 0.08; fo.connect(foam.gain); fo.start(); nodes.push(fo);
      const o = lfo(0.12, 0.08, foam.gain); o.type = 'sawtooth';
      break;
    }
    case 'cicadas': {   // a buzzing band pulsing fast, swelling in and out in slow waves
      const bp = filt('bandpass', 5200, 4), g = gain(0); chain(src(white), bp, g);
      const c = ctx.createConstantSource(); c.offset.value = 0.7; c.connect(g.gain); c.start(); nodes.push(c);
      lfo(180, 0.55, g.gain, 'square'); lfo(0.15, 0.3, g.gain);
      chain(src(pink), filt('lowpass', 600), gain(0.25));
      break;
    }
    case 'night': {   // still air and crickets chirping in short pulses
      const g = gain(0.6); chain(src(pink), filt('lowpass', 450), g); lfo(0.05, 0.2, g.gain);
      for (const [f, pr, cr] of [[4600, 28, 0.9], [5300, 32, 1.3]]) {
        const o = ctx.createOscillator(); o.frequency.value = f;
        const gate = gain(0);
        lfo(pr, 0.02, gate.gain, 'square'); lfo(cr, 0.02, gate.gain, 'square');
        o.connect(gate).connect(out); o.start(); nodes.push(o);
      }
      break;
    }
    case 'town': {   // a far-off low hum of traffic, rising and falling now and then
      const g = gain(0.6); chain(src(brown), filt('lowpass', 250), g); lfo(0.03, 0.2, g.gain);
      chain(src(pink), filt('bandpass', 700, 0.8), gain(0.06));
      break;
    }
  }
  return { kind, out, nodes };
}

/** The echo of a kind of place, made from shaped noise: forest (dense, dark), open (almost dry), canyon (distinct
 *  echoes off rock, then a long tail), wetland (bright, airy), city (short slap-backs off walls). */
const irs = {};
function impulse(ctx, kind) {
  const key = kind + ctx.sampleRate; if (irs[key]) return irs[key];
  const sr = ctx.sampleRate, spec = {
    forest: { len: 1.8, decay: 0.45, dark: 0.82, early: [[0.012, 0.3], [0.023, 0.25], [0.037, 0.2], [0.051, 0.18], [0.068, 0.14]] },
    open: { len: 0.5, decay: 0.09, dark: 0.6, early: [[0.006, 0.45]] },
    canyon: { len: 3.6, decay: 0.9, dark: 0.75, early: [[0.32, 0.55], [0.58, 0.38], [0.93, 0.26], [1.4, 0.16]] },
    wetland: { len: 1.3, decay: 0.32, dark: 0.35, early: [[0.004, 0.5], [0.019, 0.2]] },
    city: { len: 1.4, decay: 0.3, dark: 0.6, early: [[0.06, 0.5], [0.11, 0.35], [0.19, 0.25], [0.27, 0.15]] },
  }[kind] || { len: 1.5, decay: 0.4, dark: 0.7, early: [] };
  const n = Math.floor(spec.len * sr), buf = ctx.createBuffer(2, n, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch); let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr, env = Math.exp(-t / spec.decay) * Math.min(1, t / 0.004);
      const a = Math.min(0.97, spec.dark * (0.5 + t / spec.len));   // higher frequencies die first
      lp = (1 - a) * (Math.random() * 2 - 1) + a * lp;
      d[i] = lp * env * 0.5;
    }
    for (const [t, g] of spec.early) {   // distinct reflections, a little different left and right
      const at = Math.floor((t * (ch ? 1.07 : 1)) * sr);
      for (let j = 0; j < 400 && at + j < n; j++) d[at + j] += g * Math.exp(-j / 60) * (Math.random() * 2 - 1);
    }
  }
  return (irs[key] = buf);
}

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
function dropsBuffer(ctx, perSec, fLo, fHi) {
  const key = `drops${perSec}-${fLo}-${ctx.sampleRate}`;
  if (bufs[key]) return bufs[key];
  const sr = ctx.sampleRate, len = sr * 6, buf = ctx.createBuffer(2, len, sr);
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  for (let k = 0; k < perSec * 6; k++) {
    const at = Math.floor(Math.random() * len), f = fLo * Math.pow(fHi / fLo, Math.random()), a = 0.05 + 0.25 * Math.random() ** 2;
    const pan = Math.random(), dec = sr * (0.006 + 0.02 * Math.random()), n = Math.floor(dec * 5);
    for (let i = 0; i < n; i++) {
      const j = (at + i) % len, s = Math.sin(2 * Math.PI * f * (1 + 0.3 * i / n) * i / sr) * Math.exp(-i / dec) * a;
      L[j] += s * (1 - pan); R[j] += s * pan;
    }
  }
  return (bufs[key] = buf);
}
