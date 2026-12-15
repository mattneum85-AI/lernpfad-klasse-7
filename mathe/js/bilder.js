// Anschauliche Skizzen für das Merkwissen im Fach Mathematik – selbst gezeichnet (SVG), funktionieren offline und im Druck.
// Jedes Bild wird am Ende des passenden Abschnitts (<h3>…</h3>) eingefügt. LP.MB enthält Skizzen für Aufgaben.
{
const r1 = n => Math.round(n * 10) / 10;
const cl = c => c ? ` class="${c}"` : '';
const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${cl(c)}/>`;
const P = (d, c) => `<path d="${d}"${cl(c)}/>`;
const R = (x, y, w, h, c, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ''}${cl(c)}/>`;
const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)}/>`;
const E = (x, y, rx, ry, c) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}"${cl(c)}/>`;
const PG = (pts, c) => `<polygon points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const PL = (pts, c) => `<polyline points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const T = (x, y, s, c, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${cl(c)}>${s}</text>`;
const G = (c, ...inner) => `<g class="${c}">${inner.join('')}</g>`;
const head = (x1, y1, x2, y2, s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), p = b => [x2 - s * Math.cos(a - b), y2 - s * Math.sin(a - b)]; return PG([[x2, y2], p(.42), p(-.42)], 'ah'); };
const A = (x1, y1, x2, y2, c = '', s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1); return G(c, L(x1, y1, x2 - s * .6 * Math.cos(a), y2 - s * .6 * Math.sin(a)), head(x1, y1, x2, y2, s)); };
const rnd = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
// Punkt auf Kreis (Mathe-Winkel: gegen den Uhrzeigersinn, 0° = rechts)
const pk = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy - r * Math.sin(a * Math.PI / 180)];
// Kreisbogen von a1 nach a2 (gegen den Uhrzeigersinn); wedge = gefüllter Sektor
const arcP = (cx, cy, r, a1, a2) => { const [x1, y1] = pk(cx, cy, r, a1), [x2, y2] = pk(cx, cy, r, a2); return `M${r1(x1)},${r1(y1)} A${r},${r} 0 ${((a2 - a1) % 360 + 360) % 360 > 180 ? 1 : 0} 0 ${r1(x2)},${r1(y2)}`; };
const arc = (cx, cy, r, a1, a2, c) => P(arcP(cx, cy, r, a1, a2), c);
const wedge = (cx, cy, r, a1, a2, c) => a2 - a1 >= 359.9 ? C(cx, cy, r, c) : P(`M${r1(cx)},${r1(cy)} L${arcP(cx, cy, r, a1, a2).slice(1)} Z`, c);
const deg = (x1, y1, x2, y2) => Math.atan2(-(y2 - y1), x2 - x1) * 180 / Math.PI;
// Winkel am Scheitel V zwischen den Strahlen zu P und Q (kleinerer Winkel)
const angAt = (V, Pp, Q, r, c, lab, lr = r + 14, lc = '') => {
  let a1 = deg(V[0], V[1], Pp[0], Pp[1]), a2 = deg(V[0], V[1], Q[0], Q[1]); let d = ((a2 - a1) % 360 + 360) % 360; if (d > 180) { [a1, a2] = [a2, a1]; d = 360 - d; }
  const m = pk(V[0], V[1], lr, a1 + d / 2);
  return wedge(V[0], V[1], r, a1, a1 + d, c) + (lab ? T(m[0], m[1] + 5, lab, lc) : '');
};
const rightMark = (V, Pp, Q, s = 10) => { const u = [(Pp[0] - V[0]), (Pp[1] - V[1])], w = [(Q[0] - V[0]), (Q[1] - V[1])], lu = Math.hypot(...u), lw = Math.hypot(...w); const a = [V[0] + u[0] / lu * s, V[1] + u[1] / lu * s], b = [V[0] + w[0] / lw * s, V[1] + w[1] / lw * s]; return PL([a, [a[0] + b[0] - V[0], a[1] + b[1] - V[1]], b], 'thin'); };
const tick = (p, q, n = 1) => { const mx = (p[0] + q[0]) / 2, my = (p[1] + q[1]) / 2, l = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / l, uy = (q[1] - p[1]) / l; let s = ''; for (let i = 0; i < n; i++) { const o = (i - (n - 1) / 2) * 5; s += L(mx + ux * o - uy * 6, my + uy * o + ux * 6, mx + ux * o + uy * 6, my + uy * o - ux * 6, 'thin'); } return s; };
// Bruch als Text: Zähler, Bruchstrich, Nenner
const fr = (x, y, n, d, c = 'sm') => T(x, y - 4, n, c) + L(x - 8, y, x + 8, y, 'thin') + T(x, y + 13, d, c);
// Zahlengerade: gibt [svg, X] zurück
const axis = (xa, xb, y, v0, v1, step = 1, every = 1, f = v => LP.N(v)) => {
  const X = v => xa + (v - v0) * (xb - xa) / (v1 - v0);
  let s = A(xa - 8, y, xb + 16, y, '', 9);
  for (let v = v0, i = 0; v <= v1 + 1e-9; v = LP.round(v + step, 6), i++) { const big = i % every === 0; s += L(X(v), y - (big ? 6 : 3), X(v), y + (big ? 6 : 3), big ? '' : 'thin'); if (big && f) s += T(X(v), y + 22, f(v), 'sm'); }
  return [s, X];
};
const fig = (w, h, alt, cap, inner) => `<figure class="ill" style="max-width:${Math.round(w * 1.3)}px"><svg class="il" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const sk = (w, h, inner) => `<svg class="il" viewBox="0 0 ${w} ${h}" role="group" aria-label="Skizze zur Aufgabe">${inner}</svg>`;

/* ===================== Grundschule ===================== */
const punktfeld = () => {
  let s = '';
  for (let r = 0; r < 7; r++) for (let c = 0; c < 8; c++) s += C(40 + c * 18, 22 + r * 18 + (r >= 5 ? 10 : 0), 5.5, r < 5 ? 'f-s nos' : 'f-n nos');
  s += L(26, 22 + 4.5 * 18 + 5, 180, 22 + 4.5 * 18 + 5, 'dash') + T(196, 62, '5 · 8 = 40', '', 'start') + T(196, 124, '2 · 8 = 16', '', 'start') + T(196, 158, '7 · 8 = 56', 'c-red', 'start');
  return fig(320, 170, 'Punktfeld 7 mal 8', 'Schwierige Aufgaben zerlegt man in Kernaufgaben: 7 · 8 = 5 · 8 + 2 · 8 = 40 + 16 = 56.', s);
};
const stellenwerttafel = () => {
  const H = ['HT', 'ZT', 'T', 'H', 'Z', 'E'], V = [3, 0, 5, 7, 4, 2]; let s = '';
  H.forEach((h, i) => { s += R(20 + i * 50, 14, 50, 26, 'f-tint') + R(20 + i * 50, 40, 50, 34) + T(45 + i * 50, 32, h) + T(45 + i * 50, 64, V[i], 'c-blue'); });
  s += T(170, 98, '305 742 = 3 HT + 0 ZT + 5 T + 7 H + 4 Z + 2 E', 'sm');
  return fig(340, 108, 'Stellenwerttafel', 'In der Stellenwerttafel hat jede Ziffer ihren Platz. Eine 0 hält die Stelle frei. HT = Hunderttausender, ZT = Zehntausender, T = Tausender, H = Hunderter, Z = Zehner, E = Einer.', s);
};
const zahlenstrahl = () => {
  let [s, X] = axis(20, 380, 70, 0, 1000, 50, 4, v => v % 200 === 0 ? LP.N(v) : '');
  s += G('c-red', A(X(350), 30, X(350), 58, '', 8), T(X(350), 24, '350', 'sm')) + G('c-blue', A(X(780), 30, X(780), 58, '', 8), T(X(780), 24, '780', 'sm'));
  return fig(400, 104, 'Zahlenstrahl bis 1000', 'Am Zahlenstrahl liegt jede Zahl an ihrem Platz: Je weiter rechts, desto größer. 350 liegt genau zwischen 300 und 400.', s);
};
const uhr = () => {
  const cx = 90, cy = 90, r = 72, at = (rr, a) => [cx + rr * Math.sin(a * Math.PI / 180), cy - rr * Math.cos(a * Math.PI / 180)];
  let s = C(cx, cy, r, 'f-bg') + C(cx, cy, r + 3);
  for (let i = 0; i < 60; i++) { const [x1, y1] = at(r, i * 6), [x2, y2] = at(r - (i % 5 ? 4 : 9), i * 6); s += L(x1, y1, x2, y2, i % 5 ? 'thin' : ''); }
  for (let h = 1; h <= 12; h++) { const [x, y] = at(r - 21, h * 30); s += T(x, y + 5, h, 'sm'); }
  const [hx, hy] = at(38, 232.5), [mx, my] = at(58, 270);
  s += L(cx, cy, hx, hy, 'thick c-blue') + L(cx, cy, mx, my, 'c-red thick') + C(cx, cy, 4, 'f-ink nos');
  s += T(190, 70, '7:45 Uhr', '', 'start') + T(190, 92, 'Viertel vor acht', 'sm', 'start') + T(190, 118, 'abends: 19:45 Uhr', 'sm', 'start') + T(190, 150, 'kurz: Stunden', 'sm c-blue', 'start') + T(190, 166, 'lang: Minuten', 'sm c-red', 'start');
  return fig(340, 182, 'Uhr mit 7:45 Uhr', 'Der kurze Zeiger zeigt die Stunden, der lange die Minuten. Steht der lange Zeiger auf der 9, ist es Viertel vor.', s);
};
const figuren = () => {
  let s = R(20, 20, 60, 60, 'f-tint') + R(110, 30, 90, 50, 'f-tint') + PG([[230, 80], [300, 80], [255, 20]], 'f-tint') + C(355, 50, 32, 'f-tint') + PG([[430, 80], [475, 80], [495, 20], [450, 20]], 'f-tint');
  s += [['Quadrat', 50], ['Rechteck', 155], ['Dreieck', 265], ['Kreis', 355], ['Parallelogramm', 462]].map(([n, x]) => T(x, 104, n, 'sm')).join('');
  return fig(510, 112, 'Ebene Figuren', 'Ebene Figuren sind flach. Quadrat: 4 gleich lange Seiten, 4 rechte Winkel. Rechteck: 4 rechte Winkel. Dreieck: 3 Ecken. Kreis: keine Ecken. Parallelogramm: gegenüberliegende Seiten parallel.', s);
};
const koerper = () => {
  const box = (x, y, w, h, d) => { const o = d * .5; return PG([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], 'f-tint') + PG([[x, y], [x + o, y - o], [x + w + o, y - o], [x + w, y]], 'f-bg') + PG([[x + w, y], [x + w + o, y - o], [x + w + o, y + h - o], [x + w, y + h]], 'f-shade'); };
  let s = box(14, 44, 44, 44, 30) + box(92, 54, 62, 34, 26);
  s += C(206, 62, 28, 'f-tint') + E(206, 62, 28, 8, 'thin dash');
  s += P('M252,34 v48 a20,7 0 0 0 40,0 v-48', 'f-tint') + E(272, 34, 20, 7, 'f-bg');
  s += P('M318,86 L340,26 L362,86', 'f-tint') + E(340, 86, 22, 7, 'f-tint');
  s += PG([[390, 86], [430, 86], [444, 72], [404, 72]], 'thin dash') + PG([[390, 86], [430, 86], [418, 24]], 'f-tint') + PG([[430, 86], [444, 72], [418, 24]], 'f-shade') + L(390, 86, 430, 86);
  s += [['Würfel', 40], ['Quader', 125], ['Kugel', 206], ['Zylinder', 272], ['Kegel', 340], ['Pyramide', 418]].map(([n, x]) => T(x, 114, n, 'sm')).join('');
  return fig(460, 122, 'Körper', 'Körper sind räumlich. Würfel und Quader haben 8 Ecken, 12 Kanten und 6 Flächen. Kugel, Zylinder und Kegel haben gekrümmte Flächen und können rollen.', s);
};
const symmetrie = () => {
  let s = PG([[30, 120], [110, 120], [110, 70], [70, 30], [30, 70]], 'f-tint') + R(58, 92, 24, 28, 'f-bg') + L(70, 18, 70, 132, 'dash c-red');
  s += R(150, 50, 110, 60, 'f-tint') + L(205, 38, 205, 122, 'dash c-red') + L(138, 80, 272, 80, 'dash c-red');
  s += R(300, 40, 80, 80, 'f-tint') + G('c-red', L(340, 30, 340, 130, 'dash'), L(290, 80, 390, 80, 'dash'), L(292, 32, 388, 128, 'dash'), L(388, 32, 292, 128, 'dash'));
  s += T(70, 150, 'Haus: 1 Achse', 'sm') + T(205, 150, 'Rechteck: 2 Achsen', 'sm') + T(340, 150, 'Quadrat: 4 Achsen', 'sm');
  return fig(400, 158, 'Symmetrieachsen', 'Faltet man eine Figur an der Symmetrieachse (rot), liegen beide Hälften genau aufeinander. Ein Spiegel auf der Achse zeigt die ganze Figur.', s);
};
const kombibaum = () => {
  let s = C(30, 95, 5, 'f-ink nos');
  [['Jeans', 50], ['Shorts', 140]].forEach(([h, y], i) => {
    s += L(30, 95, 120, y) + R(120, y - 13, 70, 26, 'f-bg', 6) + T(155, y + 5, h, 'sm');
    ['rot', 'gelb', 'grün'].forEach((t, j) => { const yy = y - 26 + j * 26; s += L(190, y, 240, yy) + T(246, yy + 4, t + '-Shirt', 'sm', 'start'); });
  });
  s += T(340, 90, '2 · 3', 'c-red') + T(340, 110, '= 6', 'c-red') + T(340, 128, 'Möglichkeiten', 'sm');
  return fig(380, 180, 'Baumdiagramm Kleidung', 'Zu jeder der 2 Hosen passt jedes der 3 Shirts: 2 · 3 = 6 Möglichkeiten. Ein Baumdiagramm zeigt alle Möglichkeiten, ohne eine zu vergessen.', s);
};

/* ===================== Klasse 5/6 ===================== */
const faktorbaum = () => {
  const n = [[160, 25, '60'], [100, 75, '6'], [220, 75, '10'], [70, 125, '2'], [130, 125, '3'], [190, 125, '2'], [250, 125, '5']];
  let s = L(160, 25, 100, 75) + L(160, 25, 220, 75) + L(100, 75, 70, 125) + L(100, 75, 130, 125) + L(220, 75, 190, 125) + L(220, 75, 250, 125);
  n.forEach(([x, y, t], i) => { s += C(x, y, 15, i > 2 ? 'f-bg c-red' : 'f-bg') + T(x, y + 5, t, i > 2 ? 'c-red' : ''); });
  s += T(160, 166, '60 = 2 · 2 · 3 · 5 = 2² · 3 · 5');
  return fig(320, 176, 'Faktorbaum für 60', 'Im Faktorbaum zerlegt man so lange in Faktoren, bis nur noch Primzahlen (rot umkreist) übrig sind. Egal wie man anfängt – die Primfaktoren sind immer dieselben.', s);
};
const bruchbilder = () => {
  let s = '';
  for (let k = 0; k < 4; k++) s += wedge(70, 75, 50, 90 - (k + 1) * 90, 90 - k * 90, k < 3 ? 'f-s' : 'f-bg');
  for (let k = 0; k < 5; k++) s += R(170 + k * 30, 50, 30, 50, k < 2 ? 'f-s' : 'f-bg');
  s += fr(70, 150, '3', '4', '') + fr(245, 150, '2', '5', '') + T(105, 146, '← Zähler: genommene Teile', 'sm', 'start') + T(105, 166, '← Nenner: gleiche Teile im Ganzen', 'sm', 'start');
  return fig(360, 178, 'Brüche als Teile eines Ganzen', 'Der Nenner sagt, in wie viele gleich große Teile das Ganze geteilt wird. Der Zähler sagt, wie viele Teile man nimmt.', s);
};
const bruchZahlenstrahl = () => {
  let [s, X] = axis(30, 390, 66, 0, 2, .25, 1, null);
  [['1', '4'], ['1', '2'], ['3', '4'], null, ['5', '4'], ['3', '2'], ['7', '4']].forEach((f, i) => { if (f) s += fr(X((i + 1) / 4), 30, f[0], f[1]); });
  s += T(X(0), 40, '0', 'sm') + T(X(1), 40, '1', 'sm') + T(X(2), 40, '2', 'sm');
  ['0', '0,25', '0,5', '0,75', '1', '1,25', '1,5', '1,75', '2'].forEach((d, i) => { s += T(X(i / 4), 92, d, 'sm c-blue'); });
  return fig(420, 104, 'Brüche und Dezimalbrüche am Zahlenstrahl', 'Jeder Bruch hat seinen Platz am Zahlenstrahl. Oben als Bruch, unten (blau) als Dezimalbruch: 3/4 = 0,75 und 3/2 = 1,5.', s);
};
const erweitern = () => {
  let s = '';
  [[1, 1], [1, 2], [1, 4]].forEach(([_, k], i) => {
    const x0 = 20 + i * 125;
    for (let c = 0; c < 3; c++) for (let r = 0; r < k; r++) s += R(x0 + c * 30, 20 + r * 60 / k, 30, 60 / k, c === 0 ? 'f-s' : 'f-bg');
    s += fr(x0 + 45, 112, String(k), String(3 * k), '');
    if (i < 2) s += T(x0 + 108, 115, '=', '');
  });
  return fig(370, 138, 'Erweitern von Brüchen', 'Erweitern mit 2 und mit 4: Die blaue Fläche bleibt gleich groß, sie ist nur feiner eingeteilt. 1/3 = 2/6 = 4/12. Kürzen ist der umgekehrte Weg.', s);
};
const stellenwertDezimal = () => {
  const H = ['H', 'Z', 'E', 'z', 'h', 't'], V = ['', '2', '3', '0', '7', '5']; let s = '';
  H.forEach((h, i) => { s += R(20 + i * 50, 14, 50, 26, i < 3 ? 'f-tint' : 'f-s') + R(20 + i * 50, 40, 50, 34) + T(45 + i * 50, 32, h) + T(45 + i * 50, 64, V[i], 'c-blue'); });
  s += L(170, 10, 170, 78, 'thick c-red') + C(170, 70, 3.5, 'f-red nos') + T(170, 98, '23,075 = 2 Z + 3 E + 0 z + 7 h + 5 t', 'sm');
  return fig(340, 106, 'Erweiterte Stellenwerttafel', 'Rechts vom Komma: z = Zehntel, h = Hundertstel, t = Tausendstel. 0,075 = 75/1000.', s);
};
const hunderterfeld = () => {
  let s = '';
  for (let i = 0; i < 100; i++) s += R(20 + (i % 10) * 14, 14 + Math.floor(i / 10) * 14, 14, 14, i < 25 ? 'f-s thin' : 'f-bg thin');
  s += T(180, 50, '25 von 100', '', 'start') + T(180, 74, '= 25 %', 'c-red', 'start') + T(180, 98, '= 1/4 = 0,25', 'sm', 'start');
  return fig(340, 164, 'Hunderterfeld mit 25 %', 'Prozent heißt „von Hundert“. 25 von 100 Kästchen sind 25 % – das ist ein Viertel.', s);
};
const einheitenFlaeche = () => {
  let s = R(20, 20, 120, 120, 'f-tint');
  for (let i = 1; i < 10; i++) s += L(20 + i * 12, 20, 20 + i * 12, 140, 'thin c-grid') + L(20, 20 + i * 12, 140, 20 + i * 12, 'thin c-grid');
  s += R(20, 20, 12, 12, 'f-red nos') + R(20, 20, 120, 120) + T(80, 160, '1 dm² = 100 cm²', 'sm') + A(58, 8, 34, 22, 'c-red', 7) + T(62, 10, '1 cm²', 'sm c-red', 'start');
  const x = 200, y = 60, a = 80, o = 30;
  s += PG([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], 'f-water') + PG([[x, y], [x + o, y - o], [x + a + o, y - o], [x + a, y]], 'f-water') + PG([[x + a, y], [x + a + o, y - o], [x + a + o, y + a - o], [x + a, y + a]], 'f-shade');
  s += T(x + a / 2, y + a + 20, '1 dm³ = 1 l', 'sm') + T(x + a / 2, y + a + 36, '(10 cm · 10 cm · 10 cm)', 'sm');
  return fig(330, 178, 'Flächen- und Volumeneinheiten', 'Ein Quadrat mit 1 dm Seitenlänge enthält 10 · 10 = 100 Quadrate mit 1 cm² – darum ist die Umrechnungszahl bei Flächen 100. Ein Würfel mit 1 dm Kantenlänge fasst genau 1 Liter.', s);
};
const massstab = () => {
  let s = R(20, 14, 360, 80, 'f-earth', 6) + P('M20,74 C90,60 150,90 220,64 S330,40 380,52', 'c-field thick');
  s += L(80, 40, 320, 40, 'dash c-red') + C(80, 40, 5, 'f-ink nos') + C(320, 40, 5, 'f-ink nos') + T(80, 32, 'A') + T(320, 32, 'B');
  s += R(80, 104, 240, 14, 'f-wood'); for (let i = 0; i <= 4; i++) s += L(80 + i * 60, 104, 80 + i * 60, 112) + T(80 + i * 60, 132, i + ' cm', 'sm');
  s += T(200, 156, 'Maßstab 1 : 25 000 → 4 cm · 25 000 = 100 000 cm = 1 km', 'sm');
  return fig(400, 166, 'Maßstab auf einer Karte', 'Auf der Karte sind A und B 4 cm voneinander entfernt. Beim Maßstab 1 : 25 000 ist 1 cm auf der Karte 25 000 cm = 250 m in Wirklichkeit.', s);
};
const rechenkette = () => {
  let s = '';
  [['x', 30], ['3x', 165], ['3x + 5', 300]].forEach(([t, x]) => { s += R(x - 6, 46, 82, 34, 'f-bg', 6) + T(x + 35, 68, t); });
  s += A(106, 56, 159, 56, '', 8) + T(132, 48, '· 3', 'sm') + A(241, 56, 294, 56, '', 8) + T(268, 48, '+ 5', 'sm');
  s += G('c-red', A(159, 72, 106, 72, '', 8), T(132, 90, ': 3', 'sm'), A(294, 72, 241, 72, '', 8), T(268, 90, '− 5', 'sm'), T(65, 108, '7'), T(200, 108, '21'), T(335, 108, '26'));
  return fig(400, 118, 'Rechenkette rückwärts', 'Gleichung 3 · x + 5 = 26: Vorwärts wird erst mal 3, dann plus 5 gerechnet. Rückwärts (rot) macht man es mit den Umkehroperationen in umgekehrter Reihenfolge: 26 − 5 = 21, 21 : 3 = 7.', s);
};
const waage = () => {
  let s = PG([[200, 74], [184, 168], [216, 168]], 'f-metal') + L(60, 70, 340, 70, 'thick') + C(200, 70, 4, 'f-ink nos');
  s += G('thin', L(110, 70, 52, 130), L(110, 70, 168, 130), L(290, 70, 232, 130), L(290, 70, 348, 130));
  s += P('M46,130 L174,130 L160,142 L60,142 Z', 'f-metal') + P('M226,130 L354,130 L340,142 L240,142 Z', 'f-metal');
  for (let i = 0; i < 3; i++) s += R(62 + i * 28, 104, 24, 24, 'f-s', 3) + T(74 + i * 28, 121, 'x', 'sm');
  for (let i = 0; i < 2; i++) s += R(146 + i * 15, 115, 13, 13, 'f-wood', 2);
  for (let i = 0; i < 11; i++) s += R(240 + (i % 6) * 18, 115 - Math.floor(i / 6) * 15, 13, 13, 'f-wood', 2);
  s += T(110, 186, '3x + 2', '') + T(200, 186, '=', '') + T(290, 186, '11', '') + T(200, 208, '| − 2 auf beiden Seiten → 3x = 9   | : 3 → x = 3', 'sm');
  return fig(400, 216, 'Waagemodell für Gleichungen', 'Eine Gleichung ist wie eine Waage im Gleichgewicht. Nimmt man auf beiden Seiten dasselbe weg (2 Würfel) oder teilt beide Seiten gleich auf (durch 3), bleibt sie im Gleichgewicht.', s);
};
const grundbegriffe = () => {
  let s = L(20, 30, 110, 30, 'thick') + C(20, 30, 4, 'f-ink nos') + C(110, 30, 4, 'f-ink nos') + T(20, 22, 'A', 'sm') + T(110, 22, 'B', 'sm');
  s += A(150, 30, 248, 30, 'thick', 10) + C(150, 30, 4, 'f-ink nos') + T(150, 22, 'A', 'sm');
  s += A(320, 30, 284, 30, 'thick', 10) + A(320, 30, 386, 30, 'thick', 10) + T(330, 22, 'g', 'sm');
  s += T(65, 54, 'Strecke AB', 'sm') + T(200, 54, 'Strahl', 'sm') + T(335, 54, 'Gerade', 'sm');
  s += L(20, 90, 180, 90) + L(20, 140, 180, 140) + T(186, 94, 'g', 'sm', 'start') + T(186, 144, 'h', 'sm', 'start') + G('c-red', A(100, 92, 100, 138, 'thin', 7), A(100, 138, 100, 92, 'thin', 7), T(106, 120, 'Abstand', 'sm', 'start')) + T(100, 166, 'g ∥ h (parallel)', 'sm');
  s += L(230, 115, 370, 115) + L(300, 76, 300, 154) + rightMark([300, 115], [370, 115], [300, 76]) + T(376, 119, 'g', 'sm', 'start') + T(306, 82, 'h', 'sm', 'start') + T(300, 172, 'g ⊥ h (senkrecht)', 'sm');
  return fig(400, 180, 'Strecke, Strahl, Gerade, parallel, senkrecht', 'Eine Strecke hat zwei Endpunkte, ein Strahl einen Anfangspunkt, eine Gerade ist nach beiden Seiten unbegrenzt. Den Abstand paralleler Geraden misst man senkrecht.', s);
};
const winkelarten = () => {
  let s = '';
  [['spitz', 50, '< 90°'], ['recht', 90, '= 90°'], ['stumpf', 140, '> 90°'], ['gestreckt', 180, '= 180°'], ['überstumpf', 250, '> 180°'], ['Vollwinkel', 360, '= 360°']].forEach(([n, a, t], i) => {
    const x = 70 + (i % 3) * 125, y = 52 + Math.floor(i / 3) * 100, [ex, ey] = pk(x, y, 46, a);
    s += wedge(x, y, 18, 0, a, 'f-n thin') + L(x, y, x + 46, y, 'thick') + L(x, y, ex, ey, 'thick') + C(x, y, 2.5, 'f-ink nos');
    if (a === 90) s += rightMark([x, y], [x + 46, y], [ex, ey], 9);
    s += T(x, y + (a > 180 ? 46 : 26), `${n} ${t}`, 'sm');
  });
  return fig(380, 206, 'Winkelarten', 'Winkelarten nach ihrer Größe: spitz (unter 90°), recht (90°), stumpf (zwischen 90° und 180°), gestreckt (180°), überstumpf (zwischen 180° und 360°), Vollwinkel (360°).', s);
};
const winkelBezeichnung = () => {
  const S = [50, 150], Ap = [300, 150], B = pk(50, 150, 220, 38);
  let s = angAt(S, Ap, B, 42, 'f-n thin', 'α', 60, 'c-red') + L(...S, ...Ap, 'thick') + L(...S, ...B, 'thick') + C(...S, 4, 'f-ink nos') + C(...Ap, 4, 'f-ink nos') + C(...B, 4, 'f-ink nos');
  s += T(S[0] - 12, S[1] + 5, 'S', '', 'end') + T(Ap[0], Ap[1] + 20, 'A') + T(B[0] + 10, B[1] + 4, 'B', '', 'start') + T(230, 172, 'Schenkel SA', 'sm') + T(150, 82, 'Schenkel SB', 'sm', 'end') + T(36, 174, 'Scheitelpunkt S', 'sm', 'start');
  s += T(320, 60, '∢ASB = α', '', 'end');
  return fig(330, 180, 'Bezeichnung eines Winkels', 'Ein Winkel besteht aus dem Scheitelpunkt S und zwei Schenkeln. Man schreibt ∢ASB (der Scheitelpunkt steht in der Mitte) oder benutzt griechische Buchstaben α, β, γ.', s);
};
const stufenWechsel = () => {
  let s = '';
  [['Stufenwinkel', 'ur', 'ur'], ['Wechselwinkel', 'll', 'ur']].forEach(([n, top, bot], i) => {
    const x0 = 10 + i * 210, al = 60, yT = 50, yB = 130, tx = x0 + 120, bx = tx - (yB - yT) / Math.tan(al * Math.PI / 180), sec = { ur: [0, al], ll: [180, 180 + al] };
    s += L(x0 + 4, yT, x0 + 196, yT) + L(x0 + 4, yB, x0 + 196, yB);
    const ux = Math.cos(al * Math.PI / 180), uy = Math.sin(al * Math.PI / 180); s += L(tx + 36 * ux, yT - 36 * uy, bx - 36 * ux, yB + 36 * uy);
    s += wedge(tx, yT, 20, ...sec[top], 'f-n thin') + wedge(bx, yB, 20, ...sec[bot], 'f-n thin');
    s += T(x0 + 100, 178, n, 'sm');
  });
  return fig(420, 186, 'Stufenwinkel und Wechselwinkel', 'An geschnittenen Parallelen: Stufenwinkel liegen auf derselben Seite in gleicher Lage (wie Stufen), Wechselwinkel liegen über Kreuz. Beide Paare sind gleich groß.', s);
};
const abbildungen = () => {
  let s = '';
  // Achsenspiegelung
  { const ax = 75, o = [[20, 120], [55, 120], [40, 60]], m = o.map(([x, y]) => [2 * ax - x, y]);
    s += L(ax, 20, ax, 150, 'dash c-red') + PG(o, 'f-s') + PG(m, 'f-n') + L(40, 60, 110, 60, 'thin dash c-mut') + rightMark([ax, 60], [110, 60], [ax, 20], 7); }
  // Verschiebung
  { const o = [[160, 140], [195, 140], [175, 105]], d = [60, -60], m = o.map(([x, y]) => [x + d[0], y + d[1]]);
    s += PG(o, 'f-s') + PG(m, 'f-n') + A(o[2][0], o[2][1], m[2][0], m[2][1], 'c-red', 9); }
  // Drehung um Z
  { const Z = [360, 110], o = [[20, 10], [55, 10], [40, -20]].map(([dx, dy]) => [Z[0] + dx, Z[1] + dy]), m = [[20, 10], [55, 10], [40, -20]].map(([dx, dy]) => [Z[0] + dy, Z[1] - dx]);
    s += PG(o, 'f-s') + PG(m, 'f-n') + C(...Z, 3.5, 'f-ink nos') + T(Z[0] - 6, Z[1] + 18, 'Z', 'sm') + L(...Z, ...o[1], 'thin dash c-mut') + L(...Z, ...m[1], 'thin dash c-mut') + G('c-red', arc(Z[0], Z[1], 30, -10, 75, 'thin')) + T(Z[0] + 30, Z[1] - 26, '90°', 'sm c-red', 'start'); }
  s += T(75, 172, 'Achsenspiegelung', 'sm') + T(215, 172, 'Verschiebung', 'sm') + T(360, 172, 'Drehung', 'sm');
  return fig(440, 182, 'Spiegelung, Verschiebung, Drehung', 'Blau ist das Original, rot das Bild. Spiegelung: Bildpunkt auf dem Lot zur Achse, gleich weit entfernt. Verschiebung: alle Punkte um denselben Pfeil. Drehung: um das Zentrum Z mit festem Winkel. Original und Bild sind deckungsgleich.', s);
};
const innenwinkel = () => {
  const Ap = [30, 150], B = [200, 150], Cp = [80, 40];
  let s = angAt(Ap, B, Cp, 24, 'f-s', 'α', 36) + angAt(B, Ap, Cp, 24, 'f-n', 'β', 38) + angAt(Cp, Ap, B, 22, 'f-earth', 'γ', 34) + PG([Ap, B, Cp]);
  const a = (V, Pp, Q) => { let d = Math.abs(deg(V[0], V[1], Pp[0], Pp[1]) - deg(V[0], V[1], Q[0], Q[1])); return d > 180 ? 360 - d : d; };
  const al = a(Ap, B, Cp), be = a(B, Ap, Cp), X = [330, 150];
  s += wedge(...X, 40, 0, be, 'f-n') + wedge(...X, 40, be, 180 - al, 'f-earth') + wedge(...X, 40, 180 - al, 180, 'f-s') + L(240, 150, 420, 150, 'thick');
  const lb = (m, t) => { const [x, y] = pk(...X, 56, m); return T(x, y + 5, t); };
  s += lb(be / 2, 'β') + lb(be + (180 - al - be) / 2, 'γ') + lb(180 - al / 2, 'α') + T(330, 182, 'α + β + γ = 180°', 'c-red');
  return fig(430, 192, 'Innenwinkelsumme im Dreieck', 'Schneidet man die drei Ecken eines Papierdreiecks ab und legt sie aneinander, ergeben sie einen gestreckten Winkel: α + β + γ = 180°.', s);
};
const dreiecksarten = () => {
  let s = '';
  const t1 = [[[20, 84], [110, 84], [70, 16]], [[140, 84], [230, 84], [140, 24]], [[255, 84], [370, 84], [282, 50]]];
  t1.forEach(p => { s += PG(p, 'f-tint'); });
  s += rightMark([140, 84], [230, 84], [140, 24]) + angAt([282, 50], [255, 84], [370, 84], 14, 'f-n thin');
  ['spitzwinklig', 'rechtwinklig', 'stumpfwinklig'].forEach((n, i) => { s += T(65 + i * 125, 104, n, 'sm'); });
  const u = [[20, 180], [115, 180], [45, 128]], gs = [[145, 180], [225, 180], [185, 116]], gl = [[265, 180], [345, 180], [305, 180 - 69.3]];
  s += PG(u, 'f-tint') + PG(gs, 'f-tint') + tick(gs[0], gs[2]) + tick(gs[1], gs[2]) + PG(gl, 'f-tint') + tick(gl[0], gl[1]) + tick(gl[1], gl[2]) + tick(gl[0], gl[2]);
  ['unregelmäßig', 'gleichschenklig', 'gleichseitig'].forEach((n, i) => { s += T(67 + i * 120, 200, n, 'sm'); });
  return fig(380, 208, 'Dreiecksarten', 'Oben nach den Winkeln: alle spitz, ein rechter Winkel, ein stumpfer Winkel. Unten nach den Seiten: alle verschieden, zwei gleich lange Schenkel, alle drei Seiten gleich lang (Striche markieren gleich lange Seiten).', s);
};
const umkreisInkreis = () => {
  const cc = (a, b, c) => { const d = 2 * (a[0] * (b[1] - c[1]) + b[0] * (c[1] - a[1]) + c[0] * (a[1] - b[1])); const sq = p => p[0] ** 2 + p[1] ** 2; return [(sq(a) * (b[1] - c[1]) + sq(b) * (c[1] - a[1]) + sq(c) * (a[1] - b[1])) / d, (sq(a) * (c[0] - b[0]) + sq(b) * (a[0] - c[0]) + sq(c) * (b[0] - a[0])) / d]; };
  const Ap = [30, 150], B = [170, 150], Cp = [70, 48], U = cc(Ap, B, Cp), Ru = Math.hypot(U[0] - Ap[0], U[1] - Ap[1]);
  let s = C(...U, Ru, 'c-red') + PG([Ap, B, Cp], 'f-tint') + C(...U, 3.5, 'f-red nos');
  [[Ap, B], [B, Cp], [Cp, Ap]].forEach(([p, q]) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; s += L(...m, ...U, 'dash c-red') + rightMark(m, q, U, 7); });
  const A2 = [240, 160], B2 = [390, 160], C2 = [290, 50], la = Math.hypot(B2[0] - C2[0], B2[1] - C2[1]), lb = Math.hypot(A2[0] - C2[0], A2[1] - C2[1]), lc = Math.hypot(A2[0] - B2[0], A2[1] - B2[1]), pp = la + lb + lc;
  const I = [(la * A2[0] + lb * B2[0] + lc * C2[0]) / pp, (la * A2[1] + lb * B2[1] + lc * C2[1]) / pp], area = Math.abs((B2[0] - A2[0]) * (C2[1] - A2[1]) - (C2[0] - A2[0]) * (B2[1] - A2[1])) / 2, ri = 2 * area / pp;
  s += PG([A2, B2, C2], 'f-tint') + C(...I, ri, 'c-blue') + [A2, B2, C2].map(p => L(...p, ...I, 'dash c-blue')).join('') + C(...I, 3.5, 'f-ink nos c-blue');
  s += T(100, 198, 'Umkreis: Mittelsenkrechten', 'sm') + T(315, 198, 'Inkreis: Winkelhalbierende', 'sm');
  return fig(420, 206, 'Umkreis und Inkreis', 'Die Mittelsenkrechten der Seiten schneiden sich im Mittelpunkt des Umkreises (geht durch alle Ecken). Die Winkelhalbierenden schneiden sich im Mittelpunkt des Inkreises (berührt alle Seiten).', s);
};
const parallelogramm = () => {
  let s = PG([[20, 130], [150, 130], [190, 50], [60, 50]], 'f-tint') + PG([[20, 130], [60, 130], [60, 50]], 'f-n') + PG([[150, 130], [190, 130], [190, 50]], 'f-n dash') + L(60, 50, 60, 130, 'dash') + rightMark([60, 130], [150, 130], [60, 50], 8);
  s += T(85, 148, 'g', '') + T(66, 96, 'h', '', 'start') + T(105, 170, 'A = g · h', 'c-red');
  s += PG([[240, 130], [370, 130], [280, 50]], 'f-tint') + PG([[370, 130], [410, 50], [280, 50]], 'dash') + L(280, 50, 280, 130, 'dash') + rightMark([280, 130], [370, 130], [280, 50], 8) + T(305, 148, 'g', '') + T(286, 96, 'h', '', 'start') + T(320, 170, 'A = g · h : 2', 'c-red');
  return fig(430, 180, 'Flächen von Parallelogramm und Dreieck', 'Links: Schneidet man vom Parallelogramm ein Dreieck ab und setzt es rechts an, entsteht ein Rechteck mit gleicher Fläche: A = g · h. Rechts: Zwei gleiche Dreiecke ergeben ein Parallelogramm, also ist ein Dreieck halb so groß.', s);
};
const hausVierecke = () => {
  const B = { V: [215, 22, 'Viereck'], T: [110, 72, 'Trapez'], D: [320, 72, 'Drachenviereck'], P: [110, 122, 'Parallelogramm'], Re: [60, 172, 'Rechteck'], Ra: [250, 172, 'Raute (Rhombus)'], Q: [155, 222, 'Quadrat'] };
  let s = [['V', 'T'], ['V', 'D'], ['T', 'P'], ['P', 'Re'], ['P', 'Ra'], ['D', 'Ra'], ['Re', 'Q'], ['Ra', 'Q']].map(([a, b]) => L(B[a][0], B[a][1] + 13, B[b][0], B[b][1] - 13, 'c-mut')).join('');
  for (const k in B) { const [x, y, n] = B[k]; s += R(x - 64, y - 13, 128, 26, k === 'Q' ? 'f-n' : 'f-bg', 6) + T(x, y + 5, n, 'sm'); }
  return fig(400, 242, 'Haus der Vierecke', 'Haus der Vierecke: Nach unten kommen immer mehr Eigenschaften dazu. Jedes Quadrat ist auch ein Rechteck und eine Raute, jedes Rechteck ein Parallelogramm, jedes Parallelogramm ein Trapez.', s);
};
const umfangFlaeche = () => {
  let s = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) s += R(40 + c * 24, 20 + r * 24, 24, 24, 'f-tint thin');
  s += R(40, 20, 144, 96, 'c-red thick') + T(112, 136, '6 cm', 'sm') + T(32, 72, '4 cm', 'sm', 'end');
  s += T(204, 46, 'Umfang = Länge des roten Randes:', 'sm', 'start') + T(204, 64, 'u = 2 · 6 cm + 2 · 4 cm = 20 cm', 'sm c-red', 'start') + T(204, 96, 'Flächeninhalt = Anzahl der Kästchen:', 'sm', 'start') + T(204, 114, 'A = 6 cm · 4 cm = 24 cm²', 'sm c-blue', 'start');
  return fig(420, 146, 'Umfang und Flächeninhalt', 'Der Umfang ist die Länge des Randes (in cm), der Flächeninhalt zählt, wie viele Einheitsquadrate hineinpassen (in cm²).', s);
};
const quaderSchraeg = () => {
  const o = 100 / 2 / Math.SQRT2, A_ = [40, 150], B = [190, 150], Cc = [190 + o, 150 - o], D = [40 + o, 150 - o], Ee = [40, 70], F = [190, 70], Gg = [190 + o, 70 - o], H = [40 + o, 70 - o];
  let s = PG([A_, B, F, Ee], 'f-tint') + PG([Ee, F, Gg, H], 'f-bg') + PG([B, Cc, Gg, F], 'f-shade') + G('dash c-mut', L(...A_, ...D), L(...D, ...Cc), L(...D, ...H));
  [[A_, 'A', -10, 16], [B, 'B', 6, 16], [Cc, 'C', 8, 6], [D, 'D', 8, 16], [Ee, 'E', -12, 0], [F, 'F', -4, -8], [Gg, 'G', 6, -4], [H, 'H', -6, -8]].forEach(([p, n, dx, dy]) => { s += T(p[0] + dx, p[1] + dy, n, 'sm'); });
  s += T(115, 170, 'a', 'c-red') + T(B[0] + o / 2 + 12, 150 - o / 2 + 8, 'b', 'c-red', 'start') + T(30, 114, 'c', 'c-red', 'end');
  return fig(300, 180, 'Schrägbild eines Quaders', 'Schrägbild: Vorderfläche in wahrer Größe, nach hinten laufende Kanten unter 45° und halb so lang. Verdeckte Kanten zeichnet man gestrichelt. V = a · b · c.', s);
};
const wuerfelNetz = () => {
  const cells = [[1, 0, 2], [0, 1, 3], [1, 1, 1], [2, 1, 4], [3, 1, 6], [1, 2, 5]]; let s = '';
  cells.forEach(([c, r, n]) => { s += R(30 + c * 44, 12 + r * 44, 44, 44, 'f-tint') + T(52 + c * 44, 40 + r * 44, n); });
  s += T(240, 60, 'Gegenüber-', 'sm', 'start') + T(240, 76, 'liegende Flächen', 'sm', 'start') + T(240, 92, 'ergeben 7.', 'sm', 'start');
  return fig(330, 150, 'Würfelnetz', 'Ein Würfelnetz ist die aufgeklappte Oberfläche: 6 gleich große Quadrate. Faltet man es, liegen 1 und 6, 2 und 5, 3 und 4 gegenüber. A<sub>O</sub> = 6 · a².', s);
};
const graphen = () => {
  let s = '';
  const sys = (ox, oy, t) => A(ox, oy, ox + 170, oy, '', 8) + A(ox, oy, ox, oy - 140, '', 8) + T(ox + 166, oy + 16, 'x', 'sm') + T(ox - 8, oy - 130, 'y', 'sm', 'end') + T(ox + 80, 16, t, 'sm');
  s += sys(30, 160, 'proportional') + L(30, 160, 30 + 6 * 25, 160 - 9 * 13, 'c-blue thick');
  [2, 4].forEach(x => { const X = 30 + x * 25, Y = 160 - 1.5 * x * 13; s += L(X, 160, X, Y, 'dash c-mut') + L(30, Y, X, Y, 'dash c-mut') + C(X, Y, 4, 'f-ink nos c-blue') + T(X, 176, x, 'sm') + T(24, Y + 4, LP.N(1.5 * x), 'sm', 'end'); });
  s += T(110, 70, 'y = 1,5 · x', 'c-blue', 'start');
  const pts = []; for (let x = 1.2; x <= 6.01; x += .1) pts.push([240 + x * 25, 160 - 12 / x * 13]);
  s += sys(240, 160, 'antiproportional') + PL(pts, 'c-red thick');
  [[2, 6], [4, 3]].forEach(([x, y]) => { const X = 240 + x * 25, Y = 160 - y * 13; s += L(X, 160, X, Y, 'dash c-mut') + L(240, Y, X, Y, 'dash c-mut') + C(X, Y, 4, 'f-ink nos c-red') + T(X, 176, x, 'sm') + T(234, Y + 4, y, 'sm', 'end'); });
  s += T(330, 70, 'x · y = 12', 'c-red', 'start');
  return fig(430, 186, 'Graphen proportionaler und antiproportionaler Zuordnungen', 'Proportional: Halbgerade durch den Ursprung, der Quotient y : x ist immer gleich. Antiproportional: Hyperbel, das Produkt x · y ist immer gleich (doppeltes x → halbes y).', s);
};
const pfeildarstellung = () => {
  let s = E(80, 100, 44, 74, 'f-tint') + E(280, 100, 54, 74, 'f-tint') + T(80, 16, 'Anzahl Hefte', 'sm') + T(280, 16, 'Preis', 'sm');
  [1, 2, 3, 4].forEach((n, i) => { const y = 52 + i * 32; s += T(80, y + 5, n) + A(96, y, 238, y, 'c-blue thin', 8) + T(280, y + 5, (1.5 * n).toFixed(2).replace('.', ',') + ' €', 'sm'); });
  return fig(350, 182, 'Pfeildarstellung einer Zuordnung', 'Pfeildarstellung: Jeder Anzahl wird genau ein Preis zugeordnet (eindeutige Zuordnung). Doppelte Anzahl → doppelter Preis: Die Zuordnung ist proportional.', s);
};
const strichSaeule = () => {
  const D = [['blau', 7, 'f-s'], ['rot', 4, 'f-n'], ['grün', 5, 'f-earth'], ['gelb', 2, 'f-sun']];
  let s = R(14, 12, 186, 28, 'f-tint') + T(46, 31, 'Farbe', 'sm') + T(118, 31, 'Strichliste', 'sm') + T(178, 31, 'Anzahl', 'sm');
  D.forEach(([n, k], i) => {
    const y = 40 + i * 30; s += R(14, y, 186, 30) + T(46, y + 20, n, 'sm');
    for (let j = 0; j < k; j++) { const g5 = Math.floor(j / 5), p = j % 5; if (p < 4) s += L(88 + g5 * 34 + p * 6, y + 7, 88 + g5 * 34 + p * 6, y + 23, 'thin'); else s += L(84 + g5 * 34, y + 21, 110 + g5 * 34, y + 9, 'thin'); }
    s += T(178, y + 20, k, 'sm');
  });
  s += L(14, 40, 200, 40) + L(78, 12, 78, 160, 'thin') + L(158, 12, 158, 160, 'thin');
  const ox = 250, oy = 160; s += A(ox, oy, ox + 170, oy, '', 8) + A(ox, oy, ox, oy - 150, '', 8);
  for (let v = 2; v <= 8; v += 2) s += L(ox - 4, oy - v * 17, ox + 4, oy - v * 17, 'thin') + T(ox - 8, oy - v * 17 + 4, v, 'sm', 'end');
  D.forEach(([n, k, f], i) => { s += R(ox + 14 + i * 38, oy - k * 17, 26, k * 17, f) + T(ox + 27 + i * 38, oy + 16, n, 'sm'); });
  return fig(430, 182, 'Strichliste und Säulendiagramm', 'Daten erfassen mit der Strichliste (jeder fünfte Strich quer), auszählen und im Säulendiagramm darstellen. Die Achse muss gleichmäßig eingeteilt und beschriftet sein.', s);
};
const mittelMedian = () => {
  let [s, X] = axis(20, 390, 100, 0, 13, 1, 1);
  [[2, 0], [3, 0], [3, 1], [5, 0], [12, 0]].forEach(([v, k]) => { s += C(X(v), 88 - k * 14, 6, 'f-s'); });
  s += G('c-blue', A(X(3), 30, X(3), 60, '', 8), T(X(3), 24, 'Median 3', 'sm')) + G('c-red', A(X(5), 46, X(5), 78, '', 8), T(X(5) + 6, 42, 'Mittelwert 5', 'sm', 'start')) + T(X(12), 68, 'Ausreißer', 'sm');
  return fig(420, 132, 'Mittelwert und Median', 'Werte 2, 3, 3, 5, 12: Der Ausreißer 12 zieht den Mittelwert (25 : 5 = 5) nach rechts. Der Median (der mittlere Wert, 3) bleibt davon fast unberührt.', s);
};

