// Sicherung des Lernstands: Datei erzeugen, auf einem "leeren Gerät" einlesen, weiter fortgeschrittenen Stand nie überschreiben,
// kaputte oder bösartige Dateien abweisen, Anzeige auf der Fortschrittsseite.
T.start(async () => {
  const S = window.LPSich, key = LP.CFG.key, fach = key.split('-')[0], sum = 'lernpfad7.sum.' + fach, ok = T.ok;
  ok(!!S, 'LPSich ist geladen');
  const stand = localStorage.getItem(key), summ = localStorage.getItem(sum);
  ok(!!stand && !!summ, 'Seed hat Lernstand und Zusammenfassung abgelegt');
  const datei = JSON.parse(S.text());
  ok(datei.format === S.FORMAT && datei.version === 1, 'Datei trägt Format und Version');
  ok(JSON.stringify(datei.daten[key]) === stand, 'Lernstand steht unverändert in der Datei');
  ok(!!datei.daten[sum], 'Zusammenfassung für die Zugangsseite steht in der Datei');
  ok(Object.keys(datei.daten).every(k => /^(lernpfad7\.sum\.|[a-z]+-lernpfad-7\.v1$|englisch-vokabeln\.v1$)/.test(k)), 'nur bekannte Schlüssel in der Datei (keine Einstellungen, keine fremden Daten)');
  const t = S.text();

  // Anderes Gerät: leerer Speicher
  localStorage.removeItem(key); localStorage.removeItem(sum);
  let r = S.einlesen(t);
  ok(r.ok && r.neu.length === 1, 'leeres Gerät: Datei wird eingelesen (' + r.text + ')');
  ok(localStorage.getItem(key) === stand, 'Lernstand ist nach dem Einlesen identisch');
  ok(!!localStorage.getItem(sum), 'Zusammenfassung ist wieder da');

  // Weiter fortgeschrittener Stand bleibt
  const mehr = JSON.parse(stand), id = Object.keys(mehr.p)[0]; mehr.p[id][1].a += 50; localStorage.setItem(key, JSON.stringify(mehr));
  r = S.einlesen(t);
  ok(r.ok && !r.neu.length && JSON.parse(localStorage.getItem(key)).p[id][1].a === mehr.p[id][1].a, 'Stand mit mehr Aufgaben wird nicht von älterer Datei überschrieben');
  // Datei mit mehr Aufgaben gewinnt
  const d2 = JSON.parse(t); d2.daten[key].p[id][1].a += 500; r = S.einlesen(JSON.stringify(d2));
  ok(r.neu.length === 1 && JSON.parse(localStorage.getItem(key)).p[id][1].a === d2.daten[key].p[id][1].a, 'Datei mit mehr Aufgaben ersetzt den Stand');

  // Abweisen
  const vorher = JSON.stringify({ ...localStorage });
  for (const [name, x] of [['kein JSON', 'das ist {kein json'], ['falsches Format', '{"format":"x","daten":{}}'], ['Array', '[]'], ['ohne Daten', '{"format":"' + S.FORMAT + '"}']]) ok(!S.einlesen(x).ok, 'abgewiesen: ' + name);
  const boese = JSON.parse(t); boese.daten['irgendwas'] = { x: 1 }; boese.daten[key].p[id][1].a += 999;
  boese.daten[sum].mods[0].n = '<img src=x onerror=alert(1)>'; r = S.einlesen(JSON.stringify(boese));
  ok(!r.neu.length, 'Zusammenfassung mit Text statt Zahl wird abgelehnt');
  const b2 = JSON.parse(t); b2.daten['irgendwas'] = { x: 1 }; b2.daten['lernpfad7.ansicht'] = { x: 1 }; S.einlesen(JSON.stringify(b2));
  ok(localStorage.getItem('irgendwas') === null && JSON.parse(localStorage.getItem('lernpfad7.ansicht') || '{}').x !== 1, 'fremde Schlüssel aus der Datei werden ignoriert');
  const b3 = JSON.parse(t); b3.daten[key].p[id][1].a = '99999'; r = S.einlesen(JSON.stringify(b3));
  ok(!r.neu.length, 'Lernstand mit Text statt Zahl wird abgelehnt');
  ok(JSON.stringify({ ...localStorage }) !== undefined && !('irgendwas' in localStorage), 'nach abgewiesenen Dateien nichts Fremdes im Speicher');
  void vorher;

  // Anzeige
  await T.go('#fortschritt');
  const host = document.getElementById('sich');
  ok(!!host && /sichern/i.test(host.textContent), 'Fortschrittsseite zeigt den Sicherungskasten');
  ok(!!host.querySelector('[data-a=dl]') && !!host.querySelector('[data-a=ein]') && !!host.querySelector('input[type=file]'), 'Kasten hat „als Datei laden“ und „Datei einlesen“');
  ok(!/NaN|undefined|\[object/.test(host.textContent), 'kein NaN/undefined im Kasten');
  ok(typeof S.teilen === 'function' && typeof S.kannTeilen() === 'boolean', 'Teilen-Funktion vorhanden');
  ok(!!host.querySelector('[data-a=teil]') === (!S.kann() && S.kannTeilen()), 'Knopf „In OneDrive sichern“ nur, wo geteilt werden kann und keine Automatik geht');
  ok(/\.txt/.test(host.querySelector('input[type=file]').accept), 'Einlesen nimmt auch die .txt-Datei vom Handy');
  // Der Download selbst wird hier nicht ausgelöst (im Browser ohne Fenster würde er den Test aufhalten).
});
