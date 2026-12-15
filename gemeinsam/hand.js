// Aufgaben für die Hand: Karten legen (ordnen, zuordnen), Pfeil auf dem Zahlenstrahl verschieben, Winkel einstellen.
// Bedienung: tippen, mit Finger oder Maus ziehen oder mit der Tastatur. Auf dem Arbeitsblatt werden daraus Papier-Aufgaben.
// Antwortformate (in task.a, nur Daten, damit sie im Fehlerheft gespeichert werden können):
//   { t: 'ord', items: [...richtige Reihenfolge], lab: [...] (optional: feste Begriffe links = Zuordnen), row: true (Satzbau in einer Zeile), alt: [[...]] (weitere richtige Reihenfolgen) }
//   { t: 'nl', a, b (Bereich in Schritten), v (Ziel in Schritten), lab: [[Schritt, 'Text'], …], tick: 1, big: 0 (Schritte je langem Strich), tol: 0 }
//   { t: 'ang', v (Grad), max: 180 | 360, step: 5, tol: 0, scale: true (Winkelmesser sichtbar) }
{
const L = LP, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const ABC = 'ABCDEFGHIJKLMNOP';
L.A.ord = (items, o = {}) => ({ t: 'ord', items, ...o });
L.A.nl = (a, b, v, lab, o = {}) => ({ t: 'nl', a, b, v, lab, ...o });
L.A.ang = (v, o = {}) => ({ t: 'ang', v, max: 180, step: 5, ...o });
const H = L.HAND = {};
L.kind = a => (Array.isArray(a) ? 'fields' : a && H[a.t] ? a.t : 'choice');
// Neue Aufgabentypen an ein Modul hängen (in js/hand.js jedes Fachs)
L.HADD = (id, lvl, gens) => { const m = L.MODS.find(x => x.id === id); if (!m) { console.error('Hand: Modul fehlt', id); return; } m.gens[lvl] = (m.gens[lvl] || []).concat(gens); };

/* ---------- Karten legen ---------- */
H.ord = {
  html(a) {
    const n = a.items.length, order = L.shuffle([...Array(n).keys()]);
    if (n > 1 && order.every((x, i) => x === i)) order.push(order.shift());
    return `<div class="hd hd-ord${a.row ? ' hd-row' : ''}${a.lab ? ' lab' : ''}">
      <p class="hd-t">${a.lab ? 'Lege jede Karte neben den passenden Begriff.' : 'Lege die Karten in die richtige Reihenfolge.'} Tippen legt eine Karte in das nächste freie Feld, nochmal tippen nimmt sie zurück. Du kannst die Karten auch ziehen.</p>
      <ol class="hd-slots">${a.items.map((_, i) => `<li class="hd-slot"><span class="hd-lab">${a.lab ? a.lab[i] : (i + 1) + '.'}</span><span class="hd-drop" data-s="${i}" aria-label="Feld ${i + 1}${a.lab ? ': ' + esc(plain(a.lab[i])) : ''}"></span></li>`).join('')}</ol>
      <div class="hd-pool" aria-label="Karten zum Legen">${order.map(i => `<button type="button" class="hd-chip" data-i="${i}">${a.items[i]}</button>`).join('')}</div>
    </div>`;
  },
  bind(el, a) {
    const pool = el.querySelector('.hd-pool'), drops = [...el.querySelectorAll('.hd-drop')];
    const where = c => (c.parentElement.classList.contains('hd-drop') ? c.parentElement : pool);
    const put = (c, target) => {
      const from = where(c);
      if (target === pool) { pool.append(c); return; }
      const other = target.querySelector('.hd-chip');
      if (other && other !== c) { if (from === pool) pool.append(other); else from.append(other); }
      target.append(c);
    };
    const tap = c => { if (el.classList.contains('lock')) return; if (where(c) === pool) { const f = drops.find(d => !d.firstElementChild); if (f) put(c, f); } else put(c, pool); c.focus(); };
    let drag = null, skipClick = false;
    el.addEventListener('click', e => { const c = e.target.closest('.hd-chip'); if (!c) return; if (skipClick) { skipClick = false; return; } tap(c); });
    el.addEventListener('keydown', e => {
      const c = e.target.closest('.hd-chip'); if (!c || el.classList.contains('lock')) return;
      const d = where(c); if (d === pool) return;
      const s = +d.dataset.s, k = { ArrowUp: -1, ArrowLeft: -1, ArrowDown: 1, ArrowRight: 1 }[e.key];
      if (!k || !drops[s + k]) return;
      e.preventDefault(); put(c, drops[s + k]); c.focus();
    });
    el.addEventListener('pointerdown', e => {
      const c = e.target.closest('.hd-chip'); if (!c || el.classList.contains('lock') || e.button > 0) return;
      drag = { c, x: e.clientX, y: e.clientY, on: false };
      try { c.setPointerCapture(e.pointerId); } catch (x) { /* ohne Festhalten weiter */ }
    });
    el.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on && Math.hypot(dx, dy) < 8) return;
      drag.on = true; drag.c.classList.add('drag'); drag.c.style.transform = `translate(${dx}px,${dy}px)`;
      const t = document.elementFromPoint(e.clientX, e.clientY);
      el.querySelectorAll('.over').forEach(x => x.classList.remove('over'));
      const z = t && (t.closest('.hd-slot') || t.closest('.hd-pool')); if (z && el.contains(z)) z.classList.add('over');
    });
    const end = e => {
      if (!drag) return;
      const { c, on } = drag; drag = null;
      c.classList.remove('drag'); c.style.transform = '';
      el.querySelectorAll('.over').forEach(x => x.classList.remove('over'));
      if (!on) return;
      skipClick = true; setTimeout(() => { skipClick = false; }, 400);
      const t = e.type === 'pointerup' ? document.elementFromPoint(e.clientX, e.clientY) : null;
      const slot = t && t.closest('.hd-slot'), toPool = t && t.closest('.hd-pool');
      if (slot && el.contains(slot)) put(c, slot.querySelector('.hd-drop'));
      else if (toPool && el.contains(toPool)) put(c, pool);
      c.focus();
    };
    el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end);
  },
  value: el => [...el.querySelectorAll('.hd-drop')].map(d => { const c = d.querySelector('.hd-chip'); return c ? +c.dataset.i : -1; }),
  check(a, v) {
    if (v.some(x => x < 0)) return { ok: false, msg: 'Bitte lege alle Karten ab.' };
    const got = v.map(i => plain(a.items[i]));
    const ok = [a.items, ...(a.alt || [])].some(r => r.every((x, i) => plain(x) === got[i]));
    const right = v.filter((x, i) => plain(a.items[x]) === plain(a.items[i])).length;
    return { ok, msg: ok ? '' : `${right} von ${v.length} Karten liegen richtig.` };
  },
  reveal(el, a) {
    el.classList.add('lock');
    const v = H.ord.value(el), okAll = H.ord.check(a, v).ok;
    el.querySelectorAll('.hd-drop').forEach((d, i) => { const c = d.querySelector('.hd-chip'); d.parentElement.classList.toggle('good', okAll || (!!c && plain(a.items[+c.dataset.i]) === plain(a.items[i]))); d.parentElement.classList.toggle('bad', !okAll && (!c || plain(a.items[+c.dataset.i]) !== plain(a.items[i]))); });
    if (!okAll) el.insertAdjacentHTML('beforeend', `<p class="hd-right"><b>Richtig:</b> ${a.items.map((x, i) => a.lab ? `${a.lab[i]} – ${x}` : x).join(a.lab ? '; ' : ' → ')}</p>`);
  },
  print(a) {
    const order = L.shuffle([...Array(a.items.length).keys()]);
    const cards = `<div class="tk-cards">${order.map((i, k) => `<span><b>${ABC[k]}</b> ${a.items[i]}</span>`).join('')}</div>`;
    return a.lab
      ? `${cards}<table class="tk-match">${a.lab.map(l => `<tr><td>${l}</td><td class="tk-box"></td></tr>`).join('')}</table>`
      : `${cards}<div class="tk-ans">Reihenfolge (Buchstaben): ${a.items.map(() => '<span class="tk-box"></span>').join(' ')}</div>`;
  },
};

