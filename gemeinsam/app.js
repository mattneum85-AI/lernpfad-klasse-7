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
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); localStorage.setItem(SUMKEY, JSON.stringify(summary())); } catch (e) { /* ohne Speicher weiter */ } };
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
  const fb = (t, cls) => { const e = host.querySelector('.fb'); e.className = 'fb ' + cls; e.innerHTML = t; };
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
    if (!Array.isArray(task.a)) {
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
    const fields = Array.isArray(task.a)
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
        <div class="btns"><button class="b pri" id="bcheck">${Array.isArray(task.a) ? 'Prüfen' : 'Überspringen'}</button><button class="b" id="bhint">Tipp</button><button class="b" id="bsol">Lösung zeigen</button>${task.listen && CAN_SPEAK ? '<button class="b" id="blisten">Anhören</button>' : ''}${task.say && CAN_SPEAK ? '<button class="b" id="bsay" hidden>Satz anhören</button>' : ''}</div>
      </div>`;
    ctx.bind && ctx.bind(host, () => { ctx.reset && ctx.reset(); next(); });
    host.querySelector('#bcheck').onclick = () => { if (!Array.isArray(task.a) && !done) { done = true; next(); return; } check(); };
    const bs = host.querySelector('#bsay'); if (bs) bs.onclick = () => speak(task.say);
    const bl = host.querySelector('#blisten'); if (bl) bl.onclick = () => speak(task.listen);
    host.querySelector('#bhint').onclick = () => { host.querySelector('.hint').hidden = false; };
    host.querySelector('#bsol').onclick = () => { showSol(); if (!done) { if (Array.isArray(task.a)) fb('Schau dir den Lösungsweg an und versuche die nächste Aufgabe.', 'neu'); finish(false); } };
    host.querySelectorAll('.opt').forEach(b => b.onclick = () => { if (!done) check(+b.dataset.i); });
    host.querySelectorAll('input[id^=ans-]').forEach(inp => inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    const f = host.querySelector('#ans-0'); if (f && ctx.focus) f.focus({ preventScroll: true });
    ctx.focus = true;
  }
  next();
}

/* ---------- Ansichten ---------- */
function station(m, i) {
  const p = Math.round(prog(m.id) * 100), s = stars(m.id);
  return `<a class="st" href="#${m.id}" aria-label="${esc(m.title)}: ${s} von 3 Sternen">
    <span class="ring" style="--p:${p}"><b>${i}</b></span><span class="sl">${m.short}</span><span class="ss">${starTxt(s)}</span></a>`;
}
function viewStart() {
  
  const lastM = byId[S.lastMod], d = due().slice(0, 4), act = k7active();
  main.innerHTML = `
  <section class="band hero">
    <div class="wrap">
      <h1>${C.title}</h1>
      <p class="lead">${C.lead}</p>
      <div class="map">${C.rows.map(r => `
        <p class="rowt">${r.t}</p>
        <div class="row">${MODS.filter(m => m.grade === r.g).map((m, i) => station(m, i + 1)).join('')}</div>`).join('')}
      </div>
    </div>
  </section>
  <section class="band">
    <div class="wrap two">
      <div>
        <h2>Heute üben</h2>
        <div class="acts">
          <a class="act pri" href="#mix"><b>Mischtraining</b><span>10 Aufgaben: ${CUR.short} und fällige Wiederholung</span></a>
          ${lastM ? `<a class="act" href="#${lastM.id}"><b>Weiter mit ${lastM.short}</b><span>${starTxt(stars(lastM.id))} · zuletzt geübt</span></a>` : ''}
          <a class="act" href="#fehlerheft"><b>Fehlerheft</b><span><span class="errn">${S.err.length}</span> Aufgaben zum Nachüben</span></a>
          ${C.acts || ''}
        </div>
        <p class="note">${act.length ? `Im Mischtraining aus ${CUR.short}: ${act.map(m => m.short).join(', ')}.` : `Tipp: Hake in jedem Modul aus ${CUR.short} an, ob das Thema im Unterricht schon dran war. Dann kommt es ins Mischtraining.`}</p>
      </div>
      <div>
        <h2>Zum Wiederholen fällig</h2>
        <ul class="due">${d.map(x => `<li><a href="#${x.m.id}">${x.m.title}</a><span>${x.why}</span></li>`).join('')}</ul>
      </div>
    </div>
  </section>
  <section class="band tint">
    <div class="wrap">
      <h2>So funktionieren die Stufen</h2>
      <div class="lvls${any4 ? ' l4' : ''}">
${[...C.lvls, ...(any4 ? [C.lvl4 || LV4TXT] : [])].map((t, i) => `
        <div><b>${'★'.repeat(i + 1)} ${LV[i]}</b><p>${t}</p></div>`).join('')}
      </div>
      <p class="note">Jede 4. Aufgabe in einem Modul mit Vorwissen ist eine Wiederholung aus den Themen, auf denen es aufbaut. Ein Stern gibt es für ${GOAL} richtige Aufgaben einer Stufe. Falsch gelöste Aufgaben landen im Fehlerheft. Der Fortschritt wird nur in diesem Browser gespeichert.</p>
    </div>
  </section>`;
}

function viewMod(m) {
  S.lastMod = m.id; save();
  main.innerHTML = `
  <section class="band mhead">
    <div class="wrap">
      <p class="crumb"><a href="#start">Lernpfad</a> · ${rowOf(m.grade).crumb} · ${m.area}</p>
      <h1>${m.title}</h1>
      <p class="ks">Lehrplan: ${m.ks} · ${starTxt(stars(m.id))}${profi(m.id) ? ' · Profi geschafft' : ''}</p>
      ${m.needs.length ? `<p class="needs">Baut auf: ${m.needs.map(n => `<a href="#${n}">${byId[n].short}</a>`).join('')}</p>` : ''}
      ${m.book ? `<p class="needs">Im Schulbuch: ${m.book}</p>` : ''}
      <div class="jump"><a href="#" data-j="sum">Merkwissen</a><a href="#" data-j="card">Aufgaben</a>
      ${m.grade === CUR.g ? `<label class="chk"><input type="checkbox" id="done7" ${S.done7[m.id] ? 'checked' : ''}> Im Unterricht schon behandelt</label>` : ''}</div>
    </div>
  </section>
  <div class="wrap mgrid">
    <article class="sum" id="sum"><h2>Merkwissen</h2>${m.sum}
      ${(L.ACT && L.ACT[m.id]) ? `<h3>Zum Anfassen</h3><ul class="actl">${L.ACT[m.id].map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
      <p><a class="b" href="#drucken" id="tosheet">Arbeitsblatt zu diesem Thema drucken</a></p></article>
    <aside class="prac" id="card"></aside>
  </div>`;
  main.querySelectorAll('[data-j]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.j).scrollIntoView({ behavior: 'smooth' }); });
  main.querySelector('#tosheet').onclick = () => { S.print = { ...(S.print || PDEF), mods: [m.id] }; save(); };
  const d7 = main.querySelector('#done7'); if (d7) d7.onchange = () => { S.done7[m.id] = d7.checked; save(); };
  const st = { n: 0, right: 0, lvl: Math.min(S.lv[m.id] || 1, lvOf(m).length) };
  card(document.getElementById('card'), {
    kind: 'mod',
    head: () => `<div class="ctl"><div class="seg${has4(m) ? ' l4' : ''}" role="group" aria-label="Stufe">${lvOf(m).map(l => `<button data-l="${l}" class="${l === st.lvl ? 'on' : ''}" aria-pressed="${l === st.lvl}">${LV[l - 1]}<span>${'★'.repeat(l)}</span></button>`).join('')}</div>
      <div class="ctl2">${m.needs.length ? `<label class="chk"><input type="checkbox" id="mixchk" ${S.mix ? 'checked' : ''}> Wiederholung einmischen</label>` : '<span></span>'}<span class="cnt">${st.right} von ${st.n} richtig</span></div></div>`,
    num: () => st.n + 1,
    count: () => `${st.right} von ${st.n} richtig`,
    next: () => {
      if (S.mix && m.needs.length && st.n % 4 === 3) { const r = byId[L.pick(m.needs)]; const t = gen(r, Math.min(st.lvl, 2)); t.recap = true; return t; }
      return gen(m, st.lvl);
    },
    done: ok => { st.n++; if (ok) st.right++; },
    bind: (host, redo) => {
      host.querySelectorAll('.seg button').forEach(b => b.onclick = () => { st.lvl = +b.dataset.l; S.lv[m.id] = st.lvl; save(); redo(); });
      const mc = host.querySelector('#mixchk'); if (mc) mc.onchange = () => { S.mix = mc.checked; save(); };
    },
  });
}

function viewMix() {
  const act = k7active(), d = due().map(x => x.m), q = [];
  const nk = act.length ? 6 : 0;
  for (let i = 0; i < nk; i++) { const m = act[i % act.length]; q.push([m, Math.min(3, stars(m.id) + 1)]); }
  for (let i = 0; q.length < 10; i++) { const m = d[i % 4]; q.push([m, Math.min(2, stars(m.id) + 1)]); }
  const queue = L.shuffle(q), res = [];
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Mischtraining</h1>
    <p class="ks">${act.length ? `${CUR.short}: ${act.map(m => m.short).join(', ')} · Wiederholung: ${d.slice(0, 4).map(m => m.short).join(', ')}` : `Nur Wiederholung, weil noch kein Thema aus ${CUR.short} als behandelt markiert ist: ${d.slice(0, 4).map(m => m.short).join(', ')}`}. Die Stufe passt sich deinen Sternen an.</p></div></section>
    <div class="wrap narrow"><div id="card"></div></div>`;
  let i = 0;
  card(document.getElementById('card'), {
    kind: 'mix',
    head: () => `<div class="ctl"><div class="bar"><span style="width:${res.length * 10}%"></span></div><span class="cnt">${res.filter(r => r.ok).length} von ${res.length} richtig</span></div>`,
    num: () => `${Math.min(i, 10)} von 10`,
    count: () => `${res.filter(r => r.ok).length} von ${res.length} richtig`,
    last: () => res.length >= 10,
    next: () => { if (i >= queue.length) return null; const [m, l] = queue[i++]; return gen(m, l); },
    done: (ok, t) => res.push({ ok, m: t.mod }),
    empty: () => {
      const ok = res.filter(r => r.ok).length, bad = [...new Set(res.filter(r => !r.ok).map(r => r.m))];
      return `<div class="paper done"><p class="big">${ok} von ${res.length}</p><p>${ok >= 9 ? 'Sehr stark!' : ok >= 7 ? 'Gut gemacht.' : ok >= 5 ? 'Solide – da geht noch was.' : 'Dranbleiben lohnt sich.'}</p>
        ${bad.length ? `<p>Schau dir das Merkwissen noch einmal an: ${bad.map(id => `<a href="#${id}">${byId[id].short}</a>`).join(', ')}</p>` : ''}
        <div class="btns"><button class="b pri" id="again">Neues Mischtraining</button><a class="b" href="#fehlerheft">Fehlerheft (<span class="errn">${S.err.length}</span>)</a></div></div>`;
    },
  });
}

function viewErr() {
  const list = S.err.slice().reverse(); let i = 0;
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Fehlerheft</h1>
    <p class="ks">Aufgaben, die nicht im ersten Versuch geklappt haben. Löst du sie hier im ersten Versuch richtig, verschwinden sie.</p></div></section>
    <div class="wrap narrow"><div id="card"></div></div>`;
  card(document.getElementById('card'), {
    kind: 'err',
    head: () => `<div class="ctl"><span class="cnt"><span class="errn">${S.err.length}</span> im Fehlerheft</span></div>`,
    num: () => `${i} von ${list.length}`,
    next: () => (i < list.length ? list[i++] : null),
    done: () => {},
    empty: () => `<div class="paper done"><p class="big">${S.err.length ? 'Runde geschafft' : 'Alles erledigt'}</p><p>${S.err.length ? `Noch ${S.err.length} Aufgaben im Fehlerheft.` : 'Im Fehlerheft liegt gerade nichts.'}</p><div class="btns">${S.err.length ? '<a class="b pri" href="#fehlerheft" id="againE">Noch eine Runde</a>' : ''}<a class="b" href="#mix">Mischtraining</a></div></div>`,
  });
}
main.addEventListener('click', e => {
  if (e.target.closest('#again')) viewMix();
  if (e.target.closest('#againE')) { e.preventDefault(); viewErr(); }
});

/* ---------- Arbeitsblatt zum Ausdrucken ---------- */
const PDEF = { mods: [C.defMod], lv: [1, 2], n: 10, mix: true, act: true, sol: true, kurz: true, wis: true };
const inFrame = (() => { try { return window.self !== window.top; } catch (e) { return true; } })();
function viewPrint() {
  const P = S.print = { ...PDEF, ...(S.print || {}) };
  const grp = (g, t) => `<div class="pg"><b>${t}</b>${MODS.filter(m => m.grade === g).map(m => `<label class="chk"><input type="checkbox" name="pm" value="${m.id}" ${P.mods.includes(m.id) ? 'checked' : ''}> ${m.short}</label>`).join('')}</div>`;
  main.innerHTML = `<section class="band mhead noprint"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Arbeitsblatt zum Ausdrucken</h1>
    <p class="ks">Themen und Stufen wählen, Blatt erstellen, ausdrucken. Rechenaufgaben haben ein Karofeld, kurze Aufgaben (Ankreuzen, kurze Grundaufgaben) stehen platzsparend in zwei Spalten. Oben fragt „Das brauchst du“ kurz das nötige Wissen und Vorgehen ab. Jede Aufgabe hat ein Kästchen zum Abhaken. Das Lösungsblatt kommt auf eine eigene Seite – zum Selbstkorrigieren mit Rotstift.</p></div></section>
  <div class="wrap pform noprint">
    <div class="pgrid">${C.rows.map(r => grp(r.g, r.short)).join('')}
      <div class="pg"><b>Stufen</b>${(any4 ? [1, 2, 3, 4] : [1, 2, 3]).map(l => `<label class="chk"><input type="checkbox" name="pl" value="${l}" ${P.lv.includes(l) ? 'checked' : ''}> ${'★'.repeat(l)} ${LV[l - 1]}</label>`).join('')}
        <b class="mt">Umfang</b><label class="chk">Aufgaben <select id="pn">${[6, 10, 15, 20, 30, 40, 50, 60].map(n => `<option ${n === P.n ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
        <label class="chk"><input type="checkbox" id="pwis" ${P.wis ? 'checked' : ''}> Wissensabfrage vorab („Das brauchst du“)</label>
        <label class="chk"><input type="checkbox" id="pmix" ${P.mix ? 'checked' : ''}> Wiederholung einmischen</label>
        <label class="chk"><input type="checkbox" id="pact" ${P.act ? 'checked' : ''}> „Zum Anfassen“-Übung</label>
        <label class="chk"><input type="checkbox" id="psol" ${P.sol ? 'checked' : ''}> Lösungsblatt anhängen</label>
        <label class="chk"><input type="checkbox" id="pkurz" ${P.kurz ? 'checked' : ''}> Kurze Aufgaben platzsparend (zweispaltig)</label></div>
    </div>
    <div class="btns"><button class="b pri" id="mk">Neues Blatt erstellen</button><button class="b" id="pr">Drucken</button></div>
    <p class="note">${inFrame ? 'Hier in der Claude-Vorschau ist Drucken gesperrt. Öffne die Datei ${C.file} auf dem Rechner – dort druckt der Knopf (oder Strg + P). ' : ''}Tipp: Im Druckdialog „Hintergrundgrafiken“ einschalten, dann wird das Karomuster mitgedruckt.</p>
  </div>
  <div id="sheet" class="sheetwrap"></div>`;
  const read = () => {
    P.mods = [...main.querySelectorAll('[name=pm]:checked')].map(i => i.value);
    P.lv = [...main.querySelectorAll('[name=pl]:checked')].map(i => +i.value);
    P.mods = P.mods.filter(id => byId[id]); if (!P.mods.length) P.mods = [C.defMod]; if (!P.lv.length) P.lv = [1];
    P.n = +main.querySelector('#pn').value; P.mix = main.querySelector('#pmix').checked; P.act = main.querySelector('#pact').checked; P.sol = main.querySelector('#psol').checked; P.kurz = main.querySelector('#pkurz').checked; P.wis = main.querySelector('#pwis').checked; save();
  };
  // Kurz = wenig zu schreiben: Ankreuzaufgaben und kurze ★-Aufgaben ohne Bild und ohne Tabelle
  const plain = s => String(s).replace(/<[^>]+>/g, '');
  const isKurz = t => !t.fig && !/<(table|svg)/i.test(t.q) && plain(t.q).length < 190
    && (!Array.isArray(t.a) ? t.a.o.length <= 4
      : (t.lvl === 1 && t.a.length <= 2) || (t.lvl === 2 && t.a.length === 1 && plain(t.q).length < 70));
  const build = () => {
    read();
    const mods = P.mods.map(id => byId[id]), lv = P.lv.slice().sort(), gen0 = [];
    const needs = [...new Set(mods.flatMap(m => m.needs))].filter(id => !P.mods.includes(id));
    const seen = new Set();
    const fresh = (m, l) => { let t; for (let k = 0; k < 8; k++) { t = gen(m, l); if (!seen.has(t.q)) break; } seen.add(t.q); return t; };
    for (let i = 0; i < P.n; i++) {
      const l = lv[Math.floor(i * lv.length / P.n)];
      if (P.mix && needs.length && i % 4 === 3) { const t = fresh(byId[L.pick(needs)], Math.min(l, 2)); t.recap = true; gen0.push(t); continue; }
      gen0.push(fresh(mods[i % mods.length], l));
    }
    // Kurze Aufgaben zuerst (zweispaltig), danach die Aufgaben mit Rechenfeld – fortlaufend nummeriert
    const kurz = P.kurz ? gen0.filter(isKurz) : [], lang = gen0.filter(t => !kurz.includes(t)), tasks = [...kurz, ...lang];
    const tk = (t, i, k) => `<li class="tk${k ? ' tk-k' : ''}">
        <div class="tk-h"><b>${i + 1}</b><span class="tk-lv">${starTxt(t.lvl)}</span>${t.recap ? `<span class="tk-tag">Wiederholung: ${byId[t.mod].short}</span>` : ''}<span class="tk-ok">☐ richtig</span></div>
        <div class="tk-q">${t.q}</div>${t.fig ? `<div class="tk-fig">${t.fig}</div>` : ''}
        ${k && !Array.isArray(t.a) ? '' : `<div class="tk-work ${k ? 'w0 wl' + t.lvl : 'w' + t.lvl}"></div>`}${ans(t)}</li>`;
    const acts = P.act ? L.shuffle(mods).slice(0, 2).map(m => [m.short, L.pick((L.ACT || {})[m.id] || [''])]).filter(a => a[1]) : [];
    const ans = t => Array.isArray(t.a)
      ? `<div class="tk-ans">${t.a.map(f => `<span${f.wide ? ' class="wd"' : ''}>${f.l || 'Antwort'}: <i class="ln"></i>${f.u ? ' ' + f.u : ''}</span>`).join('')}</div>`
      : `<div class="tk-opt">${t.a.o.map(o => `<span>☐ ${o}</span>`).join('')}</div>`;
    // Wissensabfrage: je nach Blattgröße 3 bis 5 Fragen, reihum aus den gewählten Themen
    const pools = P.wis ? mods.map(m => L.shuffle(((L.WISSEN || {})[m.id] || []).slice())).filter(p => p.length) : [], wis = [];
    for (let i = 0, nw = P.n <= 10 ? 3 : P.n <= 30 ? 4 : 5; wis.length < nw && pools.some(p => p.length); i++) { const p = pools[i % pools.length]; if (p.length) wis.push(p.shift()); }
    const today = new Date().toLocaleDateString('de-DE');
    document.getElementById('sheet').innerHTML = `<div class="sheet">
      <header class="sh-h"><div><b>${C.sheet}</b><span>${mods.map(m => m.title).join(' · ')}</span></div><div class="sh-n"><span>Name: <i class="ln"></i></span><span>Datum: ${today}</span></div></header>
      ${wis.length ? `<section class="tk-wis"><h3>Das brauchst du <span>– erst beantworten, dann rechnen</span></h3><ol>${wis.map(w => `<li>${w[0]}<div class="wln"></div></li>`).join('')}</ol></section>` : ''}
      ${kurz.length ? `<h3 class="tk-sec">Kurz und knapp</h3><ol class="tks tks-k">${kurz.map((t, i) => tk(t, i, true)).join('')}</ol>` : ''}
      ${lang.length ? `${kurz.length ? '<h3 class="tk-sec">Mit Rechenweg</h3>' : ''}<ol class="tks">${lang.map((t, i) => tk(t, kurz.length + i, false)).join('')}</ol>` : ''}
      ${acts.length ? `<section class="tk-act"><h3>Zum Anfassen</h3>${acts.map(([s, a]) => `<p><b>${s}:</b> ${a}</p>`).join('')}</section>` : ''}
      <p class="sh-f">Geschafft: ☐☐☐☐☐☐☐☐☐☐ &nbsp; Am schwersten fand ich Aufgabe ____</p>
      ${P.sol ? `<section class="sols"><h2>Lösungen</h2>${wis.length ? `<h3>Das brauchst du</h3><ol class="wsol">${wis.map(w => `<li>${w[1]}</li>`).join('')}</ol><h3>Aufgaben</h3>` : ''}<ol>${tasks.map(t => `<li>${t.sol}</li>`).join('')}</ol></section>` : ''}
    </div>`;
  };
  main.querySelector('#mk').onclick = build;
  main.querySelector('#pr').onclick = () => { try { window.print(); } catch (e) { /* in der Vorschau gesperrt */ } };
  build();
}

/* ---------- Fortschritt (für Kind und Eltern) ---------- */
const ago = t => { if (!t) return '–'; const d = Math.floor((Date.now() - t) / 864e5); return d <= 0 ? 'heute' : d === 1 ? 'gestern' : `vor ${d} Tagen`; };
const pct = a => (a === null ? '–' : Math.round(a * 100) + ' %');
function viewProg() {
  const all = MODS, n = all.reduce((x, m) => x + tries(m.id), 0), ok = all.reduce((x, m) => x + [1, 2, 3, 4].reduce((y, l) => y + stat(m.id, l).c, 0), 0);
  const st = all.reduce((x, m) => x + stars(m.id), 0), full = all.filter(m => stars(m.id) === 3).length;
  const dl = [...Array(14)].map((_, i) => { const t = new Date(Date.now() - (13 - i) * 864e5); return { k: dayKey(t), w: t.toLocaleDateString('de-DE', { weekday: 'short' }).slice(0, 2), d: t.getDate() }; });
  const dv = dl.map(x => S.days[x.k] || { a: 0, c: 0 }), dmx = Math.max(5, ...dv.map(x => x.a)), act = dv.filter(x => x.a).length;
  const by = k => all.filter(m => state(m).k === k);
  const wack = by('wack'), dueL = due().filter(x => x.m.grade !== CUR.g && tries(x.m.id) && state(x.m).k !== 'wack').slice(0, 4).map(x => x.m);
  const good = all.filter(m => ['gut', 'profi', 'due'].includes(state(m).k)), errM = all.filter(m => errOf(m.id)).sort((a, b) => errOf(b.id) - errOf(a.id));
  const li = (ms, f) => ms.length ? `<ul class="pg-ul">${ms.map(m => `<li><a href="#${m.id}">${m.title}</a>${f ? `<span>${f(m)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="note">– keine –</p>';
  const lvCell = (m, l) => { const c = Math.min(stat(m.id, l).c, GOAL); return `<span class="pg-lv${c >= GOAL ? ' full' : ''}" title="${LV[l - 1]}: ${stat(m.id, l).c} richtig von ${stat(m.id, l).a}"><i style="width:${Math.round(c / GOAL * 100)}%"></i></span>`; };
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Mein Fortschritt</h1>
    <p class="ks">${C.title} · Stand ${new Date().toLocaleDateString('de-DE')} · gespeichert in diesem Browser</p></div></section>
    <div class="wrap pgw">
      <div class="pg-tiles">
        <div><b>${full} von ${all.length}</b><span>Themen mit ★★★</span></div>
        <div><b>${st} von ${all.length * 3}</b><span>Sterne</span></div>
        <div><b>${ok}</b><span>Aufgaben richtig${n ? ` (von ${n})` : ''}</span></div>
        <div><b>${n ? pct(ok / n) : '–'}</b><span>Trefferquote</span></div>
        <div><b>${S.err.length}</b><span>im <a href="#fehlerheft">Fehlerheft</a></span></div>
        <div><b>${act} von 14</b><span>Tagen geübt</span></div>
      </div>
      <h2>Die letzten 14 Tage</h2>
      <div class="pg-days" role="img" aria-label="Aufgaben pro Tag in den letzten 14 Tagen">${dl.map((x, i) => `<div title="${x.d}.: ${dv[i].a} Aufgaben, ${dv[i].c} richtig"><span class="pg-col"><i class="a" style="height:${Math.round(dv[i].a / dmx * 100)}%"></i><i class="c" style="height:${Math.round(dv[i].c / dmx * 100)}%"></i></span><b>${dv[i].a || ''}</b><small>${x.w}<br>${x.d}.</small></div>`).join('')}</div>
      <p class="note">Hell: bearbeitete Aufgaben, kräftig: davon richtig. Kurz und oft ist besser als selten und lang.</p>
      <div class="pg-three">
        <div class="pg-box good"><h3>Das sitzt schon</h3>${li(good, m => starTxt(stars(m.id)) + (profi(m.id) ? ' · Profi' : ''))}</div>
        <div class="pg-box wack"><h3>Daran arbeiten</h3>${li([...new Set([...wack, ...errM.slice(0, 4)])], m => [tries(m.id) ? 'Treffer ' + pct(acc(m.id)) : '', errOf(m.id) ? errOf(m.id) + '× im Fehlerheft' : ''].filter(Boolean).join(' · '))}</div>
        <div class="pg-box due"><h3>Mal wieder wiederholen</h3>${li(dueL, m => 'zuletzt ' + ago(S.last[m.id]))}</div>
      </div>
      ${C.rows.map(r => { const ms = all.filter(m => m.grade === r.g); return `
      <h2>${r.t}</h2>
      <div class="scroll"><table class="t pg-t stack"><thead><tr><th>Thema</th><th>Sterne</th><th>Stufen ★ bis ${any4 ? '★★★★' : '★★★'}</th><th>Treffer</th><th>Aufgaben</th><th>Zuletzt</th><th>Stand</th></tr></thead><tbody>
      ${ms.map(m => { const z = state(m); return `<tr class="pg-${z.k}"><td data-l="Thema"><a href="#${m.id}">${m.title}</a>${r.cur && S.done7[m.id] ? ' <small class="pg-ok" title="Im Unterricht schon behandelt">✓ Unterricht</small>' : ''}</td><td data-l="Sterne" class="pg-st">${starTxt(stars(m.id))}</td><td data-l="Stufen"><span class="pg-lvs">${lvOf(m).map(l => lvCell(m, l)).join('')}</span></td><td data-l="Treffer">${pct(acc(m.id))}</td><td data-l="Aufgaben">${tries(m.id) || '–'}</td><td data-l="Zuletzt">${ago(S.last[m.id])}</td><td data-l="Stand"><span class="pg-k">${z.t}</span></td></tr>`; }).join('')}
      </tbody></table></div>`; }).join('')}
      ${C.progExtra ? C.progExtra() : ''}
      <h2>Für Eltern: so liest man die Übersicht</h2>
      <ul class="pg-help">
        <li><b>Sterne:</b> Je Stufe gibt es einen Stern für ${GOAL} richtige Aufgaben (Grundlagen, Anwenden, Knobeln). ★★★ heißt: Das Thema wurde in allen drei Stufen geübt.${any4 ? ' Die Profi-Stufe ist ein Extra für sehr schwere Aufgaben.' : ''}</li>
        <li><b>Treffer:</b> Anteil der Aufgaben, die richtig gelöst wurden (höchstens zwei Versuche, ohne Lösung anzusehen). Unter 70 % gilt ein Thema als wackelig.</li>
        <li><b>Mal wieder wiederholen:</b> Grundlagen-Themen, die länger nicht geübt wurden. Sie kommen auch im Mischtraining dran.</li>
        <li><b>✓ Unterricht:</b> im Thema angehakt, dass es in der Schule schon dran war.</li>
        <li>Der Fortschritt liegt nur in diesem Browser auf diesem Gerät. Auf einem anderen Gerät beginnt er bei null.</li>
      </ul>
      <div class="btns noprint"><button class="b pri" id="pgpr">Drucken</button><a class="b" href="#mix">Mischtraining starten</a></div>
    </div>`;
  main.querySelector('#pgpr').onclick = () => { try { window.print(); } catch (e) { /* in der Vorschau gesperrt */ } };
}

const ext = (t, u) => `<a href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`;
function viewLP() {
  const tab = rows => `<div class="scroll"><table class="lp stack"><thead><tr><th>Kompetenzschwerpunkt</th><th>Inhalte</th><th>Im Lernpfad</th></tr></thead><tbody>${rows.map(([k, t, id, x]) => `<tr><td><b>${k}</b></td><td>${t}</td><td>${id ? `<a href="#${id}">${byId[id].short}</a>${x ? ' (' + x + ')' : ''}` : '<span class="mut">folgt</span>'}</td></tr>`).join('')}</tbody></table></div>`;
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Was der Lehrplan verlangt</h1>
    <p class="ks">${C.lp.intro}</p></div></section>
    <div class="wrap lpw">${C.lp.secs.map(s => `
      <h2>${s.h}</h2>${s.src ? `<p class="src">Im Lehrplan nachlesen: ${s.src.map(([t, u]) => ext(t, u)).join(' · ')}</p>` : ''}${s.p ? `<p>${s.p}</p>` : ''}${tab(s.rows)}`).join('')}
      ${C.lp.notes}
      ${(C.quellen || []).length ? `<h2 id="quellen">Quellen</h2><p class="note">Maßgeblich sind die Lehrpläne von Sachsen-Anhalt. Die übrigen Seiten dienten nur zum Abgleich; alle Aufgaben und Texte im Lernpfad sind selbst geschrieben.</p>${C.quellen.map(g => `<h3>${g.h}</h3><ul class="quellen">${g.items.map(([t, u, n]) => `<li>${ext(t, u)}${n ? `<small>${n}</small>` : ''}</li>`).join('')}</ul>`).join('')}` : ''}
    </div>`;
}
// Vorlesen (Englisch) mit der Sprachausgabe des Browsers; offline nur, wenn das Gerät eine englische Stimme hat
const CAN_SPEAK = typeof speechSynthesis !== 'undefined';
function speak(t) { try { const u = new SpeechSynthesisUtterance(String(t).replace(/<[^>]+>/g, '').replace(/_+/g, ' ')); u.lang = 'en-GB'; u.rate = .9; const vs = speechSynthesis.getVoices(); const v = vs.find(x => /^en[-_]GB/i.test(x.lang)) || vs.find(x => /^en/i.test(x.lang)); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) {} }
// Zusatzseiten eines Fachs (z. B. Vokabeltrainer): LP.CFG.views = { name: main => … }
L.speak = speak; L.CAN_SPEAK = CAN_SPEAK; L.esc = esc;
const XV = C.views || {};
function route() {
  const h = decodeURIComponent(location.hash.slice(1)) || 'start';
  const v = byId[h] ? 'mod' : ['lehrplan', 'mix', 'fehlerheft', 'drucken', 'fortschritt'].includes(h) || XV[h] ? h : 'start';
  if (XV[v]) XV[v](main);
  else ({ start: viewStart, lehrplan: viewLP, mix: viewMix, fehlerheft: viewErr, drucken: viewPrint, fortschritt: viewProg, mod: () => viewMod(byId[h]) })[v]();
  document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + (v === 'mod' ? 'start' : v)));
  document.querySelectorAll('.errn').forEach(e => e.textContent = S.err.length);
  window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
route();
save(); // Zusammenfassung für die Zugangsseite auf den neuen Stand bringen
// Offline-Nutzung auf dem Tablet, wenn die Seite über https gehostet wird
if ('serviceWorker' in navigator && location.protocol === 'https:' && !inFrame) { try { navigator.serviceWorker.register(C.sw || 'sw.js', { scope: C.swScope || './' }).catch(() => {}); } catch (e) { /* nicht verfügbar */ } }
}
