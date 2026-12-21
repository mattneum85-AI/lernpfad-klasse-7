// Oberfläche für alle Fächer: Lernpfad, Module, Übungsheft, Mischtraining, Fehlerheft, Lehrplan. Fachspezifisches steht in LP.CFG (fach.js).
{
const L = LP, MODS = L.MODS, byId = Object.fromEntries(MODS.map(m => [m.id, m]));
const main = document.getElementById('main');
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const C = L.CFG, KEY = C.key, CUR = C.rows.find(r => r.cur), rowOf = g => C.rows.find(r => r.g === g), GOAL = 6, LV = ['Grundlagen', 'Anwenden', 'Knobeln', 'Profi'];
// Stufe 4 „Profi“ gibt es nur in Themen, die dafür Aufgaben haben. Sie zählt nicht für die drei Sterne, sondern ist ein Extra.
const has4 = m => !!(m && m.gens[4] && m.gens[4].length), lvOf = m => (has4(m) ? [1, 2, 3, 4] : [1, 2, 3]), any4 = MODS.some(has4);
const LV4TXT = 'Für Profis: lange Aufgabenketten, mehrere Regeln und Gesetze auf einmal, Aufgaben wie im Wettbewerb. Zählt nicht für die Sterne, ist ein Extra.';
let S = {};
try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { S = {}; }
S.p = S.p || {}; S.last = S.last || {}; S.err = S.err || []; S.lv = S.lv || {}; S.done7 = S.done7 || {}; S.days = S.days || {}; if (S.mix === undefined) S.mix = true;
// Jedes Fach legt zusätzlich eine kleine Zusammenfassung ab; die Zugangsseite zeigt daraus den Fortschritt aller Fächer
const FACH = KEY.split('-')[0], SUMKEY = 'lernpfad7.sum.' + FACH;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); localStorage.setItem(SUMKEY, JSON.stringify(summary())); window.LPSich && LPSich.geaendert(); } catch (e) { /* ohne Speicher weiter */ } };
const dayKey = (t = new Date()) => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
const stat = (id, l) => (S.p[id] || {})[l] || { c: 0, a: 0 };
const stars = id => [1, 2, 3].filter(l => stat(id, l).c >= GOAL).length;
const prog = id => [1, 2, 3].reduce((s, l) => s + Math.min(stat(id, l).c, GOAL), 0) / (3 * GOAL);
const acc = id => { let c = 0, a = 0; for (const l of [1, 2, 3]) { c += stat(id, l).c; a += stat(id, l).a; } return a ? c / a : null; };
const days = id => (S.last[id] ? (Date.now() - S.last[id]) / 864e5 : Infinity);
const record = (id, l, ok) => {
  const p = S.p[id] = S.p[id] || {}; const s = p[l] = p[l] || { c: 0, a: 0 }; s.a++; if (ok) s.c++; S.last[id] = Date.now();
  // Übungstage merken (für die Fortschrittsseite), nur die letzten 90 Tage
  const dk = dayKey(), dd = S.days[dk] = S.days[dk] || { a: 0, c: 0 }; dd.a++; if (ok) dd.c++;
  const old = dayKey(new Date(Date.now() - 90 * 864e5)); for (const k of Object.keys(S.days)) if (k < old) delete S.days[k];
  save();
};
const starTxt = n => '★'.repeat(n) + '☆'.repeat(Math.max(0, 3 - n));
const profi = id => stat(id, 4).c >= GOAL;
const due = () => MODS.filter(m => m.grade !== CUR.g).map(m => {
  const d = days(m.id), a = acc(m.id);
  const why = d === Infinity ? 'noch nicht geübt' : a !== null && a < .7 ? `Trefferquote ${Math.round(a * 100)} %` : d < 1 ? 'heute geübt' : `zuletzt vor ${Math.floor(d)} ${Math.floor(d) === 1 ? 'Tag' : 'Tagen'}`;
  return { m, why, score: (d === Infinity ? (rowOf(m.grade).due || 60) : Math.min(d, 60)) + (a !== null && a < .7 ? 40 : 0) };
}).sort((x, y) => y.score - x.score);
const tries = id => [1, 2, 3, 4].reduce((n, l) => n + stat(id, l).a, 0);
const errOf = id => S.err.filter(e => e.mod === id).length;
// Stand eines Themas in Worten (für Kind und Eltern)
const state = m => {
  const n = tries(m.id), a = acc(m.id), s = stars(m.id);
  if (!n) return { k: 'neu', t: 'noch nicht geübt' };
  if (a !== null && a < .7 && n >= 5) return { k: 'wack', t: 'wackelig – noch üben' };
  if (profi(m.id)) return { k: 'profi', t: 'Profi' };
  if (s === 3) return m.grade !== CUR.g && days(m.id) > 30 ? { k: 'due', t: 'sitzt – mal wiederholen' } : { k: 'gut', t: 'sitzt' };
  return { k: 'weg', t: s ? 'auf gutem Weg' : 'angefangen' };
};
function summary() {
  return { t: C.title, file: C.file, at: Date.now(), err: S.err.length, days: S.days,
    rows: C.rows.map(r => ({ g: r.g, t: r.short, cur: !!r.cur })),
    mods: MODS.map(m => ({ id: m.id, s: m.short, g: m.grade, st: stars(m.id), pr: profi(m.id), acc: acc(m.id), n: tries(m.id), last: S.last[m.id] || 0, err: errOf(m.id), k: state(m).k, done: !!S.done7[m.id] })) };
}
const k7active = () => MODS.filter(m => m.grade === CUR.g && (S.done7[m.id] || S.last[m.id]));

