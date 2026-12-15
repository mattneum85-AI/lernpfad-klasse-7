// Bedienung im Mathe-Lernpfad: Karten legen (Tippen, Zurücktippen, Ziehen, Pfeiltasten), Zahlenstrahl, Winkel, Rückmeldung,
// Fokus, Merkwissen-Abschnitte, Lesehilfe „Ansicht“, Arbeitsblatt mit Aufgaben für die Hand.
T.start(async () => {
  const ok = T.ok, wait = T.wait, go = T.go, main = document.getElementById('main');
  localStorage.removeItem('lernpfad7.ansicht');
  const only = (m, l, kind) => { const g = m.gens[l], good = g.filter(f => LP.kind(f().a) === kind); m.gens[l] = g.map((f, i) => good.includes(f) ? f : good[i % good.length]); /* gleiche Länge: die Seite merkt sich Indizes */ return () => { m.gens[l] = g; }; };
  const pe = (type, x, y, el) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, clientX: x, clientY: y, pointerId: 7, button: 0, isPrimary: true }));
  document.documentElement.style.minHeight = '3000px';

  // Seite und Merkwissen
  const M = LP.MODS.find(m => m.id === 'brueche');
  await go('#brueche');
  ok(document.activeElement && document.activeElement.tagName === 'H1', 'Fokus nach Seitenwechsel auf der Überschrift');
  ok(/Brüche/.test(document.title), 'Seitentitel nennt das Thema: ' + document.title);
  ok(document.querySelector('.nav a[aria-current="page"]') !== null, 'aktueller Menüpunkt trägt aria-current');
  const ms = [...document.querySelectorAll('details.ms')];
  ok(ms.length >= 3 && ms[0].open && !ms[1].open, `Merkwissen in ${ms.length} Abschnitten, nur der erste offen`);
  ok(document.querySelectorAll('.kern details.wq').length >= 3, '„Das musst du können“ mit Wissensfragen');
  document.getElementById('msall').click();
  ok(ms.every(d => d.open) && /zuklappen/.test(document.getElementById('msall').textContent), '„Alle aufklappen“ öffnet alles');

  // Karten legen
  let undo = only(M, 1, 'ord'); await go('#start'); await go('#brueche');
  let card = document.getElementById('card'); card.querySelector('.seg button[data-l="1"]').click(); await wait(50);
  let chips = [...card.querySelectorAll('.hd-pool .hd-chip')];
  ok(chips.length >= 3, `Karten im Vorrat: ${chips.length}`);
  chips.sort((a, b) => a.dataset.i - b.dataset.i).forEach(c => c.click());
  ok(!card.querySelector('.hd-pool .hd-chip'), 'Tippen legt alle Karten in die Felder');
  const c0 = card.querySelector('.hd-drop[data-s="0"] .hd-chip'); c0.click();
  ok(card.querySelector('.hd-pool .hd-chip') === c0, 'nochmal Tippen nimmt die Karte zurück');
  card.querySelector('#bcheck').click(); await wait(20);
  ok(/Bitte lege alle Karten/.test(card.querySelector('.fb').textContent) && card.querySelector('.cnt').textContent.startsWith('0 von 0'), 'fehlende Karte: Hinweis, zählt nicht als Versuch');
  c0.scrollIntoView({ block: 'center' }); await wait(20);
  const s2 = c0.getBoundingClientRect(), t2 = card.querySelector('.hd-drop[data-s="0"]').getBoundingClientRect();
  pe('pointerdown', s2.x + 10, s2.y + 10, c0); pe('pointermove', s2.x + 30, s2.y + 30, c0); pe('pointermove', t2.x + 20, t2.y + t2.height / 2, c0); pe('pointerup', t2.x + 20, t2.y + t2.height / 2, c0);
  ok(card.querySelector('.hd-drop[data-s="0"] .hd-chip') === c0, 'Ziehen legt die Karte in das Feld');
  card.querySelector('#bcheck').click(); await wait(20);
  ok(card.querySelector('.fb').classList.contains('ok') && !!card.querySelector('.fbi'), 'richtige Reihenfolge: Rückmeldung „Richtig“ mit großem Zeichen');
  ok(card.querySelector('.hd').classList.contains('lock'), 'Karten nach dem Lösen gesperrt');
  card.querySelector('#bcheck').click(); await wait(30);
  ok(document.activeElement && document.activeElement.classList.contains('hd-chip'), 'nach „Nächste Aufgabe“ liegt der Fokus auf der ersten Karte');
  [...card.querySelectorAll('.hd-pool .hd-chip')].sort((a, b) => b.dataset.i - a.dataset.i).forEach(c => c.click());
  card.querySelector('#bcheck').click(); await wait(20);
  ok(card.querySelector('.fb').classList.contains('bad') && /liegen richtig/.test(card.querySelector('.fb').textContent), 'falsche Reihenfolge: ' + card.querySelector('.fb').textContent.trim().slice(0, 70));
  const k0 = card.querySelector('.hd-drop[data-s="0"] .hd-chip'); k0.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
  ok(card.querySelector('.hd-drop[data-s="1"] .hd-chip') === k0, 'Pfeiltaste verschiebt die Karte');
  undo();

  // Zahlenstrahl
  undo = only(M, 1, 'nl'); await go('#start'); await go('#brueche');
  let c2 = document.getElementById('card'); c2.querySelector('.seg button[data-l="1"]').click(); await wait(30);
  const r = c2.querySelector('.hd-rng'); ok(!!r, 'Zahlenstrahl mit Regler');
  c2.querySelector('#bcheck').click(); await wait(20); ok(/Bitte verschiebe/.test(c2.querySelector('.fb').textContent), 'Zahlenstrahl ohne Verschieben: Hinweis');
  r.value = r.min; r.dispatchEvent(new Event('input', { bubbles: true })); c2.querySelector('#bcheck').click(); await wait(20);
  ok(/✓|weiter rechts|weiter links/.test(c2.querySelector('.fb').textContent), 'Zahlenstrahl: Rückmeldung nennt die Richtung');
  undo();

  // Winkel
  const W = LP.MODS.find(m => m.id === 'winkel'); undo = only(W, 1, 'ang');
  await go('#winkel'); let c3 = document.getElementById('card'); c3.querySelector('.seg button[data-l="1"]').click(); await wait(30);
  const want = +c3.querySelector('.q').textContent.match(/(\d+)°/)[1], svg = c3.querySelector('.hd-angw svg'); svg.scrollIntoView({ block: 'center' }); await wait(20);
  const b = svg.getBoundingClientRect(), k = b.width / 320, rad = want * Math.PI / 180, wv = c3.querySelector('.hd-angw');
  const px = b.left + (160 + 100 * Math.cos(rad)) * k, py = b.top + (172 - 100 * Math.sin(rad)) * k;
  wv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: px, clientY: py, pointerId: 9, button: 0 })); wv.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, clientX: px, clientY: py, pointerId: 9 }));
  ok(+c3.querySelector('.hd-rng').value === want, `Winkel per Tippen auf ${c3.querySelector('.hd-rng').value}° gestellt (gesucht ${want}°)`);
  c3.querySelector('#bcheck').click(); await wait(20); ok(c3.querySelector('.fb').classList.contains('ok'), 'Winkel richtig erkannt');
  undo();

  // Lesehilfe
  const lh = document.querySelector('details.lh'); ok(!!lh, 'Knopf „Ansicht“ im Kopf');
  lh.open = true; const g = lh.querySelector('input[name="lh-s"][value="1"]'); g.checked = true; g.dispatchEvent(new Event('change', { bubbles: true }));
  ok(document.documentElement.dataset.schrift === '1' && JSON.parse(localStorage.getItem('lernpfad7.ansicht')).s === 1, 'Schriftgröße „Groß“ gesetzt und gespeichert');
  const z = lh.querySelector('input[name="lh-z"][value="1"]'); z.checked = true; z.dispatchEvent(new Event('change', { bubbles: true }));
  ok(parseFloat(getComputedStyle(document.body).lineHeight) > 27, 'Zeilenabstand „Weit“ wirkt: ' + getComputedStyle(document.body).lineHeight);
  const f = lh.querySelector('input[name="lh-f"][value="dunkel"]'); f.checked = true; f.dispatchEvent(new Event('change', { bubbles: true }));
  ok(document.documentElement.dataset.theme === 'dark', 'Farbwahl „Dunkel“ wirkt');
  document.body.click(); ok(!lh.open, 'Klick daneben schließt die Lesehilfe');
  lh.open = true; lh.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); ok(!lh.open, 'Escape schließt die Lesehilfe');
  localStorage.removeItem('lernpfad7.ansicht'); delete document.documentElement.dataset.theme;

  // Arbeitsblatt mit Aufgaben für die Hand
  const B = LP.MODS.find(m => m.id === 'brueche'), keep = B.gens[1];
  { const good = keep.filter(f => ['ord', 'nl', 'ang'].includes(LP.kind(f().a))); B.gens[1] = keep.map((f, i) => good.includes(f) ? f : good[i % good.length]); }
  await go('#start'); await go('#drucken');
  main.querySelectorAll('[name=pm]').forEach(c => { c.checked = c.value === 'brueche'; });
  main.querySelectorAll('[name=pl]').forEach(c => { c.checked = c.value === '1'; });
  main.querySelector('#pn').value = '6';
  ['pwis', 'pmix', 'pact', 'pkurz'].forEach(id => { main.querySelector('#' + id).checked = false; });
  main.querySelector('#mk').click(); await wait(30);
  const sh = main.querySelector('.sheet');
  ok(!!sh && sh.querySelectorAll('.tk').length === 6 && !!(sh.querySelector('.tk-cards') || sh.querySelector('.tk-nl')), 'Arbeitsblatt: Aufgaben für die Hand haben eine Papierfassung (Karten bzw. Zahlenstrahl)');
  ok(sh && !sh.querySelector('.tk-work'), 'Arbeitsblatt: kein Rechenfeld bei reinen Hand-Aufgaben');
  B.gens[1] = keep;
});
