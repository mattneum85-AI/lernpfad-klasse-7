// Mathematik – Aufgaben für die Hand: Zahlenstrahl, Karten ordnen und zuordnen, Winkel einstellen (Bausteine in gemeinsam/hand.js).
// Auf dem Arbeitsblatt werden daraus Papier-Aufgaben (Kreuz setzen, Buchstaben ordnen, Winkel mit dem Geodreieck zeichnen).
{
const { R, pick, nz, shuffle, N, F, FR, A, poly, HADD } = LP;
const T = (q, a, sol, hint) => ({ q, a, sol, hint, fig: '' });
const distinct = (n, f, key = x => x) => { const out = [], seen = new Set(); for (let k = 0; out.length < n && k < 500; k++) { const x = f(); if (!seen.has(key(x))) { seen.add(key(x)); out.push(x); } } return out; };
const typ = w => (w < 90 ? 'spitzer Winkel' : w === 90 ? 'rechter Winkel' : w < 180 ? 'stumpfer Winkel' : w === 180 ? 'gestreckter Winkel' : w < 360 ? 'überstumpfer Winkel' : 'Vollwinkel');

/* Zahlen bis zur Million */
HADD('zahlenraum', 1, [
  () => { const v = pick([1, 2, 3, 4, 6, 7, 8, 9, 11, 12, 13, 14, 15, 16, 17, 18, 19]);
    return T(`Markiere die Zahl <b>${N(v * 50000)}</b> auf dem Zahlenstrahl.`, A.nl(0, 20, v, [[0, '0'], [10, '500 000'], [20, '1 Mio.']], { big: 2 }),
      `Von 0 bis 500 000 sind es 10 kleine Striche, ein Strich ist also 50 000. ${N(v * 50000)} = ${v} · 50 000: der ${v}. Strich nach der 0.`, 'Wie viel ist ein kleiner Strich wert? Teile 500 000 durch die Zahl der Striche bis dorthin.'); },
]);
HADD('zahlenraum', 2, [
  () => { const z = R(11, 189) * 50 + pick([10, 20, 30, 70, 80, 90]) - 50, v = z / 500;
    return T(`Markiere die Zahl <b>${N(z)}</b> so genau wie möglich (am nächsten Strich).`, A.nl(0, 20, v, [[0, '0'], [10, '5 000'], [20, '10 000']], { big: 2, tol: .5 }),
      `Ein Strich ist 500 wert. ${N(z)} liegt zwischen ${N(Math.floor(v) * 500)} und ${N(Math.ceil(v) * 500)}, näher an <b>${N(Math.round(v) * 500)}</b>.`, 'Runde auf das nächste Vielfache von 500.'); },
]);

/* Brüche */
HADD('brueche', 1, [
  () => { const d = pick([2, 3, 4, 5, 6, 8, 10]), mx = pick([1, 2]), b = d * mx; let n; do n = R(1, b - 1); while (n === d);
    return T(`Markiere den Bruch ${F(n, d)} auf dem Zahlenstrahl.`, A.nl(0, b, n, [[0, '0'], [d, '1'], ...(mx === 2 ? [[2 * d, '2']] : [])]),
      `Die Strecke von 0 bis 1 ist in ${d} gleiche Teile geteilt. ${F(n, d)} heißt: ${n} solche Teile ab der 0.`, `Zähle, in wie viele Teile die Strecke von 0 bis 1 geteilt ist.`); },
  () => { const d = pick([4, 5, 6, 8, 10, 12]), ns = shuffle([...Array(d - 1).keys()].map(i => i + 1)).slice(0, 4).sort((x, y) => x - y);
    return T('Ordne die Brüche der Größe nach. Der kleinste kommt zuerst.', A.ord(ns.map(n => F(n, d))),
      `Bei gleichem Nenner entscheidet der Zähler: ${ns.map(n => `${n}/${d}`).join(' &lt; ')}.`, 'Gleicher Nenner: Vergleiche nur die Zähler.'); },
]);
HADD('brueche', 2, [
  () => { const [d, t] = pick([[2, 12], [3, 12], [4, 12], [6, 12], [2, 10], [5, 10], [4, 8], [3, 6]]); const n = R(1, d - 1), v = n * t / d;
    return T(`Markiere ${F(n, d)} auf dem Zahlenstrahl. Achtung: Die Striche sind keine ${d}tel.`, A.nl(0, t, v, [[0, '0'], [t, '1']]),
      `Die Strecke ist in ${t} Teile geteilt. Erweitere: ${F(n, d)} = ${F(v, t)}, also der ${v}. Strich.`, `Erweitere ${F(n, d)} so, dass der Nenner ${t} wird.`); },
  () => { const bs = distinct(4, () => { const d = pick([2, 3, 4, 5, 6, 8, 10, 12]); return [R(1, d - 1), d]; }, ([n, d]) => n / d).sort((x, y) => x[0] / x[1] - y[0] / y[1]);
    return T('Ordne die Brüche der Größe nach. Der kleinste kommt zuerst.', A.ord(bs.map(([n, d]) => F(n, d))),
      `Als Dezimalzahl: ${bs.map(([n, d]) => `${n}/${d} ≈ ${N(n / d, 3)}`).join('; ')}. Also: ${bs.map(([n, d]) => `${n}/${d}`).join(' &lt; ')}.`, 'Bringe die Brüche auf einen gemeinsamen Nenner oder rechne sie in Dezimalzahlen um.'); },
]);

/* Rationale Zahlen */
HADD('rationale-zahlen', 1, [
  () => { const v = nz(-5, 5);
    return T(`Markiere die Zahl <b>${N(v)}</b> auf der Zahlengeraden.`, A.nl(-5, 5, v, [[-5, '−5'], [0, '0'], [5, '5']]),
      `Jeder Strich ist eine ganze Zahl. ${v < 0 ? `Negative Zahlen liegen links von der 0: ${N(v)} ist ${-v} Schritte links.` : `${N(v)} liegt ${v} Schritte rechts von der 0.`}`, 'Links von der 0 liegen die negativen Zahlen.'); },
]);
HADD('rationale-zahlen', 2, [
  () => { let u; do u = R(-6, 6); while (u === 0 || u % 2 === 0); const v = u / 2, show = pick([N(v), FR(u, 2)]);
    return T(`Markiere die Zahl <b>${show}</b> auf der Zahlengeraden.`, A.nl(-6, 6, u, [[-6, '−3'], [0, '0'], [6, '3']]),
      `Zwischen zwei ganzen Zahlen liegen zwei Striche-Abstände, ein Strich ist also ½. ${N(v)} liegt ${Math.abs(u)} Halbe ${v < 0 ? 'links' : 'rechts'} von der 0.`, 'Ein Strich ist eine halbe Einheit.'); },
  () => { const vs = distinct(5, () => R(-12, 12)).sort((x, y) => x - y);
    const show = v => (v % 4 === 0 ? N(v / 4) : pick([N(v / 4), FR(v, 4)]));
    return T('Ordne die Zahlen von der kleinsten zur größten.', A.ord(vs.map(show)),
      `Auf der Zahlengeraden von links nach rechts: ${vs.map(v => N(v / 4)).join(' &lt; ')}. Bei negativen Zahlen ist die mit dem größeren Betrag die kleinere.`, 'Schreibe alle Zahlen als Dezimalzahl. Denk an die Zahlengerade: weiter links ist kleiner.'); },
]);

/* Winkel */
HADD('winkel', 1, [
  () => { let v; do v = R(4, 34) * 5; while (v === 90);
    return T(`Stelle einen Winkel von <b>${v}°</b> ein.`, A.ang(v),
      `Der feste Schenkel zeigt nach rechts zur 0°. Dreh den zweiten Schenkel gegen den Uhrzeigersinn, bis er bei ${v}° steht. Das ist ein ${typ(v)}.`, 'Lies am Winkelmesser von 0° aus ab. Zwischen den Zahlen ist alle 10° ein Strich.'); },
  () => { const ts = shuffle([['spitzer Winkel', () => R(1, 17) * 5], ['rechter Winkel', () => 90], ['stumpfer Winkel', () => R(19, 35) * 5], ['gestreckter Winkel', () => 180], ['überstumpfer Winkel', () => R(37, 71) * 5]]).slice(0, 4);
    const ws = ts.map(t => t[1]());
    return T('Ordne jedem Winkel die passende Winkelart zu.', A.ord(ws.map(w => w + '°'), { lab: ts.map(t => t[0]) }),
      `${ts.map((t, i) => `${ws[i]}°: ${t[0]}`).join('; ')}. Spitz: unter 90°, recht: 90°, stumpf: zwischen 90° und 180°, gestreckt: 180°, überstumpf: zwischen 180° und 360°.`, 'Vergleiche mit 90° und 180°.'); },
]);
HADD('winkel', 2, [
  () => { const v = R(38, 70) * 5;
    return T(`Stelle einen <b>überstumpfen</b> Winkel von <b>${v}°</b> ein.`, A.ang(v, { max: 360 }),
      `${v}° = 180° + ${v - 180}°. Dreh den Schenkel über die 180° hinaus weiter, bis er bei ${v}° steht.`, 'Ein überstumpfer Winkel ist größer als 180°. Rechne: 180° + wie viel?'); },
  () => { const v = R(6, 30) * 5;
    return T(`Schätze ohne Winkelmesser: Stelle <b>ungefähr ${v}°</b> ein. Bis 10° daneben zählt als richtig.`, A.ang(v, { scale: false, tol: 10 }),
      `Hilfen beim Schätzen: 90° ist ein rechter Winkel (Ecke eines Blatts), 45° ist die Hälfte davon, 180° ist eine gerade Linie. ${v}° ist ein ${typ(v)}.`, 'Stell dir zuerst 90° vor (eine Blattecke) und schätze von dort aus.'); },
]);

/* Prozente */
const BP = [[1, 2, '50 %'], [1, 4, '25 %'], [3, 4, '75 %'], [1, 5, '20 %'], [2, 5, '40 %'], [3, 5, '60 %'], [1, 10, '10 %'], [3, 10, '30 %'], [7, 10, '70 %'], [1, 20, '5 %'], [1, 8, '12,5 %'], [1, 100, '1 %']];
HADD('prozente', 1, [
  () => { const ps = shuffle(BP).slice(0, 4);
    return T('Ordne jedem Bruch den passenden Prozentsatz zu.', A.ord(ps.map(p => p[2]), { lab: ps.map(([n, d]) => F(n, d)) }),
      `${ps.map(([n, d, p]) => `${n}/${d} = ${p}`).join('; ')}. Tipp: Erweitere auf den Nenner 100.`, 'Erweitere den Bruch auf Hundertstel: 1/4 = 25/100 = 25 %.'); },
]);
const DP = [['0,5', '50 %'], ['0,05', '5 %'], ['0,005', '0,5 %'], ['1,5', '150 %'], ['0,15', '15 %'], ['2', '200 %'], ['0,25', '25 %'], ['0,025', '2,5 %'], ['1,05', '105 %'], ['0,01', '1 %']];
HADD('prozente', 2, [
  () => { const ps = shuffle(DP).slice(0, 4);
    return T('Ordne jeder Dezimalzahl den passenden Prozentsatz zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }),
      `Dezimalzahl mal 100 ergibt den Prozentsatz: ${ps.map(p => `${p[0]} = ${p[1]}`).join('; ')}.`, 'Verschiebe das Komma um zwei Stellen nach rechts.'); },
]);

/* Terme */
HADD('terme', 2, [
  () => { const ps = distinct(4, () => {
      const a = R(2, 9), b = R(2, 9);
      return pick([
        () => [`${a}x + ${b}x`, poly([[a + b, 'x']])],
        () => [`${a + b}x − ${b}x`, poly([[a, 'x']])],
        () => [`${a}x · ${b}`, poly([[a * b, 'x']])],
        () => [`${a}x + ${b} + x`, poly([[a + 1, 'x'], [b, '']])],
        () => [`${a} · (x + ${b})`, poly([[a, 'x'], [a * b, '']])],
        () => [`x · ${a}x`, poly([[a, 'x^2']])],
      ])();
    }, p => p[1]);
    return T('Ordne jedem Term den gleichwertigen zusammengefassten Term zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }),
      ps.map(p => `${p[0]} = ${p[1]}`).join('; ') + '.', 'Gleichartige Glieder (nur x, nur Zahlen) zusammenfassen; Klammern ausmultiplizieren.'); },
]);

/* Gleichungen: Umformungsschritte ordnen */
HADD('gleichungen', 2, [
  () => { const k = R(2, 6), c = R(1, 5), x = nz(-6, 9), b = nz(-9, 9), d = k * x + b, a = k + c;
    const st = [`${poly([[k, 'x'], [b, '']])} = ${N(d)}`, `${poly([[k, 'x']])} = ${N(d - b)}`, `x = ${N(x)}`];
    return T(`Löse die Gleichung <b>${poly([[a, 'x'], [b, '']])} = ${poly([[c, 'x'], [d, '']])}</b>. Bringe die Umformungsschritte in die richtige Reihenfolge.`, A.ord(st),
      `| − ${c}x: ${st[0]}<br>| ${b > 0 ? '− ' + b : '+ ' + -b}: ${st[1]}<br>| : ${k}: ${st[2]}`, 'Erst alle x auf eine Seite, dann die Zahlen auf die andere, zuletzt teilen.'); },
]);

/* Zufall */
const WUE = [['eine 7 würfeln', 0, '0'], ['eine 6 würfeln', 1, '1/6'], ['eine Zahl kleiner als 3 würfeln', 2, '2/6'], ['eine gerade Zahl würfeln', 3, '3/6'], ['eine Zahl größer als 2 würfeln', 4, '4/6'], ['keine 6 würfeln', 5, '5/6'], ['eine Zahl von 1 bis 6 würfeln', 6, '1']];
HADD('zufall', 1, [
  () => { const es = shuffle(WUE).slice(0, 4).sort((x, y) => x[1] - y[1]);
    return T('Ein normaler Würfel wird einmal geworfen. Ordne die Ereignisse vom unwahrscheinlichsten zum wahrscheinlichsten.', A.ord(es.map(e => e[0])),
      es.map(e => `${e[0]}: ${e[2]}`).join('; ') + '.', 'Zähle, wie viele der sechs Augenzahlen jeweils passen.'); },
]);
HADD('zufall', 2, [
  () => { const k = R(1, 11), farbe = pick(['rot', 'blau', 'grün', 'gelb']);
    return T(`Ein Glücksrad hat 12 gleich große Felder, ${k} davon sind ${farbe}. Markiere die Wahrscheinlichkeit für „${farbe}“ auf der Skala.`, A.nl(0, 12, k, [[0, '0'], [6, '½'], [12, '1']]),
      `P(${farbe}) = ${F(k, 12)}${FR(k, 12) !== F(k, 12) ? ' = ' + FR(k, 12) : ''}. Die Skala ist in Zwölftel geteilt: der ${k}. Strich.`, 'Wahrscheinlichkeit = günstige Felder : alle Felder.'); },
]);
}
