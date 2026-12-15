// Mathematik – Ergänzungen nach dem Abgleich mit dem Fachlehrplan Gymnasium Sachsen-Anhalt (Stand 01.07.2019)
// Vertieft das Merkwissen in Teilbereichen und hängt passende Aufgaben an. Skizzen für Aufgaben: LP.MB (bilder.js).
{
const { R, pick, nz, gcd, shuffle, N, P, F, FR, poly, polyA, A } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const CH = (right, wrong) => { const o = shuffle([...new Set([right, ...wrong])]); return A.ch(o, o.indexOf(right)); };
const KAT = (right, all) => A.ch(all, all.indexOf(right));
const gk = s => s[0].toUpperCase() + s.slice(1);
const mod = id => LP.MODS.find(m => m.id === id);
// Text an das Ende eines Abschnitts anhängen
const dazu = (id, h, html) => {
  const m = mod(id), k = `<h3>${h}</h3>`, i = m ? m.sum.indexOf(k) : -1;
  if (i < 0) { console.error('Ergänzung: Abschnitt fehlt', id, h); return; }
  let e = m.sum.indexOf('<h3>', i + k.length); if (e < 0) e = m.sum.indexOf('<div class="fehl">'); if (e < 0) e = m.sum.length;
  m.sum = m.sum.slice(0, e) + html + '\n' + m.sum.slice(e);
};
// neuen Abschnitt vor einem Abschnitt einfügen (vor = null: vor den typischen Fehlern)
const neu = (id, vor, html) => {
  const m = mod(id); let e = !m ? -1 : vor ? m.sum.indexOf(`<h3>${vor}</h3>`) : m.sum.indexOf('<div class="fehl">');
  if (m && !vor && e < 0) e = m.sum.length;
  if (e < 0) { console.error('Ergänzung: Abschnitt fehlt', id, vor); return; }
  m.sum = m.sum.slice(0, e) + html + '\n' + m.sum.slice(e);
};
const auf = (id, add) => { const m = mod(id); if (m) for (const l of [1, 2, 3]) m.gens[l].push(...(add[l] || [])); };
const MB = () => LP.MB;

/* ===================== Klasse 5/6 ===================== */

/* ---- Natürliche Zahlen ---- */
neu('teilbarkeit', 'Rechenreihenfolge', `<h3>Fachbegriffe der Rechenarten</h3>
<table class="t"><tr><td><b>Addition</b></td><td>Summand + Summand = <b>Summe</b></td><td>12 + 5 = 17</td></tr><tr><td><b>Subtraktion</b></td><td>Minuend − Subtrahend = <b>Differenz</b></td><td>12 − 5 = 7</td></tr><tr><td><b>Multiplikation</b></td><td>Faktor · Faktor = <b>Produkt</b></td><td>12 · 5 = 60</td></tr><tr><td><b>Division</b></td><td>Dividend : Divisor = <b>Quotient</b></td><td>60 : 5 = 12</td></tr></table>
<p>Jede Rechenart hat eine <b>Umkehroperation</b>: Addition ↔ Subtraktion, Multiplikation ↔ Division. Damit macht man die <b>Probe</b>: 60 : 5 = 12, denn 12 · 5 = 60. Vor dem genauen Rechnen hilft ein <b>Überschlag</b> mit gerundeten Zahlen: 489 · 21 ≈ 500 · 20 = 10 000.</p>`);
const FB = [['Wie heißt das Ergebnis einer Addition?', 'Summe'], ['Wie heißt das Ergebnis einer Subtraktion?', 'Differenz'], ['Wie heißt das Ergebnis einer Multiplikation?', 'Produkt'], ['Wie heißt das Ergebnis einer Division?', 'Quotient']];
const FB2 = [['In 48 − 13 = 35: Wie heißt die 48?', 'Minuend', ['Subtrahend', 'Differenz', 'Summand']], ['In 48 − 13 = 35: Wie heißt die 13?', 'Subtrahend', ['Minuend', 'Differenz', 'Divisor']], ['In 56 : 7 = 8: Wie heißt die 56?', 'Dividend', ['Divisor', 'Quotient', 'Faktor']], ['In 56 : 7 = 8: Wie heißt die 7?', 'Divisor', ['Dividend', 'Quotient', 'Faktor']], ['In 6 · 9 = 54: Wie heißen 6 und 9?', 'Faktoren', ['Summanden', 'Produkte', 'Divisoren']]];
auf('teilbarkeit', {
  1: [() => { if (Math.random() < .5) { const [q, r] = pick(FB); return T(q, KAT(r, ['Summe', 'Differenz', 'Produkt', 'Quotient']), `Das Ergebnis heißt <b>${r}</b>.`, 'Summe (+), Differenz (−), Produkt (·), Quotient (:).'); } const [q, r, w] = pick(FB2); return T(q, CH(r, w), `<b>${r}</b>.`, 'Minuend − Subtrahend = Differenz; Dividend : Divisor = Quotient.'); }],
  2: [() => { const a = R(31, 98) * 10 + R(1, 9), b = R(12, 49), ra = Math.round(a / 100) * 100, rb = Math.round(b / 10) * 10; return T(`Überschlage: ${a} · ${b} ≈ ? (Runde den ersten Faktor auf Hunderter, den zweiten auf Zehner.)`, [A.num(ra * rb)], `${a} ≈ ${ra}, ${b} ≈ ${rb} → ${ra} · ${rb} = <b>${N(ra * rb)}</b>. Genau: ${N(a * b)}.`, 'Erst runden, dann im Kopf rechnen.'); }],
});

/* ---- Brüche ---- */
neu('brueche', 'Rechnen mit Brüchen', `<h3>Brüche vergleichen und ordnen</h3>
<p><b>Gleicher Nenner:</b> Der Bruch mit dem größeren Zähler ist größer: 3/7 &lt; 5/7. <b>Gleicher Zähler:</b> Der Bruch mit dem kleineren Nenner ist größer (größere Stücke): 2/5 &gt; 2/9. <b>Sonst:</b> gleichnamig machen oder in Dezimalbrüche umwandeln: 3/4 = 0,75 &gt; 0,7 = 7/10.</p>
<div class="merk"><b>Dichtheit:</b> Zwischen zwei verschiedenen Brüchen liegen immer unendlich viele weitere Brüche. Einen findet man in der Mitte: (1/3 + 1/2) : 2 = 5/12. Bei natürlichen Zahlen ist das anders: Zwischen 3 und 4 liegt keine natürliche Zahl.</div>`);
neu('brueche', 'Bequeme Prozentsätze', `<h3>Mengen und Zahlenbereiche</h3>
<p>Eine <b>Menge</b> fasst Dinge zusammen, ihre Teile heißen <b>Elemente</b>: M = {2; 4; 6}, 4 ∈ M (4 ist Element von M), 5 ∉ M. Sind alle Elemente einer Menge A auch in B, ist A eine <b>Teilmenge</b> von B: A ⊂ B. Die <b>leere Menge</b> { } hat kein Element.</p>
<p>ℕ = {0; 1; 2; 3; …} sind die natürlichen Zahlen, ℚ<sub>+</sub> die gebrochenen Zahlen (alle nicht negativen Brüche). Es gilt ℕ ⊂ ℚ<sub>+</sub>: Jede natürliche Zahl ist auch ein Bruch (3 = 3/1). <b>Warum Brüche?</b> In ℕ ist 3 : 4 nicht ausführbar – in ℚ<sub>+</sub> schon: 3/4.</p>`);
auf('brueche', {
  1: [() => { let a, b, c, d; do { a = R(1, 9); b = R(2, 10); c = R(1, 9); d = R(2, 10); } while (a >= b || c >= d || a * d === c * b); const lt = a * d < c * b; return T(`Setze &lt; oder &gt; ein: ${F(a, b)} ☐ ${F(c, d)}`, A.ch(['&lt;', '&gt;'], lt ? 0 : 1), `Gleichnamig machen: ${F(a * d, b * d)} und ${F(c * b, b * d)} → ${F(a, b)} <b>${lt ? '&lt;' : '&gt;'}</b> ${F(c, d)}. (Dezimal: ${N(a / b, 3)} und ${N(c / d, 3)})`, 'Mache die Brüche gleichnamig oder wandle sie in Dezimalbrüche um.'); }],
  2: [() => { const s = pick([['4 ∈ {2; 4; 6}', 'wahr'], ['5 ∈ {2; 4; 6}', 'falsch'], ['{2; 4} ⊂ {2; 4; 6}', 'wahr'], ['{1; 4} ⊂ {2; 4; 6}', 'falsch'], ['3/4 ∈ ℕ', 'falsch'], ['7 ∈ ℚ₊', 'wahr'], ['ℕ ⊂ ℚ₊', 'wahr'], ['0,5 ∈ ℕ', 'falsch']]); return T(`Ist die Aussage wahr oder falsch? ${s[0]}`, KAT(s[1], ['wahr', 'falsch']), `Die Aussage ist <b>${s[1]}</b>. ∈ heißt „ist Element von“, ⊂ heißt „ist Teilmenge von“.`, '∈: ein einzelnes Element. ⊂: alle Elemente der linken Menge sind auch rechts.'); }],
  3: [() => { let a, b, c, d; do { a = R(1, 5); b = R(2, 8); c = R(1, 7); d = R(2, 9); } while (a >= b || c >= d || a * d >= c * b); return T(`Welcher Bruch liegt genau in der Mitte zwischen ${F(a, b)} und ${F(c, d)}? (vollständig gekürzt)`, [A.frac(a * d + c * b, 2 * b * d, { red: true })], `Addieren und halbieren: (${F(a, b)} + ${F(c, d)}) : 2 = ${F(a * d + c * b, b * d)} : 2 = <b>${FR(a * d + c * b, 2 * b * d)}</b>. Zwischen zwei Brüchen liegt immer noch ein Bruch (Dichtheit).`, 'Mittelwert: beide addieren, dann durch 2 teilen.'); }],
});

/* ---- Größen ---- */
dazu('groessen', 'Einheiten und Umrechnungszahlen', `<table class="t"><tr><td><b>Vorsatz</b></td><td>kilo (k)</td><td>hekto (h)</td><td>dezi (d)</td><td>zenti (c)</td><td>milli (m)</td></tr><tr><td><b>bedeutet</b></td><td>· 1 000</td><td>· 100</td><td>: 10</td><td>: 100</td><td>: 1 000</td></tr><tr><td><b>Beispiel</b></td><td>1 km =<br>1&nbsp;000 m</td><td>1 hl =<br>100 l</td><td>1 dl =<br>0,1 l</td><td>1 cl =<br>0,01 l</td><td>1 ml =<br>0,001 l</td></tr></table>
<p><b>Schätzen mit Repräsentanten:</b> Merke dir Vergleichsgrößen.</p><ul><li>Türhöhe ≈ 2 m; Daumenbreite ≈ 2 cm</li><li>Tafel Schokolade ≈ 100 g; 1 l Milch ≈ 1 kg</li><li>Fußballfeld ≈ 70 a (gut ½ ha); Klassenzimmer ≈ 60 m²</li><li>1 km zu Fuß ≈ 15 min</li></ul>`);
const REP = [['eine Tafel Schokolade', '100 g', ['10 g', '1 kg', '10 kg']], ['eine Zimmertür (Höhe)', '2 m', ['20 cm', '5 m', '20 m']], ['ein Klassenzimmer (Fläche)', '60 m²', ['6 m²', '600 m²', '6 a']], ['eine Getränkedose (Volumen)', '330 ml', ['33 ml', '3,3 l', '33 l']], ['ein Fußballfeld (Fläche)', '70 a', ['70 m²', '70 ha', '7 km²']], ['ein erwachsener Mensch (Masse)', '70 kg', ['7 kg', '700 kg', '7 t']]];
const VS = [['kilo', 'das Tausendfache (· 1 000)'], ['milli', 'ein Tausendstel (: 1 000)'], ['zenti', 'ein Hundertstel (: 100)'], ['dezi', 'ein Zehntel (: 10)'], ['hekto', 'das Hundertfache (· 100)']];
auf('groessen', {
  1: [() => { const [x, r, w] = pick(REP); return T(`Welche Angabe passt zu ${x}?`, CH(r, w), `<b>${r}</b> ist realistisch. Vergleiche mit Größen, die du kennst.`, 'Stell dir den Gegenstand vor und vergleiche mit einem bekannten Repräsentanten.'); },
      () => { const [v, r] = pick(VS); return T(`Was bedeutet der Vorsatz „${v}“ bei Einheiten?`, KAT(r, VS.map(x => x[1])), `${gk(v)} bedeutet <b>${r}</b>.`, 'Denke an km, mm, cm, dl, hl.'); }],
  2: [() => { const c = R(2, 75); return T(`Rechne um: ${c} cl = ? ml`, [A.num(c * 10)], `1 cl = 10 ml → ${c} cl = <b>${c * 10} ml</b>.`, '1 l = 100 cl = 1 000 ml.'); }],
});

/* ---- Gleichungen 5/6 ---- */
dazu('gleichungen-56', 'Begriffe', `<p>Setzt man eine Zahl ein, wird aus der Gleichung eine <b>Aussage</b>: Sie ist entweder <b>wahr</b> (3 · 4 + 2 = 14) oder <b>falsch</b> (3 · 5 + 2 = 14). Lösungen sind genau die Zahlen, die eine wahre Aussage ergeben. Manchmal gibt es im Zahlenbereich keine Lösung: x + 9 = 4 hat in ℕ keine Lösung.</p>
<table class="t"><tr><td><b>Typ</b></td><td>a · x + b = c</td><td>a · (x + b) = c</td><td>a · x = b</td><td>b : x = a</td></tr><tr><td><b>Beispiel</b></td><td>4x + 3 = 23</td><td>2 · (x + 5) = 18</td><td>7x = 56</td><td>36 : x = 4</td></tr></table>`);
auf('gleichungen-56', {
  1: [() => { const a = R(2, 9), x = R(2, 9), b = R(1, 20), ok = Math.random() < .5, c = a * x + b + (ok ? 0 : pick([-2, -1, 1, 2])); return T(`Wahr oder falsch? ${a} · ${x} + ${b} = ${c}`, KAT(ok ? 'wahr' : 'falsch', ['wahr', 'falsch']), `${a} · ${x} + ${b} = ${a * x} + ${b} = ${a * x + b}. Die Aussage ist <b>${ok ? 'wahr' : 'falsch'}</b>.`, 'Rechne die linke Seite aus (Punkt vor Strich).'); }],
  2: [() => { const a = R(2, 9), x = R(2, 12), c = a * x; return T(`Löse: ${c} : x = ${a}`, [A.num(x)], `Welche Zahl passt? ${c} : x = ${a} → x = ${c} : ${a} = <b>${x}</b>. Probe: ${c} : ${x} = ${a} ✓`, 'Durch welche Zahl muss man teilen? Rechne Dividend : Quotient.'); }],
});

/* ---- Winkel und Abbildungen ---- */
dazu('winkel', 'Grundbegriffe', `<p><b>Winkel:</b> Zwei Strahlen mit gemeinsamem Anfangspunkt bilden einen Winkel. Der Punkt heißt <b>Scheitelpunkt</b>, die Strahlen <b>Schenkel</b>. Man schreibt ∢ASB (Scheitelpunkt in der Mitte) oder α, β, γ. Gemessen wird mit dem Geodreieck: Nullpunkt auf den Scheitel, eine Skala auf einen Schenkel, am anderen Schenkel ablesen.</p>
<p><b>Koordinatensystem (I. Quadrant):</b> Ein Punkt P(3|5) liegt 3 Einheiten nach rechts (x-Wert) und 5 nach oben (y-Wert). Erst x, dann y.</p>`);
dazu('winkel', 'Winkel an Geradenkreuzungen', `<p><b>Satz, Voraussetzung, Behauptung:</b> Ein mathematischer Satz hat die Form „Wenn …, dann …“. Der Wenn-Teil ist die <b>Voraussetzung</b>, der Dann-Teil die <b>Behauptung</b>. Beispiel Scheitelwinkelsatz: <i>Wenn</i> zwei Winkel Scheitelwinkel sind, <i>dann</i> sind sie gleich groß. Begründung: Beide ergänzen denselben Nebenwinkel zu 180°.</p>`);
const SATZ = [['Wenn zwei Winkel Scheitelwinkel sind, dann sind sie gleich groß.', 'zwei Winkel sind Scheitelwinkel', 'sie sind gleich groß'], ['Wenn zwei Winkel Nebenwinkel sind, dann ergänzen sie sich zu 180°.', 'zwei Winkel sind Nebenwinkel', 'sie ergänzen sich zu 180°'], ['Wenn zwei parallele Geraden von einer dritten geschnitten werden, dann sind die Stufenwinkel gleich groß.', 'zwei parallele Geraden werden von einer dritten geschnitten', 'die Stufenwinkel sind gleich groß']];
const WART = [['spitzer Winkel', 1, 89], ['stumpfer Winkel', 91, 179], ['überstumpfer Winkel', 181, 359]];
auf('winkel', {
  1: [() => { const [s, v, b] = pick(SATZ), q = Math.random() < .5; return T(`Satz: „${s}“ Was ist die ${q ? 'Voraussetzung' : 'Behauptung'}?`, KAT(q ? v : b, shuffle([v, b])), `Voraussetzung (Wenn-Teil): ${v}. Behauptung (Dann-Teil): ${b}. Gesucht war: <b>${q ? v : b}</b>.`, 'Voraussetzung = Wenn-Teil, Behauptung = Dann-Teil.'); },
      () => { const k = pick([0, 0, 1, 1, 2, 3, 4]), al = k < 3 ? R(WART[k][1], WART[k][2]) : [90, 180][k - 3], n = k < 3 ? WART[k][0] : ['rechter Winkel', 'gestreckter Winkel'][k - 3]; return T(`Welche Winkelart ist α = ${al}°?`, KAT(n, ['spitzer Winkel', 'rechter Winkel', 'stumpfer Winkel', 'gestreckter Winkel', 'überstumpfer Winkel']), `${al}° ist ein <b>${n}</b>.`, 'spitz < 90° = recht < stumpf < 180° = gestreckt < überstumpf < 360°'); }],
});

/* ---- Dreiecke und Vierecke ---- */
dazu('dreiecke', 'Kongruenzsätze', `<p><b>So konstruierst du ein Dreieck:</b> 1. <b>Planfigur</b> skizzieren und die gegebenen Stücke farbig markieren. 2. Passenden Kongruenzsatz suchen – dann ist das Dreieck eindeutig. 3. Konstruieren, mit der Seite beginnen, an der die meisten Stücke liegen. 4. <b>Konstruktionsbeschreibung</b> schreiben, z. B.: „Ich zeichne c = 6 cm. In A trage ich α = 50° an. Um A zeichne ich einen Kreis mit r = b …“</p>
<p><b>Nicht konstruierbar</b> ist ein Dreieck, wenn die Dreiecksungleichung verletzt ist (3 cm, 4 cm, 8 cm) oder die Winkelsumme mindestens 180° wäre (α = 100°, β = 90°). Drei Winkel allein legen nur die Form fest, nicht die Größe.</p>`);
dazu('dreiecke', 'Vierecke', `<table class="t"><tr><td><b>Viereck</b></td><td><b>Seiten</b></td><td><b>Winkel</b></td><td><b>Diagonalen</b></td><td><b>Symmetrieachsen</b></td></tr><tr><td>Quadrat</td><td>alle gleich lang</td><td>alle 90°</td><td>gleich lang, senkrecht, halbieren sich</td><td>4</td></tr><tr><td>Rechteck</td><td>gegenüber gleich lang</td><td>alle 90°</td><td>gleich lang, halbieren sich</td><td>2</td></tr><tr><td>Raute</td><td>alle gleich lang</td><td>gegenüber gleich</td><td>senkrecht, halbieren sich</td><td>2</td></tr><tr><td>Parallelogramm</td><td>gegenüber parallel und gleich lang</td><td>gegenüber gleich</td><td>halbieren sich</td><td>0</td></tr><tr><td>Drachenviereck</td><td>zwei Paare benachbarter gleich langer Seiten</td><td>ein Paar gleich</td><td>senkrecht</td><td>1</td></tr><tr><td>Trapez</td><td>ein Paar paralleler Seiten</td><td>–</td><td>–</td><td>0 (gleichschenklig: 1)</td></tr></table>
<p><b>Innenwinkelsumme im Viereck begründen:</b> Eine Diagonale teilt jedes Viereck in zwei Dreiecke. 2 · 180° = 360°.</p>`);
const VE = [['Welches Viereck hat vier gleich lange Seiten, aber nicht unbedingt rechte Winkel?', 'Raute'], ['Welches Viereck hat vier rechte Winkel, aber nicht unbedingt gleich lange Seiten?', 'Rechteck'], ['Bei welchem Viereck stehen die Diagonalen senkrecht aufeinander, sind aber meist verschieden lang und halbieren sich nicht beide?', 'Drachenviereck'], ['Welches Viereck hat genau ein Paar paralleler Seiten?', 'Trapez'], ['Welches Viereck hat vier Symmetrieachsen?', 'Quadrat'], ['Welches Viereck hat zwei Paare paralleler Seiten, aber keine Symmetrieachse?', 'Parallelogramm']];
const VA = ['Quadrat', 'Rechteck', 'Raute', 'Parallelogramm', 'Drachenviereck', 'Trapez'];
auf('dreiecke', {
  1: [() => { const [q, r] = pick(VE); return T(q, KAT(r, VA), `<b>${r}</b>.`, 'Denke an das Haus der Vierecke und die Eigenschaftstabelle.'); }],
  2: [() => { const k = R(0, 2); if (k === 0) { const a = R(2, 6), b = R(2, 6), c = a + b + R(1, 4); return T(`Lässt sich ein Dreieck mit den Seiten ${a} cm, ${b} cm und ${c} cm konstruieren?`, KAT('nein', ['ja', 'nein']), `${a} cm + ${b} cm = ${a + b} cm ist nicht länger als ${c} cm. Die <b>Dreiecksungleichung</b> ist verletzt – <b>nein</b>.`, 'Sind zwei Seiten zusammen länger als die dritte?'); }
    if (k === 1) { const al = R(60, 120), be = 180 - al + R(0, 30); return T(`Lässt sich ein Dreieck mit α = ${al}° und β = ${be}° konstruieren?`, KAT('nein', ['ja', 'nein']), `α + β = ${al + be}° – für γ bleibt nichts übrig (Innenwinkelsumme 180°). <b>Nein</b>.`, 'Wie viel Grad bleiben für γ?'); }
    const a = R(3, 7), b = R(3, 7), c = R(Math.abs(a - b) + 1, a + b - 1); return T(`Lässt sich ein Dreieck mit den Seiten ${a} cm, ${b} cm und ${c} cm konstruieren?`, KAT('ja', ['ja', 'nein']), `Je zwei Seiten zusammen sind länger als die dritte – <b>ja</b>, und nach SSS ist es sogar eindeutig.`, 'Prüfe die Dreiecksungleichung für alle drei Paare.'); }],
});

/* ---- Fläche und Volumen ---- */
dazu('flaechen', 'Quader und Würfel', `<p><b>Begrenzungsflächen:</b> Beim Quader liegen sich immer zwei gleich große Rechtecke gegenüber (oben/unten, vorn/hinten, links/rechts) – darum die 2 in A<sub>O</sub> = 2 · (ab + ac + bc). Beim Würfel sind alle 6 Flächen gleich große Quadrate. Für einen Würfel gibt es 11 verschiedene Netze.</p>
<p><b>Volumen verstehen:</b> V gibt an, wie viele Einheitswürfel (1 cm³) hineinpassen: a Würfel in einer Reihe, b Reihen in einer Schicht, c Schichten → a · b · c.</p>`);
auf('flaechen', {
  2: [() => { const a = R(2, 8), b = R(2, 8), c = R(2, 8); return T(`In einen Karton passen in einer Reihe ${a} Würfel (1 dm³), es gibt ${b} Reihen und ${c} Schichten. Wie groß ist das Volumen in Litern?`, [A.num(a * b * c)], `${a} · ${b} · ${c} = ${a * b * c} Würfel zu je 1 dm³ = <b>${a * b * c} l</b> (1 dm³ = 1 l).`, 'Reihe · Reihen · Schichten.'); }],
});

/* ---- Zuordnungen ---- */
neu('zuordnungen', 'Proportional und antiproportional', `<h3>Darstellungsformen</h3>
<p>Eine Zuordnung ordnet jeder Größe x eine Größe y zu (x ↦ y). Man kann sie darstellen als <b>Wortvorschrift</b> („jedes Heft kostet 1,50 €“), <b>Tabelle</b>, <b>Pfeildarstellung</b>, <b>Diagramm</b> (Graph) oder <b>Gleichung</b> (y = 1,5 · x).</p>
<div class="merk"><b>Eindeutig</b> ist eine Zuordnung, wenn zu jedem x <b>genau ein</b> y gehört. Schüler ↦ Geburtsdatum ist eindeutig. Geburtsdatum ↦ Schüler nicht: Am selben Tag können mehrere Kinder Geburtstag haben.</div>`);
const EIN = [['Schüler ↦ Geburtsdatum', 'eindeutig'], ['Ware ↦ Preis im Laden', 'eindeutig'], ['Zahl ↦ ihr Doppeltes', 'eindeutig'], ['Geburtsdatum ↦ Schüler einer Schule', 'nicht eindeutig'], ['Augenfarbe ↦ Person', 'nicht eindeutig'], ['Wohnort ↦ Einwohner', 'nicht eindeutig']];
auf('zuordnungen', {
  1: [() => { const [z, r] = pick(EIN); return T(`Ist diese Zuordnung eindeutig? ${z}`, KAT(r, ['eindeutig', 'nicht eindeutig']), `<b>${gk(r)}</b>: ${r === 'eindeutig' ? 'Zu jedem Ausgangswert gehört genau ein Wert.' : 'Zu einem Ausgangswert können mehrere Werte gehören.'}`, 'Gehört zu jedem x genau ein y?'); }],
  2: [() => { const k = pick([1.5, 2, 2.5, 3, 4, .5]), x1 = R(2, 6), x2 = x1 + R(1, 5); return T(`Eine proportionale Zuordnung hat die Wertepaare (${x1} | ${N(k * x1)}) und (${x2} | ?). Bestimme den Proportionalitätsfaktor und den fehlenden Wert.`, [A.num(k, { l: 'Faktor k' }), A.num(k * x2, { l: 'y' })], `k = y : x = ${N(k * x1)} : ${x1} = <b>${N(k)}</b>. y = ${N(k)} · ${x2} = <b>${N(k * x2)}</b>.`, 'Bei proportionalen Zuordnungen ist der Quotient y : x immer gleich.'); }],
});

/* ---- Daten ---- */
dazu('daten', 'Darstellen', `<p><b>Eine Datenerhebung planen:</b> 1. Frage genau formulieren („Wie kommst du zur Schule?“). 2. Antwortmöglichkeiten festlegen (Bus, Rad, zu Fuß, Auto). 3. Wen befragen? (Klasse, Jahrgang) 4. Mit Strichliste erfassen. 5. Häufigkeitstabelle und Diagramm. 6. Ergebnis in Sätzen auswerten.</p>
<p><b>Vorsicht bei Diagrammen:</b> Beginnt die Achse nicht bei 0, wirken kleine Unterschiede riesig. Immer auf Achsenbeschriftung und Einteilung achten.</p>`);

/* ===================== Klasse 7 ===================== */

/* ---- Rationale Zahlen ---- */
neu('rationale-zahlen', 'Zahlengerade, Betrag, Gegenzahl', `<h3>Warum negative Zahlen?</h3>
<p>In den natürlichen Zahlen ist 3 − 8 nicht ausführbar. Im Alltag braucht man solche Ergebnisse aber: Temperaturen unter 0 °C, Kontostand im Minus, Orte unter dem Meeresspiegel (Totes Meer −428 m), Untergeschosse im Aufzug, Tordifferenz. Darum erweitert man die Zahlen um die <b>negativen Zahlen</b>: ganze Zahlen ℤ = {…; −2; −1; 0; 1; 2; …} und rationale Zahlen ℚ (alle positiven und negativen Brüche). Die 0 ist weder positiv noch negativ.</p>`);
neu('rationale-zahlen', 'Potenzen', `<h3>Rechengesetze, Rechenvorteile, Kontrollen</h3>
<table class="t"><tr><td><b>Kommutativgesetz</b></td><td>Summanden bzw. Faktoren darf man vertauschen</td><td>(−4) · 7 · (−25) = (−4) · (−25) · 7 = 700</td></tr><tr><td><b>Assoziativgesetz</b></td><td>beliebig zusammenfassen (Klammern setzen)</td><td>(−17) + 38 + 17 = (−17 + 17) + 38 = 38</td></tr><tr><td><b>Distributivgesetz</b></td><td>ausklammern oder ausmultiplizieren</td><td>(−6) · 13 + (−6) · 7 = (−6) · 20 = −120</td></tr></table>
<p><b>Rechenkontrollen:</b> 1. <b>Vorzeichen zuerst</b> bestimmen (wie viele Minuszeichen?). 2. <b>Überschlag</b> mit gerundeten Zahlen: (−4,9) · 3,1 ≈ −5 · 3 = −15. 3. <b>Probe</b> mit der Umkehroperation: (−36) : 9 = −4, denn (−4) · 9 = −36.</p>`);
neu('rationale-zahlen', 'Zahlenbereiche', `<h3>Näherungswerte und Genauigkeit</h3>
<p>Ein <b>genauer Wert</b> ist exakt (1/3, √2, π). Ein <b>Näherungswert</b> ist gerundet (0,33; 1,41; 3,14) oder gemessen. Messwerte sind immer Näherungswerte: „4,3 cm“ (auf mm gemessen) heißt, die wahre Länge liegt zwischen 4,25 cm und 4,35 cm.</p>
<div class="merk"><b>Faustregel:</b> Ein Ergebnis aus Messwerten gibt man <b>nicht genauer an als den ungenauesten Messwert</b> – mit so vielen gültigen Ziffern wie dieser. 4,3 cm · 2,7 cm = 11,61 cm² ≈ <b>12 cm²</b> (2 gültige Ziffern). Mehr Nachkommastellen täuschen eine Genauigkeit vor, die es nicht gibt.</div>`);
dazu('rationale-zahlen', 'Zahlenbereiche', `<table class="t"><tr><td><b>Aufgabe</b></td><td><b>in ℕ</b></td><td><b>in ℤ</b></td><td><b>in ℚ</b></td><td><b>in ℝ</b></td></tr><tr><td>5 − 9</td><td>nicht ausführbar</td><td>−4</td><td>−4</td><td>−4</td></tr><tr><td>(−3) : 4</td><td>nicht ausführbar</td><td>nicht ausführbar</td><td>−0,75</td><td>−0,75</td></tr><tr><td>√2</td><td>nicht ausführbar</td><td>nicht ausführbar</td><td>nicht ausführbar</td><td>1,4142…</td></tr><tr><td>√(−4), 5 : 0</td><td colspan="4">in keinem dieser Bereiche ausführbar</td></tr></table>
<p>Durch 0 darf man nie teilen. Aus negativen Zahlen gibt es keine Quadratwurzel, denn jede Zahl mal sich selbst ist positiv oder 0.</p>`);
const ZB = [['7', 'ℕ'], ['√16', 'ℕ'], ['−4', 'ℤ'], ['−20 : 5', 'ℤ'], ['0,25', 'ℚ'], ['−3/4', 'ℚ'], ['0,3̅ (periodisch)', 'ℚ'], ['√2', 'ℝ'], ['π', 'ℝ'], ['√0,49', 'ℚ']];
const ZBA = ['ℕ', 'ℤ', 'ℚ', 'ℝ'];
auf('rationale-zahlen', {
  1: [() => { const [z, r] = pick(ZB); return T(`Zu welchem kleinsten Zahlenbereich gehört ${z}?`, KAT(r, ZBA), `${z} gehört zu <b>${r}</b>${r !== 'ℝ' ? ' (und damit auch zu allen größeren Bereichen)' : ''}.`, 'ℕ: 0, 1, 2, … · ℤ: auch negative ganze Zahlen · ℚ: alle Brüche · ℝ: auch √2 und π.'); },
      () => { const x = nz(-5, 5), y = nz(-5, 5); return T('Lies die Koordinaten des Punktes P ab.', [A.num(x, { l: 'x' }), A.num(y, { l: 'y' })], `Erst nach rechts/links: x = ${N(x)}, dann nach oben/unten: y = ${N(y)} → <b>P(${N(x)} | ${N(y)})</b>.`, 'Erst x (waagerecht), dann y (senkrecht). Links und unten ist negativ.', MB().koord(x, y)); }],
  2: [() => { const k = R(0, 4); let q, r, w;
      if (k === 0) { const a = R(2, 9), b = a + R(2, 9); q = `${a} − ${b}`; r = 'ℤ'; w = `${a} − ${b} = ${N(a - b)} – negativ, also nicht in ℕ, aber in ℤ.`; }
      else if (k === 1) { const b = R(3, 9); let a; do a = R(1, 40); while (a % b === 0); q =`${a} : ${b}`; r = 'ℚ'; w = `${a} : ${b} = ${F(a, b)} ist kein ganzzahliges Ergebnis, also erst in ℚ.`; }
      else if (k === 2) { const n = pick([2, 3, 5, 6, 7, 8, 10, 11]); q = `√${n}`; r = 'ℝ'; w = `${n} ist keine Quadratzahl, √${n} ist irrational – erst in ℝ.`; }
      else if (k === 3) { const n = pick([4, 9, 16, 25]); q = `√(−${n})`; r = 'in keinem dieser Bereiche'; w = 'Jede Zahl mal sich selbst ist positiv oder 0 – aus negativen Zahlen gibt es keine Quadratwurzel.'; }
      else { const a = R(1, 20); q = `${a} : 0`; r = 'in keinem dieser Bereiche'; w = 'Durch 0 darf man nicht teilen.'; }
      return T(`In welchem kleinsten Zahlenbereich ist die Rechnung ${q} ausführbar?`, KAT(r, ['ℕ', 'ℤ', 'ℚ', 'ℝ', 'in keinem dieser Bereiche']), `<b>${gk(r)}</b>. ${w}`, 'Rechne aus und prüfe: negativ? Bruch? irrational?'); },
      () => { const v = R(21, 98) / 10; return T(`Eine Länge wurde auf Millimeter genau gemessen: ${N(v)} cm. Zwischen welchen Werten liegt die wahre Länge? (zwei Nachkommastellen)`, [A.num(LP.round(v - .05, 2), { l: 'mindestens' }), A.num(LP.round(v + .05, 2), { l: 'weniger als' })], `Alles von <b>${N(v - .05, 2)} cm</b> bis unter <b>${N(v + .05, 2)} cm</b> wird auf ${N(v)} cm gerundet.`, 'Welche Werte ergeben beim Runden auf eine Nachkommastelle genau diesen Wert?'); }],
  3: [() => { let a, b; do { a = R(21, 99) / 10; b = R(11, 99) / 10; } while (Number.isInteger(a) || Number.isInteger(b)); const ex = a * b, d = Math.floor(Math.log10(ex)) + 1 - 2, rd = LP.round(Math.round(ex / 10 ** d) * 10 ** d, 2); return T(`Ein Rechteck wird gemessen: a = ${N(a)} cm, b = ${N(b)} cm. Gib den Flächeninhalt sinnvoll gerundet an (so viele gültige Ziffern wie die Messwerte).`, [A.num(rd)], `Genau gerechnet: ${N(a)} · ${N(b)} = ${N(ex, 4)}. Die Messwerte haben 2 gültige Ziffern, also: A ≈ <b>${N(rd)} cm²</b>.`, 'Nicht genauer angeben als der ungenaueste Messwert.'); },
      () => { const k = R(0, 1); if (k === 0) { const a = pick([4, 25, 5, 20, 8, 125]), b = { 4: 25, 25: 4, 5: 20, 20: 5, 8: 125, 125: 8 }[a], c = R(3, 19); return T(`Berechne geschickt: (−${a}) · ${c} · (−${b})`, [A.num(a * b * c)], `Kommutativgesetz: (−${a}) · (−${b}) · ${c} = ${a * b} · ${c} = <b>${N(a * b * c)}</b>.`, 'Vertausche die Faktoren so, dass eine runde Zahl entsteht.'); }
        const a = nz(-9, 9), b = R(11, 97), c = (Math.ceil(b / 10) * 10) - b || 10; return T(`Berechne geschickt: ${P(a)} · ${b} + ${P(a)} · ${c}`, [A.num(a * (b + c))], `Distributivgesetz: ${P(a)} · (${b} + ${c}) = ${P(a)} · ${b + c} = <b>${N(a * (b + c))}</b>.`, 'Klammere den gemeinsamen Faktor aus.'); }],
});

/* ---- Rationale Zahlen: verkettete Aufgaben mit mehreren Klammern ---- */
neu('rationale-zahlen', 'Potenzen', `<h3>Verkettete Aufgaben geschickt lösen</h3>
<p>Lange Aufgaben mit mehreren Klammern sehen schwer aus. Oft werden sie leicht, wenn man <b>nicht stur von links nach rechts</b> rechnet, sondern erst schaut, welche Zahlen gut zusammenpassen.</p>
<table class="t"><tr><td><b>1. Minusklammer auflösen</b></td><td>Steht ein Minus vor der Klammer, kehren sich alle Vorzeichen in der Klammer um.</td><td>−(−4,25 − 1,4) = +4,25 + 1,4</td></tr>
<tr><td><b>2. Gegenzahlen suchen</b></td><td>Eine Zahl und ihre Gegenzahl ergeben zusammen 0.</td><td>(−37) + 58 + 37 = 58</td></tr>
<tr><td><b>3. Partner zu runden Zahlen</b></td><td>Summanden so ordnen, dass ganze oder runde Zahlen entstehen.</td><td>3,6 + 1,4 = 5<br>¼ + ¾ = 1</td></tr>
<tr><td><b>4. Faktor-Paare</b></td><td>Faktoren so ordnen, dass 10, 100 oder 1 entsteht.</td><td>4 · 25 = 100<br>8 · 1,25 = 10<br>5 · 0,2 = 1</td></tr>
<tr><td><b>5. Ausklammern</b></td><td>Kommt derselbe Faktor mehrmals vor, klammert man ihn aus.</td><td>(−7) · 18,3 + (−7) · 1,7 = (−7) · 20</td></tr>
<tr><td><b>6. Vorzeichen zuerst</b></td><td>Bei Produkten zuerst die Minuszeichen zählen: gerade Anzahl → plus, ungerade Anzahl → minus.</td><td>(−2) · (−5) · (−3): 3 Minus → negativ</td></tr></table>
<div class="merk"><b>Beispiel 1:</b> (3,6 + (−7,25)) − (−4,25 − 1,4)<br>
Minusklammer auflösen: = 3,6 + (−7,25) + 4,25 + 1,4<br>
Partner suchen: = (3,6 + 1,4) + (−7,25 + 4,25)<br>
= 5 + (−3) = <b>2</b></div>
<div class="merk"><b>Beispiel 2:</b> [(−4) · 17] · [(−2,5) · (−3)]<br>
Vorzeichen: 3 Minuszeichen → das Ergebnis ist negativ.<br>
Umordnen: 4 · 2,5 = 10 und 17 · 3 = 51<br>
Ergebnis: −10 · 51 = <b>−510</b></div>
<p><b>Tipp:</b> Erst die ganze Aufgabe ansehen, dann Partner mit dem Bleistift verbinden oder in derselben Farbe unterstreichen, und erst dann rechnen.</p>`);
const RV_PAAR = [[4, 2.5], [8, 1.25], [5, 0.2], [25, 0.4], [2, 0.5], [125, 0.08], [4, 25], [2, 5], [8, 125]];
const vz = n => n % 2 ? 'ungerade Anzahl → das Ergebnis ist negativ' : 'gerade Anzahl → das Ergebnis ist positiv';
const rd = x => LP.round(x, 4);
auf('rationale-zahlen', {
  1: [() => {
    if (Math.random() < .5) { const a = R(13, 89), b = R(12, 79);
      return T(`Rechne geschickt: (${N(-a)} + ${b}) + ${a}`, [A.num(b)], `Umordnen (Assoziativ- und Kommutativgesetz):<br>(${N(-a)} + ${a}) + ${b} = 0 + ${b} = <b>${b}</b>`, `Suche die Gegenzahl von ${N(-a)}.`); }
    const [x, y] = pick(RV_PAAR.filter(p => Number.isInteger(p[1]))), c = R(3, 19), sx = pick([1, -1]), sy = -sx, v = -x * y * c;
    return T(`Rechne geschickt: ${P(sx * x)} · ${c} · ${P(sy * y)}`, [A.num(v)], `Vorzeichen: 1 Minuszeichen → negativ.<br>Faktoren tauschen: ${x} · ${y} = ${x * y}, dann ${N(x * y)} · ${c} = ${N(x * y * c)}.<br>Ergebnis: <b>${N(v)}</b>`, 'Welche zwei Faktoren ergeben zusammen eine runde Zahl?'); }],
  2: [// Gegenzahlen in zwei Klammern
    () => { const a = R(13, 89), b = R(12, 79), c = R(11, 69), v = b - c, z = Math.random() < .5;
      return T(`Rechne geschickt: (${N(-a)} + ${b}) + (${z ? `${a} + ${P(-c)}` : `${P(-c)} + ${a}`})`, [A.num(v)], `Klammern weglassen und umordnen:<br>(${N(-a)} + ${a}) + (${b} + ${P(-c)})<br>= 0 + ${P(v)} = <b>${N(v)}</b>`, `${N(-a)} und ${a} sind Gegenzahlen.`); },
    // Minusklammer und Dezimal-Partner
    () => { let t1; do t1 = R(11, 59) / 10; while (Number.isInteger(t1)); const i1 = Math.ceil(t1) + R(0, 3), t4 = rd(i1 - t1);
      let t2; do t2 = -rd(R(41, 179) * 5 / 100); while (Number.isInteger(t2));
      const k = R(1, Math.floor(-t2) - 1), u = rd(t2 + k), v = rd(t1 + t2 - u + t4);
      return T(`Rechne geschickt: (${N(t1)} + ${P(t2)}) − (${N(u)} − ${N(t4)})`, [A.num(v)], `Minusklammer auflösen (Vorzeichen umkehren):<br>= ${N(t1)} + ${P(t2)} + ${N(-u)} + ${N(t4)}<br>Partner suchen: (${N(t1)} + ${N(t4)}) + (${P(t2)} + ${N(-u)})<br>= ${N(i1)} + ${P(-k)} = <b>${N(v)}</b>`, 'Erst die Minusklammer auflösen. Welche Dezimalzahlen ergeben zusammen eine ganze Zahl?'); },
    // Produktkette mit Faktor-Paaren
    () => { const [x, y] = pick(RV_PAAR), c = R(3, 19), d = R(2, 9), s = [pick([1, -1]), pick([1, -1]), pick([1, -1]), pick([1, -1])], m = s.filter(e => e < 0).length, v = rd(s[0] * s[1] * s[2] * s[3] * x * y * c * d);
      return T(`Rechne geschickt: [${P(s[0] * x)} · ${P(s[1] * c)}] · [${P(s[2] * y)} · ${P(s[3] * d)}]`, [A.num(v)], `Vorzeichen: ${m} Minuszeichen, ${vz(m)}.<br>Umordnen: ${N(x)} · ${N(y)} = ${N(x * y)} und ${c} · ${d} = ${c * d}<br>${N(x * y)} · ${c * d} = ${N(Math.abs(v))}, also <b>${N(v)}</b>`, 'Zuerst die Minuszeichen zählen, dann die Faktoren paarweise sortieren.'); },
    // Ausklammern über zwei Klammern
    () => { let a; do a = nz(-9, 9); while (Math.abs(a) === 1);
      let x; do x = R(11, 189) / 10; while (Number.isInteger(x)); const S = Math.ceil((x + 1) / 10) * 10, y = rd(S - x), s = R(2, 9), v = a * S;
      return T(`Rechne geschickt: ${P(a)} · (${N(x)} − ${s}) + ${P(a)} · (${N(y)} + ${s})`, [A.num(v)], `${P(a)} kommt in beiden Produkten vor, also ausklammern:<br>${P(a)} · (${N(x)} − ${s} + ${N(y)} + ${s})<br>−${s} und +${s} heben sich auf; ${N(x)} + ${N(y)} = ${S}.<br>${P(a)} · ${S} = <b>${N(v)}</b>`, 'Klammere den gemeinsamen Faktor aus und suche Partner in der großen Klammer.'); }],
  3: [// Brüche und Dezimalzahlen gemischt
    () => { const q = pick([4, 5, 8]); let p; do p = R(1, q - 1); while (gcd(p, q) !== 1);
      const t = R(1, 9), n1 = R(1, 4), n2 = R(0, 3), d1 = rd(n1 + t / 10), d2 = rd(n2 + t / 10), v = 1 - n1 + n2;
      return T(`Rechne geschickt: (${F(p, q)} − ${N(d1)}) − (${F(-(q - p), q)} − ${N(d2)})`, [A.num(v)], `Minusklammer auflösen:<br>= ${F(p, q)} − ${N(d1)} + ${F(q - p, q)} + ${N(d2)}<br>Partner suchen: (${F(p, q)} + ${F(q - p, q)}) + (${N(d2)} − ${N(d1)})<br>= 1 + ${P(n2 - n1)} = <b>${N(v)}</b>`, 'Brüche zu Brüchen, Dezimalzahlen zu Dezimalzahlen. Was ergeben die beiden Brüche zusammen?'); },
    // Ausklammern mit drei Produkten und Bruch als Faktor
    () => { const q = pick([4, 5, 8]); let p; do p = R(1, q - 1); while (gcd(p, q) !== 1);
      const k = q === 8 ? R(1, 2) : R(1, 3), S = q * k; let x; do x = R(11, S * 10 - 11) / 10; while (Number.isInteger(x));
      let z; do z = R(1, 29) / 10; while (Number.isInteger(z)); const y = rd(S - x + z), v = -p * k, f = LP.FP(-p, q);
      return T(`Rechne geschickt: ${f} · ${N(x)} + ${f} · ${N(y)} − ${f} · ${N(z)}`, [A.num(v)], `Den gemeinsamen Faktor ${f} ausklammern:<br>${f} · (${N(x)} + ${N(y)} − ${N(z)})<br>In der Klammer: ${N(x)} + ${N(y)} − ${N(z)} = ${S}<br>${f} · ${S} = <b>${N(v)}</b>`, `Alle drei Produkte haben den Faktor ${f}.`); },
    // verschachtelte Klammern
    () => { const a = R(23, 97); let b; do b = R(11, 289) / 10; while (Number.isInteger(b)); const S = Math.ceil(b / 10) * 10 + 10 * R(0, 2), c = rd(S - b), v = -S;
      return T(`Rechne geschickt: ${N(-a)} + [${P(-b)} − (${N(-a)} + ${N(c)})]`, [A.num(v)], `Innere Klammer auflösen (Minus davor):<br>${N(-a)} + [${P(-b)} + ${a} − ${N(c)}]<br>Eckige Klammer weglassen, Gegenzahlen suchen: ${N(-a)} + ${a} = 0<br>Rest: ${N(-b)} − ${N(c)} = −(${N(b)} + ${N(c)}) = <b>${N(v)}</b>`, `Löse die Klammern von innen nach außen auf. Wo steckt die Gegenzahl von ${N(-a)}?`); }],
});

/* ---- Rationale Zahlen: Stufe 4 „Profi“ ---- */
{
const sup = (b, e) => `${b}<sup>${e}</sup>`, FP = LP.FP, frac = A.frac;
mod('rationale-zahlen').gens[4] = [
  // Summe aller ganzen Zahlen in einem Bereich: Gegenzahlen-Paare
  () => { const a = R(25, 90), up = Math.random() < .6, b = up ? a + R(2, 4) : a - R(2, 4);
    let v = 0; for (let k = -a; k <= b; k++) v += k; const rest = up ? `${a + 1} bis ${b}` : `−${a} bis −${b + 1}`;
    return T(`Berechne die Summe aller ganzen Zahlen von −${a} bis ${b}:<br>(−${a}) + (−${a - 1}) + (−${a - 2}) + … + ${b - 1} + ${b}`, [A.num(v)],
      `Gegenzahlen-Paare: (−${Math.min(a, b)}) + ${Math.min(a, b)} = 0, (−${Math.min(a, b) - 1}) + ${Math.min(a, b) - 1} = 0, … und die 0 selbst.<br>Übrig bleiben nur die Zahlen von ${rest}.<br>Summe: <b>${N(v)}</b>`,
      'Welche Zahlen heben sich gegenseitig auf? Was bleibt übrig?'); },
  // Wechselnde Vorzeichen
  () => { const n = R(20, 60), k = R(0, 2);
    if (k === 0) return T(`Berechne: 1 − 2 + 3 − 4 + 5 − 6 + … + ${2 * n - 1} − ${2 * n}`, [A.num(-n)], `Je zwei Zahlen zusammenfassen: (1 − 2) + (3 − 4) + … + (${2 * n - 1} − ${2 * n}).<br>Jede Klammer ergibt −1, und es sind ${2 * n} : 2 = ${n} Klammern.<br>${n} · (−1) = <b>−${n}</b>`, 'Fasse immer zwei Nachbarn zusammen. Wie viele Paare gibt es?');
    if (k === 1) return T(`Berechne: 1 − 2 + 3 − 4 + … − ${2 * n} + ${2 * n + 1}`, [A.num(n + 1)], `Paare bilden: (1 − 2) + (3 − 4) + … + (${2 * n - 1} − ${2 * n}) = ${n} · (−1) = −${n}.<br>Dazu kommt die letzte Zahl: −${n} + ${2 * n + 1} = <b>${n + 1}</b>`, 'Paare bilden, aber pass auf die letzte Zahl auf.');
    const f = pick([0.5, 0.25, 1.5]); return T(`Berechne: (−1 + 2 − 3 + 4 − … − ${2 * n - 1} + ${2 * n}) · ${P(-f)}`, [A.num(-n * f)], `In der Klammer: (−1 + 2) + (−3 + 4) + … = ${n} · 1 = ${n}.<br>${n} · ${P(-f)} = <b>${N(-n * f)}</b>`, 'Erst die lange Klammer mit Paaren, dann multiplizieren.'); },
  // Teleskop-Produkt mit Vorzeichen
  () => { const n = R(6, 15), s = (n - 1) % 2 ? -1 : 1;
    return T(`Berechne: (${F(1, 2)} − 1) · (${F(1, 3)} − 1) · (${F(1, 4)} − 1) · … · (${F(1, n)} − 1)<br>Gib das Ergebnis als Bruch an.`, [frac(s, n)],
      `Jede Klammer ist negativ: ${F(1, 2)} − 1 = −${F(1, 2)}; ${F(1, 3)} − 1 = −${F(2, 3)}; ${F(1, 4)} − 1 = −${F(3, 4)}; …; ${F(1, n)} − 1 = −${F(n - 1, n)}.<br>Vorzeichen: ${n - 1} Minuszeichen, ${vz(n - 1)}.<br>Beträge: ${F(1, 2)} · ${F(2, 3)} · ${F(3, 4)} · … · ${F(n - 1, n)}. Jeder Zähler kürzt sich mit dem Nenner davor, übrig bleibt ${F(1, n)}.<br>Ergebnis: <b>${FR(s, n)}</b>`,
      'Rechne die ersten drei Klammern aus und schau, was beim Multiplizieren passiert.'); },
  // Teleskop-Summe
  () => { const n = R(6, 20);
    return T(`Berechne und gib das Ergebnis als Bruch an:<br>(−1 + ${F(1, 2)}) + (−${F(1, 2)} + ${F(1, 3)}) + (−${F(1, 3)} + ${F(1, 4)}) + … + (−${F(1, n - 1)} + ${F(1, n)})`, [frac(-(n - 1), n)],
      `Klammern weglassen: −1 + ${F(1, 2)} − ${F(1, 2)} + ${F(1, 3)} − ${F(1, 3)} + … + ${F(1, n - 1)} − ${F(1, n - 1)} + ${F(1, n)}.<br>Alle mittleren Brüche sind Gegenzahlen-Paare.<br>Übrig: −1 + ${F(1, n)} = <b>${FR(-(n - 1), n)}</b>`,
      'Schreibe alles ohne Klammern hin. Was hebt sich auf?'); },
  // Potenzen mit Vorzeichen und Rechenvorteil
  () => { const a = R(2001, 2099), b = R(2001, 2099), c = R(5, 9), d = R(2, c - 2), [x, y] = pick([[0.5, 4], [0.25, 8], [0.2, 10], [2.5, 0.4], [1.5, 2]]), p = x * y;
    const s1 = a % 2 ? -1 : 1, s2 = b % 2 ? -1 : 1, q = (-2) ** (c - d), v = s1 - s2 + q - p * p;
    return T(`Berechne: ${sup('(−1)', a)} − ${sup('(−1)', b)} + ${sup('(−2)', c)} : ${sup('(−2)', d)} − ${sup(`(${N(-x)})`, 2)} · ${sup(`(${N(-y)})`, 2)}`, [A.num(v)],
      `${sup('(−1)', a)} = ${N(s1)}, denn ${a} ist ${s1 < 0 ? 'ungerade' : 'gerade'}. ${sup('(−1)', b)} = ${N(s2)}.<br>${sup('(−2)', c)} : ${sup('(−2)', d)} = ${N((-2) ** c)} : ${P((-2) ** d)} = ${N(q)}. Kürzer: ${d} der ${c} Faktoren (−2) kürzen sich weg, übrig bleibt ${sup('(−2)', c - d)} = ${N(q)}.<br>${sup(`(${N(-x)})`, 2)} · ${sup(`(${N(-y)})`, 2)} = ${sup(`(${N(x)} · ${N(y)})`, 2)} = ${sup(N(p), 2)} = ${N(p * p)}.<br>${N(s1)} − ${P(s2)} + ${P(q)} − ${N(p * p)} = <b>${N(v)}</b>`,
      '(−1) hoch gerade Zahl ergibt 1, hoch ungerade Zahl ergibt −1. Beim letzten Produkt erst die beiden Zahlen in den Klammern multiplizieren, dann quadrieren.'); },
  // Gleicher Faktor in drei Schreibweisen
  () => { const [f, pn, q] = pick([[0.25, 1, 4], [0.75, 3, 4], [0.125, 1, 8], [0.2, 1, 5], [0.4, 2, 5], [1.25, 5, 4]]);
    let a, b, c, d, k; do { a = R(11, 99); b = R(11, 99); c = R(11, 99); k = nz(-3, 3); d = q * k + a + b - c; } while (d < 5 || d > 150);
    return T(`Berechne geschickt: ${N(f)} · ${P(-a)} − ${F(pn, q)} · ${b} + ${P(-f)} · ${P(-c)} − ${FP(-pn, q)} · ${d}`, [A.num(pn * k)],
      `Alle vier Produkte haben denselben Faktor: ${N(f)} = ${F(pn, q)}. Vorzeichen in die Klammer ziehen:<br>${N(f)} · (${N(-a)} − ${b} + ${c} + ${d})<br>In der Klammer: ${N(-a)} − ${b} + ${c} + ${d} = ${N(q * k)}<br>${N(f)} · ${P(q * k)} = <b>${N(pn * k)}</b>`,
      `${N(f)} und ${F(pn, q)} sind dieselbe Zahl. Achte bei jedem Produkt auf die Vorzeichen.`); },
  // Lange verschachtelte Kette mit Division und Brüchen
  () => { const m = R(2, 5), y = -R(2, 9) / 10, x = rd(y * m), h = pick([1, 3]), [q1, q2] = pick([[4, 6], [6, 4], [3, 4], [4, 3]]);
    let p1, p2; do { p1 = R(1, q1 - 1); p2 = R(1, q2 - 1); } while (p1 * q2 === p2 * q1 || gcd(p1, q1) !== 1 || gcd(p2, q2) !== 1);
    const r = R(2, 6), An = 4 * m - h * h, Bn = -p1 * q2 + p2 * q1, Bd = q1 * q2, vn = An * Bn * -r, vd = 4 * Bd, [bn, bd] = LP.red(Bn, Bd), Btxt = bd === 1 ? P(bn) : FP(bn, bd);
    return T(`Berechne und gib das Ergebnis als Bruch an:<br>[${P(x)} : ${P(y)} − ${sup(`(${N(-h / 2)})`, 2)}] · [${FP(-p1, q1)} − ${FP(-p2, q2)}] : ${FP(-1, r)}`, [frac(vn, vd)],
      `Erste Klammer: ${P(x)} : ${P(y)} = ${m}; ${sup(`(${N(-h / 2)})`, 2)} = ${N(h * h / 4)}; ${m} − ${N(h * h / 4)} = ${N(An / 4)} = ${FR(An, 4)}.<br>Zweite Klammer: ${FP(-p1, q1)} + ${F(p2, q2)} = ${FR(Bn, Bd)} (Hauptnenner ${Bd / gcd(q1, q2)}).<br>Durch ${FP(-1, r)} teilen heißt mit ${N(-r)} multiplizieren.<br>${FR(An, 4)} · ${Btxt} · ${P(-r)} = <b>${FR(vn, vd)}</b>`,
      'Erst jede eckige Klammer einzeln ausrechnen. Durch einen Bruch teilen = mit dem Kehrbruch malnehmen.'); },
];

// Zu leichte Knobel-Aufgaben eine Stufe tiefer einordnen (Rückmeldung: ★★★ war bei Rationalen Zahlen teils zu einfach)
const RZ = mod('rationale-zahlen'), leicht = ['kleinsten Zahlenbereich gehört ${html', 'auf der Zahlengeraden auseinander', '∛${n ** 3}', 'Rechne vorteilhaft: (−25)', 'Berechne geschickt: (−${a}) · ${c}'];
RZ.gens[3] = RZ.gens[3].filter(g => { const s = String(g); if (leicht.some(k => s.includes(k))) { RZ.gens[2].push(g); return false; } return true; });
RZ.gens[3].push(
  // Mehrere Klammerebenen, Brüche und Dezimalzahlen gemischt
  () => { const [t, tt] = pick([[0.75, '0,75'], [0.25, '0,25'], [0.5, '0,5'], [0.2, '0,2'], [0.8, '0,8']]), n = R(1, 5), d1 = -(n + t), d2 = -t, q = pick([3, 4, 6]);
    let p; do p = R(1, q - 1); while (gcd(p, q) !== 1); const d3 = R(1, 9) + .5, v = rd(-n + 1 - d3);
    return T(`Rechne geschickt: (${N(d1)} + ${F(p, q)}) − [${P(d2)} − (${F(q - p, q)} − ${N(d3)})]`, [A.num(v)],
      `Von innen nach außen auflösen. Minus vor der eckigen Klammer kehrt alle Vorzeichen darin um:<br>${N(d1)} + ${F(p, q)} + ${tt} + ${F(q - p, q)} − ${N(d3)}<br>Partner suchen: (${N(d1)} + ${tt}) + (${F(p, q)} + ${F(q - p, q)}) − ${N(d3)}<br>= ${N(-n)} + 1 − ${N(d3)} = <b>${N(v)}</b>`,
      'Löse die Klammern von innen nach außen auf und achte auf jedes Minus davor. Dann Partner suchen.'); },
  // Produkt- und Quotientenkette mit Vorzeichen
  () => { const [a, b] = pick([[1.25, 0.8], [2.5, 0.4], [0.2, 5], [0.125, 8], [0.25, 4]]); let x; do x = R(11, 99) / 10; while (Number.isInteger(x));
    const dv = pick([0.25, 0.5, 0.2]), m = pick([2, 3, 4, 5]), s = [1, 2, 3, 4, 5].map(() => pick([1, -1])), neg = s.filter(e => e < 0).length, sg = neg % 2 ? -1 : 1, v = rd(sg * x * m / dv);
    return T(`Rechne geschickt: ${P(s[0] * a)} · ${P(s[1] * x)} · ${P(s[2] * b)} : ${P(s[3] * dv)} · ${P(s[4] * m)}`, [A.num(v)],
      `Vorzeichen: ${neg} Minuszeichen, ${vz(neg)}.<br>Durch ${N(dv)} teilen heißt mal ${N(1 / dv)} nehmen.<br>Partner: ${N(a)} · ${N(b)} = 1. Übrig: ${N(x)} · ${N(1 / dv)} · ${m} = ${N(Math.abs(v))}<br>Ergebnis: <b>${N(v)}</b>`,
      'Erst die Minuszeichen zählen. Teilen durch 0,25 ist dasselbe wie mal 4.'); });
}

/* ---- Terme ---- */
neu('terme', null, `<h3>Mit Variablen beschreiben und beweisen</h3>
<p>Mit Variablen kann man Aussagen für <b>alle</b> Zahlen beschreiben und beweisen – Beispiele mit Zahlen zeigen nur einzelne Fälle.</p>
<table class="t"><tr><td>gerade Zahl</td><td>2n</td></tr><tr><td>ungerade Zahl</td><td>2n + 1</td></tr><tr><td>drei aufeinanderfolgende Zahlen</td><td>n, n + 1, n + 2</td></tr><tr><td>Vielfaches von 3</td><td>3n</td></tr></table>
<div class="merk"><b>Beweis in drei Schritten</b> – Behauptung: Die Summe von drei aufeinanderfolgenden natürlichen Zahlen ist durch 3 teilbar.<br>1. Mit Variablen aufschreiben: n + (n + 1) + (n + 2)<br>2. Umformen: = 3n + 3 = <b>3 · (n + 1)</b><br>3. Deuten: 3 · (irgendeine Zahl) ist immer durch 3 teilbar. ∎</div>
<p><b>Terme aus Texten:</b> „das Dreifache einer Zahl, vermindert um 5“ → 3x − 5 · „die Summe aus einer Zahl und 4, verdoppelt“ → 2 · (x + 4) · „das Quadrat einer Zahl“ → x². Auf die Reihenfolge achten: Was wird zuletzt gerechnet?</p>`);
const TT = [['das Dreifache einer Zahl, vermehrt um 5', '3x + 5', ['3(x + 5)', '3 + x + 5', '5x + 3']], ['die Summe aus einer Zahl und 5, verdreifacht', '3(x + 5)', ['3x + 5', 'x + 15', '5(x + 3)']], ['das Quadrat einer Zahl, vermindert um 4', 'x² − 4', ['(x − 4)²', '2x − 4', '4 − x²']], ['die Hälfte der Differenz aus einer Zahl und 6', '(x − 6) : 2', ['x : 2 − 6', '6 − x : 2', '2(x − 6)']], ['das Produkt aus einer Zahl und ihrem Nachfolger', 'x · (x + 1)', ['x · x + 1', 'x + (x + 1)', '2x + 1']]];
auf('terme', {
  1: [() => { const [t, r, w] = pick(TT); return T(`Welcher Term beschreibt „${t}“?`, CH(r, w), `<b>${r}</b>. Was zuletzt gerechnet wird, steht am Satzanfang („Summe“, „Produkt“ …) oder am Ende („verdreifacht“).`, 'Welche Rechnung kommt zuletzt?'); }],
  2: [() => { const k = R(2, 9); return T(`Ein Rechteck ist x cm breit und ${k} cm länger als breit. Gib einen Term für den Flächeninhalt ohne Klammern an.`, [A.term(polyA([[1, 'x^2'], [k, 'x']]), { form: 'noparen', ph: 'z. B. x^2 + 3x' })], `Länge: x + ${k}. A = x · (x + ${k}) = <b>${poly([[1, 'x^2'], [k, 'x']])}</b>`, 'Fläche = Breite · Länge, dann ausmultiplizieren.'); },
      () => { const q = pick([['immer eine ungerade Zahl', '2n + 1', ['2n', 'n + 1', '3n']], ['immer eine gerade Zahl', '2n', ['2n + 1', 'n + 2', 'n²']], ['immer ein Vielfaches von 5', '5n', ['n + 5', '5 + 2n', 'n : 5']]]); return T(`n ist eine beliebige natürliche Zahl. Welcher Term ergibt ${q[0]}?`, CH(q[1], q[2]), `<b>${q[1]}</b>. Probiere zur Kontrolle n = 1, 2, 3.`, 'Setze ein paar Zahlen für n ein.'); }],
  3: [() => { const q = pick([['Die Summe zweier ungerader Zahlen ist gerade.', '(2n + 1) + (2m + 1) = 2n + 2m + 2 = 2 · (n + m + 1)', ['3 + 5 = 8 ist gerade, also gilt es immer.', '(2n + 1) + (2n + 1) = 4n + 2', '2n + 2m = 2(n + m)']], ['Die Summe von drei aufeinanderfolgenden Zahlen ist durch 3 teilbar.', 'n + (n + 1) + (n + 2) = 3n + 3 = 3 · (n + 1)', ['1 + 2 + 3 = 6 und 6 ist durch 3 teilbar.', 'n + n + n = 3n', '3n + 3 = 3n + 3']], ['Das Produkt einer geraden und einer beliebigen Zahl ist gerade.', '2n · m = 2 · (n · m)', ['2 · 3 = 6 ist gerade.', '2n + m = 2(n + m)', '2n · 2m = 4nm']]]);
      return T(`Behauptung: „${q[0]}“ Welche Zeile ist ein vollständiger Beweis?`, CH(q[1], q[2]), `<b>${q[1]}</b>. Ein Zahlenbeispiel beweist nichts – es zeigt nur einen Fall. Erst mit Variablen gilt die Aussage für alle Zahlen.`, 'Ein Beweis muss für alle Zahlen gelten und verschiedene Zahlen zulassen.'); },
      () => { const k = pick([4, 5]); return T(`n ist die kleinste von ${k} aufeinanderfolgenden natürlichen Zahlen. Gib einen Term für ihre Summe ohne Klammern an.`, [A.term(polyA([[k, 'n'], [k * (k - 1) / 2, '']]), { form: 'noparen', ph: 'z. B. 3n + 3' })], `${Array.from({ length: k }, (_, i) => i ? `(n + ${i})` : 'n').join(' + ')} = <b>${k}n + ${k * (k - 1) / 2}</b>`, 'Schreibe alle Zahlen mit n auf und fasse zusammen.'); }],
});

/* ---- Gleichungen ---- */
neu('gleichungen', 'Ungleichungen', `<h3>Grundbereich und Lösungsmenge</h3>
<p>Der <b>Grundbereich</b> sagt, welche Zahlen man einsetzen darf. Die <b>Lösungsmenge L</b> enthält alle Zahlen aus dem Grundbereich, die eine wahre Aussage ergeben. Dieselbe Gleichung kann je nach Grundbereich verschiedene Lösungsmengen haben:</p>
<table class="t"><tr><td></td><td><b>in ℕ</b></td><td><b>in ℤ</b></td><td><b>in ℚ</b></td></tr><tr><td>2x = 7</td><td>L = { }</td><td>L = { }</td><td>L = {3,5}</td></tr><tr><td>x + 9 = 4</td><td>L = { }</td><td>L = {−5}</td><td>L = {−5}</td></tr><tr><td>x &lt; 3</td><td>L = {0; 1; 2}</td><td>unendlich viele</td><td>unendlich viele</td></tr></table>`);
neu('gleichungen', 'Textaufgaben', `<h3>Lösungsstrategien</h3>
<table class="t"><tr><td><b>inhaltlich</b></td><td>einfache oder nichtlineare Gleichungen: Welche Zahl passt?</td><td>x² = 49, 2<sup>k</sup> = 32, |x| = 5</td></tr><tr><td><b>Probieren</b></td><td>systematisch Zahlen einsetzen, Tabelle anlegen</td><td>x · (x + 1) = 56</td></tr><tr><td><b>Umformen</b></td><td>lineare Gleichungen mit x auf beiden Seiten</td><td>3(x − 2) = x + 8</td></tr></table>
<p>Immer gilt: Am Ende die <b>Probe</b> in der Ausgangsgleichung.</p>`);
auf('gleichungen', {
  1: [() => { const a = R(2, 4), x = R(1, 4), b = R(1, 6), c = a * x + b; return T(`Die Waage ist im Gleichgewicht. Jeder Würfel wiegt 1, jede Kiste wiegt x. Wie groß ist x?`, [A.num(x)], `Gleichung: ${a}x + ${b} = ${c}. Auf beiden Seiten ${b} Würfel wegnehmen: ${a}x = ${c - b}. Durch ${a} teilen: <b>x = ${x}</b>.`, 'Nimm auf beiden Seiten gleich viele Würfel weg.', MB().waage(a, b, c)); }],
  2: [() => { const a = R(2, 6); let b; do b = R(5, 40); while (b % a === 0); const gb = pick(['ℕ', 'ℤ', 'ℚ']), r = gb === 'ℚ' ? `L = {${N(b / a, 3)}}` : 'L = { }'; return T(`Löse ${a}x = ${b} im Grundbereich ${gb}.`, CH(r, [gb === 'ℚ' ? 'L = { }' : `L = {${N(b / a, 3)}}`, `L = {${Math.floor(b / a)}}`, `L = {${b - a}}`]), `x = ${b} : ${a} = ${N(b / a, 3)}. ${gb === 'ℚ' ? 'Das ist eine rationale Zahl, also' : `Das ist keine ganze Zahl, in ${gb} gibt es also keine Lösung:`} <b>${r}</b>.`, 'Erst lösen, dann prüfen, ob die Lösung im Grundbereich liegt.'); },
      () => { const a = R(2, 5), b = R(1, 9), c = b + a * R(2, 6) + R(0, a - 1); let n = 0; for (let x = 0; a * x + b < c; x++) n++; return T(`Wie viele natürliche Zahlen erfüllen die Ungleichung ${a}x + ${b} &lt; ${c}?`, [A.num(n)], `${a}x &lt; ${c - b} → x &lt; ${N((c - b) / a, 2)}. Natürliche Zahlen: 0 bis ${n - 1}, das sind <b>${n}</b> Zahlen.`, 'Löse die Ungleichung und zähle die natürlichen Zahlen ab 0.'); }],
  3: [() => { const k = pick([3, 4, 5]), j = k - 1, a = k === 3 ? R(3, 12) : k === 4 ? R(2, 5) : R(1, 3), s = (j - 1) * a; return T(`Eine Mutter ist ${k}-mal so alt wie ihr Sohn. In ${a} Jahren ist sie nur noch ${j}-mal so alt. Wie alt ist der Sohn heute?`, [A.num(s)], `Sohn heute: x. Gleichung: ${k}x + ${a} = ${j}(x + ${a}) → ${k}x + ${a} = ${j}x + ${j * a} → ${k - j}x = ${(j - 1) * a} → <b>x = ${s}</b>. Probe: Mutter ${k * s}, in ${a} Jahren ${k * s + a} = ${j} · ${s + a} ✓`, 'Variable festlegen, beide Alter in a Jahren als Term schreiben, Gleichung aufstellen.'); }],
});

/* ---- Prozente ---- */
dazu('prozente', 'Grundbegriffe', `<p><b>So erkennst du die Größen im Text:</b> Der <b>Grundwert</b> ist das Ganze, auf das sich alles bezieht – oft nach „von“ („20 % <i>von</i> 80 €“). Der <b>Prozentwert</b> ist der Teil, meist mit derselben Einheit wie G. Der <b>Prozentsatz</b> steht mit %. Frage dich: Was ist gegeben, was gesucht? Dann Formel oder Dreisatz über 1 %.</p>`);
dazu('prozente', 'Promille und Kreisdiagramme', `<p><b>Diagramme auswerten:</b> Prozentangaben stellt man gut im Kreis- oder Streifendiagramm dar, weil man den Anteil am Ganzen sieht. Winkel berechnen: p % · 3,6°. Umgekehrt: Winkel : 3,6° = Prozentsatz.</p>`);
const PG3 = () => { const G = R(4, 30) * 20, p = pick([5, 10, 15, 20, 25, 30, 40, 50, 75]), W = G * p / 100; return [G, p, W]; };
auf('prozente', {
  1: [() => { const [G, p, W] = PG3(), k = R(0, 2), z = [G, W, p + ' %'][k]; return T(`„Von ${G} Schülern fahren ${N(W)} mit dem Bus, das sind ${p} %.“ Was ist ${z}?`, KAT(['der Grundwert', 'der Prozentwert', 'der Prozentsatz'][k], ['der Grundwert', 'der Prozentwert', 'der Prozentsatz']), `${G} (alle Schüler) ist der Grundwert, ${N(W)} (der Teil) der Prozentwert, ${p} % der Prozentsatz. Gesucht war <b>${['der Grundwert', 'der Prozentwert', 'der Prozentsatz'][k]}</b>.`, 'Grundwert = das Ganze, Prozentwert = der Teil davon.'); }],
  2: [() => { const D = [['Bus', 0], ['Rad', 0], ['zu Fuß', 0], ['Auto', 0]]; let rest = 100; D.forEach((d, i) => { d[1] = i < 3 ? R(1, Math.min(9, rest / 5 - (3 - i))) * 5 : rest; rest -= d[1]; }); const i = R(0, 3), back = Math.random() < .5;
      return back ? T(`Im Kreisdiagramm gehört zu „${D[i][0]}“ ein Winkel von ${N(D[i][1] * 3.6)}°. Wie viel Prozent sind das?`, [A.num(D[i][1], { u: '%' })], `${N(D[i][1] * 3.6)}° : 3,6° = <b>${D[i][1]} %</b>`, '1 % entspricht 3,6°.', MB().kreisdiagramm(D)) : T(`Im Kreisdiagramm sind ${D[i][1]} % „${D[i][0]}“. Wie groß ist der Winkel?`, [A.num(D[i][1] * 3.6, { u: '°' })], `${D[i][1]} · 3,6° = <b>${N(D[i][1] * 3.6)}°</b>`, '100 % = 360°, also 1 % = 3,6°.', MB().kreisdiagramm(D)); },
      () => { const n = R(5, 200) * 5, b = LP.round(n * 1.19, 2); return T(`Ein Fahrrad kostet ${N(b, 2)} € einschließlich 19 % Mehrwertsteuer. Wie hoch ist der Nettopreis? (auf Cent)`, [A.num(n, { u: '€', tol: .011 })], `Brutto = Netto · 1,19 → Netto = ${N(b, 2)} € : 1,19 = <b>${N(n, 2)} €</b>. Fehler vermeiden: nicht 19 % vom Bruttopreis abziehen!`, 'Der Bruttopreis ist 119 % des Nettopreises.'); }],
  3: [() => { const p = pick([10, 20, 25, 30, 50]); return T(`Ein Preis wird erst um ${p} % erhöht und danach um ${p} % gesenkt. Wie viel Prozent des ursprünglichen Preises kostet die Ware jetzt?`, [A.num(100 * (1 + p / 100) * (1 - p / 100), { u: '%' })], `Faktoren: ${N(1 + p / 100)} · ${N(1 - p / 100)} = ${N((1 + p / 100) * (1 - p / 100), 4)} → <b>${N(100 * (1 + p / 100) * (1 - p / 100), 2)} %</b>. Die Senkung bezieht sich auf den höheren Preis, darum ist es weniger als vorher.`, 'Multipliziere die beiden Wachstumsfaktoren.'); }],
});

/* ---- Zufall ---- */
neu('zufall', 'Ausblick: mehrstufige Versuche', `<h3>Simulieren und Zufallszahlen</h3>
<p>Manche Zufallsversuche kann man nicht oft genug durchführen (Geburten, Elfmeter, Wetter). Man <b>simuliert</b> sie mit einem Zufallsgerät, das dieselben Wahrscheinlichkeiten hat: Münze (½ : ½), Würfel (6 gleiche Möglichkeiten), Glücksrad mit passend großen Feldern, Urne mit Kugeln oder Zufallszahlen vom Taschenrechner bzw. Computer.</p>
<p><b>Beispiel:</b> Eine Spielerin trifft 3 von 4 Elfmetern. Simulation: Glücksrad mit 4 gleichen Feldern, 3 davon „Tor“ – oder Zufallszahlen 1 bis 4, wobei 1, 2, 3 „Tor“ bedeuten. Viele Durchgänge liefern relative Häufigkeiten als Schätzwerte.</p>
<p><b>Mengenschreibweise:</b> Ergebnismenge Ω = {1; 2; 3; 4; 5; 6}, Ereignis A = „Primzahl“ = {2; 3; 5}, Gegenereignis Ā = {1; 4; 6}. Unmögliches Ereignis: { }, sicheres Ereignis: Ω.</p>`);
const SIM = [['ob ein Baby ein Mädchen oder ein Junge wird (je etwa 50 %)', 'Münze werfen', ['Würfel werfen', 'Glücksrad mit 3 gleichen Feldern', 'Urne mit 1 roten und 3 blauen Kugeln']], ['an welchem Wochentag jemand Geburtstag hat', 'Glücksrad mit 7 gleichen Feldern', ['Münze werfen', 'Würfel werfen', 'Glücksrad mit 5 gleichen Feldern']], ['ob eine Spielerin trifft, die 3 von 4 Elfmetern verwandelt', 'Glücksrad mit 4 gleichen Feldern, 3 davon „Tor“', ['Münze werfen', 'Würfel: 1 bis 3 „Tor“', 'Glücksrad mit 3 gleichen Feldern, 1 davon „Tor“']], ['welches von 6 gleich wahrscheinlichen Sammelbildern in einer Packung ist', 'Würfel werfen', ['Münze werfen', 'Glücksrad mit 4 gleichen Feldern', 'Urne mit 2 Kugeln']]];
const FARB = ['rot', 'blau', 'gelb', 'weiß'];
auf('zufall', {
  1: [() => { const n = pick([6, 8, 10, 12]), cols = Array.from({ length: n }, () => pick(FARB.slice(0, 3))), c = pick(cols), k = cols.filter(x => x === c).length; return T(`Das Glücksrad hat ${n} gleich große Felder. Wie groß ist die Wahrscheinlichkeit für „${c}“? (als gekürzter Bruch)`, [A.frac(k, n, { red: true })], `${k} von ${n} Feldern sind ${c}: P = ${F(k, n)} = <b>${FR(k, n)}</b>.`, 'Günstige Felder durch alle Felder.', MB().gluecksrad(cols)); }],
  2: [() => { const s = R(2, 12), k = 6 - Math.abs(7 - s); return T(`Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für die Augensumme ${s}? (gekürzter Bruch)`, [A.frac(k, 36, { red: true })], `In der 6 · 6-Tabelle kommt die Summe ${s} genau ${k}-mal vor: P = ${F(k, 36)} = <b>${FR(k, 36)}</b>.`, 'Lege eine Tabelle mit allen 36 Ergebnissen an.'); },
      () => { const [x, r, w] = pick(SIM); return T(`Womit kann man simulieren, ${x}?`, CH(r, w), `<b>${r}</b> – das Zufallsgerät muss dieselben Wahrscheinlichkeiten haben wie der echte Versuch.`, 'Wie viele gleich wahrscheinliche Möglichkeiten gibt es?'); }],
  3: [() => { const n = pick([2, 3, 4]); return T(`Eine Münze wird ${n}-mal geworfen. Wie groß ist die Wahrscheinlichkeit für „mindestens einmal Kopf“? (gekürzter Bruch)`, [A.frac(2 ** n - 1, 2 ** n, { red: true })], `Gegenereignis: „nie Kopf“ = nur Zahl, P = (½)<sup>${n}</sup> = ${F(1, 2 ** n)} (1. Pfadregel). Also P = 1 − ${F(1, 2 ** n)} = <b>${F(2 ** n - 1, 2 ** n)}</b>.`, 'Rechne mit dem Gegenereignis „kein einziges Mal Kopf“.'); }],
});

/* ---- Kreise ---- */
neu('kreise', 'Umfang und Flächeninhalt', `<h3>Lagebeziehungen</h3>
<p><b>Kreis und Gerade:</b> Entscheidend ist der Abstand d des Mittelpunkts von der Geraden. d &lt; r: <b>Sekante</b> (2 Schnittpunkte) · d = r: <b>Tangente</b> (1 Berührpunkt) · d &gt; r: <b>Passante</b> (kein gemeinsamer Punkt).</p>
<p><b>Kreis und Kreis</b> (Radien r₁ ≥ r₂, Mittelpunktsabstand d):</p>
<table class="t"><tr><td>d &gt; r₁ + r₂</td><td>getrennt, außerhalb voneinander</td><td>0 Punkte</td></tr><tr><td>d = r₁ + r₂</td><td>berühren sich von außen</td><td>1 Punkt</td></tr><tr><td>r₁ − r₂ &lt; d &lt; r₁ + r₂</td><td>schneiden sich</td><td>2 Punkte</td></tr><tr><td>d = r₁ − r₂</td><td>berühren sich von innen</td><td>1 Punkt</td></tr><tr><td>d &lt; r₁ − r₂</td><td>der kleine liegt im großen (d = 0: konzentrisch)</td><td>0 Punkte</td></tr></table>
<div class="merk"><b>Tangente in einem Punkt B konstruieren:</b> 1. Berührungsradius MB zeichnen. 2. In B die Senkrechte zu MB errichten (Geodreieck). Diese Senkrechte ist die Tangente – sie steht immer senkrecht auf dem Berührungsradius.</div>`);
neu('kreise', 'Winkel am Kreis', `<h3>Zusammengesetzte Figuren</h3>
<p><b>Vorgehen:</b> 1. Figur in bekannte Teile zerlegen (Rechteck, Dreieck, Halbkreis, Viertelkreis) oder als „großes Teil minus herausgeschnittenes Teil“ sehen. 2. Fehlende Maße aus der Skizze erschließen (Durchmesser des Halbkreises = Rechteckseite!). 3. Flächen addieren bzw. subtrahieren. 4. Beim <b>Umfang</b> nur die Außenlinien zählen – innere Trennlinien gehören nicht dazu.</p>
<div class="bsp">Rechteck 10 cm × 6 cm mit aufgesetztem Halbkreis über der 6-cm-Seite: A = 60 + ½ · π · 3² ≈ 74,1 cm². u = 10 + 6 + 10 + π · 3 ≈ 35,4 cm.</div>`);
dazu('kreise', 'Winkel am Kreis', `<p><b>Beweis des Satzes von Thales</b> (siehe Bild): M ist der Mittelpunkt von AB, also sind MA, MB und MC gleich lange Radien. Die Dreiecke AMC und MBC sind deshalb gleichschenklig, ihre Basiswinkel gleich: α bei A und bei C, β bei B und bei C. Im Dreieck ABC gilt α + β + (α + β) = 180°, also 2(α + β) = 180° und <b>α + β = 90°</b>. ∎</p>
<p><b>Umkehrung:</b> Ist der Winkel bei C ein rechter, liegt C auf dem Thaleskreis über AB. Damit konstruiert man rechtwinklige Dreiecke und Tangenten von einem Punkt außerhalb an einen Kreis.</p>`);
auf('kreise', {
  1: [() => { const r = R(3, 9), d = pick([R(0, r - 1), r, R(r + 1, r + 6)]), q = d < r ? 'Sekante' : d === r ? 'Tangente' : 'Passante'; return T(`Ein Kreis hat den Radius ${r} cm. Eine Gerade hat vom Mittelpunkt den Abstand ${d} cm. Wie liegt die Gerade zum Kreis?`, KAT(q, ['Sekante', 'Tangente', 'Passante']), `d ${d < r ? '&lt;' : d === r ? '=' : '&gt;'} r → <b>${q}</b> (${d < r ? '2 Schnittpunkte' : d === r ? '1 Berührpunkt' : 'kein gemeinsamer Punkt'}).`, 'Vergleiche den Abstand mit dem Radius.'); }],
  2: [() => { const r1 = R(4, 9), r2 = R(1, r1 - 1), k = R(0, 4), d = [r1 + r2 + R(1, 4), r1 + r2, R(r1 - r2 + 1, r1 + r2 - 1), r1 - r2, R(0, r1 - r2 - 1)][k], ok = ['getrennt (außerhalb)', 'berühren sich außen', 'schneiden sich', 'berühren sich innen', 'liegen ineinander'];
      const kk = d > r1 + r2 ? 0 : d === r1 + r2 ? 1 : d > r1 - r2 ? 2 : d === r1 - r2 ? 3 : 4; return T(`Zwei Kreise haben die Radien r₁ = ${r1} cm und r₂ = ${r2} cm, ihre Mittelpunkte sind ${d} cm voneinander entfernt. Wie liegen sie zueinander?`, KAT(ok[kk], ok), `r₁ + r₂ = ${r1 + r2} cm, r₁ − r₂ = ${r1 - r2} cm, d = ${d} cm → <b>${ok[kk]}</b>.`, 'Vergleiche d mit r₁ + r₂ und mit r₁ − r₂.', MB().kreisLage(r1, r2, d)); },
      () => { const a = R(20, 70); return T(`C liegt auf dem Halbkreis über AB (Thaleskreis). Der Winkel bei A ist ${a}°. Wie groß ist der Winkel bei B?`, [A.num(90 - a, { u: '°' })], `Nach Thales ist der Winkel bei C 90°. β = 180° − 90° − ${a}° = <b>${90 - a}°</b>.`, 'Welcher Winkel ist nach dem Satz des Thales bekannt?', MB().thales(a)); },
      () => { const g = R(15, 85), back = Math.random() < .5; return back ? T(`Ein Peripheriewinkel über der Sehne AB ist ${g}° groß. Wie groß ist der Zentriwinkel über derselben Sehne?`, [A.num(2 * g, { u: '°' })], `Der Zentriwinkel ist doppelt so groß: <b>${2 * g}°</b>.`, 'Zentriwinkel = 2 · Peripheriewinkel.') : T(`Der Zentriwinkel über der Sehne AB ist ${2 * g}° groß. Wie groß ist jeder Peripheriewinkel über derselben Sehne (auf derselben Seite wie M)?`, [A.num(g, { u: '°' })], `Peripheriewinkel = Zentriwinkel : 2 = <b>${g}°</b>.`, 'Zentriwinkel = 2 · Peripheriewinkel.'); }],
  3: [() => { const l = R(6, 12) * 10, r = R(20, 40); return T(`Ein Sportplatz besteht aus einem Rechteck (Länge ${l} m) und zwei Halbkreisen mit dem Radius ${r} m. Berechne Flächeninhalt und Umfang. (ganze Zahlen)`, [A.num(Math.round(l * 2 * r + Math.PI * r * r), { u: 'm²', tol: 1.01, l: 'A' }), A.num(Math.round(2 * l + 2 * Math.PI * r), { u: 'm', tol: 1.01, l: 'u' })], `A = ${l} · ${2 * r} + π · ${r}² ≈ ${N(l * 2 * r)} + ${N(Math.PI * r * r, 1)} ≈ <b>${N(Math.round(l * 2 * r + Math.PI * r * r))} m²</b>. u = 2 · ${l} + 2 · π · ${r} ≈ <b>${N(Math.round(2 * l + 2 * Math.PI * r))} m</b> (die Trennlinien zählen nicht).`, 'Die beiden Halbkreise ergeben zusammen einen ganzen Kreis. Breite des Rechtecks = 2r.', MB().stadion(l, r)); }],
});
}
