// ?diag=1: an on-screen timing meter (iPad lag hunt, 2026-12-10). Shows where the time goes between a touch and the sound:
// TOUCH  how late the browser hands Carol a touch (main thread busy)
// JANK   the longest the page's main thread was blocked in the last 2 s
// ENGINE how long a message takes to reach the sound engine and come back (half of it = one way)
// SOUND  key press -> sound in Carol's output (before the speaker), last key
// LOAD   how busy the audio thread is (over 100% = it can't keep up)
// OUT    the device's own output delay (speaker / headphones)
// AHEAD  how far the sound being made runs ahead of the sound being heard (hidden buffering)
// AHEAD: how far the sound being made (currentTime) runs ahead of the sound being heard now (getOutputTimestamp)
const ahead = (c) => { try { const o = c && c.getOutputTimestamp && c.getOutputTimestamp(); if (!o || !o.contextTime) return '-';
  return Math.round((c.currentTime - o.contextTime) * 1000) + ' ms'; } catch { return '-'; } };
// Without the box (show = false) it is Carol's iPhone/iPad keep-alive: on the iPad, keys and knobs lagged by a good
// fraction of a second unless this was running (2026-12-10: lag every time without it, never with it). What keeps
// Safari's audio engine responsive is the steady traffic: a ping to the engine 4x a second and a 20 ms timer.
export function diag(app, show = true) {
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;left:8px;top:8px;z-index:99999;background:rgba(0,0,0,.85);color:#ffc36a;font:600 15px/1.35 ui-monospace,monospace;padding:8px 10px;border-radius:8px;pointer-events:none;white-space:pre';
  if (show) document.body.appendChild(box);
  const st = { touch: [], ping: [], sound: null, jank: [] };
  addEventListener('pointerdown', (e) => { const d = performance.now() - e.timeStamp; if (d >= 0 && d < 5000) st.touch.push(d); if (st.touch.length > 40) st.touch.splice(0, 20); }, true);
  let last = performance.now();
  setInterval(() => { const now = performance.now(); st.jank.push([now, now - last - 20]); if (st.jank.length > 200) st.jank.splice(0, 100); last = now; }, 20);
  let pid = 0; const sent = {};
  const hook = () => {
    const a = app.audio; if (!a.node) return false;
    a.onPong = (m) => { const t = sent[m.pong]; if (t) { st.ping.push(performance.now() - t); delete sent[m.pong]; if (st.ping.length > 80) st.ping.splice(0, 40); } };
    a.profile(true);
    setInterval(() => { pid++; sent[pid] = performance.now(); a.send({ t: 'ping', id: pid }); }, 250);
    const an = a.ctx.createAnalyser(); an.fftSize = 512; a.fx.output.connect(an); const buf = new Float32Array(512);
    const press = app.press.bind(app);
    app.press = (...args) => {
      const t0 = performance.now(); an.getFloatTimeDomainData(buf); let base = 0; for (const x of buf) base = Math.max(base, Math.abs(x));
      const r = press(...args);
      const poll = () => { an.getFloatTimeDomainData(buf); let m = 0; for (const x of buf) m = Math.max(m, Math.abs(x));
        if (m > Math.max(0.01, base * 2)) st.sound = performance.now() - t0; else if (performance.now() - t0 < 2000) setTimeout(poll, 4); else st.sound = -1; };
      setTimeout(poll, 0); return r;
    };
    return true;
  };
  const wait = setInterval(() => { if (hook()) clearInterval(wait); }, 300);
  const avg = (l) => (l.length ? l.reduce((s, x) => s + x, 0) / l.length : 0), mx = (l) => (l.length ? Math.max(...l) : 0), r = Math.round;
  if (show) setInterval(() => {
    const now = performance.now(); st.jank = st.jank.filter((j) => now - j[0] < 2000);
    st.touch = st.touch.slice(-10); st.ping = st.ping.slice(-20);
    const c = app.audio.ctx;
    box.textContent = `TOUCH  ${r(avg(st.touch))} ms (max ${r(mx(st.touch))})\nJANK   ${r(mx(st.jank.map((j) => j[1])))} ms\n`
      + `ENGINE ${r(avg(st.ping))} ms (max ${r(mx(st.ping))})\nSOUND  ${st.sound == null ? '-' : st.sound < 0 ? 'none' : r(st.sound) + ' ms'}\n`
      + `LOAD   ${r((app.audio.load || 0) * 100)}%\nOUT    ${c ? r((c.outputLatency || 0) * 1000) + ' ms, ' + c.state : '-'}`
      + `\nAHEAD  ${ahead(c)}`;
  }, 250);
}
