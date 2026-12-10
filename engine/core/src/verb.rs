//! Reverb: early reflections (a multi-tap delay) and a late tail from an 8-line feedback delay network
//! (fast Hadamard mixing, a one-pole low-pass in each line so highs die first). A port of the AudioWorklet
//! reverb Carol's FX and scene used in JavaScript, sample for sample, so the plug-in and the web app share it.
//! Stereo in, stereo out. When its input has been silent longer than the tail, it stops computing.

const BASE: [usize; 8] = [1031, 1327, 1523, 1777, 1949, 2131, 2381, 2617];
const MAX_LEN: usize = 4096 * 4;
const S8: f32 = 0.353_553_39;

struct Tap { dl: usize, dr: usize, g: f32, x: f32 }

pub struct Verb {
    fs: f64,
    lines: Vec<Vec<f32>>, w: usize, z: [f32; 8], v: [f32; 8],
    el: Vec<f32>, er: Vec<f32>, ew: usize,
    len: [usize; 8], fb: [f64; 8], damp: f32, gain: f32,
    taps: Vec<Tap>, quiet: usize, hold: usize,
    pub rt60: f64, pub size: f64,
}

impl Verb {
    pub fn new(fs: f64) -> Self {
        let e = (fs * 1.6).ceil() as usize;
        let mut v = Verb {
            fs, lines: (0..8).map(|_| vec![0.0; MAX_LEN]).collect(), w: 0, z: [0.0; 8], v: [0.0; 8],
            el: vec![0.0; e], er: vec![0.0; e], ew: 0, len: [0; 8], fb: [0.0; 8], damp: 0.5, gain: 1.0,
            taps: Vec::new(), quiet: 0, hold: 0, rt60: 1.5, size: 1.0,
        };
        v.set(1.5, 0.5, 1.0, 1.0);
        v
    }
    /// Tail length (s), damping (0..1: how fast highs die), size (scales the line lengths), output gain.
    pub fn set(&mut self, rt60: f64, damp: f64, size: f64, gain: f64) {
        self.rt60 = rt60; self.size = size;
        let fs = self.fs;
        for j in 0..8 {
            let l = ((BASE[j] as f64 * size * fs / 48000.0).round() as usize).min(MAX_LEN - 1);
            self.len[j] = l;
            self.fb[j] = 10f64.powf(-3.0 * l as f64 / (rt60.max(0.1) * fs));
        }
        self.damp = damp.clamp(0.0, 0.95) as f32;
        self.hold = ((rt60 + 1.6) * fs).round() as usize;
        self.gain = gain as f32;
    }
    pub fn clear_taps(&mut self) { self.taps.clear(); }
    /// One early reflection: delay (s) and gain; every other one is flipped on the right for width.
    pub fn add_tap(&mut self, t: f64, g: f64) {
        let e = self.el.len() - 1;
        let x = if self.taps.len() % 2 == 1 { -1.0 } else { 1.0 };
        self.taps.push(Tap { dl: ((t * self.fs).round() as usize).min(e), dr: ((t * 1.07 * self.fs).round() as usize).min(e), g: g as f32, x });
    }
    pub fn reset(&mut self) {
        for l in &mut self.lines { l.fill(0.0); }
        self.z = [0.0; 8]; self.el.fill(0.0); self.er.fill(0.0);
    }
    /// In place: `l` / `r` hold the input and get the reverb (wet only). `input` false = no input this block.
    pub fn process(&mut self, l: &mut [f32], r: &mut [f32], input: bool) {
        let k = l.len();
        let mut energy = 0.0f64;
        if input { let mut i = 0; while i < k { energy += (l[i] * l[i] + r[i] * r[i]) as f64; i += 8; } }
        if energy > 1e-10 { self.quiet = 0; } else { self.quiet += k; }
        if self.quiet > self.hold { l.fill(0.0); r.fill(0.0); return; }
        let e = self.el.len();
        let d = self.damp;
        for i in 0..k {
            let (xl, xr) = if input { (l[i], r[i]) } else { (0.0, 0.0) };
            self.el[self.ew] = xl; self.er[self.ew] = xr;
            // early reflections
            let (mut eo_l, mut eo_r) = (0.0f32, 0.0f32);
            for t in &self.taps {
                let a = if self.ew >= t.dl { self.ew - t.dl } else { self.ew + e - t.dl };
                let b = if self.ew >= t.dr { self.ew - t.dr } else { self.ew + e - t.dr };
                eo_l += self.el[a] * t.g; eo_r += self.er[b] * t.g * t.x;
            }
            self.ew += 1; if self.ew == e { self.ew = 0; }
            // late tail: read each line, damp, then mix and write back with the input
            for j in 0..8 {
                let rd = if self.w >= self.len[j] { self.w - self.len[j] } else { self.w + MAX_LEN - self.len[j] };
                let y = self.lines[j][rd];
                self.z[j] = y + d * (self.z[j] - y);
                self.v[j] = (self.z[j] as f64 * self.fb[j]) as f32;
            }
            let v = &mut self.v;
            let mut h = 1;
            while h < 8 {
                let mut a = 0;
                while a < 8 { for b in a..a + h { let (x, y) = (v[b], v[b + h]); v[b] = x + y; v[b + h] = x - y; } a += h << 1; }
                h <<= 1;
            }
            let (in_l, in_r) = (xl * 0.6, xr * 0.6);
            for j in 0..8 { self.lines[j][self.w] = v[j] * S8 + if j & 1 == 1 { in_r } else { in_l }; }
            self.w += 1; if self.w == MAX_LEN { self.w = 0; }
            let z = &self.z;
            l[i] = (eo_l + (z[0] + z[2] + z[4] + z[6]) * 0.5) * self.gain;
            r[i] = (eo_r + (z[1] + z[3] + z[5] + z[7]) * 0.5) * self.gain;
        }
        // never carry a bad sample around the loop forever
        if k > 0 && (!l[k - 1].is_finite() || !self.z[0].is_finite()) { self.reset(); l.fill(0.0); r.fill(0.0); }
    }
}
