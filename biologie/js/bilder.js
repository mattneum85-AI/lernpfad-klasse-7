// Anschauliche Skizzen für das Merkwissen im Fach Biologie – selbst gezeichnet (SVG), schematisch, funktionieren offline und im Druck.
// Jedes Bild wird am Ende des passenden Abschnitts (<h3>…</h3>) eingefügt.
{
const r1 = n => Math.round(n * 10) / 10;
const cl = c => (c ? ` class="${c}"` : '');
const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${cl(c)}/>`;
const P = (d, c) => `<path d="${d}"${cl(c)}/>`;
const R = (x, y, w, h, c, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ''}${cl(c)}/>`;
const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)}/>`;
const E = (x, y, rx, ry, c, rot) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}"${rot ? ` transform="rotate(${rot} ${r1(x)} ${r1(y)})"` : ''}${cl(c)}/>`;
const PG = (pts, c) => `<polygon points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const PL = (pts, c) => `<polyline points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const T = (x, y, s, c, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${cl(c)}>${s}</text>`;
const G = (c, ...inner) => `<g class="${c}">${inner.join('')}</g>`;
const head = (x1, y1, x2, y2, s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), p = b => [x2 - s * Math.cos(a - b), y2 - s * Math.sin(a - b)]; return PG([[x2, y2], p(.42), p(-.42)], 'ah'); };
const A = (x1, y1, x2, y2, c = '', s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1); return G(c, L(x1, y1, x2 - s * .6 * Math.cos(a), y2 - s * .6 * Math.sin(a)), head(x1, y1, x2, y2, s)); };
const fig = (w, h, alt, cap, inner) => `<figure class="ill" style="max-width:${Math.round(w * 1.3)}px"><svg class="il" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const box = (x, y, w, h, lines, c = 'f-tint') => R(x, y, w, h, c, 8) + lines.map((t, i) => T(x + w / 2, y + h / 2 + 5 + (i - (lines.length - 1) / 2) * 16, t, i ? 'sm' : '')).join('');
// Beschriftung mit Hinweislinie: Punkt (px,py) → Text bei (tx,ty)
const lab = (px, py, tx, ty, s, a) => L(px, py, tx + (a === 'end' ? 4 : a === 'start' ? -4 : 0), ty - 5, 'thin c-mut') + C(px, py, 2, 'f-ink nos') + T(tx, ty, s, 'sm', a || (tx < px ? 'end' : 'start'));
// Pfeilkette waagerecht aus Kästchen
const chain = (y, items, w, gap, x0 = 10, h = 44, c = 'f-tint') => items.map((it, i) => { const x = x0 + i * (w + gap); return box(x, y, w, h, [].concat(it), c) + (i < items.length - 1 ? A(x + w + 2, y + h / 2, x + w + gap - 2, y + h / 2, '', 8) : ''); }).join('');
// Koordinatensystem: Ursprung (x0,y0), Breite w, Höhe h
const axes = (x0, y0, w, h, xl, yl) => A(x0, y0, x0 + w, y0, '', 8) + A(x0, y0, x0, y0 - h, '', 8) + T(x0 + w, y0 + 18, xl, 'sm', 'end') + T(x0 + 6, y0 - h + 4, yl, 'sm', 'start');
const curve = (pts, c) => P('M' + pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' L'), c);
const smooth = (f, x0, x1, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, f(x)]; });
const wedge = (cx, cy, r, a1, a2, c) => { const p = a => [cx + r * Math.sin(a * Math.PI / 180), cy - r * Math.cos(a * Math.PI / 180)], [x1, y1] = p(a1), [x2, y2] = p(a2); return P(`M${cx},${cy} L${r1(x1)},${r1(y1)} A${r} ${r} 0 ${a2 - a1 > 180 ? 1 : 0} 1 ${r1(x2)},${r1(y2)} Z`, c); };
const leaf = (x, y, l, ang, c = 'f-leaf') => { const a = ang * Math.PI / 180, ex = x + l * Math.cos(a), ey = y + l * Math.sin(a), nx = -Math.sin(a) * l * .3, ny = Math.cos(a) * l * .3, mx = (x + ex) / 2, my = (y + ey) / 2; return P(`M${r1(x)},${r1(y)} Q${r1(mx + nx)},${r1(my + ny)} ${r1(ex)},${r1(ey)} Q${r1(mx - nx)},${r1(my - ny)} ${r1(x)},${r1(y)} Z`, c) + L(x, y, ex, ey, 'thin'); };

/* ===================== Klasse 5/6 ===================== */
const kennzeichen = () => { const K = [['Stoffwechsel'], ['Bewegung'], ['Reizbarkeit'], ['Wachstum und', 'Entwicklung'], ['Fortpflanzung']], pos = [[210, 26], [352, 84], [318, 196], [102, 196], [68, 84]];
  return fig(420, 230, 'Die Kennzeichen des Lebens', 'Ein Lebewesen zeigt <b>alle</b> Kennzeichen des Lebens – und es ist aus Zellen aufgebaut.',
    pos.map(([x, y]) => L(210, 118, x, y, 'thin c-mut')).join('') + C(210, 118, 44, 'f-earth') + T(210, 123, 'Lebewesen') + pos.map(([x, y], i) => box(x - 64, y - 20, 128, 40, K[i], 'f-bg')).join('')); };
const ordnen = () => { const S = [['Reich', 'Tiere'], ['Stamm', 'Chordatiere'], ['Klasse', 'Säugetiere'], ['Ordnung', 'Raubtiere'], ['Familie', 'Katzen'], ['Gattung', 'Kleinkatzen'], ['Art', 'Hauskatze']];
  return fig(440, 236, 'Ordnungsstufen am Beispiel der Hauskatze', 'Von oben nach unten werden die Gruppen kleiner und die Lebewesen darin ähnlicher.',
    S.map(([s, b], i) => { const w = 400 - i * 44, x = 220 - w / 2, y = 8 + i * 32; return R(x, y, w, 28, i === 6 ? 'f-earth' : 'f-tint', 6) + T(x + 10, y + 19, s, '', 'start') + T(x + w - 10, y + 19, b, 'sm', 'end'); }).join('')); };

const temperatur = () => { const x0 = 50, y0 = 200, sx = 7, sy = 4.2, X = t => x0 + t * sx, Y = t => y0 - t * sy;
  return fig(380, 230, 'Körpertemperatur gleichwarmer und wechselwarmer Tiere', 'Gleichwarme Tiere (Vögel, Säugetiere) halten ihre Körpertemperatur fast gleich. Bei wechselwarmen Tieren folgt sie der Umgebung.',
    axes(x0, y0, 310, 190, 'Umgebung in °C', 'Körper in °C') + [0, 10, 20, 30].map(t => T(X(t), y0 + 16, t, 'sm') + (t ? T(x0 - 6, Y(t) + 4, t, 'sm', 'end') + L(x0 - 3, Y(t), x0 + 3, Y(t)) : '')).join('') +
    L(X(0), Y(37), X(40), Y(37), 'thick c-red') + T(X(2), Y(37) - 8, 'gleichwarm (z. B. Maus)', 'sm c-red', 'start') +
    L(X(2), Y(3), X(38), Y(39), 'thick c-blue') + T(X(26), Y(20), 'wechselwarm (z. B. Eidechse)', 'sm c-blue', 'start')); };
const hühnerei = () => fig(420, 220, 'Bau des Hühnereis', 'Das Hühnerei im Längsschnitt.',
  E(190, 110, 140, 92, 'f-bg thick') + P('M58,82 Q48,110 58,138 Q78,120 78,110 Q78,98 58,82 Z', 'f-gas') + E(190, 110, 132, 85, 'f-water thin') + L(118, 110, 262, 110, 'thin c-mut') + E(196, 110, 46, 44, 'f-gas2') + E(196, 70, 14, 5, 'f-bg') +
  P('M150,110 q-8,-6 -16,0 q-8,6 -16,0', 'thin') + P('M242,110 q8,-6 16,0 q8,6 16,0', 'thin') +
  lab(312, 60, 345, 28, 'Kalkschale') + lab(68, 112, 30, 196, 'Luftkammer', 'start') + lab(130, 108, 100, 40, 'Hagelschnur', 'end') + lab(214, 122, 352, 196, 'Dotter') + lab(200, 68, 300, 10, 'Keimscheibe') + lab(275, 150, 360, 160, 'Eiklar'));
