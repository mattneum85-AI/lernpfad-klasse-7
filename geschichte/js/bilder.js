// Anschauliche Skizzen für das Merkwissen im Fach Geschichte – selbst gezeichnet (SVG), schematisch, funktionieren offline und im Druck.
// Jedes Bild wird am Ende des passenden Abschnitts (<h3>…</h3>) eingefügt.
{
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

/* Quellen: Zeitstrahl über Christi Geburt */
const zeitstrahl = () => {
  const X = y => 45 + (y + 2000) / 4000 * 350;
  let s = A(30, 70, 425, 70, '', 10);
  for (let y = -2000; y <= 2000; y += 500) s += L(X(y), y % 1000 ? 64 : 60, X(y), y % 1000 ? 76 : 80, y ? '' : 'thick') + (y % 1000 ? '' : T(X(y), 98, y < 0 ? `${-y} v. Chr.` : y ? `${y} n. Chr.` : 'Chr. Geburt', 'sm'));
  for (const [y, t, up] of [[-1600, 'Nebra', 1], [-776, 'Olympia', 0], [800, 'Karl d. Gr.', 1], [1517, 'Luther', 0]]) s += C(X(y), 70, 4, 'f-ink c-red') + T(X(y), up ? 50 : 118, t, 'sm');
  s += A(205, 20, 45, 20, 'c-blue', 8) + T(125, 14, 'v. Chr.: rückwärts zählen', 'sm') + A(235, 20, 395, 20, 'c-blue', 8) + T(315, 14, 'n. Chr.: vorwärts zählen', 'sm');
  return fig(440, 128, 'Zeitstrahl von 2000 vor Christus bis 2000 nach Christus mit gleichen Abständen für je 500 Jahre', 'Gleiche Abstände für gleiche Zeitspannen: Hier steht jeder kleine Strich für 500 Jahre. Vor Christi Geburt wird rückwärts gezählt, danach vorwärts.', s);
};
/* Quellen: Grabungsschichten */
const schichten = () => {
  const L4 = [['heutiger Boden', 'f-earth'], ['Mittelalter: Tonscherbe', 'f-sand'], ['Römerzeit: Münze', 'f-brick'], ['Steinzeit: Faustkeil', 'f-half']];
  let s = '';
  L4.forEach(([t, c], i) => { s += R(20, 10 + i * 34, 300, 34, c + ' thin') + T(170, 32 + i * 34, t, 'sm'); });
  s += A(350, 16, 350, 140, 'c-red', 10) + T(380, 70, 'älter', 'sm') + T(380, 86, 'nach', 'sm') + T(380, 102, 'unten', 'sm');
  return fig(420, 152, 'Schnitt durch eine Ausgrabung mit vier Schichten, die nach unten immer älter werden', 'Bei einer Ausgrabung liegen ungestörte Schichten wie Seiten eines Buches übereinander: Was tiefer liegt, ist meist älter.', s);
};
/* Frühgeschichte: Himmelsscheibe (schematisch) */
const nebra = () => {
  let s = C(110, 90, 76, 'f-neut') + C(80, 70, 15, 'f-sun nos') + P('M138 58 a22 22 0 1 0 6 40 a17 17 0 1 1 -6 -40 Z', 'f-sun nos');
  const st = [[70, 115], [95, 128], [130, 125], [150, 112], [60, 95], [110, 40], [90, 32], [140, 140], [100, 110], [120, 102], [112, 112], [104, 98], [125, 84]];
  for (const [x, y] of st) s += C(x, y, 3.2, 'f-sun nos');
  s += P('M44 52 A76 76 0 0 0 44 128', 'thick c-copper') + P('M176 52 A76 76 0 0 1 176 128', 'thick c-copper') + P('M80 152 Q110 170 140 152', 'c-copper');
  s += T(210, 40, 'Sonne oder Vollmond', 'sm', 'start') + L(97, 66, 206, 36, 'thin c-mut') + T(210, 70, 'Mondsichel', 'sm', 'start') + L(150, 72, 206, 66, 'thin c-mut') + T(210, 100, 'Sterne (Plejaden)', 'sm', 'start') + L(126, 104, 206, 96, 'thin c-mut') + T(210, 130, 'Horizontbögen', 'sm', 'start') + L(180, 110, 206, 126, 'thin c-mut') + T(210, 160, 'Schiff (Sonnenbarke?)', 'sm', 'start') + L(140, 156, 206, 156, 'thin c-mut');
  return fig(360, 175, 'Schematische Zeichnung der Himmelsscheibe von Nebra mit Sonne, Mondsichel, Sternen, Horizontbögen und Schiff', 'Die Himmelsscheibe von Nebra (schematisch): Die Horizontbögen umfassen etwa 82° – so weit wandert der Sonnenuntergang am Horizont bei Nebra zwischen Sommer- und Winteranfang.', s);
};
/* Ägypten: Gesellschaftspyramide */
const agpyr = () => {
  const B = [['Pharao', 45], ['Wesir, Priester, Beamte', 80], ['Schreiber', 115], ['Handwerker und Händler', 150], ['Bauern', 185], ['Sklaven', 205]];
  let s = PG([[210, 8], [20, 205], [400, 205]], 'f-sand');
  let y0 = 8;
  for (const [t, y] of B) { const w = (y - 8) / 197 * 190; if (y < 205) { s += L(210 - w, y, 210 + w, y, 'thin'); s += T(210, (y0 + y) / 2 + 5, t, y0 === 8 ? '' : 'sm'); } y0 = y; }
  s += T(210, 222, 'Sklaven (meist Kriegsgefangene)', 'sm');
  return fig(420, 230, 'Pyramide der ägyptischen Gesellschaft: oben der Pharao, darunter Wesir, Priester und Beamte, Schreiber, Handwerker und Händler, unten die Bauern und Sklaven', 'Die ägyptische Gesellschaft war wie eine Pyramide aufgebaut: oben wenige Mächtige, unten die vielen Bauern, die mit ihren Abgaben alle anderen ernährten.', s);
};
/* Athen: Wer durfte mitbestimmen? */
const athen = () => {
  const P4 = [['Bürger', 15, 'f-red'], ['Frauen und Kinder der Bürger', 40, 'f-tint'], ['Metöken', 15, 'f-sand'], ['Sklaven', 30, 'f-half']];
  let s = '', x = 20;
  for (const [t, p, c] of P4) { const w = p * 3.8; s += R(x, 30, w, 50, c + ' thin') + T(x + w / 2, 60, p + ' %', 'sm') + (x > 20 ? T(x + w / 2, x < 100 ? 22 : 100, t, 'sm') : ''); x += w; }
  s += A(48, 100, 48, 84, 'c-red', 8) + T(20, 118, 'Bürger: nur sie stimmten ab', 'sm', 'start');
  return fig(420, 125, 'Balken mit den Anteilen der Einwohner Athens: Bürger etwa 15 Prozent, Frauen und Kinder der Bürger 40 Prozent, Metöken 15 Prozent, Sklaven 30 Prozent', 'Einwohner Attikas um 430 v. Chr. (grobe Schätzung): Nur die erwachsenen männlichen Bürger – etwa jeder siebte Einwohner – durften in der Volksversammlung abstimmen.', s);
};
/* Mittelalter: Lehnspyramide */
const lehen = () => {
  const lv = [['König', 150, 120], ['Kronvasallen', 110, 200], ['Untervasallen (Ritter)', 70, 280], ['Bauern', 30, 360]];
  let s = '';
  lv.forEach(([t, x, w], i) => { s += box(210 - w / 2, 10 + i * 50, w, 32, [t], i === 3 ? 'f-sand' : 'f-tint'); });
  for (let i = 0; i < 3; i++) { const y = 42 + i * 50; s += A(150 - i * 30, y, 150 - i * 30, y + 18, 'c-field', 7) + A(270 + i * 30, y + 18, 270 + i * 30, y, 'c-red', 7); }
  s += T(20, 220, 'nach unten: Lehen (Land) und Schutz', 'sm c-field', 'start') + T(20, 236, 'nach oben: Treue, Kriegsdienst, Abgaben und Frondienste', 'sm c-red', 'start');
  return fig(420, 244, 'Lehnspyramide: Der König verleiht Land an Kronvasallen, diese an Untervasallen; die Bauern bewirtschaften das Land. Nach oben fließen Treue, Dienste und Abgaben', 'Lehnswesen und Grundherrschaft: Jeder Herr gibt Land und Schutz nach unten, jeder Vasall schuldet Treue und Dienst nach oben.', s);
};
/* Mittelalter: Dreifelderwirtschaft als Kreislauf */
const dreifeld = () => {
  const pos = [[210, 32], [340, 150], [80, 150]], lab = [['Wintergetreide', 'Roggen, Weizen'], ['Sommergetreide', 'Hafer, Gerste'], ['Brache', 'Vieh weidet, düngt']];
  let s = '';
  pos.forEach(([x, y], i) => { s += box(x - 70, y - 22, 140, 44, lab[i], i === 2 ? 'f-earth' : 'f-sand'); });
  s += A(280, 50, 330, 124, 'c-blue') + A(268, 160, 152, 160, 'c-blue') + A(92, 124, 140, 50, 'c-blue');
  s += T(210, 110, 'jedes Jahr', 'sm') + T(210, 126, 'ein Feld weiter', 'sm');
  return fig(420, 185, 'Kreislauf der Dreifelderwirtschaft: Wintergetreide, dann Sommergetreide, dann Brache, dann wieder Wintergetreide', 'Jedes Feld wechselt jedes Jahr: Wintergetreide → Sommergetreide → Brache. So tragen jedes Jahr zwei von drei Feldern.', s);
};
/* Mittelalter: Plan einer Stadt */
const stadt = () => {
  let s = P('M0 190 C80 175 140 200 210 188 S340 175 420 190 L420 210 L0 210 Z', 'f-water nos') + T(360, 204, 'Fluss', 'sm');
  s += E(200, 100, 150, 80, 'f-tint thick');
  for (const [x, y] of [[50, 100], [350, 100], [200, 20]]) s += R(x - 10, y - 10, 20, 20, 'f-brick');
  s += T(200, 12, 'Tor', 'sm') + T(34, 84, 'Tor', 'sm');
  s += R(165, 80, 70, 44, 'f-sand thin') + T(200, 106, 'Markt', 'sm') + R(240, 84, 30, 22, 'f-brick thin') + T(256, 120, 'Rathaus', 'sm');
  s += PG([[120, 70], [140, 50], [160, 70], [160, 110], [120, 110]], 'f-half thin') + T(140, 128, 'Kirche', 'sm');
  s += R(260, 140, 50, 26, 'f-half thin') + T(285, 158, 'Burg', 'sm') + C(110, 150, 4, 'f-ink') + T(110, 168, 'Roland', 'sm');
  s += T(395, 60, 'Stadtmauer', 'sm', 'end');
  return fig(420, 210, 'Schematischer Plan einer mittelalterlichen Stadt mit Mauer, Toren, Markt, Rathaus, Kirche, Burg und Fluss', 'Typische Stadt im Mittelalter (schematisch): Mauer mit Toren, in der Mitte Markt und Rathaus, daneben die Hauptkirche; oft entstand die Stadt an einer Burg und an einem Fluss.', s);
};
/* Entdeckungen: Dreieckshandel */
const dreieck = () => {
  let s = box(10, 80, 110, 40, ['Amerika'], 'f-sand') + box(250, 10, 110, 40, ['Europa']) + box(250, 160, 110, 40, ['Afrika'], 'f-sand');
  s += A(305, 54, 305, 156, 'c-blue') + T(315, 100, 'Waffen, Stoffe,', 'sm', 'start') + T(315, 116, 'Alkohol', 'sm', 'start');
  s += A(246, 176, 124, 116, 'c-red') + T(170, 172, 'versklavte Menschen', 'sm c-red');
  s += A(124, 84, 246, 32, 'c-blue') + T(170, 40, 'Zucker, Baumwolle,', 'sm') + T(170, 56, 'Tabak, Silber', 'sm');
  return fig(420, 205, 'Dreieckshandel über den Atlantik: Waren von Europa nach Afrika, versklavte Menschen von Afrika nach Amerika, Plantagenprodukte von Amerika nach Europa', 'Der transatlantische Dreieckshandel: Auf jeder Strecke machten europäische Händler Gewinn – auf Kosten von Millionen verschleppter Menschen.', s);
};
/* Absolutismus: alle Gewalt beim König */
const absol = () => {
  let s = box(140, 10, 140, 44, ['König', 'von Gottes Gnaden']);
  const B = [['Gesetze', 'macht er selbst', 10], ['Regierung', 'Beamte, Heer', 150], ['Gerichte', 'oberster Richter', 290]];
  for (const [t, u, x] of B) s += A(210, 56, x + 60, 100, 'c-red', 9) + box(x, 104, 120, 44, [t, u]);
  return fig(420, 156, 'Im Absolutismus liegen Gesetzgebung, Regierung und Rechtsprechung allein beim König', 'Absolutismus: Alle Staatsgewalt liegt in einer Hand. Niemand kontrolliert den König – nur Gott, so die Vorstellung.', s);
};
/* Revolution: Gewaltenteilung */
const gewalten = () => {
  const B = [['Legislative', 'Gesetze machen', 'Parlament', 10], ['Exekutive', 'Gesetze ausführen', 'Regierung', 150], ['Judikative', 'Recht sprechen', 'Gerichte', 290]];
  let s = '';
  for (const [t, a, w, x] of B) s += R(x, 40, 120, 70, 'f-tint', 8) + T(x + 60, 64, t) + T(x + 60, 82, a, 'sm') + T(x + 60, 98, w, 'sm');
  s += A(132, 66, 148, 66, 'c-blue', 7) + A(148, 84, 132, 84, 'c-blue', 7) + A(272, 66, 288, 66, 'c-blue', 7) + A(288, 84, 272, 84, 'c-blue', 7);
  s += P('M70 112 Q210 160 350 112', 'dash c-blue') + T(210, 30, 'kontrollieren sich gegenseitig', 'sm c-blue') + T(210, 150, 'Die Macht geht vom Volk aus (Wahlen).', 'sm');
  return fig(420, 160, 'Gewaltenteilung: Legislative, Exekutive und Judikative sind getrennt und kontrollieren sich gegenseitig', 'Gewaltenteilung nach Montesquieu: Drei getrennte Gewalten bremsen und kontrollieren einander – so kann niemand seine Macht missbrauchen.', s);
};
/* Revolution: Ständepyramide 1789 */
const staende = () => {
  let s = PG([[210, 10], [30, 190], [390, 190]], 'f-sand') + L(186, 34, 234, 34, 'thin') + L(170, 50, 250, 50, 'thin');
  s += T(262, 30, '1. Stand: Klerus, 0,5 %', 'sm', 'start') + L(214, 26, 258, 26, 'thin c-mut') + T(262, 52, '2. Stand: Adel, 1,5 %', 'sm', 'start') + L(244, 44, 258, 48, 'thin c-mut');
  s += T(210, 130, '3. Stand: Bürger, Handwerker,', 'sm') + T(210, 146, 'Bauern, Arbeiter – 98 %', 'sm') + T(210, 170, 'zahlt fast alle Steuern', 'sm c-red');
  return fig(420, 198, 'Ständepyramide in Frankreich 1789: Klerus etwa 0,5 Prozent, Adel etwa 1,5 Prozent, Dritter Stand etwa 98 Prozent der Bevölkerung', 'Die Ständegesellschaft 1789: Zwei winzige Stände hatten die Vorrechte, der Dritte Stand trug die Lasten – und hatte in den Generalständen trotzdem nur eine von drei Stimmen.', s);
};
/* Nation: Zeitstrahl 1800–1875 */
const nzeit = () => {
  const X = y => 20 + (y - 1800) / 75 * 390;
  let s = A(14, 70, 425, 70, '', 10);
  for (let y = 1800; y <= 1875; y += 25) s += L(X(y), 62, X(y), 78) + T(X(y), 96, y, 'sm');
  const ev = [[1806, 'Ende des Alten Reiches', 1], [1815, 'Wiener Kongress', 0], [1832, 'Hambach', 1], [1848, 'Paulskirche', 0], [1866, 'Krieg gegen Österreich', 1], [1871, 'Reichsgründung', 0]];
  for (const [y, t, up] of ev) s += C(X(y), 70, 4, 'f-ink c-red') + T(y === 1806 ? X(y) - 8 : X(y), up ? (y === 1866 ? 36 : 50) : 116, t, 'sm', y === 1806 ? 'start' : 'middle');
  return fig(440, 124, 'Zeitstrahl von 1800 bis 1875 mit Ende des Alten Reiches 1806, Wiener Kongress 1815, Hambacher Fest 1832, Paulskirche 1848, Krieg gegen Österreich 1866 und Reichsgründung 1871', 'Der lange Weg zum Nationalstaat: Zwischen dem Ende des Alten Reiches und der Reichsgründung liegen 65 Jahre.', s);
};
/* Industrie: Einwohner Magdeburgs */
const mdpop = () => {
  const D = [[1850, 52], [1871, 84], [1890, 202], [1900, 230]];
  let s = L(50, 170, 400, 170) + L(50, 170, 50, 15);
  for (let v = 0; v <= 250; v += 50) s += L(46, 170 - v * .6, 50, 170 - v * .6) + T(42, 174 - v * .6, v, 'sm', 'end');
  D.forEach(([j, v], i) => { const x = 80 + i * 80; s += R(x, 170 - v * .6, 50, v * .6, 'f-red nos') + T(x + 25, 164 - v * .6, `${v} 000`, 'sm') + T(x + 25, 188, j, 'sm'); });
  s += T(56, 12, 'Einwohner in Tausend', 'sm', 'start');
  return fig(420, 196, 'Säulendiagramm der Einwohnerzahl Magdeburgs: 1850 etwa 52 000, 1871 etwa 84 000, 1890 etwa 202 000, 1900 etwa 230 000', 'Magdeburg in der Industrialisierung (gerundet, mit Eingemeindungen von Vororten wie Buckau und Neustadt): In 50 Jahren mehr als viermal so viele Einwohner.', s);
};
/* Kaiserreich: Verfassung */
const reichsverf = () => {
  let s = box(140, 8, 140, 40, ['Kaiser', 'König von Preußen']) + box(10, 90, 130, 40, ['Reichskanzler']) + box(280, 90, 130, 40, ['Bundesrat', 'Fürsten, Städte']) + box(145, 90, 130, 40, ['Reichstag', 'Gesetze, Haushalt']) + box(145, 172, 130, 40, ['Wähler', 'Männer ab 25'], 'f-sand');
  s += A(170, 50, 90, 86, 'c-red', 9) + T(96, 66, 'ernennt, entlässt', 'sm c-red') + A(210, 168, 210, 134, 'c-blue', 9) + T(200, 156, 'wählen', 'sm c-blue', 'end');
  s += L(140, 110, 145, 110, 'dash') + L(275, 110, 280, 110, 'dash') + T(345, 150, 'beide beschließen', 'sm') + T(345, 166, 'die Gesetze', 'sm');
  return fig(420, 216, 'Verfassung des Kaiserreichs: Der Kaiser ernennt und entlässt den Reichskanzler; der Reichstag wird von Männern ab 25 gewählt und beschließt mit dem Bundesrat die Gesetze', 'Die Reichsverfassung von 1871: Der Reichstag war gewählt, aber der Kanzler hing allein vom Kaiser ab.', s);
};

const ADD = {
  quellen: [['Zeitrechnung und Zeitstrahl', zeitstrahl], ['Archäologie und Museen', schichten]],
  steinzeit: [['Die Himmelsscheibe von Nebra', nebra]],
  aegypten: [['Die ägyptische Gesellschaft', agpyr]],
  antike: [['Die Demokratie in Athen', athen]],
  mittelalter: [['Lehnswesen und Grundherrschaft', lehen], ['Leistungen der Bauern', dreifeld], ['Die mittelalterliche Stadt', stadt]],
  entdeckung: [['Folgen: Ausbeutung, Sklavenhandel und Austausch', dreieck]],
  absolutismus: [['Was bedeutet Absolutismus?', absol]],
  revolution: [['Die Aufklärung', gewalten], ['Frankreich vor der Revolution', staende]],
  nation: [['Die Revolution von 1848/49', nzeit]],
  industrie: [['Folgen der Industrialisierung', mdpop]],
  kaiserreich: [['Die Verfassung des Kaiserreichs', reichsverf]],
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
