// Audio: AudioContext + the Carol worklet. Same code on the Pi (Chromium) and the web.
import { FX, wavBlob } from './fx.js';
// player controls: not part of the fitted bird - a preset's stored value is ignored, the default is used
/** A call in the preset's integer units -> the engine's float tracks. */
export function decodeCall(c) {
  return { f: Float32Array.from(c.f), p: Float32Array.from(c.p, (v) => v / 1000), n: Float32Array.from(c.n, (v) => v / 100), g: Float32Array.from(c.g || [], (v) => v / 1000), m: Float32Array.from(c.m || [], (v) => v / 1000), c: Float32Array.from(c.c || [], (v) => v / 1000), hop: c.hop, ref_hz: c.ref_hz };
}
export const PLAYER_KEYS = ['mode', 'volume', 'speed', 'sweep', 'attack', 'release', 'glide', 'vmode', 'lfo_rate', 'vibrato', 'tremolo', 'lfo_shape'];
export const BODY_INDEX = { songbird: 0, kingfisher: 1, parrot: 2, dove: 3 };

export class CarolAudio {
  constructor(defs) {
    this.defs = defs;              // bodies.json
    this.index = Object.fromEntries(defs.params.map((p) => [p.key, p.index]));
    this.node = null; this.ctx = null;
    this.tele = new Float32Array(20);
    this.onTele = null;
    this.pending = [];
    this.slotBird = {};
  }
  /** iPhone/iPad: play through the silent switch, like a music app does. Must run inside a tap. */
  unmuteIOS() {
    // test switches in the address (iPad lag hunt, 2026-12-10): ?session=auto|playback|ambient|keep, ?silent=1 (old silent track)
    const q = new URLSearchParams(location.search), sess = q.get('session') || 'playback';
    try { if (navigator.audioSession && sess !== 'keep') navigator.audioSession.type = sess; } catch {}
    // older iOS only (no navigator.audioSession, before iOS 17): a silent looping <audio> element moves the page into
    // the "playback" audio session. Not on newer iOS: a playing media element makes Safari give Web Audio a much
    // bigger buffer, so keys and knobs lag (iPad, 2026-12-10)
    if ((navigator.audioSession && q.get('silent') !== '1') || q.get('silent') === '0') { this._silent = this._silent || true; return; }
    if (this._silent || !/iP(hone|ad|od)|Macintosh/.test(navigator.userAgent) || !('ontouchend' in document)) return;
    const n = 4410, b = new ArrayBuffer(44 + n * 2), v = new DataView(b), str = (o, t) => [...t].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 44100, true); v.setUint32(28, 88200, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, n * 2, true);
    const a = this._silent = new Audio(URL.createObjectURL(new Blob([b], { type: 'audio/wav' })));
    a.loop = true; a.setAttribute('playsinline', ''); a.play().catch(() => { this._silent = null; });
  }
  /** Start the audio (once; a second call while the first is still loading waits for it instead of racing on). */
  start() {
    this.unmuteIOS();
    // resume right here, inside the tap (Safari only lets a tap start the sound if it happens before any await)
    if (this.ctx && this.ctx.state !== 'running') this.ctx.resume().catch(() => {});
    if (this._starting) return this._starting;
    this._starting = this._start().catch((e) => { this._starting = null; this.ctx = null; this.node = null; throw e; });
    return this._starting;
  }
  async _start() {
    const q = new URLSearchParams(location.search);
    let lat = q.get('latency');
    if (!lat) { try { lat = JSON.parse(localStorage.getItem('carol-settings') || '{}').latency || ''; } catch { lat = ''; } }
    const opts = { latencyHint: !lat ? 'interactive' : (isNaN(Number(lat)) ? lat : Number(lat)) };
    if (q.get('rate')) opts.sampleRate = Number(q.get('rate'));
    this.ctx = new AudioContext(opts);
    await this.ctx.audioWorklet.addModule((window.CAROL_V && window.CAROL_V['js/worklet.js']) || 'js/worklet.js');
    const bytes = await (await fetch((window.CAROL_V && window.CAROL_V['carol.wasm']) || 'carol.wasm')).arrayBuffer();
    const module = await WebAssembly.compile(bytes);
    // outputs: 0 = main, 1 = scene birds dry, 2 = scene birds' echo send (the scene's habitat acoustics),
    // 3 and 4 = the same for scene birds whose FX button is off (they skip the effects)
    this.node = new AudioWorkletNode(this.ctx, 'carol', { numberOfInputs: 0, numberOfOutputs: 5, outputChannelCount: [2, 2, 2, 2, 2], processorOptions: { module } });
    // effects, then the speakers; the recorder listens after the effects
    this.ctx.carolModule = module;   // the reverbs run in the same Rust engine (worklet.js carol-verb)
    this.fx = new FX(this.ctx);
    this.node.connect(this.fx.input);
    this.fx.output.connect(this.ctx.destination);
    for (const [k, v] of Object.entries(this.fxPending || {})) this.fx.set(k, v);
    this.rec = new AudioWorkletNode(this.ctx, 'carol-rec', { numberOfInputs: 1, numberOfOutputs: 0, channelCount: 2, channelCountMode: 'explicit' });
    this.fx.output.connect(this.rec);
    this.rec.port.onmessage = (e) => { if (this.recBufs) this.recBufs.push(e.data); };
    // for the oscilloscope
    this.analyser = this.ctx.createAnalyser(); this.analyser.fftSize = 2048; this.analyser.smoothingTimeConstant = 0;
    this.node.connect(this.analyser);
    this.node.port.onmessage = (e) => {
      if (e.data && e.data.scope) { this.scope = e.data; return; }
      if (e.data && e.data.lv) { this.levels = e.data.lv; return; }
      if (e.data && e.data.load !== undefined) { this.load = e.data.load; return; }
      if (e.data && e.data.err !== undefined) {
        console.error('Carol engine', e.data.dead !== undefined ? 'slot ' + e.data.dead : '', e.data.err);
        if (e.data.dead !== undefined && this.slotBird[e.data.dead]) { this.loadBird(this.slotBird[e.data.dead], e.data.dead); this.onDead && this.onDead(e.data.dead); }
        return;
      }
      if (e.data && e.data.pong !== undefined) { this.onPong && this.onPong(e.data); return; }
      this.tele = e.data; this.onTele && this.onTele(e.data);
    };
    this.node.onprocessorerror = (e) => console.error('Carol audio stopped', e);
    for (const m of this.pending) this.node.port.postMessage(m);
    this.pending = [];
    // not awaited for long: before the first tap resume() never settles, and waiting on it here used to block every
    // later tap from starting the sound (iPad: no sound at all, no start button)
    if (this.ctx.state !== 'running') await Promise.race([this.ctx.resume().catch(() => {}), new Promise((r) => setTimeout(r, 300))]);
  }
  get running() { return this.ctx && this.ctx.state === 'running'; }
  send(m) { if (this.node) this.node.port.postMessage(m); else this.pending.push(m); }

  /** Load a bird into a slot (0 = the bird on screen; 1+ = extra birds for the dawn chorus). */
  loadBird(bird, s = 0) {
    this.slotBird[s] = bird;
    const m = [];
    m.push({ t: 'alloff', s });
    m.push({ t: 'body', v: BODY_INDEX[bird.body] ?? 0, s });
    const vals = [];
    for (const p of this.defs.params) if (p.index !== undefined) vals.push([p.index, PLAYER_KEYS.includes(p.key) ? p.default : (bird.params[p.key] ?? p.default)]);
    m.push({ t: 'params', v: vals, s });
    m.push({ t: 'fit', tension: bird.params.tension ?? 0.3, pressure: bird.params.pressure ?? 1, s });
    m.push({ t: 'fitsnap', s });   // these are the bird's own settings: knob moves away from them are emphasised
    m.push({ t: 'calls', s, v: bird.calls.map(decodeCall) });

    for (const x of m) this.send(x);
  }
  /** Replace a slot's calls in place (MORPH): notes that are sounding keep going, now on the new tracks. */
  setCalls(calls, s = 0) { this.send({ t: 'setcalls', s, v: calls }); }
  /** The settings knob moves are measured from (the engine emphasises moves away from the bird's own): MORPH moves it. */
  setFit(tension, pressure, s = 0) { this.send({ t: 'fit', tension, pressure, s }); this.send({ t: 'fitsnap', s }); }
  /** Apply knob values (key -> value) to a slot. */
  setParams(vals, s = 0, at) { const v = []; for (const [k, x] of Object.entries(vals)) if (this.index[k] !== undefined) v.push([this.index[k], x]); this.send(at === undefined ? { t: 'params', v, s } : { t: 'params', v, s, at }); }
  /** Place an extra slot left (-1) to right (+1), optionally at an AudioContext time. Slot 0 stays centred. */
  setPan(s, v, at) { if (s > 0) this.send(at === undefined ? { t: 'pan', s, v } : { t: 'pan', s, v, at }); }
  /** The DRAWN LFO shape (one cycle, values -1..1) for the bird on screen. */
  /** A scene bird's place: level, air-absorption low-pass (Hz) and echo send. */
  setSpace(s, gain, lp, send, nofx) { if (s > 0) this.send({ t: 'space', s, gain, lp, send, nofx: !!nofx }); }
  /** Test hook: the worklet reports the share of the audio thread its engines use (audio.load, once a second). */
  profile(on) { this.send({ t: 'prof', on }); }
  /** How many voices a slot's new notes may use (the engine has 6). */
  setMaxVoices(n, s = 0) { this.send({ t: 'maxv', v: n, s }); }
  levelsOn(on) { this.send({ t: 'levels', on }); }
  setLfoTable(v) { this.send({ t: 'lfotab', v: Array.from(v), s: 0 }); }
  freeSlot(s) { if (s > 0) { this.send({ t: 'free', s }); delete this.slotBird[s]; } }
  setParam(key, v) { const i = this.index[key]; if (i !== undefined) this.send({ t: 'param', i, v }); }
  noteOn(id, call, note, vel = 0.9, at, s = 0, tag) { this.send({ t: 'on', id, call, note, vel, at, s, tag }); }
  noteOff(id, at, s = 0, tag) { this.send({ t: 'off', id, at, s, tag }); }
  /** Drop scheduled (not yet played) events with this tag. */
  unqueue(tag) { this.send({ t: 'unqueue', tag }); }
  allOff(s) { if (s === undefined) for (let k = 0; k < 8; k++) this.send({ t: 'alloff', s: k }); else this.send({ t: 'alloff', s }); }
  /** Ask the audio thread for the scope (the WAVE view) or stop. */
  scopeOn(on) { this.send({ t: 'scope', on }); }
  setFx(key, v) { if (this.fx) this.fx.set(key, v); else (this.fxPending ||= {})[key] = v; }
  startRec() { if (!this.rec) return false; this.recBufs = []; this.rec.port.postMessage({ on: true }); return true; }
  /** Stop recording; resolves to a WAV blob (or null if nothing was recorded). */
  stopRec() {
    if (!this.rec || !this.recBufs) return Promise.resolve(null);
    this.rec.port.postMessage({ on: false });
    return new Promise((res) => setTimeout(() => {
      const bufs = this.recBufs; this.recBufs = null;
      const n = bufs.reduce((a, b) => a + b[0].length, 0); if (!n) return res(null);
      const L = new Float32Array(n), R = new Float32Array(n); let o = 0;
      for (const [l, r] of bufs) { L.set(l, o); R.set(r, o); o += l.length; }
      res(wavBlob([L, R], this.ctx.sampleRate));
    }, 150));
  }
  get now() { return this.ctx ? this.ctx.currentTime : 0; }
}