const nahrungskette = () => { const K = [['Gras', 'Erzeuger'], ['Heuschrecke', 'Pflanzenfresser'], ['Frosch', 'Fleischfresser'], ['Storch', 'Fleischfresser']];
  return fig(560, 100, 'Eine Nahrungskette', 'Der Pfeil bedeutet „wird gefressen von“. Am Anfang steht immer eine Pflanze.', chain(20, K, 112, 32, 8, 50).replace('f-tint" rx="8"', 'f-earth" rx="8"')); };
const stammbaum = () => { const top = 40, pts = [[100, 'Fische'], [190, 'Lurche'], [280, 'Kriechtiere'], [370, 'Vögel'], [460, 'Säugetiere']], yd = x => 200 - (x - 40) * .32;
  return fig(520, 230, 'Stammesgeschichte der Wirbeltiere', 'Vereinfachter Stammbaum: Die Wirbeltiere haben sich nacheinander aus Vorfahren im Wasser entwickelt. Verzweigungen zeigen gemeinsame Vorfahren.',
    L(40, 200, 330, yd(330), 'thick c-mut') + P(`M330,${r1(yd(330))} L370,${top} M330,${r1(yd(330))} L460,${top}`, 'thick c-mut') +
    pts.slice(0, 3).map(([x, n]) => L(x, yd(x), x, top, 'thick c-mut') + T(x, top - 10, n)).join('') + T(370, top - 10, 'Vögel') + T(460, top - 10, 'Säugetiere') +
    A(16, 210, 16, 50, 'c-mut', 8) + T(24, 60, 'Zeit', 'sm', 'start') + T(24, 214, 'früher', 'sm', 'start') + T(24, 34, 'heute', 'sm', 'start')); };

const frauOrg = (x = 0, y = 0) => P(`M${x + 175},${y + 60} Q${x + 175},${y + 150} ${x + 200},${y + 160} L${x + 200},${y + 215} L${x + 220},${y + 215} L${x + 220},${y + 160} Q${x + 245},${y + 150} ${x + 245},${y + 60} Q${x + 210},${y + 45} ${x + 175},${y + 60} Z`, 'f-pink') +
  P(`M${x + 178},${y + 70} Q${x + 130},${y + 40} ${x + 90},${y + 72}`, 'thick') + P(`M${x + 242},${y + 70} Q${x + 290},${y + 40} ${x + 330},${y + 72}`, 'thick') +
  P(`M${x + 90},${y + 72} l-14,-6 m14,6 l-16,6 m16,-6 l-12,14`, 'thin') + P(`M${x + 330},${y + 72} l14,-6 m-14,6 l16,6 m-16,-6 l12,14`, 'thin') +
  E(x + 92, y + 98, 20, 13, 'f-gas2') + E(x + 328, y + 98, 20, 13, 'f-gas2') + P(`M${x + 185},${y + 70} Q${x + 185},${y + 140} ${x + 205},${y + 150} L${x + 215},${y + 150} Q${x + 235},${y + 140} ${x + 235},${y + 70}`, 'thin c-red');
const frau = () => fig(420, 236, 'Innere Geschlechtsorgane der Frau', 'Innere Geschlechtsorgane der Frau, schematisch von vorn.',
  frauOrg() + lab(92, 98, 40, 150, 'Eierstock', 'start') + lab(130, 50, 100, 20, 'Eileiter', 'end') + lab(210, 100, 300, 160, 'Gebärmutter') + lab(232, 140, 300, 200, 'Schleimhaut') + lab(210, 200, 120, 220, 'Scheide', 'end'));
const mann = () => fig(560, 150, 'Weg der Spermienzellen beim Mann', 'Weg der Spermienzellen beim Samenerguss. Drüsen geben Flüssigkeit dazu: Spermienzellen + Flüssigkeit = Sperma.',
  chain(14, [['Hoden', 'bilden Spermien'], ['Nebenhoden', 'speichern'], ['Spermienleiter'], ['Harn-Spermien-', 'Röhre im Penis']], 116, 28, 6, 52) +
  box(300, 100, 160, 40, ['Bläschen- und', 'Vorsteherdrüse'], 'f-bg') + A(380, 100, 380, 70, '', 8));
const zyklus = () => { const d = t => (t - 1) / 28 * 360, cx = 130, cy = 120;
  return fig(470, 240, 'Der Menstruationszyklus', 'Ein Zyklus dauert etwa 28 Tage (bei Jugendlichen oft unregelmäßig). Er beginnt mit dem ersten Tag der Menstruation.',
    wedge(cx, cy, 100, d(1), d(6), 'f-red') + wedge(cx, cy, 100, d(6), d(14), 'f-pink') + wedge(cx, cy, 100, d(14), d(15), 'f-gas2') + wedge(cx, cy, 100, d(15), d(29), 'f-tint') + C(cx, cy, 100) + C(cx, cy, 46, 'f-bg') + T(cx, cy + 5, '28 Tage') +
    [1, 7, 14, 21].map(t => { const a = d(t) * Math.PI / 180; return T(cx + 114 * Math.sin(a), cy - 114 * Math.cos(a) + 5, t, 'sm'); }).join('') +
    R(268, 30, 16, 16, 'f-red') + T(292, 43, 'Tag 1–5: Menstruation', 'sm', 'start') + R(268, 70, 16, 16, 'f-pink') + T(292, 83, 'Schleimhaut wächst,', 'sm', 'start') + T(292, 99, 'Eizelle reift', 'sm', 'start') + R(268, 120, 16, 16, 'f-gas2') + T(292, 133, 'um Tag 14: Eisprung', 'sm', 'start') + R(268, 160, 16, 16, 'f-tint') + T(292, 173, 'Eizelle wandert;', 'sm', 'start') + T(292, 189, 'Schleimhaut ist bereit', 'sm', 'start')); };

const pflanzeDraw = (x, base, h) => { let s = ''; [[-30, 40], [-12, 50], [8, 46], [26, 36], [-20, 28], [18, 26]].forEach(([dx, l]) => { s += P(`M${x},${base} q${dx * .4},${l * .5} ${dx},${l}`, 'thin c-rope'); });
  s += L(x, base, x, base - h, 'thick c-green') + leaf(x, base - h * .35, 58, -160) + leaf(x, base - h * .55, 58, -20) + leaf(x, base - h * .75, 44, -150);
  const fy = base - h - 14; for (let i = 0; i < 6; i++) { const a = i * 60 * Math.PI / 180; s += E(x + 16 * Math.cos(a), fy + 16 * Math.sin(a), 13, 8, 'f-gas2', i * 60); } return s + C(x, fy, 8, 'f-sun'); };
const bauplan = () => fig(360, 290, 'Grundbauplan einer Samenpflanze', 'Grundbauplan: Wurzel, Sprossachse, Laubblätter und Blüte.',
  R(0, 220, 360, 70, 'f-sand nos') + L(0, 220, 360, 220, 'thin') + pflanzeDraw(170, 220, 160) + lab(185, 44, 270, 30, 'Blüte') + lab(222, 128, 280, 110, 'Laubblatt') + lab(170, 180, 270, 180, 'Sprossachse') + lab(160, 250, 70, 270, 'Wurzel'));
const bluete = () => fig(440, 280, 'Längsschnitt durch eine Blüte', 'Längsschnitt durch eine Kirschblüte (schematisch).',
  P('M220,250 L220,226', 'thick c-green') + P('M220,228 Q150,226 120,180 Q170,190 220,214 Q270,190 320,180 Q290,226 220,228 Z', 'f-earth') +
  P('M200,216 Q120,190 92,100 Q150,120 200,196 Z', 'f-pink') + P('M240,216 Q320,190 348,100 Q290,120 240,196 Z', 'f-pink') +
  E(220, 196, 22, 24, 'f-earth') + E(220, 198, 6, 8, 'f-bg') + P('M214,174 L214,96 L226,96 L226,174', 'f-earth') + E(220, 90, 14, 7, 'f-gas2') +
  P('M200,208 Q178,170 170,124', '') + E(170, 116, 6, 11, 'f-gas2') + P('M240,208 Q262,170 270,124', '') + E(270, 116, 6, 11, 'f-gas2') + P('M196,210 Q160,180 146,146', '') + E(145, 138, 5, 10, 'f-gas2') + P('M244,210 Q280,180 294,146', '') + E(295, 138, 5, 10, 'f-gas2') +
  lab(228, 88, 300, 40, 'Narbe') + lab(226, 140, 330, 72, 'Griffel') + lab(238, 196, 370, 200, 'Fruchtknoten') + lab(220, 198, 330, 240, 'Samenanlage') + lab(170, 112, 120, 40, 'Staubblatt', 'end') + lab(110, 120, 40, 150, 'Kronblatt', 'start') + lab(140, 196, 60, 230, 'Kelchblatt', 'start') +
  G('c-mut', T(220, 22, 'Stempel = Fruchtknoten + Griffel + Narbe', 'sm')));
