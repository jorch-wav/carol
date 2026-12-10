// Carol AudioWorklet: runs the Rust engine (WebAssembly) on the audio thread.
// Slot 0 is the bird on screen; more slots (one engine each) let the scene's birds
// sing several birds at once. Messages may carry `at` (AudioContext time) to land on the beat.
class CarolProcessor extends AudioWorkletProcessor {
  constructor(opts) {
    super();
    this.module = opts.processorOptions.module;
    this.slots = [this.instance()];
    this.queue = [];
    this.n = 0;
    this.port.onmessage = (e) => { try { this.post(e.data); } catch (err) { this.port.postMessage({ err: String(err && err.message || err) }); } };
  }
  instance() {
    const w = new WebAssembly.Instance(this.module, { env: { carol_progress() {} } }).exports;
    w.carol_init(sampleRate);
    // scene birds (bus 1) go to their own outputs: dry (1) and echo send (2) through the FX, or dry (3) and echo
    // send (4) past them (a bird's FX button off), with a level and an air-absorption low-pass for distance;
    // everything else is the main output (0)
    return { w, active: true, pan: 0, pg: 0, bus: 0, gain: 1, g: 1, send: 0, sd: 0, a: 0, z1: 0, z2: 0, peak: 0, held: 0, quietAt: 0, nofx: false };
  }
  slot(s) {
    s = s || 0;
    while (this.slots.length <= s) this.slots.push(null);
    if (!this.slots[s]) this.slots[s] = this.instance();
    return this.slots[s];
  }
  post(m) {
    if (Array.isArray(m)) { for (const x of m) this.post(x); return; }
    if (m.at !== undefined && m.at > currentTime) { this.queue.push(m); this.queue.sort((a, b) => a.at - b.at); return; }
    this.msg(m);
  }
  f32(w, k, arr) {
    const p = w.carol_scratch(k, arr.length);
    new Float32Array(w.memory.buffer, p, arr.length).set(arr);
  }
  msg(m) {
    if (m.t === 'scope') { this.scopeOn = m.on; return; }
    if (m.t === 'unqueue') { this.queue = this.queue.filter((q) => q.tag !== m.tag); return; }
    if (m.t === 'free') { if (m.s > 0 && this.slots[m.s]) this.slots[m.s] = null; return; }
    if (m.t === 'pan') { const sl = this.slots[m.s || 0]; if (sl) sl.pan = Math.max(-1, Math.min(1, m.v)); return; }
    // a scene bird's place: level, low-pass (Hz; 0 = open) and echo send
    if (m.t === 'space') {
      const sl = this.slots[m.s || 0]; if (!sl) return;
      sl.bus = 1; sl.gain = m.gain; sl.send = m.send; sl.nofx = !!m.nofx;
      sl.a = m.lp > 0 && m.lp < 0.45 * sampleRate ? Math.exp(-2 * Math.PI * m.lp / sampleRate) : 0;
      return;
    }
    if (m.t === 'levels') { this.levelsOn = m.on; return; }
    if (m.t === 'ping') { this.port.postMessage({ pong: m.id, ct: currentTime }); return; }   // ?diag=1 timing meter
    if (m.t === 'prof') { this.prof = m.on ? { busy: 0, t0: Date.now(), last: Date.now() } : null; return; }
    // only loading a bird ('body') creates a slot; anything else for a missing slot is dropped
    if (m.t !== 'body' && m.s > 0 && !this.slots[m.s]) return;
    const sl = this.slot(m.s), w = sl.w;
    sl.active = true;
    switch (m.t) {
      case 'body': w.carol_set_body(m.v); break;
      case 'maxv': w.carol_set_max_voices(m.v); break;
      case 'param': w.carol_set_param(m.i, m.v); break;
      case 'params': for (const [i, v] of m.v) w.carol_set_param(i, v); break;
      case 'fit': w.carol_set_fit(m.tension, m.pressure); break;
      case 'fitsnap': w.carol_snapshot_fit(); break;
      case 'calls':
        sl.callQ = null;   // a new bird: drop any MORPH blend still waiting
        w.carol_clear_calls();
        for (const c of m.v) {
          this.f32(w, 0, c.f); this.f32(w, 1, c.p); this.f32(w, 2, c.n); this.f32(w, 3, c.g); this.f32(w, 4, c.m); this.f32(w, 5, c.c);
          w.carol_add_call(c.f.length, c.hop, c.ref_hz);
        }
        break;
      case 'setcalls':
        // MORPH re-blends the song often (WANDER): copying every call in one go here would stall the audio thread, so
        // they queue and go in two per block (a newer blend replaces whatever is still waiting)
        sl.callQ = m.v.map((c, i) => [i, c]);
        break;
      case 'lfotab': this.f32(w, 0, m.v); w.carol_set_lfo_table(m.v.length); break;
      case 'on': w.carol_note_on(m.id, m.call, m.note, m.vel); sl.held++; break;
      case 'off': w.carol_note_off(m.id); sl.held = Math.max(0, sl.held - 1); sl.quietAt = currentTime + 4; break;
      case 'alloff': w.carol_all_off(); sl.held = 0; sl.quietAt = currentTime + 4; break;
    }
  }
  process(_in, outputs) {
    const t0 = this.prof ? Date.now() : 0;
    const out = outputs[0], dry = outputs[1], wet = outputs[2], dry2 = outputs[3], wet2 = outputs[4];
    const n = out[0].length;
    // events due before the end of this block
    const end = currentTime + n / sampleRate;
    while (this.queue.length && this.queue[0].at < end) this.msg(this.queue.shift());
    const L = out[0], R = out[1] || out[0];
    L.fill(0); if (R !== L) R.fill(0);
    const DL = dry && dry[0], DR = dry && (dry[1] || dry[0]), WL = wet && wet[0], WR = wet && (wet[1] || wet[0]);
    const NL = dry2 && dry2[0], NR = dry2 && (dry2[1] || dry2[0]), VL = wet2 && wet2[0], VR = wet2 && (wet2[1] || wet2[0]);
    if (DL) { DL.fill(0); DR.fill(0); WL.fill(0); WR.fill(0); }
    if (NL) { NL.fill(0); NR.fill(0); VL.fill(0); VR.fill(0); }
    for (let s = 0; s < this.slots.length; s++) {
      const sl = this.slots[s]; if (!sl) continue;
      // a scene bird with no call sounding (and its release tail long gone) is silent: skip its engine
      if (s > 0 && sl.bus === 1 && sl.held === 0 && currentTime > sl.quietAt) continue;
      let w = sl.w, p;
      if (sl.callQ && sl.callQ.length) for (let k = 0; k < 2 && sl.callQ.length; k++) {
        const [i, c] = sl.callQ.shift();
        this.f32(w, 0, c.f); this.f32(w, 1, c.p); this.f32(w, 2, c.n); this.f32(w, 3, c.g); this.f32(w, 4, c.m); this.f32(w, 5, c.c);
        w.carol_set_call(i, c.f.length, c.hop, c.ref_hz);
      }
      // one engine failing (a trap in the wasm) must not silence everything: give that slot a fresh engine, tell the
      // page (it loads the bird again) and carry on with the others
      try { p = w.carol_process(n); } catch (err) {
        try { sl.w = this.instance().w; } catch { this.slots[s] = null; }
        this.port.postMessage({ dead: s, err: String(err && err.message || err) });
        continue;
      }
      const buf = new Float32Array(w.memory.buffer, p, n);
      if (sl.bus === 1 && DL) {
        // a scene bird: distance low-pass (two one-poles), level and send glide over the block (no zipper)
        const a = sl.a, b = 1 - a, g0 = sl.g, g1 = sl.gain, s0 = sl.sd, s1 = sl.send;
        // pan glides across the block too (a jump would tick)
        const p0 = sl.pg, p1 = sl.pan, l0 = Math.min(1, 1 - p0), r0 = Math.min(1, 1 + p0), dl = Math.min(1, 1 - p1) - l0, dr = Math.min(1, 1 + p1) - r0;
        sl.pg = p1;
        let z1 = sl.z1, z2 = sl.z2, pk = sl.peak;
        const nf = sl.nofx && NL, oL = nf ? NL : DL, oR = nf ? NR : DR, eL = nf ? VL : WL, eR = nf ? VR : WR;
        for (let i = 0; i < n; i++) {
          let x = buf[i];
          if (a) { z1 = b * x + a * z1; z2 = b * z1 + a * z2; x = z2; }
          const t = i / n, g = g0 + (g1 - g0) * t, sd = s0 + (s1 - s0) * t, gl = l0 + dl * t, gr = r0 + dr * t;
          const y = x * g;
          oL[i] += y * gl; oR[i] += y * gr; eL[i] += x * sd * gl; eR[i] += x * sd * gr;
          const ay = y < 0 ? -y : y; if (ay > pk) pk = ay;
        }
        sl.z1 = z1; sl.z2 = z2; sl.g = g1; sl.sd = s1; sl.peak = pk;
        continue;
      }
      if (R === L) { for (let i = 0; i < n; i++) L[i] += buf[i]; continue; }
      // balance: the centre stays at full level on both sides (slot 0, the bird on screen, is never panned)
      const gl = Math.min(1, 1 - sl.pan), gr = Math.min(1, 1 + sl.pan);
      for (let i = 0; i < n; i++) { L[i] += buf[i] * gl; R[i] += buf[i] * gr; }
    }
    // how loud each scene bird is right now (its icon pulses on the scene map)
    if (this.levelsOn && this.n % 4 === 0) {
      const lv = new Float32Array(this.slots.length);
      for (let s = 0; s < this.slots.length; s++) { const sl = this.slots[s]; if (sl && sl.bus === 1) { lv[s] = sl.peak; sl.peak = 0; } }
      this.port.postMessage({ lv });
    }
    for (let c = 2; c < out.length; c++) out[c].set(L);
    if (++this.n % 6 === 0 && this.slots[0]) {
      const w0 = this.slots[0].w, t = w0.carol_telemetry();
      this.port.postMessage(new Float32Array(w0.memory.buffer, t, 20).slice());
      // the WAVE view's scope: the loudest voice at each stage (only while that view is open)
      if (this.scopeOn && this.n % 12 === 0) {
        const n = w0.carol_scope_n(), p = w0.carol_scope();
        this.port.postMessage({ scope: new Float32Array(w0.memory.buffer, p, 5 * n).slice(), n });
      }
    }
    // test hook: how much of the audio thread's time the engines take (Date.now is coarse, but its errors average out)
    if (this.prof) {
      const now = Date.now(); this.prof.busy += now - t0;
      if (now - this.prof.t0 > 1000) { this.port.postMessage({ load: this.prof.busy / (now - this.prof.t0) }); this.prof.busy = 0; this.prof.t0 = now; }
    }
    return true;
  }
}
registerProcessor('carol', CarolProcessor);

