// Tempo: one BPM for everything that keeps time (the FX delay, RPT, ARP, the scene's GRID and CHOIR chords).
// It can follow incoming MIDI clock or AudioView (the Pi's shared tempo), chosen in Settings.
// Shown as a small TEMPO button on the play bar: tap it for -, + and TAP.
import { icon } from './icons.js';
export const ARP_RATES = [['1/4', 1], ['1/8', 0.5], ['1/8T', 1 / 3], ['1/16', 0.25]];
export const ARP_MODES = [['up', 'UP'], ['down', 'DOWN'], ['updown', 'UP-DOWN'], ['random', 'RANDOM']];
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

export class Tempo {
  constructor(app) {
    this.app = app;
    const old = ls.get('carol-seq', null);   // the sequencer (removed 1 Dec 2026) kept the tempo before
    this.bpm = ls.get('carol-bpm', (old && old.bpm) || 100);
    this.taps = []; this.tickT = [];
    this.btn = document.getElementById('tempoBtn');
    this.pop = document.getElementById('tempoPop');
    this.btn.onclick = (e) => { e.stopPropagation(); this.open(this.pop.hidden); };
    document.addEventListener('pointerdown', (e) => { if (!this.pop.hidden && !e.target.closest('#tempoPop, #tempoBtn')) this.open(false); });
    setInterval(() => this.followAudioView(), 600);
    setInterval(() => this.clockOut(), 25);
    this.show();
  }
  sync() { return this.app.settings.sync; }
  set(b, quiet) {
    b = Math.max(30, Math.min(240, Math.round(b * 10) / 10));
    if (b === this.bpm) return;
    this.bpm = b; ls.set('carol-bpm', b);
    this.app.audio.fx && this.app.audio.fx.tempo(b);
    if (!quiet || !this.pop.hidden) this.show();
    else this.btn.querySelector('b').textContent = this.label();
  }
  label() { return this.bpm.toFixed(this.bpm % 1 ? 1 : 0); }
  tap() {
    const t = performance.now();
    this.taps = this.taps.filter((x) => t - x < 2500); this.taps.push(t);
    if (this.taps.length >= 2) { const d = (this.taps[this.taps.length - 1] - this.taps[0]) / (this.taps.length - 1); this.set(60000 / d); }
  }
  /** MIDI clock: 24 ticks a beat. Averages the last dozen ticks so the number is steady. */
  clockTick() {
    if (this.sync() !== 'midi') return;
    const t = performance.now(); this.tickT.push(t); if (this.tickT.length > 48) this.tickT.shift();
    if (this.tickT.length > 12) { const dt = (t - this.tickT[0]) / (this.tickT.length - 1); const b = 60000 / (dt * 24); if (Math.abs(b - this.bpm) > 0.5) this.set(b, true); }
  }
  /** AudioView's shared tempo (the Pi): follow its BPM. */
  async followAudioView() {
    if (this.sync() !== 'audioview') return;
    try { const t = await (await fetch('tempo', { cache: 'no-store' })).json(); if (t && Math.abs(t.bpm - this.bpm) > 0.05) this.set(t.bpm, true); } catch {}
  }
  /** MIDI clock out (Settings): 24 ticks a beat at Carol's tempo, scheduled a little ahead on the audio clock. */
  clockOut() {
    const m = this.app.midi, a = this.app.audio;
    if (!m || !m.s || !m.s.outClock || this.sync() === 'midi' || !a.ctx) { this.clkT = null; return; }
    const now = a.now, dt = 60 / this.bpm / 24;
    if (this.clkT == null || this.clkT < now) this.clkT = now + 0.05;
    while (this.clkT < now + 0.1) { m.clockOut(0xf8, this.clkT); this.clkT += dt; }
  }
  open(on) {
    this.pop.hidden = !on; this.btn.classList.toggle('on', on);
    if (!on) return;
    this.show();
    // float next to the button, inside the screen
    const r = this.btn.getBoundingClientRect(), w = this.pop.offsetWidth, h = this.pop.offsetHeight;
    this.pop.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px';
    this.pop.style.top = (r.top - h - 10 > 8 ? r.top - h - 10 : r.bottom + 10) + 'px';
  }
  show() {
    this.btn.innerHTML = `<span>TEMPO</span><b>${this.label()}</b>`;
    if (this.pop.hidden) return;
    const follow = this.sync() !== 'off';
    this.pop.innerHTML = `<h5>TEMPO</h5>
      <div class="tp-row"><button data-d="-1" aria-label="Slower">${icon('prev')}</button><b>${this.label()}</b><button data-d="1" aria-label="Faster">${icon('next')}</button></div>
      <button class="tp-tap">TAP</button>
      <small>${follow ? 'Following ' + (this.sync() === 'midi' ? 'MIDI clock' : 'AudioView') + ' (Settings)' : 'Sets the delay, RPT, ARP and the scene\'s GRID'}</small>`;
    this.pop.querySelectorAll('[data-d]').forEach((b) => b.onclick = () => this.set(this.bpm + Number(b.dataset.d)));
    this.pop.querySelector('.tp-tap').onclick = () => this.tap();
  }
}