/* ---------- Zahlenstrahl ---------- */
const X0 = 20, X1 = 300;
const nlX = (a, u) => X0 + (u - a.a) / (a.b - a.a) * (X1 - X0);
const nlSvg = (a, sol) => {
  let s = `<line x1="${X0 - 8}" y1="34" x2="${X1 + 10}" y2="34"/><path class="hd-ah" d="M${X1 + 14},34 l-9,-5 v10 z"/>`;
  const tick = a.tick || 1;
  for (let u = a.a; u <= a.b + 1e-9; u += tick) { const big = a.big ? Math.abs((u - a.a) % a.big) < 1e-9 : false, x = nlX(a, u).toFixed(1); s += `<line class="hd-tk${big ? ' big' : ''}" x1="${x}" y1="${big ? 25 : 28}" x2="${x}" y2="${big ? 43 : 40}"/>`; }
  for (const [u, t] of a.lab || []) { const x = nlX(a, u).toFixed(1); s += `<line class="hd-tk big" x1="${x}" y1="24" x2="${x}" y2="44"/><text x="${x}" y="62" text-anchor="middle">${t}</text>`; }
  if (sol) s += `<path class="hd-solm" d="M${nlX(a, a.v).toFixed(1)},30 l-8,-16 h16 z"/>`;
  return `<svg class="fg hd-nls" viewBox="0 0 330 70" aria-hidden="true">${s}</svg>`;
};
H.nl = {
  html(a) {
    let start = Math.round((a.a + a.b) / 2); if (Math.abs(start - a.v) <= (a.tol || 0) + 1e-9) start = a.a;
    return `<div class="hd hd-nl"><p class="hd-t">Verschiebe den roten Punkt mit dem Finger, der Maus oder den Pfeiltasten.</p>
      <div class="hd-nlw">${nlSvg(a)}<input type="range" class="hd-rng" min="${a.a}" max="${a.b}" step="1" value="${start}" aria-label="Punkt auf dem Zahlenstrahl"></div></div>`;
  },
  bind(el, a, enter) {
    const r = el.querySelector('.hd-rng'), n = a.b - a.a;
    const vt = () => r.setAttribute('aria-valuetext', `Strich ${+r.value - a.a} von ${n}`);
    vt();
    r.addEventListener('input', () => { el.dataset.touched = 1; vt(); });
    r.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); enter(); } });
  },
  value: el => (el.dataset.touched ? +el.querySelector('.hd-rng').value : null),
  check(a, v) {
    if (v === null) return { ok: false, msg: 'Bitte verschiebe den roten Punkt an die richtige Stelle.' };
    const ok = Math.abs(v - a.v) <= (a.tol || 0) + 1e-9;
    return { ok, msg: ok ? '' : (v < a.v ? 'Die gesuchte Stelle liegt weiter rechts.' : 'Die gesuchte Stelle liegt weiter links.') };
  },
  reveal(el, a) { el.classList.add('lock'); el.querySelector('.hd-rng').disabled = true; el.querySelector('.hd-nls').outerHTML = nlSvg(a, true); el.insertAdjacentHTML('beforeend', '<p class="hd-right">Das blaue Dreieck zeigt die richtige Stelle.</p>'); },
  print: a => `<div class="tk-fig tk-nl">${nlSvg(a)}</div><div class="tk-ans">Markiere die Stelle mit einem Kreuz.</div>`,
};

