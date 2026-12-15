// Vokabeltrainer: Eigene Wörter kommen vom Nutzer (Eingabe, Textdatei). Der Test lädt eine absichtlich bösartige Wortliste über die
// echte Import-Funktion und spielt alle Schwierigkeitsgrade durch. Es darf kein fremdes HTML erscheinen und kein Code laufen.
T.start(async () => {
  const main = document.getElementById('main'), err = [];
  await T.go('#vokabeln');
  const evil = [
    '# <script>window.__xss = "topic"<\/script>Thema',
    '<img src=x onerror="window.__xss=\'en\'"> = <b id="pwned">fett</b> & "Anführungszeichen" | I see <img src=x onerror="window.__xss=\'ex\'"> there.',
    '<svg onload="window.__xss=\'svg\'">word = Wort <i id="pwned">kursiv</i>',
    'harmless = harmlos | A harmless example.',
  ].join('\n');
  main.querySelector('#vk-ta').value = evil; main.querySelector('#vk-add').click(); await T.wait(50);
  T.ok(/3 Wörter übernommen/.test(main.querySelector('#vk-om').textContent), 'Import: ' + main.querySelector('#vk-om').textContent);
  main.querySelectorAll('[data-g]').forEach(c => { if (c.dataset.g !== 'own') { c.checked = false; c.dispatchEvent(new Event('change', { bubbles: true })); } });
  const safe = where => {
    if (window.__xss) err.push(`${where}: Code aus der Wortliste wurde ausgeführt (${window.__xss})`);
    if (main.querySelector('img, svg[onload], script, #pwned, #vk-card i, #vk-card u')) err.push(`${where}: fremdes HTML wurde in die Seite eingefügt`);
  };
  let sawText = false;
  for (const lv of [1, 2, 3, 4]) {
    main.querySelector(`[data-lv="${lv}"]`).click(); await T.wait(20);
    for (let i = 0; i < 16; i++) {
      const w = `Stufe ${lv}, Karte ${i + 1}`, inp = main.querySelector('#vk-in'), go = main.querySelector('#vk-go');
      if (!inp || !go) { err.push(`${w}: keine Karte`); break; }
      if (/<img src=x/.test(main.querySelector('#vk-card').textContent)) sawText = true;
      safe(w + ' (Frage)');
      inp.value = 'zzzz'; go.click(); await T.wait(5); safe(w + ' (falsche Antwort)');
      const skip = main.querySelector('#vk-skip'); if (skip && !skip.hidden) { skip.click(); await T.wait(5); }
      safe(w + ' (Lösung)');
      const cp = main.querySelector('#vk-cp'), solt = main.querySelector('.vk-solt');
      if (cp && solt && !main.querySelector('.vk-sol').hidden) { cp.value = solt.textContent; main.querySelector('#vk-go').click(); await T.wait(5); safe(w + ' (Abschrift)'); }
      main.querySelector('#vk-go').click(); await T.wait(5);
    }
    safe(`Stufe ${lv}: Statistik`);
    if (main.querySelector('#vk-stat img, #vk-stat #pwned')) err.push(`Stufe ${lv}: fremdes HTML in der Statistik`);
  }
  T.ok(sawText, 'die Zeichen < und > aus der Wortliste erscheinen als Text auf der Karte (nicht als HTML)');
  T.list(err, 'bösartige Wortliste: in allen 4 Stufen weder fremdes HTML noch ausgeführter Code (Karte, Lösung, Rückmeldung, Statistik)', 'Vokabeltrainer');
  await T.go('#fortschritt');
  T.ok(!main.querySelector('img, #pwned') && !window.__xss, 'Fortschrittsseite zeigt die eigenen Wörter ebenfalls nur als Text');
});
