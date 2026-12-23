// Lernstand in eine Datei sichern und auf einem anderen Gerät wieder einlesen (für Eltern). Nichts wird ins Netz geschickt.
//  - Sichern: ein Klick lädt "lernstand-klasse7.json" herunter (geht in jedem Browser, auch auf dem Tablet).
//  - Automatisch: Wo der Browser es kann (Edge/Chrome am Rechner), wählt man einmal eine Datei. Danach schreibt der Lernpfad
//    bei jedem Üben mit. Der bisherige Stand aus dem Browser-Speicher wandert gleich beim Verbinden in die Datei.
//  - Einlesen: Der weiter fortgeschrittene Stand je Fach gewinnt; es wird nichts gelöscht, was weiter ist als die Datei.
// Geladen von jedem Fach (vor app.js) und von der Zugangsseite. Aufruf aus den save()-Funktionen: LPSich.geaendert().
(() => {
  const FORMAT = 'lernpfad7-lernstand', FAECHER = ['mathe', 'physik', 'chemie', 'biologie', 'englisch', 'geographie', 'geschichte'];
  // je Gruppe: Lernstand und die Zusammenfassung für die Zugangsseite. Nur diese Schlüssel werden gesichert oder eingelesen.
  const GRUPPEN = [...FAECHER.map(f => [f + '-lernpfad-7.v1', 'lernpfad7.sum.' + f, f]), ['englisch-vokabeln.v1', 'lernpfad7.sum.vokabeln', 'Vokabeln']];
  const STATUS = 'lernpfad7.sicherung', DATEI = 'lernstand-klasse7.json', IDB = 'lernpfad7.sicherung';
  const rd = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const wr = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
  const isObj = o => !!o && typeof o === 'object' && !Array.isArray(o);
  const zahl = n => typeof n === 'number' && isFinite(n);
  // Wie viel wurde geübt? Mehr = weiter fortgeschritten.
  const menge = o => !isObj(o) ? 0 : isObj(o.tot) ? (o.tot.a || 0) : Object.values(isObj(o.p) ? o.p : {}).reduce((n, m) => n + Object.values(isObj(m) ? m : {}).reduce((x, s) => x + ((s && s.a) || 0), 0), 0);
  // Eine eingelesene Zusammenfassung wird HTML-wirksam angezeigt; deshalb dürfen dort nur Zahlen stehen, wo Zahlen erwartet werden.
  const sumOk = s => isObj(s) && zahl(s.at) && (!('mods' in s) || (Array.isArray(s.mods) && s.mods.every(m => isObj(m) && zahl(m.st) && zahl(m.n) && zahl(m.last) && zahl(m.err)) && (s.err === undefined || zahl(s.err)))) &&
    (!isObj(s.days) || Object.values(s.days).every(zc)) && (!('tot' in s) || zc(s.tot)) && (!isObj(s.gr) || Object.values(s.gr).every(g => isObj(g) && ['n', 'seen', 'sitzt', 'bad'].every(k => zahl(g[k]))));
  const zc = s => isObj(s) && zahl(s.a) && zahl(s.c);
  const stateOk = o => isObj(o) && (!('p' in o) || (isObj(o.p) && Object.values(o.p).every(m => isObj(m) && Object.values(m).every(zc)))) && (!('tot' in o) || zc(o.tot)) &&
    (!isObj(o.days) || Object.values(o.days).every(zc)) && (!isObj(o.last) || Object.values(o.last).every(zahl));

  const daten = () => {
    const d = {};
    for (const [a, b] of GRUPPEN) for (const k of [a, b]) { const v = rd(k); if (v) d[k] = v; }
    return { format: FORMAT, version: 1, erstellt: new Date().toISOString(), hinweis: 'Lernstand Lernpfad Klasse 7. Mit der Zugangsseite des Lernpfads (Lernstand sichern) wieder einlesen.', daten: d };
  };
  const text = () => JSON.stringify(daten(), null, 1);
  const status = () => rd(STATUS) || {};
  const merke = art => wr(STATUS, { ...status(), at: Date.now(), art });

  // Datei einlesen: je Fach gewinnt der Stand mit mehr Aufgaben. Ergebnis: { ok, text, neu: [Namen] }
  function einlesen(t) {
    let o; try { o = JSON.parse(t); } catch (e) { return { ok: false, text: 'Das ist keine Lernstand-Datei (kein gültiges Format).' }; }
    if (!isObj(o) || o.format !== FORMAT || !isObj(o.daten)) return { ok: false, text: 'Das ist keine Lernstand-Datei dieses Lernpfads.' };
    const neu = [];
    for (const [a, b, name] of GRUPPEN) {
      const fa = o.daten[a], fb = o.daten[b];
      if (!stateOk(fa) || !menge(fa) || !sumOk(fb)) continue;
      if (menge(fa) > menge(rd(a))) { if (wr(a, fa) && wr(b, fb)) neu.push(name.charAt(0).toUpperCase() + name.slice(1)); }
    }
    return { ok: true, neu, text: neu.length ? 'Eingelesen: ' + neu.join(', ') + '.' : 'Die Datei enthält nichts, was weiter ist als der Stand in diesem Browser.' };
  }

  // ---------- Herunterladen / Auswählen ----------
  function herunterladen() {
    const url = URL.createObjectURL(new Blob([text()], { type: 'application/json' }));
    const a = document.createElement('a'); a.href = url; a.download = DATEI; document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000); merke('datei'); return true;
  }

  // ---------- Teilen (Handy): Teilen-Menü mit der Datei, z. B. an die OneDrive-App. Die Seite selbst schickt nichts ins Netz. ----------
  // Manche Browser (Chrome auf Android) teilen keine .json-Dateien; dann dieselbe Datei als .txt.
  const teilDatei = () => {
    try {
      if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function' || typeof File !== 'function') return null;
      for (const [name, typ] of [[DATEI, 'application/json'], [DATEI.replace(/\.json$/, '.txt'), 'text/plain']]) {
        if (navigator.canShare({ files: [new File(['{}'], name, { type: typ })] })) return [name, typ];
      }
    } catch (e) { /* kein Teilen */ }
    return null;
  };
  const kannTeilen = () => !!teilDatei();
  // Ergebnis: 'ok' | 'abbruch' | 'fehler'
  async function teilen() {
    const art = teilDatei(); if (!art) return 'fehler';
    try { await navigator.share({ files: [new File([text()], art[0], { type: art[1] })], title: 'Lernstand Klasse 7' }); merke('geteilt'); return 'ok'; }
    catch (e) { return e && e.name === 'AbortError' ? 'abbruch' : 'fehler'; }
  }

  // ---------- Automatisch mitschreiben (File System Access API, nur Edge/Chrome am Rechner) ----------
  const kann = () => typeof window.showSaveFilePicker === 'function' && !!window.indexedDB;
  const idb = (modus, fn) => new Promise(res => {
    try {
      const q = indexedDB.open(IDB, 1); q.onupgradeneeded = () => q.result.createObjectStore('h');
      q.onerror = () => res(null);
      q.onsuccess = () => { const db = q.result, tx = db.transaction('h', modus), r = fn(tx.objectStore('h')); tx.oncomplete = () => { db.close(); res(r && 'result' in r ? r.result : null); }; tx.onerror = () => { db.close(); res(null); }; };
    } catch (e) { res(null); }
  });
  const holeHandle = () => idb('readonly', s => s.get('datei'));
  const merkeHandle = h => idb('readwrite', s => (h ? s.put(h, 'datei') : s.delete('datei')));
  let handle = null, timer = 0, schreibt = false, nochmal = false, zustand = 'aus'; // aus | bereit | wartet (Freigabe nötig) | fehler
  const lauscher = new Set(), melde = () => lauscher.forEach(f => { if (!f.host.isConnected) { lauscher.delete(f); return; } try { f(); } catch (e) { /* Anzeige weg */ } });
  const freigabe = async (anfragen) => {
    if (!handle) return false;
    const o = { mode: 'readwrite' };
    try { if (await handle.queryPermission(o) === 'granted') return true; return anfragen ? (await handle.requestPermission(o)) === 'granted' : false; } catch (e) { return false; }
  };
  async function schreibe() {
    if (!handle) return;
    if (schreibt) { nochmal = true; return; }
    schreibt = true;
    try {
      if (!(await freigabe(false))) { zustand = 'wartet'; return; }
      // Hat inzwischen ein anderes Gerät die Datei ersetzt (z. B. das Handy über OneDrive), dessen weiteren Stand zuerst übernehmen
      try { const t = await (await handle.getFile()).text(); if (t.trim()) { const r = einlesen(t); if (r.neu && r.neu.length) document.dispatchEvent(new Event('lernpfad-eingelesen')); } } catch (e) { /* leer oder unlesbar: einfach schreiben */ }
      const w =await handle.createWritable(); await w.write(text()); await w.close();
      zustand = 'bereit'; merke('auto');
    } catch (e) { zustand = 'fehler'; } finally { schreibt = false; melde(); if (nochmal) { nochmal = false; schreibe(); } }
  }
  // Nach jedem Speichern im Lernpfad: kurz warten, dann in die Datei schreiben (mehrere Antworten kurz hintereinander = ein Schreibvorgang)
  function geaendert() { if (!handle) return; clearTimeout(timer); timer = setTimeout(schreibe, 2500); }
  async function verbinden() {
    if (!kann()) return false;
    let h; try { h = await window.showSaveFilePicker({ suggestedName: DATEI, types: [{ description: 'Lernstand', accept: { 'application/json': ['.json'] } }] }); } catch (e) { return false; }
    handle = h; await merkeHandle(h);
    // Ist die gewählte Datei schon beschrieben (z. B. aus einem Cloud-Ordner), zuerst einlesen, damit nichts verloren geht
    try { const t = await (await h.getFile()).text(); if (t.trim()) einlesen(t); } catch (e) { /* neue, leere Datei */ }
    zustand = 'wartet'; await schreibe(); return zustand === 'bereit';
  }
  async function fortsetzen() { if (!handle) return false; if (!(await freigabe(true))) { zustand = 'wartet'; melde(); return false; } await schreibe(); return zustand === 'bereit'; }
  async function trennen() { handle = null; zustand = 'aus'; await merkeHandle(null); melde(); }
  const bereit = (async () => {
    if (!kann()) return;
    try { handle = await holeHandle(); } catch (e) { handle = null; }
    if (!handle) return;
    zustand = (await freigabe(false)) ? 'bereit' : 'wartet'; melde();
    if (zustand === 'bereit') schreibe(); // beim Öffnen gleich nachziehen
  })();
  // Beim Verlassen der Seite noch ausstehende Änderungen schreiben (ohne Gewähr, der Browser darf abbrechen)
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) { clearTimeout(timer); timer = 0; schreibe(); } });

  // ---------- Anzeige: ein Kasten für Zugangsseite und Fortschrittsseite ----------
  const ago = t => { if (!t) return ''; const d = Math.floor((Date.now() - t) / 864e5); return d <= 0 ? 'heute' : d === 1 ? 'gestern' : `vor ${d} Tagen`; };
  const CSS = '.sich{border:1.5px solid var(--line,#ccd);border-radius:12px;padding:12px 16px;margin:18px 0;max-width:80ch}.sich h3{margin:0 0 6px;font-size:1.05em}.sich .btns{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}.sich button{font:inherit;font-weight:600;font-size:15px;min-height:42px;padding:0 16px;border:1.5px solid var(--line,#ccd);border-radius:10px;background:var(--bg,#fff);color:var(--ink,#111);cursor:pointer}.sich button.pri{background:var(--ink,#111);color:var(--bg,#fff)}@media print{.sich{display:none}}';
  function kasten(host) {
    if (!document.getElementById('sich-css')) { const st = document.createElement('style'); st.id = 'sich-css'; st.textContent = CSS; document.head.append(st); }
    host.className = (host.className + ' sich').trim();
    const zeige = () => {
      const st = status(), auto = kann(), teil = !auto && kannTeilen();
      let z;
      if (zustand === 'bereit') z = `<b>Automatische Sicherung läuft.</b> Beim Üben wird die gewählte Datei mitgeschrieben${st.at ? ' (zuletzt ' + ago(st.at) + ')' : ''}.`;
      else if (zustand === 'wartet') z = '<b>Automatische Sicherung wartet.</b> Der Browser braucht für diese Sitzung einmal die Freigabe für die Datei.';
      else if (zustand === 'fehler') z = '<b>Die Datei konnte nicht geschrieben werden.</b> Ist sie noch da und nicht schreibgeschützt?';
      else z = st.at ? `Letzte Sicherung ${ago(st.at)}.` : 'Noch nicht gesichert. Ohne Sicherung gibt es den Stand nur auf diesem Gerät.';
      host.innerHTML = `<h3>Lernstand sichern und auf anderen Geräten ansehen</h3>
        <p class="note" role="status">${z}</p>
        <div class="btns noprint">
          ${zustand === 'wartet' ? '<button class="b pri" type="button" data-a="fort">Sicherung fortsetzen</button>' : ''}
          ${auto && zustand === 'aus' ? '<button class="b pri" type="button" data-a="verb">Automatisch in eine Datei sichern …</button>' : ''}
          ${auto && zustand !== 'aus' ? '<button class="b" type="button" data-a="trenn">Automatik beenden</button>' : ''}
          ${teil ? '<button class="b pri" type="button" data-a="teil">In OneDrive sichern …</button>' : ''}
          <button class="b${auto || teil ? '' : ' pri'}" type="button" data-a="dl">Lernstand als Datei laden</button>
          <button class="b" type="button" data-a="ein">Datei einlesen …</button>
          <input type="file" accept=".json,.txt,application/json,text/plain" hidden>
        </div>
        <p class="note" id="sichmsg" role="status"></p>
        <p class="note">${auto ? 'Tipp: Die Datei in einem Ordner speichern, der sich mit dem Handy oder Rechner der Eltern abgleicht (z. B. OneDrive oder Familien-Cloud). ' : teil ? '„In OneDrive sichern“ öffnet das Teilen-Menü: dort OneDrive wählen und den gemeinsamen Ordner, z. B. „Lernpfad“. Eine vorhandene Datei dabei ersetzen. ' : 'Auf diesem Gerät kann der Browser nicht von selbst in eine Datei schreiben; dafür gibt es „als Datei laden“. '}Die Eltern öffnen den Lernpfad auf ihrem Gerät und lesen die Datei dort mit „Datei einlesen“ ein. Die Datei bleibt bei euch, es wird nichts ins Internet geschickt.</p>`;
      const msg = t => { host.querySelector('#sichmsg').textContent = t; };
      const fi = host.querySelector('input[type=file]');
      host.querySelector('[data-a=dl]').onclick = () => { herunterladen(); msg('Die Datei „' + DATEI + '“ wurde geladen (siehe Downloads).'); zeige(); };
      host.querySelector('[data-a=ein]').onclick = () => fi.click();
      const te = host.querySelector('[data-a=teil]');
      if (te) te.onclick = async () => { const r = await teilen(); zeige(); msg(r === 'ok' ? 'Übergeben. Liegt die Datei in OneDrive, kann sie auf dem anderen Gerät mit „Datei einlesen“ geöffnet werden.' : r === 'abbruch' ? 'Nicht gesichert (abgebrochen).' : 'Teilen ging nicht. Bitte „Lernstand als Datei laden“ nehmen.'); };
      fi.onchange = async () => { const f = fi.files[0]; if (!f) return; const r = einlesen(await f.text()); zeige(); host.querySelector('#sichmsg').textContent = r.text; if (r.neu && r.neu.length) document.dispatchEvent(new Event('lernpfad-eingelesen')); };
      const v = host.querySelector('[data-a=verb]'), fo = host.querySelector('[data-a=fort]'), tr = host.querySelector('[data-a=trenn]');
      if (v) v.onclick = async () => { const ok = await verbinden(); zeige(); if (ok) host.querySelector('#sichmsg').textContent = 'Fertig: Der bisherige Stand ist in der Datei, ab jetzt wird mitgeschrieben.'; };
      if (fo) fo.onclick = async () => { await fortsetzen(); zeige(); };
      if (tr) tr.onclick = async () => { await trennen(); zeige(); };
    };
    zeige.host = host; lauscher.add(zeige); bereit.then(zeige); zeige();
  }

  window.LPSich = { geaendert, kasten, daten, text, einlesen, herunterladen, teilen, kannTeilen, menge, FORMAT, kann, get zustand() { return zustand; } };
})();