// FREEZE: a granular cloud over the scene's last 4 seconds. While not frozen it only records (a copy per block);
// frozen, it plays short windowed grains read from that buffer around its loudest moment: SIZE (grain length),
// DENSITY (grains a second), PITCH (playback rate) and SCATTER (how far from that moment, and how wide in stereo).
// Plain buffer reads, no bird engines, so it costs very little.
class GrainProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.n = Math.round(sampleRate * 4); this.L = new Float32Array(this.n); this.R = new Float32Array(this.n);
    this.w = 0; this.frozen = false; this.grains = []; this.acc = 0; this.fade = 0;
    this.p = { size: 0.4, density: 0.5, pitch: 0, scatter: 0.3, reverse: false };
    this.port.onmessage = (e) => {
      const m = e.data;
      if (m.p) Object.assign(this.p, m.p);
      if (m.freeze === true && !this.frozen) { this.frozen = true; this.centre = this.loudest(); this.acc = 1; }
      if (m.freeze === false) this.frozen = false;
    };
  }
  /** The loudest 50 ms in the buffer: the cloud grows from there, so a freeze never lands on silence. */
  loudest() {
    const win = Math.round(sampleRate * 0.05); let best = -1, bi = 0;
    for (let s = 0; s + win <= this.n; s += win) {
      let e = 0; for (let i = s; i < s + win; i += 4) { const x = this.L[i], y = this.R[i]; e += x * x + y * y; }
      if (e > best) { best = e; bi = s; }
    }
    return bi + win / 2;
  }
  process(inputs, outputs) {
    const inp = inputs[0], out = outputs[0], OL = out[0], OR = out[1] || out[0], k = OL.length, n = this.n;
    if (!this.frozen && inp && inp.length) {   // record
      const IL = inp[0], IR = inp[1] || inp[0];
      for (let i = 0; i < k; i++) { this.L[this.w] = IL[i]; this.R[this.w] = IR[i]; if (++this.w === n) this.w = 0; }
    }
    OL.fill(0); if (OR !== OL) OR.fill(0);
    if (!this.frozen && !this.grains.length) return true;
    const p = this.p;
    if (this.frozen) {   // new grains
      const rate = 2 + p.density * 58, len = Math.round(sampleRate * 0.02 * Math.pow(25, p.size));
      this.acc += rate * k / sampleRate;
      const overlap = Math.max(1, rate * len / sampleRate), amp = 0.8 / Math.sqrt(overlap);
      while (this.acc >= 1 && this.grains.length < 48) {
        this.acc -= 1;
        const pos = this.centre + (Math.random() * 2 - 1) * p.scatter * n * 0.5 - len / 2;
        const pan = (Math.random() * 2 - 1) * p.scatter;
        const st = Math.pow(2, p.pitch / 12) * (1 + (Math.random() - 0.5) * 0.01 * p.scatter);
        // REVERSE: each grain reads backwards, from its far end
        let p0 = p.reverse ? pos + len * st : pos;
        // keep clear of the seam where the newest sound meets the oldest (crossing it would click)
        const span = len * st + 2, lo = p.reverse ? p0 - span : p0, gap = ((this.w - lo) % n + n) % n;
        if (gap < span) p0 -= span - gap + 1;
        this.grains.push({ t: 0, len, pos: ((p0 % n) + n) % n, step: p.reverse ? -st : st, gl: amp * Math.min(1, 1 - pan), gr: amp * Math.min(1, 1 + pan) });
      }
      if (this.acc > 1) this.acc = 1;
    }
    const target = this.frozen ? 1 : 0;
    for (let gi = this.grains.length - 1; gi >= 0; gi--) {
      const g = this.grains[gi], L = this.L, R = this.R, len = g.len;
      for (let i = 0; i < k && g.t < len; i++, g.t++) {
        const wdw = 0.5 - 0.5 * Math.cos(6.283185307 * g.t / len);
        let x = g.pos + g.t * g.step; x -= Math.floor(x / n) * n;
        const i0 = x | 0, fr = x - i0, i1 = i0 + 1 === n ? 0 : i0 + 1;
        const l = L[i0] + (L[i1] - L[i0]) * fr, r = R[i0] + (R[i1] - R[i0]) * fr;
        OL[i] += l * wdw * g.gl; if (OR !== OL) OR[i] += r * wdw * g.gr;
      }
      if (g.t >= len) this.grains.splice(gi, 1);
    }
    // fade the cloud in and out over ~60 ms
    for (let i = 0; i < k; i++) { this.fade += (target - this.fade) * 0.0005; OL[i] *= this.fade; if (OR !== OL) OR[i] *= this.fade; }
    return true;
  }
}
registerProcessor('carol-grain', GrainProcessor);

