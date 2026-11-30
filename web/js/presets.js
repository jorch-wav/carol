// The bird menu (tap the bird's name, or turn the BIRD knob): a wall of plate cards in one scroll.
// BROWSE BY picks how the wall is grouped: PLACE (field guide: realms), FAMILY (encyclopedia: orders, then families),
// VOICE (how the sound is made) or SOUND (what it sounds like). Every group says why its birds belong together.
// PLACES filters every view to the places you pick (several at once). Tap a card to load the bird; its i button
// opens the details (plates, names, range, groups).
import { icon } from './icons.js';
import { LENSES, ORDERS, FAMILY_VOICE, VOICES, SOUNDS } from './browse.js';

const FAV = 'Favourites', FAMOUS = 'Famous voices';
const esc = (t) => String(t ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const VOICE_NAME = Object.fromEntries(VOICES.map((v) => [v[0], v[1]]));
const SOUND_NAME = Object.fromEntries(SOUNDS.map((v) => [v[0], v[1]]));

export class Presets {
  constructor(app) {
    this.app = app;
    this.el = document.getElementById('presets');
    this.wall = document.getElementById('psWall');
    this.lensEl = document.getElementById('psLens');
    this.jump = document.getElementById('psJump');
    this.placesBtn = document.getElementById('psPlacesBtn');
    this.placesEl = document.getElementById('psPlaces');
    this.info = document.getElementById('psInfo');
    this.q = ''; this.hi = -1; this.flat = []; this.infoId = null;
    this.favs = new Set(lsGet('carol-favs', []));
    this.lens = LENSES.some((l) => l[0] === lsGet('carol-browse', 'place')) ? lsGet('carol-browse', 'place') : 'place';
    this.places = new Set(lsGet('carol-places', []));
    const search = document.getElementById('psSearch');
    search.oninput = () => { this.q = search.value.trim().toLowerCase(); this.render(); this.wall.scrollTop = 0; };
    this.el.querySelector('[data-close]').onclick = () => this.close();
    this.el.addEventListener('pointerdown', (e) => { if (e.target === this.el) this.close(); });
    this.placesBtn.onclick = () => { this.placesEl.hidden = !this.placesEl.hidden; this.renderPlaces(); };
    this.wall.addEventListener('scroll', () => this.markJump(), { passive: true });
  }

  // ---------------------------------------------------------------- what is shown
  /** Does the bird live in one of the picked places? (no places picked = everywhere) */
  inPlaces(b) {
    if (!this.places.size) return true;
    return [...(b.areas || []), ...(b.introduced || [])].some((a) => this.places.has(a));
  }
  /** The groups of the current view: {name, sub, about, tip, test(bird)}, only those with birds. */
  groups() {
    const idx = this.app.index;
    let out = [];
    if (this.lens === 'family') {
      // the tree of life: orders and families in the IOC sequence (bird.tax = [order rank, family rank])
      const rank = (b) => (b.tax || [99, 99]);
      const byTax = [...idx].filter((b) => !b.mine).sort((a, b) => rank(a)[0] - rank(b)[0] || rank(a)[1] - rank(b)[1] || (a.family || '').localeCompare(b.family || '') || a.name.localeCompare(b.name));
      this._taxOrder = new Map(byTax.map((b, i) => [b.id, i]));
      const orders = [...new Set(byTax.map((b) => b.order).filter(Boolean))];
      out = orders.map((o) => ({ name: (ORDERS[o] || [o])[0], sub: o, about: (ORDERS[o] || [])[1] || '', test: (b) => !b.mine && b.order === o, fams: true }));
    } else if (this.lens === 'voice') {
      out = VOICES.map(([k, name, sub, about, tip]) => ({ name, sub, about, tip, test: (b) => !b.mine && b.voice === k }));
    } else if (this.lens === 'sound') {
      out = SOUNDS.map(([k, name, about]) => ({ name, sub: '', about, test: (b) => !b.mine && (b.sound || []).includes(k) }));
    } else {
      const known = this.app.collections || [];
      const names = [...new Set(idx.map((b) => b.collection || ''))];
      out = known.filter((c) => names.includes(c.name)).map((c) => ({ name: c.name, sub: c.region, about: c.about }));
      for (const n of names) if (!out.some((c) => c.name === n)) out.push({ name: n, sub: '' });
      for (const c of out) { const n = c.name; c.test = (b) => (b.collection || '') === n; }
    }
    out.unshift({ name: FAMOUS, sub: 'start here', about: 'Some of the most famous bird voices in the world. Tap one, then play the keys.', test: (b) => b.famous, extra: true });
    out.unshift({ name: FAV, sub: 'your favourites', about: 'Tap the star on any bird to add it here.', test: (b) => this.favs.has(b.id), extra: true });
    for (const g of out) {
      g.birds = idx.filter((b) => g.test(b) && this.inPlaces(b));
      if (g.fams) g.birds.sort((a, b) => this._taxOrder.get(a.id) - this._taxOrder.get(b.id));
    }
    return out.filter((g) => g.birds.length);
  }
  found() {
    const q = this.q;
    return this.app.index.filter((b) => [b.name, b.sci, b.family, b.family_name, b.order, (ORDERS[b.order] || [])[0], b.collection, b.range,
      VOICE_NAME[b.voice], ...(b.sound || []).map((k) => SOUND_NAME[k]), ...((b.tags && b.tags.region) || []), ...((b.tags && b.tags.features) || []),
      ...[...(b.areas || []), ...(b.introduced || [])].map((a) => (this.app.areaNames || {})[a])].join(' ').toLowerCase().includes(q));
  }
  toggleFav(id) { this.favs.has(id) ? this.favs.delete(id) : this.favs.add(id); lsSet('carol-favs', [...this.favs]); }

  // ---------------------------------------------------------------- drawing
  render() {
    this.renderLens(); this.renderPlaces();
    const gs = this.q ? [{ name: 'Search', sub: '', birds: this.found(), about: '' }] : this.groups();
    if (this.q) gs[0].name = gs[0].birds.length ? `${gs[0].birds.length} found` : 'No birds match';
    this.gs = gs;
    // jump chips: every group, wrapping (never scrolling off the side)
    this.jump.innerHTML = this.q ? '' : gs.map((g, i) => `<button data-g="${i}">${esc(g.name)} <i>${g.birds.length}</i></button>`).join('');
    this.jump.querySelectorAll('[data-g]').forEach((b) => b.onclick = () => {
      const h = this.wall.querySelector(`.ps-grp[data-g="${b.dataset.g}"]`); if (h) this.wall.scrollTo({ top: h.offsetTop - this.wall.offsetTop, behavior: 'smooth' });
    });
    // the wall
    const cur = this.app.bird && this.app.bird.id;
    this.flat = [];
    let html = '';
    gs.forEach((g, gi) => {
      html += `<section class="ps-grp" data-g="${gi}"><h3 class="ps-gh"><b>${esc(g.name)}</b><small>${esc(g.sub || '')}${g.sub ? ' · ' : ''}${g.birds.length} bird${g.birds.length === 1 ? '' : 's'}</small></h3>`;
      if (g.about || g.tip) html += `<p class="ps-ga">${esc(g.about || '')}${g.tip ? ` <b>${esc(g.tip)}</b>` : ''}</p>`;
      html += '<div class="ps-grid">';
      let fam = null;
      for (const b of g.birds) {
        if (g.fams && b.family !== fam) {
          fam = b.family;
          html += `<div class="ps-fam"><span>${esc(b.family_name || b.family)}</span> <i>${esc(b.family)}</i>${FAMILY_VOICE[b.family] ? `<p>${esc(FAMILY_VOICE[b.family])}</p>` : ''}</div>`;
        }
        const k = this.flat.length; this.flat.push(b);
        html += `<div class="ps-card${b.id === cur ? ' cur' : ''}" role="button" tabindex="0" data-k="${k}">
          <img loading="lazy" alt="" src="${esc(b.thumb || b.image || '')}">
          <span class="nm">${esc(b.name)}</span>
          ${b.match != null ? `<span class="m">${Math.round(b.match)}%</span>` : ''}
          <button class="ps-fav${this.favs.has(b.id) ? ' on' : ''}" data-fav="${esc(b.id)}" title="Favourite">${icon(this.favs.has(b.id) ? 'star' : 'starOff')}</button>
          <button class="ps-i" data-info="${esc(b.id)}" title="About this bird">i</button>
        </div>`;
      }
      html += '</div></section>';
    });
    this.wall.innerHTML = html;
    this.wall.querySelectorAll('.ps-card').forEach((c) => {
      c.onclick = (e) => {
        if (e.target.closest('[data-fav]')) { e.stopPropagation(); const id = e.target.closest('[data-fav]').dataset.fav; this.toggleFav(id); this.render(); return; }
        if (e.target.closest('[data-info]')) { e.stopPropagation(); this.showInfo(e.target.closest('[data-info]').dataset.info); return; }
        const b = this.flat[+c.dataset.k];
        if (this.pickCb) {   // picking a bird for the scene, not loading it
          if (b.mine) { this.app.toast('Pick one of Carol\'s birds (saved sounds can\'t join a scene)'); return; }
          const cb = this.pickCb; this.close(); cb(b.id); return;
        }
        this.app.loadBird(b.id); this.close();
      };
    });
    this.hi = Math.min(this.hi, this.flat.length - 1);
    this.markHi(false); this.markJump();
  }
  renderLens() {
    this.lensEl.innerHTML = '<span>BROWSE BY</span>' + LENSES.map(([k, label, help]) => `<button data-l="${k}" title="${help}" class="${k === this.lens ? 'on' : ''}">${label}</button>`).join('');
    this.lensEl.querySelectorAll('[data-l]').forEach((b) => b.onclick = () => this.setLens(b.dataset.l));
    this.lensEl.hidden = !!this.q;
  }
  setLens(l) {
    if (l === this.lens) return;
    this.lens = l; lsSet('carol-browse', l);
    this.render(); this.toCurrent();
  }
  /** Areas Carol has birds in, in field-guide order; pick any number. */
  renderPlaces() {
    const names = this.app.areaNames || {};
    const have = new Set(this.app.index.flatMap((b) => [...(b.areas || []), ...(b.introduced || [])]));
    const areas = Object.keys(names).filter((a) => have.has(a) && a !== 'WORLD');
    for (const a of [...this.places]) if (!areas.includes(a)) this.places.delete(a);
    const picked = areas.filter((a) => this.places.has(a)).map((a) => names[a]);
    this.placesBtn.innerHTML = `${icon('map')}<span>${picked.length ? esc(picked.length > 2 ? `${picked.slice(0, 2).join(', ')} +${picked.length - 2}` : picked.join(', ')) : 'All places'}</span>`;
    this.placesBtn.classList.toggle('on', picked.length > 0);
    this.placesBtn.hidden = !!this.q;
    if (this.placesEl.hidden) return;
    this.placesEl.innerHTML = `<button data-a="" class="${this.places.size ? '' : 'on'}">All places</button>` +
      areas.map((a) => `<button data-a="${a}" class="${this.places.has(a) ? 'on' : ''}">${esc(names[a])}</button>`).join('') +
      '<button class="ps-done">DONE</button>';
    this.placesEl.querySelectorAll('[data-a]').forEach((b) => b.onclick = () => {
      const a = b.dataset.a;
      if (!a) this.places.clear(); else if (this.places.has(a)) this.places.delete(a); else this.places.add(a);
      lsSet('carol-places', [...this.places]); this.render();
    });
    this.placesEl.querySelector('.ps-done').onclick = () => { this.placesEl.hidden = true; this.renderPlaces(); };
  }
  /** Light the jump chip of the group at the top of the wall. */
  markJump() {
    if (!this.jump.children.length) return;
    const top = this.wall.scrollTop + 8;
    let on = 0;
    this.wall.querySelectorAll('.ps-grp').forEach((s) => { if (s.offsetTop - this.wall.offsetTop <= top) on = +s.dataset.g; });
    this.jump.querySelectorAll('[data-g]').forEach((b) => b.classList.toggle('on', +b.dataset.g === on));
  }
  markHi(scroll = true) {
    this.wall.querySelectorAll('.ps-card.hi').forEach((c) => c.classList.remove('hi'));
    const c = this.wall.querySelector(`.ps-card[data-k="${this.hi}"]`);
    if (c) { c.classList.add('hi'); if (scroll) c.scrollIntoView({ block: 'nearest' }); }
  }
  /** Scroll to the bird on screen, in its own group (not Favourites / Famous voices). */
  toCurrent() {
    const id = this.app.bird && this.app.bird.id;
    let k = -1;
    const cards = [...this.wall.querySelectorAll('.ps-card')];
    for (const c of cards) {
      const g = this.gs[+c.closest('.ps-grp').dataset.g];
      if (this.flat[+c.dataset.k].id === id) { k = +c.dataset.k; if (!g.extra) break; }
    }
    this.hi = k;
    const c = this.wall.querySelector(`.ps-card[data-k="${k}"]`);
    if (c) this.wall.scrollTop = Math.max(0, c.offsetTop - this.wall.offsetTop - 120);
    this.markHi(false); this.markJump();
  }

  // ---------------------------------------------------------------- one bird's details
  showInfo(id) {
    const b = this.app.index.find((x) => x.id === id); if (!b) return;
    this.infoId = id;
    const p = this.app.plateOf(b), n = this.app.plates(b).length, names = this.app.areaNames || {};
    const where = [...(b.areas || [])].map((a) => names[a]).filter(Boolean);
    const intro = [...(b.introduced || [])].map((a) => names[a]).filter(Boolean);
    this.info.innerHTML = `<div class="pi-card">
      <button class="x pi-x" aria-label="Close">${icon('close')}</button>
      <figure class="pi-plate"><img alt="" src="${esc(p ? p.image : b.image)}"><figcaption>${esc(p ? p.caption : '')}${n > 1 ? ` (${this.app.plateIndex(b) + 1}/${n})` : ''}</figcaption>
        ${n > 1 ? '<div class="pi-nav"><button data-p="-1">‹</button><button data-p="1">›</button></div>' : ''}</figure>
      <div class="pi-text">
        <h3>${esc(b.name)}</h3>
        <p class="pi-sci"><i>${esc(b.sci || '')}</i> ${esc(b.authority || '')}</p>
        ${b.family ? `<p><span>FAMILY</span> ${esc(b.family_name || b.family)} <i>${esc(b.family)}</i>${b.order ? ` · ${esc((ORDERS[b.order] || [b.order])[0])}` : ''}</p>` : ''}
        ${b.range ? `<p><span>LIVES</span> ${b.endemic ? '<em class="endemic">ENDEMIC</em> ' : ''}${esc(b.range)}</p>` : (where.length ? `<p><span>LIVES</span> ${esc(where.join(', '))}${intro.length ? `; introduced to ${esc(intro.join(', '))}` : ''}</p>` : '')}
        ${b.voice ? `<p><span>VOICE</span> ${esc(VOICE_NAME[b.voice] || '')}</p>` : ''}
        ${(b.sound || []).length ? `<p><span>SOUNDS</span> ${esc(b.sound.map((k) => SOUND_NAME[k]).join(' · '))}</p>` : ''}
        ${b.match != null ? `<p><span>MATCH</span> ${Math.round(b.match)}% to the real recordings</p>` : ''}
        <div class="pi-btns">
          <button class="rocker on" data-go="load">PLAY THIS BIRD</button>
          ${b.mine ? '' : `<button class="rocker pi-fav${this.favs.has(b.id) ? ' on' : ''}" data-go="fav">${icon(this.favs.has(b.id) ? 'star' : 'starOff')} ${this.favs.has(b.id) ? 'FAVOURITE' : 'ADD TO FAVOURITES'}</button>`}
          ${b.mine ? '' : '<button class="rocker" data-go="learn">LEARN</button>'}
          ${b.mine ? '<button class="rocker" data-go="del">DELETE</button>' : ''}
        </div>
      </div></div>`;
    this.info.hidden = false;
    this.info.querySelector('.pi-x').onclick = () => this.hideInfo();
    this.info.onclick = (e) => { if (e.target === this.info) this.hideInfo(); };
    this.info.querySelectorAll('[data-p]').forEach((x) => x.onclick = () => { this.app.setPlate(b, this.app.plateIndex(b) + +x.dataset.p); });
    this.info.querySelector('[data-go="load"]').onclick = () => { this.hideInfo(); this.app.loadBird(b.id); this.close(); };
    const fb = this.info.querySelector('[data-go="fav"]');
    if (fb) fb.onclick = () => { this.toggleFav(b.id); this.showInfo(b.id); this.render(); };
    const lb = this.info.querySelector('[data-go="learn"]');
    if (lb) lb.onclick = async () => { this.hideInfo(); this.close(); await this.app.loadBird(b.id); this.app.learn.open && this.app.learn.open(); };
    const del = this.info.querySelector('[data-go="del"]');
    if (del) del.onclick = () => { if (confirm(`Delete "${b.name}"?`)) { this.hideInfo(); this.app.deleteMyPreset(b.id).then(() => this.render()); } };
  }
  hideInfo() { this.info.hidden = true; this.infoId = null; }
  /** Called when a bird's plate changes (main.js): keep the details sheet in step. */
  showPlate() { if (this.infoId) this.showInfo(this.infoId); }

  // ---------------------------------------------------------------- open, close, the BIRD knob
  open() {
    if (!this.el.hidden) return;
    const search = document.getElementById('psSearch'); search.value = ''; this.q = '';
    this.placesEl.hidden = true; this.hideInfo();
    this.el.hidden = false; this.render(); this.toCurrent();
  }
  close() { this.el.hidden = true; this.hideInfo(); clearTimeout(this.idle); this.pickCb = null; this.el.querySelector('.ps-head h2').textContent = 'BIRDS'; }
  /** Open the wall to pick a bird for something else (the scene's + BIRD): tapping a card calls cb(id). */
  pick(cb, title) {
    this.close(); this.open(); this.pickCb = cb;
    this.el.querySelector('.ps-head h2').textContent = title || 'PICK A BIRD';
  }
  /** BIRD knob turned by d steps: move along the wall; it loads where you stop. */
  step(d) {
    this.open();
    if (!this.flat.length) return;
    this.hi = this.hi < 0 ? 0 : (this.hi + d + this.flat.length) % this.flat.length;
    this.markHi();
    clearTimeout(this.idle);
    this.idle = setTimeout(() => this.confirm(false), 1400);
  }
  confirm(close = true) {
    const b = this.flat[this.hi];
    if (b && (!this.app.bird || b.id !== this.app.bird.id)) this.app.loadBird(b.id);
    this.wall.querySelectorAll('.ps-card').forEach((c) => c.classList.toggle('cur', b && this.flat[+c.dataset.k].id === b.id));
    clearTimeout(this.idle);
    if (close) this.close(); else this.idle = setTimeout(() => this.close(), 2500);
  }
}
