// XY pad (SCENE > EXPERIMENTAL): drag a finger to bend the whole flock, Kaoss-style.
// Each mode moves two scene settings at once; lifting the finger puts them back, unless HOLD is on.
// It only drives settings the scene already has (TAPE SPEED, TONE, FREEZE grains, TEMPO ECHO, BIRD VOICE),
// so nothing here makes sound by itself.

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;

// target: how to read and write one setting (v = the setting's own units)
function targets(sc) {
  const st = sc.st, audio = sc.app.audio;
  const speed = () => sc.birds.forEach((x) => audio.setParams({ speed: sc.speedOf() }, x.s));
  const voice = () => sc.birds.forEach((b) => sc.applyVoice(b));
  const knob = (key, v) => { const k = (sc.kns || []).find((q) => q.p.key === key && q.el.isConnected); if (k) k.setValue(v); };
  const T = {
    time: { get: () => st.time || 0, set: (v) => { st.time = v; speed(); knob('time', v); } },
    tone: { get: () => st.tone || 0, set: (v) => { st.tone = v; sc.setTone(); knob('tone', v); } },
    gpitch: { get: () => st.gpitch, set: (v) => { st.gpitch = v; sc.grainParams(); knob('gpitch', v); } },
    gsize: { get: () => st.gsize, set: (v) => { st.gsize = v; sc.grainParams(); knob('gsize', v); } },
    gscat: { get: () => st.gscat, set: (v) => { st.gscat = v; sc.grainParams(); knob('gscat', v); } },
    tension: { get: () => (st.voice || {}).tension || 0, set: (v) => { (st.voice ||= {}).tension = v; voice(); knob('tension', v); } },
    harsh: { get: () => (st.voice || {}).harsh || 0, set: (v) => { (st.voice ||= {}).harsh = v; voice(); knob('harsh', v); } },
    two: { get: () => (st.voice || {}).two || 0, set: (v) => { (st.voice ||= {}).two = v; voice(); knob('two', v); } },
  };
  // TEMPO ECHO's own delay line (not saved: it is only ever bent from here)
  const g = () => sc.g;
  T.etime = { get: () => (g() ? g().tdel.delayTime.value : 0.3), set: (v) => { if (g()) g().tdel.delayTime.setTargetAtTime(v, audio.ctx.currentTime, 0.04); } };
  T.efb = { get: () => (g() ? g().tfb.gain.value : 0.55), set: (v) => { if (g()) g().tfb.gain.setTargetAtTime(v, audio.ctx.currentTime, 0.03); } };
  // CUSTOM: any two controls in Carol, across their whole travel (0..1, like a MIDI controller)
  const P = sc.app.params, id = (a) => customIds(sc)[a];
  T.cx = { get: () => P.norm(id(0)), set: (u) => P.setU(id(0), u) };
  T.cy = { get: () => P.norm(id(1)), set: (u) => P.setU(id(1), u) };
  return T;
}

// mode: x / y = [target, value at 0, value at 1], axis names, and what touching does
export const XY_MODES = {
  tape: { name: 'TAPE', hint: 'speed  ×  tone', x: ['time', -1, 1], y: ['tone', -1, 1], xl: ['1/4×', '2×'], yl: ['DARK', 'BRIGHT'] },
  grain: { name: 'GRAIN', hint: 'touch freezes the flock', x: ['gpitch', -12, 12], y: ['gsize', 0.03, 1], y2: ['gscat', 0.05, 0.9], xl: ['−12', '+12'], yl: ['CRACKLE', 'WASH'], freeze: true },
  echo: { name: 'ECHO', hint: 'touch throws the flock into echo', x: ['etime', 0.02, 1.2], y: ['efb', 0.3, 0.96], xl: ['SHORT', 'LONG'], yl: ['ONCE', 'FOREVER'], echo: true },
  voice: { name: 'VOICE', hint: 'every bird\'s syrinx', x: ['tension', -1, 1], y: ['harsh', -0.4, 1], y2: ['two', -0.5, 1], xl: ['LOOSE', 'TIGHT'], yl: ['PURE', 'HARSH'] },
  custom: { name: 'CUSTOM', hint: 'your two controls', x: ['cx', 0, 1], y: ['cy', 0, 1], xl: ['', ''], yl: ['', ''] },
};
const CUSTOM_DEFAULT = ['fx.cut', 'fx.rmix'];   // filter across, reverb up: a Kaoss pad's first page
function customIds(sc) { const a = sc.st.xyCustom; return Array.isArray(a) && a.length === 2 ? a : CUSTOM_DEFAULT; }
/** A <select> of every control Carol has, grouped as on screen. */
export function paramSelect(params, cur, attrs = '') {
  const groups = new Map();
  for (const e of params.list) { if (e.xy) continue; if (!groups.has(e.group)) groups.set(e.group, []); groups.get(e.group).push(e); }
  return `<select ${attrs}>${[...groups].map(([g, es]) => `<optgroup label="${g}">${es.map((e) => `<option value="${e.id}"${e.id === cur ? ' selected' : ''}>${e.label}</option>`).join('')}</optgroup>`).join('')}</select>`;
}

