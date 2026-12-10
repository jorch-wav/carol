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
export const LFO_SHAPES = ['SINE', 'TRI', 'SAW UP', 'SAW DOWN', 'SQUARE', 'RANDOM', 'DRAWN'];
export const LFO_N = 32;
export const sineTable = () => Array.from({ length: LFO_N }, (_, i) => Math.sin(2 * Math.PI * i / LFO_N));
/** The LFO's value (-1..1) at time t * rate cycles, as the engine makes it (RANDOM: a made-up level per cycle). */
export function lfoAt(shape, cyc, table) {
  const ph = cyc - Math.floor(cyc);
  switch (shape) {
    case 1: return ph < 0.25 ? 4 * ph : ph < 0.75 ? 2 - 4 * ph : 4 * ph - 4;
    case 2: { const q = ph + 0.5; return 2 * (q - Math.floor(q)) - 1; }
    case 3: { const q = ph + 0.5; return 1 - 2 * (q - Math.floor(q)); }
    case 4: return ph < 0.5 ? 1 : -1;
    case 5: { const k = Math.floor(cyc), x = Math.sin(k * 12.9898 + 78.233) * 43758.5453; return 2 * (x - Math.floor(x)) - 1; }
    case 6: { const x = ph * LFO_N, i0 = Math.floor(x) % LFO_N, fr = x - Math.floor(x); return table[i0] * (1 - fr) + table[(i0 + 1) % LFO_N] * fr; }
    default: return Math.sin(2 * Math.PI * ph);
  }
}

/** The stretch SUSTAIN rocks through while a key is held (same rule as the engine's sustain_loop). */
const loopCache = new WeakMap();
function sustainLoop(call) {
  if (loopCache.has(call)) return loopCache.get(call);
  const p = call.p, n = p.length;
  let r;
  if (n < 4) r = [0, Math.max(1, n) - 1];
  else {
    const peak = Math.max(1e-6, ...p);
    let best = [0, 0], cur = null;
    for (let i = 0; i <= n; i++) {
      const loud = i < n && p[i] >= 0.4 * peak;
      if (loud && cur === null) cur = i;
      else if (!loud && cur !== null) { if (i - cur > best[1] - best[0]) best = [cur, i]; cur = null; }
    }
    const [a, b] = best, len = b - a;
    r = len < 3 ? [a, Math.max(b, a + 1) - 1] : [a + len * 0.2, a + len * 0.8];
  }
  loopCache.set(call, r);
  return r;
}

export class Motion {
  constructor(canvas, app) {
    this.cv = canvas; this.ctx = canvas.getContext('2d'); this.app = app;
    this.sel = null; this.drag = null; this.hits = []; this.noteT = 0; this.lastPos = 0; this.lastOn = false; this.trail = []; this.shown = null; this.shownT = 0;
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
    if (h.shape !== undefined) { this.setShape(h.shape); return; }
    if (h.draw) {
      // drawing on the LFO: start from the shape it has now, so a triangle (say) can be reshaped
      const sh = this.shape();
      if (sh !== 6) { this.app.setLfoTable(Array.from({ length: LFO_N }, (_, i) => lfoAt(sh, i / LFO_N + (sh === 5 ? Math.floor(i / 8) : 0), this.app.lfoTable))); this.setShape(6); }
      try { this.cv.setPointerCapture(e.pointerId); } catch {}
      this.drag = h; this.last = null; this.move(e); return;
    }
    if (h.lane !== undefined) { this.sel = this.sel === h.lane ? null : h.lane; return; }
    if (h.key) {
      try { this.cv.setPointerCapture(e.pointerId); } catch {}
      this.drag = h; this.move(e);
    }
  }
  shape() { return Math.round(this.app.values.lfo_shape || 0); }
  setShape(s) { const k = this.app.knobs.lfo_shape; if (k) k.setU(s / 6, true); }
  move(e) {
    const h = this.drag;
    if (h.draw) {
      const [x, y] = this.xy(e), t = this.app.lfoTable.slice();
      const i = Math.max(0, Math.min(LFO_N - 1, Math.round((x - h.x) / h.w * LFO_N))) % LFO_N;
      const val = Math.max(-1, Math.min(1, (h.y + h.h / 2 - y) / (h.h * 0.42)));
      // fill the points between the last one and this one, so a fast stroke leaves no gaps
      const [i0, v0] = this.last || [i, val], n = Math.abs(i - i0);
      for (let k = 0; k <= n; k++) { const j = i0 + Math.sign(i - i0) * k; t[j] = n ? v0 + (val - v0) * k / n : val; }
      this.last = [i, val];
      this.app.setLfoTable(t);
      return;
    }
    const k = this.app.knobs[h.key]; if (!k) return;
    const [x] = this.xy(e);
    k.setU(Math.min(1, Math.max(0, (x - h.x) / h.w)), true);
  }

