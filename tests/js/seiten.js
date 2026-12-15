// Rauchtest der Oberfläche eines Fachs (mit Übungsdaten aus _seed.js): alle Seiten, alle Module, alle Stufen, Arbeitsblatt,
// Fehlerheft, Mischtraining, Fortschritt. Prüft Überschrift, Titel, Fokus, Abschnitte, Links und dass nichts „NaN/undefined“ zeigt.
T.start(async () => {
  const main = document.getElementById('main'), err = [], bad = s => /\bNaN\b|undefined|\[object/.test(String(s));
  const ids = LP.MODS.map(m => m.id), views = Object.keys(LP.CFG.views || {});
  const fixed = ['start', 'lehrplan', 'mix', 'fehlerheft', 'drucken', 'fortschritt', ...views];
  const valid = new Set([...ids, ...fixed]), links = new Map();
  const collect = h => main.querySelectorAll('a[href^="#"]').forEach(a => { const x = a.getAttribute('href').slice(1); if (x && !valid.has(x)) links.set(x, h); });
  const lvOf = m => [1, 2, 3, 4].filter(l => (m.gens[l] || []).length);

  // 1) feste Seiten
  for (const h of fixed) {
    await T.go('#' + h);
    const h1 = main.querySelectorAll('h1');
    if (h1.length !== 1 || !h1[0].textContent.trim()) err.push(`#${h}: ${h1.length} Überschriften der Ebene 1 (erwartet: 1)`);
    else if (document.activeElement !== h1[0]) err.push(`#${h}: Fokus liegt nicht auf der Überschrift`);
    if (bad(main.textContent)) err.push(`#${h}: NaN/undefined im Text`);
    if (!document.title || document.title === 'undefined') err.push(`#${h}: Seitentitel fehlt`);
    collect(h);
  }
  T.list(err.splice(0), `${fixed.length} feste Seiten (${fixed.join(', ')}): Überschrift, Fokus, Titel, kein NaN`, 'Seite');

  // 2) Lehrplan-Seite: Tabellen, Links, externe Verweise
  await T.go('#lehrplan');
  if (!main.querySelectorAll('table.lp tbody tr').length) err.push('Lehrplan ohne Tabellenzeilen');
  main.querySelectorAll('a[target=_blank]').forEach(a => { const r = a.rel || ''; if (!/noopener/.test(r) || !/noreferrer/.test(r)) err.push('externer Link ohne noopener noreferrer: ' + a.href.slice(0, 80)); if (!/^https:/.test(a.href)) err.push('externer Link ohne https: ' + a.href.slice(0, 80)); });
  const linked = new Set([...main.querySelectorAll('table.lp a[href^="#"]')].map(a => a.getAttribute('href').slice(1)));
  const missing = ids.filter(id => !linked.has(id)); if (missing.length) err.push('Module ohne Eintrag in der Lehrplan-Übersicht: ' + missing.join(', '));
  T.list(err.splice(0), 'Lehrplan: Tabellen, externe Links mit https/noopener/noreferrer, jedes Modul ist zugeordnet', 'Lehrplan');

  // Reihenfolge: Fortschritt, Fehlerheft und Mischtraining zuerst – das Durchspielen der Module (Lösung ansehen) verändert sonst die Übungsdaten
  // 3) Fortschritt mit Daten
  await T.go('#fortschritt');
  const rows = [...main.querySelectorAll('table.pg-t')].filter(x => x.querySelector('th').textContent === 'Thema').reduce((s, x) => s + x.querySelectorAll('tbody tr').length, 0);
  if (rows !== LP.MODS.length) err.push(`Fortschritt: ${rows} Tabellenzeilen statt ${LP.MODS.length}`);
  if (main.querySelectorAll('.pg-days > div').length !== 14) err.push('Fortschritt: Tagesbalken nicht 14');
  if (main.querySelectorAll('.pg-box').length !== 3) err.push('Fortschritt: drei Kästen fehlen');
  if (main.querySelectorAll('.pg-tiles > div').length !== 6) err.push('Fortschritt: sechs Kennzahlen fehlen');
  if (!main.querySelector('.pg-box.good li')) err.push('Fortschritt: „Das sitzt schon“ leer trotz Daten');
  T.list(err.splice(0), 'Fortschritt: Kennzahlen, 14 Tagesbalken, drei Kästen, Tabelle mit allen Themen', 'Fortschritt');

  // 4) Fehlerheft und Mischtraining durchspielen
  await T.go('#fehlerheft');
  let card = document.getElementById('card'), seen = 0;
  for (let k = 0; k < 40 && card.querySelector('.q'); k++) { card.querySelector('#bsol').click(); await T.wait(3); card.querySelector('#bcheck').click(); await T.wait(3); seen++; }
  const nErr = Math.min(14, LP.MODS.length); // so viele Fehler legt _seed.js an
  if (seen !== nErr) err.push(`Fehlerheft: ${seen} Aufgaben durchgespielt, erwartet ${nErr}`);
  if (!card.querySelector('.done')) err.push('Fehlerheft: keine Abschlussseite');
  await T.go('#mix'); card = document.getElementById('card'); seen = 0;
  for (let k = 0; k < 14 && card.querySelector('.q'); k++) { card.querySelector('#bsol').click(); await T.wait(3); card.querySelector('#bcheck').click(); await T.wait(3); seen++; }
  if (seen !== 10) err.push(`Mischtraining: ${seen} Aufgaben statt 10`);
  if (!/\d+ von \d+/.test((card.querySelector('.done .big') || {}).textContent || '')) err.push('Mischtraining: keine Auswertung');
  T.list(err.splice(0), 'Fehlerheft (14 Aufgaben) und Mischtraining (10 Aufgaben) bis zur Auswertung durchgespielt', 'Üben');

  // 5) jedes Modul: Seite, Merkwissen, Wissensfragen, alle Stufen mit Lösung ansehen
  for (const m of LP.MODS) {
    await T.go('#' + m.id);
    const w = `${m.id}`, h1 = main.querySelector('h1');
    if (!h1 || h1.textContent.trim() !== m.title) err.push(`${w}: Überschrift „${h1 && h1.textContent.trim()}“ statt „${m.title}“`);
    if (!document.title.includes(m.title)) err.push(`${w}: Seitentitel enthält das Thema nicht`);
    if (document.activeElement !== h1) err.push(`${w}: Fokus nicht auf der Überschrift`);
    const nms = main.querySelectorAll('details.ms').length, nh3 = (m.sum.match(/<h3/g) || []).length;
    if (nms !== nh3) err.push(`${w}: ${nms} aufklappbare Abschnitte, aber ${nh3} Überschriften im Merkwissen`);
    if (main.querySelectorAll('details.ms[open]').length !== 1) err.push(`${w}: genau ein Abschnitt soll offen sein`);
    if (main.querySelectorAll('.kern details.wq').length !== ((LP.WISSEN || {})[m.id] || []).length) err.push(`${w}: Wissensfragen unvollständig angezeigt`);
    if (bad(main.textContent)) err.push(`${w}: NaN/undefined im Text`);
    collect(m.id);
    const card = document.getElementById('card'), lv = lvOf(m);
    if (card.querySelectorAll('.seg button').length !== lv.length) err.push(`${w}: ${card.querySelectorAll('.seg button').length} Stufenknöpfe statt ${lv.length}`);
    for (const l of lv) {
      const b = card.querySelector(`.seg button[data-l="${l}"]`); if (!b) { err.push(`${w}: Knopf Stufe ${l} fehlt`); continue; }
      b.click(); await T.wait(5);
      for (let k = 0; k < 3; k++) {
        if (!card.querySelector('.q')) { err.push(`${w} Stufe ${l}: keine Aufgabe sichtbar`); break; }
        if (!card.querySelector('#ans-0, .opt, .hd-chip, .hd-rng')) err.push(`${w} Stufe ${l}: kein Bedienelement`);
        card.querySelector('#bsol').click(); await T.wait(3);
        if (card.querySelector('.sol').hidden) err.push(`${w} Stufe ${l}: Lösung bleibt verborgen`);
        if (bad(card.textContent)) err.push(`${w} Stufe ${l}: NaN/undefined in der Aufgabe`);
        card.querySelector('#bcheck').click(); await T.wait(3);
      }
    }
  }
  T.list(err.splice(0), `${LP.MODS.length} Module: Überschrift, Titel, Fokus, Abschnitte, Wissensfragen; jede Stufe: Aufgabe zeigen, Lösung ansehen, weiter`, 'Modul');

  // 6) Arbeitsblatt in mehreren Einstellungen
  const sheet = async (cfg, label) => {
    await T.go('#drucken');
    main.querySelectorAll('[name=pm]').forEach(c => { c.checked = cfg.mods === 'alle' || cfg.mods.includes(c.value); });
    main.querySelectorAll('[name=pl]').forEach(c => { c.checked = cfg.lv.includes(+c.value); });
    main.querySelector('#pn').value = String(cfg.n);
    ['mix', 'kurz', 'wis', 'sol', 'act'].forEach(k => { main.querySelector('#p' + k).checked = !!cfg[k]; });
    main.querySelector('#mk').click(); await T.wait(30);
    const s = main.querySelector('.sheet'); if (!s) { err.push(`${label}: kein Blatt`); return; }
    const tk = s.querySelectorAll('.tk').length;
    if (tk !== cfg.n) err.push(`${label}: ${tk} Aufgaben statt ${cfg.n}`);
    if (cfg.sol && s.querySelectorAll('.sols li').length < cfg.n) err.push(`${label}: Lösungsblatt unvollständig`);
    if (!cfg.sol && s.querySelector('.sols')) err.push(`${label}: Lösungsblatt trotz ausgeschaltetem Häkchen`);
    if (cfg.wis && !s.querySelector('.tk-wis')) err.push(`${label}: „Das brauchst du“ fehlt`);
    if (bad(s.textContent)) err.push(`${label}: NaN/undefined auf dem Blatt`);
    if (s.querySelectorAll('.tk-q').length !== tk) err.push(`${label}: Aufgabentexte fehlen`);
  };
  await sheet({ mods: 'alle', lv: [1, 2, 3, 4], n: 60, mix: true, kurz: true, wis: true, sol: true, act: true }, 'Blatt 60 Aufgaben, alles');
  await sheet({ mods: 'alle', lv: [1, 2], n: 40, mix: false, kurz: false, wis: false, sol: false, act: false }, 'Blatt 40 Aufgaben, einfach');
  await sheet({ mods: [LP.CFG.defMod], lv: [1], n: 6, mix: false, kurz: true, wis: true, sol: true, act: true }, 'Blatt 6 Aufgaben, ein Thema');
  T.list(err.splice(0), 'Arbeitsblatt: 60/40/6 Aufgaben, mit und ohne Lösungsblatt, Wissensabfrage und Kurzaufgaben', 'Arbeitsblatt');

  T.list([...links].map(([x, h]) => `#${x} (gefunden auf #${h})`), 'alle internen Links zeigen auf vorhandene Seiten', 'toter Link');
});