/* ===================== Klasse 7 ===================== */
const zahlengerade = () => {
  let [s, X] = axis(20, 390, 70, -6, 6);
  s += G('c-red', L(X(0), 38, X(-4), 38), L(X(0), 33, X(0), 43), L(X(-4), 33, X(-4), 43), T((X(0) + X(-4)) / 2, 30, '|−4| = 4', 'sm'), C(X(-4), 70, 5.5, 'f-ink nos'));
  s += G('c-blue', L(X(0), 38, X(4), 38), L(X(4), 33, X(4), 43), T((X(0) + X(4)) / 2, 30, '|4| = 4', 'sm'), C(X(4), 70, 5.5, 'f-ink nos'));
  s += T(205, 116, '−4 und 4 sind Gegenzahlen: gleicher Abstand zur 0', 'sm') + T(20, 138, '← kleiner', 'sm', 'start') + T(390, 138, 'größer →', 'sm', 'end');
  return fig(410, 146, 'Zahlengerade mit Betrag und Gegenzahl', 'Auf der Zahlengeraden liegen negative Zahlen links von 0. Der Betrag ist der Abstand zur 0. Gegenzahlen liegen spiegelbildlich zur 0.', s);
};
const bewegung = () => {
  let [s, X] = axis(20, 390, 92, -6, 6);
  s += G('c-blue', A(X(0), 62, X(-3), 62, 'thick', 9), T((X(0) + X(-3)) / 2, 54, 'Start: −3', 'sm'));
  s += G('c-red', A(X(-3), 38, X(2), 38, 'thick', 9), T((X(-3) + X(2)) / 2, 30, '+ 5: fünf Schritte nach rechts', 'sm'), C(X(2), 92, 5, 'f-ink nos'));
  s += T(205, 136, '(−3) + 5 = 2 · Minus heißt nach links: 2 − 6 = −4', 'sm');
  return fig(410, 146, 'Addieren an der Zahlengeraden', 'Addieren heißt auf der Zahlengeraden nach rechts gehen, Subtrahieren nach links. Subtrahiert man eine negative Zahl, geht es nach rechts: 3 − (−2) = 3 + 2 = 5.', s);
};
const koordSys = (pts = [], n = 5, u = 24, labels = true) => {
  const O = n * u + 20; let s = '';
  for (let i = -n; i <= n; i++) s += L(O + i * u, 20, O + i * u, O + n * u, 'thin c-grid') + L(20, O + i * u, O + n * u, O + i * u, 'thin c-grid');
  s += A(14, O, O + n * u + 10, O, '', 8) + A(O, O + n * u + 6, O, 10, '', 8) + T(O + n * u + 6, O + 18, 'x', 'sm') + T(O + 10, 16, 'y', 'sm', 'start');
  for (const i of [-4, -2, 2, 4].filter(i => Math.abs(i) <= n)) s += T(O + i * u, O + 16, LP.N(i), 'sm') + T(O - 6, O - i * u + 4, LP.N(i), 'sm', 'end');
  if (labels) s += T(O + 3 * u, O - 4 * u, 'I (+|+)', 'sm c-mut') + T(O - 3 * u, O - 4 * u, 'II (−|+)', 'sm c-mut') + T(O - 3 * u, O + 4.4 * u, 'III (−|−)', 'sm c-mut') + T(O + 3 * u, O + 4.4 * u, 'IV (+|−)', 'sm c-mut');
  pts.forEach(([x, y, nm, c = 'c-red']) => { s += G(c, C(O + x * u, O - y * u, 5, 'f-ink nos'), nm ? T(O + x * u + 8, O - y * u - 8, nm, 'sm', 'start') : ''); });
  return [s, 2 * O];
};
const koordinaten = () => { const [s, W] = koordSys([[3, 2, 'P(3|2)'], [-4, -2, 'Q(−4|−2)', 'c-blue']]); return fig(W, W, 'Koordinatensystem mit vier Quadranten', 'Erst x (nach rechts oder links), dann y (nach oben oder unten): P(3|2). Die Quadranten werden gegen den Uhrzeigersinn nummeriert.', s); };
const wurzelQuadrat = () => {
  let s = '';
  for (let r = 0; r < 7; r++) for (let c = 0; c < 7; c++) s += R(30 + c * 16, 16 + r * 16, 16, 16, 'f-tint thin');
  s += R(30, 16, 112, 112, 'thick') + T(86, 77, 'A = 49 cm²', 'sm c-blue') + T(86, 146, 'Seite: √49 = 7 cm', 'sm c-red');
  const x = 220, y = 60, a = 70, o = 26;
  s += PG([[x, y], [x + a, y], [x + a, y + a], [x, y + a]], 'f-tint') + PG([[x, y], [x + o, y - o], [x + a + o, y - o], [x + a, y]], 'f-bg') + PG([[x + a, y], [x + a + o, y - o], [x + a + o, y + a - o], [x + a, y + a]], 'f-shade');
  s += T(x + a / 2, y + a / 2 + 4, 'V = 125 cm³', 'sm c-blue') + T(x + a / 2 + 10, 146, 'Kante: ∛125 = 5 cm', 'sm c-red');
  return fig(340, 156, 'Quadratwurzel und Kubikwurzel', 'Die Quadratwurzel aus dem Flächeninhalt eines Quadrats ist seine Seitenlänge. Die Kubikwurzel aus dem Volumen eines Würfels ist seine Kantenlänge.', s);
};
const mengen = () => {
  let s = R(10, 10, 400, 190, 'f-bg', 14) + R(30, 40, 300, 150, 'f-tint', 12) + R(50, 70, 200, 110, 'f-s', 10) + R(70, 100, 100, 70, 'f-earth', 8);
  s += T(20, 30, 'ℝ', '', 'start') + T(40, 60, 'ℚ', '', 'start') + T(60, 90, 'ℤ', '', 'start') + T(80, 120, 'ℕ', '', 'start');
  s += T(120, 150, '0   7   15', 'sm') + T(210, 116, '−3', 'sm') + T(210, 150, '−12', 'sm') + T(290, 96, '3/4', 'sm') + T(290, 130, '−0,5', 'sm') + T(290, 164, '1/3', 'sm') + T(370, 90, '√2', 'sm') + T(370, 130, 'π', 'sm');
  return fig(420, 210, 'Zahlenbereiche als Mengendiagramm', 'Jeder Zahlenbereich enthält den vorigen: ℕ ⊂ ℤ ⊂ ℚ ⊂ ℝ. Irrationale Zahlen wie √2 und π gehören nur zu ℝ.', s);
};
const messintervall = () => {
  const X = v => 20 + (v - 4.1) * 900; let s = R(X(4.25), 34, X(4.35) - X(4.25), 46, 'f-s nos') + R(20, 50, X(4.32) - 20, 18, 'f-wood');
  s += L(20, 80, 380, 80); for (let k = 0; k <= 40; k++) { const v = 4.1 + k * .01; s += L(X(v), 80, X(v), 80 + (k % 10 === 0 ? 14 : k % 5 === 0 ? 9 : 5), k % 10 ? 'thin' : ''); if (k % 10 === 0) s += T(X(v), 110, LP.N(v, 2) + ' cm', 'sm'); }
  s += T(X(4.3), 28, '4,25 cm bis 4,35 cm', 'sm c-blue') + T(200, 136, 'abgelesen: 4,3 cm → wahrer Wert zwischen 4,25 cm und 4,35 cm', 'sm');
  return fig(400, 146, 'Messwert als Näherungswert', 'Ein auf Millimeter gerundeter Messwert ist ein Näherungswert. 4,3 cm bedeutet: Die wahre Länge liegt irgendwo im blauen Bereich zwischen 4,25 cm und 4,35 cm.', s);
};
const termbaum = () => {
  const n = { r: [170, 30, '−'], m: [110, 82, '·'], f: [230, 82, '5'], a: [60, 134, '3'], p: [160, 134, '+'], x: [125, 184, 'x'], z: [195, 184, '2'] };
  let s = [['r', 'm'], ['r', 'f'], ['m', 'a'], ['m', 'p'], ['p', 'x'], ['p', 'z']].map(([a, b]) => L(n[a][0], n[a][1], n[b][0], n[b][1])).join('');
  for (const k in n) { const [x, y, t] = n[k]; s += C(x, y, 16, k === 'r' ? 'f-n' : 'f-bg') + T(x, y + 5, t); }
  s += T(194, 26, 'zuletzt gerechnet', 'sm c-red', 'start') + T(270, 122, '3 · (x + 2) − 5', '', 'start') + T(270, 142, 'ist eine Differenz', 'sm', 'start');
  return fig(410, 204, 'Termbaum', 'Der Termbaum zeigt die Reihenfolge: Erst x + 2, dann mal 3, zuletzt minus 5. Die zuletzt ausgeführte Rechnung (oben) gibt dem Term seinen Namen.', s);
};
const flaechenmodell = () => {
  let s = R(20, 30, 110, 70, 'f-s') + R(130, 30, 70, 70, 'f-n') + T(12, 70, 'a', '', 'end') + T(75, 22, 'b') + T(165, 22, 'c') + T(75, 70, 'a · b', 'sm') + T(165, 70, 'a · c', 'sm') + T(110, 126, 'a · (b + c) = a · b + a · c', 'sm');
  s += R(250, 30, 100, 60, 'f-s') + R(350, 30, 60, 60, 'f-n') + R(250, 90, 100, 40, 'f-earth') + R(350, 90, 60, 40, 'f-sun') + T(300, 22, 'c') + T(380, 22, 'd') + T(242, 64, 'a', '', 'end') + T(242, 114, 'b', '', 'end');
  s += T(300, 64, 'ac', 'sm') + T(380, 64, 'ad', 'sm') + T(300, 114, 'bc', 'sm') + T(380, 114, 'bd', 'sm') + T(330, 150, '(a + b)(c + d) = ac + ad + bc + bd', 'sm');
  return fig(430, 158, 'Flächenmodell zum Ausmultiplizieren', 'Ausmultiplizieren als Fläche: Das große Rechteck ist so groß wie die Teilrechtecke zusammen. Bei Summe mal Summe entstehen vier Teilrechtecke – jedes Glied mal jedes Glied.', s);
};
const binomQuadrat = () => {
  const a = 110, b = 50, x = 40, y = 20;
  let s = R(x, y, a, a, 'f-s') + R(x + a, y, b, a, 'f-tint') + R(x, y + a, a, b, 'f-tint') + R(x + a, y + a, b, b, 'f-n');
  s += T(x + a / 2, y + a / 2 + 5, 'a²') + T(x + a + b / 2, y + a / 2 + 5, 'ab', 'sm') + T(x + a / 2, y + a + b / 2 + 5, 'ab', 'sm') + T(x + a + b / 2, y + a + b / 2 + 5, 'b²', 'sm');
  s += T(x + a / 2, y - 6, 'a', 'sm') + T(x + a + b / 2, y - 6, 'b', 'sm') + T(x - 8, y + a / 2, 'a', 'sm', 'end') + T(x - 8, y + a + b / 2, 'b', 'sm', 'end');
  s += T(230, 80, '(a + b)² =', '', 'start') + T(230, 104, 'a² + 2ab + b²', 'c-red', 'start') + T(230, 128, 'zwei Rechtecke ab!', 'sm', 'start');
  return fig(380, 190, 'Erste binomische Formel als Fläche', 'Ein Quadrat mit der Seite a + b besteht aus a², b² und zwei Rechtecken a · b. Darum ist (a + b)² nicht a² + b², sondern a² + 2ab + b².', s);
};
const geradeUngerade = () => {
  let s = '';
  for (let i = 0; i < 5; i++) s += C(30 + i * 18, 34, 6, 'f-s') + C(30 + i * 18, 54, 6, 'f-s');
  for (let i = 0; i < 5; i++) s += C(200 + i * 18, 34, 6, 'f-s') + C(200 + i * 18, 54, 6, 'f-s');
  s += C(290, 34, 6, 'f-n');
  s += T(66, 86, 'gerade: 2 · n', 'sm') + T(66, 102, '(zwei gleiche Reihen)', 'sm') + T(245, 86, 'ungerade: 2 · n + 1', 'sm') + T(245, 102, '(einer bleibt übrig)', 'sm');
  return fig(340, 112, 'Gerade und ungerade Zahlen als Punktmuster', 'Eine gerade Zahl lässt sich in zwei gleich lange Reihen legen: 2n. Bei einer ungeraden bleibt ein Punkt übrig: 2n + 1. So kann man mit Variablen Aussagen für alle Zahlen beweisen.', s);
};
const ungleichungZG = () => {
  let [s1, X] = axis(30, 380, 46, -4, 6); let [s2] = axis(30, 380, 120, -4, 6);
  let s = s1 + s2 + G('c-red', L(30, 46, X(3), 46, 'thick'), C(X(3), 46, 5.5, 'f-bg')) + T(30, 26, 'x < 3: 3 gehört nicht dazu (leerer Kreis)', 'sm c-red', 'start');
  s += G('c-blue', L(X(-1), 120, 388, 120, 'thick'), C(X(-1), 120, 5.5, 'f-ink nos')) + T(30, 100, 'x ≥ −1: −1 gehört dazu (voller Punkt)', 'sm c-blue', 'start');
  return fig(410, 152, 'Lösungsmengen von Ungleichungen', 'Die Lösungsmenge einer Ungleichung ist in ℚ ein ganzer Bereich auf der Zahlengeraden. Ein leerer Kreis bedeutet: Die Randzahl gehört nicht dazu.', s);
};
const prozentstreifen = () => {
  let s = R(30, 32, 90, 30, 'f-s') + R(30, 32, 360, 30);
  for (let i = 0; i <= 4; i++) s += L(30 + i * 90, 28, 30 + i * 90, 66, 'thin') + T(30 + i * 90, 22, i * 25 + ' %', 'sm') + T(30 + i * 90, 80, i * 20 + ' €', 'sm');
  s += G('c-blue', L(30, 94, 120, 94), L(30, 89, 30, 99), L(120, 89, 120, 99), T(75, 110, 'Prozentwert W = 20 €', 'sm'));
  s += G('c-red', L(30, 124, 390, 124), L(30, 119, 30, 129), L(390, 119, 390, 129), T(210, 140, 'Grundwert G = 80 € (das Ganze, 100 %)', 'sm'));
  s += T(255, 50, 'Prozentsatz p % = 25 %', 'sm');
  return fig(420, 148, 'Prozentstreifen', 'Der Prozentstreifen zeigt alle drei Größen: Das Ganze (Grundwert, 100 %), den Anteil (Prozentwert) und seinen Anteil in Hundertsteln (Prozentsatz). 25 % von 80 € sind 20 €.', s);
};
const vermehrt = () => {
  let s = '';
  [['100 %', 100, 0, ''], ['120 %', 100, 20, '· 1,2'], ['80 %', 80, -20, '· 0,8']].forEach(([t, b, d, f], i) => {
    const y = 16 + i * 42; s += R(20, y, b * 3, 26, 'f-tint') + T(20 + b * 1.5, y + 18, t, 'sm');
    if (d > 0) s += R(20 + b * 3, y, d * 3, 26, 'f-n') + T(20 + b * 3 + d * 1.5, y + 18, '+20 %', 'sm');
    if (d < 0) s += R(20 + b * 3, y, -d * 3, 26, 'dash c-red') + T(20 + b * 3 - d * 1.5, y + 18, '−20 %', 'sm c-red');
    if (f) s += T(392, y + 18, f, 'c-red', 'start');
  });
  return fig(440, 138, 'Vermehrter und verminderter Grundwert', 'Um 20 % erhöhen heißt auf 120 %: mal 1,2. Um 20 % senken heißt auf 80 %: mal 0,8. Mit dem Faktor rechnet man in einem Schritt.', s);
};
const zinseszins = () => {
  let s = A(30, 170, 390, 170, '', 8);
  for (let n = 0; n <= 5; n++) { const v = 1000 * 1.05 ** n, x = 44 + n * 58, hb = 120, hz = (v - 1000) * .12; s += R(x, 170 - hb, 36, hb, 'f-tint') + (hz ? R(x, 170 - hb - hz, 36, hz, 'f-n') : '') + T(x + 18, 170 - hb - hz - 6, v.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+,)/, '.'), 'sm') + T(x + 18, 186, n ? n + '. Jahr' : 'Start', 'sm'); }
  return fig(400, 194, 'Zinseszins', 'Zinseszins: 1000 € bei 5 % Zinsen. Die Zinsen (rot) werden mitverzinst und wachsen jedes Jahr ein wenig mehr: K<sub>n</sub> = K · 1,05<sup>n</sup>.', s);
};
const kreisdiagrammFig = (data, cx = 100, cy = 100, r = 80) => {
  let s = '', a = 90; data.forEach(([n, p, f]) => { s += wedge(cx, cy, r, a - p * 3.6, a, f); const [x, y] = pk(cx, cy, r * .6, a - p * 1.8); s += T(x, y + 5, p + ' %', 'sm'); a -= p * 3.6; });
  return s;
};
const kreisdiagramm = () => {
  const D = [['Bus', 40, 'f-s'], ['Fahrrad', 25, 'f-earth'], ['zu Fuß', 20, 'f-sun'], ['Auto', 15, 'f-n']];
  let s = kreisdiagrammFig(D);
  D.forEach(([n, p, f], i) => { s += R(210, 40 + i * 30, 16, 16, f) + T(234, 53 + i * 30, `${n}: ${p} % ≙ ${LP.N(p * 3.6)}°`, 'sm', 'start'); });
  return fig(400, 200, 'Kreisdiagramm Schulweg', 'Im Kreisdiagramm sind 100 % der volle Kreis (360°). 1 % entspricht 3,6°, also 25 % einem rechten Winkel (90°).', s);
};
const stabil = () => {
  const ox = 50, oy = 170, X = n => ox + n * .8, Y = h => oy - h * 300;
  let s = A(ox, oy, 390, oy, '', 8) + A(ox, oy, ox, 12, '', 8);
  for (let h = .1; h <= .5; h += .1) s += L(ox - 4, Y(h), ox + 4, Y(h), 'thin') + T(ox - 8, Y(h) + 4, LP.N(h, 1), 'sm', 'end');
  for (let n = 100; n <= 400; n += 100) s += L(X(n), oy - 4, X(n), oy + 4, 'thin') + T(X(n), oy + 18, n, 'sm');
  const pts = []; for (let i = 1; i <= 40; i++) { const n = i * 10, h = Math.min(.48, Math.max(0, 1 / 6 + (rnd(i) - .5) * .7 / Math.sqrt(i))); pts.push([X(n), Y(h)]); }
  s += L(ox, Y(1 / 6), 380, Y(1 / 6), 'dash c-red') + T(384, Y(1 / 6) + 4, '1/6', 'sm c-red', 'start') + PL(pts, 'c-blue') + pts.map(p => C(p[0], p[1], 2.5, 'f-ink nos c-blue')).join('');
  s += T(390, oy - 8, 'Anzahl Würfe', 'sm', 'end') + T(ox + 6, 22, 'relative Häufigkeit der 6', 'sm', 'start');
  return fig(420, 196, 'Stabilisierung der relativen Häufigkeit', 'Würfelt man oft, pendelt sich die relative Häufigkeit einer 6 immer näher bei 1/6 ≈ 0,17 ein. Bei wenigen Würfen schwankt sie stark.', s);
};
const gluecksradFig = (cols, cx = 100, cy = 104, r = 80) => {
  const n = cols.length, w = 360 / n; let s = '';
  cols.forEach((c, i) => { s += wedge(cx, cy, r, 90 - (i + 1) * w, 90 - i * w, c); });
  return s + C(cx, cy, 4, 'f-ink nos') + PG([[cx, cy - r + 10], [cx - 9, cy - r - 12], [cx + 9, cy - r - 12]], 'f-ink');
};
const gluecksrad = () => {
  let s = gluecksradFig(['f-n', 'f-s', 'f-bg', 'f-n', 'f-s', 'f-bg', 'f-n', 'f-bg']);
  s += T(200, 70, 'rot: 3 von 8 Feldern', 'sm', 'start') + T(200, 92, 'P(rot) = 3/8 = 37,5 %', 'c-red', 'start') + T(200, 124, 'nicht rot: 5/8', 'sm', 'start') + T(200, 142, '(Gegenereignis)', 'sm', 'start');
  return fig(380, 196, 'Glücksrad', 'Bei gleich großen Feldern ist jedes Feld gleich wahrscheinlich (Laplace-Versuch): P = günstige Felder : alle Felder.', s);
};
const wuerfeltabelle = () => {
  let s = R(20, 20, 26, 26, 'f-tint') + T(33, 38, '+', 'sm');
  for (let i = 1; i <= 6; i++) s += R(20 + i * 26, 20, 26, 26, 'f-tint') + T(33 + i * 26, 38, i, 'sm') + R(20, 20 + i * 26, 26, 26, 'f-tint') + T(33, 38 + i * 26, i, 'sm');
  for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) s += R(20 + b * 26, 20 + a * 26, 26, 26, a + b === 7 ? 'f-n' : a + b === 12 ? 'f-s' : '') + T(33 + b * 26, 38 + a * 26, a + b, 'sm');
  s += T(214, 80, 'Augensumme 7:', 'sm', 'start') + T(214, 98, '6 von 36 → 1/6', 'sm c-red', 'start') + T(214, 136, 'Augensumme 12:', 'sm', 'start') + T(214, 154, '1 von 36', 'sm c-blue', 'start');
  return fig(340, 206, 'Augensummen zweier Würfel', 'Zwei Würfel haben 6 · 6 = 36 gleich wahrscheinliche Ergebnisse. Die Augensumme 7 kommt sechsmal vor, die 12 nur einmal.', s);
};
const baum = () => {
  let s = C(30, 100, 5, 'f-ink nos');
  [['K', 50], ['Z', 150]].forEach(([a, y]) => {
    s += L(30, 100, 140, y) + T(85, (100 + y) / 2 + (y < 100 ? -8 : 18), '½', 'sm c-red') + C(152, y, 13, 'f-bg') + T(152, y + 5, a, 'sm');
    [['K', y - 26], ['Z', y + 26]].forEach(([b, yy]) => { s += L(165, y, 260, yy) + T(212, (y + yy) / 2 + (yy < y ? -6 : 16), '½', 'sm c-red') + C(272, yy, 12, 'f-bg') + T(272, yy + 5, b, 'sm') + T(294, yy + 5, `${a}${b}: ½ · ½ = ¼`, 'sm', 'start'); });
  });
  return fig(420, 196, 'Baumdiagramm zweimaliger Münzwurf', 'Baumdiagramm für zwei Münzwürfe (K = Kopf, Z = Zahl). 1. Pfadregel: entlang eines Pfades multiplizieren. 2. Pfadregel: Pfade, die zum Ereignis gehören, addieren – „einmal Kopf“ = KZ + ZK = ¼ + ¼ = ½.', s);
};
const kreisbegriffe = () => {
  const M = [150, 110], r = 80, p = a => pk(M[0], M[1], r, a);
  let s = C(...M, r, 'f-tint');
  const [d1, d2] = [p(210), p(30)]; s += G('c-red', L(...d1, ...d2, 'thick'), T(d2[0] - 26, d2[1] + 2, 'd', '')) ;
  const rr = p(75); s += G('c-blue', L(...M, ...rr, 'thick'), T((M[0] + rr[0]) / 2 - 10, (M[1] + rr[1]) / 2, 'r', ''));
  const s1 = p(250), s2 = p(320); s += L(...s1, ...s2, 'thick') + T((s1[0] + s2[0]) / 2 - 4, (s1[1] + s2[1]) / 2 - 8, 'Sehne', 'sm');
  const k1 = p(115), k2 = p(165), dx = k2[0] - k1[0], dy = k2[1] - k1[1]; s += L(k1[0] - dx * .5, k1[1] - dy * .5, k2[0] + dx * .6, k2[1] + dy * .6) + T(k2[0] + dx * .6 + 6, k2[1] + dy * .6 + 12, 'Sekante', 'sm', 'start');
  const t = p(0); s += L(t[0], 20, t[0], 200) + L(...M, ...t, 'dash c-mut') + rightMark(t, [t[0], 20], M, 8) + T(t[0] + 6, 30, 'Tangente', 'sm', 'start');
  s += L(250, 172, 320, 110) + T(324, 106, 'Passante', 'sm', 'start') + C(...M, 3.5, 'f-ink nos') + T(M[0] + 4, M[1] + 18, 'M', 'sm');
  return fig(390, 212, 'Begriffe am Kreis', 'Radius r (blau) und Durchmesser d = 2r (rot). Eine Sehne verbindet zwei Kreispunkte. Eine Sekante schneidet den Kreis, eine Tangente berührt ihn und steht senkrecht auf dem Berührungsradius, eine Passante verfehlt ihn.', s);
};
const kreisKreis = () => {
  let s = '';
  [['getrennt', 52, '0'], ['berühren außen', 42, '1'], ['schneiden', 30, '2'], ['berühren innen', 10, '1'], ['ineinander', 4, '0']].forEach(([n, d, k], i) => {
    const x0 = 10 + i * 112, c1 = x0 + 34; s += C(c1, 56, 26, 'f-tint') + C(c1 + d, 56, 16, 'f-s') + C(c1, 56, 2, 'f-ink nos') + C(c1 + d, 56, 2, 'f-ink nos');
    s += T(x0 + 50, 106, n, 'sm') + T(x0 + 50, 122, k + (k === '1' ? ' Punkt' : ' Punkte'), 'sm c-mut');
  });
  return fig(570, 132, 'Lagebeziehungen zweier Kreise', 'Zwei Kreise mit den Radien r₁ > r₂ und dem Mittelpunktsabstand d: getrennt (d > r₁ + r₂), berühren sich außen (d = r₁ + r₂), schneiden sich (r₁ − r₂ < d < r₁ + r₂), berühren sich innen (d = r₁ − r₂), liegen ineinander (d < r₁ − r₂).', s);
};
const ausschnittRing = () => {
  let s = wedge(90, 110, 70, 0, 110, 'f-tint') + C(90, 110, 70, 'dash c-mut') + angAt([90, 110], pk(90, 110, 70, 0), pk(90, 110, 70, 110), 20, 'f-n thin', 'α', 32, 'c-red') + G('c-red', arc(90, 110, 70, 0, 110, 'thick'));
  const bm = pk(90, 110, 84, 55); s += T(bm[0], bm[1] + 4, 'b', 'c-red') + T(150, 128, 'r', 'sm');
  s += P('M330,110 m-70,0 a70,70 0 1,0 140,0 a70,70 0 1,0 -140,0 M330,110 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0', 'f-tint') + C(330, 110, 2.5, 'f-ink nos');
  s += G('c-blue', L(330, 110, ...pk(330, 110, 70, 30)), T(...pk(330, 110, 64, 42), 'r<tspan font-size="70%" dy="3">a</tspan>', 'sm')) + G('c-red', L(330, 110, ...pk(330, 110, 40, 200)), T(...pk(330, 110, 22, 160), 'r<tspan font-size="70%" dy="3">i</tspan>', 'sm'));
  s += T(90, 202, 'Kreisausschnitt', 'sm') + T(330, 202, 'Kreisring', 'sm');
  return fig(420, 210, 'Kreisausschnitt und Kreisring', 'Kreisausschnitt: Er ist der Anteil α/360° des ganzen Kreises – bei Fläche und Bogen. Kreisring: großer Kreis minus kleiner Kreis, A = π · (r<sub>a</sub>² − r<sub>i</sub>²).', s);
};
const stadion = () => {
  let s = P('M100,40 h160 a50,50 0 0,1 0,100 h-160 a50,50 0 0,1 0,-100 Z', 'f-tint') + L(100, 40, 100, 140, 'dash c-mut') + L(260, 40, 260, 140, 'dash c-mut');
  s += G('c-red', L(100, 32, 260, 32), L(100, 27, 100, 37), L(260, 27, 260, 37), T(180, 24, 'l', '')) + G('c-blue', L(100, 90, 50, 90), T(75, 84, 'r', ''));
  s += T(180, 168, 'A = l · 2r + π · r²', 'sm') + T(180, 186, 'u = 2 · l + 2 · π · r', 'sm');
  return fig(360, 194, 'Zusammengesetzte Figur', 'Zusammengesetzte Figur zerlegen: ein Rechteck und zwei Halbkreise, die zusammen einen ganzen Kreis ergeben. Zum Umfang gehören nur die Außenlinien – die gestrichelten Linien nicht.', s);
};
const thales = () => {
  const Ap = [40, 170], B = [280, 170], M = [160, 170], Cp = pk(160, 170, 120, 62);
  let s = P(arcP(160, 170, 120, 0, 180), 'c-mut') + L(20, 170, 300, 170, 'thin c-mut') + PG([Ap, B, Cp], 'f-tint') + L(...M, ...Cp, 'dash');
  s += angAt(Ap, B, Cp, 26, 'f-s', 'α', 40) + angAt(B, Ap, Cp, 24, 'f-n', 'β', 38) + angAt(Cp, Ap, M, 24, 'f-s', '') + angAt(Cp, M, B, 24, 'f-n', '') + rightMark(Cp, Ap, B, 11);
  s += T(Cp[0] - 30, Cp[1] + 34, 'α', 'sm') + T(Cp[0] + 18, Cp[1] + 36, 'β', 'sm');
  s += T(Ap[0] - 8, Ap[1] + 18, 'A') + T(B[0] + 8, B[1] + 18, 'B') + T(M[0], M[1] + 18, 'M') + T(Cp[0] + 6, Cp[1] - 8, 'C', '', 'start');
  return fig(320, 196, 'Satz des Thales', 'Beweis: MA, MB und MC sind Radien, also sind die Dreiecke AMC und MBC gleichschenklig – ihre Basiswinkel sind gleich (α und β). Innenwinkelsumme: α + β + (α + β) = 180°, also α + β = 90°.', s);
};
const zentri = () => {
  const M = [150, 105], r = 80, Ap = pk(...M, r, 215), B = pk(...M, r, 325), C1 = pk(...M, r, 90), C2 = pk(...M, r, 145);
  let s = C(...M, r, 'f-bg') + L(...Ap, ...B, 'thin c-mut');
  s += angAt(M, Ap, B, 22, 'f-n', '', 0) + L(...M, ...Ap, 'c-red') + L(...M, ...B, 'c-red') + T(M[0], M[1] + 36, '2γ', 'sm c-red');
  s += angAt(C1, Ap, B, 22, 'f-s', '', 0) + L(...C1, ...Ap, 'c-blue') + L(...C1, ...B, 'c-blue') + T(C1[0], C1[1] + 38, 'γ', 'sm c-blue');
  s += angAt(C2, Ap, B, 20, 'f-s', '', 0) + L(...C2, ...Ap, 'c-blue thin') + L(...C2, ...B, 'c-blue thin') + T(C2[0] + 14, C2[1] + 32, 'γ', 'sm c-blue');
  s += C(...M, 3, 'f-ink nos') + T(M[0] + 12, M[1] - 2, 'M', 'sm', 'start') + T(Ap[0] - 10, Ap[1] + 14, 'A', 'sm') + T(B[0] + 10, B[1] + 14, 'B', 'sm') + T(C1[0], C1[1] - 8, 'C', 'sm') + T(C2[0] - 10, C2[1] - 6, 'D', 'sm');
  return fig(300, 200, 'Zentriwinkel und Peripheriewinkel', 'Alle Peripheriewinkel (blau) über derselben Sehne AB sind gleich groß (γ). Der Zentriwinkel (rot) am Mittelpunkt ist doppelt so groß: 2γ.', s);
};