/* ---------- Winkel einstellen ---------- */
const angGeo = a => (a.max > 180 ? { cx: 160, cy: 160, h: 320, r: 120 } : { cx: 160, cy: 172, h: 196, r: 132 });
const angSvg = (a, w, sol, paper) => {
  const g = angGeo(a), rad = d => d * Math.PI / 180, P = (d, r) => [(g.cx + r * Math.cos(rad(d))).toFixed(1), (g.cy - r * Math.sin(rad(d))).toFixed(1)];
  let s = '';
  if (!paper && a.scale !== false) {
    const full = a.max > 180;
    s += full ? `<circle class="hd-pro" cx="${g.cx}" cy="${g.cy}" r="${g.r}"/>` : `<path class="hd-pro" d="M${g.cx - g.r},${g.cy} A${g.r},${g.r} 0 0 1 ${g.cx + g.r},${g.cy} Z"/>`;
    for (let d = 0; d < (full ? 360 : 181); d += 10) { const [x1, y1] = P(d, g.r), [x2, y2] = P(d, g.r - (d % 30 ? 8 : 14)); s += `<line class="hd-tk" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`; if (d % 30 === 0) { const [tx, ty] = P(d, g.r - 28); s += `<text class="sm" x="${tx}" y="${(+ty + (d % 180 ? 5 : -9)).toFixed(1)}" text-anchor="middle">${d}°</text>`; } }
  }
  const arcPath = d => { if (d <= 0) return ''; if (d >= 359.9) return `<circle class="hd-arc" cx="${g.cx}" cy="${g.cy}" r="34"/>`; const [x, y] = P(d, 34); return `<path class="hd-arc" d="M${g.cx},${g.cy} L${g.cx + 34},${g.cy} A34,34 0 ${d > 180 ? 1 : 0} 0 ${x},${y} Z"/>`; };
  s += paper ? '' : arcPath(w);
  const [ex, ey] = P(0, g.r + 14);
  s += `<line class="hd-ray" x1="${g.cx}" y1="${g.cy}" x2="${ex}" y2="${ey}"/>`;
  if (!paper) { const [mx, my] = P(w, g.r + 14); s += `<line class="hd-ray hd-mov" x1="${g.cx}" y1="${g.cy}" x2="${mx}" y2="${my}"/><circle class="hd-knob" cx="${mx}" cy="${my}" r="11"/>`; }
  if (sol) { const [sx, sy] = P(a.v, g.r + 14); s += `<line class="hd-ray hd-solr" x1="${g.cx}" y1="${g.cy}" x2="${sx}" y2="${sy}"/>`; }
  s += `<circle class="hd-vx" cx="${g.cx}" cy="${g.cy}" r="4"/><text x="${g.cx - 14}" y="${g.cy + 22}" text-anchor="end">S</text>`;
  return `<svg class="fg hd-angs" viewBox="0 0 320 ${g.h + (paper ? 0 : 0)}" aria-hidden="true">${s}</svg>`;
};
H.ang = {
  html: a => `<div class="hd hd-ang"><p class="hd-t">Dreh den roten Schenkel: am Punkt ziehen, auf den Winkelmesser tippen oder den Regler unten benutzen.</p>
    <div class="hd-angw">${angSvg(a, 0)}</div>
    <input type="range" class="hd-rng" min="0" max="${a.max}" step="${a.step || 5}" value="0" aria-label="Winkel einstellen"></div>`,
  bind(el, a, enter) {
    const r = el.querySelector('.hd-rng'), w = el.querySelector('.hd-angw'), g = angGeo(a), st = a.step || 5;
    const draw = () => { w.innerHTML = angSvg(a, +r.value); r.setAttribute('aria-valuetext', a.scale === false ? 'Schenkel gedreht' : r.value + ' Grad'); };
    const set = d => { r.value = Math.min(a.max, Math.max(0, Math.round(d / st) * st)); el.dataset.touched = 1; draw(); };
    r.addEventListener('input', () => { el.dataset.touched = 1; draw(); });
    r.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); enter(); } });
    let on = false;
    const fromEv = e => {
      const b = w.firstElementChild.getBoundingClientRect(), k = 320 / b.width;
      let d = Math.atan2(g.cy - (e.clientY - b.top) * k, (e.clientX - b.left) * k - g.cx) * 180 / Math.PI; if (d < 0) d += 360;
      if (a.max <= 180 && d > 180) d = d > 270 ? 0 : 180;
      set(d);
    };
    w.addEventListener('pointerdown', e => { if (el.classList.contains('lock')) return; on = true; try { w.setPointerCapture(e.pointerId); } catch (x) { /* ohne Festhalten weiter */ } fromEv(e); });
    w.addEventListener('pointermove', e => { if (on) fromEv(e); });
    w.addEventListener('pointerup', () => { on = false; }); w.addEventListener('pointercancel', () => { on = false; });
  },
  value: el => (el.dataset.touched ? +el.querySelector('.hd-rng').value : null),
  check(a, v) {
    if (v === null) return { ok: false, msg: 'Bitte dreh den roten Schenkel.' };
    const ok = Math.abs(v - a.v) <= (a.tol || 0) + 1e-9;
    return { ok, msg: ok ? '' : (v < a.v ? 'Der Winkel ist noch zu klein.' : 'Der Winkel ist zu groß.') };
  },
  reveal(el, a) {
    el.classList.add('lock'); const r = el.querySelector('.hd-rng'); r.disabled = true;
    el.querySelector('.hd-angw').innerHTML = angSvg(a, el.dataset.touched ? +r.value : 0, true);
    el.insertAdjacentHTML('beforeend', `<p class="hd-right">Der blaue Schenkel zeigt ${a.v}°.</p>`);
  },
  print: a => `<div class="tk-fig tk-ang">${angSvg(a, 0, false, true)}</div><div class="tk-ans">Zeichne den zweiten Schenkel mit dem Geodreieck.</div>`,
};
}
