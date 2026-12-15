// Anschauliche Skizzen für das Merkwissen im Fach Chemie – selbst gezeichnet (SVG), funktionieren offline und im Druck.
// Jedes Bild wird am Ende des passenden Abschnitts (<h3>…</h3>) eingefügt. LP.CF liefert kleine Skizzen für Aufgaben.
{
const { shells, EL, PH } = LP.CHEM;
const r1 = n => Math.round(n * 10) / 10;
const cl = c => (c ? ` class="${c}"` : '');
const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${cl(c)}/>`;
const P = (d, c) => `<path d="${d}"${cl(c)}/>`;
const R = (x, y, w, h, c, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ''}${cl(c)}/>`;
const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)}/>`;
const Cs = (x, y, r, hex, c = 'thin') => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)} style="fill:${hex}"/>`;
const E = (x, y, rx, ry, c) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}"${cl(c)}/>`;
const PG = (pts, c) => `<polygon points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const PL = (pts, c) => `<polyline points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const T = (x, y, s, c, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${cl(c)}>${s}</text>`;
const G = (c, ...inner) => `<g class="${c}">${inner.join('')}</g>`;
const head = (x1, y1, x2, y2, s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), p = b => [x2 - s * Math.cos(a - b), y2 - s * Math.sin(a - b)]; return PG([[x2, y2], p(.42), p(-.42)], 'ah'); };
const A = (x1, y1, x2, y2, c = '', s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1); return G(c, L(x1, y1, x2 - s * .6 * Math.cos(a), y2 - s * .6 * Math.sin(a)), head(x1, y1, x2, y2, s)); };
const fig = (w, h, alt, cap, inner) => `<figure class="ill" style="max-width:${Math.round(w * 1.3)}px"><svg class="il" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const sk = (w, h, inner) => `<svg class="il" viewBox="0 0 ${w} ${h}" role="group" aria-label="Skizze zur Aufgabe" style="max-width:${Math.round(w * 1.15)}px">${inner}</svg>`;
// Bausteine
const flame = (x, y, h, c = 'f-flame', w = 12) => P(`M${x},${y} C${x - w},${y - h * .35} ${x - w * .5},${y - h * .7} ${x},${y - h} C${x + w * .5},${y - h * .7} ${x + w},${y - h * .35} ${x},${y} Z`, c);
// Reagenzglas: x Mitte, y oben, Höhe h, Breite w, Füllung (Klasse oder Farbe) bis Füllhöhe f
const tube = (x, y, h = 80, w = 16, fill = '', f = 0, hex = '') => {
  const b = y + h, sh = (yy) => `M${x - w / 2},${yy} V${b - w / 2} A${w / 2} ${w / 2} 0 0 0 ${x + w / 2},${b - w / 2} V${yy}`;
  return (f ? (hex ? `<path d="${sh(b - f)} Z" class="nos" style="fill:${hex}"/>` : P(sh(b - f) + ' Z', fill + ' nos')) : '') + P(sh(y)) + L(x - w / 2 - 3, y, x + w / 2 + 3, y);
};
const becher = (x, y, w, h, fill = '', f = 0) => (f ? R(x + 1, y + h - f, w - 2, f - 1, fill + ' nos') : '') + P(`M${x - 3},${y - 3} L${x},${y} V${y + h} H${x + w} V${y} L${x + w + 3},${y - 3}`);
const atomShells = (cx, cy, arr, r0 = 11, dr = 15, nucl = '', dot = 3.2) => {
  let s = C(cx, cy, r0, 'f-red thin') + (nucl ? T(cx, cy + 4, nucl, 'sm') : '');
  arr.forEach((n, i) => { const r = r0 + (i + 1) * dr; s += C(cx, cy, r, 'thin c-mut'); for (let k = 0; k < n; k++) { const a = -Math.PI / 2 + k * 2 * Math.PI / n + i * .3; s += C(cx + r * Math.cos(a), cy + r * Math.sin(a), dot, 'f-el nos'); } });
  return s;
};
const wedge = (cx, cy, r, a1, a2, c) => { const p = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)], [x1, y1] = p(a1), [x2, y2] = p(a2); return P(`M${cx},${cy} L${r1(x1)},${r1(y1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${r1(x2)},${r1(y2)} Z`, c); };
const box = (x, y, w, h, lines, c = 'f-tint') => R(x, y, w, h, c, 8) + lines.map((t, i) => T(x + w / 2, y + h / 2 + 5 + (i - (lines.length - 1) / 2) * 16, t, i ? 'sm' : '')).join('');
// Farben des Universalindikators für pH 0 … 14
const UI = ['#b91c1c', '#dc2626', '#ef4444', '#f97316', '#fb923c', '#facc15', '#bef264', '#22c55e', '#14b8a6', '#0ea5e9', '#3b82f6', '#2563eb', '#6d28d9', '#7c3aed', '#581c87'];

/* ---------- Gefahrenpiktogramme ---------- */
const ghs = (i, cx, cy, s = 32) => {
  const k = s / 32, X = v => cx + v * k, Y = v => cy + v * k;
  let g = G('c-red', PG([[cx, cy - s], [cx + s, cy], [cx, cy + s], [cx - s, cy]], 'f-bg thick'));
  const star = (x, y, r) => PG(Array.from({ length: 10 }, (_, j) => { const a = -Math.PI / 2 + j * Math.PI / 5, rr = j % 2 ? r * .45 : r; return [x + rr * Math.cos(a), y + rr * Math.sin(a)]; }), 'f-bg nos');
  const sy = [
    () => flame(X(0), Y(14), 28 * k, 'f-ink nos', 10 * k) + L(X(-12), Y(16), X(12), Y(16), 'thick'),
    () => C(X(0), Y(9), 7 * k, 'thick') + flame(X(0), Y(0), 20 * k, 'f-ink nos', 8 * k) + L(X(-12), Y(18), X(12), Y(18), 'thick'),
    () => C(X(-5), Y(6), 8 * k, 'f-ink nos') + [[20, -14], [8, -18], [18, 2], [24, -4]].map(([a, b]) => L(X(3), Y(-2), X(a * .7), Y(b * .9), 'thick')).join('') + C(X(-14), Y(-12), 2 * k, 'f-ink nos') + C(X(12), Y(12), 2 * k, 'f-ink nos'),
    () => R(X(-15), Y(-4), 26 * k, 12 * k, 'f-ink nos', 6 * k) + R(X(11), Y(-1), 5 * k, 6 * k, 'f-ink nos'),
    () => P(`M${X(-9)},${Y(-16)} q${-3 * k},${5 * k} 0,${7 * k} q${3 * k},${-2 * k} 0,${-7 * k} Z`, 'f-ink nos') + P(`M${X(8)},${Y(-16)} q${-3 * k},${5 * k} 0,${7 * k} q${3 * k},${-2 * k} 0,${-7 * k} Z`, 'f-ink nos') + P(`M${X(-17)},${Y(4)} h${12 * k} v${10 * k} h${-5 * k} l${-2 * k},${-4 * k} l${-2 * k},${4 * k} h${-3 * k} Z`, 'f-ink nos') + P(`M${X(3)},${Y(14)} v${-8 * k} q${3 * k},${-4 * k} ${6 * k},0 l${2 * k},${-4 * k} l${2 * k},${4 * k} q${3 * k},${4 * k} 0,${8 * k} Z`, 'f-ink nos'),
    () => C(X(0), Y(-6), 9 * k, 'f-ink nos') + C(X(-3.5), Y(-7), 2.3 * k, 'f-bg nos') + C(X(3.5), Y(-7), 2.3 * k, 'f-bg nos') + L(X(-12), Y(6), X(12), Y(15), 'thick') + L(X(12), Y(6), X(-12), Y(15), 'thick'),
    () => R(X(-3), Y(-15), 6 * k, 19 * k, 'f-ink nos', 2) + C(X(0), Y(10), 3.2 * k, 'f-ink nos'),
    () => C(X(0), Y(-11), 5 * k, 'f-ink nos') + P(`M${X(-12)},${Y(17)} Q${X(-12)},${Y(-4)} ${X(0)},${Y(-4)} Q${X(12)},${Y(-4)} ${X(12)},${Y(17)} Z`, 'f-ink nos') + star(X(0), Y(7), 6 * k),
    () => L(X(-9), Y(14), X(-9), Y(-12), 'thick') + L(X(-9), Y(-4), X(-16), Y(-10)) + L(X(-9), Y(-7), X(-2), Y(-13)) + E(X(7), Y(9), 7 * k, 3.5 * k, 'f-ink nos') + PG([[X(13), Y(9)], [X(18), Y(5)], [X(18), Y(13)]], 'f-ink nos') + L(X(-16), Y(14), X(18), Y(14), 'thin'),
  ];
  return g + sy[i]();
};
const GHSN = [['entzündbar'], ['brandfördernd'], ['explosiv'], ['Gas unter', 'Druck'], ['ätzend'], ['giftig'], ['reizend,', 'gesundheitsschädl.'], ['schwer gesund-', 'heitsschädlich'], ['umwelt-', 'gefährlich']];
const ghsTafel = () => { let s = ''; GHSN.forEach((n, i) => { const c = i % 5, r = Math.floor(i / 5), x = 50 + c * 92 + (r ? 46 : 0), y = 40 + r * 120; s += ghs(i, x, y, 32) + n.map((t, k) => T(x, y + 50 + k * 14, t, 'sm')).join(''); }); return fig(470, 266,'Gefahrenpiktogramme', 'Die neun Gefahrenpiktogramme (GHS): rote Raute, schwarzes Symbol. Sie stehen auf jeder Chemikalienflasche – auch auf Reinigern im Haushalt.', s); };

