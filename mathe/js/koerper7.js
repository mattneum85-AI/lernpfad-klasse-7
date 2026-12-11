// Mathematik Klasse 7 – Körperdarstellung (Fachlehrplan 7/8 „Körperdarstellung“; im Schulbuch Kapitel „Körperdarstellung“ in Klasse 7)
// Eigenes Modul mit selbst gezeichneten Bildern (SVG), Aufgaben in drei Stufen und Übungen zum Anfassen.
{
const { R, pick, shuffle, N, A, round } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const CH = (right, wrong) => { const o = shuffle([right, ...wrong.filter(w => w !== right)].slice(0, 5)); return A.ch(o, o.indexOf(right)); };
const nm = (v, l, u) => A.num(v, { ...(l ? { l } : {}), ...(u ? { u } : {}) });

/* ---------- Zeichenhilfen (wie in bilder.js) ---------- */
const r1 = n => Math.round(n * 10) / 10;
const cl = c => c ? ` class="${c}"` : '';
const L = (x1, y1, x2, y2, c) => `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}"${cl(c)}/>`;
const P = (d, c) => `<path d="${d}"${cl(c)}/>`;
const C = (x, y, r, c) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r)}"${cl(c)}/>`;
const E = (x, y, rx, ry, c) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(rx)}" ry="${r1(ry)}"${cl(c)}/>`;
const PG = (pts, c) => `<polygon points="${pts.map(p => r1(p[0]) + ',' + r1(p[1])).join(' ')}"${cl(c)}/>`;
const TX = (x, y, s, c, a = 'middle') => `<text x="${r1(x)}" y="${r1(y)}" text-anchor="${a}"${cl(c)}>${s}</text>`;
const G = (c, ...inner) => `<g class="${c}">${inner.join('')}</g>`;
const Ln = (p, q, c) => L(p[0], p[1], q[0], q[1], c);
const fig = (w, h, alt, cap, inner) => `<figure class="ill" style="max-width:${Math.round(w * 1.3)}px"><svg class="il" viewBox="0 0 ${w} ${h}" role="img" aria-label="${alt}">${inner}</svg><figcaption>${cap}</figcaption></figure>`;
// halbe Ellipse: oben (vorn sichtbar = unterer Bogen) – Bogen von links nach rechts
const halfE = (x, y, rx, ry, unten, c) => P(`M${r1(x - rx)},${r1(y)} A${rx},${ry} 0 0 ${unten ? 0 : 1} ${r1(x + rx)},${r1(y)}`, c);
const Q2 = 1 / 2 / Math.SQRT2; // Versatz für Verkürzung ½ unter 45°

