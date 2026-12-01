// SCENE tab: a soundscape you play with knobs. Pick a habitat as a realistic starting point (its birds, where they
// sit, how sound carries there), then tweak freely: BUSY, SPACE, SOUND, WIDTH, DEPTH, where the birds are (BIRDS:),
// which ones sing (tap a chip), and optionally drag each bird on the MAP. NATURAL makes them behave like birds
// (answering each other, taking turns, duets). EXPERIMENTAL opens the stranger tools: swarm, drift, slow, choir,
// grid, freeze and whistle (call back).
// The background sounds are made from filtered noise in the browser, so there is never a bird in them.
// The scene's birds use engine slots SLOT0.. on their own outputs (worklet outputs 1 and 2): their distance (level,
// air absorption, echo) and the room's echo and FREEZE apply to them only.
import { icon } from './icons.js';
import { Knob } from './knob.js';
import { SCALES, scalePCs, snap } from './scales.js';

const SLOT0 = 20, MAXBIRDS = 16;
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const ls = { get(k, d) { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));

const REGIONS = ['Australia and New Zealand', 'Europe and Asia', 'The Americas', 'Africa'];
export const HABITATS = {
  tasmania: { name: 'Tasmanian bush', region: 'Australia and New Zealand', amb: 'breeze', acoustics: 'forest', birds: ['currawong', 'greenrosella', 'duskyrobin', 'yellowwattlebird', 'fairywren', 'shrikethrush', 'whistler', 'blackcockatoo'] },
  garden: { name: 'Aussie backyard', region: 'Australia and New Zealand', amb: 'town', acoustics: 'city', birds: ['magpie', 'wattlebird', 'lorikeet', 'wagtail', 'fairywren', 'kookaburra', 'galah', 'piedcurrawong', 'noisyminer', 'silvereye', 'magpielark'] },
  melbourne: { name: 'Melbourne morning', region: 'Australia and New Zealand', amb: 'town', acoustics: 'city', birds: ['magpie', 'noisyminer', 'wattlebird', 'littlewattlebird', 'lorikeet', 'magpielark', 'blackbird', 'raven', 'spotteddove', 'myna', 'starling', 'sparrow', 'silvereye', 'piedcurrawong', 'cockatoo'] },
  street: { name: 'City street', region: 'Australia and New Zealand', amb: 'town', acoustics: 'city', birds: ['myna', 'sparrow', 'starling', 'noisyminer', 'spotteddove', 'piedcurrawong', 'pigeon', 'magpie', 'magpielark', 'lorikeet', 'wattlebird'] },
  bush: { name: 'Fern gully', region: 'Australia and New Zealand', amb: 'creek', acoustics: 'forest', birds: ['lyrebird', 'whipbird', 'bellminer', 'kookaburra', 'shrikethrush', 'whistler', 'butcherbird', 'rosella'] },
  parrots: { name: 'Parrot roost', region: 'Australia and New Zealand', amb: 'cicadas', acoustics: 'open', birds: ['cockatoo', 'galah', 'lorikeet', 'rosella', 'gangang', 'blackcockatoo', 'greenrosella'] },
  night: { name: 'Bush at night', region: 'Australia and New Zealand', amb: 'night', acoustics: 'forest', birds: ['boobook', 'frogmouth', 'curlew'] },
  nz: { name: 'New Zealand bush', region: 'Australia and New Zealand', amb: 'drizzle', acoustics: 'forest', birds: ['tui'] },
  outback: { name: 'Outback waterhole', region: 'Australia and New Zealand', amb: 'cicadas', acoustics: 'open', birds: ['zebrafinch', 'budgie', 'galah', 'butcherbird', 'wagtail'] },
  europe: { name: 'European spring garden', region: 'Europe and Asia', amb: 'breeze', acoustics: 'city', birds: ['robin', 'blackbird', 'nightingale', 'cuckoo', 'pigeon'] },
  euronight: { name: 'Moonlit wood', region: 'Europe and Asia', amb: 'night', acoustics: 'forest', birds: ['tawnyowl', 'nightingale'] },
  canaries: { name: 'Canary Islands ravine', region: 'Europe and Asia', amb: 'breeze', acoustics: 'canyon', birds: ['canary', 'blackbird', 'robin'] },
  coast: { name: 'Harbour and gulls', region: 'Europe and Asia', amb: 'surf', acoustics: 'open', birds: ['gull'] },
  japan: { name: 'Spring in Japan', region: 'Europe and Asia', amb: 'creek', acoustics: 'forest', birds: ['uguisu'] },
  america: { name: 'Eastern woodland', region: 'The Americas', amb: 'breeze', acoustics: 'forest', birds: ['woodthrush', 'cardinal', 'mockingbird', 'hawk'] },
  lake: { name: 'Loon lake at dusk', region: 'The Americas', amb: 'night', acoustics: 'wetland', birds: ['loon', 'woodthrush'] },
  rainforest: { name: 'Rainforest canopy', region: 'The Americas', amb: 'cicadas', acoustics: 'forest', birds: ['piha', 'quetzal'] },
  cdmx: { name: 'City park, CDMX', region: 'The Americas', amb: 'planes', acoustics: 'city', birds: ['zanate', 'housefinch', 'incadove', 'rbrobin', 'thrasher', 'monkparakeet', 'kingbird', 'wwdove'] },
  backyard: { name: 'CDMX rooftops', region: 'The Americas', amb: 'planes', acoustics: 'city', birds: ['zanate', 'housefinch', 'collareddove', 'incadove', 'monkparakeet', 'vermilion', 'bewickswren', 'towhee', 'goldfinch', 'hummingbird', 'blackphoebe', 'rbrobin', 'kingbird', 'sparrow'] },
  highlands: { name: 'Mexican high country', region: 'The Americas', amb: 'wind', acoustics: 'canyon', birds: ['goldeneagle', 'caracara', 'thrasher', 'kingbird', 'rbrobin', 'wwdove'] },
  africa: { name: 'African riverbank', region: 'Africa', amb: 'creek', acoustics: 'wetland', birds: ['fisheagle', 'hadada'] },
};
// background sounds: all synthesised (filtered noise and tones), so none of them has a bird in it
export const AMBIENCES = {
  breeze: 'Soft breeze', wind: 'Gusty wind', creek: 'Running creek', rain: 'Steady rain', drizzle: 'After the rain',
  surf: 'Ocean waves', cicadas: 'Summer cicadas', night: 'Crickets at night', town: 'Distant traffic', planes: 'City sky, planes overhead', off: 'Silence',
};
// how sound carries: the room's echo, and how much distance dulls a call (hf)
export const ACOUSTICS = {
  forest: { name: 'Forest', hf: 0.7, wet: 1 },
  open: { name: 'Open', hf: 1, wet: 0.35 },
  canyon: { name: 'Canyon', hf: 0.85, wet: 1.1 },
  wetland: { name: 'Wetland', hf: 1, wet: 0.8 },
  city: { name: 'City', hf: 0.8, wet: 0.75 },
};
export const PLACES = { spread: 'Spread out', random: 'New spot each call', fly: 'Flying past', centre: 'Centre' };
const PLACE_SHORT = { spread: 'SPREAD', random: 'HOPPING', fly: 'FLYING PAST', centre: 'CENTRE' };

const DEFAULTS = {
  hab: 'tasmania', birds: null, acoustics: 'forest', sound: 'auto', place: 'spread',
  busy: 0.5, space: 0.45, amb: 0.35, width: 0.8, depth: 0.7, natural: true, map: false, lab: false, showBirds: true, showSound: true,
  choir: 'off', grid: 'off', slow: 1, swarm: 0, drift: 0, flen: 2, callback: false,
};
const KNOBS = [['busy', 'BUSY', 'How often the birds sing'], ['space', 'SPACE', "How much of the room's echo you hear"],
  ['amb', 'SOUND', 'How loud the background sound is'], ['width', 'WIDTH', 'How far left and right the birds are spread'],
  ['depth', 'DEPTH', 'How far away the birds are: low = all close, high = some far off']];
const LAB_KNOBS = [['swarm', 'SWARM', 'Far more calls than nature: short, scattered, a cloud of birds'], ['drift', 'DRIFT', "Each bird's voice slowly wanders away from its own"]];
const DRIFT_KEYS = ['tension', 'mass', 'oec', 'beak', 'turb', 'two', 'two_int', 'closure'];