// Recorder tap (after the effects): while on, sends the stereo output to the page in 4096-frame blocks.
class RecProcessor extends AudioWorkletProcessor {
  constructor() {
    super(); this.on = false; this.l = new Float32Array(4096); this.r = new Float32Array(4096); this.k = 0;
    this.port.onmessage = (e) => { this.on = e.data.on; if (!this.on) this.flush(); };
  }
  flush() { if (this.k) { this.port.postMessage([this.l.slice(0, this.k), this.r.slice(0, this.k)]); this.k = 0; } }
  process(inputs) {
    const inp = inputs[0];
    if (!this.on || !inp || !inp.length) return true;
    const L = inp[0], R = inp[1] || inp[0];
    for (let i = 0; i < L.length; i++) {
      this.l[this.k] = L[i]; this.r[this.k] = R[i];
      if (++this.k === 4096) this.flush();
    }
    return true;
  }
}
registerProcessor('carol-rec', RecProcessor);

// Reverb that runs here, on the real-time audio thread: early reflections (a multi-tap delay) and a late tail from an
// 8-line feedback delay network (Hadamard mixing, a low-pass in each line so highs die first). It replaces the
// browser's ConvolverNode, whose long impulses are partly computed on ordinary-priority helper threads: on a busy
// Pi those fall behind and crackle. Messages: { rt60 (s), damp (0..1), size (line lengths), early: [[t s, gain]...] }.
// gain matches the loudness of the normalised convolution reverbs it replaced. Silent in for a while: it stops computing.
// The reverb itself now runs in the Rust engine (engine/core/src/verb.rs) when the node is given the module; this
// JavaScript version is kept as the fallback (and as the reference the Rust one is checked against).
let VERB_WASM = null;   // one instance shared by every reverb on this audio thread
class VerbProcessor extends AudioWorkletProcessor {
  constructor(opts) {
    super();
    const mod = opts && opts.processorOptions && opts.processorOptions.module;
    if (mod && !(opts.processorOptions.js)) {
      try {
        if (!VERB_WASM) VERB_WASM = new WebAssembly.Instance(mod, { env: { carol_progress() {} } }).exports;
        if (VERB_WASM.carol_verb_new) { this.rw = VERB_WASM; this.h = this.rw.carol_verb_new(sampleRate); }
      } catch (err) { this.rw = null; }
    }
    if (this.rw) { this.set({ rt60: 1.5, damp: 0.5, size: 1, early: [] }); this.port.onmessage = (e) => this.set(e.data); return; }
    const base = [1031, 1327, 1523, 1777, 1949, 2131, 2381, 2617];
    this.base = base; this.N = 8; this.maxLen = 4096 * 4;
    this.lines = base.map(() => new Float32Array(this.maxLen)); this.w = 0; this.z = new Float32Array(8);
    this.eL = new Float32Array(Math.ceil(sampleRate * 1.6)); this.eR = new Float32Array(this.eL.length); this.ew = 0;
    this.quiet = 0; this.v = new Float32Array(8);
    this.set({ rt60: 1.5, damp: 0.5, size: 1, early: [] });
    this.port.onmessage = (e) => this.set(e.data);
  }
  set(m) {
    this.p = Object.assign(this.p || {}, m);
    const p = this.p, sr = sampleRate;
    if (this.rw) {
      const w = this.rw, h = this.h;
      w.carol_verb_set(h, p.rt60, p.damp, p.size, p.gain ?? 1);
      if (m.early) { w.carol_verb_clear_taps(h); for (const [t, g] of p.early || []) w.carol_verb_add_tap(h, t, g); }
      return;
    }
    this.len = this.base.map((b) => Math.min(this.maxLen - 1, Math.round(b * p.size * sr / 48000)));
    this.fb = this.len.map((L) => Math.pow(10, -3 * L / (Math.max(0.1, p.rt60) * sr)));
    this.damp = Math.min(0.95, Math.max(0, p.damp));
    this.taps = (p.early || []).map(([t, g], i) => ({ dL: Math.min(this.eL.length - 1, Math.round(t * sr)), dR: Math.min(this.eL.length - 1, Math.round(t * 1.07 * sr)), g, x: i % 2 ? -1 : 1 }));
    this.hold = Math.round((p.rt60 + 1.6) * sr); this.gain = p.gain ?? 1;
  }
  process(inputs, outputs) {
    const inp = inputs[0], out = outputs[0], OL = out[0], OR = out[1] || out[0], k = OL.length;
    const IL = inp && inp[0], IR = inp && (inp[1] || inp[0]);
    if (this.rw) {
      const w = this.rw, p = w.carol_verb_buf(this.h, k);   // (may grow memory: views remade only when it moved)
      if (this.vb !== w.memory.buffer || this.vp !== p || this.vk !== k) { this.vb = w.memory.buffer; this.vp = p; this.vk = k; this.vL = new Float32Array(this.vb, p, k); this.vR = new Float32Array(this.vb, p + 4 * k, k); }
      const L = this.vL, R = this.vR;
      if (IL) { L.set(IL); R.set(IR); }
      w.carol_verb_process(this.h, k, IL ? 1 : 0);
      OL.set(L); if (OR !== OL) OR.set(R);
      return true;
    }
    let energy = 0;
    if (IL) for (let i = 0; i < k; i += 8) energy += IL[i] * IL[i] + IR[i] * IR[i];
    if (energy > 1e-10) this.quiet = 0; else this.quiet += k;
    if (this.quiet > this.hold) { OL.fill(0); if (OR !== OL) OR.fill(0); return true; }
    const lines = this.lines, len = this.len, fb = this.fb, d = this.damp, z = this.z, M = this.maxLen, s8 = 0.35355339;
    const eL = this.eL, eR = this.eR, E = eL.length, taps = this.taps;
    const v = this.v;
    for (let i = 0; i < k; i++) {
      const xl = IL ? IL[i] : 0, xr = IR ? IR[i] : 0;
      eL[this.ew] = xl; eR[this.ew] = xr;
      // early reflections
      let el = 0, er = 0;
      for (const t of taps) { const a = this.ew - t.dL, b = this.ew - t.dR; el += eL[a < 0 ? a + E : a] * t.g; er += eR[b < 0 ? b + E : b] * t.g * t.x; }
      if (++this.ew === E) this.ew = 0;
      // late tail: read each line, damp, then mix (fast 8-point Hadamard) and write back with the input
      for (let j = 0; j < 8; j++) { let r = this.w - len[j]; if (r < 0) r += M; const y = lines[j][r]; z[j] = y + d * (z[j] - y); v[j] = z[j] * fb[j]; }
      for (let h = 1; h < 8; h <<= 1) for (let a = 0; a < 8; a += h << 1) for (let b = a; b < a + h; b++) { const x = v[b], y = v[b + h]; v[b] = x + y; v[b + h] = x - y; }
      const inL = xl * 0.6, inR = xr * 0.6;
      for (let j = 0; j < 8; j++) lines[j][this.w] = v[j] * s8 + (j & 1 ? inR : inL);
      if (++this.w === M) this.w = 0;
      OL[i] = (el + (z[0] + z[2] + z[4] + z[6]) * 0.5) * this.gain;
      if (OR !== OL) OR[i] = (er + (z[1] + z[3] + z[5] + z[7]) * 0.5) * this.gain;
    }
    // never carry a bad sample around the loop forever: if anything went non-finite, clear the reverb
    if (!Number.isFinite(OL[k - 1]) || !Number.isFinite(z[0])) { for (const l of lines) l.fill(0); z.fill(0); eL.fill(0); eR.fill(0); OL.fill(0); if (OR !== OL) OR.fill(0); }
    return true;
  }
}
registerProcessor('carol-verb', VerbProcessor);