/* ---------- Bilder ---------- */
const koerperArten = () => {
  let s = '';
  // Dreiecksprisma (liegend, Zeltform): Vorderfläche in wahrer Größe, Tiefe unter 45° verkürzt
  { const A_ = [14, 150], B = [84, 150], Cc = [49, 88], d = [26, -26], A2 = [A_[0] + d[0], A_[1] + d[1]], B2 = [B[0] + d[0], B[1] + d[1]], C2 = [Cc[0] + d[0], Cc[1] + d[1]];
    s += PG([B, B2, C2, Cc], 'f-shade') + PG([A_, B, Cc], 'f-tint') + Ln(B, B2) + Ln(B2, C2) + Ln(C2, Cc) + G('dash c-mut', Ln(A_, A2), Ln(A2, B2), Ln(A2, C2)) + TX(58, 178, 'Prisma', 'sm'); }
  // Zylinder
  { const x = 160, rx = 32, ry = 10, yt = 58, yb = 146;
    s += P(`M${x - rx},${yt} L${x - rx},${yb} A${rx},${ry} 0 0 0 ${x + rx},${yb} L${x + rx},${yt} Z`, 'f-tint') + E(x, yt, rx, ry, 'f-bg') + halfE(x, yb, rx, ry, false, 'dash c-mut') + TX(x, 178, 'Zylinder', 'sm'); }
  // quadratische Pyramide
  { const x = 232, A_ = [x, 150], B = [x + 70, 150], Cc = [x + 88, 132], D = [x + 18, 132], S = [x + 44, 44];
    s += PG([A_, B, S], 'f-tint') + PG([B, Cc, S], 'f-shade') + Ln(A_, B) + Ln(B, Cc) + Ln(S, A_) + Ln(S, B) + Ln(S, Cc) + G('dash c-mut', Ln(A_, D), Ln(D, Cc), Ln(D, S)) + TX(x + 44, 178, 'Pyramide', 'sm'); }
  // Kegel
  { const x = 390, rx = 34, ry = 10, yb = 146, S = [x, 44];
    s += P(`M${S[0]},${S[1]} L${x - rx},${yb} A${rx},${ry} 0 0 0 ${x + rx},${yb} Z`, 'f-tint') + halfE(x, yb, rx, ry, false, 'dash c-mut') + TX(x, 178, 'Kegel', 'sm'); }
  // Kugel
  { const x = 490, y = 100, r = 44;
    s += C(x, y, r, 'f-tint') + halfE(x, y, r, 12, true, '') + halfE(x, y, r, 12, false, 'dash c-mut') + C(x, y, 2.5, 'f-ink nos') + TX(x, 178, 'Kugel', 'sm'); }
  return fig(550, 190, 'Prisma, Zylinder, Pyramide, Kegel und Kugel', 'Prisma und Zylinder haben zwei gleiche, parallele Grundflächen. Pyramide und Kegel laufen in einer Spitze zusammen. Die Kugel hat keine Kanten. Verdeckte Kanten sind gestrichelt.', s);
};
const netze = () => {
  let s = '';
  // Netz eines Dreiecksprismas: drei Rechtecke, zwei Dreiecke am mittleren
  { const x = 20, w = 34, y0 = 60, h = 72, th = w * Math.sqrt(3) / 2;
    for (let i = 0; i < 3; i++) s += PG([[x + i * w, y0], [x + (i + 1) * w, y0], [x + (i + 1) * w, y0 + h], [x + i * w, y0 + h]], i === 1 ? 'f-tint' : 'f-bg');
    s += PG([[x + w, y0], [x + 2 * w, y0], [x + 1.5 * w, y0 - th]], 'f-bg') + PG([[x + w, y0 + h], [x + 2 * w, y0 + h], [x + 1.5 * w, y0 + h + th]], 'f-bg') + TX(x + 1.5 * w, 188, 'Dreiecksprisma', 'sm'); }
  // Netz einer quadratischen Pyramide
  { const cx = 230, cy = 98, a = 52, th = 42, h2 = a / 2;
    s += PG([[cx - h2, cy - h2], [cx + h2, cy - h2], [cx + h2, cy + h2], [cx - h2, cy + h2]], 'f-tint');
    s += PG([[cx - h2, cy - h2], [cx + h2, cy - h2], [cx, cy - h2 - th]], 'f-bg') + PG([[cx - h2, cy + h2], [cx + h2, cy + h2], [cx, cy + h2 + th]], 'f-bg') + PG([[cx - h2, cy - h2], [cx - h2, cy + h2], [cx - h2 - th, cy]], 'f-bg') + PG([[cx + h2, cy - h2], [cx + h2, cy + h2], [cx + h2 + th, cy]], 'f-bg') + TX(cx, 188, 'quadratische Pyramide', 'sm'); }
  // Netz eines Zylinders
  { const x = 370, r = 16, u = 2 * Math.PI * r, y0 = 66, h = 64, mx = x + u / 2;
    s += PG([[x, y0], [x + u, y0], [x + u, y0 + h], [x, y0 + h]], 'f-tint') + C(mx, y0 - r, r, 'f-bg') + C(mx, y0 + h + r, r, 'f-bg');
    s += TX(x + u / 2, y0 + h / 2 + 5, 'u = 2πr', 'sm c-red') + TX(mx, 188, 'Zylinder', 'sm'); }
  return fig(500, 196, 'Netze von Prisma, Pyramide und Zylinder', 'Ein Netz ist die aufgeklappte Oberfläche. Beim Zylinder ist der Mantel ein Rechteck, dessen Länge genau dem Kreisumfang u = 2πr entspricht.', s);
};
const schraegPyramide = () => {
  const A_ = [50, 180], B = [170, 180], o = 120 * Q2, D = [50 + o, 180 - o], Cc = [170 + o, 180 - o], M = [(A_[0] + Cc[0]) / 2, (A_[1] + Cc[1]) / 2], S = [M[0], M[1] - 128];
  let s = PG([A_, B, S], 'f-tint') + PG([B, Cc, S], 'f-shade');
  s += G('dash c-mut', Ln(A_, D), Ln(D, Cc), Ln(D, S), Ln(A_, Cc, 'thin'), Ln(B, D, 'thin')) + G('dash c-red', Ln(M, S)) + C(M[0], M[1], 2.5, 'f-ink nos');
  s += Ln(A_, B, 'thick') + Ln(B, Cc) + Ln(S, A_) + Ln(S, B) + Ln(S, Cc);
  s += P(`M${A_[0] + 26},${A_[1]} A26,26 0 0 0 ${r1(A_[0] + 26 * Math.SQRT1_2)},${r1(A_[1] - 26 * Math.SQRT1_2)}`, 'c-blue') + TX(A_[0] + 34, A_[1] - 8, '45°', 'sm c-blue', 'start');
  [[A_, 'A', -10, 14], [B, 'B', 6, 14], [Cc, 'C', 8, 4], [D, 'D', -12, -2], [S, 'S', 0, -8], [M, 'M', 10, 6]].forEach(([p, n, dx, dy]) => { s += TX(p[0] + dx, p[1] + dy, n, 'sm'); });
  s += TX(110, 198, 'a in wahrer Länge', 'sm c-red') + TX(62, 150, 'a : 2', 'sm c-red', 'end') + TX(S[0] + 8, (S[1] + M[1]) / 2, 'h', 'c-red', 'start');
  const st = ['1. Grundkante AB in wahrer Länge', '2. nach hinten: unter 45°, halb so lang', '3. Diagonalen zeichnen → Mittelpunkt M', '4. Höhe h senkrecht über M, wahre Länge', '5. Spitze S mit den Ecken verbinden', '6. verdeckte Kanten gestrichelt'];
  st.forEach((t, i) => { s += TX(268, 36 + i * 24, t, 'sm', 'start'); });
  return fig(520, 210, 'Schrägbild einer quadratischen Pyramide', 'Schrägbild: Kanten parallel zur Zeichenebene in wahrer Länge, nach hinten laufende Kanten unter 45° und auf die Hälfte verkürzt. Die Höhe steht senkrecht über dem Mittelpunkt der Grundfläche.', s);
};
const zweitafel = () => {
  const ax = 112; let s = L(8, ax, 432, ax, 'thick') + TX(432, ax - 6, 'x₁₂', 'sm', 'end');
  s += TX(10, 20, 'Aufriss: Ansicht von vorn', 'sm c-blue', 'start') + TX(10, 228, 'Grundriss: Ansicht von oben', 'sm c-blue', 'start');
  // Zylinder
  { const x = 80, r = 30; s += PG([[x - r, ax - 70], [x + r, ax - 70], [x + r, ax], [x - r, ax]], 'f-tint') + C(x, ax + 48, r, 'f-tint') + C(x, ax + 48, 2, 'f-ink nos') + G('dash c-mut', L(x - r, ax - 70, x - r, ax + 48), L(x + r, ax - 70, x + r, ax + 48)) + TX(x, ax + 100, 'Zylinder', 'sm'); }
  // Kegel
  { const x = 210, r = 30; s += PG([[x - r, ax], [x + r, ax], [x, ax - 76]], 'f-tint') + C(x, ax + 48, r, 'f-tint') + C(x, ax + 48, 2.5, 'f-ink nos') + G('dash c-mut', L(x - r, ax, x - r, ax + 48), L(x + r, ax, x + r, ax + 48), L(x, ax - 76, x, ax + 48)) + TX(x, ax + 100, 'Kegel', 'sm'); }
  // quadratische Pyramide
  { const x = 340, a = 30, y = ax + 48; s += PG([[x - a, ax], [x + a, ax], [x, ax - 76]], 'f-tint') + PG([[x - a, y - a], [x + a, y - a], [x + a, y + a], [x - a, y + a]], 'f-tint') + L(x - a, y - a, x + a, y + a) + L(x + a, y - a, x - a, y + a) + G('dash c-mut', L(x - a, ax, x - a, y - a), L(x + a, ax, x + a, y - a), L(x, ax - 76, x, y)) + TX(x, ax + 100, 'Pyramide', 'sm'); }
  return fig(440, 236, 'Zweitafelbilder von Zylinder, Kegel und Pyramide', 'Zweitafelbild: oben der Aufriss (von vorn gesehen), unten der Grundriss (von oben gesehen), dazwischen die Rissachse x₁₂. Gestrichelte Ordnungslinien verbinden zusammengehörige Punkte senkrecht zur Rissachse.', s);
};

