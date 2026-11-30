// SCENE tab: a dawn chorus. Pick a habitat and its birds sing by themselves, each at its own pace, some near and
// some far, placed around you, over a background sound you choose (wind, water, rain, insects...). The backgrounds
// are made from filtered noise in the browser, so there is never a bird in them. You can still play over the top:
// the bird on screen stays on its own engine slot; the scene's birds use slots SLOT0.. (the sequencer uses low ones).
import { Knob } from './knob.js';
import { icon } from './icons.js';

const SLOT0 = 20;
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

export const HABITATS = {
  tasmania: { name: 'Tasmanian forest', region: 'Australia and New Zealand', amb: 'breeze', birds: ['currawong', 'greenrosella', 'duskyrobin', 'yellowwattlebird', 'fairywren', 'shrikethrush', 'whistler', 'blackcockatoo'] },
  garden: { name: 'Australian garden', region: 'Australia and New Zealand', amb: 'town', birds: ['magpie', 'wattlebird', 'lorikeet', 'wagtail', 'fairywren', 'kookaburra', 'galah'] },
  bush: { name: 'Eastern bush', region: 'Australia and New Zealand', amb: 'creek', birds: ['lyrebird', 'whipbird', 'bellminer', 'kookaburra', 'shrikethrush', 'whistler', 'butcherbird', 'rosella'] },
  parrots: { name: 'Parrot flock', region: 'Australia and New Zealand', amb: 'cicadas', birds: ['cockatoo', 'galah', 'lorikeet', 'rosella', 'gangang', 'blackcockatoo', 'greenrosella'] },
  night: { name: 'Night', region: 'Australia and New Zealand', amb: 'night', birds: ['boobook', 'frogmouth', 'curlew'] },
  nz: { name: 'New Zealand bush', region: 'Australia and New Zealand', amb: 'drizzle', birds: ['tui'] },
  outback: { name: 'Outback waterhole', region: 'Australia and New Zealand', amb: 'cicadas', birds: ['zebrafinch', 'budgie', 'galah', 'butcherbird', 'wagtail'] },
  europe: { name: 'European garden', region: 'Europe and Asia', amb: 'breeze', birds: ['robin', 'blackbird', 'nightingale', 'cuckoo', 'pigeon'] },
  euronight: { name: 'European night wood', region: 'Europe and Asia', amb: 'night', birds: ['tawnyowl', 'nightingale'] },
  canaries: { name: 'Canary Islands', region: 'Europe and Asia', amb: 'breeze', birds: ['canary', 'blackbird', 'robin'] },
  coast: { name: 'Seaside', region: 'Europe and Asia', amb: 'surf', birds: ['gull'] },
  japan: { name: 'Japanese spring wood', region: 'Europe and Asia', amb: 'creek', birds: ['uguisu'] },
  america: { name: 'North American woods', region: 'The Americas', amb: 'breeze', birds: ['woodthrush', 'cardinal', 'mockingbird', 'hawk'] },
  lake: { name: 'Northern lake at dusk', region: 'The Americas', amb: 'night', birds: ['loon', 'woodthrush'] },
  rainforest: { name: 'Tropical rainforest', region: 'The Americas', amb: 'cicadas', birds: ['piha', 'quetzal'] },
  cdmx: { name: 'Mexico City park', region: 'The Americas', amb: 'town', birds: ['zanate', 'housefinch', 'incadove', 'rbrobin', 'thrasher', 'monkparakeet', 'kingbird', 'wwdove'] },
  highlands: { name: 'Mexican highlands', region: 'The Americas', amb: 'wind', birds: ['goldeneagle', 'caracara', 'thrasher', 'kingbird', 'rbrobin', 'wwdove'] },
  africa: { name: 'African river', region: 'Africa', amb: 'creek', birds: ['fisheagle', 'hadada'] },
};
// background sounds: all synthesised (filtered noise and tones), so none of them has a bird in it
const REGIONS = ['Australia and New Zealand', 'Europe and Asia', 'The Americas', 'Africa'];
export const AMBIENCES = {
  breeze: 'Breeze in leaves', wind: 'Strong wind', creek: 'Creek', rain: 'Rain', drizzle: 'Drips after rain',
  surf: 'Ocean surf', cicadas: 'Summer cicadas', night: 'Night insects', town: 'Distant town', off: 'None',
};
export const PLACES = { spread: 'Spread out', random: 'New spot each call', fly: 'Flying past', centre: 'Centre' };