const bestaeubung = () => fig(440, 270, 'Bestäubung und Befruchtung', 'Bestäubung: Pollen gelangt auf die Narbe. Befruchtung: Ein Pollenschlauch wächst zur Samenanlage, die Zellkerne verschmelzen.',
  E(220, 210, 50, 46, 'f-earth') + P('M208,170 L208,56 L232,56 L232,170', 'f-earth') + E(220, 48, 30, 12, 'f-gas2') + E(220, 218, 16, 22, 'f-bg') + C(220, 210, 6, 'f-pink') +
  C(212, 34, 7, 'f-sun') + P('M212,40 Q222,90 216,140 Q212,180 220,204', 'thick c-red') + C(250, 30, 7, 'f-sun') + C(188, 30, 7, 'f-sun') +
  lab(250, 30, 330, 22, 'Pollenkörner') + lab(240, 50, 330, 60, 'Narbe') + lab(218, 120, 330, 120, 'Pollenschlauch') + lab(226, 210, 330, 200, 'Eizelle (Samenanlage)') + lab(180, 220, 80, 230, 'Fruchtknoten', 'end'));
const keimung = () => { const g = 170, st = [
    E(60, g + 18, 16, 10, 'f-oil'),
    E(150, g + 18, 16, 10, 'f-oil') + P(`M150,${g + 26} q-4,16 2,36`, 'thin c-rope'),
    E(240, g + 6, 15, 9, 'f-oil') + P(`M240,${g + 14} q0,24 -2,40 M240,${g + 30} l-14,10 M240,${g + 36} l14,10`, 'thin c-rope') + P(`M240,${g - 2} Q240,${g - 30} 254,${g - 30}`, 'thick c-green'),
    L(340, g + 30, 340, g - 60, 'thick c-green') + leaf(340, g - 60, 34, -150) + leaf(340, g - 60, 34, -30) + E(332, g - 24, 9, 6, 'f-oil') + E(348, g - 24, 9, 6, 'f-oil') + P(`M340,${g + 30} q-2,20 0,40 M340,${g + 36} l-18,14 M340,${g + 44} l18,14 M340,${g + 54} l-14,10`, 'thin c-rope'),
  ];
  return fig(420, 260, 'Keimung einer Bohne', 'Keimung einer Bohne: Zuerst wächst die Keimwurzel, dann der Spross. Die Keimblätter versorgen den Keimling mit Nährstoffen, bis die Laubblätter Fotosynthese betreiben.',
    R(0, g, 420, 90, 'f-sand nos') + L(0, g, 420, g, 'thin') + st.join('') + ['Samen quillt', 'Keimwurzel', 'Spross (Haken)', 'Keimpflanze'].map((t, i) => T(60 + i * 93, g + 84, t, 'sm')).join('') + [1, 2, 3].map(i => A(80 + (i - 1) * 93 + 14, g + 18, 80 + (i - 1) * 93 + 44, g + 18, 'c-mut', 7)).join('')); };

/* ===================== Zelle ===================== */
const mikroskop = () => fig(440, 320, 'Bau des Lichtmikroskops', 'Gesamtvergrößerung = Vergrößerung des Okulars · Vergrößerung des Objektivs.',
  '<g transform="translate(30,0)">' + P('M110,300 L250,300 L240,280 L120,280 Z', 'f-metal') + P('M210,280 Q260,200 240,120 L222,96 L200,110 Q236,170 190,280 Z', 'f-metal') +
  R(100, 200, 150, 12, 'f-metal') + R(120, 212, 10, 22, 'f-metal') + E(175, 250, 14, 5, 'f-sun') + L(175, 245, 175, 214, 'dash c-ray') +
  P('M150,92 L178,70 L196,90 L168,112 Z', 'f-metal') + P('M150,92 L120,58 L138,44 L166,80', 'f-metal') + R(118, 26, 22, 26, 'f-iron', 3) +
  P('M156,112 L182,112 L176,130 L162,130 Z', 'f-metal') + R(164, 130, 10, 50, 'f-iron') + R(186, 116, 8, 40, 'f-iron') +
  E(222, 214, 14, 14, 'f-iron') + E(222, 214, 7, 7, 'f-metal') + R(130, 192, 40, 8, 'f-glass') +
  lab(129, 36, 60, 24, 'Okular', 'end') + lab(140, 64, 60, 70, 'Tubus', 'end') + lab(168, 116, 60, 118, 'Revolver', 'end') + lab(169, 164, 60, 160, 'Objektiv', 'end') + lab(150, 196, 60, 196, 'Objektträger', 'end') + lab(110, 206, 60, 230, 'Objekttisch', 'end') + lab(175, 250, 70, 270, 'Lampe', 'end') +
  lab(230, 214, 320, 210, 'Grob-/Feintrieb') + lab(244, 150, 320, 140, 'Stativ') + lab(240, 296, 320, 300, 'Fuß') + '</g>');
const zellen = () => fig(560, 292, 'Pflanzenzelle und Tierzelle', 'Links eine Pflanzenzelle, rechts eine Tierzelle (schematisch). Zellwand, große Vakuole und Chloroplasten gibt es nur in Pflanzenzellen.',
  T(130, 16, 'Pflanzenzelle') + T(436, 16, 'Tierzelle') + '<g transform="translate(0,26)">' + R(20, 30, 220, 170, 'f-earth thick', 10) + R(28, 38, 204, 154, 'f-bg', 6) + R(70, 70, 120, 80, 'f-water', 30) + C(206, 64, 18, 'f-tint') + C(206, 64, 6, 'f-ink nos') +
  [[46, 70], [50, 120], [46, 170], [120, 178], [190, 176], [214, 120], [120, 52]].map(([x, y], i) => E(x, y, 12, 7, 'f-leaf', i * 30)).join('') + E(212, 160, 10, 5, 'f-oil', 30) +
  lab(20, 120, 6, 232, 'Zellwand', 'start') + lab(30, 190, 120, 240, 'Zellmembran', 'start') + lab(120, 110, 140, 20, 'Vakuole', 'start') + lab(120, 52, 150, 22, 'Chloroplast', 'start') + lab(210, 62, 270, 50, 'Zellkern', 'start') + lab(100, 160, 60, 252, 'Zellplasma', 'start') +
  P('M330,120 C330,60 420,30 470,60 C530,90 540,170 480,200 C420,230 330,190 330,120 Z', 'f-pink') + C(430, 120, 22, 'f-tint') + C(430, 120, 7, 'f-ink nos') + E(370, 160, 13, 7, 'f-oil', 20) + E(490, 90, 13, 7, 'f-oil', -30) +
  lab(430, 112, 470, 22, 'Zellkern', 'start') + lab(372, 158, 340, 240, 'Mitochondrium', 'start') + lab(520, 170, 530, 240, 'Zellmembran', 'end') + '</g>');
const teilung = () => { const cell = (x, y, r) => C(x, y, r, 'f-pink') + C(x, y, r * .35, 'f-tint');
  return fig(520, 140, 'Zellteilung', 'Bei der Zellteilung entstehen aus einer Zelle zwei Tochterzellen mit gleicher Erbinformation. Sie wachsen und teilen sich wieder.',
    cell(50, 70, 34) + A(92, 70, 136, 70, '', 8) + P('M150,70 C150,30 200,30 205,55 C210,30 260,30 260,70 C260,110 210,110 205,85 C200,110 150,110 150,70 Z', 'f-pink') + C(178, 70, 10, 'f-tint') + C(232, 70, 10, 'f-tint') + A(272, 70, 314, 70, '', 8) +
    cell(350, 70, 24) + cell(402, 70, 24) + A(434, 70, 462, 70, '', 8) + T(492, 76, '…') + T(50, 126, 'Mutterzelle', 'sm') + T(205, 126, 'Teilung', 'sm') + T(376, 126, 'zwei Tochterzellen', 'sm')); };
const ebenen = () => fig(580, 100, 'Systemebenen', 'Systemebenen im Körper des Menschen – von der Zelle bis zum Organismus.',
  chain(12, [['Zelle', 'Muskelzelle'], ['Gewebe', 'Muskelgewebe'], ['Organ', 'Herz'], ['Organsystem', 'Kreislaufsystem'], ['Organismus', 'Mensch']], 98, 18, 6, 56));