/* ---------- Daten ---------- */
const NAMEN = ['Würfel', 'Quader', 'Dreiecksprisma', 'Sechseckprisma', 'Zylinder', 'quadratische Pyramide', 'Kegel', 'Kugel'];
const BESCHR = [['Dreiecksprisma', 'zwei gleiche Dreiecke als Grund- und Deckfläche, dazwischen drei Rechtecke'], ['Quader', 'sechs Rechtecke, gegenüberliegende sind gleich groß'], ['Würfel', 'sechs gleich große Quadrate'], ['Zylinder', 'zwei gleich große Kreise und eine gekrümmte Mantelfläche'], ['quadratische Pyramide', 'ein Quadrat als Grundfläche und vier Dreiecke, die sich in einer Spitze treffen'], ['Kegel', 'ein Kreis als Grundfläche und eine gekrümmte Fläche, die in einer Spitze endet'], ['Kugel', 'eine einzige gekrümmte Fläche; jeder Punkt ist gleich weit vom Mittelpunkt entfernt'], ['Sechseckprisma', 'zwei gleiche Sechsecke und sechs Rechtecke']];
const ALLTAG = [['eine Konservendose', 'Zylinder'], ['eine Eiswaffel', 'Kegel'], ['ein Fußball', 'Kugel'], ['ein Schuhkarton', 'Quader'], ['ein Spielwürfel', 'Würfel'], ['ein ungespitzter Sechskant-Bleistift', 'Sechseckprisma'], ['ein Zelt mit dreieckiger Vorder- und Rückwand', 'Dreiecksprisma'], ['die Cheops-Pyramide', 'quadratische Pyramide'], ['ein Verkehrshütchen', 'Kegel'], ['eine Papprolle aus der Küche', 'Zylinder']];
const EKF = [['Würfel', 8, 12, 6], ['Quader', 8, 12, 6], ['Dreiecksprisma', 6, 9, 5], ['Fünfeckprisma', 10, 15, 7], ['Sechseckprisma', 12, 18, 8], ['dreiseitige Pyramide', 4, 6, 4], ['quadratische Pyramide', 5, 8, 5], ['sechsseitige Pyramide', 7, 12, 7]];
const ZT = [['Aufriss: Rechteck, Grundriss: Kreis', 'Zylinder'], ['Aufriss: Dreieck, Grundriss: Kreis mit Mittelpunkt', 'Kegel'], ['Aufriss: Dreieck, Grundriss: Quadrat mit beiden Diagonalen', 'quadratische Pyramide'], ['Aufriss: Kreis, Grundriss: Kreis', 'Kugel'], ['Aufriss: Quadrat, Grundriss: Quadrat (alle Kanten gleich lang)', 'Würfel'], ['Aufriss: Rechteck, Grundriss: gleichseitiges Dreieck', 'Dreiecksprisma']];
const NETZ = [['eines Zylinders', 'zwei Kreise und ein Rechteck'], ['eines Kegels', 'ein Kreis und ein Kreisausschnitt'], ['einer quadratischen Pyramide', 'ein Quadrat und vier Dreiecke'], ['eines Dreiecksprismas', 'zwei Dreiecke und drei Rechtecke'], ['eines Würfels', 'sechs gleich große Quadrate']];
const NETZALL = NETZ.map(n => n[1]).concat(['ein Kreis und ein Dreieck', 'zwei Quadrate und vier Dreiecke']);
const SCHR = [['Wie zeichnet man im Schrägbild die Kanten, die nach hinten laufen?', 'unter 45° und halb so lang', ['unter 45° und in wahrer Länge', 'senkrecht und halb so lang', 'unter 30° und doppelt so lang']], ['Wie zeichnet man im Schrägbild verdeckte Kanten?', 'gestrichelt', ['gar nicht', 'dicker als die anderen', 'in einer anderen Farbe, aber durchgezogen']], ['Welche Flächen erscheinen im Schrägbild in wahrer Größe?', 'die Flächen parallel zur Zeichenebene, z. B. die Vorderfläche', ['alle Flächen', 'nur die Grundfläche', 'keine Fläche']], ['Was zeigt der Grundriss eines Zweitafelbilds?', 'den Körper von oben gesehen', ['den Körper von vorn gesehen', 'den Körper von der Seite gesehen', 'das Netz des Körpers']], ['Was zeigt der Aufriss eines Zweitafelbilds?', 'den Körper von vorn gesehen', ['den Körper von oben gesehen', 'den Körper schräg von hinten', 'die Oberfläche aufgeklappt']]];

