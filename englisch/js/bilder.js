// Anschauliche Skizzen für das Merkwissen im Fach Englisch – selbst gezeichnet (SVG): Zeitstrahlen, Steigerung, Aktiv/Passiv, Backshift, Begriffe UK.
// Jedes Bild wird am Ende des passenden Abschnitts (<h3>…</h3>) eingefügt.
{
const r1 = n => Math.round(n * 10) / 10;
const cl = c => (c ? ` class="${c}"` : '');
const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${cl(c)}/>`;
const R = (x, y, w, h, c, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ''}${cl(c)}/>`;
const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)}/>`;
const PG = (pts, c) => `<polygon points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const P = (d, c) => `<path d="${d}"${cl(c)}/>`;
const T = (x, y, s, c, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${cl(c)}>${s}</text>`;
const G = (c, ...inner) => `<g class="${c}">${inner.join('')}</g>`;
const head = (x1, y1, x2, y2, s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), p = b => [x2 - s * Math.cos(a - b), y2 - s * Math.sin(a - b)]; return PG([[x2, y2], p(.42), p(-.42)], 'ah'); };
const A = (x1, y1, x2, y2, c = '', s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1); return G(c, L(x1, y1, x2 - s * .6 * Math.cos(a), y2 - s * .6 * Math.sin(a)), head(x1, y1, x2, y2, s)); };
const fig = (w, h, alt, cap, inner) => `<figure class="ill" style="max-width:${Math.round(w * 1.3)}px"><svg class="il" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const box = (x, y, w, h, lines, c = 'f-tint') => R(x, y, w, h, c, 8) + lines.map((t, i) => T(x + w / 2, y + h / 2 + 5 + (i - (lines.length - 1) / 2) * 16, t, i ? 'sm' : '')).join('');

// Zeitstrahl: Achse bei y, von x0 bis x1, „now“ bei xn
const axis = (y, x0, x1, xn, labels = true) => A(x0, y, x1, y, '', 9) + L(xn, y - 30, xn, y + 10, 'thin c-red') + T(xn, y + 26, 'now', 'sm c-red') + (labels ? T(x0, y + 26, 'past', 'sm', 'start') + T(x1, y + 26, 'future', 'sm', 'end') : '');
const bar = (x0, x1, y, c = 'f-tint') => R(x0, y - 9, x1 - x0, 18, c, 4);
const dot = (x, y, c = 'f-ink') => C(x, y, 6, c);

/* ---------- Fundament 5/6 ---------- */
const gegenwart = () => fig(460, 190, 'Simple present und present progressive auf dem Zeitstrahl', '<b>Simple present</b>: immer wieder (every day). <b>Present progressive</b>: genau jetzt im Gange (now, at the moment).',
  T(10, 22, 'I play football every Saturday.', 'sm', 'start') + axis(62, 10, 450, 330) + [70, 130, 190, 250, 310, 370, 430].map(x => dot(x, 62)) +
  T(10, 122, 'I am playing football now.', 'sm', 'start') + axis(162, 10, 450, 330, false) + bar(290, 370, 162, 'f-half') + T(330, 140, 'gerade im Gange', 'sm'));
const vergangen = () => fig(460, 200, 'Simple past und present perfect auf dem Zeitstrahl', '<b>Simple past</b>: Zeitpunkt in der Vergangenheit, abgeschlossen. <b>Present perfect</b>: Zeitpunkt egal, das Ergebnis zählt jetzt.',
  T(10, 22, 'I lost my key yesterday.', 'sm', 'start') + axis(62, 10, 450, 360) + dot(170, 62, 'f-red') + T(170, 46, 'yesterday', 'sm') +
  T(10, 122, 'I have lost my key. (Er ist jetzt weg.)', 'sm', 'start') + axis(162, 10, 450, 360, false) + dot(170, 162, 'f-red') + T(170, 146, '?', 'sm') + A(178, 162, 352, 162, 'c-red', 9) + T(265, 152, 'Folge reicht bis jetzt', 'sm'));
const sincefor = () => fig(460, 136, 'since und for', '<b>since</b> nennt den Startpunkt, <b>for</b> die Dauer bis jetzt.',
  axis(62, 10, 450, 360) + bar(120, 360, 62) + dot(120, 62, 'f-red') + T(120, 40, 'since 2020', 'sm c-red') + P('M120,98 q120,22 240,0', 'thin') + T(240, 128, 'for six years', 'sm'));
const zukunft = () => fig(460, 120, 'Going to und will', '<b>going to</b>: Plan steht schon jetzt fest. <b>will</b>: Vorhersage, Vermutung oder spontaner Entschluss.',
  axis(56, 10, 450, 150) + dot(150, 56, 'f-red') + T(150, 34, 'Plan schon jetzt', 'sm') + A(158, 56, 340, 56, 'c-red', 9) + dot(350, 56) + T(350, 34, 'Ereignis', 'sm'));

/* ---------- 7/8 ---------- */
const pprog = () => fig(460, 200, 'Present perfect simple und progressive', 'Oben: Ergebnis und Anzahl (simple). Unten: Dauer einer Tätigkeit bis jetzt (progressive).',
  T(10, 22, 'I have read three books.', 'sm', 'start') + axis(62, 10, 450, 360) + [140, 210, 280].map((x, i) => dot(x, 62, 'f-red') + T(x, 46, i + 1, 'sm')).join('') +
  T(10, 122, 'I have been reading all afternoon.', 'sm', 'start') + axis(162, 10, 450, 360, false) + bar(130, 360, 162, 'f-half') + T(245, 140, 'Dauer bis jetzt', 'sm'));
const pastprog = () => fig(460, 120, 'Past progressive und simple past', 'Die lange Handlung im Hintergrund (was reading) wird von einem kurzen Ereignis (rang) unterbrochen.',
  axis(62, 10, 450, 370) + bar(90, 300, 62, 'f-half') + T(170, 40, 'I was reading …', 'sm') + A(260, 22, 260, 50, 'c-red', 9) + T(268, 20, '… when the phone rang.', 'sm c-red', 'start'));
const ppfect = () => fig(460, 120, 'Past perfect, simple past, present', 'Das Frühere steht im <b>past perfect</b>, das Spätere im <b>simple past</b>.',
  axis(62, 10, 450, 370) + dot(120, 62, 'f-red') + T(120, 44, 'the film had started', 'sm c-red') + dot(280, 62) + T(280, 44, 'we arrived', 'sm') + A(130, 82, 270, 82, 'c-mut', 8) + T(200, 104, '1. vorher → 2. dann', 'sm'));
const steigern = () => { const H = [40, 70, 100], W = ['tall', 'taller', 'the tallest'];
  return fig(380, 160, 'Grundform, Komparativ, Superlativ', 'Grundform – Komparativ (+ than) – Superlativ (the …).',
    H.map((h, i) => { const x = 50 + i * 110; return R(x, 130 - h, 60, h, i === 2 ? 'f-red' : 'f-tint', 4) + T(x + 30, 150, W[i], 'sm'); }).join('') + L(20, 130, 360, 130)); };
const aktivpassiv = () => fig(460, 170, 'Vom Aktiv zum Passiv', 'Das Objekt wird zum Subjekt. Die Zeit (hier simple past) steckt im Passiv in <b>was/were</b>; der Täter kommt mit <b>by</b> nach hinten oder fällt weg.',
  box(10, 14, 120, 40, ['Shakespeare'], 'f-bg') + box(140, 14, 100, 40, ['wrote']) + box(250, 14, 200, 40, ['Romeo and Juliet'], 'f-glass') +
  box(10, 114, 180, 40, ['Romeo and Juliet'], 'f-glass') + box(200, 114, 110, 40, ['was written']) + box(320, 114, 130, 40, ['by Shakespeare'], 'f-bg') +
  A(330, 58, 120, 110, 'c-red', 9) + A(70, 58, 380, 110, 'c-mut', 9) + T(10, 82, 'Aktiv ↑  Passiv ↓', 'sm', 'start'));
const backshift = () => { const S = [['will', 'would'], ['present perfect', 'past perfect'], ['simple present', 'simple past'], ['simple past', 'past perfect']];
  return fig(440, 200, 'Backshift in der indirekten Rede', 'Jede Zeit rückt <b>eine Stufe</b> in die Vergangenheit, wenn das Einleitungsverb im past steht (said, told).',
    T(110, 20, 'direkt', '', 'middle') + T(330, 20, 'indirekt', '', 'middle') + S.map(([a, b], i) => { const y = 32 + i * 42; return box(20, y, 180, 32, [a]) + A(206, y + 16, 234, y + 16, 'c-red', 8) + box(240, y, 180, 32, [b], 'f-glass') + R(240, y, 180, 32, 'c-red', 8); }).join('')); };
const ukMenge = () => fig(460, 250, 'British Isles, Great Britain, United Kingdom', 'Die Inselgruppe (British Isles) umfasst zwei große Inseln. Das <b>UK</b> (rot gestrichelt) ist Great Britain plus Northern Ireland. Die Republic of Ireland ist ein eigener Staat.',
  R(6, 6, 448, 238, 'f-bg', 14) + T(20, 26, 'British Isles', 'sm', 'start') +
  R(30, 60, 150, 150, 'f-tint', 10) + T(105, 82, 'Insel Great Britain', 'sm') + T(105, 116, 'England', '') + T(105, 144, 'Scotland', '') + T(105, 172, 'Wales', '') +
  R(212, 60, 230, 150, 'f-glass', 10) + T(434, 82, 'Insel Irland', 'sm', 'end') + L(322, 92, 322, 202, 'thin c-mut') + T(265, 136, 'Northern', '') + T(265, 154, 'Ireland', '') + T(380, 130, 'Republic', '') + T(380, 148, 'of Ireland', '') + T(380, 172, '(Euro)', 'sm') +
  P('M20,44 H322 V222 H20 Z', 'c-red dash') + T(30, 238, 'United Kingdom (Pfund)', 'sm c-red', 'start'));

/* ===================== Einfügen ===================== */
const ADD = {
  present: [['Welche Zeit passt?', gegenwart]],
  past: [['Simple past oder present perfect?', vergangen], ['since oder for?', sincefor]],
  future: [['Going to-future: Pläne und sichere Anzeichen', zukunft]],
  perfekt: [['Present perfect simple oder progressive?', pprog]],
  vergangenheit: [['Past progressive: was gerade im Gange war', pastprog], ['Die Zeitlinie', ppfect]],
  adjektive: [['Steigerung der Adjektive', steigern]],
  passiv: [['Vom Aktiv zum Passiv', aktivpassiv]],
  indirekt: [['Aussagen wiedergeben', backshift]],
  uk: [['British Isles, Great Britain, United Kingdom', ukMenge]],
};
LP.ILLMISS = [];
for (const m of LP.MODS) {
  for (const [h, f] of ADD[m.id] || []) {
    const k = `<h3>${h}</h3>`, i = m.sum.indexOf(k);
    if (i < 0) { LP.ILLMISS.push(m.id + ': ' + h); continue; }
    let end = m.sum.indexOf('<h3>', i + k.length);
    if (end < 0) { end = m.sum.indexOf('<div class="fehl">'); if (end < 0) end = m.sum.length; }
    m.sum = m.sum.slice(0, end) + f() + '\n' + m.sum.slice(end);
  }
}
}