/* ===================== Mikroorganismen ===================== */
const bakFormen = () => fig(480, 150, 'Formen von Bakterien', 'Bakterien unter dem Mikroskop: Kugeln, Stäbchen und Schrauben.',
  [0, 1, 2, 3].map(i => C(40 + i * 22, 60 + (i % 2) * 6, 10, 'f-pink')).join('') + C(56, 90, 10, 'f-pink') + C(78, 96, 10, 'f-pink') + T(70, 138, 'Kokken (Kugeln)') +
  R(180, 46, 60, 18, 'f-pink', 9) + R(196, 78, 60, 18, 'f-pink', 9) + R(250, 50, 18, 54, 'f-pink', 9) + T(224, 138, 'Stäbchen') +
  P('M330,60 q12,-18 24,0 t24,0 t24,0 t24,0', 'thick c-red') + P('M340,98 q12,-18 24,0 t24,0 t24,0', 'thick c-red') + T(398, 138, 'Schrauben (Spirillen)'));
const bakZelle = () => fig(460, 190, 'Bau einer Bakterienzelle', 'Bakterien haben <b>keinen Zellkern</b>: Die Erbsubstanz liegt frei im Zellplasma.',
  R(80, 50, 280, 90, 'f-earth thick', 45) + R(88, 58, 264, 74, 'f-pink', 37) + P('M150,96 c10,-30 40,20 60,-6 s30,30 50,0 s40,-20 30,14 s-60,20 -80,4 s-60,4 -60,-12', 'thin c-blue') + C(300, 80, 8, 'c-blue') + C(130, 116, 6, 'c-blue') +
  P('M360,95 q20,-20 40,0 t40,0', '') + lab(90, 60, 50, 24, 'Zellwand', 'start') + lab(100, 120, 40, 176, 'Zellmembran', 'start') + lab(200, 92, 200, 24, 'Erbsubstanz (frei im Plasma)') + lab(300, 88, 360, 176, 'Plasmid') + lab(410, 92, 404, 62, 'Geißel', 'end') + lab(240, 124, 230, 176, 'Zellplasma'));
const wachstum = () => { const x0 = 50, y0 = 200, X = t => x0 + t * 3.4, f = t => t < 12 ? 4 + t * .3 : t < 40 ? 7.6 * Math.exp((t - 12) * .105) : t < 62 ? 145 : 145 - (t - 62) * 2.2, Y = v => y0 - Math.min(v, 150);
  return fig(420, 230, 'Wachstumskurve von Bakterien', 'Wachstum einer Bakterienkultur in einem Gefäß mit begrenzter Nahrung.',
    axes(x0, y0, 350, 180, 'Zeit', 'Anzahl') + curve(smooth(t => Y(f(t)), 0, 92, 92).map(([t, y]) => [X(t), y]), 'thick c-red') +
    [12, 40, 62].map(t => L(X(t), y0, X(t), 40, 'dash c-mut')).join('') + T(X(6), y0 - 28, 'Anlauf', 'sm') + T(X(26), y0 - 92, 'exponentiell', 'sm') + T(X(51), 46, 'stationär', 'sm') + T(X(78), 46, 'Absterben', 'sm')); };
const gaerung = () => fig(420, 260, 'Gärungsversuch mit Hefe', 'Hefe + Zucker + warmes Wasser: Der Luftballon füllt sich mit Kohlenstoffdioxid.<br>Glucose → Ethanol + Kohlenstoffdioxid (+ Energie)',
  P('M110,230 L110,130 Q110,110 130,100 L130,70 L160,70 L160,100 Q180,110 180,130 L180,230 Z', 'f-glass') + R(113, 150, 64, 78, 'f-gas nos') + [[130, 200], [150, 180], [165, 210], [140, 170], [158, 160]].map(([x, y]) => C(x, y, 3, 'c-mut')).join('') +
  C(132, 136, 3, 'thin') + C(150, 126, 2.5, 'thin') + C(160, 140, 3, 'thin') + P('M128,72 Q100,40 145,10 Q190,40 162,72 Z', 'f-pink') +
  P('M260,230 L260,150 L270,150 L270,100 L290,100 L290,150 L300,150 L300,230 Z', 'f-glass') + R(262, 170, 36, 58, 'f-gas nos') + P('M268,102 Q262,92 280,88 Q298,92 292,102 Z', 'f-pink') +
  T(145, 252, 'mit Hefe', 'sm') + T(280, 252, 'ohne Hefe', 'sm') + lab(150, 30, 220, 30, 'Ballon füllt sich', 'start') + lab(176, 190, 214, 196, 'Zuckerwasser, 30 °C', 'start'));
const stoffkreislauf = () => { const cx = 210, cy = 120, r = 84, P4 = [[cx, cy - r], [cx + r * 1.5, cy], [cx, cy + r], [cx - r * 1.5, cy]], N = [['Erzeuger', '(Pflanzen)'], ['Verbraucher', '(Tiere)'], ['Zersetzer', '(Bakterien, Pilze)'], ['Mineralstoffe', '+ CO₂ + Wasser']];
  return fig(420, 240, 'Kreislauf der Stoffe', 'Zersetzer bauen tote Lebewesen ab. Die Mineralstoffe nehmen die Pflanzen wieder auf – ein Kreislauf.',
    P4.map(([x, y], i) => { const [x2, y2] = P4[(i + 1) % 4]; return A(x + (x2 - x) * .38, y + (y2 - y) * .38, x + (x2 - x) * .62, y + (y2 - y) * .62, 'c-mut', 9); }).join('') + P4.map(([x, y], i) => box(x - 62, y - 22, 124, 44, N[i], i === 2 ? 'f-sand' : i === 0 ? 'f-earth' : 'f-tint')).join('')); };

/* ===================== Wirbellose ===================== */
const insekt = () => fig(460, 250, 'Bau eines Insekts', 'Insekten: Kopf, Brust und Hinterleib, sechs Beine an der Brust, ein Paar Fühler, meist zwei Paar Flügel.',
  [0, 1, 2].map(i => P(`M${200 + i * 18},120 l${-10 - i * 4},${-40 - i * 6} l${-22},${-20}`, 'thick') + P(`M${200 + i * 18},140 l${-10 - i * 4},${40 + i * 6} l${-22},${20}`, 'thick')).join('') +
  E(250, 98, 70, 18, 'f-glass thin', -20) + E(250, 152, 70, 18, 'f-glass thin', 20) +
  C(120, 130, 22, 'f-oil') + E(214, 130, 40, 24, 'f-oil') + E(320, 130, 66, 28, 'f-oil') + [290, 310, 330, 350].map(x => L(x, 104, x, 156, 'thin')).join('') + C(110, 122, 6, 'f-ink nos') +
  P('M104,112 Q80,70 60,60', '') + P('M110,110 Q96,64 80,48', '') +
  lab(120, 140, 110, 210, 'Kopf') + lab(214, 136, 210, 234, 'Brust') + lab(340, 140, 360, 210, 'Hinterleib') + lab(70, 62, 40, 30, 'Fühler', 'start') + lab(110, 122, 96, 96, 'Facettenauge', 'end') + lab(280, 82, 330, 30, 'Flügel') + lab(172, 162, 150, 220, 'Bein', 'end'));
const meta = () => { const cyc = (cx, cy, items, r) => items.map((t, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / items.length, b = -Math.PI / 2 + (i + 1) * 2 * Math.PI / items.length, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), m = (a + b) / 2;
    return box(x - 46, y - 16, 92, 32, [t], i === 2 && items.length === 4 ? 'f-sand' : 'f-tint') + A(cx + r * 1.05 * Math.cos(m - .28), cy + r * 1.05 * Math.sin(m - .28), cx + r * 1.05 * Math.cos(m + .28), cy + r * 1.05 * Math.sin(m + .28), 'c-mut', 8); }).join('');
  return fig(560, 260, 'Vollständige und unvollständige Metamorphose', 'Links: vollständige Metamorphose mit Puppe (z. B. Schmetterling). Rechts: unvollständige ohne Puppe (z. B. Heuschrecke).',
    cyc(140, 130, ['Ei', 'Larve', 'Puppe', 'Vollinsekt'], 82) + cyc(420, 130, ['Ei', 'Larve', 'Vollinsekt'], 74) + T(140, 252, 'vollständig') + T(420, 252, 'unvollständig')); };
const wahl = () => { const pts = [[60, 70], [80, 110], [100, 60], [120, 130], [70, 140], [140, 90], [110, 100], [150, 140], [90, 80], [130, 60], [280, 120]];
  return fig(420, 220, 'Wahlversuch mit Asseln', 'Wahlversuch: Die Asseln können zwischen feucht-dunkel und trocken-hell wählen. Nach 10 Minuten zählt man, wo sie sitzen.',
    R(30, 30, 180, 140, 'f-sand') + R(210, 30, 180, 140, 'f-bg') + R(30, 30, 360, 140, 'thick') + pts.map(([x, y]) => E(x, y, 9, 5, 'f-iron', 20)).join('') +
    T(120, 196, 'feucht und dunkel: 10 Tiere', 'sm') + T(300, 196, 'trocken und hell: 1 Tier', 'sm')); };