LP.MODS.push({ id: 'koerperdarstellung', grade: '7', short: 'Körper', title: 'Körperdarstellung', area: 'Raum und Form', ks: 'Körperdarstellung', needs: ['flaechen', 'kreise'],
sum: `<h3>Körper und ihre Eigenschaften</h3>
<p>Körper werden von <b>Flächen</b> begrenzt. Wo zwei Flächen zusammenstoßen, entsteht eine <b>Kante</b>, wo Kanten zusammenstoßen, eine <b>Ecke</b>.</p>
<table class="t"><tr><td><b>Körper</b></td><td><b>Kennzeichen</b></td></tr>
<tr><td>Prisma</td><td>Grundfläche und Deckfläche sind gleiche Vielecke und liegen parallel übereinander; der Mantel besteht aus Rechtecken. Benannt nach der Grundfläche: Dreiecksprisma, Viereckprisma (Quader, Würfel), Sechseckprisma …</td></tr>
<tr><td>Zylinder</td><td>zwei gleich große, parallele Kreise; der Mantel ist gekrümmt</td></tr>
<tr><td>Pyramide</td><td>ein Vieleck als Grundfläche; die Seitenflächen sind Dreiecke, die sich in der <b>Spitze</b> treffen</td></tr>
<tr><td>Kegel</td><td>ein Kreis als Grundfläche und eine gekrümmte Mantelfläche, die in der Spitze endet</td></tr>
<tr><td>Kugel</td><td>eine gekrümmte Fläche ohne Kanten und Ecken; alle Punkte sind gleich weit vom Mittelpunkt entfernt</td></tr></table>
<p>Die <b>Höhe</b> h ist der Abstand zwischen Grund- und Deckfläche, bei Pyramide und Kegel der Abstand der Spitze von der Grundfläche.</p>
<div class="merk">Ein Prisma mit einem <b>n-Eck</b> als Grundfläche hat <b>2n Ecken, 3n Kanten und n + 2 Flächen</b>. Eine Pyramide mit n-Eck als Grundfläche hat <b>n + 1 Ecken, 2n Kanten und n + 1 Flächen</b>.</div>
<p><b>Zusatz – Eulerscher Polyedersatz:</b> Bei jedem Körper mit ebenen Flächen gilt Ecken + Flächen − Kanten = 2. Würfel: 8 + 6 − 12 = 2.</p>
<h3>Körpernetze</h3>
<p>Schneidet man die Oberfläche eines Körpers an einigen Kanten auf und klappt sie in die Ebene, entsteht ein <b>Netz</b>. Ein Netz besteht aus allen Flächen des Körpers, jede genau einmal. Kanten, die beim Falten aufeinandertreffen, müssen gleich lang sein.</p>
<ul><li><b>Prisma:</b> zwei Grundflächen und so viele Rechtecke, wie die Grundfläche Ecken hat</li><li><b>Pyramide:</b> die Grundfläche und so viele Dreiecke, wie die Grundfläche Ecken hat</li><li><b>Zylinder:</b> zwei Kreise und ein Rechteck; seine Länge ist der Kreisumfang u = 2πr</li><li><b>Kegel:</b> ein Kreis und ein Kreisausschnitt; der Bogen des Ausschnitts ist so lang wie der Umfang des Grundkreises</li></ul>
<p>Ein Würfel hat 11 verschiedene Netze. Prüfen kann man ein Netz im Kopf: Eine Fläche festhalten und die anderen nacheinander hochklappen – keine zwei Flächen dürfen aufeinanderliegen.</p>
<h3>Schrägbilder</h3>
<p>Ein <b>Schrägbild</b> zeigt einen Körper räumlich auf dem Papier. In der Schule zeichnet man es so:</p>
<div class="merk">Kanten <b>parallel zur Zeichenebene</b> (Breite und Höhe) werden in <b>wahrer Länge</b> gezeichnet. Kanten, die <b>nach hinten</b> laufen, zeichnet man unter dem Winkel <b>α = 45°</b> und auf die <b>Hälfte verkürzt</b> (Verkürzungsfaktor q = ½). <b>Verdeckte Kanten</b> werden gestrichelt.</div>
<p>Bei Pyramide und Kegel zeichnet man zuerst die Grundfläche, dann den Mittelpunkt (Schnittpunkt der Diagonalen) und darüber die Höhe senkrecht in wahrer Länge. Kreise, die nach hinten liegen, erscheinen im Schrägbild als flache Ovale (Ellipsen).</p>
<div class="bsp">Ein Quader ist 6 cm breit, 4 cm tief und 3 cm hoch. Im Schrägbild: Breite 6 cm, Höhe 3 cm, Tiefe 4 cm : 2 = 2 cm unter 45°.</div>
<h3>Zweitafelbilder</h3>
<p>Ein <b>Zweitafelbild</b> zeigt einen Körper in zwei Ansichten, beide in wahrer Größe (senkrechte Parallelprojektion):</p>
<ul><li><b>Aufriss</b> (oben): der Körper von <b>vorn</b> gesehen</li><li><b>Grundriss</b> (unten): der Körper von <b>oben</b> gesehen</li><li>Dazwischen liegt die <b>Rissachse</b> x₁₂. Zusammengehörige Punkte liegen auf einer <b>Ordnungslinie</b> senkrecht zur Rissachse.</li></ul>
<table class="t"><tr><td><b>Körper (stehend)</b></td><td><b>Aufriss</b></td><td><b>Grundriss</b></td></tr><tr><td>Würfel</td><td>Quadrat</td><td>Quadrat</td></tr><tr><td>Zylinder</td><td>Rechteck</td><td>Kreis</td></tr><tr><td>Kegel</td><td>gleichschenkliges Dreieck</td><td>Kreis mit Mittelpunkt (Spitze)</td></tr><tr><td>quadratische Pyramide</td><td>Dreieck</td><td>Quadrat mit Diagonalen (Seitenkanten)</td></tr><tr><td>Kugel</td><td>Kreis</td><td>Kreis</td></tr></table>
<p>Aus zwei Ansichten allein kann man nicht immer eindeutig auf den Körper schließen. Dann hilft eine dritte Ansicht von der Seite, der <b>Seitenriss</b>.</p>
<h3>Zusammengesetzte Körper</h3>
<p>Viele Gegenstände bestehen aus mehreren Grundkörpern, zum Beispiel ein Haus aus Quader und Dreiecksprisma oder ein Bleistift aus Sechseckprisma und Kegel. Beim Zeichnen zerlegt man den Körper in seine Teile. Das <b>Volumen</b> eines zusammengesetzten Quaderkörpers erhält man durch Zerlegen (Teilvolumen addieren) oder Ergänzen (vom großen Quader das Fehlende abziehen).</p>
<div class="bsp">Ein Quader 8 cm × 5 cm × 4 cm, aus dem ein Quader 3 cm × 5 cm × 2 cm herausgeschnitten ist: V = 160 cm³ − 30 cm³ = 130 cm³.</div>
<p><b>Streifzug Zentralprojektion</b> (freiwillig): Eine punktförmige Lampe wirft Schatten, die größer sind als der Gegenstand; parallele Kanten laufen auf Fotos in einem <b>Fluchtpunkt</b> zusammen. Schrägbild und Zweitafelbild nutzen dagegen parallele Strahlen wie das Sonnenlicht.</p>
<div class="fehl"><b>Typische Fehler:</b> nach hinten laufende Kanten in voller Länge zeichnen; verdeckte Kanten weglassen oder durchziehen; Aufriss und Grundriss vertauschen; beim Zylindernetz die Rechtecklänge mit dem Durchmesser statt mit dem Umfang bestimmen; im Netz eine Fläche doppelt oder gar nicht einzeichnen; Kegel und Pyramide verwechseln.</div>`,
gens: {
1: [
  () => { const [n, b] = pick(BESCHR); return T(`Welcher Körper ist gemeint? <i>${b}</i>`, CH(n, NAMEN), `<b>${n}</b>`, 'Achte auf die Form der Grundfläche und ob es eine Spitze gibt.'); },
  () => { const [d, n] = pick(ALLTAG); return T(`Welche Körperform hat ${d}?`, CH(n, NAMEN), `<b>${n}</b>`, 'Stell dir den Gegenstand vor: Kreise oder Vielecke? Spitze oder zwei gleiche Grundflächen?'); },
  () => { const [n, e, k, f] = pick(EKF); return T(`Wie viele Ecken, Kanten und Flächen hat ${n.endsWith('Pyramide') ? 'eine' : 'ein'} ${n}?`, [nm(e, 'Ecken'), nm(k, 'Kanten'), nm(f, 'Flächen')], `${n}: <b>${e} Ecken, ${k} Kanten, ${f} Flächen</b>. Probe: ${e} + ${f} − ${k} = 2`, 'Zähle am besten an einem echten Gegenstand oder an einer Skizze. Probe: Ecken + Flächen − Kanten = 2.'); },
  () => { const [z, n] = pick(ZT); return T(`Ein Zweitafelbild zeigt: <i>${z}</i>. Welcher Körper ist es?`, CH(n, NAMEN), `<b>${n}</b>`, 'Aufriss = von vorn, Grundriss = von oben. Welcher Körper sieht von oben so aus?'); },
  () => { const [q, r, w] = pick(SCHR); return T(q, CH(r, w), `<b>${r}</b>`, 'Denke an die Regeln für Schrägbild und Zweitafelbild.'); },
],
2: [
  () => { const n = R(3, 12), pyr = Math.random() < .5, e = pyr ? n + 1 : 2 * n, k = pyr ? 2 * n : 3 * n, f = pyr ? n + 1 : n + 2; return T(`${pyr ? 'Eine Pyramide' : 'Ein Prisma'} hat ein ${n}-Eck als Grundfläche. Wie viele Ecken, Kanten und Flächen hat ${pyr ? 'sie' : 'es'}?`, [nm(e, 'Ecken'), nm(k, 'Kanten'), nm(f, 'Flächen')], pyr ? `Pyramide: Ecken n + 1 = <b>${e}</b>, Kanten 2n = <b>${k}</b>, Flächen n + 1 = <b>${f}</b>` : `Prisma: Ecken 2n = <b>${e}</b>, Kanten 3n = <b>${k}</b>, Flächen n + 2 = <b>${f}</b>`, pyr ? 'Grundfläche hat n Ecken, dazu die Spitze. Kanten: n unten und n zur Spitze.' : 'Grund- und Deckfläche haben je n Ecken. Kanten: n unten, n oben, n senkrecht.'); },
  () => { const b = R(2, 16), back = Math.random() < .5; return back ? T(`Im Schrägbild eines Quaders ist die nach hinten laufende Kante ${N(b / 2)} cm lang gezeichnet. Wie tief ist der Quader in Wirklichkeit?`, [A.num(b, { u: 'cm' })], `Im Schrägbild halbiert → wirklich doppelt so lang: ${N(b / 2)} cm · 2 = <b>${b} cm</b>`, 'Nach hinten laufende Kanten werden auf die Hälfte verkürzt.') : T(`Ein Quader ist ${R(3, 9)} cm breit, ${b} cm tief und ${R(2, 8)} cm hoch. Wie lang zeichnest du die Tiefe im Schrägbild?`, [A.num(b / 2, { u: 'cm' })], `${b} cm : 2 = <b>${N(b / 2)} cm</b>, unter 45°`, 'Nach hinten laufende Kanten: 45°, halbe Länge.'); },
  () => { const r = R(2, 12), h = R(3, 15); return T(`Ein Zylinder hat den Radius ${r} cm und die Höhe ${h} cm. Wie lang ist das Rechteck in seinem Netz? (eine Nachkommastelle)`, [A.num(round(2 * Math.PI * r, 1), { u: 'cm', tol: .11 })], `Länge = Umfang des Kreises: u = 2 · π · ${r} cm ≈ <b>${N(round(2 * Math.PI * r, 1))} cm</b>. Die Breite ist die Höhe, ${h} cm.`, 'Das Rechteck wird um den Kreis gewickelt – also so lang wie der Kreisumfang.'); },
  () => { const [k, t] = pick(NETZ); return T(`Aus welchen Flächen besteht das Netz ${k}?`, CH(t, NETZALL), `<b>${t}</b>`, 'Zähle die Flächen des Körpers und überlege ihre Form.'); },
  () => { const [n, e, k, f] = pick(EKF); return T(`Ein Körper mit ebenen Flächen hat ${e} Ecken und ${k} Kanten. Wie viele Flächen hat er? (Eulerscher Polyedersatz: Ecken + Flächen − Kanten = 2)`, [nm(f, 'Flächen')], `${e} + f − ${k} = 2 → f = 2 − ${e} + ${k} = <b>${f}</b> (z. B. ${n})`, 'Setze ein und löse nach f auf.'); },
],
3: [
  () => { const r = R(2, 10), s = r + R(3, 10); return T(`Ein Kegel hat den Grundkreisradius ${r} cm und die Mantellinie s = ${s} cm. Wie lang ist der Bogen des Kreisausschnitts in seinem Netz? (eine Nachkommastelle)`, [A.num(round(2 * Math.PI * r, 1), { u: 'cm', tol: .11 })], `Der Bogen legt sich um den Grundkreis: b = 2 · π · ${r} cm ≈ <b>${N(round(2 * Math.PI * r, 1))} cm</b>. Die Mantellinie ${s} cm ist der Radius des Kreisausschnitts.`, 'Der Bogen muss genau einmal um den Grundkreis passen.'); },
  () => { const n = R(2, 5); let v = 0; for (let i = 1; i <= n; i++) v += i * i; return T(`Ein Würfelturm wird aus gleich großen Würfeln gebaut: unten eine Schicht ${n} × ${n}, darüber ${n - 1} × ${n - 1} und so weiter bis oben ein einzelner Würfel. Wie viele Würfel sind es?`, [nm(v, '', 'Würfel')], `${Array.from({ length: n }, (_, i) => `${(n - i) * (n - i)}`).join(' + ')} = <b>${v}</b>`, 'Zähle Schicht für Schicht: jede Schicht ist ein Quadrat.'); },
  () => { const a = R(6, 12), b = R(3, 8), c = R(3, 8), a2 = R(2, a - 2), c2 = R(1, c - 1), V = a * b * c - a2 * b * c2; return T(`Aus einem Quader (${a} cm × ${b} cm × ${c} cm) wird an einer Ecke ein Quader (${a2} cm × ${b} cm × ${c2} cm) herausgeschnitten. Wie groß ist das Volumen des Restkörpers?`, [A.num(V, { u: 'cm³' })], `Ergänzen: ${a * b * c} cm³ − ${a2 * b * c2} cm³ = <b>${V} cm³</b>`, 'Volumen des ganzen Quaders minus Volumen des herausgeschnittenen Stücks.'); },
  () => { const g = R(2, 10) * 2, h = R(3, 12); return T(`Der Aufriss eines stehenden Kegels ist ein Dreieck mit der Grundseite ${g} cm und der Höhe ${h} cm. Welchen Radius hat der Kreis im Grundriss, und wie hoch ist der Kegel?`, [A.num(g / 2, { u: 'cm', l: 'Radius' }), A.num(h, { u: 'cm', l: 'Höhe' })], `Die Grundseite ist der Durchmesser: r = ${g} : 2 = <b>${g / 2} cm</b>. Der Aufriss zeigt die Höhe in wahrer Länge: <b>${h} cm</b>.`, 'Von vorn sieht man den Durchmesser des Grundkreises und die wahre Höhe.'); },
  () => { const a = R(2, 8) * 2, h = R(4, 12); return T(`Du zeichnest das Schrägbild einer quadratischen Pyramide mit der Grundkante a = ${a} cm und der Höhe h = ${h} cm. Wie lang zeichnest du die nach hinten laufende Grundkante und die Höhe?`, [A.num(a / 2, { u: 'cm', l: 'Kante nach hinten' }), A.num(h, { u: 'cm', l: 'Höhe' })], `Nach hinten: ${a} cm : 2 = <b>${a / 2} cm</b> unter 45°. Die Höhe steht senkrecht und bleibt in wahrer Länge: <b>${h} cm</b>.`, 'Nur die Kanten, die nach hinten laufen, werden verkürzt.'); },
],
} });

/* ---------- Bilder einfügen ---------- */
const m = LP.MODS.find(x => x.id === 'koerperdarstellung');
for (const [h, f] of [['Körper und ihre Eigenschaften', koerperArten], ['Körpernetze', netze], ['Schrägbilder', schraegPyramide], ['Zweitafelbilder', zweitafel]]) {
  const k = `<h3>${h}</h3>`, i = m.sum.indexOf(k); let e = m.sum.indexOf('<h3>', i + k.length); if (e < 0) e = m.sum.length;
  m.sum = m.sum.slice(0, e) + f() + '\n' + m.sum.slice(e);
}
}
