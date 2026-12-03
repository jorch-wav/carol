// MORPH: blend this bird's calls into another bird's, so the song itself changes as MORPH turns, not only the body.
// Each of this bird's calls pairs with one of the other bird's (in order, wrapping round). Both are stretched to a
// blended length, then every gesture track is mixed: pitch on a log scale (so half way is the musical middle),
// air pressure, noise, beak, mouth and closure straight across. The keys still play the blend at the note you press.
import { decodeCall } from './audio.js';

function resample(x, n) {
  const out = new Float32Array(n), L = x.length;
  if (!L) return out;
  for (let i = 0; i < n; i++) {
    const t = n > 1 ? i * (L - 1) / (n - 1) : 0, i0 = Math.floor(t), i1 = Math.min(L - 1, i0 + 1), f = t - i0;
    out[i] = x[i0] + (x[i1] - x[i0]) * f;
  }
  return out;
}

/** Blend two decoded calls: m = 0 is a, m = 1 is b (timed to a's frame rate). */
export function blendCall(a, b, m) {
  const durA = a.f.length * a.hop, durB = b.f.length * b.hop;
  const n = Math.max(8, Math.round((durA + (durB - durA) * m) / a.hop));
  const out = { hop: a.hop, ref_hz: Math.exp(Math.log(a.ref_hz) * (1 - m) + Math.log(b.ref_hz) * m) };
  const fa = resample(a.f, n), fb = resample(b.f, n), f = new Float32Array(n);
  for (let i = 0; i < n; i++) f[i] = fa[i] > 1 && fb[i] > 1 ? Math.exp(Math.log(fa[i]) * (1 - m) + Math.log(fb[i]) * m) : fa[i] + (fb[i] - fa[i]) * m;
  out.f = f;
  for (const k of ['p', 'n', 'g', 'm', 'c']) {
    const xa = a[k] || [], xb = b[k] || [];
    if (!xa.length && !xb.length) { out[k] = new Float32Array(0); continue; }   // neither has it: the engine leaves it alone
    const ra = resample(xa, n), rb = resample(xb, n), o = new Float32Array(n);    // a missing track counts as neutral (0)
    for (let i = 0; i < n; i++) o[i] = ra[i] + (rb[i] - ra[i]) * m;
    out[k] = o;
  }
  return out;
}

/** This bird's calls blended into the other bird's (raw preset calls in, decoded calls out). */
export function blendCalls(callsA, callsB, m) {
  const A = callsA.map(decodeCall), B = callsB.map(decodeCall);
  if (!(m > 0) || !B.length) return A;
  return A.map((a, i) => blendCall(a, B[i % B.length], Math.min(1, m)));
}

// ---------------------------------------------------------------- the experimental shapers (MORPH mode)
export const MX_NEUTRAL = { oct: 0, contour: 1, scramble: 0, reverse: false, wander: 0, wspeed: 0.35 };
/** True when the shapers leave the song alone (WANDER moves MORPH itself, not the calls). */
export function shapeNeutral(x) { return !x || (!x.oct && Math.abs((x.contour ?? 1) - 1) < 0.01 && !(x.scramble > 0.01) && !x.reverse); }
const TRACKS = ['f', 'p', 'n', 'g', 'm', 'c'];
/** OCTAVE moves the call's register; CONTOUR flattens (0) or exaggerates (up to 3x) its melody around its middle;
 *  SCRAMBLE chops it into 3-14 slices and shuffles them (the same way each time); REVERSE sings it backwards. */
export function shapeCall(c, x, seed) {
  const o = { hop: c.hop, ref_hz: c.ref_hz / Math.pow(2, x.oct || 0) };
  for (const k of TRACKS) o[k] = Float32Array.from(c[k] || []);
  const n = o.f.length;
  const ct = x.contour ?? 1;
  if (Math.abs(ct - 1) > 0.01) {
    let s = 0, k = 0; for (const v of o.f) if (v > 1) { s += Math.log(v); k++; }
    if (k) { const mu = s / k; for (let i = 0; i < n; i++) if (o.f[i] > 1) o.f[i] = Math.min(16000, Math.exp(mu + (Math.log(o.f[i]) - mu) * ct)); }
  }
  if (x.scramble > 0.01 && n > 24) {
    const sl = Math.min(Math.floor(n / 6), Math.round(3 + x.scramble * 11)), len = Math.ceil(n / sl);
    let r = (seed * 9301 + 49297 + sl * 233) % 233280; const rnd = () => (r = (r * 9301 + 49297) % 233280) / 233280;
    const order = [...Array(sl).keys()]; for (let i = sl - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
    for (const k of TRACKS) {
      const a = o[k]; if (a.length !== n) continue;
      const b = new Float32Array(n); let w = 0;
      for (const s of order) for (let i = s * len; i < Math.min(n, (s + 1) * len); i++) b[w++] = a[i];
      o[k] = b;
    }
  }
  if (x.reverse) for (const k of TRACKS) o[k].reverse();
  return o;
}
export function shapeCalls(calls, x) { return shapeNeutral(x) ? calls : calls.map((c, i) => shapeCall(c, x, i + 1)); }