// AMBIENCE > SYNTH > COMB: a tuned feedback comb that turns noise into pitched, ringing tones (wind into a drone,
// rain into metal). One delay per channel, a one-pole low-pass in the loop (DAMP), a soft clip in the loop so it can
// never run away, and the wet level scaled so RING doesn't simply get louder. Messages: { f (Hz), fb (0..0.97), mix }.
class CombProcessor extends AudioWorkletProcessor {
  constructor() {
    super();
    this.n = 8192; this.buf = [new Float32Array(this.n), new Float32Array(this.n)]; this.w = 0; this.lp = [0, 0];
    this.f = 110; this.fb = 0.8; this.mix = 0; this.damp = 0.35;
    this.port.onmessage = (e) => { const m = e.data; if (m.f) this.f = Math.max(30, Math.min(4000, m.f)); if (m.fb !== undefined) this.fb = Math.max(0, Math.min(0.97, m.fb)); if (m.mix !== undefined) this.mix = Math.max(0, Math.min(1, m.mix)); };
  }
  process(ins, outs) {
    const i = ins[0], o = outs[0]; if (!o || !o[0]) return true;
    const n = o[0].length;
    if (!i || !i[0]) { for (const c of o) c.fill(0); return true; }
    if (this.mix <= 0.0005) { for (let c = 0; c < o.length; c++) o[c].set(i[c] || i[0]); return true; }   // off: straight through
    const d = Math.min(this.n - 2, sampleRate / this.f), di = Math.floor(d), fr = d - di, fb = this.fb, a = 1 - this.damp;
    const wet = this.mix * (1 - fb * 0.85), dry = 1 - this.mix;
    for (let c = 0; c < o.length; c++) {
      const x = i[c] || i[0], y = o[c], b = this.buf[c & 1]; let w = this.w, lp = this.lp[c & 1];
      for (let k = 0; k < n; k++) {
        const r0 = b[(w - di + this.n) % this.n], r1 = b[(w - di - 1 + this.n) % this.n], dl = r0 + (r1 - r0) * fr;
        lp += a * (dl - lp);
        let v = x[k] + fb * lp; v = v > 1.5 ? 1.5 : v < -1.5 ? -1.5 : v - v * v * v / 6.75;   // soft clip in the loop
        b[w] = v; w = (w + 1) % this.n;
        y[k] = x[k] * dry + v * wet;
      }
      this.lp[c & 1] = Number.isFinite(lp) ? lp : 0;
      if (c === o.length - 1) this.w = w;
    }
    return true;
  }
}
registerProcessor('carol-comb', CombProcessor);