/* ---------- Fundament ---------- */
const dichteSaeule = () => {
  let s = P('M120,30 V200 H200 V30', 'f-glass');
  s += R(121, 150, 78, 49, 'f-sand nos') + R(121, 100, 78, 50, 'f-water nos') + R(121, 60, 78, 40, 'f-oil nos') + P('M120,30 V200 H200 V30');
  s += R(150, 48, 22, 12, 'f-wood', 2) + C(160, 98, 7, 'f-red') + PG([[150, 199], [158, 188], [170, 191], [174, 199]], 'f-iron');
  s += [['Öl 0,92 g/cm³', 80], ['Wasser 1,0 g/cm³', 125], ['Honig 1,4 g/cm³', 175]].map(([t, y]) => T(212, y + 4, t, 'sm', 'start')).join('');
  s += L(176, 54, 212, 40, 'thin c-mut') + T(214, 40, 'Kork 0,25 g/cm³', 'sm', 'start') + L(168, 98, 212, 100, 'thin c-mut') + T(214, 104, 'Kunststoffperle ≈ 0,95', 'sm', 'start') + L(176, 196, 212, 205, 'thin c-mut') + T(214, 210, 'Steinchen 2,6 g/cm³', 'sm', 'start');
  s += A(90, 190, 90, 40, 'c-blue', 9) + T(80, 120, 'kleinere', 'sm', 'end') + T(80, 135, 'Dichte', 'sm', 'end') + T(80, 150, 'oben', 'sm', 'end');
  return fig(380, 220, 'Dichtesäule aus Honig, Wasser und Öl', 'Flüssigkeiten und Gegenstände ordnen sich nach ihrer Dichte: Was eine kleinere Dichte hat, schwimmt oben. Die Perle schwebt an der Grenze zwischen Öl und Wasser.', s);
};
const erhitzungskurve = () => {
  const X0 = 56, Y0 = 196, y = t => Y0 - (t + 20) / 140 * 160, x = p => X0 + p;
  let s = '';
  for (let t = -20; t <= 120; t += 20) s += L(X0, y(t), X0 + 300, y(t), 'thin c-grid') + T(X0 - 6, y(t) + 4, String(t).replace('-', '−'), 'sm', 'end');
  s += A(X0, Y0 + 4, X0, 22, '', 8) + A(X0 - 4, Y0, X0 + 312, Y0, '', 8) + T(X0 - 40, 16, 'ϑ in °C', 'sm', 'start') + T(X0 + 310, Y0 + 18, 'Zeit (gleichmäßig heizen)', 'sm', 'end');
  s += PL([[x(0), y(-20)], [x(30), y(0)], [x(100), y(0)], [x(170), y(100)], [x(270), y(100)], [x(295), y(116)]], 'c-red thick');
  s += T(x(65), y(0) - 24, 'Schmelzen', 'sm') + T(x(65), y(0) - 9, 'fest + flüssig', 'sm') + T(x(220), y(100) - 10, 'Sieden', 'sm') + T(x(220), y(100) + 18, 'flüssig + gasförmig', 'sm') + T(x(150), y(48), 'Wasser', 'sm', 'start') + T(x(22), y(-12), 'Eis', 'sm', 'start');
  return fig(380, 226, 'Erhitzungskurve von Wasser', 'Erhitzungskurve von Eis: Beim Schmelzen (0 °C) und beim Sieden (100 °C) bleibt die Temperatur gleich, obwohl weiter geheizt wird. Die Wärme löst die Teilchen voneinander.', s);
};