const regenwurm = () => fig(500, 120, 'Der Regenwurm', 'Der Regenwurm besteht aus vielen gleichen Segmenten. Er atmet durch die feuchte Haut.',
  R(20, 46, 460, 30, 'f-pink', 15) + Array.from({ length: 34 }, (_, i) => L(40 + i * 13, 48, 40 + i * 13, 74, 'thin c-mut')).join('') + R(150, 44, 50, 34, 'f-brick', 8) +
  lab(30, 60, 30, 24, 'Vorderende (Mund)', 'start') + lab(176, 46, 210, 22, 'Gürtel', 'start') + lab(320, 74, 330, 108, 'Segmente', 'start'));

/* ===================== Ernährung ===================== */
const energie = () => { const B = [['Kohlenhydrate', 17, 'f-gas2'], ['Eiweiße', 17, 'f-pink'], ['Fette', 39, 'f-oil']];
  return fig(420, 200, 'Energiegehalt der Nährstoffe', 'Energie pro Gramm Nährstoff: Fett liefert mehr als doppelt so viel wie Kohlenhydrate und Eiweiße.',
    axes(50, 170, 350, 160, '', 'kJ pro g') + B.map(([n, v, c], i) => R(90 + i * 110, 170 - v * 3.6, 70, v * 3.6, c) + T(125 + i * 110, 162 - v * 3.6, v + ' kJ') + T(125 + i * 110, 190, n, 'sm')).join('')); };
const verdauung = () => fig(520, 330, 'Der Weg der Nahrung', 'Der Weg der Nahrung durch das Verdauungssystem. Leber und Bauchspeicheldrüse geben ihre Säfte in den Dünndarm.',
  [['Mund', 'Speichel: Stärke → Malzzucker'], ['Speiseröhre', 'Muskelwellen'], ['Magen', 'Säure; Eiweißverdauung beginnt'], ['Dünndarm', 'alle Nährstoffe → Bausteine → Blut'], ['Dickdarm', 'Wasser wird entzogen'], ['Mastdarm und After', 'Kot wird ausgeschieden']].map(([o, f], i) => { const y = 8 + i * 54;
    return R(150, y, 150, 38, i === 3 ? 'f-earth' : 'f-tint', 8) + T(225, y + 24, o) + T(310, y + 24, f, 'sm', 'start') + (i < 5 ? A(225, y + 39, 225, y + 53, '', 7) : ''); }).join('') +
  box(4, 120, 110, 40, ['Leber', 'Galle'], 'f-bg') + box(4, 176, 110, 40, ['Bauchspeichel-', 'drüse'], 'f-bg') + A(116, 150, 148, 176, 'c-mut', 8) + A(116, 196, 148, 190, 'c-mut', 8));
const enzym = () => fig(540, 170, 'Schlüssel-Schloss-Prinzip', 'Ein Enzym passt nur zu „seinem“ Stoff – wie ein Schlüssel zum Schloss. Es zerlegt ihn und bleibt selbst unverändert.',
  P('M30,140 L30,90 L60,90 L60,110 L80,110 L80,90 L110,90 L110,140 Z', 'f-earth') + P('M40,30 H100 V46 H80 V66 H60 V46 H40 Z', 'f-gas2') + T(70, 162, 'Enzym + Stoff', 'sm') + A(124, 100, 166, 100, '', 9) +
  P('M200,140 L200,90 L230,90 L230,110 L250,110 L250,90 L280,90 L280,140 Z', 'f-earth') + P('M210,74 H270 V90 H250 V110 H230 V90 H210 Z', 'f-gas2') + T(240, 162, 'passt genau', 'sm') + A(294, 100, 336, 100, '', 9) +
  P('M380,140 L380,90 L410,90 L410,110 L430,110 L430,90 L460,90 L460,140 Z', 'f-earth') + P('M400,40 H430 V56 H420 V76 H410 V56 H400 Z', 'f-gas2') + P('M470,62 H500 V78 H490 V98 H480 V78 H470 Z', 'f-gas2') + T(390, 162, 'Enzym unverändert', 'sm') + T(490, 124, 'Bausteine', 'sm'));
const zotten = () => fig(480, 240, 'Darmzotten', 'Darmzotten vergrößern die innere Oberfläche des Dünndarms. Die Nährstoffbausteine gelangen durch die dünne Wand ins Blut.',
  P('M20,190 ' + [0, 1, 2, 3, 4].map(i => { const x = 40 + i * 90; return `L${x},190 L${x},90 Q${x + 25},50 ${x + 50},90 L${x + 50},190`; }).join(' ') + ' L460,190 L460,210 L20,210 Z', 'f-pink') +
  [0, 1, 2, 3, 4].map(i => { const x = 40 + i * 90; return P(`M${x + 14},190 L${x + 14},100 Q${x + 25},76 ${x + 36},100 L${x + 36},190`, 'thin c-red'); }).join('') +
  [[110, 70], [150, 120], [290, 60], [330, 130], [200, 150], [420, 110]].map(([x, y]) => C(x, y, 4, 'f-gas2')).join('') + A(150, 120, 136, 128, 'c-mut', 7) + A(330, 130, 316, 136, 'c-mut', 7) +
  lab(155, 60, 190, 24, 'Darmzotte', 'start') + lab(166, 150, 200, 232, 'Blutkapillaren', 'start') + lab(290, 60, 330, 24, 'Nährstoffbausteine', 'start'));

/* ===================== Atmung und Kreislauf ===================== */
const herz = () => fig(460, 300, 'Bau des Herzens', 'Das Herz von vorn gesehen: Die rechte Herzhälfte liegt im Bild links. Blau: sauerstoffarmes, rot: sauerstoffreiches Blut.',
  R(150, 90, 80, 60, 'f-cold', 12) + R(150, 152, 80, 110, 'f-cold', 20) + R(232, 90, 80, 60, 'f-hot', 12) + R(232, 152, 90, 120, 'f-hot', 20) + L(231, 90, 231, 272, 'thick') +
  PG([[170, 150], [190, 162], [210, 150]], 'f-bg') + PG([[252, 150], [272, 162], [292, 150]], 'f-bg') +
  R(160, 30, 22, 60, 'f-cold') + R(160, 262, 22, 30, 'f-cold') + P('M200,152 L200,40 Q200,20 160,20 L110,20', 'thick c-cold') + P('M268,152 L268,10', 'thick c-red') + P('M300,100 L380,100', 'thick c-red') +
  A(171, 36, 171, 84, 'c-cold', 8) + A(171, 290, 171, 266, 'c-cold', 8) + A(200, 60, 200, 28, 'c-cold', 8) + A(374, 100, 316, 100, 'c-red', 8) + A(268, 60, 268, 16, 'c-red', 8) +
  T(190, 124, 'rechter', 'sm') + T(190, 138, 'Vorhof', 'sm') + T(190, 210, 'rechte', 'sm') + T(190, 224, 'Kammer', 'sm') + T(272, 124, 'linker', 'sm') + T(272, 138, 'Vorhof', 'sm') + T(277, 210, 'linke', 'sm') + T(277, 224, 'Kammer', 'sm') +
  T(154, 64, 'obere Hohlvene', 'sm', 'end') + T(150, 290, 'untere Hohlvene', 'sm', 'end') + T(104, 24, 'Lungenarterie', 'sm', 'end') + T(276, 14, 'Aorta', 'sm', 'start') + T(384, 104, 'Lungenvenen', 'sm', 'start') + lab(272, 156, 360, 170, 'Herzklappe') + lab(231, 240, 360, 250, 'Scheidewand'));
