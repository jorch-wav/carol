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