/* ---------- Stoffe und Labor ---------- */
const laborgeraete = () => {
  let s = '';
  const lab = (x, y, t) => T(x, y, t, 'sm');
  s += tube(40, 20, 80, 16, 'f-water', 30) + lab(40, 122, 'Reagenzglas');
  s += becher(88, 45, 46, 55, 'f-water', 26) + [60, 70, 80].map(yy => L(90, yy, 98, yy, 'thin')).join('') + lab(111, 122, 'Becherglas');
  s += P('M176,30 V54 L158,96 Q156,100 161,100 H199 Q204,100 202,96 L184,54 V30') + L(172, 30, 188, 30) + lab(180, 122, 'Erlenmeyer-') + lab(180, 136, 'kolben');
  s += R(256, 22, 16, 72) + R(248, 94, 32, 6, 'f-metal') + P('M257,60 H271 V93 H257 Z', 'f-water nos') + [32, 44, 56, 68, 80].map(yy => L(272, yy, 266, yy, 'thin')).join('') + lab(264, 122, 'Mess-') + lab(264, 136, 'zylinder');
  s += P('M318,30 L338,58 V96 M362,30 L342,58 V96') + L(318, 30, 362, 30) + P('M323,34 L340,58 L357,34', 'thin dash') + lab(340, 122, 'Trichter');
  s += C(420, 70, 26, '') + R(414, 22, 12, 24, 'f-bg') + P('M396,78 Q420,96 444,78 A26 26 0 0 1 396,78 Z', 'f-water nos') + C(420, 70, 26) + lab(420, 122, 'Rundkolben');
  s += P('M22,182 Q50,214 78,182') + L(18, 182, 82, 182) + lab(50, 230, 'Porzellanschale');
  s += L(120, 214, 128, 176) + L(176, 214, 168, 176) + L(148, 214, 148, 178) + R(116, 172, 64, 5, 'f-metal') + [124, 134, 144, 154, 164, 174].map(xx => L(xx, 168, xx + 4, 172, 'thin c-mut')).join('') + lab(148, 230, 'Dreifuß mit Netz');
  s += P('M214,214 Q232,190 262,166 M226,214 Q236,188 258,162') + C(262, 166, 3, 'f-ink') + lab(238, 230, 'Tiegelzange');
  s += R(296, 180, 60, 5, 'f-metal', 2) + R(290, 178, 12, 9, 'f-metal', 2) + lab(324, 230, 'Spatel');
  s += E(410, 160, 9, 12, 'f-red') + R(406, 170, 8, 40) + P('M406,210 L410,222 L414,210') + lab(410, 240, 'Pipette');
  return fig(460, 248, 'Wichtige Laborgeräte', 'Wichtige Laborgeräte. Im Becherglas und Erlenmeyerkolben kann man erwärmen, mit dem Messzylinder genau abmessen. Heiße Geräte fasst man mit Tiegelzange oder Reagenzglashalter an.', s);
};
const brenner = () => {
  let s = '';
  // Brenner links
  s += R(60, 226, 90, 12, 'f-metal', 3) + R(96, 120, 18, 108, 'f-metal') + R(92, 186, 26, 16, 'f-iron', 2) + C(100, 194, 2.5, 'f-bg nos') + C(110, 194, 2.5, 'f-bg nos');
  s += R(30, 214, 66, 8, 'f-cold') + C(80, 232, 6, 'f-iron');
  s += flame(105, 120, 70, 'f-flb', 14) + flame(105, 120, 34, 'f-fli', 7);
  s += L(116, 160, 168, 150, 'thin c-mut') + T(172, 154, 'Brennerrohr', 'sm', 'start');
  s += L(119, 194, 168, 182, 'thin c-mut') + T(172, 186, 'Luftregulierung (Luftlöcher)', 'sm', 'start');
  s += L(80, 238, 168, 250, 'thin c-mut') + T(172, 254, 'Gasregulierung', 'sm', 'start');
  s += T(34, 208, 'Gas', 'sm', 'start') + T(105, 262, 'Fuß', 'sm');
  // zwei Flammen rechts
  s += R(323, 170, 14, 70, 'f-metal') + flame(330, 170, 92, 'f-flame', 18) + flame(330, 170, 50, 'f-sun nos', 8);
  s += R(453, 170, 14, 70, 'f-metal') + flame(460, 170, 76, 'f-flb', 15) + flame(460, 170, 36, 'f-fli', 7) + C(460, 128, 4, 'f-red nos') + L(464, 128, 488, 108, 'thin c-mut') + T(490, 104, 'heißeste', 'sm', 'start') + T(490, 118, 'Stelle', 'sm', 'start');
  s += T(330, 256, 'Luft zu: leuchtend,', 'sm') + T(330, 270, 'gelb, rußt, ≈ 1 000 °C', 'sm') + T(460, 256, 'Luft auf: rauschend,', 'sm') + T(460, 270, 'blau, ≈ 1 500 °C', 'sm');
  return fig(550, 280, 'Aufbau des Gasbrenners und seine Flammen', 'Links der Aufbau des Gasbrenners. Rechts die beiden Flammen: Ohne Luftzufuhr leuchtet die Flamme gelb und rußt (Sicherheitsflamme), mit Luftzufuhr rauscht sie blau. Am heißesten ist es knapp über dem hellen Innenkegel.', s);
};
const stoffBaum = () => {
  let s = box(185, 8, 90, 30, ['Stoffe']);
  s += L(230, 38, 120, 62) + L(230, 38, 340, 62);
  s += box(65, 62, 110, 30, ['Reinstoffe']) + box(285, 62, 110, 30, ['Gemische']);
  s += L(120, 92, 62, 118) + L(120, 92, 178, 118) + L(340, 92, 282, 118) + L(340, 92, 398, 118);
  s += box(8, 118, 108, 58, ['Elemente', 'Eisen, Schwefel,', 'Sauerstoff'], 'f-bg') + box(124, 118, 108, 58, ['Verbindungen', 'Wasser, Kochsalz,', 'Zucker'], 'f-bg');
  s += box(240, 118, 102, 74, ['homogen', 'Lösung,', 'Legierung,', 'Gasgemisch'], 'f-bg') + box(350, 118, 104, 92, ['heterogen', 'Gemenge,', 'Suspension,', 'Emulsion, Schaum,', 'Rauch, Nebel'], 'f-bg');
  return fig(462, 214, 'Einteilung der Stoffe', 'Reinstoffe haben feste Eigenschaften. Elemente lassen sich nicht zerlegen, Verbindungen schon. Gemische sind homogen (einheitlich) oder heterogen (Bestandteile erkennbar).', s);
};
const trennen = () => {
  let s = '';
  // Filtration
  s += L(40, 30, 40, 220, 'thick') + R(20, 216, 60, 6, 'f-metal') + L(40, 70, 70, 70) + C(84, 70, 15, 'thin');
  s += P('M60,60 L84,96 L108,60 Z', 'f-bg') + P('M66,64 L84,92 L102,64 Z', 'f-sand nos') + L(84, 96, 84, 130) + becher(64, 140, 42, 60, 'f-water', 22);
  s += T(116, 66, 'Filterpapier', 'sm', 'start') + T(116, 84, 'Rückstand (Sand)', 'sm', 'start') + T(112, 184, 'Filtrat', 'sm', 'start') + T(84, 238, 'Filtrieren', '');
  // Destillation
  s += C(260, 160, 28, 'f-water') + R(252, 108, 16, 26, 'f-bg') + L(260, 96, 260, 150, 'thin') + T(266, 100, 'Thermometer', 'sm', 'start') + flame(260, 214, 22, 'f-flb', 8) + R(240, 214, 40, 6, 'f-metal');
  s += P('M268,118 L400,168', 'thick') + P('M290,118 L392,156 L386,170 L284,132 Z', 'f-cold') + P('M268,118 L400,168', 'thick');
  s += A(300, 144, 300, 160, 'c-blue', 6) + A(372, 146, 372, 130, 'c-blue', 6) + T(330, 116, 'Kühler', 'sm');
  s += tube(404, 168, 50, 18, 'f-water', 14) + T(404, 236, 'Destillat', 'sm') + T(260, 238, 'Destillieren', '');
  return fig(460, 246, 'Filtrieren und Destillieren', 'Links Filtrieren: Der Sand bleibt im Filterpapier, das klare Filtrat läuft durch. Rechts Destillieren: Die Flüssigkeit mit der niedrigeren Siedetemperatur verdampft, der Dampf wird im Kühler wieder flüssig und aufgefangen.', s);
};
const chromatografie = () => {
  let s = '';
  const strip = (x, front, spots) => {
    let g = becher(x - 34, 50, 68, 150, 'f-glass', 0) + R(x - 32, 176, 64, 23, 'f-water nos') + R(x - 10, 30, 20, 165, 'f-bg') + L(x - 10, 166, x + 10, 166, 'thin');
    if (front) g += L(x - 10, front, x + 10, front, 'dash c-mut') + R(x - 9, front, 18, 175 - front, 'f-water nos') + R(x - 10, 30, 20, 165) + L(x - 10, 166, x + 10, 166, 'thin');
    spots.forEach(([y, c]) => { g += E(x, y, 5, 4, c + ' nos'); });
    return g;
  };
  s += strip(60, 0, [[166, 'f-ink']]) + strip(200, 110, [[132, 'f-part'], [148, 'f-sun']]) + strip(340, 50, [[64, 'f-sun'], [110, 'f-part'], [150, 'f-red']]);
  s += A(108, 110, 146, 110, 'c-mut', 9) + A(248, 110, 286, 110, 'c-mut', 9);
  s += T(60, 222, 'Start', 'sm') + T(200, 222, 'Laufmittel steigt', 'sm') + T(340, 222, 'Ende', 'sm');
  s += L(70, 166, 96, 150, 'thin c-mut') + T(98, 148, 'Startlinie', 'sm', 'start') + T(98, 162, '(Bleistift)', 'sm', 'start') + L(350, 50, 380, 38, 'thin c-mut') + T(382, 36, 'Front', 'sm', 'start') + L(60, 188, 100, 202, 'thin c-mut') + T(102, 206, 'Laufmittel', 'sm', 'start');
  return fig(430, 230, 'Papierchromatografie eines Filzstiftes', 'Chromatografie: Der Farbfleck liegt über dem Laufmittel. Das Laufmittel steigt im Papier auf und trägt die Farbstoffe verschieden weit mit – die schwarze Farbe zerfällt hier in gelb, blau und rot.', s);
};
const aggregat = () => {
  let s = '';
  const bx = [[10, 'fest'], [195, 'flüssig'], [380, 'gasförmig']];
  bx.forEach(([x, t]) => { s += R(x, 62, 110, 90, 'f-bg', 6) + T(x + 55, 172, t); });
  for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) s += C(24 + i * 20.5, 80 + j * 20, 8.5, 'f-part thin');
  [[208, 140], [227, 138], [246, 141], [266, 139], [286, 140], [218, 120], [237, 121], [258, 118], [278, 122], [210, 100], [230, 102], [251, 99], [273, 104], [294, 118]].forEach(([x, y]) => { s += C(x, y, 8.5, 'f-part thin'); });
  [[398, 84], [448, 76], [425, 118], [466, 132], [402, 138], [462, 100]].forEach(([x, y], i) => { s += C(x, y, 8.5, 'f-part thin') + A(x + 10, y, x + 21, y + (i % 2 ? -8 : 8), 'c-mut thin', 6); });
  s += A(140, 46, 175, 46, 'c-red', 8) + T(157, 38, 'Schmelzen', 'sm') + A(325, 46, 360, 46, 'c-red', 8) + T(342, 38, 'Verdampfen', 'sm');
  s += A(175, 186, 140, 186, 'c-blue', 8) + T(157, 202, 'Erstarren', 'sm') + A(360, 186, 325, 186, 'c-blue', 8) + T(342, 202, 'Kondensieren', 'sm');
  s += P('M65,58 Q250,-70 435,58', 'c-red dash') + G('c-red', head(400, 30, 435, 58, 9)) + T(250, 30, 'Sublimieren', 'sm');
  s += P('M435,182 Q250,300 65,182', 'c-blue dash') + G('c-blue', head(100, 206, 65, 182, 9)) + T(250, 226, 'Resublimieren', 'sm');
  s = `<g transform="translate(0,18)">${s}</g>`;
  return fig(500, 266, 'Aggregatzustände im Teilchenmodell', 'Fest: Teilchen regelmäßig und dicht, schwingen am Platz. Flüssig: dicht, aber verschiebbar. Gasförmig: weit entfernt, schnell und frei. Rot: Energie wird zugeführt, blau: Energie wird abgegeben.', s);
};

