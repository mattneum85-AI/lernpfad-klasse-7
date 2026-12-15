// Seite „Lehrplan“ der gemeinsamen Oberfläche. app.js übergibt den Zustand und die Helfer (X) und holt sich die Ansichten ab.
// Muss vor app.js geladen werden (siehe gemeinsam/fach-vorlage.html).
LP.PAGES = LP.PAGES || [];
LP.PAGES.push(X => {
const { byId, main, esc, C } = X;
const ext = (t, u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${t}</a>`;
function viewLP() {
  const tab = rows => `<div class="scroll"><table class="lp stack"><thead><tr><th>Kompetenzschwerpunkt</th><th>Inhalte</th><th>Im Lernpfad</th></tr></thead><tbody>${rows.map(([k, t, id, x]) => `<tr><td><b>${k}</b></td><td>${t}</td><td>${id ? `<a href="#${id}">${byId[id].short}</a>${x ? ' (' + x + ')' : ''}` : '<span class="mut">folgt</span>'}</td></tr>`).join('')}</tbody></table></div>`;
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Was der Lehrplan verlangt</h1>
    <p class="ks">${C.lp.intro}</p></div></section>
    <div class="wrap lpw">${C.lp.secs.map(s => `
      <h2>${s.h}</h2>${s.src ? `<p class="src">Im Lehrplan nachlesen: ${s.src.map(([t, u]) => ext(t, u)).join(' · ')}</p>` : ''}${s.p ? `<p>${s.p}</p>` : ''}${tab(s.rows)}`).join('')}
      ${C.lp.notes}
      ${(C.quellen || []).length ? `<h2 id="quellen">Quellen</h2><p class="note">Maßgeblich sind die Lehrpläne von Sachsen-Anhalt. Die übrigen Seiten dienten nur zum Abgleich; alle Aufgaben und Texte im Lernpfad sind selbst geschrieben.</p>${C.quellen.map(g => `<h3>${g.h}</h3><ul class="quellen">${g.items.map(([t, u, n]) => `<li>${ext(t, u)}${n ? `<small>${n}</small>` : ''}</li>`).join('')}</ul>`).join('')}` : ''}
    </div>`;
}
return { viewLP };
});