// Aufgabentypen eines Themas reihum (gemischt) ausgeben, damit sich nichts direkt wiederholt
const decks = {};
const draw = (m, l) => { const k = m.id + l, gs = m.gens[l]; if (!decks[k] || !decks[k].length) { const prev = decks[k + 'p']; let d; do d = L.shuffle(gs.map((_, i) => i)); while (gs.length > 1 && d[0] === prev); decks[k] = d; } const i = decks[k].shift(); decks[k + 'p'] = i; return gs[i]; };
const gen = (m, l) => {
  if (l === 4 && !has4(m)) l = 3;
  let t;
  for (let k = 0; k < 5 && !t; k++) { try { t = draw(m, l)(); } catch (e) { console.error(m.id, l, e); } }
  return { ...t, mod: m.id, lvl: l };
};

/* ---------- Übungsheft-Karte ---------- */
function card(host, ctx) {
  let task, tries, shown, done;
  const next = () => { task = ctx.next(); tries = 0; shown = false; done = false; draw(); };
  const fb = (t, cls) => { const e = host.querySelector('.fb'); e.className = 'fb ' + cls; e.innerHTML = L.fbHtml(t); };
  const K = () => L.kind(task.a), hand = () => L.HAND[K()], hel = () => host.querySelector('.hd');
  function finish(ok) {
    const bsy = host.querySelector('#bsay'); if (bsy) bsy.hidden = false;
    if (done) return; done = true;
    const first = ok && tries === 1 && !shown;
    if (ctx.kind === 'err') { if (first) S.err = S.err.filter(e => e.id !== task.id); save(); }
    else {
      record(task.mod, task.lvl, ok && !shown && tries <= 2);
      if (!first) { S.err.unshift({ ...task, id: Date.now() + '-' + Math.random().toString(36).slice(2, 6) }); S.err = S.err.slice(0, 40); save(); }
    }
    ctx.done(ok && !shown && tries <= 2, task);
    host.querySelector('#bcheck').textContent = ctx.last && ctx.last() ? 'Auswertung' : 'Nächste Aufgabe';
    const c = host.querySelector('.cnt'); if (c && ctx.count) c.textContent = ctx.count();
    document.querySelectorAll('.errn').forEach(e => e.textContent = S.err.length);
  }
  function check(ci) {
    if (done) return next();
    let ok = true; const msgs = [];
    if (hand()) {
      const r = hand().check(task.a, hand().value(hel()));
      if (!r.ok && /^Bitte/.test(r.msg)) { fb(r.msg, 'bad'); return; }
      tries++;
      if (r.ok) { fb(tries === 1 ? '✓ Richtig!' : '✓ Richtig, im ' + tries + '. Versuch.', 'ok'); hand().reveal(hel(), task.a); finish(true); }
      else { fb('✗ Noch nicht. ' + r.msg + (tries >= 2 ? ' Tipp oder Lösung helfen weiter.' : ' Versuch es noch einmal.'), 'bad'); if (tries >= 3) { hand().reveal(hel(), task.a); showSol(); finish(false); } }
      return;
    }
    if (K() === 'choice') {
      ok = ci === task.a.v; tries++;
      host.querySelectorAll('.opt').forEach((b, i) => { b.disabled = true; if (i === task.a.v) b.classList.add('good'); else if (i === ci) b.classList.add('bad'); });
      if (ok) fb('✓ Richtig!', 'ok'); else { fb('✗ Leider nicht.', 'bad'); showSol(); }
      finish(ok); return;
    }
    task.a.forEach((f, i) => { const inp = host.querySelector('#ans-' + i), r = L.check(f, inp.value); inp.classList.toggle('bad', !r.ok); inp.classList.toggle('good', r.ok); if (!r.ok) { ok = false; if (r.msg) msgs.push(r.msg); } });
    if (msgs.length && msgs.every(m => /Bitte|kann ich nicht|Schreibe|Trenne/.test(m))) { fb(msgs.join(' '), 'bad'); return; }
    tries++;
    if (ok) { fb(tries === 1 ? '✓ Richtig!' : '✓ Richtig, im ' + tries + '. Versuch.', 'ok'); finish(true); }
    else fb('✗ Noch nicht. ' + msgs.join(' ') + (tries >= 2 ? ' Tipp oder Lösung helfen weiter.' : ' Versuch es noch einmal.'), 'bad');
  }
  function showSol() { shown = true; host.querySelector('.sol').hidden = false; const bsy = host.querySelector('#bsay'); if (bsy) bsy.hidden = false; }
  function draw() {
    if (!task) { host.innerHTML = ctx.empty(); return; }
    const fields = hand() ? hand().html(task.a) : K() === 'fields'
      ? `<div class="fields">${task.a.map((f, i) => `<label class="fld${f.wide ? ' wide' : ''}"><span class="fl">${f.l || 'Antwort'}</span><span class="iw"><input id="ans-${i}" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${esc(f.ph || '')}">${f.u ? `<span class="un">${f.u}</span>` : ''}</span></label>`).join('')}</div>`
      : `<div class="opts">${task.a.o.map((o, i) => `<button class="opt" data-i="${i}">${o}</button>`).join('')}</div>`;
    host.innerHTML = `${ctx.head()}
      <div class="paper">
        <div class="tmeta"><span>Aufgabe ${ctx.num()}</span>${task.recap || ctx.kind !== 'mod' ? `<span class="tag">${task.recap ? 'Wiederholung: ' : ''}${byId[task.mod].short}</span>` : ''}<span class="lv" title="Stufe ${task.lvl}">${starTxt(task.lvl)}</span></div>
        <div class="q">${task.q}</div>
        ${task.fig ? `<div class="fgw">${task.fig}${/class="fg"/.test(task.fig) ? '<span class="cap">Skizze, nicht maßstabsgetreu</span>' : ''}</div>` : ''}
        ${fields}
        <div class="fb" aria-live="polite"></div>
        <p class="hint" hidden>Tipp: ${task.hint || 'Lies dir das Merkwissen zu diesem Thema noch einmal durch.'}</p>
        <div class="sol" hidden><b>Lösungsweg</b><div>${task.sol}</div></div>
        <div class="btns"><button class="b pri" id="bcheck">${K() !== 'choice' ? 'Prüfen' : 'Überspringen'}</button><button class="b" id="bhint">Tipp</button><button class="b" id="bsol">Lösung zeigen</button>${task.listen && CAN_SPEAK ? '<button class="b" id="blisten">Anhören</button>' : ''}${task.say && CAN_SPEAK ? '<button class="b" id="bsay" hidden>Satz anhören</button>' : ''}</div>
      </div>`;
    ctx.bind && ctx.bind(host, () => { ctx.reset && ctx.reset(); next(); });
    if (hand()) hand().bind(hel(), task.a, () => check());
    host.querySelector('#bcheck').onclick = () => { if (K() === 'choice' && !done) { done = true; next(); return; } check(); };
    const bs = host.querySelector('#bsay'); if (bs) bs.onclick = () => speak(task.say);
    const bl = host.querySelector('#blisten'); if (bl) bl.onclick = () => speak(task.listen);
    host.querySelector('#bhint').onclick = () => { host.querySelector('.hint').hidden = false; };
    host.querySelector('#bsol').onclick = () => { showSol(); if (hand() && !hel().classList.contains('lock')) hand().reveal(hel(), task.a); if (!done) { if (K() !== 'choice') fb('Schau dir den Lösungsweg an und versuche die nächste Aufgabe.', 'neu'); finish(false); } };
    host.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (!done) check(+b.dataset.i); });
    host.querySelectorAll('input[id^=ans-]').forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    // Fokus auf das erste Bedienelement der neuen Aufgabe (nicht beim ersten Öffnen der Seite)
    const f = host.querySelector('#ans-0, .opt, .hd-chip, .hd-rng'); if (f && ctx.focus) f.focus({ preventScroll: true });
    ctx.focus = true;
  }
  next();
}

