// Every control in Carol, in one list, each with an ID that never changes:
//   bird.<key>     the bird panel's knobs (LUNGS, SYRINX ... PLAY, SHAPE, LFO)
//   fx.<name>      the effects (one set, shown in the bird panel, MORPH and SCENE)
//   morph.<name>   MORPH and its EXPERIMENT knobs
//   scene.<key>    the scene's knobs (scene.voice.<key> = BIRD VOICE, scene.xy.x / .y = the XY pad)
// MIDI learn links controllers to these IDs, project files store their values, and an AUv3 later gets
// its parameter list from here (addr() turns an ID into a fixed number).
import { Knob, toNorm, fromNorm } from './knob.js';

// CONTOUR's knob: 1x at 12 o'clock, 3x at the top (the same mapping as the MORPH panel)
const ctU = (c) => (c <= 1 ? c : 1 + (c - 1) / 2), ctV = (v) => (v <= 1 ? v : 1 + (v - 1) * 2);
const MORPH = [
  ['amount', 'MORPH', 0, 1, 0],
  ['oct', 'OCTAVE', -4, 2, 7],
  ['contour', 'CONTOUR', 0, 2, 0],
  ['scramble', 'SCRAMBLE', 0, 1, 0],
  ['wander', 'WANDER', 0, 1, 0],
  ['speed', 'SPEED', 0, 1, 0],
];

/** The ID for a knob key as the app names it (old MIDI links stored bare keys). */
export function pidOf(key) {
  if (!key || key.includes('.')) return key;
  if (key === 'morph') return 'morph.amount';
  if (key.startsWith('mx_')) return 'morph.' + (key === 'mx_wspeed' ? 'speed' : key.slice(3));
  if (key.startsWith('fx_')) return 'fx.' + key.slice(3);
  return 'bird.' + key;
}

export class Params {
  constructor(app) { this.app = app; this._list = null; }
  /** The whole list (built once: the knobs themselves never change, only which ones a bird shows). */
  get list() {
    if (this._list) return this._list;
    const app = this.app, out = [];
    for (const p of app.defs.params) {
      const fx = p.key.startsWith('fx_');
      out.push({ id: pidOf(p.key), label: p.label, group: fx ? 'FX' : 'BIRD · ' + (p.section || ''), p,
        steps: p.steps || app.stepsOf(p.key) || (p.stepLabels ? p.stepLabels.length : 0),
        get: () => app.values[p.key] ?? (app.bird ? app.birdValue(p) : p.default),
        set: (v) => app.setValue(p.key, v, true) });
    }
    for (const [k, label, min, max, steps] of MORPH) {
      const x = () => app.morphX;
      out.push({ id: 'morph.' + k, label, group: 'MORPH', p: { key: 'morph.' + k, min, max }, steps,
        get: () => k === 'amount' ? app.morphAmt || 0 : k === 'contour' ? ctU(x().contour) : k === 'speed' ? x().wspeed : x()[k],
        set: (v) => {
          if (k === 'amount') { app.morphAmt = v; app.sendMorph(); app.showEdited(); }
          else if (k === 'contour') app.setMorphX('contour', ctV(v));
          else app.setMorphX(k === 'speed' ? 'wspeed' : k, k === 'oct' ? Math.round(v) : v);
        } });
    }
    for (const d of app.scene.paramDefs()) {
      out.push({ id: 'scene.' + d.key, label: d.label, group: 'SCENE · ' + d.group, p: { key: 'scene.' + d.key, min: d.min, max: d.max }, steps: d.steps || 0,
        get: () => app.scene.getParam(d.key), set: (v) => app.scene.setParam(d.key, v), xy: d.key.startsWith('xy.') });
    }
    this._list = out; this._by = new Map(out.map((e) => [e.id, e]));
    return out;
  }
  get(id) { this.list; return this._by.get(pidOf(id)); }
  label(id) { const e = this.get(id); if (!e) return id; const g = e.group.replace(/^SCENE · /, 'SCENE '); return e.group.startsWith('BIRD') || g === e.label ? e.label : `${g} ${e.label}`; }
  value(id) { const e = this.get(id); return e ? e.get() : undefined; }
  /** The knobs on screen for an ID (one control can show in several places: the FX knobs do). */
  knobs(id) { return [...document.querySelectorAll(`.kn[data-pid="${CSS.escape(pidOf(id))}"]`)].map((el) => Knob.byEl.get(el)).filter(Boolean); }
  /** Set a control to a value, as if its knob had been turned, and move every knob that shows it. */
  set(id, v) {
    const e = this.get(id); if (!e || !Number.isFinite(v)) return;
    v = Math.min(Math.max(v, Math.min(e.p.min, e.p.max)), Math.max(e.p.min, e.p.max));
    e.set(v);
    for (const k of this.knobs(e.id)) k.setValue(v);
  }
  /** From a controller: 0..1 across the knob's own travel (its log or taper curve, its steps). */
  setU(id, u) {
    const e = this.get(id); if (!e) return;
    if (e.xy) { e.set(u); return; }
    const ks = this.knobs(e.id);
    if (ks.length) { ks[0].setU(u, true); ks[0].flash(); const v = ks[0].value; for (const k of ks.slice(1)) k.setValue(v); return; }
    let v = fromNorm(e.p, u);
    if (e.steps > 1) v = fromNorm(e.p, Math.round(Math.min(1, Math.max(0, u)) * (e.steps - 1)) / (e.steps - 1));
    this.set(e.id, v);
  }
  /** Every control's value now (the knobs a bird doesn't have keep their stored value). */
  snapshot() {
    const o = {};
    for (const e of this.list) { if (e.xy) continue; const v = e.get(); if (Number.isFinite(v)) o[e.id] = Math.round(v * 1e5) / 1e5; }
    return o;
  }
  /** A fixed 32-bit number for an ID (FNV-1a), for hosts that want numbers (AUv3 parameter addresses). */
  static addr(id) { let h = 0x811c9dc5; for (let i = 0; i < id.length; i++) { h ^= id.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h; }
  norm(id) { const e = this.get(id); return e ? toNorm(e.p, e.get()) : 0; }
}