/* ---------- Metalle und Atombau ---------- */
const atomBau = () => {
  let s = atomShells(120, 115, [2, 1], 22, 30, '', 5);
  [[-7, -6, 'p'], [6, -7, 'n'], [-8, 6, 'n'], [7, 5, 'p'], [0, 0, 'p'], [0, -12, 'n'], [1, 12, 'n']].forEach(([dx, dy, t]) => { s += C(120 + dx, 115 + dy, 6.5, (t === 'p' ? 'f-red' : 'f-metal') + ' thin'); });
  s += L(142, 104, 250, 60, 'thin c-mut') + T(254, 54, 'Atomkern:', '', 'start') + T(254, 72, '3 Protonen p⁺ (rot), 4 Neutronen n', 'sm', 'start');
  s += L(205, 115, 250, 132, 'thin c-mut') + T(254, 130, 'Atomhülle:', '', 'start') + T(254, 148, '3 Elektronen e⁻ (blau)', 'sm', 'start') + T(254, 164, 'auf 2 Energieniveaus', 'sm', 'start');
  s += T(254, 200, 'Lithium: Ordnungszahl 3, Massenzahl 7', 'sm', 'start');
  return fig(460, 230, 'Bau eines Lithiumatoms', 'Bau eines Atoms am Beispiel Lithium (nicht maßstäblich – in Wirklichkeit ist der Kern etwa 100 000-mal kleiner als das Atom). Protonenzahl = Elektronenzahl, das Atom ist neutral.', s);
};
const niveaus = () => {
  let s = A(36, 210, 36, 20, '', 9) + T(44, 26, 'Energie', 'sm', 'start');
  const lv = [[196, 2, '1. Niveau: höchstens 2'], [136, 8, '2. Niveau: höchstens 8'], [76, 1, '3. Niveau (hier 1 = Valenzelektron)']];
  lv.forEach(([y, n, t]) => { s += L(60, y, 230, y, 'thick') + T(240, y + 5, t, 'sm', 'start'); for (let k = 0; k < n; k++) s += C(145 - (n - 1) * 9 + k * 18, y - 9, 5, 'f-el nos'); });
  return fig(460, 220, 'Energieniveauschema von Natrium', 'Energieniveauschema von Natrium (11 Elektronen): 2 – 8 – 1. Die Elektronen füllen die Niveaus von unten (energiearm) nach oben. Das eine Elektron außen ist das Valenzelektron.', s);
};
const pseDraw = (sel = '', colored = true) => {
  const cw = 50, ch = 42, x0 = 40, y0 = 40, cols = [1, 2, 13, 14, 15, 16, 17, 18], rom = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII'], fillOf = { M: 'f-metal', HM: 'f-sand', NM: 'f-earth', EG: 'f-cold' };
  let s = cols.map((g, i) => T(x0 + i * cw + cw / 2, y0 - 22, g, 'sm') + T(x0 + i * cw + cw / 2, y0 - 8, rom[i], 'sm')).join('') + [1, 2, 3, 4].map(p => T(x0 - 14, y0 + (p - 1) * ch + ch / 2 + 5, p, 'sm')).join('');
  for (const e of EL) {
    const ci = e.s === 'He' ? 7 : cols.indexOf(e.g), x = x0 + ci * cw, y = y0 + (e.p - 1) * ch;
    s += R(x, y, cw, ch, colored ? fillOf[e.k] : 'f-bg', 0) + T(x + cw / 2, y + 26, e.s) + T(x + 5, y + 12, e.z, 'sm', 'start');
    if (e.s === sel) s += G('c-red', R(x + 2, y + 2, cw - 4, ch - 4, 'thick'));
  }
  return s;
};
const pseFig = () => {
  let s = pseDraw('', true) + T(2, 12, 'Gruppe', 'sm', 'start') + T(2, 222, 'Periode', 'sm', 'start');
  [['f-metal', 'Metall'], ['f-sand', 'Halbmetall'], ['f-earth', 'Nichtmetall'], ['f-cold', 'Edelgas']].forEach(([c, t], i) => { s += R(40 + i * 104, 236, 14, 14, c) + T(60 + i * 104, 248, t, 'sm', 'start'); });
  return fig(460, 258, 'Hauptgruppen des Periodensystems', 'Ausschnitt aus dem Periodensystem: Hauptgruppen der Perioden 1 bis 4 (Gruppe 1, 2 und 13 bis 18, darunter die römische Zählung). Kleine Zahl = Ordnungszahl.', s);
};
const metallgitterSvg = () => {
  let s = '';
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = 40 + i * 50, y = 40 + j * 46; s += C(x, y, 16, 'f-aMe thin') + T(x, y + 5, '+', ''); }
  [[64, 30], [112, 62], [160, 26], [210, 64], [258, 30], [66, 108], [138, 84], [186, 112], [236, 88], [282, 112], [90, 152], [140, 126], [212, 154], [262, 130], [40, 132], [164, 172], [114, 176], [296, 70]].forEach(([x, y]) => { s += C(x, y, 4, 'f-el nos'); });
  return s;
};
const metallgitter = () => fig(440, 210, 'Metallgitter mit Elektronengas', 'Metallbindung: Positive Atomrümpfe sitzen regelmäßig im Metallgitter, die abgegebenen Valenzelektronen bewegen sich frei dazwischen (Elektronengas) und halten alles zusammen.', metallgitterSvg() + T(330, 60, 'Atomrumpf (positiv)', 'sm', 'start') + L(326, 56, 306, 46, 'thin c-mut') + T(330, 130, 'frei bewegliches', 'sm', 'start') + T(330, 145, 'Elektron', 'sm', 'start') + L(326, 132, 286, 114, 'thin c-mut'));
// Schichten verschieben: Metall bleibt zusammen, Salz bricht
const schicht = (x, y, salz, shift, broke) => {
  let s = '';
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4; i++) {
    const sx = x + i * 34 + (r === 0 ? shift : 0), sy = y + r * 32, plus = !salz || (i + r) % 2 === 0;
    s += C(sx, sy, 13, (salz ? (plus ? 'f-aNa' : 'f-aCl') : 'f-aMe') + ' thin') + T(sx, sy + 5, plus ? '+' : '−', 'sm');
  }
  if (!salz) [[x + 17, y + 16], [x + 51, y + 14], [x + 85, y + 18], [x + 34, y + 48], [x + 68, y + 46], [x + 100, y + 50]].forEach(([a, b]) => { s += C(a + (b < y + 30 ? shift / 2 : 0), b, 3.5, 'f-el nos'); });
  if (broke) s += P(`M${x - 18},${y + 16} l12,-4 l10,6 l12,-5 l10,6 l12,-6 l10,5 l12,-5 l10,6 l12,-4 l12,4`, 'c-red thick');
  return s;
};
const verformen = () => fig(440, 150, 'Metall lässt sich verformen', 'Wirkt eine Kraft, gleiten die Schichten der Atomrümpfe aneinander vorbei. Das Elektronengas hält sie dabei zusammen – das Metall verformt sich, statt zu brechen.', schicht(30, 40, false, 0) + A(178, 72, 238, 72, 'c-red thick', 11) + T(208, 62, 'Kraft', 'sm') + schicht(270, 40, false, 34) + T(80, 140, 'vorher', 'sm') + T(330, 140, 'Schichten verschoben – hält', 'sm'));
const sproedeSvg = () => schicht(30, 30, false, 0) + A(178, 62, 228, 62, 'c-red', 10) + schicht(260, 30, false, 34) + T(424, 40, 'Metall:', 'sm', 'start') + T(424, 56, 'verformt sich', 'sm', 'start')
  + schicht(30, 150, true, 0) + A(178, 182, 228, 182, 'c-red', 10) + schicht(260, 150, true, 34, true) + T(424, 160, 'Salz: gleiche', 'sm', 'start') + T(424, 176, 'Ladungen stoßen', 'sm', 'start') + T(424, 192, 'sich ab → Bruch', 'sm', 'start');
const sproede = () => fig(540, 250, 'Metall verformbar, Salz spröde', 'Oben: Im Metall gleiten Schichten, das Elektronengas hält sie zusammen. Unten: Im Salzkristall stehen sich nach dem Verschieben gleich geladene Ionen gegenüber, stoßen sich ab – der Kristall bricht.', sproedeSvg());

