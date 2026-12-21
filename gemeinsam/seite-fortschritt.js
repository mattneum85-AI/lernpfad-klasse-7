// Seite „Fortschritt für Kind und Eltern“ der gemeinsamen Oberfläche. app.js übergibt den Zustand und die Helfer (X) und holt sich die Ansichten ab.
// Muss vor app.js geladen werden (siehe gemeinsam/fach-vorlage.html).
LP.PAGES = LP.PAGES || [];
LP.PAGES.push(X => {
const { MODS, main, C, CUR, GOAL, LV, lvOf, any4, S, dayKey, stat, stars, acc, days, starTxt, profi, due, tries, errOf, state } = X;
/* ---------- Fortschritt (für Kind und Eltern) ---------- */
const ago = t => { if (!t) return '–'; const d = Math.floor((Date.now() - t) / 864e5); return d <= 0 ? 'heute' : d === 1 ? 'gestern' : `vor ${d} Tagen`; };
const pct = a => (a === null ? '–' : Math.round(a * 100) + ' %');
function viewProg() {
  const all = MODS, n = all.reduce((x, m) => x + tries(m.id), 0), ok = all.reduce((x, m) => x + [1, 2, 3, 4].reduce((y, l) => y + stat(m.id, l).c, 0), 0);
  const st = all.reduce((x, m) => x + stars(m.id), 0), full = all.filter(m => stars(m.id) === 3).length;
  const dl = [...Array(14)].map((_, i) => { const t = new Date(Date.now() - (13 - i) * 864e5); return { k: dayKey(t), w: t.toLocaleDateString('de-DE', { weekday: 'short' }).slice(0, 2), d: t.getDate() }; });
  const dv = dl.map(x => S.days[x.k] || { a: 0, c: 0 }), dmx = Math.max(5, ...dv.map(x => x.a)), act = dv.filter(x => x.a).length;
  const by = k => all.filter(m => state(m).k === k);
  const wack = by('wack'), dueL = due().filter(x => x.m.grade !== CUR.g && tries(x.m.id) && state(x.m).k !== 'wack').slice(0, 4).map(x => x.m);
  const good = all.filter(m => ['gut', 'profi', 'due'].includes(state(m).k)), errM = all.filter(m => errOf(m.id)).sort((a, b) => errOf(b.id) - errOf(a.id));
  const li = (ms, f) => ms.length ? `<ul class="pg-ul">${ms.map(m => `<li><a href="#${m.id}">${m.title}</a>${f ? `<span>${f(m)}</span>` : ''}</li>`).join('')}</ul>` : '<p class="note">– keine –</p>';
  const lvCell = (m, l) => { const c = Math.min(stat(m.id, l).c, GOAL); return `<span class="pg-lv${c >= GOAL ? ' full' : ''}" title="${LV[l - 1]}: ${stat(m.id, l).c} richtig von ${stat(m.id, l).a}"><i style="width:${Math.round(c / GOAL * 100)}%"></i></span>`; };
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Mein Fortschritt</h1>
    <p class="ks">${C.title} · Stand ${new Date().toLocaleDateString('de-DE')} · gespeichert in diesem Browser</p></div></section>
    <div class="wrap pgw">
      <div class="pg-tiles">
        <div><b>${full} von ${all.length}</b><span>Themen mit ★★★</span></div>
        <div><b>${st} von ${all.length * 3}</b><span>Sterne</span></div>
        <div><b>${ok}</b><span>Aufgaben richtig${n ? ` (von ${n})` : ''}</span></div>
        <div><b>${n ? pct(ok / n) : '–'}</b><span>Trefferquote</span></div>
        <div><b>${S.err.length}</b><span>im <a href="#fehlerheft">Fehlerheft</a></span></div>
        <div><b>${act} von 14</b><span>Tagen geübt</span></div>
      </div>
      <h2>Die letzten 14 Tage</h2>
      <div class="pg-days" role="img" aria-label="Aufgaben pro Tag in den letzten 14 Tagen">${dl.map((x, i) => `<div title="${x.d}.: ${dv[i].a} Aufgaben, ${dv[i].c} richtig"><span class="pg-col"><i class="a" style="height:${Math.round(dv[i].a / dmx * 100)}%"></i><i class="c" style="height:${Math.round(dv[i].c / dmx * 100)}%"></i></span><b>${dv[i].a || ''}</b><small>${x.w}<br>${x.d}.</small></div>`).join('')}</div>
      <p class="note">Hell: bearbeitete Aufgaben, kräftig: davon richtig. Kurz und oft ist besser als selten und lang.</p>
      <div class="pg-three">
        <div class="pg-box good"><h3>Das sitzt schon</h3>${li(good, m => starTxt(stars(m.id)) + (profi(m.id) ? ' · Profi' : ''))}</div>
        <div class="pg-box wack"><h3>Daran arbeiten</h3>${li([...new Set([...wack, ...errM.slice(0, 4)])], m => [tries(m.id) ? 'Treffer ' + pct(acc(m.id)) : '', errOf(m.id) ? errOf(m.id) + '× im Fehlerheft' : ''].filter(Boolean).join(' · '))}</div>
        <div class="pg-box due"><h3>Mal wieder wiederholen</h3>${li(dueL, m => 'zuletzt ' + ago(S.last[m.id]))}</div>
      </div>
      ${C.rows.map(r => { const ms = all.filter(m => m.grade === r.g); return `
      <h2>${r.t}</h2>
      <div class="scroll"><table class="t pg-t stack"><thead><tr><th>Thema</th><th>Sterne</th><th>Stufen ★ bis ${any4 ? '★★★★' : '★★★'}</th><th>Treffer</th><th>Aufgaben</th><th>Zuletzt</th><th>Stand</th></tr></thead><tbody>
      ${ms.map(m => { const z = state(m); return `<tr class="pg-${z.k}"><td data-l="Thema"><a href="#${m.id}">${m.title}</a>${r.cur && S.done7[m.id] ? ' <small class="pg-ok" title="Im Unterricht schon behandelt">✓ Unterricht</small>' : ''}</td><td data-l="Sterne" class="pg-st">${starTxt(stars(m.id))}</td><td data-l="Stufen"><span class="pg-lvs">${lvOf(m).map(l => lvCell(m, l)).join('')}</span></td><td data-l="Treffer">${pct(acc(m.id))}</td><td data-l="Aufgaben">${tries(m.id) || '–'}</td><td data-l="Zuletzt">${ago(S.last[m.id])}</td><td data-l="Stand"><span class="pg-k">${z.t}</span></td></tr>`; }).join('')}
      </tbody></table></div>`; }).join('')}
      ${C.progExtra ? C.progExtra() : ''}
      <h2>Für Eltern: so liest man die Übersicht</h2>
      <ul class="pg-help">
        <li><b>Sterne:</b> Je Stufe gibt es einen Stern für ${GOAL} richtige Aufgaben (Grundlagen, Anwenden, Knobeln). ★★★ heißt: Das Thema wurde in allen drei Stufen geübt.${any4 ? ' Die Profi-Stufe ist ein Extra für sehr schwere Aufgaben.' : ''}</li>
        <li><b>Treffer:</b> Anteil der Aufgaben, die richtig gelöst wurden (höchstens zwei Versuche, ohne Lösung anzusehen). Unter 70 % gilt ein Thema als wackelig.</li>
        <li><b>Mal wieder wiederholen:</b> Grundlagen-Themen, die länger nicht geübt wurden. Sie kommen auch im Mischtraining dran.</li>
        <li><b>✓ Unterricht:</b> im Thema angehakt, dass es in der Schule schon dran war.</li>
        <li>Der Fortschritt liegt nur in diesem Browser auf diesem Gerät. Auf einem anderen Gerät beginnt er bei null.</li>
      </ul>
      <div id="sich" class="noprint"></div>
      <div class="btns noprint"><button class="b pri" id="pgpr">Drucken</button><a class="b" href="#mix">Mischtraining starten</a></div>
    </div>`;
  if (window.LPSich) LPSich.kasten(main.querySelector('#sich'));
  main.querySelector('#pgpr').onclick = () => { try { window.print(); } catch (e) { /* in der Vorschau gesperrt */ } };
}
return { viewProg };
});
