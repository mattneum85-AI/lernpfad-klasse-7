// Lesehilfe für alle Seiten (Zugangsseite und Fächer): Schriftgröße, Zeilenabstand, Farben.
// Die Wahl bleibt nur in diesem Browser (localStorage „lernpfad7.ansicht“), es wird nichts verschickt.
// Wird im <head> geladen, damit die Einstellung schon beim ersten Zeichnen gilt.
(() => {
  const KEY = 'lernpfad7.ansicht', root = document.documentElement;
  let A = {};
  try { A = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { A = {}; }
  const apply = () => {
    root.dataset.schrift = A.s || 0;
    root.dataset.zeilen = A.z || 0;
    if (A.f === 'hell') root.dataset.theme = 'light'; else if (A.f === 'dunkel') root.dataset.theme = 'dark'; else delete root.dataset.theme;
  };
  apply();
  const css = document.createElement('style');
  css.textContent = `
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
:root[data-schrift="1"] body{zoom:1.15}:root[data-schrift="2"] body{zoom:1.3}
:root[data-zeilen="1"] body{line-height:1.85;word-spacing:.08em;letter-spacing:.01em}
:root[data-zeilen="1"] :is(.q,.sum p,.sum li,.lead,.hint,.sol,.ks,.note,.wq p){line-height:1.95}
.skip{position:absolute;left:8px;top:-80px;z-index:50;background:#ffd84d;color:#14203f;padding:10px 16px;border-radius:8px;font-weight:700;text-decoration:none}
.skip:focus{top:8px}
.lh{position:relative;color:#fff}
.lh>summary{list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:6px 12px;border-radius:8px;border:1.5px solid rgba(255,255,255,.45);font-size:15px;font-weight:600}
.lh>summary::-webkit-details-marker{display:none}
.lh>summary:hover,.lh[open]>summary{background:rgba(255,255,255,.16)}
.lh>summary:focus-visible{outline:3px solid #ffd84d;outline-offset:2px}
.lh>summary b{font-size:18px;line-height:1}
.lh-p{position:absolute;right:0;top:calc(100% + 6px);z-index:30;width:min(290px,90vw);background:light-dark(#fff,#0d1226);color:light-dark(#14203f,#e7ecf9);border:1.5px solid light-dark(#cfd9f0,#2a3663);border-radius:12px;padding:6px 14px 12px;box-shadow:0 8px 28px rgba(0,0,0,.22);font-size:15px;line-height:1.4}
.lh-p fieldset{border:0;margin:8px 0 0;padding:0}
.lh-p legend{font-weight:700;padding:0;margin-bottom:2px}
.lh-p label{display:flex;align-items:center;gap:8px;min-height:38px;cursor:pointer}
.lh-p input{width:20px;height:20px;margin:0}
.lh-p small{display:block;margin-top:8px;opacity:.75;font-size:13px}
.lh-abs{position:absolute;top:14px;right:max(5vw,16px)}
@media print{.lh,.skip{display:none!important}body{zoom:1!important}}`;
  document.head.append(css);
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(A)); } catch (e) { /* ohne Speicher weiter */ } apply(); };
  const grp = (legend, k, opts) => `<fieldset><legend>${legend}</legend>${opts.map(([v, t]) => `<label><input type="radio" name="lh-${k}" value="${v}"${String(A[k] ?? opts[0][0]) === String(v) ? ' checked' : ''}> ${t}</label>`).join('')}</fieldset>`;
  const build = () => {
    const host = document.querySelector('header.top .wrap') || document.querySelector('header .wrap');
    if (!host || document.querySelector('.lh')) return;
    const d = document.createElement('details');
    d.className = 'lh' + (host.closest('header.top') ? '' : ' lh-abs');
    d.innerHTML = `<summary aria-label="Ansicht: Schriftgröße, Zeilenabstand, Farben"><b aria-hidden="true">Aa</b> Ansicht</summary>
      <div class="lh-p">
        ${grp('Schriftgröße', 's', [[0, 'Normal'], [1, 'Groß'], [2, 'Sehr groß']])}
        ${grp('Zeilenabstand', 'z', [[0, 'Normal'], [1, 'Weit']])}
        ${grp('Farben', 'f', [['auto', 'Wie das Gerät'], ['hell', 'Hell'], ['dunkel', 'Dunkel']])}
        <small>Gilt für alle Fächer in diesem Browser.</small>
      </div>`;
    host.append(d);
    d.addEventListener('change', e => { const m = e.target.name && e.target.name.match(/^lh-(\w)$/); if (!m) return; A[m[1]] = m[1] === 'f' ? e.target.value : +e.target.value; save(); });
    document.addEventListener('click', e => { if (d.open && !d.contains(e.target)) d.open = false; });
    d.addEventListener('keydown', e => { if (e.key === 'Escape' && d.open) { d.open = false; d.querySelector('summary').focus(); } });
  };
  // „Zum Inhalt springen“: Fokus auf die Überschrift setzen, ohne die Adresse (#…) zu ändern
  document.addEventListener('click', e => {
    const s = e.target.closest && e.target.closest('.skip'); if (!s) return;
    e.preventDefault();
    const t = document.querySelector('main h1') || document.querySelector('main');
    if (t) { t.tabIndex = -1; t.focus(); }
  });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