const PDEF = { mods: [C.defMod], lv: [1, 2], n: 10, mix: true, act: true, sol: true, kurz: true, wis: true };
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
// Vorlesen (Englisch) mit der Sprachausgabe des Browsers; offline nur, wenn das Gerät eine englische Stimme hat
const CAN_SPEAK = typeof speechSynthesis !== 'undefined';
function speak(t) { try { const u = new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g, '').replace(/_+/g, ' ')); u.lang = 'en-GB'; u.rate = .9; const vs = speechSynthesis.getVoices(); const v = vs.find(x => /^en[-_]GB/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
// Zusatzseiten eines Fachs (z. B. Vokabeltrainer): LP.CFG.views = { name: main => … }
L.speak = speak; L.CAN_SPEAK = CAN_SPEAK; L.esc = esc;
const XV = C.views || {};
// Die Seiten (gemeinsam/seite-*.js) bekommen den Zustand und die Helfer; jede liefert ihre Ansichten zurück
const X = { L, MODS, byId, main, esc, C, KEY, CUR, rowOf, GOAL, LV, has4, lvOf, any4, LV4TXT, S, FACH, SUMKEY, save, dayKey, stat, stars, prog, acc, days, record, starTxt, profi, due, tries, errOf, state, summary, k7active, decks, draw, gen, card, PDEF, inFrame };
const V = Object.assign({}, ...(L.PAGES || []).map(p => p(X)));
for (const n of ['viewStart', 'viewMod', 'viewMix', 'viewErr', 'viewPrint', 'viewProg', 'viewLP']) if (!V[n]) throw new Error('Seite fehlt: ' + n + ' (Skript gemeinsam/seite-*.js nicht geladen)');
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'start';
  const v = byId[h] ? 'mod' : ['lehrplan', 'mix', 'fehlerheft', 'drucken', 'fortschritt'].includes(h) || XV[h] ? h : 'start';
  if (XV[v]) XV[v](main);
  else ({ start: V.viewStart, lehrplan: V.viewLP, mix: V.viewMix, fehlerheft: V.viewErr, drucken: V.viewPrint, fortschritt: V.viewProg, mod: () => V.viewMod(byId[h]) })[v]();
  document.querySelectorAll('.nav a').forEach(a => { const on = a.getAttribute('href') === '#' + (v === 'mod' ? 'start' : v); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
  document.querySelectorAll('.errn').forEach(e => e.textContent = S.err.length);
  window.scrollTo(0, 0);
  // Seitentitel und Fokus: Bildschirmleser und Tastatur landen nach dem Wechsel auf der neuen Überschrift
  const h1 = main.querySelector('h1'), ht = h1 ? h1.textContent.trim() : '';
  document.title = ht && ht !== C.title ? `${ht} – ${C.title}` : C.title;
  if (route.done && h1) { h1.tabIndex = -1; h1.focus({ preventScroll: true }); }
  route.done = true;
}
// Beim Drucken alle aufklappbaren Abschnitte zeigen, danach wieder wie vorher
let openBefore = [];
window.addEventListener('beforeprint', () => { openBefore = [...document.querySelectorAll('details.ms, details.wq')].filter(d => !d.open); openBefore.forEach(d => { d.open = true; }); });
window.addEventListener('afterprint', () => { openBefore.forEach(d => { d.open = false; }); openBefore = []; });
window.addEventListener('hashchange', route);
route();
save(); // Zusammenfassung für die Zugangsseite auf den neuen Stand bringen
// Offline-Nutzung auf dem Tablet, wenn die Seite über https gehostet wird
if ('serviceWorker' in navigator && location.protocol === 'https:' && !inFrame) { try { navigator.serviceWorker.register(C.sw || 'sw.js', { scope: C.swScope || './' }).catch(() => {}); } catch (e) { /* nicht verfügbar */ } }
}
