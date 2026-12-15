// Seite „Lernen: Startseite, Thema, Mischtraining, Fehlerheft“ der gemeinsamen Oberfläche. app.js übergibt den Zustand und die Helfer (X) und holt sich die Ansichten ab.
// Muss vor app.js geladen werden (siehe gemeinsam/fach-vorlage.html).
LP.PAGES = LP.PAGES || [];
LP.PAGES.push(X => {
const { L, MODS, byId, main, esc, C, CUR, rowOf, GOAL, LV, has4, lvOf, any4, LV4TXT, S, save, stars, prog, starTxt, profi, due, summary, k7active, gen, card, PDEF } = X;
/* ---------- Ansichten ---------- */
function station(m, i) {
  const p = Math.round(prog(m.id) * 100), s = stars(m.id);
  return `<a class="st" href="#${m.id}" aria-label="${esc(m.title)}: ${s} von 3 Sternen">
    <span class="ring" style="--p:${p}"><b>${i}</b></span><span class="sl">${m.short}</span><span class="ss">${starTxt(s)}</span></a>`;
}
function viewStart() {
  
  const lastM = byId[S.lastMod], d = due().slice(0, 4), act = k7active();
  main.innerHTML = `
  <section class="band hero">
    <div class="wrap">
      <h1>${C.title}</h1>
      <p class="lead">${C.lead}</p>
      <div class="map">${C.rows.map(r => `
        <p class="rowt">${r.t}</p>
        <div class="row">${MODS.filter(m => m.grade === r.g).map((m, i) => station(m, i + 1)).join('')}</div>`).join('')}
      </div>
    </div>
  </section>
  <section class="band">
    <div class="wrap two">
      <div>
        <h2>Heute üben</h2>
        <div class="acts">
          <a class="act pri" href="#mix"><b>Mischtraining</b><span>10 Aufgaben: ${CUR.short} und fällige Wiederholung</span></a>
          ${lastM ? `<a class="act" href="#${lastM.id}"><b>Weiter mit ${lastM.short}</b><span>${starTxt(stars(lastM.id))} · zuletzt geübt</span></a>` : ''}
          <a class="act" href="#fehlerheft"><b>Fehlerheft</b><span><span class="errn">${S.err.length}</span> Aufgaben zum Nachüben</span></a>
          ${C.acts || ''}
        </div>
        <p class="note">${act.length ? `Im Mischtraining aus ${CUR.short}: ${act.map(m => m.short).join(', ')}.` : `Tipp: Hake in jedem Modul aus ${CUR.short} an, ob das Thema im Unterricht schon dran war. Dann kommt es ins Mischtraining.`}</p>
      </div>
      <div>
        <h2>Zum Wiederholen fällig</h2>
        <ul class="due">${d.map(x => `<li><a href="#${x.m.id}">${x.m.title}</a><span>${x.why}</span></li>`).join('')}</ul>
      </div>
    </div>
  </section>
  <section class="band tint">
    <div class="wrap">
      <h2>So funktionieren die Stufen</h2>
      <div class="lvls${any4 ? ' l4' : ''}">
${[...C.lvls, ...(any4 ? [C.lvl4 || LV4TXT] : [])].map((t, i) => `
        <div><b>${'★'.repeat(i + 1)} ${LV[i]}</b><p>${t}</p></div>`).join('')}
      </div>
      <p class="note">Jede 4. Aufgabe in einem Modul mit Vorwissen ist eine Wiederholung aus den Themen, auf denen es aufbaut. Ein Stern gibt es für ${GOAL} richtige Aufgaben einer Stufe. Falsch gelöste Aufgaben landen im Fehlerheft. Der Fortschritt wird nur in diesem Browser gespeichert.</p>
    </div>
  </section>`;
}

// Merkwissen in Häppchen: jeder Abschnitt (<h3>) wird aufklappbar, der erste ist offen
function sections(html) {
  const tpl = document.createElement('template'); tpl.innerHTML = html;
  const out = document.createElement('div'); let cur = out, k = 0;
  for (const n of [...tpl.content.childNodes]) {
    if (n.nodeName === 'H3') { const d = document.createElement('details'); d.className = 'ms'; if (!k++) d.open = true; const sm = document.createElement('summary'); sm.append(n); d.append(sm); out.append(d); cur = d; }
    else cur.append(n);
  }
  return out.innerHTML;
}
// „Das musst du können“: die Wissensfragen des Themas zum Selbst-Abfragen (Antwort erst beim Antippen)
const kern = m => { const W = (L.WISSEN || {})[m.id] || []; return W.length ? `<section class="kern" aria-labelledby="kern-h"><h2 id="kern-h">Das musst du können</h2><p class="note">Erst selbst überlegen, dann auf die Frage tippen. Die Antwort steht darunter.</p>${W.map(([q, a]) => `<details class="wq"><summary>${q}</summary><p>${a}</p></details>`).join('')}</section>` : ''; };
function viewMod(m) {
  S.lastMod = m.id; save();
  main.innerHTML = `
  <section class="band mhead">
    <div class="wrap">
      <p class="crumb"><a href="#start">Lernpfad</a> · ${rowOf(m.grade).crumb} · ${m.area}</p>
      <h1>${m.title}</h1>
      <p class="ks">Lehrplan: ${m.ks} · ${starTxt(stars(m.id))}${profi(m.id) ? ' · Profi geschafft' : ''}</p>
      ${m.needs.length ? `<p class="needs">Baut auf: ${m.needs.map(n => `<a href="#${n}">${byId[n].short}</a>`).join('')}</p>` : ''}
      ${m.book ? `<p class="needs">Im Schulbuch: ${m.book}</p>` : ''}
      <div class="jump"><a href="#" data-j="sum">Merkwissen</a><a href="#" data-j="card">Aufgaben</a>
      ${m.grade === CUR.g ? `<label class="chk"><input type="checkbox" id="done7" ${S.done7[m.id] ? 'checked' : ''}> Im Unterricht schon behandelt</label>` : ''}</div>
    </div>
  </section>
  <div class="wrap mgrid">
    <article class="sum" id="sum">${kern(m)}<div class="ms-head"><h2>Merkwissen</h2><button type="button" class="lnk" id="msall">Alle Abschnitte aufklappen</button></div>${sections(m.sum)}
      ${(L.ACT && L.ACT[m.id]) ? `<h3>Zum Anfassen</h3><ul class="actl">${L.ACT[m.id].map(a => `<li>${a}</li>`).join('')}</ul>` : ''}
      <p><a class="b" href="#drucken" id="tosheet">Arbeitsblatt zu diesem Thema drucken</a></p></article>
    <aside class="prac" id="card"></aside>
  </div>`;
  main.querySelectorAll('[data-j]').forEach(a => a.onclick = e => { e.preventDefault(); document.getElementById(a.dataset.j).scrollIntoView({ behavior: 'smooth' }); });
  const msall = main.querySelector('#msall'), ms = () => [...main.querySelectorAll('details.ms')];
  const msTxt = () => { msall.textContent = ms().every(d => d.open) ? 'Alle Abschnitte zuklappen' : 'Alle Abschnitte aufklappen'; };
  msall.onclick = () => { const op = !ms().every(d => d.open); ms().forEach(d => { d.open = op; }); msTxt(); };
  ms().forEach(d => d.addEventListener('toggle', msTxt)); msTxt();
  main.querySelector('#tosheet').onclick = () => { S.print = { ...(S.print || PDEF), mods: [m.id] }; save(); };
  const d7 = main.querySelector('#done7'); if (d7) d7.onchange = () => { S.done7[m.id] = d7.checked; save(); };
  const st = { n: 0, right: 0, lvl: Math.min(S.lv[m.id] || 1, lvOf(m).length) };
  card(document.getElementById('card'), {
    kind: 'mod',
    head: () => `<div class="ctl"><div class="seg${has4(m) ? ' l4' : ''}" role="group" aria-label="Stufe">${lvOf(m).map(l => `<button data-l="${l}" class="${l === st.lvl ? 'on' : ''}" aria-pressed="${l === st.lvl}">${LV[l - 1]}<span>${'★'.repeat(l)}</span></button>`).join('')}</div>
      <div class="ctl2">${m.needs.length ? `<label class="chk"><input type="checkbox" id="mixchk" ${S.mix ? 'checked' : ''}> Wiederholung einmischen</label>` : '<span></span>'}<span class="cnt">${st.right} von ${st.n} richtig</span></div></div>`,
    num: () => st.n + 1,
    count: () => `${st.right} von ${st.n} richtig`,
    next: () => {
      if (S.mix && m.needs.length && st.n % 4 === 3) { const r = byId[L.pick(m.needs)]; const t = gen(r, Math.min(st.lvl, 2)); t.recap = true; return t; }
      return gen(m, st.lvl);
    },
    done: ok => { st.n++; if (ok) st.right++; },
    bind: (host, redo) => {
      host.querySelectorAll('.seg button').forEach(b => b.onclick = () => { st.lvl = +b.dataset.l; S.lv[m.id] = st.lvl; save(); redo(); });
      const mc = host.querySelector('#mixchk'); if (mc) mc.onchange = () => { S.mix = mc.checked; save(); };
    },
  });
}

function viewMix() {
  const act = k7active(), d = due().map(x => x.m), q = [];
  const nk = act.length ? 6 : 0;
  for (let i = 0; i < nk; i++) { const m = act[i % act.length]; q.push([m, Math.min(3, stars(m.id) + 1)]); }
  // Wiederholungsthemen: bis zu 4 aus anderen Jahrgängen; gibt es weniger (z. B. Chemie: nur das Fundament), werden sie mit den aktuellen Themen aufgefüllt
  const pool = d.slice(0, 4); for (let j = 0; pool.length < 4 && act.length; j++) pool.push(act[j % act.length]);
  if (!pool.length) pool.push(...MODS.slice(0, 4));
  for (let i = 0; q.length < 10; i++) { const m = pool[i % pool.length]; q.push([m, Math.min(2, stars(m.id) + 1)]); }
  const queue = L.shuffle(q), res = [];
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Mischtraining</h1>
    <p class="ks">${act.length ? `${CUR.short}: ${act.map(m => m.short).join(', ')} · Wiederholung: ${d.slice(0, 4).map(m => m.short).join(', ')}` : `Nur Wiederholung, weil noch kein Thema aus ${CUR.short} als behandelt markiert ist: ${d.slice(0, 4).map(m => m.short).join(', ')}`}. Die Stufe passt sich deinen Sternen an.</p></div></section>
    <div class="wrap narrow"><div id="card"></div></div>`;
  let i = 0;
  card(document.getElementById('card'), {
    kind: 'mix',
    head: () => `<div class="ctl"><div class="bar"><span style="width:${res.length * 10}%"></span></div><span class="cnt">${res.filter(r => r.ok).length} von ${res.length} richtig</span></div>`,
    num: () => `${Math.min(i, 10)} von 10`,
    count: () => `${res.filter(r => r.ok).length} von ${res.length} richtig`,
    last: () => res.length >= 10,
    next: () => { if (i >= queue.length) return null; const [m, l] = queue[i++]; return gen(m, l); },
    done: (ok, t) => res.push({ ok, m: t.mod }),
    empty: () => {
      const ok = res.filter(r => r.ok).length, bad = [...new Set(res.filter(r => !r.ok).map(r => r.m))];
      return `<div class="paper done"><p class="big">${ok} von ${res.length}</p><p>${ok >= 9 ? 'Sehr stark!' : ok >= 7 ? 'Gut gemacht.' : ok >= 5 ? 'Solide – da geht noch was.' : 'Dranbleiben lohnt sich.'}</p>
        ${bad.length ? `<p>Schau dir das Merkwissen noch einmal an: ${bad.map(id => `<a href="#${id}">${byId[id].short}</a>`).join(', ')}</p>` : ''}
        <div class="btns"><button class="b pri" id="again">Neues Mischtraining</button><a class="b" href="#fehlerheft">Fehlerheft (<span class="errn">${S.err.length}</span>)</a></div></div>`;
    },
  });
}

function viewErr() {
  const list = S.err.slice().reverse(); let i = 0;
  main.innerHTML = `<section class="band mhead"><div class="wrap"><p class="crumb"><a href="#start">Lernpfad</a></p><h1>Fehlerheft</h1>
    <p class="ks">Aufgaben, die nicht im ersten Versuch geklappt haben. Löst du sie hier im ersten Versuch richtig, verschwinden sie.</p></div></section>
    <div class="wrap narrow"><div id="card"></div></div>`;
  card(document.getElementById('card'), {
    kind: 'err',
    head: () => `<div class="ctl"><span class="cnt"><span class="errn">${S.err.length}</span> im Fehlerheft</span></div>`,
    num: () => `${i} von ${list.length}`,
    next: () => (i < list.length ? list[i++] : null),
    done: () => {},
    empty: () => `<div class="paper done"><p class="big">${S.err.length ? 'Runde geschafft' : 'Alles erledigt'}</p><p>${S.err.length ? `Noch ${S.err.length} Aufgaben im Fehlerheft.` : 'Im Fehlerheft liegt gerade nichts.'}</p><div class="btns">${S.err.length ? '<a class="b pri" href="#fehlerheft" id="againE">Noch eine Runde</a>' : ''}<a class="b" href="#mix">Mischtraining</a></div></div>`,
  });
}
main.addEventListener('click', e => {
  if (e.target.closest('#again')) viewMix();
  if (e.target.closest('#againE')) { e.preventDefault(); viewErr(); }
});
return { viewStart, viewMod, viewMix, viewErr };
});
