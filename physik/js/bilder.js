// Anschauliche Skizzen für das Merkwissen im Fach Physik – selbst gezeichnet (SVG), funktionieren offline und im Druck.
// Jedes Bild wird am Ende des passenden Abschnitts (<h3>…</h3>) im Merkwissen eingefügt.
{
const r1 = n => Math.round(n * 10) / 10;
const cl = c => c ? ` class="${c}"` : '';
const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${cl(c)}/>`;
const P = (d, c) => `<path d="${d}"${cl(c)}/>`;
const R = (x, y, w, h, c, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ''}${cl(c)}/>`;
const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)}/>`;
const PG = (pts, c) => `<polygon points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const T = (x, y, s, c, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${cl(c)}>${s}</text>`;
const G = (c, ...inner) => `<g class="${c}">${inner.join('')}</g>`;
const head = (x1, y1, x2, y2, s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), p = b => [x2 - s * Math.cos(a - b), y2 - s * Math.sin(a - b)]; return PG([[x2, y2], p(.42), p(-.42)], 'ah'); };
// Pfeil; c = Farb- und Strichklassen
const A = (x1, y1, x2, y2, c = '', s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1); return G(c, L(x1, y1, x2 - s * .6 * Math.cos(a), y2 - s * .6 * Math.sin(a)), head(x1, y1, x2, y2, s)); };
// Pfeilspitze mitten auf einer Strecke (für Lichtstrahlen)
const midHead = (x1, y1, x2, y2, k = .55, s = 10) => head(x1, y1, x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, s);
const ray = (x1, y1, x2, y2, c = 'c-ray thick', k = .55) => G(c, L(x1, y1, x2, y2), midHead(x1, y1, x2, y2, k));
// Wellenlinie mit Pfeil (Wärmestrahlung)
const wave = (x1, y1, x2, y2, c = 'c-heat', amp = 4, n = 3) => {
  const dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, pts = [];
  for (let i = 0; i <= 40; i++) { const t = i / 40, o = Math.sin(t * n * 2 * Math.PI) * amp * (t < .85 ? 1 : (1 - t) / .15); pts.push([x1 + dx * t * .92 - uy * o, y1 + dy * t * .92 + ux * o]); }
  return G(c, `<polyline points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"/>`, head(x1 + dx * .85, y1 + dy * .85, x2, y2, 9));
};
const rnd = i => { const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return s - Math.floor(s); };
const hatch = (x1, x2, y, up = true) => { let s = ''; for (let x = x1 + 6; x <= x2; x += 12) s += L(x, y, x - 8, up ? y - 8 : y + 8, 'thin c-mut'); return s; };
const eye = (x, y, left = true) => P(`M${x - 14},${y} Q${x},${y - 11} ${x + 14},${y} Q${x},${y + 11} ${x - 14},${y} Z`, 'f-bg') + C(x + (left ? -4 : 4), y, 4, 'f-ink nos');
const lamp = (x, y, r = 12) => C(x, y, r, 'f-bg') + L(x - r * .7, y - r * .7, x + r * .7, y + r * .7) + L(x - r * .7, y + r * .7, x + r * .7, y - r * .7);
const meter = (x, y, s) => C(x, y, 14, 'f-bg') + T(x, y + 5, s);
// Batterie: senkrecht (Plus oben) oder waagerecht (Plus links)
const batV = (x, y) => L(x - 14, y - 5, x + 14, y - 5) + L(x - 7, y + 5, x + 7, y + 5, 'thick');
const batH = (x, y) => L(x - 5, y - 14, x - 5, y + 14) + L(x + 5, y - 7, x + 5, y + 7, 'thick');
const sun = (x, y, r) => { let s = ''; for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; s += L(x + (r + 4) * Math.cos(a), y + (r + 4) * Math.sin(a), x + (r + 10) * Math.cos(a), y + (r + 10) * Math.sin(a), 'c-ray'); } return s + C(x, y, r, 'f-sun'); };
const fig = (w, h, alt, cap, inner) => `<figure class="ill" style="max-width:${Math.round(w * 1.3)}px"><svg class="il" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;

/* ===================== Klasse 6 ===================== */
const messgeraete = () => {
  let s = '';
  [['Länge l', 'Meter (m)'], ['Zeit t', 'Sekunde (s)'], ['Masse m', 'Kilogramm (kg)'], ['Volumen V', 'Liter (l), m³'], ['Temperatur ϑ', 'Grad Celsius (°C)']]
    .forEach(([a, b], i) => { s += T(52 + i * 100, 124, a) + T(52 + i * 100, 142, b, 'sm'); });
  let x = 52; s += R(x - 38, 46, 76, 22, 'f-wood', 2); for (let i = 0; i <= 10; i++) s += L(x - 34 + i * 6.8, 46, x - 34 + i * 6.8, 46 + (i % 5 ? 7 : 12), 'thin');
  x = 152; s += R(x - 5, 22, 10, 8, 'f-ink nos', 2) + C(x, 60, 28, 'f-bg'); for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; s += L(x + 21 * Math.sin(a), 60 - 21 * Math.cos(a), x + 26 * Math.sin(a), 60 - 26 * Math.cos(a), 'thin'); } s += L(x, 60, x + 13, 45, 'c-red thick') + C(x, 60, 3, 'f-ink nos');
  x = 252; s += R(x - 36, 74, 72, 22, 'f-metal', 4) + R(x - 14, 80, 28, 10, 'f-bg', 2) + L(x - 30, 66, x + 30, 66, 'thick') + L(x, 66, x, 74) + R(x - 15, 38, 30, 28, 'f-iron', 3) + T(x, 57, '1 kg', 'sm');
  x = 352; s += P(`M${x - 15},52 h30 v42 h-30 z`, 'f-water nos') + R(x - 15, 16, 30, 78, '', 3) + R(x - 24, 92, 48, 7, 'f-metal', 2); for (let y = 28; y <= 84; y += 8) s += L(x + 15, y, x + 7, y, 'thin');
  x = 452; s += R(x - 7, 14, 14, 70, 'f-bg', 7) + R(x - 2.5, 44, 5, 40, 'f-red nos') + C(x, 90, 11, 'f-red'); for (let y = 22; y <= 78; y += 8) s += L(x + 7, y, x + 12, y, 'thin');
  return fig(504, 150, 'Messgeräte', 'Jede Größe hat ein Formelzeichen, eine Einheit und ein Messgerät: Lineal, Stoppuhr, Waage, Messzylinder, Thermometer.', s);
};
const ablesen = () => {
  let s = P('M150,90 Q180,110 210,90 L210,180 L150,180 Z', 'f-water nos') + R(150, 20, 60, 160, '', 3) + R(132, 180, 96, 8, 'f-metal', 2);
  for (let y = 40; y <= 160; y += 20) s += L(210, y, 200, y, 'thin') + T(216, y + 4, 60 + (100 - y) / 2, 'sm', 'start');
  s += eye(305, 100) + G('c-blue', L(291, 100, 182, 100, 'dash'), T(305, 126, 'richtig'), T(305, 142, 'auf Augenhöhe', 'sm'));
  s += eye(305, 42) + G('c-red', L(291, 45, 182, 99, 'dash'), T(305, 20, 'falsch: von oben', 'sm'));
  s += T(80, 92, 'Hier ablesen:', 'sm') + T(80, 112, '60 ml') + A(112, 104, 172, 100, 'c-mut', 8);
  return fig(360, 196, 'Messzylinder richtig ablesen', 'Am Messzylinder liest man am tiefsten Punkt der Wasseroberfläche ab – mit den Augen genau auf dieser Höhe. Hier: 60 ml.', s);
};
const lichtquelle = () => {
  let s = sun(60, 70, 16);
  s += ray(76, 82, 205, 148) + G('c-ray', L(215, 148, 180, 112, 'thin'), head(215, 148, 186, 118, 8), L(215, 148, 255, 114, 'thin'), head(215, 148, 249, 119, 8)) + ray(222, 148, 312, 86);
  s += R(175, 148, 80, 16, 'f-wood', 2) + eye(328, 80);
  s += T(60, 30 - 4, 'Lichtquelle') + T(60, 112, 'leuchtet selbst', 'sm') + T(215, 184, 'beleuchteter Körper') + T(215, 200, 'wirft Licht zurück', 'sm') + T(328, 106, 'Auge', 'sm');
  return fig(360, 208, 'Lichtquelle, beleuchteter Körper und Auge', 'Wir sehen ein Buch nur, weil es Licht der Lampe zurückwirft, das in unser Auge fällt. Licht breitet sich geradlinig aus.', s);
};
const kernschatten = () => {
  let s = PG([[180, 65], [330, 70], [330, 195], [180, 125]], 'f-shade') + PG([[180, 65], [330, -5], [330, 120], [180, 125]], 'f-shade');
  s += sun(40, 60, 13) + sun(40, 130, 13) + C(180, 95, 30, 'f-metal');
  s += R(330, 0, 8, 70, 'f-half nos') + R(330, 120, 8, 80, 'f-half nos') + R(330, 70, 8, 50, 'f-shadow nos') + L(330, 0, 330, 200, 'thick');
  s += T(322, 34, 'Halbschatten', 'sm', 'end') + T(322, 100, 'Kernschatten', '', 'end') + T(322, 172, 'Halbschatten', 'sm', 'end') + T(40, 98, '2 Lampen', 'sm');
  return fig(360, 200, 'Kernschatten und Halbschatten', 'Zwei Lampen: Wo keine Lampe hinleuchtet, ist Kernschatten. Wo nur eine Lampe hinleuchtet, ist Halbschatten.', s);
};
const finsternis = () => {
  let s = T(8, 16, 'Sonnenfinsternis', '', 'start') + sun(44, 56, 24) + G('c-ray', L(44, 30, 210, 48, 'thin'), L(44, 82, 210, 64, 'thin')) + PG([[210, 49], [305, 56], [210, 63]], 'f-shade') + C(210, 56, 8, 'f-metal') + C(328, 56, 22, 'f-earth');
  s += T(44, 102, 'Sonne', 'sm') + T(210, 84, 'Mond', 'sm') + T(328, 96, 'Erde', 'sm');
  s += T(8, 128, 'Mondfinsternis', '', 'start') + sun(44, 168, 24) + PG([[220, 146], [390, 162], [390, 174], [220, 190]], 'f-shade') + C(220, 168, 22, 'f-earth') + C(352, 168, 8, 'f-metal');
  s += T(44, 214, 'Sonne', 'sm') + T(220, 210, 'Erde', 'sm') + T(352, 196, 'Mond', 'sm');
  return fig(400, 220, 'Sonnen- und Mondfinsternis', 'Sonnenfinsternis: Der Mond steht zwischen Sonne und Erde, sein Schatten fällt auf die Erde. Mondfinsternis: Der Mond wandert in den Schatten der Erde. (nicht maßstabsgetreu)', s);
};
const reflexion = () => {
  const a = 40 * Math.PI / 180, x = 180, y = 170, l = 130, sx = x - l * Math.sin(a), sy = y - l * Math.cos(a), ex = x + l * Math.sin(a);
  let s = L(30, y, 330, y, 'thick') + hatch(30, 330, y, false) + L(x, 28, x, y, 'dash c-mut') + T(x + 6, 36, 'Lot', 'sm', 'start');
  s += ray(sx, sy, x, y) + ray(x, y, ex, sy, 'c-ray thick', .5);
  s += P(`M${x},${y - 45} A45,45 0 0 0 ${r1(x - 45 * Math.sin(a))},${r1(y - 45 * Math.cos(a))}`, 'thin') + P(`M${x},${y - 45} A45,45 0 0 1 ${r1(x + 45 * Math.sin(a))},${r1(y - 45 * Math.cos(a))}`, 'thin');
  s += T(x - 22, y - 60, 'α') + T(x + 22, y - 60, 'α′') + T(sx, sy - 12, 'einfallender Strahl', 'sm') + T(ex, sy - 12, 'reflektierter Strahl', 'sm') + T(330, y + 26, 'Spiegel', 'sm', 'end');
  return fig(360, 200, 'Reflexionsgesetz', 'Reflexionsgesetz: α = α′. Beide Winkel werden zum Lot gemessen, nicht zum Spiegel.', s);
};
const brechung = () => {
  const a = 50 * Math.PI / 180, b = 35.2 * Math.PI / 180, x = 180, y = 110;
  let s = R(20, y, 320, 100, 'f-water nos') + L(20, y, 340, y) + L(x, 20, x, 205, 'dash c-mut');
  s += ray(x - 100 * Math.sin(a), y - 100 * Math.cos(a), x, y) + ray(x, y, x + 100 * Math.sin(b), y + 100 * Math.cos(b), 'c-ray thick', .5);
  s += P(`M${x},${y - 40} A40,40 0 0 0 ${r1(x - 40 * Math.sin(a))},${r1(y - 40 * Math.cos(a))}`, 'thin') + P(`M${x},${y + 40} A40,40 0 0 0 ${r1(x + 40 * Math.sin(b))},${r1(y + 40 * Math.cos(b))}`, 'thin');
  s += T(x - 22, y - 48, 'α') + T(x + 14, y + 62, 'β') + T(30, 40, 'Luft', '', 'start') + T(30, 198, 'Wasser', '', 'start') + T(278, 168, 'zum Lot hin', 'sm') + T(278, 184, 'gebrochen', 'sm') + T(x + 6, 30, 'Lot', 'sm', 'start');
  return fig(360, 215, 'Brechung von Luft in Wasser', 'Von Luft in Wasser wird der Lichtstrahl zum Lot hin gebrochen: β ist kleiner als α. In umgekehrter Richtung wird er vom Lot weg gebrochen.', s);
};
const linse = () => {
  const y = 110;
  let s = L(10, y, 430, y, 'thin') + G('c-blue', `<ellipse cx="220" cy="${y}" rx="8" ry="82" class="f-glass"/>`);
  for (const [px, l] of [[100, '2F'], [160, 'F'], [280, 'F'], [340, '2F']]) s += L(px, y - 5, px, y + 5, 'thick') + T(px, y + 22, l, 'sm');
  s += G('c-ray', L(70, 60, 220, 60), L(220, 60, 350, 168.3), midHead(220, 60, 350, 168.3, .4, 9), L(70, 60, 350, 153.3), midHead(70, 60, 350, 153.3, .3, 9), L(70, 60, 220, 143.3), L(220, 143.3, 350, 143.3), midHead(70, 60, 220, 143.3, .4, 9));
  s += A(70, y, 70, 60, 'thick', 11) + T(70, 50, 'G') + A(320, y, 320, 143.3, 'c-red thick', 11) + T(320, 166, 'B', 'c-red');
  s += T(70, 196, 'Gegenstand', 'sm') + T(220, 210, 'Sammellinse', 'sm') + T(330, 196, 'Bild', 'sm c-red');
  return fig(440, 215, 'Bildentstehung an der Sammellinse', 'Gegenstand weiter weg als 2f: Das Bild ist verkleinert, umgekehrt und reell – wie im Fotoapparat und im Auge. Konstruiert mit Parallelstrahl, Mittelpunktstrahl und Brennpunktstrahl.', s);
};
const teilchen = () => {
  let s = '';
  [15, 155, 295].forEach(x => s += R(x, 12, 110, 110, 'f-tint', 6));
  for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) s += C(30 + i * 16, 27 + j * 16, 7, 'f-part');
  let k = 0;
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { k++; if (rnd(k) < .12) continue; s += C(171 + i * 15.5 + (rnd(k + 50) - .5) * 5, 112 - j * 15 + (rnd(k + 90) - .5) * 4, 7, 'f-part'); }
  [[318, 30], [380, 40], [345, 70], [395, 92], [310, 100], [360, 108], [330, 52], [392, 66]].forEach(([x, y], i) => { const a = rnd(i + 7) * 6.28; s += G('c-mut', L(x + 9 * Math.cos(a), y + 9 * Math.sin(a), x + 18 * Math.cos(a), y + 18 * Math.sin(a), 'thin')) + C(x, y, 7, 'f-part'); });
  s += T(70, 142, 'fest') + T(210, 142, 'flüssig') + T(350, 142, 'gasförmig') + T(70, 160, 'feste Plätze', 'sm') + T(210, 160, 'dicht, verschiebbar', 'sm') + T(350, 160, 'weit auseinander, schnell', 'sm');
  return fig(420, 168, 'Teilchenmodell der Aggregatzustände', 'Im Teilchenmodell: fest – Teilchen sitzen auf festen Plätzen und schwingen; flüssig – dicht, aber gegeneinander verschiebbar; gasförmig – weit auseinander und sehr schnell.', s);
};
const cube = (x, y, s, c) => R(x, y, s, s, c) + PG([[x, y], [x + 16, y - 16], [x + s + 16, y - 16], [x + s, y]], c) + PG([[x + s, y], [x + s + 16, y - 16], [x + s + 16, y + s - 16], [x + s, y + s]], c);
const dichte = () => {
  let s = '';
  [['Holz', '0,5 g', 'f-wood', 40], ['Aluminium', '2,7 g', 'f-metal', 170], ['Eisen', '7,9 g', 'f-iron', 300]].forEach(([n, m, c, x]) => { s += cube(x, 46, 64, c) + T(x + 32, 84, m) + T(x + 40, 140, n) + T(x + 40, 158, `${m.replace(' g', '')} g/cm³`, 'sm'); });
  return fig(420, 166, 'Gleiches Volumen, verschiedene Masse', 'Drei Würfel mit gleichem Volumen (je 1 cm³) haben verschiedene Massen. Die Dichte verrät den Stoff.', s);
};
const stDiagramm = () => {
  let s = '';
  for (let i = 1; i <= 6; i++) s += L(50 + i * 45, 30, 50 + i * 45, 190, 'thin c-grid') + L(50, 190 - i * 26, 330, 190 - i * 26, 'thin c-grid');
  s += A(50, 190, 340, 190, '', 9) + A(50, 190, 50, 20, '', 9) + T(44, 24, 's', '', 'end') + T(338, 210, 't', '', 'end');
  s += G('c-red', L(50, 190, 230, 34, 'thick'), T(236, 38, 'schnell', '', 'start')) + G('c-blue', L(50, 190, 320, 96, 'thick'), T(320, 86, 'langsam', '', 'end')) + G('c-mut', L(50, 140, 320, 140, 'thick'), T(320, 132, 'Ruhe', '', 'end'));
  return fig(360, 216, 's-t-Diagramm', 'Im s-t-Diagramm ist eine gleichförmige Bewegung eine Gerade. Je steiler, desto schneller. Eine waagerechte Linie bedeutet: Der Körper steht still.', s);
};
const temperaturSkala = () => {
  let s = T(100, 18, 'Celsius') + T(260, 18, 'Kelvin');
  for (const x of [100, 260]) s += L(x, 32, x, 160) + L(x, 172, x, 208) + P(`M${x - 6},160 l12,4 l-12,4 l12,4`, 'thin');
  [[45, '100 °C', 'Wasser siedet', '373 K'], [95, '20 °C', 'Zimmer', '293 K'], [135, '0 °C', 'Eis schmilzt', '273 K'], [205, '−273 °C', 'absoluter Nullpunkt', '0 K']].forEach(([y, c, t, k]) => {
    s += L(94, y, 106, y, 'thick') + L(254, y, 266, y, 'thick') + T(88, y + 5, c, '', 'end') + T(272, y + 5, k, '', 'start') + L(110, y, 250, y, 'dash c-mut') + T(180, y - 6, t, 'sm');
  });
  return fig(360, 216, 'Celsius und Kelvin', 'T in K = ϑ in °C + 273. Die Abstände sind gleich: Ein Unterschied von 1 °C ist genau 1 K.', s);
};
const flamme = (x, y) => P(`M${x},${y} c-12,-8 -10,-22 0,-32 c2,10 8,10 8,2 c8,10 6,24 -8,30 z`, 'f-flame');
const waermeuebertragung = () => {
  let s = R(25, 96, 70, 56, 'f-hot', 4) + L(55, 140, 124, 46, 'f-metal thick') + G('c-heat', A(78, 98, 104, 62, '', 8), A(96, 84, 122, 48, '', 8)) + T(75, 192, 'Leitung');
  s += P('M178,64 L178,140 L272,140 L272,64', 'f-water') + flamme(214, 174) + flamme(236, 174) + G('c-heat', A(225, 132, 225, 80, 'thick', 9)) + G('c-cold', P('M212,74 C196,80 192,110 204,128', ''), head(198, 112, 204, 128, 8), P('M238,74 C254,80 258,110 246,128', ''), head(252, 112, 246, 128, 8)) + T(225, 192, 'Strömung');
  s += sun(330, 52, 16) + wave(345, 70, 392, 112) + wave(325, 78, 368, 118) + R(352, 120, 70, 20, 'f-wood', 3) + T(375, 192, 'Strahlung');
  return fig(450, 200, 'Drei Arten der Wärmeübertragung', 'Wärmeleitung durch den Löffel, Wärmeströmung im Topf (warmes Wasser steigt auf, kaltes sinkt ab), Wärmestrahlung von der Sonne – sogar durch den leeren Weltraum.', s);
};
const zustaende = () => {
  const box = (x, y, t) => R(x - 50, y - 16, 100, 32, 'f-tint', 8) + T(x, y + 5, t);
  let s = box(90, 190, 'fest') + box(330, 190, 'flüssig') + box(210, 40, 'gasförmig');
  s += G('c-heat', A(146, 183, 274, 183, 'thick', 9), T(210, 176, 'schmelzen', 'sm'), A(102.8, 164.4, 187.8, 58.2, 'thick', 9), T(132, 100, 'sublimieren', 'sm', 'end'), A(317.2, 164.4, 232.2, 58.2, 'thick', 9), T(288, 100, 'verdampfen', 'sm', 'start'));
  s += G('c-cold', A(274, 199, 146, 199, 'thick', 9), T(210, 218, 'erstarren', 'sm'), A(197.2, 65.6, 112.2, 171.9, 'thick', 9), T(122, 117, 'resublimieren', 'sm', 'end'), A(222.8, 65.6, 307.8, 171.9, 'thick', 9), T(298, 117, 'kondensieren', 'sm', 'start'));
  return fig(420, 226, 'Änderungen des Aggregatzustands', 'Rot: Wärme wird zugeführt. Blau: Wärme wird abgegeben.', s);
};
const anomalie = () => {
  let s = R(20, 78, 320, 112, 'f-water nos') + R(20, 60, 320, 18, 'f-cold') + L(20, 190, 340, 190, 'thick') + hatch(20, 340, 190, false);
  s += T(30, 40, 'Luft: −10 °C', '', 'start') + T(180, 74, 'Eis: 0 °C', 'sm') + T(180, 104, 'Wasser: 1 °C', 'sm') + T(180, 136, '2 °C', 'sm') + T(180, 178, '4 °C – am dichtesten, sinkt nach unten', 'sm');
  s += P('M280,150 q14,-10 28,0 q-14,10 -28,0 z M280,150 l-8,-6 v12 z', 'f-metal');
  return fig(360, 206, 'Anomalie des Wassers im See', 'Wasser ist bei 4 °C am dichtesten und sammelt sich am Grund. Eis ist leichter und schwimmt oben. So friert ein See von oben zu – die Fische überleben unten.', s);
};
const bar = (x, y, l, r) => R(x, y - 16, 55, 32, l === 'N' ? 'f-n' : 'f-s') + R(x + 55, y - 16, 55, 32, r === 'N' ? 'f-n' : 'f-s') + T(x + 27, y + 6, l) + T(x + 82, y + 6, r);
const pole = () => {
  let s = bar(20, 40, 'N', 'S') + bar(170, 40, 'N', 'S') + G('c-blue', A(140, 40, 158, 40, 'thick', 9), A(160, 40, 142, 40, 'thick', 9)) + T(292, 46, 'ziehen sich an', 'sm c-blue', 'start');
  s += bar(20, 110, 'N', 'S') + bar(170, 110, 'S', 'N') + G('c-red', A(146, 110, 134, 110, 'thick', 9), A(154, 110, 166, 110, 'thick', 9)) + T(292, 116, 'stoßen sich ab', 'sm c-red', 'start');
  return fig(400, 140, 'Anziehung und Abstoßung von Magnetpolen', 'Ungleichnamige Pole (N und S) ziehen sich an, gleichnamige (S und S, N und N) stoßen sich ab.', s);
};
const feldlinien = () => {
  let s = '';
  for (let k = 1; k <= 3; k++) {
    const c = 85 - 25 * k, ym = (214 + 6 * c) / 8;
    s += P(`M130,107 C${130 - 30 * k},${c} ${290 + 30 * k},${c} 290,107`) + head(200, ym, 212, ym, 9);
    s += P(`M130,123 C${130 - 30 * k},${230 - c} ${290 + 30 * k},${230 - c} 290,123`) + head(200, 230 - ym, 212, 230 - ym, 9);
  }
  s = G('c-field', s, L(128, 115, 40, 115), head(80, 115, 60, 115, 9), L(292, 115, 380, 115), head(360, 115, 340, 115, 9));
  s += R(130, 97, 80, 36, 'f-n') + R(210, 97, 80, 36, 'f-s') + T(170, 121, 'N') + T(250, 121, 'S');
  return fig(420, 230, 'Feldlinien eines Stabmagneten', 'Feldlinien laufen außen vom Nordpol zum Südpol. An den Polen liegen sie dicht: Dort ist das Magnetfeld am stärksten.', s);
};
const elementar = () => {
  let s = R(20, 16, 180, 96, 'f-tint', 6) + R(220, 16, 180, 96, 'f-tint', 6), k = 0;
  for (let j = 0; j < 3; j++) for (let i = 0; i < 5; i++) {
    k++; const a = rnd(k) * 6.28, cx = 42 + i * 34, cy = 36 + j * 28;
    s += G('c-mut', L(cx - 11 * Math.cos(a), cy - 11 * Math.sin(a), cx + 6 * Math.cos(a), cy + 6 * Math.sin(a), 'thick'), head(cx - 11 * Math.cos(a), cy - 11 * Math.sin(a), cx + 12 * Math.cos(a), cy + 12 * Math.sin(a), 8));
    s += G('c-red', L(231 + i * 34, cy, 248 + i * 34, cy, 'thick'), head(231 + i * 34, cy, 254 + i * 34, cy, 8));
  }
  s += T(110, 134, 'ungeordnet: unmagnetisch', 'sm') + T(310, 134, 'geordnet: magnetisch', 'sm');
  return fig(420, 142, 'Elementarmagnete', 'Modell der Elementarmagnete: Im Eisen sind winzige Magnete durcheinander. Streicht man mit einem Magneten darüber, richten sie sich aus – das Eisen wird selbst ein Magnet.', s);
};
const erde = () => {
  let s = C(180, 130, 80, 'f-earth') + L(180, 34, 180, 226, 'dash c-mut');
  s += G('c-field', P('M175,212 C60,240 60,20 175,48'), head(89, 140, 89, 126, 9), P('M185,212 C300,240 300,20 185,48'), head(271, 140, 271, 126, 9));
  s += `<g transform="rotate(-11 180 130)">${R(166, 84, 28, 46, 'f-s')}${R(166, 130, 28, 46, 'f-n')}${T(180, 112, 'S')}${T(180, 160, 'N')}</g>`;
  s += T(180, 24, 'geografischer Nordpol', 'sm') + C(336, 52, 22, 'f-bg') + PG([[336, 32], [342, 52], [330, 52]], 'f-red nos') + PG([[336, 72], [342, 52], [330, 52]], 'f-s nos') + T(336, 92, 'Kompass', 'sm') + T(336, 108, 'N zeigt', 'sm') + T(336, 122, 'nach Norden', 'sm');
  return fig(390, 236, 'Erdmagnetfeld', 'Die Erde wirkt wie ein großer Stabmagnet. Im geografischen Norden liegt ein magnetischer Südpol – deshalb zeigt der Nordpol der Kompassnadel dorthin.', s);
};

/* ===================== Klasse 7/8 ===================== */
const kraftpfeil = () => {
  let s = L(10, 130, 310, 130, 'thick') + hatch(10, 310, 130, false) + R(30, 80, 80, 50, 'f-wood', 3);
  s += A(110, 105, 230, 105, 'c-red thick', 12) + C(110, 105, 4, 'f-red nos');
  s += L(110, 74, 110, 99, 'thin c-mut') + T(110, 68, 'Angriffspunkt', 'sm') + T(170, 96, 'Länge ≙ Betrag', 'sm') + T(236, 109, 'Richtung', 'sm', 'start');
  s += L(200, 156, 230, 156, 'thick') + L(200, 151, 200, 161) + L(230, 151, 230, 161) + T(236, 160, '≙ 10 N', 'sm', 'start') + T(110, 160, 'F = 40 N', 'c-red');
  return fig(320, 170, 'Kraftpfeil', 'Eine Kraft zeichnet man als Pfeil: Er beginnt am Angriffspunkt, zeigt in Kraftrichtung, und seine Länge gibt den Betrag an. Hier: 4 Teilstücke zu je 10 N ergeben F = 40 N.', s);
};
const kraefteAddieren = () => {
  let s = T(10, 16, 'Gleiche Richtung: addieren', 'sm', 'start');
  s += G('c-blue', A(20, 48, 110, 48, 'thick'), T(65, 38, 'F₁ = 30 N', 'sm'), A(110, 48, 170, 48, 'thick'), T(140, 38, 'F₂ = 20 N', 'sm', 'start')) + G('c-red', A(20, 72, 170, 72, 'thick'), T(180, 77, 'F = 50 N', '', 'start'));
  s += T(10, 106, 'Entgegengesetzt: subtrahieren', 'sm', 'start');
  s += G('c-blue', A(90, 130, 180, 130, 'thick'), T(135, 122, 'F₁ = 30 N', 'sm'), A(90, 130, 30, 130, 'thick'), T(60, 122, 'F₂ = 20 N', 'sm')) + G('c-red', A(90, 154, 120, 154, 'thick'), T(130, 159, 'F = 10 N', '', 'start'));
  return fig(320, 168, 'Kräfte addieren', 'Kräfte in gleicher Richtung werden addiert. Entgegengesetzte Kräfte werden subtrahiert – die größere bestimmt die Richtung.', s);
};
const zig = (x, y0, y1, n = 8, w = 10) => { const h = (y1 - y0 - 12) / n; let d = `M${x},${y0} v6 l${w},${r1(h / 2)}`, side = 1; for (let i = 1; i < n; i++) { side = -side; d += ` l${2 * w * side},${r1(h)}`; } return P(d + ` l${-w * side},${r1(h / 2)} V${y1}`); };
const hooke = () => {
  let s = L(20, 20, 320, 20, 'thick') + hatch(20, 320, 20) + L(40, 80, 300, 80, 'dash c-mut');
  [[70, 80, 0], [170, 110, 1], [270, 140, 2]].forEach(([x, e, n]) => {
    s += zig(x, 20, e) + C(x, e + 3, 3);
    for (let i = 0; i < n; i++) s += R(x - 15, e + 6 + i * 24, 30, 24, 'f-iron', 2);
    s += T(x, 214, `F = ${n} N`, 'sm');
  });
  s += G('c-red', L(194, 80, 194, 110, 'thick'), T(200, 100, 's', '', 'start'), L(294, 80, 294, 140, 'thick'), T(300, 115, '2s', '', 'start'));
  return fig(340, 222, 'Hooke’sches Gesetz', 'Hooke’sches Gesetz: Doppelte Kraft – doppelte Verlängerung der Feder (F = D · s). Darauf beruht der Federkraftmesser.', s);
};
const hebel = () => {
  let s = L(20, 140, 360, 140) + hatch(20, 360, 140, false) + PG([[190, 82], [174, 140], [206, 140]], 'f-tint') + L(30, 80, 350, 80, 'thick') + C(190, 80, 4, 'f-ink nos');
  s += L(70, 80, 70, 88) + R(56, 88, 28, 22, 'f-iron', 2) + L(250, 80, 250, 88) + R(236, 88, 28, 22, 'f-iron', 2) + R(236, 110, 28, 22, 'f-iron', 2);
  s += G('c-blue', L(70, 60, 190, 60), L(70, 54, 70, 66), L(190, 54, 190, 66), T(130, 52, 'a₁ = 40 cm', 'sm'), L(190, 60, 250, 60), L(250, 54, 250, 66), T(220, 44, 'a₂ = 20 cm', 'sm'));
  s += T(70, 128, 'F₁ = 1 N', 'sm') + T(292, 116, 'F₂ = 2 N', 'sm', 'start') + T(190, 170, '1 N · 40 cm = 2 N · 20 cm', 'c-red');
  return fig(380, 180, 'Zweiseitiger Hebel im Gleichgewicht', 'Zweiseitiger Hebel: Die Drehachse liegt zwischen den beiden Kräften. Gleichgewicht, wenn Kraft mal Arm auf beiden Seiten gleich ist: F₁ · a₁ = F₂ · a₂. Die doppelte Last braucht nur den halben Abstand.', s);
};
const flaschenzug = () => {
  let s = L(40, 14, 260, 14, 'thick') + hatch(40, 260, 14) + L(110, 14, 110, 30);
  s += G('c-rope', L(170, 14, 170, 140), P('M130,140 A20,20 0 0 0 170,140'), L(130, 140, 130, 50), P('M130,50 A20,20 0 0 0 90,50'), L(90, 50, 90, 172));
  s += C(110, 50, 20, 'f-metal') + C(110, 50, 3, 'f-ink nos') + C(150, 140, 20, 'f-metal') + C(150, 140, 3, 'f-ink nos') + L(150, 140, 150, 172) + R(122, 172, 56, 36, 'f-iron', 3) + T(150, 195, '100 N', 'sm');
  s += A(90, 172, 90, 216, 'c-red thick', 11) + T(80, 204, '50 N', 'c-red', 'end') + G('c-blue', T(123, 100, '1', 'sm', 'end'), T(177, 100, '2', 'sm', 'start')) + T(196, 94, '2 tragende', 'sm', 'start') + T(196, 110, 'Seilstücke', 'sm', 'start');
  return fig(280, 226, 'Flaschenzug mit loser Rolle', 'Lose Rolle: Die Last hängt an 2 Seilstücken, man braucht nur die halbe Kraft. Dafür muss man doppelt so viel Seil ziehen – die Arbeit bleibt gleich (Goldene Regel).', s);
};
const energie = () => {
  let s = L(20, 204, 140, 204, 'thick') + hatch(20, 140, 204, false) + L(80, 52, 80, 190, 'dash c-mut') + head(80, 160, 80, 176, 9);
  s += G('c-blue', R(150, 10, 12, 10, 'f-epot nos'), T(168, 19, 'Lageenergie', 'sm', 'start')) + G('c-red', R(260, 10, 12, 10, 'f-ekin nos'), T(278, 19, 'Bewegungsenergie', 'sm', 'start'));
  [[50, 1, 'oben'], [118, .5, 'Mitte'], [186, 0, 'unten']].forEach(([y, p, t]) => {
    s += C(80, y, 12, 'f-metal') + T(40, y + 4, t, 'sm', 'end');
    if (p > 0) s += R(150, y - 12, 200 * p, 11, 'f-epot nos');
    if (p < 1) s += R(150, y + 2, 200 * (1 - p), 11, 'f-ekin nos');
    s += L(150, y - 16, 150, y + 17, 'thin c-mut') + L(350, y - 16, 350, y + 17, 'dash c-mut');
  });
  return fig(380, 214, 'Energieumwandlung beim Fallen', 'Beim Fallen wird Lageenergie in Bewegungsenergie umgewandelt. Die Summe bleibt gleich (ohne Luftwiderstand) – das ist die Energieerhaltung.', s);
};
const ladungen = () => {
  const q = (x, y, p) => C(x, y, 18, p ? 'f-n' : 'f-s') + T(x, y + 6, p ? '+' : '−');
  let s = q(90, 40, 1) + q(170, 40, 1) + G('c-red', A(70, 40, 34, 40, 'thick', 9), A(190, 40, 226, 40, 'thick', 9)) + T(250, 45, 'stoßen sich ab', 'sm c-red', 'start');
  s += q(70, 105, 1) + q(190, 105, 0) + G('c-blue', A(90, 105, 122, 105, 'thick', 9), A(170, 105, 138, 105, 'thick', 9)) + T(250, 110, 'ziehen sich an', 'sm c-blue', 'start');
  s += q(90, 170, 0) + q(170, 170, 0) + G('c-red', A(70, 170, 34, 170, 'thick', 9), A(190, 170, 226, 170, 'thick', 9)) + T(250, 175, 'stoßen sich ab', 'sm c-red', 'start');
  return fig(360, 196, 'Kräfte zwischen Ladungen', 'Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an.', s);
};
const stromkreis = () => {
  let s = L(50, 40, 50, 95) + batV(50, 100) + L(50, 105, 50, 170) + T(72, 92, '+', 'sm') + T(72, 116, '−', 'sm');
  s += L(50, 40, 100, 40) + C(100, 40, 3, 'f-ink nos') + L(100, 40, 138, 34) + C(140, 40, 3, 'f-ink nos') + L(140, 40, 176, 40) + meter(190, 40, 'A') + L(204, 40, 250, 40);
  s += L(250, 40, 250, 91) + lamp(250, 105, 14) + L(250, 119, 250, 170) + L(250, 170, 50, 170);
  s += L(250, 70, 320, 70) + L(320, 70, 320, 91) + meter(320, 105, 'V') + L(320, 119, 320, 140) + L(320, 140, 250, 140) + C(250, 70, 3.5, 'f-ink nos') + C(250, 140, 3.5, 'f-ink nos');
  s += G('c-red', head(66, 40, 82, 40, 9), head(160, 170, 144, 170, 9));
  s += T(190, 18, 'Amperemeter: in Reihe', 'sm') + T(320, 166, 'Voltmeter:', 'sm') + T(320, 182, 'parallel', 'sm') + T(120, 60, 'Schalter', 'sm') + T(228, 110, 'Lampe', 'sm', 'end') + T(50, 192, 'Batterie', 'sm');
  return fig(360, 200, 'Geschlossener Stromkreis mit Messgeräten', 'Geschlossener Stromkreis mit Schaltzeichen: Batterie, Schalter, Lampe. Das Amperemeter liegt in Reihe, das Voltmeter parallel zur Lampe. Pfeile: technische Stromrichtung von + nach −.', s);
};
const wirkungen = () => {
  let s = '', x = 55;
  s += P(`M${x - 34},92 l8,-12 l8,12 l8,-12 l8,12 l8,-12 l8,12 l8,-12 l8,12`, 'c-heat thick') + wave(x - 16, 70, x - 16, 30, 'c-heat', 3, 2) + wave(x + 4, 70, x + 4, 30, 'c-heat', 3, 2) + wave(x + 24, 70, x + 24, 30, 'c-heat', 3, 2);
  x = 165; s += G('c-ray', L(x, 20, x, 8), L(x - 26, 44, x - 38, 40), L(x + 26, 44, x + 38, 40), L(x - 19, 25, x - 28, 16), L(x + 19, 25, x + 28, 16)) + C(x, 46, 22, 'f-sun') + R(x - 10, 66, 20, 18, 'f-metal', 2) + P(`M${x - 8},60 l4,-12 l4,8 l4,-8 l4,12`, 'thin');
  x = 275; s += L(x - 45, 34, x + 45, 34, 'c-copper thick') + T(x + 40, 26, 'I', 'sm c-copper') + head(x + 20, 34, x + 34, 34, 8) + C(x, 68, 22, 'f-bg') + `<g transform="rotate(35 ${x} 68)">${PG([[x, 50], [x + 5, 68], [x - 5, 68]], 'f-red nos')}${PG([[x, 86], [x + 5, 68], [x - 5, 68]], 'f-s nos')}</g>`;
  x = 385; s += R(x - 24, 26, 48, 66, 'f-bg', 4) + R(x - 9, 20, 18, 7, 'f-ink nos', 2) + R(x - 18, 60, 36, 26, 'f-earth nos') + R(x - 18, 46, 36, 12, 'f-earth nos') + T(x, 44, '+', 'sm');
  [['Wärme', 'Toaster, Heizung'], ['Licht', 'Lampe, LED'], ['Magnetismus', 'Elektromagnet'], ['Chemie', 'Akku laden']].forEach(([a, b], i) => s += T(55 + i * 110, 118, a) + T(55 + i * 110, 136, b, 'sm'));
  return fig(440, 144, 'Wirkungen des elektrischen Stroms', 'Wirkungen des Stroms: Ein Draht wird heiß, eine Lampe leuchtet, ein Strom lenkt die Kompassnadel ab (Oersted), ein Akku wird geladen.', s);
};
const waermekapazitaet = () => {
  let s = T(10, 16, 'Energie, um 1 kg um 1 K zu erwärmen (in kJ)', 'sm', 'start');
  [['Wasser', 4.19], ['Speiseöl', 1.97], ['Luft', 1.0], ['Aluminium', .9], ['Beton', .84], ['Eisen', .45], ['Kupfer', .38]].forEach(([n, c], i) => {
    const y = 38 + i * 24; s += T(100, y + 5, n, 'sm', 'end') + R(110, y - 8, c * 55, 16, i ? 'f-metal' : 'f-water', 2) + T(116 + c * 55, y + 5, String(c).replace('.', ','), 'sm', 'start');
  });
  return fig(380, 206, 'Spezifische Wärmekapazität', 'Wasser braucht besonders viel Energie, um wärmer zu werden – mehr als viermal so viel wie Luft. Darum speichern Meere so viel Wärme.', s);
};
const becher = (x, w, h, c, t1, t2, t3) => P(`M${x},${150 - h} V150 H${x + w} V${150 - h}`, '') + R(x + 1, 150 - h * .8, w - 2, h * .8 - 1, `${c} nos`) + T(x + w / 2, 150 - h * .4 + 5, t1) + T(x + w / 2, 172, t2, 'sm') + T(x + w / 2, 188, t3, 'sm');
const mischen = () => {
  let s = becher(20, 70, 80, 'f-cold', '20 °C', 'kalt', '1 kg') + T(118, 115, '+') + becher(146, 70, 80, 'f-hot', '80 °C', 'warm', '1 kg') + T(244, 115, '=') + becher(272, 100, 110, 'f-water', '50 °C', 'gemischt', '2 kg');
  s += G('c-heat', P('M181,56 C150,30 90,30 62,56'), head(80, 42, 62, 56, 9)) + T(122, 24, 'Wärme', 'sm c-heat');
  return fig(390, 196, 'Mischtemperatur', 'Gleiche Mengen Wasser: Die Mischtemperatur liegt genau in der Mitte. Das warme Wasser gibt so viel Wärme ab, wie das kalte aufnimmt.', s);
};
const erwaermungskurve = () => {
  const px = t => 50 + t * 18, py = T_ => 200 - (T_ + 20) * 170 / 140;
  let s = A(50, 200, 390, 200, '', 9) + A(50, 200, 50, 18, '', 9) + T(44, 22, 'ϑ', '', 'end') + T(388, 218, 't', '', 'end');
  for (const [v, l] of [[0, '0 °C'], [100, '100 °C']]) s += L(50, py(v), 380, py(v), 'thin c-grid') + T(44, py(v) + 4, l, 'sm', 'end');
  s += G('c-blue', `<polyline class="thick" points="${[[0, -20], [2, 0], [6, 0], [10, 100], [16, 100], [18, 120]].map(([t, v]) => px(t) + ',' + r1(py(v))).join(' ')}"/>`);
  s += T(px(4), py(0) - 10, 'Eis schmilzt', 'sm') + T(px(13), py(100) - 10, 'Wasser siedet', 'sm') + T(215, 142, 'Wasser wird wärmer', 'sm', 'start') + T(px(1) + 8, py(-10) + 14, 'Eis', 'sm', 'start') + T(px(18), py(120) - 8, 'Dampf', 'sm', 'end');
  return fig(400, 224, 'Erwärmungskurve von Wasser', 'Eis wird gleichmäßig erwärmt. Beim Schmelzen und beim Sieden bleibt die Temperatur gleich – die Energie löst die Teilchen voneinander.', s);
};
const auflagedruck = () => {
  let s = P('M10,150 H40 V154 H160 V150 H255 V166 H285 V150 H370 V182 H10 Z', 'f-sand') + R(40, 124, 120, 30, 'f-brick', 2) + R(255, 46, 30, 120, 'f-brick', 2);
  s += A(100, 82, 100, 120, 'c-red thick', 11) + A(270, 6, 270, 42, 'c-red thick', 11) + T(112, 100, 'F', 'c-red', 'start') + T(282, 26, 'F', 'c-red', 'start');
  s += T(100, 200, 'große Fläche → kleiner Druck', 'sm') + T(270, 200, 'kleine Fläche → großer Druck', 'sm');
  return fig(380, 206, 'Auflagedruck', 'Derselbe Ziegelstein drückt mit derselben Kraft. Hochkant ist die Fläche kleiner, der Druck größer – er sinkt tiefer in den Sand ein.', s);
};
const hydraulik = () => {
  let s = PG([[50, 90], [80, 90], [80, 150], [210, 150], [210, 90], [330, 90], [330, 180], [50, 180]], 'f-oil nos');
  s += L(50, 60, 50, 180) + L(80, 60, 80, 150) + L(80, 150, 210, 150) + L(50, 180, 330, 180) + L(210, 150, 210, 60) + L(330, 180, 330, 60);
  s += R(50, 80, 30, 10, 'f-metal') + R(210, 80, 120, 10, 'f-metal') + R(240, 46, 60, 34, 'f-iron', 3) + T(270, 68, 'Last', 'sm');
  s += A(65, 30, 65, 78, 'c-red thick', 11) + T(65, 20, 'kleine Kraft', 'sm c-red') + A(222, 78, 222, 40, 'c-red thick', 11) + A(318, 78, 318, 40, 'c-red thick', 11) + T(270, 30, 'große Kraft', 'sm c-red');
  s += T(65, 112, 'A₁', 'sm') + T(270, 116, 'A₂', 'sm') + T(190, 172, 'überall gleicher Druck', 'sm');
  return fig(360, 190, 'Hydraulische Presse', 'Der Druck ist überall gleich. Am großen Kolben entsteht deshalb eine viel größere Kraft: F₁ : A₁ = F₂ : A₂ (Wagenheber, Bremse, Bagger).', s);
};
const schweredruck = () => {
  let s = R(60, 40, 100, 150, 'f-water nos') + L(60, 26, 60, 190) + L(60, 190, 160, 190) + L(160, 190, 160, 26) + L(20, 200, 320, 200, 'thick') + hatch(20, 320, 200, false);
  s += G('c-blue', P('M160,70 Q185,80 205,198', 'thick'), P('M160,120 Q215,120 245,198', 'thick'), P('M160,170 Q262,166 296,198', 'thick'));
  s += A(38, 44, 38, 180, 'c-mut', 9) + T(30, 116, 'Tiefe', 'sm', 'end');
  return fig(320, 216, 'Schweredruck', 'Je tiefer, desto größer der Druck: Unten spritzt das Wasser am weitesten heraus. Pro 10 m Wassertiefe steigt der Druck um etwa 1 bar.', s);
};
const auftrieb = () => {
  let s = R(40, 60, 220, 130, 'f-water nos') + L(40, 30, 40, 190) + L(40, 190, 260, 190) + L(260, 190, 260, 30) + L(40, 60, 260, 60, 'thin c-blue') + R(115, 100, 70, 50, 'f-iron', 3);
  s += G('c-mut', A(130, 84, 130, 98, 'thin', 7), A(170, 84, 170, 98, 'thin', 7), A(130, 174, 130, 152, 'thin', 7), A(170, 174, 170, 152, 'thin', 7));
  s += A(150, 125, 150, 210, 'c-red thick', 11) + A(150, 125, 150, 36, 'c-blue thick', 11) + T(160, 40, 'Auftriebskraft', 'sm c-blue', 'start') + T(160, 212, 'Gewichtskraft', 'sm c-red', 'start');
  return fig(300, 222, 'Auftriebskraft', 'Unten drückt das Wasser stärker als oben (kleine graue Pfeile) – daraus entsteht die Auftriebskraft. Sie ist so groß wie die Gewichtskraft des verdrängten Wassers.', s);
};
const schwimmen = () => {
  let s = R(20, 50, 340, 120, 'f-water nos') + L(20, 20, 20, 170) + L(20, 170, 360, 170) + L(360, 170, 360, 20) + L(20, 50, 360, 50, 'thin c-blue');
  s += R(60, 138, 50, 30, 'f-iron', 3) + R(165, 92, 50, 30, 'f-metal', 3) + R(270, 36, 50, 30, 'f-wood', 3);
  s += T(85, 192, 'sinkt') + T(190, 192, 'schwebt') + T(295, 192, 'schwimmt') + T(85, 208, 'dichter als Wasser', 'sm') + T(190, 208, 'gleich dicht', 'sm') + T(295, 208, 'weniger dicht', 'sm');
  return fig(380, 214, 'Sinken, Schweben, Schwimmen', 'Ob ein Körper sinkt, schwebt oder schwimmt, hängt nur vom Vergleich der Dichten von Körper und Flüssigkeit ab.', s);
};
const boyle = () => {
  let s = '';
  for (const [x0, top, n0] of [[40, 50, 0], [240, 110, 1]]) {
    s += L(x0, 30, x0, 190) + L(x0, 190, x0 + 120, 190) + L(x0 + 120, 190, x0 + 120, 30) + R(x0 + 2, top, 116, 12, 'f-metal') + L(x0 + 60, top, x0 + 60, 16, 'thick');
    for (let i = 0; i < 12; i++) { const x = x0 + 14 + rnd(i + 30 * n0 + 3) * 92, y = top + 24 + rnd(i + 30 * n0 + 17) * (178 - top - 30), a = rnd(i + 60) * 6.28; s += G('c-mut', L(x + 8 * Math.cos(a), y + 8 * Math.sin(a), x + 15 * Math.cos(a), y + 15 * Math.sin(a), 'thin')) + C(x, y, 5.5, 'f-part'); }
  }
  s += A(334, 40, 334, 100, 'c-red thick', 11) + T(100, 210, 'Volumen V, Druck p', 'sm') + T(300, 210, 'halbes Volumen → doppelter Druck', 'sm');
  return fig(400, 218, 'Gesetz von Boyle-Mariotte im Teilchenmodell', 'Drückt man ein Gas auf das halbe Volumen zusammen, prallen doppelt so oft Teilchen gegen die Wände: Der Druck verdoppelt sich (bei gleicher Temperatur).', s);
};
const viertakt = () => {
  let s = '';
  [['1 Ansaugen', 105, 'in', 'f-gas', 1], ['2 Verdichten', 55, '', 'f-gas2', -1], ['3 Arbeiten', 105, '', 'f-flame', 1], ['4 Ausstoßen', 55, 'out', 'f-exh', -1]].forEach(([t, py, open, fill, dir], i) => {
    const cx = 55 + i * 110;
    s += R(cx - 28, 40, 56, py - 40, `${fill} nos`) + L(cx - 30, 40, cx - 30, 132) + L(cx + 30, 40, cx + 30, 132) + L(cx - 30, 40, cx - 21, 40) + L(cx - 9, 40, cx + 9, 40) + L(cx + 21, 40, cx + 30, 40);
    for (const [vx, o] of [[cx - 15, open === 'in'], [cx + 15, open === 'out']]) { const d = o ? 9 : 0; s += L(vx, 24, vx, 40 + d) + L(vx - 7, 40 + d, vx + 7, 40 + d, 'thick'); }
    s += R(cx - 28, py, 56, 14, 'f-metal', 2) + C(cx, 172, 15, 'thin c-mut') + L(cx, py + 14, cx, dir > 0 ? 187 : 157, 'thick') + C(cx, dir > 0 ? 187 : 157, 3.5, 'f-ink nos');
    s += A(cx + 40, dir > 0 ? 70 : 110, cx + 40, dir > 0 ? 110 : 70, 'c-red', 9) + T(cx, 14, t, 'sm');
    if (i === 2) s += G('c-ray', P(`M${cx - 4},40 l6,6 l-6,4 l6,6`, 'thick'));
  });
  return fig(440, 196, 'Viertaktmotor', 'Viertaktmotor: 1. Kraftstoff-Luft-Gemisch ansaugen, 2. verdichten, 3. Zündung – das heiße Gas drückt den Kolben nach unten (nur hier wird Arbeit verrichtet), 4. Abgas ausstoßen.', s);
};
const ohm = () => {
  let s = '';
  for (let i = 1; i <= 5; i++) s += L(50 + i * 52, 30, 50 + i * 52, 190, 'thin c-grid') + L(50, 190 - i * 32, 320, 190 - i * 32, 'thin c-grid');
  s += A(50, 190, 330, 190, '', 9) + A(50, 190, 50, 20, '', 9) + T(44, 24, 'I', '', 'end') + T(326, 210, 'U', '', 'end');
  s += G('c-red', L(50, 190, 240, 34, 'thick'), T(246, 40, 'R = 10 Ω', 'sm', 'start')) + G('c-blue', L(50, 190, 310, 100, 'thick'), T(310, 90, 'R = 20 Ω', 'sm', 'end')) + G('c-mut', P('M50,190 C90,110 180,140 310,128', 'dash'), T(310, 150, 'Glühlampe', 'sm', 'end'));
  return fig(340, 216, 'Ohm’sches Gesetz im U-I-Diagramm', 'Gerade durch den Ursprung: Die Stromstärke wächst proportional zur Spannung. Je flacher die Gerade, desto größer der Widerstand. Bei der Glühlampe steigt der Widerstand, weil der Draht heiß wird.', s);
};
const reiheParallel = () => {
  let s = T(110, 18, 'Reihe') + L(30, 40, 30, 95) + batV(30, 100) + L(30, 105, 30, 160) + L(30, 40, 73, 40) + lamp(85, 40) + L(97, 40, 128, 40) + lamp(140, 40) + L(152, 40, 190, 40) + L(190, 40, 190, 160) + L(190, 160, 30, 160);
  s += G('c-red', head(100, 160, 84, 160, 9)) + T(110, 184, 'gleicher Strom überall', 'sm') + T(110, 200, 'U teilt sich auf', 'sm');
  s += T(335, 18, 'Parallel') + L(250, 40, 250, 95) + batV(250, 100) + L(250, 105, 250, 160) + L(250, 40, 410, 40) + L(250, 160, 410, 160);
  for (const x of [330, 410]) s += L(x, 40, x, 88) + lamp(x, 100) + L(x, 112, x, 160);
  s += C(330, 40, 3.5, 'f-ink nos') + C(330, 160, 3.5, 'f-ink nos') + G('c-red', head(330, 60, 330, 76, 9), head(410, 60, 410, 76, 9)) + T(335, 184, 'gleiche Spannung überall', 'sm') + T(335, 200, 'I teilt sich auf', 'sm');
  return fig(440, 206, 'Reihen- und Parallelschaltung', 'Reihenschaltung: Ein Weg für den Strom – fällt eine Lampe aus, gehen alle aus. Parallelschaltung: Jede Lampe hat ihren eigenen Weg und bekommt die volle Spannung, wie im Haushalt.', s);
};
const kwh = () => {
  let s = T(10, 18, 'Je 1 kWh Energie:', 'sm', 'start');
  [['Wasserkocher', '2 000 W · 30 min'], ['Fernseher', '100 W · 10 h'], ['LED-Lampe', '10 W · 100 h']].forEach(([g, r], i) => {
    const y = 48 + i * 42; s += T(120, y + 5, g, '', 'end') + R(132, y - 13, 150, 26, 'f-sun', 4) + T(207, y + 5, r, 'sm') + T(292, y + 5, '= 1 kWh', 'sm c-red', 'start');
  });
  return fig(380, 156, 'Kilowattstunde', 'Energie = Leistung · Zeit. Ein starkes Gerät verbraucht 1 kWh schnell, eine LED-Lampe braucht dafür 100 Stunden.', s);
};
const spule = () => {
  let s = '';
  for (let k = 1; k <= 2; k++) {
    const c = 70 - 25 * k, ym = (2 * 85 + 6 * c) / 8;
    s += P(`M110,92 C${110 - 30 * k},${c} ${290 + 30 * k},${c} 290,92`) + head(206, ym, 194, ym, 9);
    s += P(`M110,108 C${110 - 30 * k},${200 - c} ${290 + 30 * k},${200 - c} 290,108`) + head(206, 200 - ym, 194, 200 - ym, 9);
  }
  s = G('c-field', s) + R(110, 85, 180, 30, 'f-iron', 3);
  for (let x = 124; x <= 272; x += 12) s += L(x, 79, x + 8, 121, 'c-copper thick');
  s += T(98, 105, 'N', '', 'end') + T(302, 105, 'S', '', 'start') + G('c-copper', L(124, 121, 124, 175), L(280, 121, 280, 175), L(124, 175, 195, 175), L(205, 175, 280, 175)) + batH(200, 175);
  return fig(400, 196, 'Elektromagnet', 'Eine stromdurchflossene Spule wirkt wie ein Stabmagnet. Ein Eisenkern, mehr Windungen oder mehr Strom machen den Elektromagneten stärker. Ohne Strom ist er nicht mehr magnetisch.', s);
};

/* ===================== Ergänzungen ===================== */
const schiefeEbene = () => {
  const B = [30, 190], E = [290, 40], len = Math.hypot(E[0] - B[0], E[1] - B[1]), u = [(E[0] - B[0]) / len, (E[1] - B[1]) / len], n = [u[1], -u[0]];
  const P0 = [B[0] + (E[0] - B[0]) * .5, B[1] + (E[1] - B[1]) * .5], at = (p, v, k) => [p[0] + v[0] * k, p[1] + v[1] * k];
  const c1 = at(P0, u, -28), c2 = at(P0, u, 28), Cc = at(P0, n, 18), FG = 90, sa = (B[1] - E[1]) / len, ca = (E[0] - B[0]) / len;
  const H = at(Cc, u, -FG * sa), Nn = at(Cc, n, -FG * ca), Gp = [Cc[0], Cc[1] + FG];
  let s = PG([B, [E[0], B[1]], E], 'f-tint') + L(10, B[1], 330, B[1], 'thick') + hatch(10, 330, B[1], false);
  s += PG([c1, c2, at(c2, n, 36), at(c1, n, 36)], 'f-wood');
  s += G('c-mut', L(H[0], H[1], Gp[0], Gp[1], 'dash thin'), L(Nn[0], Nn[1], Gp[0], Gp[1], 'dash thin'));
  s += A(Cc[0], Cc[1], Gp[0], Gp[1], 'c-red thick', 11) + A(Cc[0], Cc[1], H[0], H[1], 'c-blue thick', 11) + A(Cc[0], Cc[1], Nn[0], Nn[1], 'c-blue thick', 11) + C(Cc[0], Cc[1], 3, 'f-ink nos');
  s += T(Gp[0] - 7, Cc[1] + FG * .62, 'F<tspan baseline-shift="sub" font-size="70%">G</tspan>', 'c-red', 'end');
  s += T(H[0] - 6, H[1] - 8, 'F<tspan baseline-shift="sub" font-size="70%">H</tspan>', 'c-blue', 'end') + T(Nn[0] + 8, Nn[1] + 2, 'F<tspan baseline-shift="sub" font-size="70%">N</tspan>', 'c-blue', 'start');
  s += G('c-mut', L(E[0] + 14, E[1], E[0] + 14, B[1]), L(E[0] + 9, E[1], E[0] + 19, E[1]), L(E[0] + 9, B[1], E[0] + 19, B[1])) + T(E[0] + 20, (E[1] + B[1]) / 2 + 5, 'h', '', 'start');
  const lp = at(at(B, u, len * .2), n, 16); s += T(lp[0], lp[1], 'l');
  return fig(340, 204, 'Kräftezerlegung an der schiefen Ebene', 'Die Gewichtskraft F<sub>G</sub> wird zerlegt: Die Hangabtriebskraft F<sub>H</sub> zieht die Kiste die Ebene hinunter, die Normalkraft F<sub>N</sub> drückt sie auf die Unterlage. Es gilt F<sub>H</sub> = F<sub>G</sub> · h : l.', s);
};
const reibungsarten = () => {
  let s = '';
  [['Haftreibung', 'Kiste ruht noch', 210], ['Gleitreibung', 'Kiste rutscht', 150], ['Rollreibung', 'Wagen rollt', 34]].forEach(([n, d, l], i) => {
    const y = 58 + i * 62;
    s += L(14, y, 106, y, 'thick') + hatch(14, 106, y, false);
    if (i < 2) s += R(34, y - 28, 52, 28, 'f-wood', 2); else s += R(30, y - 36, 60, 16, 'f-wood', 2) + C(44, y - 10, 10, 'f-metal') + C(76, y - 10, 10, 'f-metal');
    if (i === 1) s += G('c-mut', L(16, y - 20, 28, y - 20, 'thin'), L(16, y - 10, 28, y - 10, 'thin'));
    s += T(122, y - 26, n, '', 'start') + T(122 + l + 8, y - 4, d, 'sm', 'start') + R(122, y - 16, l, 12, 'f-red nos', 2);
  });
  return fig(470, 196, 'Haft-, Gleit- und Rollreibung', 'Bei gleicher Last ist die Haftreibung am größten, die Gleitreibung etwas kleiner und die Rollreibung viel kleiner. Die Balken zeigen, wie groß die Reibungskraft jeweils ist – gemessen mit dem Kraftmesser beim gleichmäßigen Ziehen.', s);
};
const hebelarten = () => {
  let s = '';
  const piv = x => PG([[x, 72], [x - 9, 90], [x + 9, 90]], 'f-tint');
  const pan = (x0, title, ex, pv, last, kraft, up) => {
    s += L(x0, 70, x0 + 120, 70, 'thick') + piv(pv) + C(pv, 70, 3, 'f-ink nos') + A(last, 70, last, 108, 'c-blue thick', 10) + (up ? A(kraft, 70, kraft, 32, 'c-red thick', 10) : A(kraft, 70, kraft, 108, 'c-red thick', 10));
    s += T(x0 + 60, 16, title, 'sm') + T(x0 + 60, 134, ex, 'sm c-mut');
  };
  pan(14, 'zweiseitig', 'Wippe, Schere, Zange', 59, 20, 132, false);
  pan(164, 'einseitig, Kraftarm lang', 'Schubkarre, Nussknacker', 164, 200, 282, true);
  pan(314, 'einseitig, Lastarm lang', 'Unterarm, Pinzette', 314, 432, 346, true);
  s += G('c-blue', A(150, 154, 150, 172, '', 8), T(160, 168, 'Last', 'sm', 'start')) + G('c-red', A(250, 172, 250, 154, '', 8), T(260, 168, 'Kraft', 'sm', 'start')) + T(340, 168, '▲ Drehachse', 'sm', 'start');
  return fig(450, 180, 'Hebelarten im Vergleich', 'Zweiseitiger Hebel: Drehachse zwischen Kraft und Last, beide wirken in dieselbe Richtung. Einseitiger Hebel: Drehachse am Ende, Kraft und Last auf derselben Seite, entgegengesetzt gerichtet. Ist der Kraftarm länger, spart man Kraft; ist der Lastarm länger, braucht man mehr Kraft, gewinnt aber Weg.', s);
};
const einseitig = () => {
  let s = L(20, 180, 360, 180, 'thick') + hatch(20, 360, 180, false) + C(60, 160, 20, 'f-metal') + C(60, 160, 4, 'f-ink nos');
  s += L(60, 160, 320, 104, 'thick') + PG([[120, 147], [180, 134], [176, 104], [124, 116]], 'f-wood');
  s += A(150, 128, 150, 172, 'c-blue thick', 11) + T(156, 166, 'Last', 'sm c-blue', 'start') + A(320, 104, 320, 54, 'c-red thick', 11) + T(326, 64, 'Kraft', 'sm c-red', 'start');
  s += G('c-mut', L(60, 196, 150, 196), L(60, 191, 60, 201), L(150, 191, 150, 201), L(60, 226, 320, 226, 'dash'), L(60, 221, 60, 231), L(320, 221, 320, 231)) + T(105, 213, 'Lastarm', 'sm') + T(190, 243, 'Kraftarm', 'sm');
  s += T(60, 132, 'Drehachse', 'sm');
  return fig(380, 250, 'Einseitiger Hebel: Schubkarre', 'Einseitiger Hebel: Last und Kraft greifen auf derselben Seite der Drehachse (Radachse) an. Weil der Kraftarm länger ist als der Lastarm, braucht man weniger Kraft als die Gewichtskraft der Last.', s);
};
const tragflaeche = () => {
  let s = P('M90,110 C110,78 190,70 300,106 C200,104 130,112 90,110 Z', 'f-metal');
  s += G('c-field thin', P('M10,82 C80,82 120,48 200,56 C260,62 300,92 370,104'), P('M10,62 C90,62 130,30 200,36 C260,42 300,70 370,80'), P('M10,128 C80,128 140,122 200,120 C260,120 300,128 370,148'), P('M10,150 C90,150 150,146 210,146 C270,146 310,156 370,172'));
  s += A(14, 104, 74, 104, 'c-mut', 9) + T(14, 96, 'Luftstrom', 'sm', 'start');
  s += A(195, 92, 195, 20, 'c-red thick', 12) + T(203, 26, 'Auftrieb', 'c-red', 'start') + T(300, 20, 'kleinerer Druck', 'sm') + T(150, 170, 'größerer Druck', 'sm');
  return fig(380, 180, 'Dynamischer Auftrieb an einer Tragfläche', 'Die gewölbte, leicht schräg angeströmte Tragfläche lenkt die Luft nach unten. Oben ist der Luftdruck kleiner als unten – es entsteht dynamischer Auftrieb. Ohne Luftstrom gibt es ihn nicht.', s);
};

/* ===================== Einfügen ===================== */
const ADD = {
  messen: [['Physikalische Größen', messgeraete], ['Gut messen', ablesen]],
  optik: [['Licht breitet sich geradlinig aus', lichtquelle], ['Schatten und Finsternisse', kernschatten], ['Schatten und Finsternisse', finsternis], ['Reflexion', reflexion], ['Brechung', brechung], ['Sammellinse', linse]],
  koerper: [['Körper, Stoffe, Teilchen', teilchen], ['Dichte', dichte], ['Bewegung und Geschwindigkeit', stDiagramm]],
  waerme6: [['Temperatur', temperaturSkala], ['Wärmeübertragung', waermeuebertragung], ['Wirkungen der Temperaturänderung', zustaende], ['Wirkungen der Temperaturänderung', anomalie]],
  magnetismus: [['Magnete und magnetische Stoffe', pole], ['Magnetfeld', feldlinien], ['Magnetisieren', elementar], ['Erdmagnetfeld und Kompass', erde]],
  kraefte: [['Kraft', kraftpfeil], ['Kraft', kraefteAddieren], ['Gewichtskraft und Masse', hooke], ['Hebel: Drehachse, Kraftarm, Lastarm', hebelarten], ['Zweiseitiger Hebel', hebel], ['Einseitiger Hebel', einseitig], ['Feste Rolle, lose Rolle, Flaschenzug', flaschenzug], ['Schiefe Ebene', schiefeEbene], ['Reibung', reibungsarten], ['Arbeit, Energie, Wirkungsgrad', energie]],
  strom: [['Ladung', ladungen], ['Stromkreis, Stromstärke, Spannung', stromkreis], ['Wirkungen des Stroms', wirkungen]],
  waerme78: [['Wärme ist Energie', waermekapazitaet], ['Mischen', mischen], ['Aggregatzustände ändern', erwaermungskurve]],
  druck: [['Druck', auflagedruck], ['Druck in Flüssigkeiten und Gasen', hydraulik], ['Druck in Flüssigkeiten und Gasen', schweredruck], ['Auftrieb', auftrieb], ['Auftrieb', schwimmen], ['Auftrieb', tragflaeche]],
  gase: [['Zustandsgrößen', boyle], ['Technik', viertakt]],
  stromkreise: [["Widerstand und Ohm'sches Gesetz", ohm], ['Reihen- und Parallelschaltung', reiheParallel], ['Leistung und Energie', kwh], ['Elektromagnetismus', spule]],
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