/* ===================== Skizzen für Aufgaben ===================== */
LP.MB = {
  koord: (x, y, nm = 'P') => { const [s, W] = koordSys([[x, y, nm]], 5, 22, false); return sk(W, W, s); },
  gluecksrad: cols => sk(200, 196, gluecksradFig(cols.map(c => ({ rot: 'f-n', blau: 'f-s', gelb: 'f-sun', weiß: 'f-bg', grün: 'f-earth' }[c])))),
  kreisdiagramm: data => sk(200, 200, kreisdiagrammFig(data.map(([n, p], i) => [n, p, ['f-s', 'f-earth', 'f-sun', 'f-n', 'f-tint'][i]]))),
  waage: (a, b, c) => { let s = PG([[200, 74], [184, 168], [216, 168]], 'f-metal') + L(40, 70, 360, 70, 'thick') + G('thin', L(110, 70, 42, 130), L(110, 70, 178, 130), L(290, 70, 222, 130), L(290, 70, 358, 130)) + P('M36,130 L184,130 L170,142 L50,142 Z', 'f-metal') + P('M216,130 L364,130 L350,142 L230,142 Z', 'f-metal');
    for (let i = 0; i < a; i++) s += R(42 + i * 23, 108, 20, 20, 'f-s', 3) + T(52 + i * 23, 122, 'x', 'sm');
    { const sx = 44 + a * 23, per = Math.max(1, Math.floor((178 - sx) / 14)); for (let i = 0; i < b; i++) s += R(sx + (i % per) * 14, 116 - Math.floor(i / per) * 14, 12, 12, 'f-wood', 2); }
    for (let i = 0; i < c; i++) s += R(224 + (i % 9) * 15, 116 - Math.floor(i / 9) * 14, 12, 12, 'f-wood', 2);
    return sk(400, 176, s); },
  kreisLage: (r1, r2, d) => { const k = 70 / (r1 + r2 + d > 0 ? Math.max(r1 + d + r2, 2 * r1) : 1) * 1.6, c1 = 30 + r1 * k; return sk(320, 170, C(c1, 85, r1 * k, 'f-tint') + C(c1 + d * k, 85, r2 * k, 'f-s') + C(c1, 85, 2.5, 'f-ink nos') + C(c1 + d * k, 85, 2.5, 'f-ink nos')); },
  stadion: (l, r) => sk(360, 160, P('M100,30 h160 a50,50 0 0,1 0,100 h-160 a50,50 0 0,1 0,-100 Z', 'f-tint') + L(100, 30, 100, 130, 'dash c-mut') + L(260, 30, 260, 130, 'dash c-mut') + T(180, 22, LP.N(l) + ' m', 'sm') + G('c-blue', L(100, 80, 50, 80), T(75, 98, 'r = ' + LP.N(r) + ' m', 'sm'))),
  thales: a => { const Cp = pk(160, 150, 110, 180 - 2 * a); return sk(320, 176, P(arcP(160, 150, 110, 0, 180), 'c-mut') + PG([[50, 150], [270, 150], Cp], 'f-tint') + angAt([50, 150], [270, 150], Cp, 28, 'f-s', a + '°', 46) + T(42, 168, 'A', 'sm') + T(278, 168, 'B', 'sm') + T(Cp[0], Cp[1] - 8, 'C', 'sm') + C(160, 150, 2.5, 'f-ink nos')); },
};