const kreislauf = () => fig(460, 320, 'Der doppelte Blutkreislauf', 'Lungenkreislauf (oben) und Körperkreislauf (unten). Blau: sauerstoffarmes, rot: sauerstoffreiches Blut.',
  box(170, 20, 120, 46, ['Lunge', 'Gasaustausch']) + box(160, 254, 140, 46, ['Körperzellen', 'Kapillaren']) +
  R(180, 136, 48, 50, 'f-cold', 8) + R(232, 136, 48, 50, 'f-hot', 8) + T(204, 166, 'rechts', 'sm') + T(256, 166, 'links', 'sm') + T(230, 128, 'Herz', 'sm') +
  P('M204,136 Q120,100 170,50', 'thick c-cold') + head(140, 80, 170, 50) + P('M290,50 Q340,100 256,136', 'thick c-red') + head(300, 110, 256, 136) +
  P('M256,186 Q360,220 300,272', 'thick c-red') + head(330, 240, 300, 272) + P('M160,272 Q100,220 204,186', 'thick c-cold') + head(170, 196, 204, 186) +
  T(100, 80, 'Lungenarterie', 'sm', 'end') + T(340, 80, 'Lungenvene', 'sm', 'start') + T(352, 230, 'Aorta → Arterien', 'sm', 'start') + T(110, 230, 'Venen → Hohlvenen', 'sm', 'end') +
  T(230, 98, 'Lungenkreislauf', 'sm c-mut') + T(230, 228, 'Körperkreislauf', 'sm c-mut'));
const alveole = () => fig(460, 230, 'Gasaustausch im Lungenbläschen', 'Im Lungenbläschen: Sauerstoff geht ins Blut, Kohlenstoffdioxid aus dem Blut in die Atemluft (Diffusion).',
  C(170, 110, 80, 'f-glass thick') + T(170, 104, 'Luft im', 'sm') + T(170, 120, 'Lungenbläschen', 'sm') + L(150, 10, 150, 32) + L(190, 10, 190, 32) +
  P('M240,200 Q280,110 240,20 L272,20 Q312,110 272,200 Z', 'f-hot') + A(214, 80, 268, 80, 'c-red', 9) + A(268, 146, 214, 146, 'c-cold', 9) + T(300, 84, 'O₂ ins Blut', 'sm', 'start') + T(300, 150, 'CO₂ in die Luft', 'sm', 'start') + lab(256, 196, 330, 210, 'Blutkapillare', 'start'));
const atemModell = () => fig(460, 260, 'Glockenmodell der Atmung', 'Glockenmodell: Zieht man die Gummihaut (Zwerchfell) nach unten, wird der Raum größer – die Ballons (Lungen) füllen sich mit Luft.',
  '<g transform="translate(40,0)">' + P('M90,220 L90,80 Q90,40 150,34 L230,34 Q290,40 290,80 L290,220', 'f-glass') + R(178, 8, 24, 60, 'f-bg') + L(190, 8, 190, 70, 'thick') + L(190, 70, 160, 100, 'thick') + L(190, 70, 220, 100, 'thick') +
  C(150, 128, 32, 'f-pink') + C(230, 128, 32, 'f-pink') + P('M90,220 Q190,250 290,220', 'f-sand thick') + L(190, 236, 190, 256, 'thick') + A(220, 240, 220, 258, '', 7) +
  lab(150, 128, 40, 120, 'Lunge (Ballon)', 'end') + lab(190, 40, 300, 16, 'Luftröhre', 'start') + lab(270, 228, 340, 236, 'Zwerchfell', 'start') + lab(286, 120, 330, 120, 'Brustkorb', 'start') + '</g>');
const zellatmung = () => fig(560, 190, 'Zusammenspiel der Organsysteme', 'Verdauung, Atmung und Kreislauf liefern Glucose und Sauerstoff an die Zellen. Dort läuft die Zellatmung ab.',
  box(10, 10, 130, 44, ['Verdauungssystem', 'liefert Glucose']) + box(10, 120, 130, 44, ['Atmungssystem', 'liefert Sauerstoff']) + box(196, 64, 120, 46, ['Blut', 'transportiert'], 'f-hot') +
  A(142, 32, 194, 76, '', 8) + A(142, 142, 194, 98, '', 8) + A(318, 87, 366, 87, '', 8) + box(368, 60, 180, 54, ['Muskelzelle', 'Zellatmung in den Mitochondrien'], 'f-pink') +
  A(458, 116, 458, 150, 'c-mut', 8) + T(458, 168, 'Energie; CO₂ und Wasser', 'sm'));

/* ===================== Immunbiologie ===================== */
const antiY = (x, y, ang, c = 'c-blue') => G(c, `<g transform="rotate(${ang} ${x} ${y})">${L(x, y, x, y + 22, 'thick')}${L(x, y, x - 12, y - 14, 'thick')}${L(x, y, x + 12, y - 14, 'thick')}</g>`);
const antikoerper = () => fig(500, 220, 'Antigen und Antikörper', 'Antikörper (Y) passen genau zu den Antigenen eines Erregers. Sie verklumpen die Erreger; Fresszellen nehmen die Klumpen auf.',
  C(130, 110, 46, 'f-earth') + [0, 60, 120, 180, 240, 300].map(a => { const r = a * Math.PI / 180; return PG([[130 + 46 * Math.cos(r), 110 + 46 * Math.sin(r) - 6], [130 + 58 * Math.cos(r), 110 + 58 * Math.sin(r)], [130 + 46 * Math.cos(r), 110 + 46 * Math.sin(r) + 6]], 'f-red'); }).join('') + T(130, 115, 'Erreger', 'sm') +
  antiY(214, 110, 90) + antiY(130, 28, 180) + antiY(130, 192, 0) + antiY(46, 110, -90) +
  lab(176, 102, 250, 40, 'Antigen', 'start') + lab(222, 116, 250, 160, 'Antikörper', 'start') +
  C(380, 90, 24, 'f-earth') + C(430, 130, 24, 'f-earth') + C(370, 150, 24, 'f-earth') + antiY(404, 110, 45) + antiY(380, 120, 0) + antiY(400, 140, 100) + T(400, 200, 'Verklumpung', 'sm'));
const immunKurve = () => { const x0 = 50, y0 = 190, X = d => x0 + d * 5.2, g = (d, s, h, w) => d < s ? 0 : h * (1 - Math.exp(-(d - s) / w)) * Math.exp(-(d - s) / (w * 6));
  return fig(440, 230, 'Antikörperbildung beim ersten und zweiten Kontakt', 'Beim zweiten Kontakt mit demselben Erreger bilden sich dank der Gedächtniszellen schneller viel mehr Antikörper.',
    axes(x0, y0, 370, 170, 'Zeit in Tagen', 'Antikörper') + curve(smooth(d => y0 - g(d, 5, 60, 4), 0, 30, 60).map(([d, y]) => [X(d), y]), 'thick c-blue') + curve(smooth(d => y0 - g(d, 41, 150, 2), 34, 68, 70).map(([d, y]) => [X(d), y]), 'thick c-red') +
    A(X(0), y0 + 26, X(0), y0 + 6, 'c-mut', 7) + A(X(34), y0 + 26, X(34), y0 + 6, 'c-mut', 7) + T(X(0) + 6, y0 + 32, '1. Kontakt', 'sm', 'start') + T(X(34) + 6, y0 + 32, '2. Kontakt', 'sm', 'start') + T(X(12), y0 - 70, 'langsam, wenig', 'sm c-blue') + T(X(52), 40, 'schnell, viel', 'sm c-red')); };
const impfen = () => { const x0 = 50, y0 = 190, X = d => x0 + d * 4.8;
  return fig(440, 240, 'Aktive und passive Immunisierung', 'Aktive Immunisierung: Schutz baut sich langsam auf und hält lange. Passive: Schutz sofort, aber nur kurz.',
    axes(x0, y0, 370, 170, 'Zeit in Wochen', 'Schutz') + L(x0, y0 - 60, x0 + 360, y0 - 60, 'dash c-mut') + T(x0 + 364, y0 - 64, 'Schutz ausreichend', 'sm', 'end') +
    curve(smooth(d => y0 - 130 * (1 - Math.exp(-d / 3)) * (1 - d / 300), 0, 74, 74).map(([d, y]) => [X(d), y]), 'thick c-blue') + curve(smooth(d => y0 - 140 * Math.exp(-d / 6), 0, 74, 74).map(([d, y]) => [X(d), y]), 'thick c-red') +
    T(X(40), y0 - 140, 'aktiv (Schutzimpfung)', 'sm c-blue') + T(X(14), y0 - 20, 'passiv (Antikörper)', 'sm c-red', 'start')); };

/* ===================== Entwicklung ===================== */
const hormon = () => fig(540, 200, 'Wie Hormone wirken', 'Hormone gelangen über das Blut überall hin, wirken aber nur an Zellen mit passendem Empfänger.',
  C(70, 100, 44, 'f-gas') + T(70, 104, 'Drüse', 'sm') + R(150, 80, 240, 40, 'f-hot', 20) + T(270, 72, 'Blut', 'sm') +
  [[120, 96], [180, 92], [240, 104], [300, 94], [350, 104]].map(([x, y]) => PG([[x, y - 7], [x + 8, y + 6], [x - 8, y + 6]], 'f-ink nos')).join('') + A(112, 100, 150, 100, 'c-mut', 7) +
  C(460, 60, 34, 'f-pink') + PG([[426, 52], [434, 64], [418, 64]], 'f-bg') + L(426, 52, 418, 64) + T(460, 64, 'Zielzelle', 'sm') + A(392, 92, 424, 72, 'c-mut', 7) +
  C(460, 150, 34, 'f-tint') + T(460, 154, 'andere Zelle', 'sm') + T(440, 196, 'kein Empfänger: keine Wirkung', 'sm') + lab(426, 56, 330, 30, 'Empfänger passt', 'end'));