/* ---------- Luft und Verbrennung ---------- */
const luftKreis = () => {
  let s = wedge(120, 115, 92, 0, 280.8, 'f-cold') + wedge(120, 115, 92, 280.8, 356.4, 'f-hot') + wedge(120, 115, 92, 356.4, 360, 'f-gas2');
  s += T(105, 140, 'Stickstoff', '') + T(105, 158, '78 %', '') + T(150, 66, '21 %', 'sm');
  s += L(172, 50, 236, 50, 'thin c-mut') + T(240, 54, 'Sauerstoff 21 %', '', 'start') + L(122, 24, 236, 90, 'thin c-mut') + T(240, 94, 'Argon 0,93 %', 'sm', 'start') + T(240, 110, 'Kohlenstoffdioxid 0,04 %', 'sm', 'start') + T(240, 126, 'Spuren: Neon, Helium, …', 'sm', 'start');
  s += T(240, 170, 'dazu Wasserdampf (wechselnd)', 'sm', 'start');
  return fig(440, 220, 'Zusammensetzung der Luft', 'Zusammensetzung trockener Luft (Volumenanteile). Fast vier Fünftel sind Stickstoff, ein Fünftel Sauerstoff – der Rest ist zusammen nicht einmal 1 %.', s);
};
const molekuele = () => {
  let s = '';
  const m = (x, parts, f, st) => { parts.forEach(([dx, dy, r, c]) => { s += C(x + dx, 70 + dy, r, c + ' thin'); }); s += T(x, 130, f) + T(x, 150, st, 'sm'); };
  m(45, [[-11, 0, 15, 'f-aO'], [11, 0, 15, 'f-aO']], 'O₂', 'O=O');
  m(135, [[-11, 0, 15, 'f-aN'], [11, 0, 15, 'f-aN']], 'N₂', 'N≡N');
  m(245, [[-27, 0, 15, 'f-aO'], [27, 0, 15, 'f-aO'], [0, 0, 16, 'f-aC']], 'CO₂', 'O=C=O');
  m(355, [[0, -6, 16, 'f-aO'], [-17, 12, 10, 'f-aH'], [17, 12, 10, 'f-aH']], 'H₂O', 'H–O–H (gewinkelt)');
  m(440, [[-7, 0, 10, 'f-aH'], [7, 0, 10, 'f-aH']], 'H₂', 'H–H');
  s += [['f-aO', 'O'], ['f-aN', 'N'], ['f-aC', 'C'], ['f-aH', 'H']].map(([c, t], i) => C(150 + i * 60, 178, 7, c + ' thin') + T(162 + i * 60, 183, t, 'sm', 'start')).join('');
  return fig(480, 194, 'Kugelmodelle wichtiger Moleküle', 'Kugelmodelle: Sauerstoff, Stickstoff und Wasserstoff bilden zweiatomige Moleküle. CO₂ ist gestreckt, H₂O gewinkelt. Darunter die Strichformel: Jeder Strich ist ein gemeinsames Elektronenpaar.', s);
};
const brandSvg = () => {
  let s = PG([[225, 26], [345, 196], [105, 196]], 'f-tint') + flame(225, 164, 70, 'f-flame', 18) + flame(225, 164, 34, 'f-sun nos', 8);
  s += T(225, 216, 'brennbarer Stoff') + T(150, 100, 'Sauerstoff', '', 'end') + T(300, 100, 'Zündtemperatur', '', 'start');
  s += T(225, 236, 'löschen: Brennstoff entziehen', 'sm c-blue') + T(150, 118, 'löschen: ersticken', 'sm c-blue', 'end') + T(300, 118, 'löschen: kühlen', 'sm c-blue', 'start');
  return s;
};
const branddreieck = () => fig(450, 246, 'Branddreieck', 'Branddreieck: Feuer braucht brennbaren Stoff, Sauerstoff und die Zündtemperatur. Wer eine Seite wegnimmt, löscht das Feuer.', brandSvg());
const gleichungLesen = () => {
  let s = T(40, 40, '2', 'c-red') + T(64, 40, 'Mg') + T(94, 40, '+') + T(120, 40, 'O') + T(132, 47, '2', 'sm c-blue') + T(160, 40, '→') + T(190, 40, '2', 'c-red') + T(222, 40, 'MgO');
  s += L(40, 48, 40, 62, 'thin c-red') + T(22, 76, 'Koeffizient: 2 Teilchen', 'sm c-red', 'start') + L(134, 52, 196, 64, 'thin c-blue') + T(198, 76, 'Index: 2 Atome im Molekül', 'sm c-blue', 'start');
  const mg = (x, y) => C(x, y, 13, 'f-aMe thin') + T(x, y + 4, 'Mg', 'sm');
  const o = (x, y) => C(x, y, 11, 'f-aO thin') + T(x, y + 4, 'O', 'sm');
  s += mg(40, 130) + mg(40, 162) + T(70, 152, '+') + o(98, 146) + o(118, 146) + A(150, 146, 190, 146, '', 9) + mg(222, 130) + o(244, 130) + mg(222, 166) + o(244, 166);
  s += T(80, 196, 'links: 2 Mg, 2 O', 'sm') + T(234, 196, 'rechts: 2 Mg, 2 O', 'sm') + T(380, 140, 'Atome werden', 'sm') + T(380, 156, 'nur umgruppiert', 'sm');
  return fig(460, 206, 'Koeffizient und Index in einer Reaktionsgleichung', 'Die große Zahl vor der Formel (Koeffizient) zählt Teilchen, die kleine tiefgestellte Zahl (Index) die Atome in einem Teilchen. Links und rechts stehen gleich viele Atome jeder Sorte.', s);
};
const waageKolben = () => {
  const st = (x, txt, inside) => R(x - 60, 190, 120, 24, 'f-metal', 4) + R(x - 34, 196, 68, 13, 'f-bg', 2) + T(x, 207, txt, 'sm') + C(x, 152, 34, 'f-glass') + R(x - 8, 98, 16, 22, 'f-glass') + E(x, 92, 14, 12, 'f-red') + inside;
  let s = st(100, '152,4 g', P('M82,166 q6,-10 12,0 q6,-10 12,0 q6,-10 12,0', 'c-mut')) + st(340, '152,4 g', E(340, 170, 18, 6, 'f-iron nos'));
  s += A(170, 150, 270, 150, 'c-red', 10) + T(220, 140, 'zünden', 'sm') + T(100, 238, 'Stahlwolle + Luft', 'sm') + T(340, 238, 'Eisenoxid + Restluft', 'sm');
  return fig(440, 246, 'Erhaltung der Masse im geschlossenen Kolben', 'Im geschlossenen Kolben (Luftballon als Verschluss) verbrennt Stahlwolle. Die Waage zeigt vorher und nachher dieselbe Masse: Kein Atom geht verloren, keines kommt hinzu.', s);
};

