// XY pad: play the voice with a finger. Across and up move any two controls you pick (to start with SYRINX TENSION,
// mostly pitch, and AIR PRESSURE, louder and brighter). Touching it sings the current call if no key is held; letting
// go puts both back where they were. Hidden behind the play bar's XY button; its expand button fills the play area.
import { icon } from './icons.js';
import { paramSelect } from './xypad.js';
const DEFAULT = ['bird.tension', 'bird.pressure'];

export class XYPad {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('xy');
    this.cv = this.el.querySelector('canvas');
    this.ctx = this.cv.getContext('2d');
    this.touch = null; this.trail = [];
    this.el.querySelector('.xy-exp').onclick = () => this.expand(!document.body.classList.contains('xy-full'));
    this.el.querySelector('.xy-exp').innerHTML = icon('expand');
    try { const m = JSON.parse(localStorage.getItem('carol-xy-map')); this.ids = Array.isArray(m) && m.length === 2 ? m : [...DEFAULT]; } catch { this.ids = [...DEFAULT]; }
    this.map = document.createElement('div'); this.map.className = 'xy-map'; this.el.appendChild(this.map);
    const down = (e) => {
      e.preventDefault(); try { this.cv.setPointerCapture(e.pointerId); } catch {}
      const P = this.app.params;
      this.touch = { id: e.pointerId, saved: this.ids.map((id) => P.norm(id)), sang: false };
      if (this.app.held.size === 0) { this.app.press('xy', this.app.homeNote(), 0.85, true); this.touch.sang = true; }
      this.move(e);
    };
    const up = (e) => {
      if (!this.touch || e.pointerId !== this.touch.id) return;
      const t = this.touch; this.touch = null;
      if (t.sang) this.app.release('xy');
      this.ids.forEach((id, i) => this.app.params.setU(id, t.saved[i]));   // spring back
      this.draw();
    };
    this.cv.addEventListener('pointerdown', down);
    this.cv.addEventListener('pointermove', (e) => this.touch && e.pointerId === this.touch.id && this.move(e));
    this.cv.addEventListener('pointerup', up); this.cv.addEventListener('pointercancel', up);
    new ResizeObserver(() => this.size()).observe(this.el);
  }
  /** The two pickers (filled once the parameter list exists, i.e. after the first bird loads). */
  renderMap() {
    const P = this.app.params; if (!P || !this.app.bird) return;
    this.map.innerHTML = `<label>X ${paramSelect(P, this.ids[0], 'data-axis="0"')}</label><label>Y ${paramSelect(P, this.ids[1], 'data-axis="1"')}</label>`;
    this.map.querySelectorAll('select').forEach((s) => s.onchange = () => { this.ids[+s.dataset.axis] = s.value; try { localStorage.setItem('carol-xy-map', JSON.stringify(this.ids)); } catch {} this.draw(); });
  }
  /** Where a control sits (0..1) and where the bird has it (its knob's dot), for the cross. */
  at(i) { return this.app.params.norm(this.ids[i]); }
  birdAt(i) { const k = this.app.params.knobs(this.ids[i])[0]; return k && k.birdU != null ? k.birdU : null; }
  show(on) {
    if (on && this.app.playbar.tab !== 'keys') this.app.playbar.setTab('keys');
    if (on) { this.app.playbar.open(true); if (!this.map.firstChild) this.renderMap(); }
    document.body.classList.toggle('xy-on', on);
    if (!on) this.expand(false);
    document.getElementById('xyBtn').classList.toggle('on', on);
    try { localStorage.setItem('carol-xy', on ? '1' : '0'); } catch {}
    requestAnimationFrame(() => { this.size(); this.app.playbar.renderKeys(); });
  }
  expand(on) {
    document.body.classList.toggle('xy-full', on);
    this.el.querySelector('.xy-exp').innerHTML = icon(on ? 'shrink' : 'expand');
    requestAnimationFrame(() => { this.size(); this.app.playbar.renderKeys(); });
  }
  size() {
    const r = this.cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (r.width < 2) return;
    this.cv.width = r.width * d; this.cv.height = r.height * d; this.dpr = d; this.draw();
  }
  move(e) {
    const r = this.cv.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), y = Math.min(1, Math.max(0, 1 - (e.clientY - r.top) / r.height));
    const P = this.app.params; if (!P) return;
    P.setU(this.ids[0], x); P.setU(this.ids[1], y);
    this.trail.push([x, y, performance.now()]); if (this.trail.length > 40) this.trail.shift();
    this.draw();
  }
  draw() {
    const c = this.ctx, W = this.cv.width, H = this.cv.height, d = this.dpr || 1, P = this.app.params;
    if (!W || !P || !this.app.bird) return;
    c.clearRect(0, 0, W, H);
    c.strokeStyle = 'rgba(241,236,226,.08)'; c.lineWidth = d;
    for (let i = 1; i < 4; i++) { c.beginPath(); c.moveTo(W * i / 4, 0); c.lineTo(W * i / 4, H); c.moveTo(0, H * i / 4); c.lineTo(W, H * i / 4); c.stroke(); }
    c.font = `700 ${Math.round(10 * d)}px CarolLabel, sans-serif`; c.fillStyle = 'rgba(241,236,226,.45)';
    c.textBaseline = 'bottom'; c.fillText(P.label(this.ids[0]) + '  →', 8 * d, H - 6 * d);
    c.save(); c.translate(W - 8 * d, H - 8 * d); c.rotate(-Math.PI / 2); c.textBaseline = 'bottom'; c.fillText(P.label(this.ids[1]) + '  →', 0, 0); c.restore();
    // the bird's own settings: a quiet cross
    const b0 = this.birdAt(0), b1 = this.birdAt(1);
    if (b0 != null && b1 != null) {
      const bx = b0 * W, by = (1 - b1) * H;
      c.strokeStyle = 'rgba(242,169,59,.35)'; c.beginPath(); c.moveTo(bx - 8 * d, by); c.lineTo(bx + 8 * d, by); c.moveTo(bx, by - 8 * d); c.lineTo(bx, by + 8 * d); c.stroke();
    }
    // the finger and its trail
    const now = performance.now();
    this.trail = this.trail.filter((p) => now - p[2] < 900);
    this.trail.forEach((p, i) => { c.fillStyle = `rgba(242,169,59,${0.06 + 0.3 * i / this.trail.length})`; c.beginPath(); c.arc(p[0] * W, (1 - p[1]) * H, 5 * d, 0, 6.283); c.fill(); });
    const x = this.at(0) * W, y = (1 - this.at(1)) * H;
    c.fillStyle = this.touch ? '#f2a93b' : 'rgba(242,169,59,.5)';
    c.beginPath(); c.arc(x, y, (this.touch ? 13 : 8) * d, 0, 6.283); c.fill();
  }
}