const zyklusHormone = () => { const x0 = 50, y0 = 170, X = d => x0 + d * 13, est = d => 20 + 60 * Math.exp(-((d - 13) ** 2) / 10) + 25 * Math.exp(-((d - 21) ** 2) / 18), pro = d => 8 + 70 * Math.exp(-((d - 21) ** 2) / 16), sch = d => d <= 5 ? 14 - d * 2 : d <= 14 ? 4 + (d - 5) * 2.4 : d <= 26 ? 26 + (d - 14) * .4 : 30 - (d - 26) * 8;
  return fig(460, 270, 'Hormone im Menstruationszyklus', 'Östrogen lässt die Schleimhaut wachsen, Progesteron erhält sie. Sinkt das Progesteron, wird die Schleimhaut abgestoßen (Menstruation).',
    axes(x0, y0, 390, 160, 'Tag', 'Hormonmenge') + [1, 7, 14, 21, 28].map(d => T(X(d), y0 + 16, d, 'sm')).join('') +
    curve(smooth(d => y0 - est(d), 1, 28, 54).map(([d, y]) => [X(d), y]), 'thick c-red') + curve(smooth(d => y0 - pro(d), 1, 28, 54).map(([d, y]) => [X(d), y]), 'thick c-blue') +
    T(X(10), y0 - 86, 'Östrogen', 'sm c-red', 'end') + T(X(23), y0 - 84, 'Progesteron', 'sm c-blue', 'start') + L(X(14), y0, X(14), 20, 'dash c-mut') + T(X(14), 16, 'Eisprung', 'sm') +
    P('M' + smooth(d => 0, 1, 28, 54).map(([d]) => `${r1(X(d))},${r1(232 - sch(d))}`).join(' L') + ` L${X(28)},232 L${X(1)},232 Z`, 'f-pink') + R(X(1), 222, X(5) - X(1), 10, 'f-red nos') + T(X(1), 252, 'Gebärmutterschleimhaut', 'sm', 'start') + T(X(3), 266, 'Menstruation', 'sm')); };
const befruchtung = () => fig(420, 240, 'Befruchtung und Einnistung', '① Eisprung ② Befruchtung im Eileiter ③ Zellteilungen auf dem Weg ④ Einnistung in die Gebärmutterschleimhaut nach etwa einer Woche.',
  frauOrg() + C(108, 88, 5, 'f-gas2') + C(140, 54, 6, 'f-gas2') + C(166, 64, 7, 'f-tint') + C(196, 94, 8, 'f-tint') +
  [[96, 80, '①'], [136, 40, '②'], [170, 48, '③'], [190, 118, '④']].map(([x, y, t]) => T(x, y, t)).join('') + P('M130,52 l-10,-4 m10,4 l-8,6', 'thin') + P('M134,50 q-10,-10 -24,-6', 'thin'));
const embryo = () => fig(420, 280, 'Das Kind in der Gebärmutter', 'Über Plazenta und Nabelschnur wird das Kind versorgt. Die Blutkreisläufe von Mutter und Kind bleiben getrennt.',
  E(200, 140, 150, 120, 'f-pink thick') + E(200, 140, 132, 104, 'f-water') + P('M110,62 Q200,20 290,62 Q260,72 200,64 Q140,72 110,62 Z', 'f-brick') +
  C(170, 124, 34, 'f-bg') + E(222, 166, 52, 40, 'f-bg', -20) + P('M236,196 q20,20 -10,30', 'f-bg') + P('M180,150 Q210,110 200,66', 'thick c-red') +
  lab(160, 56, 60, 24, 'Plazenta (Mutterkuchen)', 'start') + lab(204, 100, 300, 20, 'Nabelschnur', 'start') + lab(300, 150, 350, 210, 'Fruchtwasser', 'start') + lab(340, 190, 380, 262, 'Gebärmutterwand', 'end') + lab(330, 120, 346, 100, 'Fruchtblase', 'start'));
const pearl = () => { const B = [['ohne Verhütung', 85], ['„Aufpassen“', 20], ['Kondom', 13], ['Pille', 7], ['Spirale', .8]];
  return fig(460, 220, 'Pearl-Index bei typischer Anwendung', 'Ungefähre Schwangerschaften pro 100 Frauen in einem Jahr bei typischer Anwendung. Je kleiner, desto sicherer.',
    B.map(([n, v], i) => { const y = 14 + i * 38; return T(120, y + 19, n, 'sm', 'end') + R(130, y + 4, Math.max(3, v * 3.4), 22, i ? 'f-tint' : 'f-hot') + T(136 + Math.max(3, v * 3.4), y + 20, String(v).replace('.', ','), 'sm', 'start'); }).join('')); };

/* ===================== Stoffwechsel der Pflanzen ===================== */
const blatt = () => { let s = R(30, 20, 360, 6, 'f-gas') + Array.from({ length: 12 }, (_, i) => R(30 + i * 30, 26, 30, 22, 'f-bg')).join('') +
    Array.from({ length: 18 }, (_, i) => R(30 + i * 20, 48, 20, 62, 'f-bg', 6) + [0, 1, 2].map(k => E(40 + i * 20, 60 + k * 18, 5, 3, 'f-dleaf')).join('')).join('') +
    [[50, 132], [92, 126], [150, 140], [210, 128], [330, 136], [370, 126], [70, 168], [130, 170], [320, 170], [360, 166]].map(([x, y]) => E(x, y, 20, 13, 'f-bg') + E(x + 4, y, 4, 2.5, 'f-leaf')).join('') +
    C(250, 154, 26, 'f-earth') + C(250, 146, 12, 'f-water') + C(250, 166, 9, 'f-gas2') +
    Array.from({ length: 12 }, (_, i) => i === 6 ? '' : R(30 + i * 30, 188, 30, 18, 'f-bg')).join('') + E(212, 196, 9, 9, 'f-leaf') + E(238, 196, 9, 9, 'f-leaf') + R(30, 206, 360, 4, 'f-gas');
  return fig(560, 230, 'Querschnitt durch ein Laubblatt', 'Querschnitt durch ein Laubblatt (schematisch).',
    s + lab(390, 22, 410, 14, 'Wachsschicht') + lab(390, 38, 410, 40, 'obere Epidermis') + lab(390, 80, 410, 80, 'Palisadengewebe') + lab(370, 140, 410, 136, 'Schwammgewebe') + lab(270, 150, 410, 166, 'Leitbündel') + lab(250, 204, 410, 200, 'untere Epidermis') + lab(225, 206, 240, 226, 'Spaltöffnung mit Schließzellen', 'start')); };
const transport = () => fig(420, 300, 'Wassertransport in der Pflanze', 'Wasser steigt im Holzteil nach oben und verdunstet an den Blättern (Transpiration). Im Siebteil fließt Zuckerlösung zu allen Teilen.',
  R(0, 230, 420, 70, 'f-sand nos') + L(0, 230, 420, 230, 'thin') + pflanzeDraw(170, 230, 170) + A(158, 270, 158, 80, 'c-cold', 10) + A(182, 90, 182, 280, 'c-copper', 10) +
  [[100, 100], [230, 90], [120, 50]].map(([x, y]) => P(`M${x},${y} q6,-8 0,-16 q-6,-8 0,-16`, 'thin c-cold')).join('') +
  T(150, 290, 'Wasser + Mineralstoffe', 'sm c-cold', 'end') + T(260, 290, 'Zucker', 'sm c-copper', 'start') + T(300, 60, 'Transpiration', 'sm c-cold', 'start') + T(300, 110, 'Holzteil: nach oben', 'sm', 'start') + T(300, 130, 'Siebteil: überallhin', 'sm', 'start'));