export class XYPad {
  constructor(scene) { this.sc = scene; this.mode = scene.st.xyMode in XY_MODES ? scene.st.xyMode : 'tape'; this.hold = false; this.active = false; this.pos = null; this.trail = []; }
  html() {
    return `<div class="sc-xy"><div class="sc-xyhead"><span>XY</span>${Object.entries(XY_MODES).map(([k, m]) => `<button data-xy="${k}" class="${k === this.mode ? 'on' : ''}">${m.name}</button>`).join('')}
      <button class="sc-xyhold${this.hold ? ' on' : ''}" title="HOLD: lifting your finger leaves the sound where it is (tap HOLD again to let it go)"><i class="led"></i>HOLD</button></div>
      <div class="sc-xymap"><label>X ${paramSelect(this.sc.app.params, customIds(this.sc)[0], 'data-axis="0"')}</label><label>Y ${paramSelect(this.sc.app.params, customIds(this.sc)[1], 'data-axis="1"')}</label></div>
      <div class="sc-xypad"><canvas></canvas></div></div>`;
  }
  /** After the scene renders: wire the new elements and redraw. */
  wire(root) {
    this.el = root.querySelector('.sc-xy'); if (!this.el) return;
    this.cv = this.el.querySelector('canvas');
    this.el.querySelectorAll('[data-xy]').forEach((b) => b.onclick = () => this.setMode(b.dataset.xy));
    this.el.classList.toggle('custom', this.mode === 'custom');
    this.el.querySelectorAll('.sc-xymap select').forEach((s) => s.onchange = () => {
      if (this.active) this.release();
      const a = [...customIds(this.sc)]; a[+s.dataset.axis] = s.value; this.sc.st.xyCustom = a; this.sc.save(); this.draw();
    });
    const hb = this.el.querySelector('.sc-xyhold');
    hb.onclick = () => { this.hold = !this.hold; hb.classList.toggle('on', this.hold); if (!this.hold && this.active && !this.down) this.release(); };
    const pad = this.el.querySelector('.sc-xypad');
    pad.onpointerdown = (e) => {
      e.preventDefault();
      if (!this.sc.playing) { this.sc.start(); return; }   // first touch: the scene starts
      try { pad.setPointerCapture(e.pointerId); } catch {}
      this.down = e.pointerId; this.engage(); this.move(e);
    };
    pad.onpointermove = (e) => { if (this.down === e.pointerId) this.move(e); };
    pad.onpointerup = pad.onpointercancel = (e) => { if (this.down !== e.pointerId) return; this.down = null; if (!this.hold) this.release(); else this.sc.save(); this.draw(); };
    if (!this._ro) { this._ro = new ResizeObserver(() => this.draw()); }
    this._ro.disconnect(); this._ro.observe(pad);
    this.draw();
  }
  /** A MIDI controller moves one axis (0 = X, 1 = Y), 0..1. Like a finger: lets go 0.8 s after it stops (HOLD keeps it). */
  cc(axis, u) {
    if (!this.sc.playing) return;
    this.engage();
    const p = this.pos ? [...this.pos] : [0.5, 0.5]; p[axis] = clamp(u, 0, 1);
    this.pos = p; this.trail.push([p[0], p[1], performance.now()]); if (this.trail.length > 60) this.trail.shift();
    if (!this._raf) this._raf = requestAnimationFrame(() => { this._raf = 0; this.apply(); this.draw(); });
    clearTimeout(this._ccT);
    this._ccT = setTimeout(() => { if (this.down != null) return; if (!this.hold) this.release(); else this.sc.save(); this.draw(); }, 800);
  }
  setMode(k) {
    if (this.active) this.release();
    this.mode = k; this.sc.st.xyMode = k; this.sc.save();
    if (this.el) this.el.classList.toggle('custom', k === 'custom');
    this.el.querySelectorAll('[data-xy]').forEach((b) => b.classList.toggle('on', b.dataset.xy === k));
    this.pos = null; this.trail = []; this.draw();
  }
  engage() {
    if (this.active) return;
    const m = XY_MODES[this.mode], T = targets(this.sc);
    this.T = T; this.active = true;
    this.orig = {}; for (const a of [m.x, m.y, m.y2]) if (a) this.orig[a[0]] = T[a[0]].get();
    if (m.freeze && !this.sc.frozen) { this.sc.freeze(true); this.didFreeze = true; }
    if (m.echo && !this.sc.echoOn) { this.sc.throwFx(true); this.didEcho = true; }
  }
  move(e) {
    const r = this.cv.getBoundingClientRect();
    const x = clamp((e.clientX - r.left) / r.width, 0, 1), y = clamp(1 - (e.clientY - r.top) / r.height, 0, 1);
    this.pos = [x, y]; this.trail.push([x, y, performance.now()]); if (this.trail.length > 60) this.trail.shift();
    if (!this._raf) this._raf = requestAnimationFrame(() => { this._raf = 0; this.apply(); this.draw(); });
  }
  apply() {
    if (!this.active || !this.pos) return;
    const m = XY_MODES[this.mode], [x, y] = this.pos;
    this.T[m.x[0]].set(lerp(m.x[1], m.x[2], x));
    this.T[m.y[0]].set(lerp(m.y[1], m.y[2], y));
    if (m.y2) this.T[m.y2[0]].set(lerp(m.y2[1], m.y2[2], y));
  }
  /** Lift: everything back where it was (the echo's tail rings on). */
  release() {
    if (!this.active) return;
    this.active = false;
    for (const [k, v] of Object.entries(this.orig || {})) this.T[k].set(v);
    if (this.didFreeze) { this.sc.freeze(false); this.didFreeze = false; }
    if (this.didEcho) { this.sc.throwFx(false); this.didEcho = false; }
    this.pos = null; this.sc.save(); this.fade();
  }
  fade() { const step = () => { this.draw(); if (this.trail.some((p) => performance.now() - p[2] < 700)) requestAnimationFrame(step); else { this.trail = []; this.draw(); } }; requestAnimationFrame(step); }
  draw() {
    const cv = this.cv; if (!cv || !cv.isConnected) return;
    const r = cv.getBoundingClientRect(), d = devicePixelRatio || 1;
    if (!r.width) return;
    if (cv.width !== Math.round(r.width * d)) { cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d); }
    const c = cv.getContext('2d'), W = cv.width, H = cv.height, m = XY_MODES[this.mode];
    c.clearRect(0, 0, W, H);
    // grid
    c.strokeStyle = 'rgba(242,169,59,.08)'; c.lineWidth = d;
    for (let i = 1; i < 8; i++) { const gx = Math.round(W * i / 8) + 0.5, gy = Math.round(H * i / 8) + 0.5; c.beginPath(); c.moveTo(gx, 0); c.lineTo(gx, H); c.moveTo(0, gy); c.lineTo(W, gy); c.stroke(); }
    c.strokeStyle = 'rgba(242,169,59,.18)'; c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.moveTo(0, H / 2); c.lineTo(W, H / 2); c.stroke();
    // axis names
    c.font = `700 ${11 * d}px ${getComputedStyle(cv).fontFamily}`; c.fillStyle = 'rgba(242,169,59,.55)';
    if (this.mode === 'custom') { const P = this.sc.app.params, [ix, iy] = customIds(this.sc); m.xl = ['', P.label(ix) + '  →']; m.yl = ['', P.label(iy) + '  →']; }
    c.textBaseline = 'bottom'; c.textAlign = 'left'; c.fillText(m.xl[0], 8 * d, H - 6 * d); c.textAlign = 'right'; c.fillText(m.xl[1], W - 8 * d, H - 6 * d);
    c.save(); c.translate(14 * d, H - 30 * d); c.rotate(-Math.PI / 2); c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText(m.yl[0], 0, 0); c.restore();
    c.save(); c.translate(14 * d, 10 * d); c.rotate(-Math.PI / 2); c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillText(m.yl[1], 0, 0); c.restore();
    if (!this.active && !this.trail.length) {
      c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(242,169,59,.45)'; c.font = `700 ${13 * d}px ${getComputedStyle(cv).fontFamily}`;
      c.fillText(this.sc.playing ? m.hint.toUpperCase() : 'TOUCH TO PLAY', W / 2, H / 2 - 12 * d);
    }
    // trail + finger
    const now = performance.now();
    for (let i = 1; i < this.trail.length; i++) {
      const [x0, y0] = this.trail[i - 1], [x1, y1, t] = this.trail[i], a = clamp(1 - (now - t) / 700, 0, 1);
      if (a <= 0) continue;
      c.strokeStyle = `rgba(255,180,70,${0.6 * a})`; c.lineWidth = (2 + 6 * a) * d; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x0 * W, (1 - y0) * H); c.lineTo(x1 * W, (1 - y1) * H); c.stroke();
    }
    if (this.pos) {
      const [x, y] = this.pos, px = x * W, py = (1 - y) * H;
      const gr = c.createRadialGradient(px, py, 0, px, py, 46 * d); gr.addColorStop(0, 'rgba(255,190,90,.55)'); gr.addColorStop(1, 'rgba(255,170,60,0)');
      c.fillStyle = gr; c.beginPath(); c.arc(px, py, 46 * d, 0, Math.PI * 2); c.fill();
      c.fillStyle = '#ffcf80'; c.beginPath(); c.arc(px, py, 9 * d, 0, Math.PI * 2); c.fill();
    }
  }
}
