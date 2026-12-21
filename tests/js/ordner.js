// Ordner-Version (einzelne Skripte statt einer Datei) und Zugangsseite: laden ohne Fehler und zeigen Inhalt.
T.start(async () => {
  await T.wait(300);
  const main = document.querySelector('main');
  T.ok(!!main && !!main.querySelector('h1, h2, h3'), 'Seite zeigt Inhalt');
  if (window.LP && LP.MODS) {
    T.ok(LP.MODS.length > 5, `${LP.MODS.length} Module geladen`);
    T.ok(!!document.querySelector('main h1') && !/Wird geladen/.test(main.textContent), 'Oberfläche gezeichnet (nicht mehr „Wird geladen“)');
    T.ok(!!document.querySelector('details.lh') && !!document.querySelector('.skip'), 'Lesehilfe „Ansicht“ und Sprunglink vorhanden');
    T.ok(getComputedStyle(document.documentElement).getPropertyValue('--band') !== '' , 'Gestaltung (app.css) geladen');
    await T.go('#' + LP.MODS[0].id); T.ok(!!document.getElementById('card'), 'Modulseite mit Übungsheft');
  } else {
    T.ok(document.querySelectorAll('a.card').length === 5, 'Zugangsseite: 5 Fächer-Karten');
    T.ok(document.querySelectorAll('a.card').length > 0 && [...document.querySelectorAll('a.card')].every(a => /-Lernpfad\.html$/.test(a.getAttribute('href'))), 'Karten verweisen auf die Einzeldateien');
    T.ok(!!document.querySelector('details.lh') && !!document.querySelector('.skip'), 'Lesehilfe „Ansicht“ und Sprunglink vorhanden');
    T.ok(!!document.getElementById('pg'), 'Bereich „Lernfortschritt aller Fächer“ vorhanden');
    // Lernempfehlungen mit einem erfundenen Lernstand (darunter ein bösartiger Eintrag, wie er aus einer eingelesenen Datei kommen könnte)
    const heute = Date.now(), tag = new Date(), dk = `${tag.getFullYear()}-${String(tag.getMonth() + 1).padStart(2, '0')}-${String(tag.getDate()).padStart(2, '0')}`;
    const mod = (id, s, g, n, acc, k, st = 0) => ({ id, s, g, st, pr: false, acc, n, last: heute, err: 0, k, done: false });
    localStorage.setItem('lernpfad7.sum.englisch', JSON.stringify({ t: 'E', file: 'x', at: heute, err: 12, days: { [dk]: { a: 38, c: 15 } }, rows: [{ g: '5/6', t: 'F', cur: false }, { g: '7/8', t: 'K', cur: true }],
      mods: [mod('present', 'Gegenwart', '5/6', 4, 0, 'weg'), mod('ppp', 'Present perfect', '7/8', 30, 0.4, 'wack', 1)] }));
    localStorage.setItem('lernpfad7.sum.mathe', JSON.stringify({ t: 'M', file: 'x', at: heute, err: 0, days: { [dk]: { a: 10, c: 5 } }, rows: [{ g: '7', t: 'K', cur: true }],
      mods: [mod('"><img src=x onerror=alert(1)>', '<b>boese</b>', '7', 10, 0.5, 'wack', 1)] }));
    LPUebersicht();
    const rec = document.querySelector('.pgrec');
    T.ok(!!rec && /Lernempfehlungen/.test(rec.textContent), 'Zugangsseite zeigt Lernempfehlungen');
    T.ok(!!rec && /Grundlagen/.test(rec.textContent) && /Gegenwart/.test(rec.textContent) && /Present perfect/.test(rec.textContent), 'wackeliges Thema mit schwachen Grundlagen wird erkannt');
    T.ok(!!rec && /Physik ist noch nicht begonnen/.test(rec.textContent), 'nicht begonnenes Fach wird empfohlen');
    T.ok(!!rec && !rec.querySelector('img') && /<b>boese<\/b>/.test(rec.textContent), 'Themenname aus der Datei wird nicht als HTML ausgeführt');
    T.ok(!!rec && [...rec.querySelectorAll('a')].every(a => !/onerror|"/.test(a.getAttribute('href'))), 'ungültige Themen-Kennung wird nicht verlinkt');
    T.ok(!!rec && rec.querySelectorAll('li').length <= 6 && !/NaN|undefined/.test(rec.textContent), 'höchstens sechs Empfehlungen, kein NaN/undefined');
    localStorage.removeItem('lernpfad7.sum.englisch'); localStorage.removeItem('lernpfad7.sum.mathe');
  }
});