export class Scene {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('scene');
    const old = ls.get('carol-scene', null);
    this.st = Object.assign({}, DEFAULTS, ls.get('carol-scene2', old ? { hab: old.habitat || 'tasmania' } : {}));
    for (const k of ['tod', 'run', 'wind', 'rain', 'room', 'answer', 'turns', 'duets', 'mode']) delete this.st[k];   // the earlier map-only version's settings
    if (!this.st.birds) this.st.birds = this.habitatBirds(this.st.hab);
    this.mine = ls.get('carol-scenes', []);
    this.playing = false; this.timer = null; this.birds = []; this.nextId = 1; this.sel = -1; this.inflight = [];
    this.imgs = {}; this.frozen = false; this.heard = ''; this.singing = []; this.gen = 0; this.menuOpen = false;
    this.ambLayers = {};
  }
  save() { ls.set('carol-scene2', this.st); }
  hab() { return HABITATS[this.st.hab] || null; }
  have(id) { return this.app.index.some((b) => b.id === id); }
  /** A habitat's birds scattered over the map: one per cell of a grid, in a mixed-up order, each nudged off-centre
   *  (fixed per habitat, so a habitat always starts the same way). */
  habitatBirds(k) {
    const h = HABITATS[k]; if (!h) return [];
    const ids = h.birds.filter((id) => !this.app.index || !this.app.index.length || this.have(id));
    const n = ids.length, cols = Math.max(1, Math.ceil(Math.sqrt(n * 1.8))), rows = Math.max(1, Math.ceil(n / cols));
    let seed = [...k].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0;
    const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
    const cells = [...Array(cols * rows).keys()];
    for (let i = cells.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [cells[i], cells[j]] = [cells[j], cells[i]]; }
    return ids.map((id, i) => {
      const c = cells[i] % cols, r = Math.floor(cells[i] / cols);
      return { id, x: n > 1 ? 0.04 + 0.92 * (c + 0.2 + 0.6 * rnd()) / cols : 0.5, y: 0.06 + 0.9 * (r + 0.15 + 0.7 * rnd()) / rows, vol: 1, pitch: 0, on: true };
    });
  }
  /** A habitat as a starting point: its birds and places, its background and its acoustics. Knobs stay as they are. */
  loadHabitat(k) {
    const h = HABITATS[k]; if (!h) return;
    this.st.hab = k; this.st.birds = this.habitatBirds(k); this.st.acoustics = h.acoustics || 'forest'; this.st.sound = 'auto';
    this.sel = -1; this.save(); this.setAcoustics(); this.restart();
  }
  sound() { return this.st.sound !== 'auto' && AMBIENCES[this.st.sound] ? this.st.sound : (this.hab() && this.hab().amb) || 'breeze'; }

  // ---------------------------------------------------------------- the page
  render() {
    const el = this.el, st = this.st;
    const chips = (key, opts, cur) => opts.map(([v, l]) => `<button data-set="${key}" data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('');
    const scenes = REGIONS.map((r) => {
      const hs = Object.entries(HABITATS).filter(([, h]) => h.region === r && h.birds.some((id) => this.have(id)));
      return hs.length ? `<optgroup label="${r}">${hs.map(([k, h]) => `<option value="hab:${k}"${st.hab === k ? ' selected' : ''}>${esc(h.name)}</option>`).join('')}</optgroup>` : '';
    }).join('') + (this.mine.length ? `<optgroup label="My scenes">${this.mine.map((m, i) => `<option value="my:${i}"${st.hab === 'my:' + i ? ' selected' : ''}>${esc(m.name)}</option>`).join('')}</optgroup>` : '')
      + (st.hab === 'custom' ? '<option value="custom" selected>Your own mix</option>' : '');
    const sb = st.map && this.sel >= 0 && st.birds[this.sel];
    const sbName = sb ? this.nameOf(sb.id) : '';
    const full = document.body.classList.contains('scene-full');
    const nOn = st.birds.filter((b) => b.on).length;
    const sw = (k, label, on, help) => `<button class="sc-sw${on ? ' on' : ''}" data-tog="${k}" title="${esc(help)}"><i class="led"></i><span>${label}</span></button>`;
    el.innerHTML = `
      <div class="sc-bar">
        <button class="sc-go${this.playing ? ' on' : ''}">${icon(this.playing ? 'stop' : 'play')}<span>${this.playing ? 'STOP' : 'PLAY'}</span></button>
        <div class="sc-lcd">
          <button class="sc-step" data-step="-1" title="Previous habitat">${icon('prev')}</button>
          <label class="sc-lcdm"><select class="sc-scenes" aria-label="Habitat">${scenes}</select><small class="sc-now">${esc(this.lcdText())}</small></label>
          <button class="sc-step" data-step="1" title="Next habitat">${icon('next')}</button>
        </div>
        ${st.showSound ? `<div class="sc-sels">
          <label class="sc-sel"><span>SOUND</span><select class="sc-amb"><option value="auto"${st.sound === 'auto' ? ' selected' : ''}>${esc(AMBIENCES[(this.hab() && this.hab().amb) || 'breeze'])} (habitat)</option>${Object.entries(AMBIENCES).map(([k, v]) => `<option value="${k}"${st.sound === k ? ' selected' : ''}>${esc(v)}</option>`).join('')}</select></label>
          <label class="sc-sel"><span>ROOM</span><select class="sc-room">${Object.entries(ACOUSTICS).map(([k, a]) => `<option value="${k}"${st.acoustics === k ? ' selected' : ''}>${a.name}</option>`).join('')}</select></label>
        </div>` : ''}
        <div class="sc-tools">
          <button class="sc-b sc-menu${this.menuOpen ? ' on' : ''}" title="Choose what is on the panel; add a bird, save, share">${icon('sliders')}<span>PANEL</span></button>
          <button class="sc-b sc-exp" title="${full ? 'Smaller' : 'Fill the screen'}">${icon(full ? 'shrink' : 'expand')}</button>
        </div>
        ${this.menuOpen ? `<div class="sc-pop"><div class="sc-popc">
          <h5>ON THE PANEL</h5>
          ${sw('showSound', 'SOUND AND ROOM', st.showSound, 'The background sound and room pickers')}
          ${sw('showBirds', 'BIRDS', st.showBirds, 'A tile per bird: lights up when it sings, tap to mute')}
          ${sw('map', 'MAP', st.map, 'Drag each bird where you want it')}
          ${sw('lab', 'EXPERIMENTAL', st.lab, 'Swarm, drift, slow, choir, grid, freeze, whistle')}
          </div><div class="sc-popc"><h5>THIS SCENE</h5>
          <button class="sc-pa" data-act="add">${icon('plus')}<span>ADD A BIRD</span></button>
          <button class="sc-pa" data-act="save">${icon('download')}<span>SAVE SCENE</span></button>
          <button class="sc-pa" data-act="share">${icon('next')}<span>SHARE LINK</span></button>
        </div></div>` : ''}
      </div>
      <div class="sc-body">
        <section class="sc-mod sc-main">
          <div class="sc-knobs"></div>
          <div class="sc-switches">
            ${sw('natural', 'NATURAL', st.natural, 'Birds answer each other, take turns and sing duets')}
            <div class="sc-placegrp">
              <button class="sc-sw sc-place" title="Where the birds are, left to right. Tap to change."><span>PLACE</span></button>
              <div class="sc-leds">${Object.entries(PLACE_SHORT).map(([k, v]) => `<button data-place="${k}" class="${st.place === k ? 'on' : ''}" title="${esc(PLACES[k])}"><i class="led"></i>${v}</button>`).join('')}</div>
            </div>
          </div>
        </section>
        ${st.showBirds ? `<section class="sc-mod sc-birdsmod"><h4>BIRDS <i>${nOn} of ${st.birds.length} singing</i></h4><div class="sc-birds"></div></section>` : ''}
        ${st.map ? `<section class="sc-mod sc-mapmod"><h4>MAP <i>drag a bird; tap twice to hear it</i></h4>
          ${sb ? `<div class="sc-selbar"><b>${esc(sbName)}</b>
            <button data-bact="sing">SING</button><button data-bact="mute" class="${sb.on ? '' : 'on'}">${sb.on ? 'MUTE' : 'MUTED'}</button><button data-bact="solo" class="${this.solo === this.sel ? 'on' : ''}">SOLO</button><button data-bact="del">REMOVE</button>
            <div class="sc-birdknobs"></div></div>` : ''}
          <div class="sc-map"><canvas></canvas></div></section>` : ''}
        ${st.lab ? `<section class="sc-mod sc-lab"><h4>EXPERIMENTAL</h4>
          <div class="sc-labknobs"></div>
          <div class="sc-grps">
            <div class="sc-grp"><span>SLOW</span>${chips('slow', [['1', '1x'], ['0.5', '1/2'], ['0.25', '1/4']], st.slow)}</div>
            <div class="sc-grp"><span>CHOIR</span>${chips('choir', [['off', 'OFF'], ['scale', 'KEY'], ['chords', 'CHORDS']], st.choir)}</div>
            <div class="sc-grp"><span>GRID</span>${chips('grid', [['off', 'OFF'], ['1', '1/4'], ['0.5', '1/8'], ['0.25', '1/16']], st.grid)}</div>
            <div class="sc-grp"><span>FREEZE</span><button class="sc-freeze${this.frozen ? ' on' : ''}" data-act="freeze">${this.frozen ? 'FROZEN' : 'FREEZE'}</button>${chips('flen', [['1', '1s'], ['2', '2s'], ['4', '4s']], st.flen)}</div>
            <div class="sc-grp"><span>WHISTLE</span><button class="${st.callback ? 'on' : ''}" data-tog="callback" title="Whistle a note: the bird nearest your pitch answers, at your pitch">${st.callback ? 'LISTENING' : 'OFF'}</button>${this.heard ? `<i class="sc-heard">${esc(this.heard)}</i>` : ''}</div>
          </div></section>` : ''}
      </div>`;
    this.wire();
    if (st.map) { this.cv = el.querySelector('canvas'); this.ctx2 = this.cv.getContext('2d'); this.sizeMap(); this.loop(); }
    else this.cv = null;
    this.renderChips();
    this.meter();
  }
  nameOf(id) { return (this.app.index.find((b) => b.id === id) || {}).name || id; }
  /** The display's second line: who is singing now (or why nothing is). */
  lcdText() {
    if (!this.playing) return 'Press PLAY';
    if (this.frozen) return 'FROZEN: tap FREEZE to melt';
    const now = this.app.audio.now, ks = [...new Set(this.singing.filter((x) => x.from <= now && x.until > now).map((x) => x.k))];
    if (ks.length) return ks.slice(-2).map((k) => this.nameOf((this.st.birds[k] || {}).id)).join('  +  ');
    if (!this.st.birds.some((b) => b.on)) return 'All birds muted';
    return this.solo != null && this.st.birds[this.solo] ? 'SOLO: ' + this.nameOf(this.st.birds[this.solo].id) : 'Between calls';
  }
  /** One tile per bird: tap to mute or unmute; it lights up while the bird sings; the dot shows where you hear it. */
  renderChips() {
    const bl = this.el.querySelector('.sc-birds'); if (!bl) return;
    this.st.birds.forEach((sb, k) => {
      const b = this.app.index.find((x) => x.id === sb.id); if (!b) return;
      const btn = document.createElement('button');
      btn.className = 'sc-bird' + (sb.on ? ' on' : ''); btn.dataset.k = k;
      btn.innerHTML = `<img src="${esc(b.thumb || b.image)}" alt=""><span>${esc(b.name)}</span><i class="led"></i><i class="sc-pan"></i>`;
      btn.onclick = () => {
        sb.on = !sb.on; this.save(); btn.classList.toggle('on', sb.on);
        const h = this.el.querySelector('.sc-birdsmod h4 i'); if (h) h.textContent = `${this.st.birds.filter((x) => x.on).length} of ${this.st.birds.length} singing`;
      };
      bl.appendChild(btn);
    });
    this.showPans();
  }
  /** While the scene is on screen and playing: light the singing birds' tiles and name them on the display. */
  meter() {
    if (this._mraf) return;
    const frame = () => {
      this._mraf = null;
      if (!this.el.classList.contains('on') || !this.playing) { this.el.querySelectorAll('.sc-bird.sing').forEach((t) => t.classList.remove('sing')); const n = this.el.querySelector('.sc-now'); if (n) n.textContent = this.lcdText(); return; }
      const now = this.app.audio.now, lv = this.app.audio.levels || [];
      this.singing = this.singing.filter((x) => x.until > now - 0.2);
      const glow = {};
      for (const b of this.birds) {
        const k = b.k >= 0 ? b.k : b.partnerOf ? b.partnerOf.k : -1; if (k < 0) continue;
        const g = clamp((lv[b.s] || 0) / (0.12 * (b.gain || 0.5) + 1e-4), 0, 1);
        glow[k] = Math.max(glow[k] || 0, g);
      }
      for (const x of this.singing) if (x.from <= now && x.until > now) glow[x.k] = Math.max(glow[x.k] || 0, 0.35);
      this.el.querySelectorAll('.sc-bird').forEach((t) => {
        const g = glow[t.dataset.k] || 0;
        t.classList.toggle('sing', g > 0.05); t.style.setProperty('--glow', g.toFixed(2));
      });
      const n = this.el.querySelector('.sc-now'), txt = this.lcdText();
      if (n && n.textContent !== txt) n.textContent = txt;
      this._mraf = requestAnimationFrame(frame);
    };
    this._mraf = requestAnimationFrame(frame);
  }
  showPans() {
    for (const b of this.birds) {
      if (b.k < 0) continue;
      const i = this.el.querySelector(`.sc-bird[data-k="${b.k}"] .sc-pan`);
      if (i) i.style.setProperty('--pan', (b.pan || 0).toFixed(2));
    }
  }
  wire() {
    const el = this.el, st = this.st;
    el.querySelector('.sc-go').onclick = () => (this.playing ? this.stop() : this.start());
    el.querySelector('.sc-exp').onclick = () => this.expand(!document.body.classList.contains('scene-full'));
    const sel = el.querySelector('.sc-scenes');
    sel.onchange = (e) => this.pickScene(e.target.value);
    el.querySelectorAll('.sc-step').forEach((b) => b.onclick = () => {
      const opts = [...sel.options].filter((o) => o.value !== 'custom'); if (!opts.length) return;
      const i = opts.findIndex((o) => o.value === sel.value);
      this.pickScene(opts[(i + Number(b.dataset.step) + opts.length) % opts.length].value);
    });
    el.querySelector('.sc-menu').onclick = (e) => { e.stopPropagation(); this.menuOpen = !this.menuOpen; this.render(); };
    if (this.menuOpen && !this._menuClose) {   // a tap anywhere else closes the PANEL menu
      this._menuClose = (e) => { if (!e.target.closest('.sc-pop, .sc-menu')) { this.menuOpen = false; document.removeEventListener('pointerdown', this._menuClose, true); this._menuClose = null; this.render(); } };
      document.addEventListener('pointerdown', this._menuClose, true);
    }
    const amb = el.querySelector('.sc-amb'), room = el.querySelector('.sc-room');
    if (amb) amb.onchange = (e) => { st.sound = e.target.value; this.save(); this.ambience(); };
    if (room) room.onchange = (e) => { st.acoustics = e.target.value; this.save(); this.setAcoustics(); this.placeAll(); };
    const setPlace = (p) => { st.place = p; this.save(); this.placeAll(); this.render(); };
    el.querySelector('.sc-place').onclick = () => { const ks = Object.keys(PLACES); setPlace(ks[(ks.indexOf(st.place) + 1) % ks.length]); };
    el.querySelectorAll('[data-place]').forEach((b) => b.onclick = () => setPlace(b.dataset.place));
    el.querySelectorAll('[data-set]').forEach((b) => b.onclick = () => {
      const k = b.dataset.set, v = b.dataset.v;
      st[k] = ['slow', 'flen'].includes(k) ? Number(v) : v; this.save();
      if (k === 'slow') this.birds.forEach((x) => this.app.audio.setParams({ speed: this.speedOf() }, x.s));
      if (k === 'flen' && this.frozen) { this.freeze(false); this.freeze(true); }
      this.render();
    });
    el.querySelectorAll('[data-tog]').forEach((b) => b.onclick = () => {
      const k = b.dataset.tog; st[k] = !st[k]; this.save();
      if (k === 'callback') this.listen(st.callback);
      // a hidden panel never leaves the sound changed without a way to see why
      if (k === 'lab' && !st.lab) { if (this.frozen) this.freeze(false); if (st.callback) { st.callback = false; this.listen(false); this.save(); } }
      if (k === 'map' && !st.map) { this.solo = null; this.sel = -1; }
      if (k === 'natural' && this.playing) { this.restart(); return; }
      this.render();
    });
    el.querySelectorAll('[data-act]').forEach((b) => b.onclick = () => this.act(b.dataset.act));
    el.querySelectorAll('[data-bact]').forEach((b) => b.onclick = () => this.birdAct(b.dataset.bact));
    // knobs (big ones: --knob in carol.css / pi.css)
    const knob = (box, [key, label, help], get, set, min = 0, max = 1) => {
      const k = new Knob({ key, label, min, max, help }, { onChange: (v) => set(v) });
      k.setValue(get()); box.appendChild(k.el);
    };
    const kb = el.querySelector('.sc-knobs');
    for (const d of KNOBS) knob(kb, d, () => st[d[0]], (v) => { st[d[0]] = v; this.save(); this.apply(d[0]); });
    const lk = el.querySelector('.sc-labknobs');
    if (lk) for (const d of LAB_KNOBS) knob(lk, d, () => st[d[0]], (v) => { st[d[0]] = v; this.save(); if (d[0] === 'drift' && v < 0.02) this.resetDrift(); if (d[0] === 'swarm') this.birds.forEach((x) => this.app.audio.setParams({ speed: this.speedOf() }, x.s)); });
    const bk = el.querySelector('.sc-birdknobs'), sb = st.birds[this.sel];
    if (bk && sb) {
      knob(bk, ['vol', 'VOLUME', 'This bird\'s level'], () => sb.vol, (v) => { sb.vol = v; this.save(); this.placeSel(); }, 0, 1.5);
      knob(bk, ['pitch', 'PITCH', 'Semitones up or down'], () => sb.pitch, (v) => { sb.pitch = Math.round(v); this.save(); }, -12, 12);
    }
    if (this.cv) {
      const cv = el.querySelector('canvas');
      cv.onpointerdown = (e) => this.down(e); cv.onpointermove = (e) => this.move(e); cv.onpointerup = cv.onpointercancel = (e) => this.up(e);
      if (!this._ro) this._ro = new ResizeObserver(() => this.sizeMap());
      this._ro.disconnect(); this._ro.observe(el.querySelector('.sc-map'));
    }
  }
  /** A knob moved: make it heard now. */
  apply(key) {
    if (key === 'amb') this.ambience();
    if (key === 'space' || key === 'width' || key === 'depth') this.placeAll();
  }
  placeSel() { const b = this.birds.find((x) => x.k === this.sel); if (b) this.placeBird(b); }
  wantFull() {
    const small = document.documentElement.classList.contains('pi') || innerWidth <= 700;
    return ls.get('carol-scene-full-' + (small ? 'small' : 'big'), small);
  }
  expand(on) {
    const small = document.documentElement.classList.contains('pi') || innerWidth <= 700;
    ls.set('carol-scene-full-' + (small ? 'small' : 'big'), on);
    document.body.classList.toggle('scene-full', on);
    requestAnimationFrame(() => { this.render(); this.app.resize && this.app.resize(); });
  }
  pickScene(v) {
    if (v.startsWith('hab:')) return this.loadHabitat(v.slice(4));
    if (v.startsWith('my:')) { const m = this.mine[Number(v.slice(3))]; if (m) { Object.assign(this.st, JSON.parse(JSON.stringify(m.st)), { hab: v }); this.sel = -1; this.save(); this.setAcoustics(); this.restart(); } }
  }
  act(a) {
    if (this.menuOpen && a !== 'freeze') { this.menuOpen = false; if (this._menuClose) { document.removeEventListener('pointerdown', this._menuClose, true); this._menuClose = null; } this.render(); }
    if (a === 'add') {
      if (this.st.birds.length >= MAXBIRDS) { this.app.toast(`Up to ${MAXBIRDS} birds in a scene`); return; }
      this.app.presets.pick((id) => {
        this.st.birds.push({ id, x: 0.15 + 0.7 * Math.random(), y: 0.15 + 0.6 * Math.random(), vol: 1, pitch: 0, on: true });
        if (!this.st.hab.startsWith('my:')) this.st.hab = 'custom';
        this.save(); this.restart();
      }, 'Pick a bird to add to the scene');
    } else if (a === 'save') {
      const name = (prompt('Name this scene', (this.hab() && this.hab().name) || 'My scene') || '').trim(); if (!name) return;
      const st = JSON.parse(JSON.stringify(this.st)); delete st.hab;
      this.mine.push({ name: name.slice(0, 40), st }); ls.set('carol-scenes', this.mine);
      this.st.hab = 'my:' + (this.mine.length - 1); this.save(); this.render(); this.app.toast('Scene saved: ' + name);
    } else if (a === 'share') {
      const st = this.st, data = { b: st.birds.map((b) => [b.id, +b.x.toFixed(3), +b.y.toFixed(3), +(+b.vol).toFixed(2), b.pitch, b.on ? 1 : 0]),
        a: st.acoustics, s: st.sound, p: st.place, k: [st.busy, st.space, st.amb, st.width, st.depth].map((v) => +(+v).toFixed(2)), n: st.natural ? 1 : 0 };
      const url = location.origin + location.pathname + '?scene=' + btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/=+$/, '');
      navigator.clipboard.writeText(url).then(() => this.app.toast('Scene link copied'), () => prompt('Copy this link', url));
    } else if (a === 'freeze') { this.freeze(!this.frozen); this.render(); }
  }
  /** A scene shared by link (?scene=...). */
  readLink() {
    const q = new URLSearchParams(location.search), v = q.get('scene'); if (!v) return false;
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(v))));
      const [busy, space, amb, width, depth] = d.k || [];
      Object.assign(this.st, { hab: 'custom', birds: d.b.filter((x) => this.have(x[0])).map(([id, x, y, vol, pitch, on]) => ({ id, x, y, vol, pitch, on: !!on })),
        acoustics: d.a || 'forest', sound: d.s || 'auto', place: d.p || 'spread', natural: d.n !== 0 },
        busy === undefined ? {} : { busy, space, amb, width, depth });
      this.save();
    } catch { return false; }
    q.delete('scene'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    return true;
  }
  birdAct(a) {
    const sb = this.st.birds[this.sel]; if (!sb) return;
    const b = this.birds.find((x) => x.k === this.sel);
    if (a === 'sing') { if (!this.playing) { this.start().then(() => { const bb = this.birds.find((x) => x.k === this.sel); bb && this.sing(bb, this.app.audio.now + 0.05); }); } else if (b) this.sing(b, this.app.audio.now + 0.05); return; }
    if (a === 'mute') sb.on = !sb.on;
    if (a === 'solo') this.solo = this.solo === this.sel ? null : this.sel;
    if (a === 'del') { this.st.birds.splice(this.sel, 1); this.sel = -1; this.solo = null; if (!this.st.hab.startsWith('my:')) this.st.hab = 'custom'; this.save(); this.restart(); return; }
    this.save(); this.render();
  }

  // ---------------------------------------------------------------- the map (optional: MAP)
  sizeMap() {
    if (!this.cv) return;
    const r = this.cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    if (r.width < 2) return;
    this.cv.width = Math.round(r.width * d); this.cv.height = Math.round(r.height * d); this.dpr = d;
  }
  /** map coordinates (x 0..1 left to right; y 0 near you .. 1 far) <-> canvas pixels */
  px(b) { const W = this.cv.width, H = this.cv.height, m = this.margin(); return [m + b.x * (W - 2 * m), H - m * 1.2 - b.y * (H - m * 2.2)]; }
  margin() { return 30 * (this.dpr || 1) * (document.documentElement.classList.contains('pi') ? 1.3 : 1); }
  radius(b) { return (document.documentElement.classList.contains('pi') ? 34 : 24) * (this.dpr || 1) * (1 - 0.3 * b.y); }
  hit(e) {
    const r = this.cv.getBoundingClientRect(), d = this.dpr || 1, x = (e.clientX - r.left) * d, y = (e.clientY - r.top) * d;
    const all = this.st.birds;
    for (let k = all.length - 1; k >= 0; k--) { const [bx, by] = this.px(all[k]); if (Math.hypot(x - bx, y - by) < this.radius(all[k]) + 10 * d) return k; }
    return -1;
  }
  down(e) {
    e.preventDefault(); try { this.cv.setPointerCapture(e.pointerId); } catch {}
    const k = this.hit(e);
    this.drag = k >= 0 ? { k, x0: e.clientX, y0: e.clientY, moved: false } : null;
    if (k < 0 && this.sel >= 0) { this.sel = -1; this.render(); }
  }
  move(e) {
    const d = this.drag; if (!d) return;
    if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 8) return;
    d.moved = true;
    const r = this.cv.getBoundingClientRect(), dp = this.dpr || 1, m = this.margin(), W = this.cv.width, H = this.cv.height;
    const b = this.st.birds[d.k];
    b.x = clamp(((e.clientX - r.left) * dp - m) / (W - 2 * m), 0, 1);
    b.y = clamp((H - m * 1.2 - (e.clientY - r.top) * dp) / (H - m * 2.2), 0, 1);
    const rb = this.birds.find((x) => x.k === d.k); if (rb) this.placeBird(rb);
  }
  up() {
    const d = this.drag; this.drag = null; if (!d) return;
    if (d.moved) { this.save(); return; }
    const now = performance.now();
    if (this.lastTap && this.lastTap.k === d.k && now - this.lastTap.t < 350) { this.lastTap = null; this.sel = d.k; this.birdAct('sing'); return; }   // tap twice: sing
    this.lastTap = { k: d.k, t: now };
    if (this.sel !== d.k) { this.sel = d.k; this.render(); }
  }
  /** How far away a bird sounds: its map distance, scaled by DEPTH (4 m to 200 m). */
  distM(y) { return 4 * Math.pow(50, y * this.st.depth); }
  img(id) {
    if (this.imgs[id]) return this.imgs[id];
    const b = this.app.index.find((x) => x.id === id), im = new Image();
    im.src = (b && (b.thumb || b.image)) || ''; this.imgs[id] = im; return im;
  }
  loop() {
    if (this._raf) return;
    const frame = () => {
      this._raf = null;
      if (!this.el.classList.contains('on') || !this.cv || !this.cv.isConnected) return;
      this.draw();
      this._raf = requestAnimationFrame(frame);
    };
    this._raf = requestAnimationFrame(frame);
  }
  draw() {
    const c = this.ctx2, W = this.cv.width, H = this.cv.height, d = this.dpr || 1, m = this.margin();
    if (!W || !H) return;
    c.fillStyle = '#171513'; c.fillRect(0, 0, W, H);
    // near / far guide lines and you
    c.strokeStyle = 'rgba(241,236,226,.07)'; c.lineWidth = d;
    for (let i = 0; i <= 4; i++) { const [, py] = this.px({ x: 0, y: i / 4 }); c.beginPath(); c.moveTo(m * 0.5, py); c.lineTo(W - m * 0.5, py); c.stroke(); }
    c.font = `700 ${Math.round((document.documentElement.classList.contains('pi') ? 16 : 12) * d)}px CarolLabel, sans-serif`; c.fillStyle = 'rgba(241,236,226,.35)'; c.textBaseline = 'top';
    c.fillText('FAR', m * 0.5, 6 * d); c.textBaseline = 'bottom'; c.fillText('NEAR', m * 0.5, H - 6 * d);
    // left and right: where you hear each bird comes from its place across the map (with PLACE: SPREAD, scaled by WIDTH)
    c.textBaseline = 'middle'; c.save(); c.translate(m * 0.4, H / 2); c.rotate(-Math.PI / 2); c.textAlign = 'center'; c.fillText('LEFT', 0, 0); c.restore();
    c.save(); c.translate(W - m * 0.4, H / 2); c.rotate(Math.PI / 2); c.textAlign = 'center'; c.fillText('RIGHT', 0, 0); c.restore();
    if (this.st.place !== 'spread') { c.textAlign = 'right'; c.textBaseline = 'top'; c.fillStyle = 'rgba(242,169,59,.6)'; c.fillText(`LEFT-RIGHT: ${PLACE_SHORT[this.st.place]} (PLACE)`, W - m, 6 * d); c.textAlign = 'left'; }
    const yx = W / 2, yy = H - m * 0.45;
    c.fillStyle = 'rgba(242,169,59,.75)'; c.beginPath(); c.moveTo(yx, yy - 10 * d); c.lineTo(yx - 9 * d, yy + 5 * d); c.lineTo(yx + 9 * d, yy + 5 * d); c.closePath(); c.fill();
    const lv = this.app.audio.levels || [];
    this.st.birds.forEach((sb, k) => {
      const [x, y] = this.px(sb), R = this.radius(sb), rb = this.birds.find((q) => q.k === k);
      if (rb) rb.glow = Math.max((lv[rb.s] || 0) * 6, (rb.glow || 0) * 0.85);
      const glow = rb ? clamp(rb.glow, 0, 1) : 0;
      if (glow > 0.04) { c.strokeStyle = `rgba(242,169,59,${0.6 * glow})`; c.lineWidth = 3 * d; c.beginPath(); c.arc(x, y, R + 5 * d + 12 * d * glow, 0, 6.283); c.stroke(); }
      const im = this.img(sb.id);
      c.save(); c.beginPath(); c.arc(x, y, R, 0, 6.283); c.clip();
      c.fillStyle = '#efe6d2'; c.fillRect(x - R, y - R, 2 * R, 2 * R);
      if (im.complete && im.naturalWidth) { const s = Math.max(2 * R / im.naturalWidth, 2 * R / im.naturalHeight) * 1.15; c.drawImage(im, x - im.naturalWidth * s / 2, y - im.naturalHeight * s * 0.42, im.naturalWidth * s, im.naturalHeight * s); }
      if (!sb.on || (this.solo != null && this.solo !== k)) { c.fillStyle = 'rgba(20,19,18,.6)'; c.fillRect(x - R, y - R, 2 * R, 2 * R); }
      c.restore();
      c.strokeStyle = k === this.sel ? '#f2a93b' : sb.on ? 'rgba(242,169,59,.55)' : 'rgba(241,236,226,.25)'; c.lineWidth = (k === this.sel ? 4 : 2) * d;
      c.beginPath(); c.arc(x, y, R, 0, 6.283); c.stroke();
    });
    if (this.frozen) { c.font = `700 ${Math.round(16 * d)}px CarolLabel, sans-serif`; c.fillStyle = 'rgba(159,211,255,.9)'; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText('FROZEN', W / 2, 6 * d); c.textAlign = 'left'; }
  }

  // ---------------------------------------------------------------- sound
  bpm() { return (this.app.seq && this.app.seq.st && this.app.seq.st.bpm) || 100; }
  speedOf() { return clamp(this.st.slow * (1 + this.st.swarm), 0.25, 2); }
  /** The audio graph for the scene's own outputs: dry + the habitat's echo, then FREEZE, then the effects. */
  graph() {
    const audio = this.app.audio, ctx = audio.ctx;
    if (this.g || !ctx) return;
    const G = (v = 1) => { const x = ctx.createGain(); x.gain.value = v; return x; };
    const g = this.g = { dry: G(), conv: ctx.createConvolver(), wet: G(0.7), sum: G(), thru: G(1), fin: G(1), delay: ctx.createDelay(8), fb: G(0), fout: G(0), out: G(1) };
    audio.node.connect(g.dry, 1); audio.node.connect(g.conv, 2);
    g.dry.connect(g.sum); g.conv.connect(g.wet).connect(g.sum);
    g.sum.connect(g.thru).connect(g.out);
    g.sum.connect(g.fin).connect(g.delay); g.delay.connect(g.fb).connect(g.delay); g.delay.connect(g.fout).connect(g.out);
    g.out.connect(audio.fx.input);
    this.setAcoustics();
  }
  setAcoustics() {
    if (!this.g) return;
    const ctx = this.app.audio.ctx, a = this.st.acoustics in ACOUSTICS ? this.st.acoustics : 'forest';
    this.g.conv.buffer = impulse(ctx, a);
    this.g.wet.gain.setTargetAtTime(0.8 * ACOUSTICS[a].wet, ctx.currentTime, 0.1);
  }
  /** FREEZE: the last few seconds of the scene loop; the live birds go quiet until you melt it. */
  freeze(on) {
    if (!this.g) { this.graph(); if (!this.g) return; }
    const ctx = this.app.audio.ctx, t = ctx.currentTime, g = this.g, r = (p, v) => { p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(v, t + 0.03); };
    if (on) { g.delay.delayTime.setValueAtTime(this.st.flen, t); r(g.fin.gain, 0); r(g.fb.gain, 1); r(g.fout.gain, 1); r(g.thru.gain, 0); }
    else { r(g.fin.gain, 1); r(g.fb.gain, 0); r(g.fout.gain, 0); r(g.thru.gain, 1); }
    this.frozen = on;
  }
  /** One bird's place: where you hear it (WIDTH, BIRDS:), how far (DEPTH: level, dullness), how much echo (SPACE). */
  placeBird(b) {
    const audio = this.app.audio, st = this.st, sb = st.birds[b.k] || b.spec, pos = b.spec || sb;
    const dm = this.distM(pos.y), ac = ACOUSTICS[st.acoustics] || ACOUSTICS.forest;
    const gain = Math.min(1, Math.pow(6 / dm, 0.8)) * 0.9 * (sb.vol ?? 1) * (b.spec ? 0.85 : 1);
    const lp = 20000 * Math.pow(6 / dm, 0.45) * ac.hf;
    const send = (0.15 + 0.85 * pos.y * st.depth) * st.space * 1.4;
    if (st.place === 'spread') b.pan = clamp((pos.x - 0.5) * 2 * st.width, -1, 1);
    else if (st.place === 'centre') b.pan = 0;
    else if (b.pan === undefined) b.pan = 0;
    audio.setPan(b.s, b.pan); b.gain = gain;
    audio.setSpace(b.s, gain, lp >= 18000 ? 0 : lp, send);
  }
  placeAll() { for (const b of this.birds) this.placeBird(b); this.showPans(); }
  restart() { const was = this.playing; if (was) this.stop(true); this.render(); if (was) this.start(); }

  async start() {
    const app = this.app, audio = app.audio;
    if (this.playing) this.stop(true);
    const gen = ++this.gen;
    await audio.start().catch(() => {});
    if (!audio.ctx || gen !== this.gen) return;
    this.graph(); this.setAcoustics(); audio.levelsOn(true);
    audio.onDead = (s) => { const b = this.birds.find((x) => x.s === s); if (b) { audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s); this.placeBird(b); } };
    this.playing = true; this.render();
    this.birds = []; this.solo = this.solo ?? null;
    const specs = this.st.birds.map((sb, k) => ({ k, sb }));
    // DUETS: a duetting species alone on the map gets a partner beside it (not saved; drawn small)
    const extra = [];
    if (this.st.natural) {
      for (const { k, sb } of specs) {
        if (this.st.birds.filter((x) => x.id === sb.id).length > 1) continue;
        const ix = this.app.index.find((x) => x.id === sb.id);
        const f = ((ix && ix.tags && ix.tags.features) || []).join(' ');
        if (/duet|carol|group singer|twit-twoo/i.test(f)) extra.push({ k, spec: { id: sb.id, x: clamp(sb.x + 0.07, 0, 1), y: clamp(sb.y + 0.05, 0, 1), vol: sb.vol, pitch: sb.pitch, on: true } });
      }
    }
    let s = SLOT0;
    const load = async (id) => { const data = await app.seq.birdData(id).catch(() => null); return data; };
    for (const { k, sb } of specs) {
      const data = await load(sb.id); if (gen !== this.gen) return; if (!data) continue;
      audio.loadBird(data, s); audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s);
      const b = { k, s: s++, data, id: sb.id, next: audio.now + 0.5 + Math.random() * 3, busyUntil: 0, drift: {} };
      this.birds.push(b); this.placeBird(b);
    }
    for (const { k, spec } of extra) {
      const owner = this.birds.find((x) => x.k === k); if (!owner) continue;
      audio.loadBird(owner.data, s); audio.setParams({ mode: 0, volume: 0.85, speed: this.speedOf() }, s);
      const p = { k: -1, s: s++, data: owner.data, id: spec.id, spec, partnerOf: owner, next: Infinity, busyUntil: 0, drift: {} };
      (owner.partners ||= []).push(spec); owner.partner = p;
      this.birds.push(p); this.placeBird(p);
    }
    this.ambience();
    clearInterval(this.timer);
    this.timer = setInterval(() => this.tick(), 100);
    this.render();
  }
  stop(quiet) {
    const audio = this.app.audio;
    this.playing = false; this.gen++; this.singing = [];
    clearInterval(this.timer); this.timer = null;
    audio.unqueue('scene');
    for (const b of this.birds) { audio.allOff(b.s); audio.setPan(b.s, 0); audio.freeSlot(b.s); }
    this.birds = []; this.inflight = [];
    if (this.frozen) this.freeze(false);
    this.ambience(true);
    audio.levelsOn(false);
    if (!quiet) this.render();
  }

  // ---------------------------------------------------------------- who sings when
  tick() {
    const audio = this.app.audio, now = audio.now, st = this.st;
    // the audio device was suspended (another app took it, the screen slept...): wake it up
    if (audio.ctx && audio.ctx.state !== 'running' && performance.now() - (this._resumeT || 0) > 2000) { this._resumeT = performance.now(); audio.ctx.resume().catch(() => {}); }
    this.inflight = this.inflight.filter((x) => x > now);
    if (st.drift > 0.02) this.driftStep();
    const swarm = st.swarm, cap = document.documentElement.classList.contains('pi') ? 12 : 24;
    for (const b of this.birds) {
      if (b.k < 0 || now < b.next) continue;
      const sb = st.birds[b.k]; if (!sb) continue;
      // the gap to this bird's next call: random (birds don't keep time), shorter with BUSY, far shorter with SWARM
      const mean = (2.5 + 16 * (1 - st.busy)) / (1 + 40 * swarm * swarm);
      b.next = now + (swarm > 0.3 ? 0.05 : 0.6) + -Math.log(1 - Math.random()) * mean;
      if (!sb.on || (this.solo != null && this.solo !== b.k)) continue;
      if (this.inflight.length >= (swarm > 0.02 ? cap : 64)) continue;
      // NATURAL: wait for a gap if someone else is singing (birds really do avoid overlapping)
      if (st.natural && swarm < 0.3) {
        const busy = this.birds.filter((o) => o !== b && o.busyUntil > now);
        if (busy.length && Math.random() < 0.8) { b.next = Math.max(...busy.map((o) => o.busyUntil)) + 0.2 + Math.random() * 0.7; continue; }
      }
      this.sing(b, this.gridTime(now + 0.05));
    }
  }
  gridTime(t) {
    if (this.st.grid === 'off') return t;
    const step = 60 / this.bpm() * Number(this.st.grid);
    return Math.ceil(t / step) * step;
  }
  /** The note a call is played at: the bird's own pitch (or your whistle's), then CHOIR, SLOW, PITCH. */
  noteFor(b, c, want) {
    const sb = this.st.birds[b.k] || b.spec || {};
    let note = want ?? (69 + 12 * Math.log2(c.ref_hz / 440) + (Math.random() - 0.5) * 0.6);
    note += sb.pitch || 0;
    if (this.st.swarm > 0.02) note += (Math.random() - 0.5) * 14 * this.st.swarm;
    if (this.st.choir !== 'off') note = snap(Math.round(note), this.choirPCs());
    note -= 12 * Math.log2(1 / this.st.slow);
    return note;
  }
  choirKey() {
    const sc = this.app.scale || { type: 'pentatonic', root: 0 };
    const type = sc.type === 'bird' || sc.type === 'chromatic' ? 'pentatonic' : sc.type, root = sc.type === 'bird' ? 0 : sc.root || 0;
    return { type, root, label: `${['C', 'C♯', 'D', 'E♭', 'E', 'F', 'F♯', 'G', 'A♭', 'A', 'B♭', 'B'][root]} ${(SCALES[type] || SCALES.pentatonic).label.toLowerCase()}` };
  }
  choirPCs() {
    const k = this.choirKey();
    if (this.st.choir !== 'chords') return scalePCs({ type: k.type, root: k.root });
    // a progression, one chord every two bars: I - V - vi - IV
    const bar = 4 * 60 / this.bpm(), i = Math.floor(this.app.audio.now / (2 * bar)) % 4;
    const [r, minor] = [[0, false], [7, false], [9, true], [5, false]][i];
    return [0, minor ? 3 : 4, 7].map((x) => (k.root + r + x) % 12);
  }
  sing(b, at, want) {
    const audio = this.app.audio, st = this.st, calls = b.data.calls;
    let ci = Math.floor(Math.random() * calls.length);
    if (b.partnerOf && calls.length > 1) ci = (b.lastCi + 1 + Math.floor(Math.random() * (calls.length - 1))) % calls.length;   // a duet partner answers with another call
    const c = calls[ci];
    const sp = this.speedOf(), dur = c.f.length * c.hop / sp;
    const id = 900000 + this.nextId++, note = this.noteFor(b, c, want), w = st.width;
    if (st.place === 'random') { b.pan = (Math.random() * 2 - 1) * w; audio.setPan(b.s, b.pan, at - 0.01); }
    else if (st.place === 'fly') {   // across the field during the call, from one side towards the other
      const p0 = (Math.random() < 0.5 ? -1 : 1) * w * (0.6 + 0.4 * Math.random()), p1 = -p0 * (0.4 + 0.6 * Math.random());
      const steps = Math.max(2, Math.round(dur / 0.08));
      for (let k = 0; k <= steps; k++) audio.setPan(b.s, p0 + (p1 - p0) * k / steps, at - 0.01 + dur * k / steps);
      b.pan = p1;
    }
    if (st.place === 'random' || st.place === 'fly') setTimeout(() => this.showPans(), 60);
    audio.noteOn(id, ci, this.app.tune(note), 0.55 + 0.4 * Math.random() * (1 - 0.5 * st.swarm), at, b.s, 'scene');
    audio.noteOff(id, at + dur + 0.2, b.s, 'scene');
    b.busyUntil = at + dur; b.lastCi = ci;
    { const k = b.k >= 0 ? b.k : b.partnerOf ? b.partnerOf.k : -1; if (k >= 0) { this.singing.push({ k, from: at, until: at + dur }); if (this.singing.length > 64) this.singing.shift(); } } this.inflight.push(at + dur + 0.3); this.lastSing = at + dur;
    const now = audio.now;
    // DUETS: the partner joins in, alternating or overlapping
    if (st.natural && b.partner && Math.random() < 0.85) { b.partner.lastCi = ci; this.sing(b.partner, at + Math.min(dur * 0.6, 0.15 + Math.random() * 0.8)); }
    // ANSWER: another bird of the same kind replies after a short gap (countersinging)
    if (st.natural && !b.partnerOf && st.swarm < 0.3) {
      for (const o of this.birds) if (o !== b && o.k >= 0 && o.id === b.id && Math.random() < 0.7) o.next = Math.min(o.next, at + dur + 0.3 + Math.random() * 1.0);
      if (Math.random() < 0.15) { const others = this.birds.filter((o) => o !== b && o.k >= 0); const o = others[Math.floor(Math.random() * others.length)]; if (o) o.next = Math.min(o.next, at + dur + 0.6 + Math.random() * 1.5); }
    }
    return now;
  }
  /** DRIFT: each bird's voice wanders away from its own settings, slowly (a smooth random walk per knob). */
  driftStep() {
    const t = performance.now(); if (this._dt && t - this._dt < 250) return; this._dt = t;
    const defs = this.app.defs.params, amt = this.st.drift;
    for (const b of this.birds) {
      const vals = {};
      for (const key of DRIFT_KEYS) {
        const p = defs.find((q) => q.key === key); if (!p) continue;
        const w = b.drift[key] = clamp((b.drift[key] || 0) * 0.985 + (Math.random() - 0.5) * 0.12, -1, 1);
        const base = b.data.params[key] ?? p.default;
        vals[key] = clamp(base + w * amt * 0.5 * (p.max - p.min), p.min, p.max);
      }
      this.app.audio.setParams(vals, b.s);
    }
  }
  resetDrift() {
    for (const b of this.birds) {
      const vals = {}; for (const key of DRIFT_KEYS) if (b.data.params[key] !== undefined) vals[key] = b.data.params[key];
      b.drift = {}; this.app.audio.setParams(vals, b.s);
    }
  }

  // ---------------------------------------------------------------- CALL BACK: whistle and they answer
  async listen(on) {
    if (!on) { if (this.mic) { clearInterval(this.mic.timer); this.mic.stream.getTracks().forEach((t) => t.stop()); this.mic = null; } this.heard = ''; return; }
    const audio = this.app.audio;
    try {
      if (!this.playing) await this.start();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false, autoGainControl: false } });
      const ctx = audio.ctx, src = ctx.createMediaStreamSource(stream), an = ctx.createAnalyser();
      an.fftSize = 4096; an.smoothingTimeConstant = 0.2; src.connect(an);
      const bins = new Float32Array(an.frequencyBinCount), hz = ctx.sampleRate / an.fftSize;
      const lo = Math.floor(450 / hz), hi = Math.ceil(8000 / hz);
      let seg = [], quiet = 0;
      const timer = setInterval(() => {
        an.getFloatFrequencyData(bins);
        let pk = lo; for (let i = lo; i < hi; i++) if (bins[i] > bins[pk]) pk = i;
        const sorted = Array.from(bins.subarray(lo, hi)).sort((a, b) => a - b), med = sorted[sorted.length >> 1];
        // ignore while the birds sing (or just did), so they don't answer themselves through the speakers
        const lv = audio.levels || [], loud = this.birds.some((b) => (lv[b.s] || 0) > 0.01) || audio.now < (this.lastSing || 0) + 1.2;
        const tonal = !loud && bins[pk] > -62 && bins[pk] - med > 28;
        if (tonal) { seg.push(pk * hz); quiet = 0; } else if (seg.length) {
          if (++quiet > 2) {
            if (seg.length >= 4) this.answer(seg.sort((a, b) => a - b)[seg.length >> 1]);
            seg = []; quiet = 0;
          }
        }
      }, 40);
      this.mic = { stream, timer };
      this.heard = 'Listening: whistle a note.'; this.render();
    } catch (e) {
      this.st.callback = false; this.save(); this.heard = 'No microphone: ' + (e && e.message ? e.message : 'not allowed');
      this.render();
    }
  }
  answer(f) {
    const audio = this.app.audio;
    const cands = this.birds.filter((b) => b.k >= 0 && this.st.birds[b.k] && this.st.birds[b.k].on);
    if (!cands.length) return;
    const pitchOf = (b) => { const cs = b.data.calls; return cs.reduce((s, c) => s + Math.log2(c.ref_hz), 0) / cs.length; };
    cands.sort((a, b) => Math.abs(pitchOf(a) - Math.log2(f)) - Math.abs(pitchOf(b) - Math.log2(f)));
    const b = cands[Math.random() < 0.7 ? 0 : Math.min(1, cands.length - 1)];
    const want = 69 + 12 * Math.log2(f / 440);
    this.sing(b, audio.now + 0.4 + Math.random() * 0.6, want);
    const name = (this.app.index.find((x) => x.id === b.id) || {}).name || b.id;
    this.heard = `Heard ${(f / 1000).toFixed(2)} kHz: the ${name.toLowerCase()} answers.`;
    const p = this.el.querySelector('.sc-heard'); if (p) p.textContent = this.heard;
  }

  // ---------------------------------------------------------------- background sounds: the habitat's, plus weather
  ambience(off) {
    const ctx = this.app.audio.ctx; if (!ctx) return;
    const kind = off || !this.playing || this.sound() === 'off' ? null : this.sound();
    const cur = this.ambLayers.base;
    if (cur && cur.kind !== kind) {   // crossfade out the old one
      cur.out.gain.setTargetAtTime(0, ctx.currentTime, 0.4);
      (cur.timers || []).forEach((t) => clearTimeout(t));
      setTimeout(() => { try { cur.nodes.forEach((n) => n.stop && n.stop()); cur.out.disconnect(); } catch {} }, 2500);
      delete this.ambLayers.base;
    }
    if (kind && !this.ambLayers.base) { const a = buildAmbience(ctx, kind); a.out.connect(this.app.audio.fx.input); this.ambLayers.base = a; }
    const a = this.ambLayers.base;
    if (a) a.out.gain.setTargetAtTime(0.5 * this.st.amb * this.st.amb, ctx.currentTime, 0.3);
  }
}

/** One background sound, made from noise (nothing recorded, so no birds in it). */
function buildAmbience(ctx, kind) {
  const out = ctx.createGain(); out.gain.value = 0;
  const nodes = [];
  const src = (buf) => { const s = ctx.createBufferSource(); s.buffer = buf; s.loop = true; s.loopEnd = buf.duration; s.start(0, Math.random() * buf.duration); nodes.push(s); return s; };
  const filt = (type, f, q = 0.7) => { const b = ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; };
  const gain = (v) => { const g = ctx.createGain(); g.gain.value = v; return g; };
  const lfo = (rate, depth, param, type = 'sine') => { const o = ctx.createOscillator(), g = gain(depth); o.type = type; o.frequency.value = rate; o.connect(g).connect(param); o.start(); nodes.push(o); return o; };
  const pink = noiseBuffer(ctx, 'pink'), brown = noiseBuffer(ctx, 'brown'), white = noiseBuffer(ctx, 'white');
  const chain = (s, ...n) => { let x = s; for (const y of n) x = x.connect(y); x.connect(out); return n[n.length - 1]; };
  switch (kind) {
    case 'breeze': {   // dark noise rising and falling in slow gusts, plus rustling leaves on top
      const g = gain(0.55), lp = filt('lowpass', 900); chain(src(pink), lp, g); lfo(0.07, 0.35, g.gain); lfo(0.11, 350, lp.frequency);
      const leaves = gain(0.07); chain(src(white), filt('highpass', 3500), leaves); lfo(0.13, 0.05, leaves.gain);
      break;
    }
    case 'wind': {   // strong gusts that also whistle (a resonance sliding up and down)
      const g = gain(0.7), lp = filt('lowpass', 700); chain(src(brown), lp, g); lfo(0.09, 0.5, g.gain); lfo(0.05, 400, lp.frequency);
      const bp = filt('bandpass', 900, 9), w = gain(0.18); chain(src(white), bp, w); lfo(0.06, 500, bp.frequency); lfo(0.09, 0.15, w.gain);
      break;
    }
    case 'creek': {   // running water: bands of noise, each wobbling quickly
      for (const [f, q] of [[500, 1.2], [1200, 1.5], [2600, 2], [4200, 2.5]]) {
        const bp = filt('bandpass', f, q), g = gain(1.1);
        chain(src(pink), bp, g); lfo(5 + Math.random() * 9, 0.75, g.gain); lfo(0.3 + Math.random(), f * 0.25, bp.frequency);
      }
      break;
    }
    case 'rain': {   // a steady hiss of many drops, a soft roar under it, and closer drops on top
      chain(src(white), filt('bandpass', 4500, 0.6), gain(0.4));
      chain(src(brown), filt('lowpass', 400), gain(0.6));
      chain(src(dropsBuffer(ctx, 45, 2500, 6000)), filt('highpass', 1500), gain(0.9));
      break;
    }
    case 'drizzle': {   // water dripping off leaves after rain, with a little air moving
      chain(src(dropsBuffer(ctx, 5, 1200, 3800)), gain(1.8));
      const g = gain(0.4); chain(src(pink), filt('lowpass', 700), g); lfo(0.08, 0.2, g.gain);
      break;
    }
    case 'surf': {   // waves: a swell every ~8 s, the roar rising and the foam hissing on the break
      const roar = gain(0.0), lp = filt('lowpass', 500); chain(src(brown), lp, roar);
      const foam = gain(0.0); chain(src(white), filt('bandpass', 3000, 0.5), foam);
      const swell = ctx.createConstantSource(); swell.offset.value = 0.45; swell.connect(roar.gain); swell.start(); nodes.push(swell);
      lfo(0.12, 0.4, roar.gain); lfo(0.12, 300, lp.frequency);
      const fo = ctx.createConstantSource(); fo.offset.value = 0.08; fo.connect(foam.gain); fo.start(); nodes.push(fo);
      const o = lfo(0.12, 0.08, foam.gain); o.type = 'sawtooth';
      break;
    }
    case 'cicadas': {   // a buzzing band pulsing fast, swelling in and out in slow waves
      const bp = filt('bandpass', 5200, 4), g = gain(0); chain(src(white), bp, g);
      const c = ctx.createConstantSource(); c.offset.value = 0.7; c.connect(g.gain); c.start(); nodes.push(c);
      lfo(180, 0.55, g.gain, 'square'); lfo(0.15, 0.3, g.gain);
      chain(src(pink), filt('lowpass', 600), gain(0.25));
      break;
    }
    case 'night': {   // still air and crickets chirping in short pulses
      const g = gain(0.6); chain(src(pink), filt('lowpass', 450), g); lfo(0.05, 0.2, g.gain);
      for (const [f, pr, cr] of [[4600, 28, 0.9], [5300, 32, 1.3]]) {
        const o = ctx.createOscillator(); o.frequency.value = f;
        const gate = gain(0);
        lfo(pr, 0.02, gate.gain, 'square'); lfo(cr, 0.02, gate.gain, 'square');
        o.connect(gate).connect(out); o.start(); nodes.push(o);
      }
      break;
    }
    case 'town': {   // a far-off low hum of traffic, rising and falling now and then
      const g = gain(0.6); chain(src(brown), filt('lowpass', 250), g); lfo(0.03, 0.2, g.gain);
      chain(src(pink), filt('bandpass', 700, 0.8), gain(0.06));
      break;
    }
    case 'planes': {   // big-city air: moving air and a far traffic hum, and now and then a plane passing over
      const g = gain(0.5); chain(src(brown), filt('lowpass', 220), g); lfo(0.025, 0.15, g.gain);
      const air = gain(0.3), lp = filt('lowpass', 1100); chain(src(pink), lp, air); lfo(0.06, 0.15, air.gain); lfo(0.09, 300, lp.frequency);
      chain(src(pink), filt('bandpass', 650, 0.7), gain(0.05));
      // the first plane soon, then one every 1-3 minutes
      const timers = [];
      const next = (wait) => timers.push(setTimeout(() => { flyover(ctx, out); next(60000 + Math.random() * 120000); }, wait));
      next(6000 + Math.random() * 14000);
      return { kind, out, nodes, timers };
    }
  }
  return { kind, out, nodes };
}

/** A plane passing overhead (25-45 s): jet roar swelling from far off and fading away, getting brighter as it
 *  comes close; a turbine whine that drops in pitch as it passes (Doppler); a low rumble; moving across the sky. */
export function flyover(ctx, dest) {
  const t0 = ctx.currentTime + 0.1, dur = 25 + Math.random() * 20, mid = t0 + dur * (0.45 + 0.1 * Math.random()), end = t0 + dur;
  const dir = Math.random() < 0.5 ? -1 : 1, peak = 0.35 + 0.35 * Math.random();
  const pan = ctx.createStereoPanner(); pan.pan.setValueAtTime(-0.9 * dir, t0); pan.pan.linearRampToValueAtTime(0.9 * dir, end);
  const env = ctx.createGain(); env.gain.setValueAtTime(peak * 0.004, t0);
  env.gain.exponentialRampToValueAtTime(peak, mid); env.gain.exponentialRampToValueAtTime(peak * 0.002, end - 0.5); env.gain.linearRampToValueAtTime(0, end);
  env.connect(pan).connect(dest);
  const stops = [];
  const noise = (kind) => { const s = ctx.createBufferSource(); s.buffer = noiseBuffer(ctx, kind); s.loop = true; s.start(t0, Math.random() * 5); s.stop(end + 0.2); stops.push(s); return s; };
  // the roar: dull far away, brighter overhead
  const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 0.5;
  lp.frequency.setValueAtTime(250, t0); lp.frequency.exponentialRampToValueAtTime(1800, mid); lp.frequency.exponentialRampToValueAtTime(220, end);
  const roar = ctx.createGain(); roar.gain.value = 6; noise('brown').connect(lp); noise('pink').connect(lp); lp.connect(roar).connect(env);
  // the rumble underneath
  const lo = ctx.createBiquadFilter(); lo.type = 'lowpass'; lo.frequency.value = 110;
  const rum = ctx.createGain(); rum.gain.value = 5; noise('brown').connect(lo).connect(rum).connect(env);
  // the turbine whine, falling in pitch as the plane goes past
  const f0 = 1800 + Math.random() * 1400, osc = ctx.createOscillator(); osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(f0 * 1.07, t0); osc.frequency.setValueAtTime(f0 * 1.06, mid - dur * 0.12);
  osc.frequency.linearRampToValueAtTime(f0 * 0.94, mid + dur * 0.12); osc.frequency.setValueAtTime(f0 * 0.94, end);
  const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 14; bp.frequency.value = f0;
  const whine = ctx.createGain(); whine.gain.setValueAtTime(0.0005, t0); whine.gain.exponentialRampToValueAtTime(0.13, mid); whine.gain.exponentialRampToValueAtTime(0.0005, end);
  osc.connect(bp).connect(whine).connect(pan); osc.start(t0); osc.stop(end + 0.2); stops.push(osc);
  setTimeout(() => { try { pan.disconnect(); } catch {} }, (dur + 1) * 1000);
}

/** The echo of a kind of place, made from shaped noise: forest (dense, dark), open (almost dry), canyon (distinct
 *  echoes off rock, then a long tail), wetland (bright, airy), city (short slap-backs off walls). */
const irs = {};
function impulse(ctx, kind) {
  const key = kind + ctx.sampleRate; if (irs[key]) return irs[key];
  const sr = ctx.sampleRate, spec = {
    forest: { len: 1.8, decay: 0.45, dark: 0.82, early: [[0.012, 0.3], [0.023, 0.25], [0.037, 0.2], [0.051, 0.18], [0.068, 0.14]] },
    open: { len: 0.5, decay: 0.09, dark: 0.6, early: [[0.006, 0.45]] },
    canyon: { len: 3.6, decay: 0.9, dark: 0.75, early: [[0.32, 0.55], [0.58, 0.38], [0.93, 0.26], [1.4, 0.16]] },
    wetland: { len: 1.3, decay: 0.32, dark: 0.35, early: [[0.004, 0.5], [0.019, 0.2]] },
    city: { len: 1.4, decay: 0.3, dark: 0.6, early: [[0.06, 0.5], [0.11, 0.35], [0.19, 0.25], [0.27, 0.15]] },
  }[kind] || { len: 1.5, decay: 0.4, dark: 0.7, early: [] };
  const n = Math.floor(spec.len * sr), buf = ctx.createBuffer(2, n, sr);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch); let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / sr, env = Math.exp(-t / spec.decay) * Math.min(1, t / 0.004);
      const a = Math.min(0.97, spec.dark * (0.5 + t / spec.len));   // higher frequencies die first
      lp = (1 - a) * (Math.random() * 2 - 1) + a * lp;
      d[i] = lp * env * 0.5;
    }
    for (const [t, g] of spec.early) {   // distinct reflections, a little different left and right
      const at = Math.floor((t * (ch ? 1.07 : 1)) * sr);
      for (let j = 0; j < 400 && at + j < n; j++) d[at + j] += g * Math.exp(-j / 60) * (Math.random() * 2 - 1);
    }
  }
  return (irs[key] = buf);
}

// noise loops are made once and shared
const bufs = {};
function noiseBuffer(ctx, kind) {
  const key = kind + ctx.sampleRate;
  if (bufs[key]) return bufs[key];
  const sr = ctx.sampleRate, buf = ctx.createBuffer(2, sr * 6, sr);
  for (let c = 0; c < 2; c++) {
    const d = buf.getChannelData(c); let b0 = 0, b1 = 0, b2 = 0, br = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      if (kind === 'white') d[i] = w * 0.5;
      else if (kind === 'brown') { br = (br + 0.02 * w) / 1.02; d[i] = br * 3.5; }
      else { b0 = 0.997 * b0 + 0.029 * w; b1 = 0.985 * b1 + 0.032 * w; b2 = 0.95 * b2 + 0.048 * w; d[i] = (b0 + b1 + b2 + w * 0.02) * 0.6; }
    }
  }
  return (bufs[key] = buf);
}
/** Drops: short decaying pings at random times and pitches, scattered left and right. */
function dropsBuffer(ctx, perSec, fLo, fHi) {
  const key = `drops${perSec}-${fLo}-${ctx.sampleRate}`;
  if (bufs[key]) return bufs[key];
  const sr = ctx.sampleRate, len = sr * 6, buf = ctx.createBuffer(2, len, sr);
  const L = buf.getChannelData(0), R = buf.getChannelData(1);
  for (let k = 0; k < perSec * 6; k++) {
    const at = Math.floor(Math.random() * len), f = fLo * Math.pow(fHi / fLo, Math.random()), a = 0.05 + 0.25 * Math.random() ** 2;
    const pan = Math.random(), dec = sr * (0.006 + 0.02 * Math.random()), n = Math.floor(dec * 5);
    for (let i = 0; i < n; i++) {
      const j = (at + i) % len, s = Math.sin(2 * Math.PI * f * (1 + 0.3 * i / n) * i / sr) * Math.exp(-i / dec) * a;
      L[j] += s * (1 - pan); R[j] += s * pan;
    }
  }
  return (bufs[key] = buf);
}
