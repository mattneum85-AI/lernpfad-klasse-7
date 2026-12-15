// Seite „Arbeitsblatt zum Ausdrucken“ der gemeinsamen Oberfläche. app.js übergibt den Zustand und die Helfer (X) und holt sich die Ansichten ab.
// Muss vor app.js geladen werden (siehe gemeinsam/fach-vorlage.html).
LP.PAGES = LP.PAGES || [];
LP.PAGES.push(X => {
const { L, MODS, byId, main, C, LV, any4, S, save, starTxt, gen, PDEF, inFrame } = X;
/* ---------- Arbeitsblatt zum Ausdrucken ---------- */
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
  const isKurz = t => L.kind(t.a) !== 'fields' && L.kind(t.a) !== 'choice' ? false : !t.fig && !/<(table|svg)/i.test(t.q) && plain(t.q).length < 190
    && (L.kind(t.a) === 'choice' ? t.a.o.length <= 4
      : (t.lvl === 1 && t.a.length <= 2) || (t.lvl === 2 && t.a.length === 1 && plain(t.q).length < 70));
  const build = () => {
    read();
    const mods = P.mods.map(id => byId[id]), lv = P.lv.slice().sort(), gen0 = [];
    const needs = [...new Set(mods.flatMap(m => m.needs))].filter(id => !P.mods.includes(id));
    const seen = new Set();
    const key = t => t.q + (L.HAND[L.kind(t.a)] ? JSON.stringify(t.a) : '');
    const fresh = (m, l) => { let t; for (let k = 0; k < 8; k++) { t = gen(m, l); if (!seen.has(key(t))) break; } seen.add(key(t)); return t; };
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
        ${(k && L.kind(t.a) === 'choice') || L.HAND[L.kind(t.a)] ? '' : `<div class="tk-work ${k ? 'w0 wl' + t.lvl : 'w' + t.lvl}"></div>`}${ans(t)}</li>`;
    const acts = P.act ? L.shuffle(mods).slice(0, 2).map(m => [m.short, L.pick((L.ACT || {})[m.id] || [''])]).filter(a => a[1]) : [];
    const ans = t => L.HAND[L.kind(t.a)] ? L.HAND[L.kind(t.a)].print(t.a) : L.kind(t.a) === 'fields'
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
return { viewPrint };
});
