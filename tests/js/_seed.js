// Füllt den Browser-Speicher mit Übungsdaten, bevor die Oberfläche startet (für die Fortschritts-, Fehlerheft- und Mischtraining-Seiten).
(() => {
  const now = Date.now(), cur = LP.CFG.rows.find(r => r.cur).g, S = { p: {}, last: {}, err: [], lv: {}, done7: {}, days: {}, mix: true };
  const dk = t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
  LP.MODS.forEach((m, i) => {
    S.p[m.id] = { 1: { c: 6, a: 7 }, 2: { c: i % 3 ? 4 : 6, a: 8 }, 3: { c: i % 4 ? 1 : 6, a: 7 }, 4: { c: i % 5 ? 0 : 6, a: i % 5 ? 1 : 7 } };
    S.last[m.id] = now - (i % 9) * 4 * 864e5;
    if (m.grade === cur && i % 2) S.done7[m.id] = true;
  });
  LP.MODS.slice(0, 14).forEach((m, i) => { const g = m.gens[1], t = g[i % g.length](); S.err.push({ ...t, mod: m.id, lvl: 1, id: 'seed' + i }); });
  for (let d = 0; d < 14; d += 2) S.days[dk(new Date(now - d * 864e5))] = { a: 3 + d, c: 2 + (d >> 1) };
  localStorage.setItem(LP.CFG.key, JSON.stringify(S));
})();
