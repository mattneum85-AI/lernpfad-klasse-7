// Prüft die Inhalte eines Fachs: Aufbau der Module und jeden Aufgabentyp mehrfach erzeugt.
// Je Aufgabe: keine Programmfehler, kein „NaN/undefined“, Musterlösung wird von der Antwortprüfung als richtig erkannt,
// Auswahlaufgaben haben verschiedene Antworten, Aufgaben für die Hand sind eindeutig lösbar und haben eine Papierfassung.
T.start(async () => {
  const N = window.TEST_N || 200, bad = s => /\bNaN\b|undefined|\[object/.test(String(s)), plain = s => String(s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  const err = [], rows = new Set(LP.CFG.rows.map(r => r.g)), ids = new Set(); let n = 0, nh = 0, types = 0;
  // 1) Aufbau der Module
  for (const m of LP.MODS) {
    if (ids.has(m.id)) err.push('doppelte Modul-ID ' + m.id); ids.add(m.id);
    if (!rows.has(m.grade)) err.push(`${m.id}: Klasse „${m.grade}“ fehlt in LP.CFG.rows`);
    for (const nd of m.needs) if (!LP.MODS.some(x => x.id === nd)) err.push(`${m.id}: baut auf unbekanntes Modul ${nd}`);
    const W = (LP.WISSEN || {})[m.id] || []; if (W.length < 3) err.push(`${m.id}: nur ${W.length} Wissensfragen (mindestens 3)`);
    W.forEach(([q, a], i) => { if (!q || !a || bad(q) || bad(a)) err.push(`${m.id}: Wissensfrage ${i + 1} leer oder fehlerhaft`); });
    if (!/<h3/.test(m.sum)) err.push(`${m.id}: Merkwissen ohne Abschnitte (<h3>)`);
    if (bad(m.sum)) err.push(`${m.id}: NaN/undefined im Merkwissen`);
    for (const l of [1, 2, 3]) if (!(m.gens[l] || []).length) err.push(`${m.id}: keine Aufgaben in Stufe ${l}`);
    if (!(m.gens[4] || []).length) err.push(`${m.id}: keine Profi-Aufgaben`);
    if (!(LP.ACT || {})[m.id]) err.push(`${m.id}: keine Übung „zum Anfassen“`);
  }
  if ((LP.ILLMISS || []).length) err.push('Bilder ohne passenden Abschnitt im Merkwissen: ' + LP.ILLMISS.join(', '));
  T.list(err.splice(0), `${LP.MODS.length} Module: Aufbau, Wissensfragen, Merkwissen, Übungen vollständig`, 'Aufbau');
  // 2) Aufgaben erzeugen und prüfen
  const musterAntwort = sp => {
    if (sp.form || sp.t === 'choice') return null;
    switch (sp.t) {
      case 'num': return String(sp.v).replace('.', ',');
      case 'frac': return sp.n + '/' + sp.d;
      case 'term': return sp.e;
      case 'ineq': return `x ${sp.rel} ${sp.v}`;
      case 'pf': return LP.pfac(sp.n).join('*');
      case 'set': return sp.v.join('; ');
      case 'between': return String((sp.lo + sp.hi) / 2).replace('.', ',');
      case 'word': case 'text': return sp.w[0];
      default: return null;
    }
  };
  for (const m of LP.MODS) for (const l of [1, 2, 3, 4]) (m.gens[l] || []).forEach((g, gi) => {
    types++; const where = `${m.id} Stufe ${l} Typ ${gi + 1}`;
    for (let k = 0; k < N; k++) {
      let t; try { t = g(); } catch (e) { err.push(`${where}: Programmfehler ${e.message}`); return; }
      n++;
      if (!t || !t.q || !t.sol || !t.a) { err.push(`${where}: Aufgabe unvollständig (q/sol/a)`); return; }
      if (bad(t.q) || bad(t.sol) || bad(t.hint || '') || bad(JSON.stringify(t.a))) { err.push(`${where}: NaN/undefined im Text`); return; }
      const kd = LP.kind(t.a);
      if (kd === 'choice') {
        const o = t.a.o.map(plain); if (new Set(o).size !== o.length || o.length < 2) { err.push(`${where}: Auswahl mit doppelten oder zu wenigen Antworten: ${o.join(' | ').slice(0, 120)}`); return; }
        if (!(t.a.v >= 0 && t.a.v < o.length)) { err.push(`${where}: Lösungsindex außerhalb`); return; }
      } else if (kd === 'fields') {
        for (const f of t.a) { const s = musterAntwort(f); if (s !== null && !LP.check(f, s).ok) { err.push(`${where}: Musterlösung „${s}“ (${f.t}) wird abgelehnt`); return; } }
      } else {
        nh++; const a = t.a, H = LP.HAND[kd];
        const val = kd === 'ord' ? a.items.map((_, i) => i) : a.v;
        if (!H.check(a, val).ok) { err.push(`${where}: Musterlösung abgelehnt ${JSON.stringify(a).slice(0, 150)}`); return; }
        if (kd === 'ord') {
          if (a.items.length < 2) { err.push(`${where}: weniger als 2 Karten`); return; }
          if (a.lab && a.lab.length !== a.items.length) { err.push(`${where}: Begriffe und Karten verschieden viele`); return; }
          // gleiche Karten (z. B. zweimal „the“) sind erlaubt: die Prüfung vergleicht den Text, nicht die Kartennummer
          if (!a.alt && H.check(a, val.slice().reverse()).ok) { err.push(`${where}: umgekehrte Reihenfolge gilt auch als richtig`); return; }
          if (!/^Bitte/.test(H.check(a, val.map(() => -1)).msg)) { err.push(`${where}: leere Felder nicht abgefangen`); return; }
        } else if (kd === 'nl') {
          if (a.v < a.a || a.v > a.b) { err.push(`${where}: Ziel außerhalb des Zahlenstrahls ${JSON.stringify(a).slice(0, 120)}`); return; }
          const richtig = []; for (let u = a.a; u <= a.b; u++) if (H.check(a, u).ok) richtig.push(u);
          if (richtig.length !== 1) { err.push(`${where}: ${richtig.length} richtige Striche statt 1`); return; }
        } else if (kd === 'ang') {
          const st = a.step || 5, richtig = []; for (let w = 0; w <= a.max; w += st) if (H.check(a, w).ok) richtig.push(w);
          if (!richtig.length || (!a.tol && richtig.length !== 1)) { err.push(`${where}: ${richtig.length} richtige Winkelstellungen`); return; }
        }
        try { if (!H.print(a)) throw new Error('leer'); } catch (e) { err.push(`${where}: keine Papierfassung (${e.message})`); return; }
      }
    }
  });
  T.list(err, `${types} Aufgabentypen je ${N}-mal erzeugt (${n} Aufgaben, davon ${nh} zum Ziehen/Einstellen): fehlerfrei, Musterlösungen werden erkannt`, 'Aufgabe');
});
