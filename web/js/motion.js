// MOTION view: how the current call moves each organ over time, one lane per organ, with the LFO folded in.
// Every call is a set of curves (pitch, air pressure, roughness, closure, throat, tongue, beak) that the engine
// follows while it sings; the knobs set where each curve sits and how far it moves. The playhead shows where the
// voice is now. Tap a lane: its knobs appear below the lanes as sliders, so you can change them and watch the
// curve (and hear the sound) change. Curves use the same formulas as the engine (engine/core/src/engine.rs).
import { fmt } from './knob.js';

const C = { bg: '#141312', cream: '#f1ece2', dim: 'rgba(241,236,226,.5)', faint: 'rgba(241,236,226,.08)', amber: '#f2a93b' };
// organ colours: the same system as the 3D readouts
const SYRINX = '#ffc36a', AIR = '#9fd3ff', THROAT = '#f4b9a2', MOUTH = '#f09ab4', BEAK = '#efe4cc';
const LANES = [
  { id: 'pitch', name: 'PITCH', organ: 'SYRINX TENSION', col: SYRINX, knobs: ['sweep', 'mass', 'vibrato'], log: true },
  { id: 'air', name: 'AIR', organ: 'AIR SACS', col: AIR, knobs: ['pressure', 'pulse', 'tremolo'] },
  { id: 'rough', name: 'ROUGH', organ: 'TURBULENCE', col: AIR, knobs: ['turb', 'harsh'] },
  { id: 'close', name: 'CLOSURE', organ: 'LABIA', col: SYRINX, knobs: ['closure'] },
  { id: 'throat', name: 'THROAT', organ: 'THROAT SIZE', col: THROAT, knobs: ['oec', 'oec_track'], log: true, need: 'oec' },
  { id: 'tongue', name: 'TONGUE', organ: 'TONGUE HEIGHT', col: MOUTH, knobs: ['tongue_h'], need: 'tongue_h' },
  { id: 'beak', name: 'BEAK', organ: 'BEAK GAPE', col: BEAK, knobs: ['beak', 'beak_track'] },
];
const LFO_KNOBS = ['lfo_rate', 'vibrato', 'tremolo'];

