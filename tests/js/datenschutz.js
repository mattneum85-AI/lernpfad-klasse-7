// Datenschutz zur Laufzeit: nichts wird von fremden Adressen geladen, die Sicherheitsregel wirkt, nur bekannte Speicherschlüssel,
// keine Cookies, externe Links ohne Referrer. Für die Einzeldatei, die Ordner-Version und die Zugangsseite.
T.start(async () => {
  await T.wait(400); try { await document.fonts.ready; } catch (e) { /* ältere Browser */ }
  const fremd = u => /^(https?:)?\/\//i.test(u);
  const csp = document.querySelector('meta[http-equiv="Content-Security-Policy"]');
  T.ok(!!csp, 'Sicherheitsregel (Content-Security-Policy) im Kopf vorhanden');
  const regel = csp ? csp.content : '';
  T.ok(/default-src 'self'/.test(regel) && !/https?:|\*/.test(regel.replace(/'unsafe-inline'/g, '')), 'Regel erlaubt nur eigene Dateien (kein http, kein *): ' + regel.slice(0, 70) + '…');
  // 1) was die Seite tatsächlich geladen hat
  const geladen = performance.getEntriesByType('resource').map(r => r.name).filter(u => !/^(file|data|blob):/.test(u));
  T.list(geladen, 'es wurde nichts von außerhalb geladen (Resource-Liste des Browsers)', 'extern geladen');
  // 2) Verweise im Dokument
  const attrs = [...document.querySelectorAll('link[href],script[src],img[src],iframe[src],source[src],video[src],audio[src],embed[src],object[data],form[action]')]
    .filter(e => fremd(e.getAttribute('href') || e.getAttribute('src') || e.getAttribute('data') || e.getAttribute('action') || '')).map(e => `<${e.tagName.toLowerCase()}> ${(e.getAttribute('href') || e.getAttribute('src') || '').slice(0, 70)}`);
  T.list(attrs, 'keine Verweise auf fremde Adressen in Skripten, Stylesheets, Bildern, Rahmen', 'Verweis nach außen');
  const css = []; for (const sh of document.styleSheets) { try { for (const r of sh.cssRules) if (/url\(\s*["']?(https?:)?\/\//i.test(r.cssText)) css.push(r.cssText.slice(0, 60)); } catch (e) { /* bei file:// sind verlinkte Stylesheets nicht lesbar; ihre Adresse prüft der Test oben */ } }
  T.list(css, 'kein CSS lädt etwas von außen (url(http…))', 'CSS');
  // 3) Schriften lokal
  T.ok([...document.fonts].some(f => /Lexend/.test(f.family) && f.status === 'loaded'), 'Schrift Lexend ist geladen (aus der Datei, nicht aus dem Netz)');
  // 4) externe Links
  const links = [...document.querySelectorAll('a[href^="http"]')];
  T.list(links.filter(a => !/noopener/.test(a.rel) || !/noreferrer/.test(a.rel) || a.target !== '_blank').map(a => a.href.slice(0, 80)), `${links.length} externe Links: alle mit target=_blank, noopener und noreferrer`, 'Link');
  T.list(links.filter(a => !/^https:/.test(a.href)).map(a => a.href.slice(0, 80)), 'alle externen Links verwenden https', 'Link');
  // 5) Sperre wirkt: Adresse mit der Endung .invalid wird nie aufgelöst, es verlässt also nichts das Gerät
  const v = []; document.addEventListener('securitypolicyviolation', e => v.push(e.violatedDirective));
  const img = new Image(); img.src = 'https://lernpfad-test.invalid/p.png';
  fetch('https://lernpfad-test.invalid/x').catch(() => {});
  const sc = document.createElement('script'); sc.src = 'https://lernpfad-test.invalid/a.js'; document.head.append(sc);
  const fr = document.createElement('iframe'); fr.src = 'https://lernpfad-test.invalid/'; document.body.append(fr);
  await T.wait(400);
  for (const [d, was] of [['img-src', 'Bild'], ['connect-src', 'Datenabruf'], ['script-src', 'Skript'], ['default-src|frame-src|child-src', 'Rahmen']]) T.ok(v.some(x => new RegExp('^(' + d + ')').test(x)), `Browser sperrt fremdes ${was} (${d.split('|')[0]})`);
  sc.remove(); fr.remove();
  // 6) Speicher
  const keys = Object.keys(localStorage).filter(k => !/^(lernpfad7\.|[a-z]+-lernpfad-7\.v1$|englisch-vokabeln\.v1$)/.test(k));
  T.list(keys, 'localStorage enthält nur bekannte Schlüssel des Lernpfads', 'unbekannter Schlüssel');
  T.ok(document.cookie === '', 'keine Cookies gesetzt');
});