export class Scene {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('scene');
    this.st = Object.assign({ habitat: 'tasmania', busy: 0.5, space: 0.45, amb: 0.35, width: 0.8, sound: 'auto', place: 'spread', off: {} }, ls.get('carol-scene', {}));
    this.playing = false; this.timer = null; this.birds = []; this.nextId = 1;
  }
  save() { ls.set('carol-scene', this.st); }
  hab() { return HABITATS[this.st.habitat] || HABITATS.tasmania; }
  ids() { return this.hab().birds.filter((id) => this.app.index.some((b) => b.id === id)); }
  /** Habitats that have at least one bird Carol has, grouped by part of the world. */
  habOptions() {
    const have = (h) => h.birds.some((id) => this.app.index.some((b) => b.id === id));
    return REGIONS.map((r) => {
      const hs = Object.entries(HABITATS).filter(([, h]) => h.region === r && have(h));
      return hs.length ? `<optgroup label="${r}">${hs.map(([k, h]) => `<option value="${k}"${k === this.st.habitat ? ' selected' : ''}>${esc(h.name)}</option>`).join('')}</optgroup>` : '';
    }).join('');
  }
  sound() { return this.st.sound === 'auto' || !AMBIENCES[this.st.sound] ? this.hab().amb : this.st.sound; }

  render() {
    const el = this.el;
    el.innerHTML = `
      <div class="sc-top">
        <button class="sc-go${this.playing ? ' on' : ''}">${icon(this.playing ? 'stop' : 'play')} ${this.playing ? 'STOP' : 'START'}</button>
        <label class="sc-sel sc-hab"><span>HABITAT</span><select data-hab>${this.habOptions()}</select></label>
        <label class="sc-sel"><span>SOUND</span><select data-amb>
          <option value="auto"${this.st.sound === 'auto' ? ' selected' : ''}>Habitat's own: ${esc(AMBIENCES[this.hab().amb])}</option>
          ${Object.entries(AMBIENCES).map(([k, v]) => `<option value="${k}"${this.st.sound === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
        <button class="sc-place on" title="Where the birds are, left to right. Tap to change.">BIRDS: ${esc(PLACES[this.st.place] || PLACES.spread)}</button>
      </div>
      <div class="sc-mid"><div class="sc-knobs"></div><div class="sc-birds"></div></div>`;
    el.querySelector('.sc-go').onclick = () => (this.playing ? this.stop() : this.start());
    el.querySelector('[data-hab]').onchange = (e) => this.setHabitat(e.target.value);
    el.querySelector('[data-amb]').onchange = (e) => { this.st.sound = e.target.value; this.save(); if (this.playing) this.ambience(true); this.render(); };
    el.querySelector('.sc-place').onclick = () => {
      const ks = Object.keys(PLACES); this.st.place = ks[(ks.indexOf(this.st.place) + 1) % ks.length];
      this.save(); this.placeAll(); this.render(); this.app.toast('Birds: ' + PLACES[this.st.place]);
    };
    const kb = el.querySelector('.sc-knobs');
    for (const [key, label, help] of [['busy', 'BUSY', 'How often the birds sing'], ['space', 'SPACE', 'Reverb: how open the place sounds'], ['amb', 'SOUND', 'How loud the background sound is'], ['width', 'WIDTH', 'How far left and right the birds are spread']]) {
      const k = new Knob({ key, label, min: 0, max: 1, help }, { onChange: (v) => { this.st[key] = v; this.save(); this.apply(); if (key === 'width') this.placeAll(); } });
      k.setValue(this.st[key]); kb.appendChild(k.el);
    }
    const bl = el.querySelector('.sc-birds');
    for (const id of this.ids()) {
      const b = this.app.index.find((x) => x.id === id);
      const btn = document.createElement('button');
      btn.className = 'sc-bird' + (this.st.off[id] ? '' : ' on');
      btn.dataset.id = id;
      btn.innerHTML = `<img src="${esc(b.image)}" alt=""><span>${esc(b.name)}</span><i class="sc-pan"></i>`;
      btn.onclick = () => { this.st.off[id] = !this.st.off[id]; this.save(); btn.classList.toggle('on', !this.st.off[id]); };
      bl.appendChild(btn);
    }
    this.showPans();
  }
  setHabitat(k) {
    const was = this.playing;
    if (was) this.stop();
    this.st.habitat = k; this.save(); this.render();
    if (was) this.start();
  }

  async start() {
    const app = this.app, audio = app.audio;
    await audio.start().catch(() => {});
    if (!audio.ctx) return;
    this.playing = true; this.render();
    // the place: more reverb than the dry synth (put back on STOP)
    this.fxBefore = { fx_rmix: app.values.fx_rmix, fx_rsize: app.values.fx_rsize };
    // the birds: each on its own engine slot, singing whole calls (KEY MODE: ONE), some near and some far
    this.birds = [];
    const ids = this.ids();
    for (let i = 0; i < ids.length; i++) {
      const data = await app.seq.birdData(ids[i]).catch(() => null);
      if (!data || !this.playing) continue;
      const s = SLOT0 + i;
      audio.loadBird(data, s);
      const near = 0.35 + 0.6 * Math.random();
      audio.setParams({ mode: 0, volume: 0.25 + 0.6 * near }, s);
      // a home spot for SPREAD: evenly around, shuffled a little so the order isn't left-to-right by list
      const home = ids.length > 1 ? -1 + 2 * ((i * 0.618 + 0.13) % 1) : 0;
      this.birds.push({ id: ids[i], data, s, near, home, pan: 0, next: audio.now + 0.5 + Math.random() * 4 });
    }
    this.placeAll();
    this.ambience(true);
    this.apply();
    this.timer = setInterval(() => this.tick(), 150);
  }
  stop() {
    const audio = this.app.audio;
    this.playing = false;
    clearInterval(this.timer); this.timer = null;
    for (const b of this.birds) { audio.allOff(b.s); audio.setPan(b.s, 0); audio.freeSlot(b.s); }
    this.birds = [];
    this.ambience(false);
    if (this.fxBefore) { for (const [k, v] of Object.entries(this.fxBefore)) if (v !== undefined) audio.setFx(k, v); this.fxBefore = null; }
    this.render();
  }
  /** BUSY / SPACE / SOUND take effect now. */
  apply() {
    if (!this.playing) return;
    const audio = this.app.audio;
    audio.setFx('fx_rmix', 0.15 + 0.6 * this.st.space);
    audio.setFx('fx_rsize', 1.5 + 4 * this.st.space);
    if (this.amb) this.amb.gain.setTargetAtTime(0.5 * this.st.amb * this.st.amb, audio.ctx.currentTime, 0.3);
  }
  /** Where each bird sits for SPREAD / CENTRE (RANDOM and FLYING pick a spot on each call). */
  placeAll() {
    const w = this.st.width;
    for (const b of this.birds) {
      b.pan = this.st.place === 'centre' ? 0 : this.st.place === 'spread' ? b.home * w : b.pan;
      this.app.audio.setPan(b.s, b.pan);
    }
    this.showPans();
  }
  showPans() {
    for (const b of this.birds) {
      const i = this.el.querySelector(`.sc-bird[data-id="${b.id}"] .sc-pan`);
      if (i) i.style.setProperty('--pan', b.pan.toFixed(2));
    }
  }
  tick() {
    const audio = this.app.audio, now = audio.now;
    for (const b of this.birds) {
      if (now < b.next) continue;
      // the gap to this bird's next song: random (birds don't keep time), shorter when BUSY is up
      const mean = 2.5 + 16 * (1 - this.st.busy) * (1.2 - 0.4 * b.near);
      b.next = now + 0.6 + -Math.log(1 - Math.random()) * mean;
      if (this.st.off[b.id]) continue;
      this.sing(b, now + 0.05);
    }
  }
  sing(b, at) {
    const audio = this.app.audio, calls = b.data.calls, w = this.st.width;
    const ci = Math.floor(Math.random() * calls.length), c = calls[ci];
    const note = 69 + 12 * Math.log2(c.ref_hz / 440) + (Math.random() - 0.5) * 0.6;   // the bird's own pitch, a hair off
    const id = 900000 + this.nextId++, dur = c.f.length * c.hop;
    if (this.st.place === 'random') { b.pan = (Math.random() * 2 - 1) * w; audio.setPan(b.s, b.pan, at - 0.01); }
    else if (this.st.place === 'fly') {
      // across the field during the call, from one side towards the other
      const p0 = (Math.random() < 0.5 ? -1 : 1) * w * (0.6 + 0.4 * Math.random()), p1 = -p0 * (0.4 + 0.6 * Math.random());
      const steps = Math.max(2, Math.round(dur / 0.08));
      for (let k = 0; k <= steps; k++) audio.setPan(b.s, p0 + (p1 - p0) * k / steps, at - 0.01 + dur * k / steps);
      b.pan = p1;
    }
    audio.noteOn(id, ci, this.app.tune(note), 0.55 + 0.4 * Math.random(), at, b.s, 'scene');
    audio.noteOff(id, at + dur + 0.2, b.s, 'scene');
    const chip = this.el.querySelector(`.sc-bird[data-id="${b.id}"]`);
    if (chip) {
      chip.classList.add('sing'); setTimeout(() => chip.classList.remove('sing'), Math.min(2500, dur * 1000 + 200));
      setTimeout(() => this.showPans(), 50);
    }
  }

  /** The background sound, made from noise (nothing recorded, so no birds in it). Crossfades when changed. */
  ambience(on) {
    const ctx = this.app.audio.ctx;
    if (this.amb) {
      const g = this.amb, nodes = this.ambNodes;
      g.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
      setTimeout(() => { try { nodes.forEach((n) => n.stop && n.stop()); g.disconnect(); } catch {} }, 2500);
      this.amb = null;
    }
    if (!on || !ctx) return;
    const kind = this.sound();
    if (kind === 'off') return;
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
    out.connect(this.app.audio.fx.input);
    this.amb = out; this.ambNodes = nodes;
    this.apply();
  }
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