/* ===================== Einfügen ===================== */
const ADD = {
  einmaleins: [['Einmaleins mit Kernaufgaben', punktfeld]],
  zahlenraum: [['Die Stellenwerttafel', stellenwerttafel], ['Vergleichen, ordnen, Zahlenstrahl', zahlenstrahl]],
  'groessen-gs': [['Drei Schreibweisen', uhr]],
  formen: [['Ebene Figuren', figuren], ['Körper', koerper], ['Symmetrie', symmetrie]],
  'muster-daten': [['Kombinieren', kombibaum]],
  teilbarkeit: [['Primzahlen, ggT und kgV', faktorbaum]],
  brueche: [['Grundbegriffe', bruchbilder], ['Grundbegriffe', erweitern], ['Brüche vergleichen und ordnen', bruchZahlenstrahl], ['Dezimalbrüche', stellenwertDezimal], ['Bequeme Prozentsätze', hunderterfeld]],
  groessen: [['Einheiten und Umrechnungszahlen', einheitenFlaeche], ['Maßstab', massstab]],
  'gleichungen-56': [['Lösen mit Umkehroperationen', rechenkette]],
  winkel: [['Grundbegriffe', grundbegriffe], ['Grundbegriffe', winkelBezeichnung], ['Winkelarten', winkelarten], ['Winkel an Geradenkreuzungen', stufenWechsel], ['Abbildungen', abbildungen]],
  dreiecke: [['Winkelsummen', innenwinkel], ['Dreiecksarten', dreiecksarten], ['Kongruenzsätze', umkreisInkreis], ['Flächeninhalte', parallelogramm], ['Vierecke', hausVierecke]],
  flaechen: [['Rechteck und Quadrat', umfangFlaeche], ['Quader und Würfel', quaderSchraeg], ['Quader und Würfel', wuerfelNetz]],
  zuordnungen: [['Darstellungsformen', pfeildarstellung], ['Proportional und antiproportional', graphen]],
  daten: [['Darstellen', strichSaeule], ['Kenngrößen', mittelMedian]],
  'rationale-zahlen': [['Zahlengerade, Betrag, Gegenzahl', zahlengerade], ['Addieren und Subtrahieren', bewegung], ['Koordinatensystem mit vier Quadranten', koordinaten], ['Wurzeln', wurzelQuadrat], ['Näherungswerte und Genauigkeit', messintervall], ['Zahlenbereiche', mengen]],
  terme: [['Termwert und Termstruktur', termbaum], ['Klammern auflösen', flaechenmodell], ['Binomische Formeln', binomQuadrat], ['Mit Variablen beschreiben und beweisen', geradeUngerade]],
  gleichungen: [['Äquivalenzumformungen', waage], ['Ungleichungen', ungleichungZG]],
  prozente: [['Grundbegriffe', prozentstreifen], ['Vermehrter und verminderter Grundwert', vermehrt], ['Zinsen', zinseszins], ['Promille und Kreisdiagramme', kreisdiagramm]],
  zufall: [['Häufigkeiten', stabil], ['Laplace-Versuche', gluecksrad], ['Laplace-Versuche', wuerfeltabelle], ['Ausblick: mehrstufige Versuche', baum]],
  kreise: [['Begriffe', kreisbegriffe], ['Lagebeziehungen', kreisKreis], ['Umfang und Flächeninhalt', ausschnittRing], ['Zusammengesetzte Figuren', stadion], ['Winkel am Kreis', thales], ['Winkel am Kreis', zentri]],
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
