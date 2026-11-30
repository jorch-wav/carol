#!/usr/bin/env python3
"""Pictures for each bird's report (Learn > HOW CAROL MADE IT): for every call, a spectrogram of the real recording
and one of Carol singing the same call (rendered by the engine with the bird's preset), same size, time and
frequency scale, so they can be compared side by side. The recordings themselves are not published, only these
pictures (with credit, under each recording's licence: none of them is no-derivatives).

Output: web/img/report/<id>/<k>r.webp (real), <k>c.webp (Carol); web/img/report/index.json {id: {"fmax": Hz}}.
Usage: build_report.py [ids...]   (default: every preset with recordings in data/<id>/rec)"""
import glob, json, os, subprocess, sys, tempfile, wave
import numpy as np
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CAROL = os.path.join(ROOT, 'engine/target/release/carol')
OUT = os.path.join(ROOT, 'web/img/report')
PROGRESS = os.path.expanduser('~/synths/tools/pi_progress.sh')
W, H = 480, 120
# dark background -> warm brown -> amber -> cream (the app's colours)
STOPS = np.array([[0.0, 20, 19, 18], [0.35, 70, 45, 22], [0.65, 242, 169, 59], [1.0, 255, 240, 214]])


def fit_ranges():
    r = {}
    for line in open(os.path.join(ROOT, 'tools/fit_all.sh')):
        if '&& run ' in line:
            a = line.split('&& run ')[1].split()
            try: r[a[0]] = float(a[3].split(':-')[-1].rstrip('}'))
            except (ValueError, IndexError): pass
    for f in glob.glob(os.path.join(ROOT, 'tools/birds/*.fit')):   # newer birds: "body fmin fmax"
        try: r[os.path.basename(f)[:-4]] = float(open(f).read().split()[2])
        except (ValueError, IndexError): pass
    return r


def read_wav(fn):
    w = wave.open(fn)
    x = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    if w.getnchannels() > 1: x = x.reshape(-1, w.getnchannels()).mean(1)
    return x, w.getframerate()


def spectro(x, fs, fmax, dur):
    """A W x H colour picture of 0..fmax Hz over `dur` seconds of x."""
    N = 1024 if fmax > 4000 else 2048 if fmax > 2000 else 4096
    n = int(dur * fs)
    x = np.concatenate([np.zeros(N // 2), x[:n], np.zeros(max(0, n - len(x)) + N // 2)])
    hop = max(32, n // (W * 2))
    win = np.hanning(N)
    fr = np.lib.stride_tricks.sliding_window_view(x, N)[::hop] * win
    S = 20 * np.log10(np.abs(np.fft.rfft(fr, axis=1)) + 1e-9)
    S = S[:, : int(fmax / fs * N) + 1]
    S = np.clip((S - (S.max() - 65)) / 65, 0, 1).T[::-1]
    img = np.zeros(S.shape + (3,))
    for c in range(3):
        img[..., c] = np.interp(S, STOPS[:, 0], STOPS[:, c + 1])
    return Image.fromarray(img.astype(np.uint8)).resize((W, H), Image.BILINEAR)


def main():
    ranges = fit_ranges()
    ids = sys.argv[1:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(os.path.join(ROOT, 'web/presets/*.json'))
                                 if os.path.isdir(os.path.join(ROOT, 'data', os.path.basename(f)[:-5], 'rec')))
    idx_f = os.path.join(OUT, 'index.json')
    index = json.load(open(idx_f)) if os.path.exists(idx_f) else {}
    prog = os.path.exists(PROGRESS) and not os.environ.get('NO_PROGRESS')
    if prog: subprocess.run([PROGRESS, 'start', 'Building bird reports', str(len(ids)), 'Spectrograms of every call: real recording and Carol'])
    with tempfile.TemporaryDirectory() as tmp:
        for k, bid in enumerate(ids):
            if prog: subprocess.run([PROGRESS, 'step', f'{bid}: rendering and drawing each call', str(k)])
            preset_f = os.path.join(ROOT, 'web/presets', bid + '.json')
            pr = json.load(open(preset_f))
            top = max(max(c['f']) for c in pr['calls'])
            fmax = min(12000.0, max(ranges.get(bid, 8000) * 1.2, top * 1.6))
            fmax = float(np.ceil(fmax / 500) * 500)
            os.makedirs(os.path.join(OUT, bid), exist_ok=True)
            recs = {}
            for i, c in enumerate(pr['calls']):
                dur = len(c['f']) * c['hop']
                # the real call
                src = os.path.join(ROOT, 'data', bid, 'rec', c['source'] + '.wav')
                if c['source'] not in recs: recs[c['source']] = read_wav(src)
                x, fs = recs[c['source']]
                s0 = int(c['start'] * fs)
                spectro(x[s0:s0 + int(dur * fs) + 1], fs, fmax, dur).save(os.path.join(OUT, bid, f'{i}r.webp'), quality=62)
                # Carol singing it
                cj, wv = os.path.join(tmp, 'c.json'), os.path.join(tmp, 'c.wav')
                json.dump([c], open(cj, 'w'))
                subprocess.run([CAROL, 'render', preset_f, cj, wv], check=True, capture_output=True)
                y, yfs = read_wav(wv)
                spectro(y, yfs, fmax, dur).save(os.path.join(OUT, bid, f'{i}c.webp'), quality=62)
            index[bid] = {'fmax': fmax, 'calls': len(pr['calls'])}
            print(f'{bid:16s} {len(pr["calls"])} calls, 0-{fmax / 1000:g} kHz', flush=True)
    json.dump(index, open(idx_f, 'w'), indent=1, sort_keys=True)
    if prog: subprocess.run([PROGRESS, 'end'])


if __name__ == '__main__':
    main()
