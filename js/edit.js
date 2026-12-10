// UNDO / REDO and A/B compare (iPad and Mac: top right; Cmd/Ctrl+Z and Shift+Cmd/Ctrl+Z on a keyboard).
// UNDO steps back through knob moves (a turn, a double-tap back to the bird, a wheel nudge), RANDOMISE and
// RESET TO BIRD. A and B are two versions of the sound (the bird, its knobs, the FX and MORPH): the first tap
// on B copies the sound into it, then each tap flips between them. The scene keeps its own saves.
import { icon } from './icons.js';
import { MX_NEUTRAL } from './morph.js';

const MAX = 100;
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

export class Edit {
  constructor(app) {
    this.app = app; this.done = []; this.undone = []; this.busy = false;
    this.ab = Object.assign({ active: 'A', A: null, B: null }, ls.get('carol-ab', {}));
    // knob moves come in as 'knobedit' events (knob.js) from any knob with an ID
    document.addEventListener('knobedit', (e) => {
      if (this.busy) return;
      const k = e.detail.knob, id = k.el.dataset.pid; if (!id || !app.params.get(id)) return;
      const v0 = k.valueAt(e.detail.u0), v1 = k.value;
      if (Math.abs(v0 - v1) < 1e-9) return;
      this.push({ label: app.params.label(id), items: [{ id, v0, v1 }] });
    });
  }
  /** The buttons (made once, put just before the MATCH badge). */
  mount(before) {
    const el = this.el = document.createElement('div'); el.className = 'edit-sw'; el.id = 'editSw';
    el.innerHTML = `<button data-e="undo" title="Undo (Cmd/Ctrl+Z)" aria-label="Undo">${icon('undo')}</button><button data-e="redo" title="Redo (Shift+Cmd/Ctrl+Z)" aria-label="Redo">${icon('redo')}</button>`
      + '<span class="ab"><button data-e="A" title="Sound A">A</button><button data-e="B" title="Sound B: the first tap copies this sound into B; then tap A and B to compare. Hold one to copy the sound you hear into it.">B</button></span>';
    before.parentElement.insertBefore(el, before);
    el.querySelector('[data-e="undo"]').onclick = () => this.undo();
    el.querySelector('[data-e="redo"]').onclick = () => this.redo();
    for (const s of ['A', 'B']) {
      const b = el.querySelector(`[data-e="${s}"]`); let t = 0, held = false;
      b.onpointerdown = () => { held = false; clearTimeout(t); t = setTimeout(() => { held = true; this.copyInto(s); }, 600); };
      b.onpointerup = b.onpointercancel = b.onpointerleave = () => clearTimeout(t);
      b.onclick = () => { if (!held) this.flip(s); };
    }
    this.show();
  }
  show() {
    if (!this.el) return;
    this.el.querySelector('[data-e="undo"]').disabled = !this.done.length;
    this.el.querySelector('[data-e="redo"]').disabled = !this.undone.length;
    this.el.querySelector('[data-e="undo"]').title = this.done.length ? `Undo ${this.done[this.done.length - 1].label} (Cmd/Ctrl+Z)` : 'Nothing to undo';
    this.el.querySelector('[data-e="redo"]').title = this.undone.length ? `Redo ${this.undone[this.undone.length - 1].label}` : 'Nothing to redo';
    for (const s of ['A', 'B']) { const b = this.el.querySelector(`[data-e="${s}"]`); b.classList.toggle('on', this.ab.active === s); b.classList.toggle('empty', !this.ab[s] && this.ab.active !== s); }
  }
  push(entry) {
    const last = this.done[this.done.length - 1];
    // the same knob again within a moment (wheel ticks, MIDI-free fiddling): one step
    if (last && last.items && entry.items && last.items.length === 1 && entry.items.length === 1 && last.items[0].id === entry.items[0].id && performance.now() - last.t < 1200) {
      last.items[0].v1 = entry.items[0].v1; last.t = performance.now();
    } else { entry.t = performance.now(); this.done.push(entry); if (this.done.length > MAX) this.done.shift(); }
    this.undone = []; this.show();
  }
  /** Several knobs at once (RANDOMISE): before / after values by ID. */
  group(label, before) {
    const items = [];
    for (const [id, v0] of Object.entries(before)) { const v1 = this.app.params.value(id); if (Number.isFinite(v1) && Math.abs(v1 - v0) > 1e-9) items.push({ id, v0, v1 }); }
    if (items.length) this.push({ label, items });
  }
  /** A big change (RESET TO BIRD): the whole state before it, put back whole. */
  whole(label, state, redo) { this.push({ label, state, redo }); }
  async undo() { const e = this.done.pop(); if (!e) return; await this.apply(e, true); this.undone.push(e); this.show(); this.app.toast('Undo: ' + e.label); }
  async redo() { const e = this.undone.pop(); if (!e) return; await this.apply(e, false); this.done.push(e); this.show(); this.app.toast('Redo: ' + e.label); }
  async apply(e, back) {
    this.busy = true;
    try {
      if (e.items) for (const it of (back ? [...e.items].reverse() : e.items)) this.app.params.set(it.id, back ? it.v0 : it.v1);
      else if (back) await this.app.setState(e.state);
      else if (e.redo) await e.redo();
    } finally { this.busy = false; }
  }
  /** A new bird: its knob steps no longer apply (the scene's and the FX's still do). */
  dropBird() { for (const e of this.done) if (e.items) e.items = e.items.filter((it) => !it.id.startsWith('bird.')); this.done = this.done.filter((e) => !e.items || e.items.length); this.undone = []; this.show(); }