export class Motion {
  constructor(canvas, app) {
    this.cv = canvas; this.ctx = canvas.getContext('2d'); this.app = app;
    this.sel = null; this.drag = null; this.hits = []; this.noteT = 0; this.lastPos = 0; this.lastOn = false;
    canvas.addEventListener('pointerdown', (e) => this.down(e));
    canvas.addEventListener('pointermove', (e) => this.drag && this.move(e));
    const up = () => { this.drag = null; };
    canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
    canvas.addEventListener('dblclick', (e) => {   // double-tap a slider: back to the bird's own value
      const h = this.hit(e); if (h && h.key) { const k = this.app.knobs[h.key]; if (k) k.resetToBird(); }
    });
  }
  resize() {
    const r = this.cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    this.cv.width = Math.max(1, r.width * d); this.cv.height = Math.max(1, r.height * d); this.dpr = d;
  }
  xy(e) { const r = this.cv.getBoundingClientRect(), d = this.dpr || 1; return [(e.clientX - r.left) * d, (e.clientY - r.top) * d]; }
  hit(e) { const [x, y] = this.xy(e); return this.hits.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h); }
  down(e) {
    const h = this.hit(e); if (!h) return;
    if (h.lane !== undefined) { this.sel = this.sel === h.lane ? null : h.lane; return; }
    if (h.key) {
      try { this.cv.setPointerCapture(e.pointerId); } catch {}
      this.drag = h; this.move(e);
    }
  }
  move(e) {
    const h = this.drag, k = this.app.knobs[h.key]; if (!k) return;
    const [x] = this.xy(e);
    k.setU(Math.min(1, Math.max(0, (x - h.x) / h.w)), true);
  }

  /** One call's curves, with the knobs and the LFO applied the way the engine applies them. */
  curves(call, v, lanes) {
    const n = call.f.length, ref = call.ref_hz, speed = v.speed || 1, dur = n * call.hop / speed;
    const mass = Math.pow(2, -(v.mass || 0) / 12), sweep = v.sweep ?? 1;
    const vib = (v.vibrato || 0) / 1200, trem = v.tremolo || 0, rate = v.lfo_rate || 5;
    const pulse = 1 + 2.5 * (v.pulse || 0), birdBeak = this.app.knobs.beak && this.app.knobs.beak.birdU !== null ? this.birdVal('beak') : v.beak;
    const out = {}; for (const l of lanes) out[l.id] = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i * call.hop / speed, lfo = Math.sin(2 * Math.PI * rate * t);
      const f0 = ref * Math.pow(Math.max(20, call.f[i]) / ref, sweep) * mass * (vib > 0 ? Math.pow(2, vib * lfo) : 1);
      const pr = Math.max(0, call.p[i] / 1000);
      const pp = Math.pow(pr, pulse) * (1 - trem * 0.5 * (1 - lfo));
      const g = call.g && call.g.length === n ? call.g[i] / 1000 : 0, m = call.m && call.m.length === n ? call.m[i] / 1000 : 0, c = call.c && call.c.length === n ? call.c[i] / 1000 : 0;
      const rough = call.n[i] / 100;
      if (out.pitch) out.pitch[i] = f0;
      if (out.air) out.air[i] = pp * (v.pressure ?? 1);
      if (out.rough) out.rough[i] = (v.turb || 0) * (0.35 + rough) * Math.sqrt(pp) + (v.harsh || 0) * (0.5 + rough) * 0.5;
      if (out.close) out.close[i] = Math.min(1, Math.max(0, (v.closure || 0) + c));
      if (out.throat) out.throat[i] = Math.pow(2, (1 - v.oec_track) * Math.log2(v.oec) + v.oec_track * Math.log2(f0 * 1.08));
      if (out.tongue) out.tongue[i] = Math.min(1, Math.max(0, v.tongue_h + m));
      if (out.beak) {
        const oct = Math.log2(f0 / 1000);
        out.beak[i] = Math.min(1.25, Math.max(0, Math.min(1, Math.max(0, v.beak + (v.beak_track || 0) * oct * 0.35 + g)) + (v.beak - birdBeak) * 2.2));
      }
    }
    return { out, dur, n };
  }
  birdVal(key) { const k = this.app.knobs[key]; const p = k.p; return p.log ? p.min * Math.pow(p.max / p.min, k.birdU) : p.min + (p.max - p.min) * k.birdU; }

  draw(tele) {
    const ctx = this.ctx, W = this.cv.width, H = this.cv.height, d = this.dpr || 1, app = this.app;
    if (W < 2) return;
    ctx.fillStyle = C.bg; ctx.fillRect(0, 0, W, H);
    this.hits = [];
    const call = app.currentCall(); if (!call) return;
    const font = (px, w = 700) => `${w} ${Math.round(px * d)}px CarolLabel, sans-serif`;
    const small = W / d < 700, top = (small ? 54 : 10) * d, bot = (small ? 52 : 10) * d;
    const v = app.values, all = LANES.filter((l) => !l.need || app.knobs[l.need]);
    if (this.sel && this.sel !== 'lfo' && !all.some((l) => l.id === this.sel)) this.sel = null;
    // short panels (phones): a picked lane gets the room to itself (the LFO: the two lanes it moves)
    const compact = (H - top - bot) / d < 330;
    const lanes = compact && this.sel ? all.filter((l) => (this.sel === 'lfo' ? ['pitch', 'air'] : [this.sel]).includes(l.id)) : all;
    const playing = tele[0] > 0.5 && Math.round(tele[13]) === app.callIdx, pos = playing ? tele[14] : null;
    // the LFO restarts with each note: follow its phase from the moment the voice started (or looped back)
    const now = performance.now() / 1000;
    if (playing && (!this.lastOn || tele[14] < this.lastPos - 0.2)) this.noteT = now;
    this.lastOn = playing; this.lastPos = tele[14];
    const { out, dur, n } = this.curves(call, v, lanes);

    // layout: a header line, the lanes, then (when a lane is picked) its sliders
    const padX = 10 * d, labW = Math.min(120 * d, W * 0.24), x0 = padX + labW, x1 = W - padX, pw = x1 - x0;
    const selLane = lanes.find((l) => l.id === this.sel);
    const ctlKeys = selLane ? selLane.knobs.filter((k) => app.knobs[k]) : [];
    const ctlH = this.sel ? Math.min(46 * d, (H - top - bot) * 0.26) : 0;
    const headH = 22 * d, lfoH = 30 * d;
    let y = top;
    ctx.textBaseline = 'middle';
    ctx.font = font(11); ctx.fillStyle = C.dim;
    ctx.fillText(`${call.name.toUpperCase()}  ·  ${dur.toFixed(2)} s`, padX, y + headH / 2);
    ctx.textAlign = 'right';
    ctx.fillText(this.sel ? (compact ? 'TAP THE LANE AGAIN FOR ALL' : 'DRAG A SLIDER · TAP LANE TO CLOSE') : playing ? 'PLAYING' : 'TAP A LANE TO TWEAK IT', x1, y + headH / 2);
    ctx.textAlign = 'left';
    y += headH;
    // the LFO: one strip showing its wave at the call's time scale, and where it is now
    const rate = v.lfo_rate || 5, lfoOn = (v.vibrato || 0) > 0.5 || (v.tremolo || 0) > 0.01;
    this.lane(ctx, 'LFO', `${rate.toFixed(1)} Hz${lfoOn ? '' : '  (off)'}`, '#cfc6b8', padX, y, labW, lfoH, d, font, this.sel === 'lfo');
    this.hits.push({ lane: 'lfo', x: 0, y, w: W, h: lfoH });
    ctx.strokeStyle = lfoOn ? 'rgba(207,198,184,.8)' : 'rgba(207,198,184,.25)'; ctx.lineWidth = 1.5 * d; ctx.beginPath();
    for (let k = 0; k <= 200; k++) { const t = dur * k / 200, xx = x0 + pw * k / 200, yy = y + lfoH / 2 - Math.sin(2 * Math.PI * rate * t) * lfoH * 0.32; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
    ctx.stroke();
    if (playing) {
      const t = now - this.noteT, ph = Math.sin(2 * Math.PI * rate * t);
      ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x0 + pw * Math.min(1, pos), y + lfoH / 2 - ph * lfoH * 0.32, 4 * d, 0, 6.283); ctx.fill();
    }
    y += lfoH;
    const laneH = Math.max(16 * d, (H - bot - y - ctlH - (this.sel ? 8 * d : 0)) / lanes.length);
    for (const l of lanes) {
      const arr = out[l.id], sel = this.sel === l.id;
      let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < n; i++) { const a = arr[i]; if (a < lo) lo = a; if (a > hi) hi = a; }
      // fixed ranges where the value has a natural scale, so moving a knob visibly moves the curve
      if (l.id === 'close' || l.id === 'tongue') { lo = 0; hi = 1; }
      if (l.id === 'beak') { lo = 0; hi = 1.25; }
      if (l.id === 'air') { lo = 0; hi = Math.max(hi, 1.6); }
      if (l.id === 'rough') { lo = 0; hi = Math.max(hi, 0.6); }
      if (l.log) { lo = Math.log2(Math.max(20, lo)); hi = Math.log2(Math.max(20, hi)); const mid = (lo + hi) / 2, sp = Math.max(hi - lo, 1); lo = mid - sp * 0.6; hi = mid + sp * 0.6; }
      const Y = (a) => { const q = ((l.log ? Math.log2(Math.max(20, a)) : a) - lo) / (hi - lo || 1); return y + laneH - 3 * d - Math.min(1, Math.max(0, q)) * (laneH - 6 * d); };
      const cur = playing ? arr[Math.min(n - 1, Math.round(pos * (n - 1)))] : null;
      const read = (a) => l.id === 'pitch' || l.id === 'throat' ? (a >= 1000 ? (a / 1000).toFixed(2) + ' kHz' : Math.round(a) + ' Hz') : a.toFixed(2);
      this.lane(ctx, l.name, cur !== null ? read(cur) : l.organ, l.col, padX, y, labW, laneH, d, font, sel);
      this.hits.push({ lane: l.id, x: 0, y, w: W, h: laneH });
      // the curve, filled underneath (only where the bird is singing)
      ctx.beginPath();
      let started = false;
      for (let i = 0; i < n; i++) {
        const xx = x0 + pw * i / (n - 1), yy = Y(arr[i]);
        if (call.p[i] < 5) { started = false; continue; }
        if (!started) { ctx.moveTo(xx, yy); started = true; } else ctx.lineTo(xx, yy);
      }
      ctx.strokeStyle = l.col; ctx.globalAlpha = sel || !this.sel ? 0.95 : 0.4; ctx.lineWidth = (sel ? 2.2 : 1.6) * d; ctx.stroke(); ctx.globalAlpha = 1;
      if (cur !== null) { ctx.fillStyle = l.col; ctx.beginPath(); ctx.arc(x0 + pw * pos, Y(cur), 4 * d, 0, 6.283); ctx.fill(); }
      y += laneH;
    }
    // time ticks + the playhead through every lane
    const yTop = top + headH, yBot = y;
    ctx.fillStyle = C.dim; ctx.font = font(9, 600); ctx.textBaseline = 'top';
    const step = dur > 4 ? 1 : dur > 1.6 ? 0.5 : 0.25;
    for (let t = step; t < dur - step * 0.3; t += step) { const xx = x0 + pw * t / dur; ctx.fillStyle = C.faint; ctx.fillRect(xx, yTop, d, yBot - yTop); }
    if (playing) { ctx.fillStyle = 'rgba(242,169,59,.8)'; ctx.fillRect(x0 + pw * pos - d, yTop, 2 * d, yBot - yTop); }
    // the picked lane's knobs, as sliders
    if (selLane || this.sel === 'lfo') {
      const keys = this.sel === 'lfo' ? LFO_KNOBS.filter((k) => app.knobs[k]) : ctlKeys;
      const cy = y + 6 * d, gap = 10 * d, sw = (W - 2 * padX - gap * (keys.length - 1)) / Math.max(1, keys.length);
      keys.forEach((key, i) => this.slider(ctx, key, padX + i * (sw + gap), cy, sw, ctlH || 40 * d, d, font));
    }
  }
  lane(ctx, name, sub, col, x, y, w, h, d, font, sel) {
    if (sel) { ctx.fillStyle = 'rgba(242,169,59,.08)'; ctx.fillRect(0, y, this.cv.width, h); }
    ctx.fillStyle = C.faint; ctx.fillRect(x, y + h - d, this.cv.width - 2 * x, d);
    ctx.fillStyle = col; ctx.fillRect(x, y + h * 0.2, 3 * d, h * 0.6);
    const big = h > 30 * d;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = font(big ? 12 : 10); ctx.fillStyle = C.cream;
    ctx.fillText(name, x + 8 * d, big ? y + h * 0.36 : y + h / 2);
    if (big) { ctx.font = font(9, 600); ctx.fillStyle = C.dim; ctx.fillText(sub, x + 8 * d, y + h * 0.7, w - 12 * d); }
  }
  slider(ctx, key, x, y, w, h, d, font) {
    const k = this.app.knobs[key]; if (!k) return;
    const bh = 8 * d, by = y + h * 0.62;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.font = font(10); ctx.fillStyle = C.cream;
    ctx.fillText(k.p.label, x, y + h * 0.22, w * 0.62);
    ctx.textAlign = 'right'; ctx.fillStyle = C.amber; const val = this.app.values[key]; ctx.fillText(k.p.unit === 'c' ? Math.round(val) + ' cents' : fmt(k.p, val), x + w, y + h * 0.22);
    ctx.textAlign = 'left';
    ctx.fillStyle = '#2a2622'; ctx.fillRect(x, by - bh / 2, w, bh);
    ctx.fillStyle = C.amber; ctx.fillRect(x, by - bh / 2, w * k.u, bh);
    if (k.birdU !== null) { ctx.fillStyle = C.cream; ctx.fillRect(x + w * k.birdU - d, by - bh, 2 * d, bh * 2); }
    ctx.beginPath(); ctx.arc(x + w * k.u, by, 7 * d, 0, 6.283); ctx.fillStyle = '#f1ece2'; ctx.fill();
    this.hits.unshift({ key, x, y, w, h });
  }
}