/* ---------- Wasser ---------- */
const hofmannSvg = () => {
  let s = P('M80,40 V200 H240 V40', 'f-water') + P('M80,40 V200 H240 V40');
  s += R(80, 40, 30, 70, 'f-gas nos') + R(210, 40, 30, 35, 'f-gas nos') + R(80, 40, 30, 160) + R(210, 40, 30, 160) + R(110, 120, 100, 80, 'f-water nos') + L(110, 120, 110, 200) + L(210, 120, 210, 200);
  s += R(145, 20, 30, 100, 'f-water') + E(160, 18, 24, 10, 'f-glass');
  s += R(90, 180, 10, 26, 'f-iron') + R(220, 180, 10, 26, 'f-iron') + L(95, 206, 95, 240) + L(225, 206, 225, 240) + L(95, 240, 150, 240) + L(170, 240, 225, 240) + L(150, 228, 150, 252) + L(158, 234, 158, 246, 'thick');
  s += T(140, 238, '−', '', 'end') + T(168, 238, '+', '', 'start');
  s += T(70, 70, 'Wasserstoff', 'sm', 'end') + T(70, 86, '2 Teile', 'sm', 'end') + T(250, 56, 'Sauerstoff', 'sm', 'start') + T(250, 72, '1 Teil', 'sm', 'start') + T(70, 196, 'Minuspol', 'sm', 'end') + T(250, 196, 'Pluspol', 'sm', 'start');
  return s;
};
const hofmann = () => fig(340, 260, 'Wasserzerlegung im Hofmann-Apparat', 'Wasserzerlegung durch elektrischen Strom: Am Minuspol entsteht doppelt so viel Wasserstoff wie Sauerstoff am Pluspol – das Volumenverhältnis 2 : 1 passt zur Formel H₂O.', hofmannSvg());
const knallgas = () => {
  let s = `<g transform="rotate(180 100 85)">${tube(100, 40, 90, 22)}</g>` + flame(100, 172, 40, 'f-flame', 10) + R(90, 172, 20, 40, 'f-metal');
  s += T(140, 60, 'Öffnung nach unten', 'sm', 'start') + T(140, 76, 'an die Flamme halten', 'sm', 'start') + T(140, 120, 'Pfeifen / Knall: Knallgas', 'sm', 'start') + T(140, 138, 'leises Plopp: reiner Wasserstoff', 'sm', 'start');
  return fig(400, 220, 'Knallgasprobe', 'Knallgasprobe: Wasserstoff ist leichter als Luft, darum hält man das Reagenzglas mit der Öffnung nach unten an die Flamme.', s);
};
const dipolSvg = () => {
  let s = C(48, 90, 16, 'f-aH thin') + C(72, 90, 16, 'f-aH thin') + C(60, 84, 2.5, 'f-el nos') + C(60, 96, 2.5, 'f-el nos') + T(60, 140, 'H₂: unpolar', 'sm');
  s += C(210, 80, 22, 'f-aO thin') + C(184, 108, 14, 'f-aH thin') + C(236, 108, 14, 'f-aH thin') + T(210, 58, 'δ−', 'c-blue') + T(170, 132, 'δ+', 'c-red') + T(250, 132, 'δ+', 'c-red') + T(210, 160, 'H₂O: Dipol', 'sm');
  s += C(340, 90, 16, 'f-aO thin') + C(372, 90, 17, 'f-aC thin') + C(404, 90, 16, 'f-aO thin') + T(340, 66, 'δ−', 'c-blue') + T(372, 66, 'δ+', 'c-red') + T(404, 66, 'δ−', 'c-blue') + T(372, 140, 'CO₂: gestreckt,', 'sm') + T(372, 156, 'kein Dipol', 'sm');
  return s;
};
const dipolFig = () => fig(440, 170, 'Unpolare und polare Moleküle', 'H₂: Beide Atome ziehen gleich stark – unpolar. H₂O: Sauerstoff zieht die Elektronen stärker an, das gewinkelte Molekül hat eine negative und eine positive Seite (Dipol). CO₂ hat polare Bindungen, ist aber gestreckt – die Ladungen heben sich auf.', dipolSvg());
const ediag = (x0, y0, w, h, exo, lab) => {
  const e1 = exo ? y0 - .62 * h : y0 - .28 * h, e2 = exo ? y0 - .28 * h : y0 - .62 * h, pk = y0 - .92 * h;
  let s = A(x0, y0, x0, y0 - h - 6, '', 8) + A(x0, y0, x0 + w + 6, y0, '', 8) + T(x0 + 4, y0 - h - 10, 'Energie', 'sm', 'start') + T(x0 + w, y0 + 16, 'Reaktionsverlauf', 'sm', 'end');
  s += P(`M${x0 + 8},${e1} H${x0 + .28 * w} C${x0 + .4 * w},${e1} ${x0 + .4 * w},${pk} ${x0 + .5 * w},${pk} C${x0 + .6 * w},${pk} ${x0 + .6 * w},${e2} ${x0 + .72 * w},${e2} H${x0 + w - 6}`, 'c-red thick');
  s += T(x0 + 12, e1 - 8, 'Edukte', 'sm', 'start') + T(x0 + w - 30, exo ? e2 + 16 : e2 - 8, 'Produkte', 'sm', 'end');
  s += L(x0 + .72 * w, e1, x0 + w - 6, e1, 'dash c-mut') + A(x0 + w - 18, e1, x0 + w - 18, e2, 'c-blue', 7);
  if (lab) s += T(x0 + w - 24, (e1 + e2) / 2 + 4, exo ? 'Q < 0' : 'Q > 0', 'sm c-blue', 'end') + A(x0 + .3 * w, e1, x0 + .3 * w, pk + 2, 'c-mut', 6) + T(x0 + .3 * w - 4, (e1 + pk) / 2, 'E', 'sm', 'end');
  return s;
};
const energieDiagramme = () => fig(460, 218, 'Energiediagramme exotherm und endotherm', 'Links exotherm: Die Produkte liegen tiefer, die Energiedifferenz wird frei (Q<sub>p</sub> &lt; 0). Rechts endotherm: Die Produkte liegen höher, Energie muss zugeführt werden (Q<sub>p</sub> &gt; 0). Der Hügel ist die Aktivierungsenergie E.', ediag(30, 196, 180, 140, true, true) + ediag(260, 196, 180, 140, false, true) + T(150, 22, 'exotherm', '') + T(380, 22, 'endotherm', ''));
const ionenbildung = () => {
  let s = atomShells(52, 62, [2, 8, 1], 9, 12, 'Na', 2.4) + T(52, 124, 'Na-Atom: 11 e⁻', 'sm') + A(110, 62, 150, 62, '', 9) + atomShells(205, 62, [2, 8], 9, 12, 'Na', 2.4) + T(205, 124, 'Na⁺: 10 e⁻', 'sm') + T(262, 67, '+', '') + C(290, 62, 4, 'f-el nos') + T(304, 67, 'e⁻', 'sm', 'start') + T(345, 52, 'gibt 1 e⁻ ab', 'sm', 'start') + T(345, 68, '→ wie Neon', 'sm', 'start');
  s += atomShells(52, 186, [2, 8, 7], 9, 12, 'Cl', 2.4) + T(110, 191, '+', '') + C(124, 186, 4, 'f-el nos') + A(136, 186, 164, 186, '', 9) + atomShells(215, 186, [2, 8, 8], 9, 12, 'Cl', 2.4) + T(215, 248, 'Cl⁻: 18 e⁻', 'sm') + T(52, 248, 'Cl-Atom: 17 e⁻', 'sm') + T(345, 176, 'nimmt 1 e⁻ auf', 'sm', 'start') + T(345, 192, '→ wie Argon', 'sm', 'start');
  return fig(460, 258, 'Bildung von Natrium- und Chlorid-Ionen', 'Natrium gibt sein Valenzelektron ab und wird zum Na⁺-Ion. Chlor nimmt ein Elektron auf und wird zum Cl⁻-Ion. Beide haben danach 8 Elektronen außen (Edelgaskonfiguration). Die Protonenzahl im Kern ändert sich nicht.', s);
};
const wassM = (x, y, a, s = 1) => { const ox = x, oy = y, h1 = [x + 10 * s * Math.cos(a + .9), y + 10 * s * Math.sin(a + .9)], h2 = [x + 10 * s * Math.cos(a - .9), y + 10 * s * Math.sin(a - .9)]; return C(h1[0], h1[1], 4.5 * s, 'f-aH thin') + C(h2[0], h2[1], 4.5 * s, 'f-aH thin') + C(ox, oy, 7 * s, 'f-aO thin'); };
const hydratation = () => {
  let s = becher(10, 30, 420, 180, 'f-water', 170);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { const na = (i + j) % 2 === 0, x = 40 + i * 26, y = 132 + j * 26; s += C(x, y, na ? 9 : 12, (na ? 'f-aNa' : 'f-aCl') + ' thin'); }
  s += T(80, 228, 'Kochsalzkristall', 'sm');
  const ion = (x, y, na) => { let g = ''; for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3, d = na ? 26 : 30, wx = x + d * Math.cos(a), wy = y + d * Math.sin(a); g += wassM(wx, wy, na ? a : a + Math.PI); } return g + C(x, y, na ? 11 : 14, (na ? 'f-aNa' : 'f-aCl') + ' thin') + T(x, y + 4, na ? 'Na⁺' : 'Cl⁻', 'sm'); };
  s += ion(230, 112, true) + ion(350, 140, false) + A(140, 150, 180, 130, 'c-mut', 8);
  s += T(230, 50, 'O-Seite zum Na⁺', 'sm') + T(350, 198, 'H-Seiten zum Cl⁻', 'sm');
  return fig(440, 236, 'Kochsalz löst sich in Wasser', 'Wassermoleküle (rot O, weiß H) ziehen die Ionen aus dem Gitter: Die negative O-Seite zeigt zum Na⁺, die positiven H-Seiten zeigen zum Cl⁻. Jedes Ion ist dann von einer Hülle aus Wassermolekülen umgeben und frei beweglich.', s);
};