  /** One call's curves, with the knobs and the LFO applied the way the engine applies them. */
  curves(call, v, lanes) {
    const n = call.f.length, ref = call.ref_hz, speed = v.speed || 1, dur = n * call.hop / speed;
    const mass = Math.pow(2, -(v.mass || 0) / 12), sweep = v.sweep ?? 1;
    const vib = (v.vibrato || 0) / 1200, trem = v.tremolo || 0, rate = v.lfo_rate || 5, shape = Math.round(v.lfo_shape || 0), tab = this.app.lfoTable;
    const pulse = 1 + 2.5 * (v.pulse || 0), birdBeak = this.app.knobs.beak && this.app.knobs.beak.birdU !== null ? this.birdVal('beak') : v.beak;
    const out = {}; for (const l of lanes) out[l.id] = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const t = i * call.hop / speed, lfo = lfoAt(shape, rate * t, tab);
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
    // follow the call that is actually sounding (RANDOM keys, pads, MIDI), and keep it up a moment after it ends
    const nowS = performance.now() / 1000, active = tele[0] > 0.5;
    if (active) { this.shown = Math.round(tele[13]); this.shownT = nowS; }
    const ci = this.shown !== null && nowS - this.shownT < 2.5 && app.bird.calls[this.shown] ? this.shown : app.callIdx;
    const call = app.bird && app.bird.calls[ci]; if (!call) return;
    const font = (px, w = 700) => `${w} ${Math.round(px * d)}px CarolLabel, sans-serif`;
    const small = W / d < 700 && !this.panel, top = (small ? 54 : 10) * d, bot = (small ? 52 : 10) * d;   // panel: under the bird, nothing on top
    const v = app.values, all = LANES.filter((l) => !l.need || app.knobs[l.need]);
    if (this.sel && this.sel !== 'lfo' && !all.some((l) => l.id === this.sel)) this.sel = null;
    // short panels (phones): a picked lane gets the room to itself (the LFO: the two lanes it moves)
    const compact = (H - top - bot) / d < 330;
    const lanes = compact && this.sel ? all.filter((l) => this.sel !== 'lfo' && l.id === this.sel) : all;   // phones: the LFO editor gets the panel
    const playing = active && Math.round(tele[13]) === ci, pos = playing ? tele[14] : null;
    const sustain = Math.round(v.mode ?? 3) === 3, held = app.held.size > 0;
    if (playing) this.trail.push([pos, nowS]);
    this.trail = this.trail.filter((t) => nowS - t[1] < 0.9);
    // the LFO restarts with each note: follow its phase from the moment the voice started (or looped back)
    const now = performance.now() / 1000;
    if (playing && (!this.lastOn || tele[14] < this.lastPos - 0.2)) this.noteT = now;
    this.lastOn = playing; this.lastPos = tele[14];
    const { out, dur, n } = this.curves(call, v, lanes);

    // layout: a header line, the lanes, then (when a lane is picked) its sliders
    const padX = 10 * d, labW = Math.min(120 * d, W * 0.24), x0 = padX + labW, x1 = W - padX, pw = x1 - x0;
    const selLane = lanes.find((l) => l.id === this.sel);
    const ctlKeys = selLane ? selLane.knobs.filter((k) => app.knobs[k]) : [];
    const lfoSel = this.sel === 'lfo', chipH = lfoSel ? 30 * d : 0;
    const ctlH = this.sel ? Math.min(46 * d, (H - top - bot) * 0.26) + chipH : 0;
    const headH = 22 * d, lfoH = lfoSel ? Math.max(56 * d, (H - top - bot) * (compact ? 0.3 : 0.24)) : 30 * d;
    const shape = Math.round(v.lfo_shape || 0), tab = app.lfoTable;
    let y = top;
    ctx.textBaseline = 'middle';
    ctx.font = font(11); ctx.fillStyle = C.dim;
    const head = `${call.name.toUpperCase()}  ·  ${dur.toFixed(2)} s`;
    ctx.fillText(head, padX, y + headH / 2);
    ctx.textAlign = 'right';
    // the hint on the right: the long one if it fits beside the call's name, else a short one, else none
    const room = x1 - padX - ctx.measureText(head).width - 16 * d;
    const hints = this.sel ? [compact ? 'TAP THE LANE AGAIN FOR ALL' : 'DRAG A SLIDER · TAP LANE TO CLOSE', 'TAP LANE TO CLOSE'] : playing && sustain && held ? ['HELD: ROCKING THROUGH THE SHADED PART', 'HELD'] : playing ? ['PLAYING'] : ['TAP A LANE TO TWEAK IT', 'TAP A LANE'];
    const hint = hints.find((t) => ctx.measureText(t).width <= room);
    if (hint) ctx.fillText(hint, x1, y + headH / 2);
    ctx.textAlign = 'left';
    y += headH;
    // the LFO: closed, a strip of its wave at the call's time scale; picked, ONE cycle, big, that you can draw on
    const rate = v.lfo_rate || 5, lfoOn = (v.vibrato || 0) > 0.5 || (v.tremolo || 0) > 0.01;
    this.lane(ctx, 'LFO', `${LFO_SHAPES[shape]} · ${rate.toFixed(1)} Hz${lfoOn ? '' : ' (off)'}`, '#cfc6b8', padX, y, labW, lfoH, d, font, lfoSel);
    this.hits.push({ lane: 'lfo', x: 0, y, w: W, h: lfoH });
    ctx.strokeStyle = lfoOn || lfoSel ? 'rgba(207,198,184,.85)' : 'rgba(207,198,184,.25)'; ctx.lineWidth = (lfoSel ? 2 : 1.5) * d; ctx.beginPath();
    const amp = lfoSel ? 0.42 : 0.32, mid = y + lfoH / 2;
    if (lfoSel) {
      ctx.fillStyle = C.faint; ctx.fillRect(x0, mid, pw, d);
      for (let k = 0; k <= 200; k++) { const xx = x0 + pw * k / 200, yy = mid - lfoAt(shape, k / 200.0001, tab) * lfoH * amp; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.stroke();
      if (shape === 6) for (let i = 0; i < 32; i++) { ctx.fillStyle = 'rgba(242,169,59,.6)'; ctx.fillRect(x0 + pw * i / 32 - 1.5 * d, mid - tab[i] * lfoH * amp - 1.5 * d, 3 * d, 3 * d); }
      ctx.font = font(9, 600); ctx.fillStyle = C.dim; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
      ctx.fillText(shape === 6 ? 'ONE CYCLE · DRAW WITH YOUR FINGER' : 'ONE CYCLE · DRAW ON IT TO MAKE YOUR OWN', x1, y + 3 * d); ctx.textAlign = 'left';
      if (playing) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x0 + pw * tele[19], mid - tele[18] * lfoH * amp, 5 * d, 0, 6.283); ctx.fill(); }
      this.hits.unshift({ draw: true, x: x0, y, w: pw, h: lfoH });
    } else {
      for (let k = 0; k <= 200; k++) { const t = dur * k / 200, xx = x0 + pw * k / 200, yy = mid - lfoAt(shape, rate * t, tab) * lfoH * amp; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); }
      ctx.stroke();
      if (playing) { ctx.fillStyle = C.amber; ctx.beginPath(); ctx.arc(x0 + pw * Math.min(1, pos), mid - tele[18] * lfoH * amp, 4 * d, 0, 6.283); ctx.fill(); }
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
      // readouts: the engine's live value where it reports one (so a key's pitch shows, not the call's own)
      const liveV = { pitch: tele[3], throat: tele[9], beak: tele[8], tongue: tele[16], close: tele[17] }[l.id];
      this.lane(ctx, l.name, cur !== null ? read(liveV > 0 ? liveV : cur) : l.organ, l.col, padX, y, labW, laneH, d, font, sel);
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
    const yTop = top + headH + (lfoSel ? lfoH : 0), yBot = y;
    ctx.fillStyle = C.dim; ctx.font = font(9, 600); ctx.textBaseline = 'top';
    const step = dur > 4 ? 1 : dur > 1.6 ? 0.5 : 0.25;
    for (let t = step; t < dur - step * 0.3; t += step) { const xx = x0 + pw * t / dur; ctx.fillStyle = C.faint; ctx.fillRect(xx, yTop, d, yBot - yTop); }
    // SUSTAIN: the stretch a held key rocks back and forth through
    if (sustain && yBot > yTop) {
      const [la, lb] = sustainLoop(call), xa = x0 + pw * la / (n - 1), xb = x0 + pw * lb / (n - 1);
      ctx.fillStyle = playing && held ? 'rgba(242,169,59,.12)' : 'rgba(242,169,59,.05)'; ctx.fillRect(xa, yTop, xb - xa, yBot - yTop);
      ctx.fillStyle = 'rgba(242,169,59,.35)'; ctx.fillRect(xa, yTop, d, yBot - yTop); ctx.fillRect(xb - d, yTop, d, yBot - yTop);
      ctx.font = font(8, 700); ctx.fillStyle = 'rgba(242,169,59,.7)'; ctx.textBaseline = 'top'; ctx.textAlign = 'center';
      if (xb - xa > 60 * d) ctx.fillText('HOLD', (xa + xb) / 2, yTop + 2 * d);
      ctx.textAlign = 'left';
    }
    // the playhead, with a short fading trail (a held key rocks it back and forth)
    for (const [tp, tt] of this.trail) { ctx.fillStyle = `rgba(242,169,59,${0.25 * (1 - (nowS - tt) / 0.9)})`; ctx.fillRect(x0 + pw * tp - d, yTop, 2 * d, yBot - yTop); }
    if (playing) { ctx.fillStyle = 'rgba(242,169,59,.9)'; ctx.fillRect(x0 + pw * pos - d, yTop, 2 * d, yBot - yTop); }
    // the picked lane's knobs, as sliders
    if (selLane || this.sel === 'lfo') {
      const keys = this.sel === 'lfo' ? LFO_KNOBS.filter((k) => app.knobs[k]) : ctlKeys;
      let cy = y + 6 * d;
      if (lfoSel) {   // the shapes, as a row of buttons
        const g = 4 * d, bw = (W - 2 * padX - g * (LFO_SHAPES.length - 1)) / LFO_SHAPES.length, bh = chipH - 6 * d;
        LFO_SHAPES.forEach((nm, i) => {
          const bx = padX + i * (bw + g), on = i === shape;
          ctx.fillStyle = on ? '#3d2b10' : '#201d1a'; ctx.fillRect(bx, cy, bw, bh);
          ctx.strokeStyle = on ? C.amber : 'rgba(241,236,226,.15)'; ctx.lineWidth = d; ctx.strokeRect(bx + d / 2, cy + d / 2, bw - d, bh - d);
          ctx.font = font(bw / d < 52 ? 8 : 10); ctx.fillStyle = on ? C.amber : C.cream; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(nm, bx + bw / 2, cy + bh / 2, bw - 4 * d);
          this.hits.unshift({ shape: i, x: bx, y: cy, w: bw, h: bh });
        });
        ctx.textAlign = 'left'; cy += chipH;
      }
      const gap = 10 * d, sw = (W - 2 * padX - gap * (keys.length - 1)) / Math.max(1, keys.length);
      keys.forEach((key, i) => this.slider(ctx, key, padX + i * (sw + gap), cy, sw, (ctlH - chipH) || 40 * d, d, font));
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
