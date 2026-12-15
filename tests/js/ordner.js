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
  }
});