/* ---------- Säuren und Basen ---------- */
const dissoziation = (base) => {
  let s = becher(30, 40, 200, 150, base ? 'f-base' : 'f-acid', 140);
  const pts = [[60, 80], [110, 70], [170, 90], [200, 140], [80, 150], [140, 130], [60, 120], [120, 170], [180, 170], [100, 110], [150, 60], [200, 100]];
  pts.forEach(([x, y], i) => {
    if (base) s += i % 2 ? C(x, y, 8, 'f-aNa thin') + T(x, y + 4, '+', 'sm') : C(x - 4, y, 7, 'f-aO thin') + C(x + 5, y - 3, 4.5, 'f-aH thin') + T(x - 4, y + 18, '−', 'sm');
    else s += i % 2 ? C(x, y, 5, 'f-aH thin') + T(x + 8, y - 4, '+', 'sm', 'start') : C(x, y, 10, 'f-aCl thin') + T(x, y + 4, '−', 'sm');
  });
  s += base ? T(250, 70, 'NaOH → Na⁺ + OH⁻', '', 'start') + C(258, 104, 8, 'f-aNa thin') + T(272, 108, 'Natrium-Ion Na⁺', 'sm', 'start') + C(254, 134, 7, 'f-aO thin') + C(263, 131, 4.5, 'f-aH thin') + T(272, 138, 'Hydroxid-Ion OH⁻', 'sm', 'start') + T(250, 176, 'Indikator: blau → basisch', 'sm', 'start')
    : T(250, 70, 'HCl → H⁺ + Cl⁻', '', 'start') + C(258, 104, 5, 'f-aH thin') + T(272, 108, 'Wasserstoff-Ion H⁺', 'sm', 'start') + C(258, 134, 10, 'f-aCl thin') + T(272, 138, 'Chlorid-Ion Cl⁻', 'sm', 'start') + T(250, 176, 'Indikator: rot → sauer', 'sm', 'start');
  return s;
};
const dissS = () => fig(440, 200, 'Salzsäure in Ionen', 'In Wasser zerfällt Chlorwasserstoff in Wasserstoff-Ionen und Chlorid-Ionen (Dissoziation). Die H⁺-Ionen machen die Lösung sauer. (Wassermoleküle nicht gezeichnet.)', dissoziation(false));
const dissB = () => fig(440, 200, 'Natronlauge in Ionen', 'Natriumhydroxid zerfällt in Wasser in Natrium-Ionen und Hydroxid-Ionen. Die OH⁻-Ionen machen die Lösung basisch.', dissoziation(true));
const indikatorTafel = () => {
  const rows = [['Universal-', 'indikator', ['#dc2626', '#22c55e', '#2563eb']], ['Lackmus', '', ['#dc2626', '#8b5cf6', '#2563eb']], ['Phenol-', 'phthalein', ['#f8fafc', '#f8fafc', '#ec4899']], ['Rotkohl-', 'saft', ['#e11d48', '#7c3aed', '#16a34a']]];
  // je Indikator eine Gruppe aus drei Reagenzgläsern: sauer, neutral, basisch
  let s = '';
  rows.forEach(([a, b, cols], c) => { const x = 110 + c * 92; s += T(x, 20, a, 'sm') + T(x, 34, b, 'sm'); cols.forEach((hx, i) => { s += tube(x - 26 + i * 26, 46, 80, 16, '', 50, hx); }); });
  s += T(20, 150, 'je Indikator:', 'sm', 'start') + T(20, 166, 'sauer · neutral · basisch', 'sm', 'start');
  return fig(470, 176, 'Farben von Indikatoren', 'Farben wichtiger Indikatoren – in jeder Gruppe von links nach rechts: saure, neutrale, basische Lösung. Phenolphthalein bleibt in saurer und neutraler Lösung farblos.', s);
};
const saurerRegen = () => {
  let s = R(30, 120, 34, 100, 'f-brick') + R(36, 100, 22, 22, 'f-brick') + P('M47,98 q-10,-20 6,-34 q14,-14 4,-34', 'c-mut') + T(46, 238, 'Kraftwerk', 'sm');
  s += R(90, 196, 56, 18, 'f-metal', 5) + C(104, 216, 7, 'f-iron') + C(134, 216, 7, 'f-iron') + P('M90,206 q-12,-6 -20,-18', 'c-mut') + T(118, 238, 'Verkehr', 'sm');
  s += T(70, 28, 'SO₂, NOₓ', 'c-red', 'start') + A(80, 40, 170, 50, 'c-mut', 9);
  s += P('M180,60 q10,-30 40,-24 q16,-20 46,-6 q28,-4 30,22 q10,24 -20,26 h-80 q-26,-2 -16,-18 Z', 'f-exh') + T(240, 54, '+ Wasser → Säuren', 'sm');
  for (let i = 0; i < 9; i++) s += L(196 + i * 14, 88, 190 + i * 14, 104, 'c-blue thin');
  s += L(170, 220, 430, 220, 'thick') + L(200, 220, 200, 160) + L(200, 176, 190, 166) + L(200, 186, 212, 174) + T(200, 238, 'Wald', 'sm');
  s += E(290, 222, 40, 8, 'f-water') + T(290, 246, 'See versauert', 'sm') + R(370, 160, 38, 60, 'f-sand') + PG([[364, 160], [389, 140], [414, 160]], 'f-sand') + T(389, 238, 'Kalkstein verwittert', 'sm');
  return fig(450, 252, 'Entstehung und Folgen des sauren Regens', 'Saurer Regen: Schwefeldioxid und Stickstoffoxide aus Kraftwerken und Verkehr bilden mit Wasser Säuren. Folgen: geschädigte Wälder, versauerte Seen, verwitternde Bauwerke aus Kalkstein und Marmor.', s);
};
const phDraw = (mark = null, beispiele = true) => {
  let s = '';
  for (let p = 0; p <= 14; p++) s += `<rect x="${20 + p * 28}" y="70" width="28" height="30" class="thin" style="fill:${UI[p]}"/>` + T(34 + p * 28, 118, p, 'sm');
  s += T(104, 138, 'sauer', '') + T(230, 138, 'neutral', '') + T(356, 138, 'basisch', '') + A(200, 150, 30, 150, 'c-red', 8) + A(262, 150, 432, 150, 'c-blue', 8) + T(116, 162, 'immer saurer', 'sm') + T(346, 162, 'immer basischer', 'sm');
  if (beispiele) [['Magensaft', 1.5, 20], ['Essig', 3, 44], ['Milch', 6.5, 20], ['Blut', 7.4, 44], ['Seife', 10, 20], ['Abflussreiniger', 13.5, 44, 'end']].forEach(([t, p, y, an]) => { const x = 34 + p * 28; s += L(x, y + 6, x, 70, 'thin c-mut') + T(an ? x + 6 : x, y, t, 'sm', an || 'middle'); });
  if (mark !== null) { const x = 34 + mark * 28; s += A(x, 30, x, 68, 'c-red thick', 11) + T(x, 24, 'pH ?', 'sm'); }
  return s;
};
const phSkala = () => fig(460, 172, 'pH-Skala mit Beispielen', 'Die pH-Skala mit den Farben des Universalindikators: unter 7 sauer, 7 neutral, über 7 basisch. Je weiter von 7 entfernt, desto stärker sauer oder basisch.', phDraw(null, true));
const mgVersuch = () => {
  let s = L(30, 60, 90, 100, 'thick') + C(28, 58, 6, 'f-sun nos');
  for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5; s += L(28 + 10 * Math.cos(a), 58 + 10 * Math.sin(a), 28 + 20 * Math.cos(a), 58 + 20 * Math.sin(a), 'c-ray'); }
  s += T(64, 140, 'Magnesium verbrennt', 'sm') + T(64, 156, '→ weißes Magnesiumoxid', 'sm');
  s += A(128, 90, 160, 90, 'c-mut', 9) + tube(200, 40, 90, 20, 'f-water', 46) + E(200, 124, 6, 3, 'f-milk') + T(200, 156, 'in Wasser geben,', 'sm') + T(200, 172, 'schütteln', 'sm');
  s += A(238, 90, 270, 90, 'c-mut', 9) + tube(310, 40, 90, 20, 'f-pink', 46) + P('M300,20 L310,32 L320,20', 'thin') + T(330, 30, 'Phenolphthalein', 'sm', 'start') + T(310, 156, 'pink: basisch!', 'sm') + T(310, 172, 'Mg(OH)₂-Lösung', 'sm');
  return fig(440, 182, 'Magnesiumhydroxid-Lösung herstellen', 'Pflichtversuch: Magnesiumoxid aus verbranntem Magnesium wird in Wasser gegeben. Phenolphthalein färbt sich pink – es ist eine basische Lösung entstanden: MgO + H₂O → Mg(OH)₂.', s);
};

/* ---------- Neutralisation und Salze ---------- */
const neutralFig = () => {
  let s = '';
  [['f-base', 'basisch'], ['f-neut', 'neutral (pH 7)'], ['f-acid', 'zu viel Säure']].forEach(([c, t], i) => { const x = 30 + i * 140; s += becher(x, 70, 80, 80, c, 60) + T(x + 40, 172, t, 'sm'); if (i < 2) s += R(x + 34, 10, 12, 40, 'f-bg') + E(x + 40, 8, 9, 7, 'f-red') + P(`M${x + 34},50 L${x + 40},60 L${x + 46},50`) + C(x + 40, 66, 2.5, 'f-acid'); });
  s += A(118, 110, 162, 110, 'c-mut', 8) + A(258, 110, 302, 110, 'c-mut', 8) + T(50, 32, 'Salzsäure', 'sm', 'end');
  s += C(70, 214, 5, 'f-aH thin') + T(84, 219, '+', '') + C(104, 214, 7, 'f-aO thin') + C(113, 211, 4.5, 'f-aH thin') + A(132, 214, 168, 214, '', 8) + C(196, 210, 8, 'f-aO thin') + C(186, 220, 5, 'f-aH thin') + C(206, 220, 5, 'f-aH thin');
  s += T(230, 219, 'H⁺ + OH⁻ → H₂O', '', 'start');
  return fig(440, 236, 'Neutralisation mit Universalindikator', 'Zu Natronlauge mit Universalindikator (blau) tropft Salzsäure. Bei Grün ist die Lösung neutral: Alle OH⁻-Ionen haben mit H⁺-Ionen zu Wasser reagiert. Ein Tropfen mehr macht die Lösung sauer.', s);
};
const naclSvg = () => {
  const pts = [];
  for (let k = 2; k >= 0; k--) for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) pts.push([i, j, k]);
  const X = ([i, , k]) => 50 + i * 66 + k * 34, Y = ([, j, k]) => 222 - j * 66 - k * 28;
  let s = '';
  for (let k = 0; k < 3; k++) for (let j = 0; j < 3; j++) { s += L(X([0, j, k]), Y([0, j, k]), X([2, j, k]), Y([2, j, k]), 'thin c-mut'); s += L(X([j, 0, k]), Y([j, 0, k]), X([j, 2, k]), Y([j, 2, k]), 'thin c-mut'); s += L(X([j, k, 0]), Y([j, k, 0]), X([j, k, 2]), Y([j, k, 2]), 'thin c-mut'); }
  for (const p of pts) { const na = (p[0] + p[1] + p[2]) % 2 === 0; s += C(X(p), Y(p), na ? 10 : 15, (na ? 'f-aNa' : 'f-aCl') + ' thin'); }
  return s;
};
const naclGitter = () => fig(420, 244, 'Ionengitter von Natriumchlorid', 'Ionengitter von Natriumchlorid: kleine Natrium-Ionen (violett) und größere Chlorid-Ionen (grün) wechseln sich in alle drei Richtungen ab. Jedes Ion ist von sechs entgegengesetzt geladenen Ionen umgeben.', naclSvg() + C(352, 60, 10, 'f-aNa thin') + T(368, 65, 'Na⁺', 'sm', 'start') + C(352, 92, 15, 'f-aCl thin') + T(372, 97, 'Cl⁻', 'sm', 'start'));

