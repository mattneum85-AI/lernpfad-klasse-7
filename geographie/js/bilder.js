// Anschauliche Skizzen für das Merkwissen im Fach Geographie – selbst gezeichnet (SVG), schematisch, funktionieren offline und im Druck.
// Jedes Bild wird am Ende des passenden Abschnitts (<h3>…</h3>) eingefügt.
{
const { N } = LP;
const r1 = n => Math.round(n * 10) / 10;
const cl = c => (c ? ` class="${c}"` : '');
const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${cl(c)}/>`;
const P = (d, c) => `<path d="${d}"${cl(c)}/>`;
const R = (x, y, w, h, c, rx = 0) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}"${rx ? ` rx="${rx}"` : ''}${cl(c)}/>`;
const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)}/>`;
const E = (x, y, rx, ry, c) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}"${cl(c)}/>`;
const PG = (pts, c) => `<polygon points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const T = (x, y, s, c, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${cl(c)}>${s}</text>`;
const G = (c, ...inner) => `<g class="${c}">${inner.join('')}</g>`;
const head = (x1, y1, x2, y2, s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1), p = b => [x2 - s * Math.cos(a - b), y2 - s * Math.sin(a - b)]; return PG([[x2, y2], p(.42), p(-.42)], 'ah'); };
const A = (x1, y1, x2, y2, c = '', s = 10) => { const a = Math.atan2(y2 - y1, x2 - x1); return G(c, L(x1, y1, x2 - s * .6 * Math.cos(a), y2 - s * .6 * Math.sin(a)), head(x1, y1, x2, y2, s)); };
const fig = (w, h, alt, cap, inner) => `<figure class="ill" style="max-width:${Math.round(w * 1.3)}px"><svg class="il" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
const box = (x, y, w, h, lines, c = 'f-tint') => R(x, y, w, h, c, 8) + lines.map((t, i) => T(x + w / 2, y + h / 2 + 5 + (i - (lines.length - 1) / 2) * 16, t, i ? 'sm' : '')).join('');

/* Erde: Jahreszeiten */
const jahreszeiten = () => {
  const earth = (x, lab, tilt) => { const a = tilt * Math.PI / 180, dx = Math.sin(a) * 30, dy = Math.cos(a) * 30;
    return C(x, 110, 24, 'f-water c-blue') + L(x - dx, 110 + dy, x + dx, 110 - dy, 'c-red') + T(x, 160, lab, 'sm'); };
  return fig(420, 175, 'Erde auf ihrer Bahn um die Sonne am 21. Juni und am 21. Dezember; die Achse zeigt immer in dieselbe Richtung', 'Die schräge Erdachse zeigt immer in dieselbe Richtung. Am 21. Juni ist die Nordhalbkugel der Sonne zugeneigt (Sommer bei uns), am 21. Dezember abgewandt (Winter).',
    E(210, 110, 160, 40, 'dash c-mut') + C(210, 110, 26, 'f-sun') + T(210, 115, 'Sonne', 'sm') + earth(50, '21. Juni', 23.5) + earth(370, '21. Dezember', 23.5) + T(50, 70, 'Nordpol zur Sonne', 'sm') + T(370, 70, 'Nordpol von der Sonne weg', 'sm'));
};
/* Maßstabsleiste */
const massstab = () => fig(380, 90, 'Maßstabsleiste 1 zu 100 000: 1 cm entspricht 1 km', 'Eine Maßstabsleiste: Bei 1 : 100 000 entspricht jeder Zentimeter auf der Karte einem Kilometer in der Wirklichkeit.',
  [0, 1, 2, 3, 4, 5].map(i => (i < 5 ? R(30 + i * 60, 30, 60, 12, i % 2 ? 'f-bg' : 'f-ink') : '') + L(30 + i * 60, 26, 30 + i * 60, 46) + T(30 + i * 60, 64, i + ' km', 'sm')).join('') + T(190, 18, 'Maßstab 1 : 100 000 (1 Kästchen = 1 cm)', 'sm'));
/* Deutschland: Profil Nord–Süd */
const profilD = () => fig(460, 190, 'Profil durch Deutschland von Nord nach Süd: Küste, Tiefland, Mittelgebirge, Alpenvorland, Alpen', 'Profil von der Nordsee bis zu den Alpen (stark überhöht): Das Land steigt von Norden nach Süden an.',
  P('M10,150 L60,148 L130,140 L170,120 L195,95 L215,115 L240,100 L265,120 L290,125 L330,118 L360,110 L385,60 L400,30 L415,55 L430,40 L450,80 L450,160 L10,160 Z', 'f-sand') + R(0, 148, 30, 12, 'f-water nos') +
  T(25, 178, 'Küste', 'sm') + T(95, 178, 'Tiefland', 'sm') + T(230, 178, 'Mittelgebirge', 'sm') + T(325, 178, 'Alpenvorland', 'sm') + T(415, 178, 'Alpen', 'sm') + T(195, 85, 'Brocken', 'sm') + T(400, 20, 'Zugspitze', 'sm') + L(10, 160, 450, 160));
/* Gezeiten */
const gezeiten = () => fig(400, 150, 'Gezeiten: Hochwasser und Niedrigwasser im Watt am Deich', 'Bei Flut steht das Wasser bis an den Deich (Hochwasser), bei Ebbe fällt das Watt trocken (Niedrigwasser). Zwischen Hoch- und Niedrigwasser liegen etwa sechs Stunden.',
  P('M10,120 L250,110 L320,60 L345,40 L370,40 L390,60 L390,140 L10,140 Z', 'f-sand') + R(10, 74, 300, 46, 'f-water nos') + L(10, 74, 300, 74, 'c-blue') + L(10, 112, 240, 112, 'c-blue dash') +
  T(120, 66, 'Hochwasser (Flut)', 'sm') + T(120, 132, 'Niedrigwasser (Ebbe): Watt fällt trocken', 'sm') + T(355, 30, 'Deich', 'sm'));
/* Bruchschollengebirge */
const bruch = () => fig(420, 170, 'Bruchschollen: eine gehobene Scholle (Horst) und eine abgesenkte Scholle (Graben)', 'Bruchschollengebirge: Gesteinsschichten zerbrechen; eine Scholle wird gehoben (Horst, z. B. Harz), eine andere abgesenkt (Graben, z. B. Oberrheingraben).',
  R(20, 80, 120, 70, 'f-sand') + R(140, 40, 120, 110, 'f-brick') + R(260, 100, 140, 50, 'f-sand') + L(140, 30, 140, 160, 'c-red thick') + L(260, 30, 260, 160, 'c-red thick') +
  A(200, 60, 200, 30, 'c-red') + T(200, 25, 'gehoben: Horst', 'sm') + A(330, 70, 330, 95, 'c-red') + T(330, 62, 'abgesenkt: Graben', 'sm') + T(80, 72, 'Scholle', 'sm'));
/* Flusslauf */
const fluss = () => fig(440, 150, 'Flusslauf vom Gebirge zum Meer: Quelle, Oberlauf, Mittellauf, Unterlauf, Mündung', 'Der Fluss von der Quelle bis zur Mündung: im Oberlauf steil und schnell, im Unterlauf flach, langsam und mit Flussschlingen.',
  P('M10,30 L60,40 L120,80 L200,105 L300,118 L430,122 L430,140 L10,140 Z', 'f-sand') + P('M20,34 C50,44 80,60 110,76 C150,92 170,98 210,104 C240,96 260,118 300,114 C330,108 350,128 380,118 L430,122', 'c-blue thick') +
  T(20, 22, 'Quelle', 'sm') + T(75, 72, 'Oberlauf', 'sm') + T(200, 92, 'Mittellauf', 'sm') + T(330, 104, 'Unterlauf', 'sm') + T(410, 112, 'Mündung', 'sm'));
/* Europa: glaziale Serie */
const glazial = () => fig(460, 170, 'Glaziale Serie: Gletscher, Grundmoräne, Endmoräne, Sander, Urstromtal', 'Glaziale Serie in der Eiszeit: Unter dem Eis entsteht die Grundmoräne, an seinem Rand die Endmoräne; davor schüttet das Schmelzwasser den Sander auf und fließt im Urstromtal ab.',
  P('M10,60 L150,60 L200,100 L10,100 Z', 'f-glass') + T(70, 52, 'Gletscher', 'sm') + P('M10,110 L190,108 C205,90 225,90 240,108 L330,118 L360,135 L400,135 L430,118 L450,118 L450,150 L10,150 Z', 'f-sand') +
  T(100, 128, 'Grundmoräne', 'sm') + T(215, 82, 'Endmoräne', 'sm') + T(290, 108, 'Sander', 'sm') + T(380, 160, 'Urstromtal', 'sm') + A(250, 112, 360, 128, 'c-blue', 8) + R(370, 128, 30, 5, 'f-water nos'));
/* Höhenstufen der Alpen */
const hoehe = () => fig(380, 200, 'Höhenstufen der Alpen von Laubwald bis Schnee und Eis', 'Höhenstufen in den Nordalpen: Mit jeder Stufe wird es kälter, die Pflanzen ändern sich.',
  PG([[190, 15], [350, 190], [30, 190]], 'f-sand') + PG([[190, 15], [222, 50], [158, 50]], 'f-glass') +
  [[50, 'Schnee und Eis', 'über 3 000 m'], [85, 'Fels und Schutt', ''], [120, 'Matten (Almen)', '2 000–2 500 m'], [150, 'Nadelwald', '1 500–2 000 m'], [180, 'Laub- und Mischwald', 'unter 1 500 m']].map(([y, t, h]) => L(30, y, 350, y, 'thin c-mut dash') + T(372, y - 4, t, 'sm', 'end') + (h ? T(8, y - 4, h, 'sm', 'start') : '')).join(''));
/* Gradnetz */
const gradnetz = () => {
  let s = C(150, 120, 100, 'f-water c-blue');
  [-60, -30, 0, 30, 60].forEach(b => { const y = 120 - Math.sin(b * Math.PI / 180) * 100, rx = Math.cos(b * Math.PI / 180) * 100; s += E(150, y, rx, rx * .18, b ? 'thin' : 'c-red'); s += T(258 + (b ? 0 : 6), y + 4, b ? Math.abs(b) + '° ' + (b > 0 ? 'N' : 'S') : 'Äquator 0°', 'sm', 'start'); });
  [-60, -30, 0, 30, 60].forEach(l => { s += E(150, 120, Math.abs(Math.sin(l * Math.PI / 180)) * 100 || .1, 100, l ? 'thin' : 'c-red'); });
  return fig(360, 240, 'Gradnetz: Breitenkreise und Längenhalbkreise mit Äquator und Nullmeridian', 'Gradnetz: Breitenkreise (waagerecht) und Längenhalbkreise (von Pol zu Pol). Rot: Äquator und Nullmeridian.',
    s + T(150, 14, 'Nordpol 90° N', 'sm') + T(150, 236, 'Südpol 90° S', 'sm'));
};
/* Beleuchtungszonen */
const zonen = () => fig(380, 230, 'Beleuchtungszonen: Tropen zwischen den Wendekreisen, Mittelbreiten, Polarzonen', 'Beleuchtungszonen: Tropen zwischen den Wendekreisen, Mittelbreiten bis zu den Polarkreisen, Polarzonen um die Pole.',
  C(150, 115, 100, 'f-bg') + [[66.5, 'Polarkreis'], [23.5, 'Wendekreis'], [0, 'Äquator'], [-23.5, 'Wendekreis'], [-66.5, 'Polarkreis']].map(([b, t]) => { const y = 115 - Math.sin(b * Math.PI / 180) * 100, w = Math.cos(b * Math.PI / 180) * 100; return L(150 - w, y, 150 + w, y, b ? 'dash' : 'c-red') + T(258, y + 4, `${t} ${N(Math.abs(b))}°`, 'sm', 'start'); }).join('') +
  T(150, 120, 'Tropen', '') + T(150, 75, 'Mittelbreiten', 'sm') + T(150, 165, 'Mittelbreiten', 'sm') + T(150, 33, 'Polarzone', 'sm') + T(150, 205, 'Polarzone', 'sm'));
/* Zeitzonen */
const zeitzonen = () => fig(460, 120, 'Zeitzonen: Je 15 Grad nach Osten eine Stunde später', 'Je 15° nach Osten ist es eine Stunde später, nach Westen eine Stunde früher.',
  [-4, -3, -2, -1, 0, 1, 2, 3, 4].map((h, i) => R(14 + i * 48, 30, 48, 44, h === 1 ? 'f-gas2' : i % 2 ? 'f-tint' : 'f-bg') + T(38 + i * 48, 58, (12 + h) + ' Uhr', 'sm') + T(38 + i * 48, 92, (h * 15 === 0 ? '0°' : Math.abs(h * 15) + '° ' + (h < 0 ? 'W' : 'O')), 'sm')).join('') + T(230, 18, 'UTC 12 Uhr am Nullmeridian; gelb: MEZ (UTC + 1)', 'sm') + A(120, 110, 30, 110, '', 8) + T(75, 106, 'früher', 'sm') + A(340, 110, 430, 110, '', 8) + T(385, 106, 'später', 'sm'));
/* Passatkreislauf */
const passat = () => fig(460, 190, 'Passatkreislauf: Aufsteigen am Äquator mit Regen, Absinken an den Wendekreisen mit Trockenheit, Passat am Boden', 'Passatkreislauf: Am Äquator steigt erhitzte Luft auf (Zenitalregen), an den Wendekreisen sinkt sie ab (Wüsten), am Boden weht der Passat zum Äquator.',
  L(10, 160, 450, 160) + T(230, 180, 'Äquator', 'sm') + T(40, 180, 'Wendekreis', 'sm') + T(420, 180, 'Wendekreis', 'sm') +
  A(230, 150, 230, 50, 'c-red') + A(220, 40, 70, 40, 'c-red') + A(240, 40, 390, 40, 'c-red') + A(60, 50, 60, 150, 'c-blue') + A(400, 50, 400, 150, 'c-blue') + A(75, 150, 210, 150, 'c-blue') + A(385, 150, 250, 150, 'c-blue') +
  E(230, 60, 40, 16, 'f-exh nos') + T(230, 64, 'Wolken, Regen', 'sm') + T(60, 100, 'trocken', 'sm', 'end') + T(410, 100, 'trocken', 'sm', 'start') + T(140, 143, 'Passat', 'sm') + T(320, 143, 'Passat', 'sm'));
/* Stockwerkbau Regenwald */
const stockwerk = () => {
  const tree = (x, h, w) => L(x, 190, x, 190 - h, 'c-rope thick') + E(x, 190 - h, w, w * .55, 'f-earth');
  return fig(400, 210, 'Stockwerkbau des tropischen Regenwalds', 'Stockwerkbau: Urwaldriesen bis 60 m, geschlossenes Kronendach in 30–40 m, darunter Baumschicht, am dunklen Boden Sträucher und Kräuter.',
    tree(60, 170, 26) + tree(130, 120, 34) + tree(200, 125, 38) + tree(270, 118, 34) + tree(330, 165, 24) + tree(100, 70, 16) + tree(240, 65, 16) + tree(300, 60, 14) + E(160, 182, 14, 8, 'f-earth') + E(350, 184, 12, 7, 'f-earth') + L(10, 190, 390, 190) +
    T(395, 25, 'Urwaldriesen (bis 60 m)', 'sm', 'end') + T(395, 70, 'Kronendach', 'sm', 'end') + T(395, 128, 'Baumschicht', 'sm', 'end') + T(395, 176, 'Strauch- und Krautschicht', 'sm', 'end'));
};
/* Nährstoffkreislauf */
const naehrstoff = () => fig(420, 150, 'Kurzgeschlossener Nährstoffkreislauf im Regenwald', 'Kurzgeschlossener Nährstoffkreislauf: Nährstoffe gehen von abgestorbenen Pflanzenteilen über Pilze direkt zurück in die Pflanzen; der Boden speichert kaum etwas.',
  box(20, 20, 150, 44, ['Pflanzen', 'speichern Nährstoffe']) + box(250, 20, 150, 44, ['Laub und Holz', 'fallen ab']) + box(135, 96, 150, 44, ['Zersetzer, Pilze', 'schnell, warm, feucht']) +
  A(172, 42, 248, 42) + A(320, 66, 270, 96) + A(150, 96, 100, 66) + T(210, 145, 'nährstoffarmer Boden darunter', 'sm'));
/* Schalenbau */
const schalen = () => fig(380, 230, 'Schalenbau der Erde: Kruste, Mantel, äußerer Kern, innerer Kern', 'Schalenbau der Erde (nicht maßstäblich): Kruste, Mantel bis 2 900 km, äußerer Kern flüssig, innerer Kern fest.',
  C(140, 115, 105, 'f-brick') + C(140, 115, 98, 'f-oil') + C(140, 115, 55, 'f-flame') + C(140, 115, 28, 'f-sun') +
  L(140, 10, 270, 30, 'thin c-mut') + T(272, 34, 'Erdkruste', 'sm', 'start') + L(200, 60, 270, 80, 'thin c-mut') + T(272, 84, 'Erdmantel (bis 2 900 km)', 'sm', 'start') + L(170, 100, 270, 130, 'thin c-mut') + T(272, 134, 'äußerer Kern, flüssig', 'sm', 'start') + L(150, 120, 270, 180, 'thin c-mut') + T(272, 184, 'innerer Kern, fest', 'sm', 'start'));
/* Plattengrenzen */
const platten = () => fig(460, 170, 'Plattengrenzen: divergent mit ozeanischem Rücken, konvergent mit Subduktion und Tiefseegraben', 'Links: Platten driften auseinander, Magma steigt auf, ein ozeanischer Rücken entsteht. Rechts: Die ozeanische Platte taucht unter die kontinentale (Subduktion), es entstehen Tiefseegraben und Vulkane.',
  R(10, 70, 200, 20, 'f-iron') + R(10, 50, 200, 20, 'f-water nos') + PG([[100, 70], [110, 58], [120, 70]], 'f-iron') + A(95, 82, 40, 82, 'c-red', 8) + A(125, 82, 180, 82, 'c-red', 8) + A(110, 130, 110, 95, 'c-red') + T(110, 145, 'Magma steigt auf', 'sm') + T(110, 40, 'ozeanischer Rücken', 'sm') +
  R(240, 50, 110, 20, 'f-water nos') + P('M240,70 L330,70 L400,140 L385,148 L320,84 L240,84 Z', 'f-iron') + P('M340,70 L350,52 L380,45 L400,30 L420,45 L450,50 L450,100 L370,100 Z', 'f-sand') + PG([[395, 32], [400, 18], [405, 32]], 'f-flame') +
  T(338, 96, 'Tiefseegraben', 'sm', 'end') + T(420, 14, 'Vulkan', 'sm') + A(270, 78, 320, 78, 'c-red', 8) + T(400, 160, 'Subduktion', 'sm'));
/* Vulkantypen */
const vulkan = () => fig(440, 140, 'Schichtvulkan steil und explosiv, Schildvulkan flach mit dünnflüssiger Lava', 'Schichtvulkan (links): steil, aus Asche- und Lavaschichten, explosiv. Schildvulkan (rechts): flach, dünnflüssige Lava, ruhige Ausbrüche.',
  PG([[30, 120], [110, 30], [190, 120]], 'f-sand') + P('M60,120 L110,60 L160,120', 'thin c-mut') + P('M80,120 L110,85 L140,120', 'thin c-mut') + E(110, 22, 22, 9, 'f-exh nos') + L(110, 120, 110, 32, 'c-red thick') +
  P('M230,120 Q330,40 430,120 Z', 'f-sand') + L(330, 120, 330, 82, 'c-red thick') + P('M330,82 Q360,90 400,112', 'c-red') + T(110, 136, 'Schichtvulkan', 'sm') + T(330, 136, 'Schildvulkan', 'sm'));
/* Gesteinskreislauf */
const gestein = () => fig(440, 200, 'Gesteinskreislauf zwischen Magmatiten, Sedimentgesteinen und Metamorphiten', 'Gesteinskreislauf: Gesteine verwittern und werden abgelagert, durch Druck und Hitze umgewandelt oder aufgeschmolzen.',
  box(150, 10, 140, 44, ['Magmatite', 'Granit, Basalt']) + box(10, 140, 150, 44, ['Sedimentgesteine', 'Sandstein, Kalkstein']) + box(280, 140, 150, 44, ['Metamorphite', 'Gneis, Marmor']) +
  A(160, 50, 90, 136) + T(95, 90, 'Verwitterung, Ablagerung', 'sm', 'end') + A(162, 162, 276, 162) + T(220, 155, 'Druck, Hitze', 'sm') + A(350, 136, 285, 52) + T(345, 90, 'Aufschmelzen', 'sm', 'start') + A(220, 58, 220, 120, 'dash') + T(225, 105, 'Magma', 'sm', 'start'));
/* Monsun */
const monsun = () => {
  const half = (x, t, hot, toLand) => R(x, 90, 90, 30, 'f-water nos') + R(x + 90, 90, 90, 30, 'f-sand') + T(x + 45, 140, 'Meer', 'sm') + T(x + 135, 140, 'Land', 'sm') + T(x + 90, 18, t, '') +
    (toLand ? A(x + 30, 80, x + 150, 80, 'c-blue') + E(x + 150, 45, 26, 12, 'f-exh nos') + T(x + 150, 49, 'Regen', 'sm') + A(x + 150, 70, x + 150, 35, 'c-red', 8) : A(x + 150, 80, x + 30, 80, 'c-red') + T(x + 90, 70, 'trocken', 'sm')) + T(x + 135, 108, hot, 'sm') + T(x + 45, 108, toLand ? 'kühler' : 'wärmer', 'sm');
  return fig(420, 150, 'Sommermonsun vom Meer zum Land mit Regen, Wintermonsun vom Land zum Meer trocken', 'Sommermonsun (links): Das Land ist wärmer, feuchte Meeresluft strömt ein und regnet ab. Wintermonsun (rechts): Das Land ist kälter, trockene Luft weht zum Meer.', half(10, 'Sommer', 'heiß, Tief', true) + half(230, 'Winter', 'kalt, Hoch', false));
};
/* Dauerfrostboden */
const permafrost = () => fig(400, 160, 'Dauerfrostboden mit sommerlicher Auftauschicht und Haus auf Pfählen', 'Im Sommer taut nur die oberste Schicht auf; darunter bleibt der Boden gefroren. Häuser stehen auf Pfählen, damit ihre Wärme den Boden nicht auftaut.',
  R(10, 70, 380, 20, 'f-sand') + R(10, 90, 380, 60, 'f-cold') + T(380, 84, 'Auftauschicht (Sommer)', 'sm', 'end') + T(380, 130, 'Dauerfrostboden (ganzjährig gefroren)', 'sm', 'end') +
  L(70, 40, 70, 120, 'thick') + L(130, 40, 130, 120, 'thick') + R(55, 15, 90, 25, 'f-wood') + PG([[50, 15], [100, -5], [150, 15]], 'f-brick') + T(100, 58, 'Luft', 'sm'));
/* Meeresboden */
const meeresboden = () => fig(460, 170, 'Profil des Meeresbodens: Schelf, Kontinentalabhang, Tiefseebecken, ozeanischer Rücken, Tiefseegraben', 'Profil des Meeresbodens (stark überhöht): Schelf, Kontinentalabhang, Tiefseebecken, ozeanischer Rücken und Tiefseegraben.',
  R(10, 30, 440, 130, 'f-water nos') + P('M10,30 L40,30 L90,40 L120,100 L200,110 L240,70 L260,60 L280,70 L330,112 L380,115 L400,160 L415,115 L450,30 L450,165 L10,165 Z', 'f-sand') +
  T(60, 24, 'Schelf', 'sm') + T(150, 92, 'Abhang', 'sm') + T(190, 132, 'Tiefseebecken', 'sm') + T(260, 50, 'Rücken', 'sm') + T(395, 108, 'Graben', 'sm', 'end'));
/* Meeresströmungen schematisch */
const stroemung = () => fig(420, 170, 'Warme Strömung vom Golf von Mexiko nach Nordeuropa, kalte Strömung vor Kanada', 'Atlantik schematisch: Der warme Golfstrom und Nordatlantikstrom (rot) bringen Wärme nach Nordwesteuropa, der kalte Labradorstrom (blau) fließt vor Kanada nach Süden.',
  R(10, 10, 400, 150, 'f-water nos') + P('M10,10 L90,10 L110,60 L80,100 L60,160 L10,160 Z', 'f-sand') + P('M300,10 L410,10 L410,160 L330,160 L320,120 L350,90 L310,60 Z', 'f-sand') +
  P('M90,140 C150,120 200,80 260,60 C290,50 300,35 320,25', 'c-red thick') + head(300, 35, 320, 25, 10).replace('class="ah"', 'class="ah c-red"') + P('M150,15 C130,40 120,60 110,90', 'c-blue thick') + head(115, 75, 110, 90, 10).replace('class="ah"', 'class="ah c-blue"') +
  T(55, 80, 'Amerika', 'sm') + T(370, 120, 'Europa, Afrika', 'sm') + T(210, 100, 'Golfstrom', 'sm') + T(160, 40, 'Labradorstrom', 'sm', 'start'));
/* Meereis und Landeis */
const eis = () => fig(420, 140, 'Meereis schwimmt und verdrängt Wasser, Landeis liegt auf Land und fließt beim Schmelzen zusätzlich ins Meer', 'Links: Meereis schwimmt schon im Wasser – schmilzt es, steigt der Meeresspiegel kaum. Rechts: Landeis liegt auf dem Land – schmilzt es, kommt Wasser hinzu.',
  R(10, 60, 180, 70, 'f-water nos') + L(10, 60, 190, 60, 'c-blue') + R(70, 45, 60, 30, 'f-glass') + T(100, 40, 'Meereis', 'sm') +
  R(230, 80, 180, 50, 'f-water nos') + L(230, 80, 410, 80, 'c-blue') + PG([[230, 130], [230, 60], [330, 60], [360, 130]], 'f-sand') + R(240, 30, 80, 30, 'f-glass') + T(280, 24, 'Landeis', 'sm') + A(335, 50, 380, 72, 'c-blue', 8));

const ADD = {
  erde: [['Die Bewegungen der Erde', jahreszeiten], ['Der Maßstab', massstab]],
  deutschland: [['Großlandschaften', profilD], ['Die Küste', gezeiten], ['Die Mittelgebirge', bruch], ['Flüsse prägen den Raum', fluss]],
  europa: [['Eiszeitlich geprägte Landschaften', glazial], ['Die Alpen – ein Hochgebirge', hoehe]],
  ordnung: [['Das Gradnetz der Erde', gradnetz], ['Beleuchtungszonen', zonen], ['Zeitzonen', zeitzonen]],
  orient: [],
  tropen: [['Klima der Tropen', passat], ['Immerfeuchte Tropen: der Regenwald', stockwerk], ['Immerfeuchte Tropen: der Regenwald', naehrstoff]],
  erdgestalt: [['Blick ins Erdinnere', schalen], ['Plattenbewegungen und ihre Folgen', platten], ['Leben mit Naturereignissen', vulkan], ['Gesteine und ihre Nutzung', gestein]],
  asien: [['Naturräumliche Ausstattung', monsun]],
  russland: [['Dauerfrostboden', permafrost]],
  meer: [['Das Weltmeer: Gliederung und Naturraum', meeresboden], ['Meeresströmungen', stroemung], ['Polargebiete: räumlicher Überblick und Naturraum', eis]],
};
// Klimadiagramme aus den Daten als Beispiele
const KD = LP.GEO.kd, kfig = (st, cap) => () => `<figure class="ill" style="max-width:440px">${KD(st, { info: true })}<figcaption>${cap}</figcaption></figure>`;
ADD.europa.push(['Klimadiagramme lesen', kfig('Magdeburg', 'Klimadiagramm von Magdeburg: Regen in allen Monaten, wärmster Monat Juli/August mit 19 °C, kältester Januar mit 1 °C.')]);
ADD.ordnung.push(['Klimadiagramme auswerten', kfig('Rom', 'Rom: Von Mai bis August liegen die Säulen unter der Temperaturkurve – diese Monate sind arid (trocken).')]);
ADD.orient.push(['Wüsten: Entstehung und Formen', kfig('Kairo', 'Kairo: Alle Monate sind arid; im Sommer fast 30 °C, kaum Niederschlag.')]);
ADD.tropen.push(['Wechselfeuchte Tropen: die Savannen', kfig('Kano', 'Kano (Nigeria): fünf humide Monate in der Regenzeit, danach lange Trockenzeit – Trockensavanne.')]);
ADD.russland.push(['Naturräumliche Ausstattung', kfig('Jakutsk', 'Jakutsk in Ostsibirien: Die Temperatur schwankt zwischen −39 °C und 19 °C – ausgeprägtes Landklima.')]);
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