  // ---------------------------------------------------------------- A / B
  /** The sound as it is now: the bird, its knobs, the FX and MORPH (not the scene). */
  sound() {
    const app = this.app, all = app.params.snapshot(), params = {};
    for (const [id, v] of Object.entries(all)) if (!id.startsWith('scene.')) params[id] = v;
    return { bird: app.bird.id, params, morph: { with: app.morphWith || null, x: { ...app.morphX } } };
  }
  async setSound(s) {
    const app = this.app;
    this.busy = true;
    try {
      if (s.bird !== app.bird.id) { if (!app.index.some((b) => b.id === s.bird)) return; await app.loadBird(s.bird); }
      const x = Object.assign({}, MX_NEUTRAL, s.morph && s.morph.x);
      for (const k of Object.keys(x)) if (String(app.morphX[k]) !== String(x[k])) app.setMorphX(k, x[k]);
      if (s.morph && s.morph.with && s.morph.with !== app.morphWith) app.morphInto(s.morph.with);
      for (const [id, v] of Object.entries(s.params || {})) { const now = app.params.value(id); if (!Number.isFinite(now) || Math.abs(now - v) > 1e-6) app.params.set(id, v); }
      for (const e of app.params.list) if (e.id.startsWith('morph.')) for (const k of app.params.knobs(e.id)) k.setValue(e.get());
      const rev = document.querySelector('.mo-rev'); if (rev) rev.classList.toggle('on', !!app.morphX.reverse);
      app.sendMorph(); app.showEdited();
    } finally { this.busy = false; }
  }
  save() { ls.set('carol-ab', this.ab); }
  async flip(s) {
    if (s === this.ab.active) { this.app.toast(`Playing ${s}`); return; }
    const cur = this.sound(), first = !this.ab[s];
    this.ab[this.ab.active] = cur;
    if (first) this.ab[s] = JSON.parse(JSON.stringify(cur));
    else await this.setSound(this.ab[s]);
    this.ab.active = s; this.save(); this.show();
    this.app.toast(first ? `${s} is a copy of ${s === 'A' ? 'B' : 'A'}: change it, then tap ${s === 'A' ? 'B' : 'A'} to compare` : `Playing ${s}`);
  }
  /** Hold A or B: the sound you hear goes into it (and it becomes the one you're on). */
  copyInto(s) {
    this.ab[s] = this.sound(); this.ab.active = s; this.save(); this.show();
    this.app.toast(`This sound copied into ${s}`);
  }
}