/* ---------- Systematik ---------- */
const reiheSvg = () => {
  let s = box(10, 20, 96, 40, ['Nichtmetall', 'C, S'], 'f-earth') + box(140, 20, 120, 40, ['Nichtmetalloxid', 'CO₂, SO₂']) + box(294, 20, 112, 40, ['Säure', 'H₂CO₃']);
  s += box(10, 130, 96, 40, ['Metall', 'Ca, Mg'], 'f-metal') + box(140, 130, 120, 40, ['Metalloxid', 'CaO, MgO']) + box(294, 130, 112, 40, ['Metallhydroxid', 'Ca(OH)₂']);
  s += A(106, 40, 138, 40, '', 8) + A(260, 40, 292, 40, '', 8) + A(106, 150, 138, 150, '', 8) + A(260, 150, 292, 150, '', 8);
  s += T(122, 76, '+ O₂', 'sm') + T(276, 76, '+ H₂O', 'sm') + T(122, 186, '+ O₂', 'sm') + T(276, 186, '+ H₂O', 'sm');
  s += A(380, 62, 420, 82, '', 8) + A(380, 128, 420, 108, '', 8) + box(414, 78, 60, 34, ['Salz'], 'f-sand') + T(444, 126, '+ Wasser', 'sm');
  return s;
};
const genReihen = () => fig(480, 196, 'Genetische Reihen', 'Genetische Reihen: Aus Nichtmetallen werden über Oxide Säuren, aus unedlen Metallen über Oxide Metallhydroxide. Reagieren Säure und Metallhydroxid, entsteht ein Salz.', reiheSvg());
const kalkKreis = () => {
  let s = box(150, 14, 120, 44, ['CaCO₃', 'Kalkstein'], 'f-sand') + box(290, 170, 120, 44, ['CaO', 'Branntkalk']) + box(10, 170, 120, 44, ['Ca(OH)₂', 'Löschkalk'], 'f-base');
  s += A(272, 50, 336, 166, 'c-red', 10) + T(318, 96, 'brennen', 'sm', 'start') + T(318, 112, '≈ 900 °C, − CO₂', 'sm', 'start');
  s += A(288, 192, 134, 192, 'c-blue', 10) + T(210, 182, 'löschen + H₂O', 'sm') + T(210, 230, '(heiß, exotherm)', 'sm');
  s += A(84, 166, 148, 50, 'c-mut', 10) + T(100, 96, 'abbinden', 'sm', 'end') + T(100, 112, '+ CO₂, − H₂O', 'sm', 'end');
  return fig(420, 240, 'Technischer Kalkkreislauf', 'Kalkkreislauf: Kalkstein wird gebrannt, der Branntkalk mit Wasser gelöscht. Im Mörtel nimmt der Löschkalk Kohlenstoffdioxid aus der Luft auf und wird wieder zu Kalkstein.', s);
};
const nachweisSvg = () => {
  let s = '';
  const t = (x, lab1, lab2, extra) => tube(x, 40, 100, 22, 'f-water', 60) + extra + T(x, 166, lab1, 'sm') + T(x, 182, lab2, 'sm');
  s += t(50, 'Chlorid + Silber-', 'nitrat: weiß', E(50, 128, 9, 5, 'f-milk') + C(44, 120, 3, 'f-milk nos') + C(55, 114, 2.5, 'f-milk nos'));
  s += t(160, 'Sulfat + Barium-', 'chlorid: weiß', E(160, 128, 9, 5, 'f-milk') + C(154, 118, 3, 'f-milk nos') + C(166, 112, 2.5, 'f-milk nos'));
  s += t(270, 'Carbonat + Säure:', 'Gas', [[264, 120], [272, 104], [266, 92], [276, 84]].map(([x, y]) => C(x, y, 3, 'thin')).join('') + P('M270,40 V24 H340 V56', 'thick'));
  s += tube(340, 58, 82, 22, 'f-milk', 56) + T(380, 166, 'Kalkwasser', 'sm') + T(380, 182, 'wird trüb: CO₂', 'sm');
  return s;
};
const nachweise = () => fig(420, 192, 'Ionennachweise', 'Nachweise: Silbernitrat fällt Chlorid als weißes Silberchlorid, Bariumchlorid fällt Sulfat als weißes Bariumsulfat. Carbonat schäumt mit Säure; das Gas trübt Kalkwasser.', nachweisSvg());
const rgSvg = () => {
  let s = becher(20, 60, 70, 90, 'f-water', 70) + becher(120, 60, 70, 90, 'f-water', 70);
  s += R(44, 136, 20, 12, 'f-iron', 3) + [[50, 126], [58, 112]].map(([x, y]) => C(x, y, 3, 'thin')).join('');
  for (let i = 0; i < 9; i++) s += E(130 + i * 6, 146, 3, 2, 'f-iron nos');
  [[130, 130], [142, 118], [156, 128], [168, 112], [178, 126], [136, 100], [150, 92], [164, 96], [174, 84], [146, 76]].forEach(([x, y]) => { s += C(x, y, 3, 'thin'); });
  s += T(55, 172, 'Zink-Körnchen', 'sm') + T(155, 172, 'Zinkpulver', 'sm') + T(105, 192, 'gleiche Salzsäure', 'sm');
  const X0 = 250, Y0 = 170;
  s += A(X0, Y0, X0, 40, '', 8) + A(X0, Y0, X0 + 180, Y0, '', 8) + T(X0 + 4, 36, 'Gasvolumen', 'sm', 'start') + T(X0 + 176, Y0 + 16, 'Zeit', 'sm', 'end');
  s += P(`M${X0},${Y0} C${X0 + 30},${Y0 - 100} ${X0 + 60},${Y0 - 112} ${X0 + 170},${Y0 - 116}`, 'c-red thick') + P(`M${X0},${Y0} C${X0 + 60},${Y0 - 50} ${X0 + 120},${Y0 - 90} ${X0 + 170},${Y0 - 104}`, 'c-blue thick');
  s += T(X0 + 70, Y0 - 120, 'Pulver / warm', 'sm c-red', 'start') + T(X0 + 110, Y0 - 62, 'Stück / kalt', 'sm c-blue', 'start');
  return s;
};
const rgFig = () => fig(440, 200, 'Einfluss auf die Reaktionsgeschwindigkeit', 'Links: Zinkpulver hat eine viel größere Oberfläche als Zinkkörnchen und reagiert schneller. Rechts: Bei höherem Zerteilungsgrad oder höherer Temperatur steigt das Gasvolumen anfangs schneller.', rgSvg());

/* ---------- Skizzen für Aufgaben ---------- */
LP.CF = {
  ghs: i => sk(120, 110, ghs(i, 60, 55, 46)),
  pse: sel => sk(460, 220, pseDraw(sel, false)),
  atom: z => sk(220, 220, atomShells(110, 110, shells(z), 12, 22, 'Kern', 3.6)),
  gitter: () => sk(340, 200, metallgitterSvg()),
  brand: () => sk(450, 246, brandSvg()),
  hofmann: () => sk(330, 260, hofmannSvg()),
  energie: exo => sk(260, 200, ediag(30, 180, 210, 150, exo, false)),
  ph: p => sk(460, 170, phDraw(p, false)),
  gitterNaCl: () => sk(290, 244, naclSvg()),
  sproede: () => sk(540, 250, sproedeSvg()),
  nachweis: () => sk(420, 192, nachweisSvg()),
  rg: () => sk(440, 200, rgSvg()),
  reihe: () => sk(480, 196, reiheSvg()),
  dipol: () => sk(440, 170, dipolSvg()),
};

/* ===================== Einfügen ===================== */
const ADD = {
  fundament: [['Dichte', dichteSaeule], ['Diagramme lesen', erhitzungskurve]],
  stoffe: [['Sicherheit im Labor', ghsTafel], ['Laborgeräte', laborgeraete], ['Der Gasbrenner', brenner], ['Reinstoffe und Stoffgemische', stoffBaum], ['Trennverfahren', trennen], ['Trennverfahren', chromatografie], ['Teilchenmodell und Aggregatzustände', aggregat]],
  metalle: [['Atombau und Atommodelle', atomBau], ['Energieniveaus der Atomhülle', niveaus], ['Das Periodensystem der Elemente', pseFig], ['Metallbindung und Metallgitter', metallgitter], ['Struktur und Eigenschaften', verformen]],
  luft: [['Zusammensetzung der Luft', luftKreis], ['Moleküle und Formeln', molekuele], ['Oxidation und Verbrennung', branddreieck], ['Wort- und Reaktionsgleichungen', gleichungLesen], ['Gesetz von der Erhaltung der Masse', waageKolben]],
  wasser: [['Wasser zerlegen und bilden', hofmann], ['Wasserstoff', knallgas], ['Atombindung: unpolar und polar', dipolFig], ['Energie bei chemischen Reaktionen', energieDiagramme], ['Ionen und Ionenbildung', ionenbildung], ['Kochsalz löst sich in Wasser', hydratation]],
  saeuren: [['Säuren nach Arrhenius', dissS], ['Saure Lösungen erkennen: Indikatoren', indikatorTafel], ['Saurer Regen', saurerRegen]],
  basen: [['Metalloxid + Wasser → Metallhydroxid', mgVersuch], ['Basen nach Arrhenius', dissB], ['Der pH-Wert', phSkala]],
  neutralisation: [['Neutralisation', neutralFig], ['Ionenbindung und Ionengitter', naclGitter], ['Struktur und Eigenschaften der Salze', sproede]],
  systematik: [['Ordnung in die Stoffklassen: genetische Reihen', genReihen], ['Der technische Kalkkreislauf', kalkKreis], ['Ionennachweise', nachweise], ['Reaktionsgeschwindigkeit', rgFig]],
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
