// Gemeinsame Hilfen der Browser-Tests. Wird von tests/test.ps1 in den <head> der geprüften Seite gesetzt,
// damit auch Fehler beim Laden der Seite erfasst werden. Ergebnis: ein Textbereich mit der Kennung testout, Zeilen "OK …" / "FEHLER …".
window.T = (() => {
  const lines = [], errs = [];
  window.addEventListener('error', e => errs.push(`Fehler: ${e.message} (${(e.filename || '').split('/').pop()}:${e.lineno})`));
  window.addEventListener('unhandledrejection', e => errs.push('Promise: ' + ((e.reason && e.reason.message) || e.reason)));
  console.error = (...a) => { errs.push('console.error: ' + a.map(String).join(' ').slice(0, 220)); };
  const api = {
    errs,
    ok(c, t) { lines.push((c ? 'OK     ' : 'FEHLER ') + t); return !!c; },
    info(t) { lines.push('INFO   ' + t); },
    wait: ms => new Promise(r => setTimeout(r, ms)),
    // zur Seite wechseln und warten, bis sie gezeichnet ist
    async go(h) { if (location.hash === h) { location.hash = '#start'; await api.wait(30); } location.hash = h; await api.wait(60); },
    // Listen von Fehlern gesammelt melden (leer = ein OK)
    list(arr, okText, failPrefix) {
      const u = [...new Set(arr)];
      if (!u.length) return api.ok(true, okText);
      u.slice(0, 25).forEach(x => api.ok(false, `${failPrefix}: ${x}`));
      if (u.length > 25) api.ok(false, `… und ${u.length - 25} weitere (${failPrefix})`);
      return false;
    },
    async start(fn) {
      try { await fn(); } catch (e) { api.ok(false, 'Ausnahme im Test: ' + e.message + ' ' + String(e.stack || '').split('\n')[1]); }
      api.list(errs, 'keine Fehler im Browser (Konsole, Skripte)', 'Fehler im Browser');
      const pre = document.createElement('pre'); pre.id = 'testout'; pre.textContent = lines.join('\n'); document.body.append(pre);
    },
  };
  return api;
})();