const osmose = () => fig(440, 260, 'Osmose-Modellversuch', 'Wasser strömt durch die halbdurchlässige Haut zur Zuckerlösung. Der Spiegel im Steigrohr steigt.',
  P('M60,90 L60,240 L280,240 L280,90', 'f-water') + P('M140,30 L140,140 Q140,200 170,200 Q200,200 200,140 L200,30', 'f-bg') + R(166, 10, 8, 120, 'f-bg') + R(166, 30, 8, 100, 'f-gas2 nos') + P('M144,130 Q144,196 170,196 Q196,196 196,130 Z', 'f-gas2') +
  [[160, 160], [180, 150], [170, 180]].map(([x, y]) => C(x, y, 5, 'f-red')).join('') + [[100, 160], [90, 200], [240, 170], [250, 210], [120, 220]].map(([x, y]) => C(x, y, 3, 'f-cold')).join('') +
  A(110, 170, 140, 170, 'c-blue', 7) + A(230, 180, 200, 180, 'c-blue', 7) + A(186, 46, 186, 14, 'c-mut', 7) +
  lab(176, 30, 300, 30, 'Spiegel steigt', 'start') + lab(198, 160, 320, 140, 'halbdurchlässige Haut', 'start') + lab(170, 180, 320, 180, 'Zuckerteilchen', 'start') + lab(250, 210, 320, 220, 'Wasser', 'start'));
const fotosynthese = () => fig(520, 260, 'Die Fotosynthese', 'Fotosynthese im Blatt: Kohlenstoffdioxid + Wasser → Glucose + Sauerstoff, angetrieben vom Licht.',
  leaf(120, 150, 280, -8, 'f-leaf') + C(470, 40, 26, 'f-sun') + A(440, 60, 340, 110, 'c-ray', 10) + T(400, 62, 'Licht', 'sm', 'start') +
  A(60, 60, 170, 120, 'c-mut', 9) + T(60, 50, 'Kohlenstoffdioxid aus der Luft', 'sm', 'start') + A(260, 120, 320, 30, 'c-red', 9) + T(330, 26, 'Sauerstoff', 'sm', 'start') +
  A(40, 240, 140, 162, 'c-cold', 9) + T(40, 254, 'Wasser von der Wurzel', 'sm', 'start') + A(300, 160, 360, 220, 'c-copper', 9) + T(366, 236, 'Glucose → Stärke', 'sm', 'start') + T(250, 152, 'Chloroplasten', 'sm'));
const faktoren = () => { const g1 = smooth(x => 140 - 110 * (1 - Math.exp(-x / 40)), 0, 170), g2 = smooth(x => { const t = x / 170 * 50; return 140 - (t < 28 ? 110 * t / 28 : Math.max(0, 110 - (t - 28) * 9)); }, 0, 170);
  return fig(500, 190, 'Einfluss von Licht und Temperatur auf die Fotosynthese', 'Links: Mit mehr Licht steigt die Fotosynthese bis zu einem Höchstwert. Rechts: Bei der Temperatur gibt es ein Optimum.',
    axes(30, 150, 190, 140, 'Lichtstärke', 'Fotosynthese') + curve(g1.map(([x, y]) => [30 + x, y + 10]), 'thick c-green') +
    axes(280, 150, 190, 140, 'Temperatur', 'Fotosynthese') + curve(g2.map(([x, y]) => [280 + x, y + 10]), 'thick c-red') + T(375, 176, '0 °C … 50 °C', 'sm') + T(375, 30, 'Optimum', 'sm')); };
const tonne = () => { const H = [150, 170, 90, 160, 140, 175, 165], nm = ['Ca', 'K', 'N', 'P', 'Mg', 'Fe', 'S'];
  return fig(400, 230, 'Gesetz des Minimums', 'Das kürzeste Brett bestimmt, wie hoch das Wasser steht – der knappste Nährstoff begrenzt das Wachstum.',
    R(80, 220 - 90, 250, 90, 'f-water nos') + H.map((h, i) => R(80 + i * 36, 220 - h, 34, h, i === 2 ? 'f-hot' : 'f-wood', 4) + T(97 + i * 36, 214 - h + 20, nm[i], 'sm')).join('') + L(76, 130, 334, 130, 'dash c-blue') + T(340, 134, 'Wachstum', 'sm', 'start')); };
const assim = () => fig(560, 170, 'Fotosynthese und Zellatmung', 'Fotosynthese baut Glucose auf (Assimilation), die Zellatmung baut sie ab (Dissimilation). Die Stoffe bilden einen Kreislauf.',
  box(10, 50, 170, 60, ['Kohlenstoffdioxid', '+ Wasser']) + box(380, 50, 170, 60, ['Glucose', '+ Sauerstoff']) +
  P('M190,62 Q280,10 370,62', 'thick c-green') + head(300, 28, 370, 62) + P('M370,98 Q280,150 190,98', 'thick c-red') + head(260, 132, 190, 98) +
  T(280, 22, 'Fotosynthese (nur im Licht)', 'sm c-green') + T(280, 160, 'Zellatmung (immer, in allen Zellen)', 'sm c-red') + T(280, 84, 'Lichtenergie wird zu Energie für die Zelle', 'sm'));
const historisch = () => fig(380, 220, 'Van Helmonts Weidenversuch', 'Van Helmont (um 1640): Die Weide nahm in 5 Jahren um 74 kg zu, die Erde verlor nur etwa 57 g. Woher stammt die Masse?',
  P('M100,200 L120,120 L260,120 L280,200 Z', 'f-sand') + L(190, 120, 190, 30, 'thick c-rope') + P('M190,60 q-40,-10 -60,20 M190,50 q40,-10 60,20 M190,40 q-30,-20 -50,0 M190,40 q30,-20 50,0', 'c-green') +
  T(190, 160, '90,7 kg Erde', 'sm') + T(190, 182, '→ 90,6 kg', 'sm') + T(60, 50, '2,3 kg', 'sm') + T(60, 70, '→ 76,7 kg', 'sm') + A(80, 56, 150, 56, 'c-mut', 7) + T(310, 80, 'nur gegossen', 'sm'));

/* ===================== Einfügen ===================== */
const ADD = {
  lebewesen: [['Die Kennzeichen des Lebens', kennzeichen], ['Lebewesen ordnen', ordnen]],
  wirbeltiere: [['Wechselwarm und gleichwarm', temperatur], ['Das Hühnerei', hühnerei], ['Nahrungsketten', nahrungskette], ['Stammesgeschichte und Verwandtschaft', stammbaum]],
  pubertaet: [['Geschlechtsorgane der Frau', frau], ['Geschlechtsorgane des Mannes', mann], ['Eireifung und Menstruation', zyklus]],
  samenpflanzen: [['Der Grundbauplan der Samenpflanzen', bauplan], ['Der Blütenbau', bluete], ['Bestäubung und Befruchtung', bestaeubung], ['Samen und Keimung', keimung]],
  zelle: [['Das Lichtmikroskop', mikroskop], ['Pflanzenzelle und Tierzelle', zellen], ['Zellteilung', teilung], ['Systemebenen: Zelle, Gewebe, Organ', ebenen]],
  mikroorganismen: [['Bakterien: Bau und Formen', bakFormen], ['Bakterien: Bau und Formen', bakZelle], ['Vermehrung von Bakterien', wachstum], ['Zersetzer in der Natur', stoffkreislauf], ['Die alkoholische Gärung', gaerung]],
  wirbellose: [['Der Regenwurm', regenwurm], ['Insekten: Bau und Angepasstheit', insekt], ['Metamorphose der Insekten', meta], ['Verhalten untersuchen: der Wahlversuch', wahl]],
  ernaehrung: [['Energie aus der Nahrung', energie], ['Der Weg der Nahrung', verdauung], ['Enzyme', enzym], ['Die Darmzotten', zotten]],
  kreislauf: [['Gasaustausch in den Lungenbläschen', alveole], ['Ein- und Ausatmen', atemModell], ['Das Herz', herz], ['Der doppelte Blutkreislauf', kreislauf], ['Zellatmung: Energie für die Muskeln', zellatmung]],
  immunbiologie: [['Die spezifische Abwehr', antikoerper], ['Die spezifische Abwehr', immunKurve], ['Impfen: aktive und passive Immunisierung', impfen]],
  entwicklung: [['Hormone als Botenstoffe', hormon], ['Die hormonelle Steuerung des Menstruationszyklus', zyklusHormone], ['Befruchtung und Einnistung', befruchtung], ['Schwangerschaft', embryo], ['Schwangerschaftsverhütung', pearl]],
  pflanzen: [['Der Bau des Laubblatts', blatt], ['Wurzel und Sprossachse', transport], ['Diffusion und Osmose', osmose], ['Die Fotosynthese', fotosynthese], ['Was die Fotosynthese beeinflusst', faktoren], ['Assimilation und Dissimilation', assim], ['Historische Experimente', historisch], ['Mineralsalze und Düngung', tonne]],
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
