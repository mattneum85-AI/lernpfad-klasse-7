// Fundament Klasse 1–4 (Grundschule) – Merkwissen und Aufgabengeneratoren
// Grundlage: Fachlehrplan Grundschule Mathematik Sachsen-Anhalt (Stand 01.08.2026)
{
const { R, pick, gcd, shuffle, N, F, clock, A } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const M = LP.MODS;
const G = '1-4';
const E = v => N(v, 2).replace(/,(\d)$/, ',$10') + ' €';

// Zahlwörter bis 999 999
const ONE = ['', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf', 'dreizehn', 'vierzehn', 'fünfzehn', 'sechzehn', 'siebzehn', 'achtzehn', 'neunzehn'];
const TEN = ['', '', 'zwanzig', 'dreißig', 'vierzig', 'fünfzig', 'sechzig', 'siebzig', 'achtzig', 'neunzig'];
const w99 = n => n < 20 ? ONE[n] : (n % 10 ? ONE[n % 10] + 'und' : '') + TEN[Math.floor(n / 10)];
const w999 = n => (n >= 100 ? ONE[Math.floor(n / 100)] + 'hundert' : '') + w99(n % 100);
const wort = n => { const t = Math.floor(n / 1000), r = n % 1000; let s = (t ? w999(t) + 'tausend' : '') + w999(r); if (r % 100 === 1) s += 's'; return s; };

// Skizzen
const svg = (inner, w = 320, h = 200) => `<svg class="fg" viewBox="0 0 ${w} ${h}" role="group" aria-label="Skizze zur Aufgabe">${inner}</svg>`;
const tx = (x, y, s, cls) => `<text x="${x}" y="${y}" text-anchor="middle"${cls ? ` class="${cls}"` : ''}>${s}</text>`;
// Zahlenmauer: rows von unten nach oben, Einträge Zahl oder '?' oder ''
const mauer = rows => {
  const n = rows[0].length, bw = 64, bh = 36, W = n * bw + 20, H = rows.length * bh + 20;
  let s = '';
  rows.forEach((row, r) => row.forEach((v, i) => {
    const x = 10 + r * bw / 2 + i * bw, y = H - 10 - (r + 1) * bh;
    s += `<polygon points="${x},${y} ${x + bw},${y} ${x + bw},${y + bh} ${x},${y + bh}"/>` + tx(x + bw / 2, y + bh / 2 + 6, v === '' ? '' : v === '?' ? '?' : N(v));
  }));
  return svg(s, W, H);
};
// Rechendreieck: innen an den Ecken, außen an den Seiten
const dreieck = (inn, out) => {
  const P = [[160, 20], [30, 210], [290, 210]], c = [160, 147];
  const sp = (u, v) => `<line x1="${c[0]}" y1="${c[1]}" x2="${(u[0] + v[0]) / 2}" y2="${(u[1] + v[1]) / 2}" style="stroke-width:1.6"/>`;
  return svg(`<polygon points="${P.join(' ')}"/>${sp(P[0], P[1])}${sp(P[0], P[2])}${sp(P[1], P[2])}
    ${tx(160, 100, inn[0])}${tx(95, 192, inn[1])}${tx(225, 192, inn[2])}
    ${tx(68, 108, out[0])}${tx(252, 108, out[1])}${tx(160, 236, out[2])}`, 320, 246);
};// Karogitter mit Figur aus Kästchen (cells: Liste [x, y])
const gitter = (cols, rows, cells) => {
  const s = Math.min(26, Math.floor(300 / cols), Math.floor(190 / rows)), W = cols * s + 20, H = rows * s + 20;
  let g = '';
  for (let i = 0; i <= cols; i++) g += `M${10 + i * s},10 V${10 + rows * s} `;
  for (let j = 0; j <= rows; j++) g += `M10,${10 + j * s} H${10 + cols * s} `;
  const f = cells.map(([x, y]) => `<rect x="${10 + x * s}" y="${10 + y * s}" width="${s}" height="${s}" style="fill:#c9d4ff;stroke:#1d3fc4;stroke-width:1.5"/>`).join('');
  return svg(`<path d="${g}" style="stroke:#b8c0d8;stroke-width:1;fill:none"/>${f}`, W, H).replace('class="fg"', `class="fg" style="max-width:${Math.round(W * 1.2)}px"`);
};
// Säulendiagramm
const saeulen = (labels, vals, step) => {
  const max = Math.ceil(Math.max(...vals) / step) * step, h = 150, x0 = 40, bw = Math.min(56, Math.floor(260 / labels.length) - 12);
  let g = '';
  for (let v = 0; v <= max; v += step) { const y = 170 - v / max * h; g += `<path d="M${x0},${y} H312" style="stroke:#b8c0d8;stroke-width:1"/>${tx(22, y + 5, v, 'sm')}`; }
  labels.forEach((l, i) => { const x = x0 + 10 + i * (bw + 12), y = 170 - vals[i] / max * h; g += `<rect x="${x}" y="${y}" width="${bw}" height="${170 - y}" style="fill:#c9d4ff;stroke:#1d3fc4;stroke-width:1.5"/>${tx(x + bw / 2, 190, l, 'sm')}`; });
  return svg(g, 320, 200);
};
// Bauplan: Draufsicht, Zahl = Anzahl Würfel übereinander
const bauplan = grid => `<table class="t sm" aria-label="Bauplan">${grid.map(r => `<tr>${r.map(v => `<td>${v || ''}</td>`).join('')}</tr>`).join('')}</table>`;

/* ---------- Kopfrechnen und Einmaleins ---------- */
M.push({ id: 'einmaleins', grade: G, short: 'Einmaleins', title: 'Kopfrechnen und Einmaleins', area: 'Zahl und Operation', ks: 'Kopfrechnen · Einmaleins · Rechenstrategien', needs: [],
sum: `
<h3>Die vier Grundrechenarten</h3>
<table class="t"><tr><td>Addition</td><td>Summand + Summand = <b>Summe</b></td></tr><tr><td>Subtraktion</td><td>Minuend − Subtrahend = <b>Differenz</b></td></tr><tr><td>Multiplikation</td><td>Faktor · Faktor = <b>Produkt</b></td></tr><tr><td>Division</td><td>Dividend : Divisor = <b>Quotient</b></td></tr></table>
<div class="merk"><b>Umkehraufgaben</b> prüfen jede Rechnung: 7 · 8 = 56, also 56 : 8 = 7 und 56 : 7 = 8. Aus 34 + 19 = 53 folgt 53 − 19 = 34.</div>
<h3>Einmaleins mit Kernaufgaben</h3>
<p>Wer die Kernaufgaben <b>1 ·, 2 ·, 5 ·, 10 ·</b> sicher kann, leitet den Rest ab: 6 · 7 = 5 · 7 + 1 · 7 = 35 + 7 = 42. 9 · 8 = 10 · 8 − 8 = 72. Verdoppeln hilft auch: 4 · 6 ist das Doppelte von 2 · 6.</p>
<h3>Geschickt im Kopf rechnen</h3>
<table class="t"><tr><td>Schrittweise</td><td>47 + 38 = 47 + 30 + 8 = 77 + 8 = 85</td></tr><tr><td>Hilfsaufgabe</td><td>63 − 29 = 63 − 30 + 1 = 34</td></tr><tr><td>Zerlegen</td><td>7 · 48 = 7 · 40 + 7 · 8 = 280 + 56 = 336</td></tr><tr><td>Zehnerzahlen</td><td>30 · 40 = 3 · 4 · 100 = 1 200 und 3 600 : 9 = 400</td></tr></table>
<h3>Division mit Rest</h3>
<p>47 : 6 = 7 Rest 5, denn 7 · 6 = 42 und 47 − 42 = 5. Der Rest ist immer kleiner als der Divisor.</p>
<h3>Zahlenmauer und Rechendreieck</h3>
<p>In der <b>Zahlenmauer</b> ist jeder Stein die Summe der beiden Steine darunter. Im <b>Rechendreieck</b> ist die Zahl außen an einer Seite die Summe der beiden Zahlen innen an dieser Seite.</p>
<div class="merk"><b>Punkt vor Strich</b>, Klammern zuerst: 4 + 3 · 5 = 4 + 15 = 19, aber (4 + 3) · 5 = 35.</div>
<div class="fehl"><b>Typische Fehler:</b> 0 · 7 = 7 statt 0; Rest größer als der Divisor; 63 − 29 wie 63 − 30 rechnen und das Zurückgeben vergessen.</div>`,
gens: {
1: [
() => { const a = R(2, 10), b = R(2, 10); return Math.random() < .5
  ? T(`Berechne ${a} · ${b}.`, [A.num(a * b)], `${a} · ${b} = <b>${a * b}</b>${a > 5 ? ` (Kernaufgabe: 5 · ${b} = ${5 * b}, dazu ${a - 5} · ${b} = ${(a - 5) * b})` : ''}`, 'Leite von einer Kernaufgabe ab: 2 ·, 5 · oder 10 ·.')
  : T(`Berechne ${a * b} : ${b}.`, [A.num(a)], `Umkehraufgabe: ? · ${b} = ${a * b}. Es ist ${a} · ${b} = ${a * b}, also <b>${a}</b>.`, 'Denke an die Malaufgabe: Welche Zahl mal ' + b + ' ergibt ' + a * b + '?'); },
() => { const a = R(23, 79); let b; do b = R(12, 99 - a); while (b % 10 === 0 && 99 - a >= 20); if (Math.random() < .5) return T(`Rechne im Kopf: ${a} + ${b}`, [A.num(a + b)], `Schrittweise: ${a} + ${b - b % 10} = ${a + b - b % 10}, dann + ${b % 10} = <b>${a + b}</b>`, 'Erst die Zehner, dann die Einer addieren.');
  const c = a + b; return T(`Rechne im Kopf: ${c} − ${b}`, [A.num(a)], `Schrittweise: ${c} − ${b - b % 10} = ${c - b + b % 10}, dann − ${b % 10} = <b>${a}</b>. Probe: ${a} + ${b} = ${c}`, 'Erst die Zehner, dann die Einer abziehen.'); },
() => { if (Math.random() < .5) { const n = R(13, 480); return T(`Verdopple ${n}.`, [A.num(2 * n)], `${n} + ${n} = <b>${2 * n}</b>`, 'Verdopple Hunderter, Zehner und Einer einzeln und addiere.'); }
  const n = 2 * R(13, 480); return T(`Halbiere ${n}.`, [A.num(n / 2)], `${n} : 2 = <b>${n / 2}</b>. Probe: ${n / 2} + ${n / 2} = ${n}`, 'Zerlege die Zahl in gut halbierbare Teile, z. B. 300 + 40.'); },
() => { const z = pick([100, 100, 1000]), n = z === 100 ? R(11, 89) : R(110, 890); return T(`Wie viel fehlt von ${n} bis ${N(z)}?`, [A.num(z - n)], `${n} + ${z - n} = ${N(z)}, also fehlen <b>${z - n}</b>.`, z === 100 ? 'Erst bis zum nächsten Zehner ergänzen, dann bis 100.' : 'Erst bis zum nächsten Hunderter ergänzen, dann bis 1000.'); },
() => { const [a, b, c] = [R(2, 25), R(2, 25), R(2, 25)], m1 = a + b, m2 = b + c, t = m1 + m2;
  return T('Fülle die Zahlenmauer aus. Welche Zahl steht im obersten Stein?', [A.num(t)], `Mitte: ${a} + ${b} = ${m1} und ${b} + ${c} = ${m2}. Oben: ${m1} + ${m2} = <b>${t}</b>`, 'Jeder Stein ist die Summe der beiden Steine darunter.', mauer([[a, b, c], ['', ''], ['?']])); },
() => { const d = R(3, 9), q = R(3, 10), r = R(1, d - 1), n = d * q + r;
  return T(`Berechne ${n} : ${d}. Gib das Ergebnis und den Rest an.`, [A.num(q, { l: 'Ergebnis' }), A.num(r, { l: 'Rest' })], `${q} · ${d} = ${q * d} passt noch hinein, ${q + 1} · ${d} = ${(q + 1) * d} ist zu groß. ${n} − ${q * d} = ${r}. Also ${n} : ${d} = <b>${q} Rest ${r}</b>`, 'Suche die größte Zahl aus der ' + d + 'er-Reihe, die noch in ' + n + ' passt.'); },
],
2: [
() => { const t = pick(['m', 'm', 'd', 'x']);
  if (t === 'm') { const a = R(2, 9) * 10, b = R(2, 9) * (Math.random() < .5 ? 10 : 1); return T(`Rechne im Kopf: ${a} · ${b}`, [A.num(a * b)], `${a / 10} · ${b >= 10 ? b / 10 : b} = ${a / 10 * (b >= 10 ? b / 10 : b)}, dann noch ${b >= 10 ? 'zwei Nullen' : 'eine Null'} anhängen: <b>${N(a * b)}</b>`, 'Rechne erst ohne die Nullen und hänge sie danach wieder an.'); }
  if (t === 'd') { const q = R(2, 9) * 100, d = R(2, 9); return T(`Rechne im Kopf: ${N(q * d)} : ${d}`, [A.num(q)], `${q * d / 100} : ${d} = ${q / 100}, also ${N(q * d)} : ${d} = <b>${q}</b>`, 'Denke in Hundertern: ' + q * d / 100 + ' Hunderter geteilt durch ' + d + '.'); }
  const a = R(3, 9), b = R(12, 49); return T(`Rechne halbschriftlich: ${a} · ${b}`, [A.num(a * b)], `${a} · ${b - b % 10} = ${a * (b - b % 10)}, ${a} · ${b % 10} = ${a * (b % 10)}, zusammen <b>${a * b}</b>`, 'Zerlege den zweiten Faktor in Zehner und Einer.'); },
() => { const a = R(2, 9), b = R(2, 9), c = R(2, 9), k = Math.random() < .5;
  return k ? T(`Berechne ${a} + ${b} · ${c}.`, [A.num(a + b * c)], `Punkt vor Strich: ${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = <b>${a + b * c}</b>`, 'Punktrechnung (· und :) zuerst.')
    : T(`Berechne (${a} + ${b}) · ${c}.`, [A.num((a + b) * c)], `Klammer zuerst: ${a} + ${b} = ${a + b}, dann ${a + b} · ${c} = <b>${(a + b) * c}</b>`, 'Was in der Klammer steht, wird zuerst gerechnet.'); },
() => { const [a, b, c] = [R(3, 30), R(3, 30), R(3, 30)], t = a + 2 * b + c;
  return T(`In der Zahlenmauer fehlt der mittlere untere Stein. Oben steht ${t}. Welche Zahl gehört in das Feld mit dem Fragezeichen?`, [A.num(b)], `Unten links ${a}, rechts ${c}. Oben ist ${a} + 2 · ? + ${c} = ${t}, denn der mittlere Stein zählt doppelt. ${t} − ${a} − ${c} = ${2 * b}, die Hälfte ist <b>${b}</b>. Probe: ${a + b} und ${b + c}, zusammen ${t}.`, 'Probiere eine Zahl aus, rechne die Mauer nach oben und verbessere dann. Oder: Der mittlere Stein zählt oben doppelt.', mauer([[a, '?', c], ['', ''], [t]])); },
() => { const x = R(3, 15), m = R(2, 9), p = R(2, 30), y = x * m + p;
  return T(`Ich denke mir eine Zahl. Ich multipliziere sie mit ${m} und addiere dann ${p}. Ich erhalte ${y}. Welche Zahl habe ich mir gedacht?`, [A.num(x)], `Rückwärts rechnen mit den Umkehraufgaben: ${y} − ${p} = ${y - p}, dann ${y - p} : ${m} = <b>${x}</b>. Probe: ${x} · ${m} + ${p} = ${y}`, 'Rechne rückwärts: Was zuletzt passiert ist, machst du zuerst rückgängig.'); },
() => { const a = R(110, 890), b = R(110, 890), ra = Math.round(a / 100) * 100, rb = Math.round(b / 100) * 100, s = Math.random() < .5;
  return s ? T(`Überschlage: Runde ${a} und ${b} auf Hunderter und addiere.`, [A.num(ra + rb)], `${a} ≈ ${ra}, ${b} ≈ ${rb}. Überschlag: ${ra} + ${rb} = <b>${N(ra + rb)}</b> (genau: ${N(a + b)})`, 'Die Zehnerziffer entscheidet: 0 bis 4 abrunden, 5 bis 9 aufrunden.')
    : T(`Überschlage: Runde ${a} auf Hunderter und multipliziere mit ${b % 8 + 2}.`, [A.num(ra * (b % 8 + 2))], `${a} ≈ ${ra}. Überschlag: ${ra} · ${b % 8 + 2} = <b>${N(ra * (b % 8 + 2))}</b> (genau: ${N(a * (b % 8 + 2))})`, 'Erst runden, dann mit der gerundeten Zahl rechnen.'); },
() => { const p = R(3, 9), q = R(2, 6), kind = R(2, 5), erw = R(1, 2);
  return T(`Eine Familie geht ins Kino: ${kind} Kinder zu je ${p} € und ${erw} ${erw === 1 ? 'Erwachsener' : 'Erwachsene'} zu je ${p + q} €. Wie viel kostet das zusammen?`, [A.num(kind * p + erw * (p + q), { u: '€' })], `Kinder: ${kind} · ${p} € = ${kind * p} €. Erwachsene: ${erw} · ${p + q} € = ${erw * (p + q)} €. Zusammen: <b>${kind * p + erw * (p + q)} €</b>`, 'Rechne erst die Kinder, dann die Erwachsenen, dann zusammen.'); },
],
3: [
() => { const [a, b, c] = [R(2, 40), R(2, 40), R(2, 40)];
  return T('Im Rechendreieck ist jede Zahl außen die Summe der beiden Zahlen innen an derselben Seite. Finde die drei inneren Zahlen (oben, links unten, rechts unten).', [A.num(a, { l: 'oben' }), A.num(b, { l: 'links unten' }), A.num(c, { l: 'rechts unten' })],
    `Alle drei Außenzahlen zusammen: ${a + b} + ${a + c} + ${b + c} = ${2 * (a + b + c)}. Das ist jede Innenzahl doppelt, also ist die Summe innen ${a + b + c}.<br>oben = ${a + b + c} − ${b + c} = <b>${a}</b>, links = ${a + b + c} − ${a + c} = <b>${b}</b>, rechts = ${a + b + c} − ${a + b} = <b>${c}</b>`,
    'Addiere alle drei Außenzahlen und halbiere. Ziehe dann jeweils die gegenüberliegende Außenzahl ab.', dreieck(['?', '?', '?'], [a + b, a + c, b + c])); },
() => { const v = [R(2, 15), R(2, 15), R(2, 15), R(2, 15)], t = v[0] + 3 * v[1] + 3 * v[2] + v[3], r2 = [v[0] + v[1], v[1] + v[2], v[2] + v[3]], r3 = [r2[0] + r2[1], r2[1] + r2[2]];
  return T('Rechne die Zahlenmauer bis oben aus. Welche Zahl steht im obersten Stein?', [A.num(t)], `2. Reihe: ${r2.join(', ')}. 3. Reihe: ${r3.join(', ')}. Oben: ${r3[0]} + ${r3[1]} = <b>${t}</b>`, 'Arbeite Reihe für Reihe von unten nach oben.', mauer([v, ['', '', ''], ['', ''], ['?']])); },
() => { let a, b; do { a = R(15, 90); b = R(5, 60); } while (a <= b);
  return T(`Die Summe zweier Zahlen ist ${a + b}, ihr Unterschied ist ${a - b}. Wie heißen die beiden Zahlen?`, [A.num(a, { l: 'größere Zahl' }), A.num(b, { l: 'kleinere Zahl' })], `Nimmt man den Unterschied weg, bleiben zwei gleich große Zahlen: ${a + b} − ${a - b} = ${2 * b}, halbiert ${b}. Die größere ist ${b} + ${a - b} = ${a}. Also <b>${a}</b> und <b>${b}</b>. Probe: ${a} + ${b} = ${a + b}, ${a} − ${b} = ${a - b}`, 'Probiere systematisch oder ziehe erst den Unterschied von der Summe ab.'); },
() => { let a, b; do { a = R(2, 9); b = R(2, 9); } while (a === b || a * b / gcd(a, b) > 10 * Math.min(a, b) || a * b / gcd(a, b) === Math.max(a, b));
  const ra = [], s = []; for (let i = 1; i <= 10; i++) ra.push(a * i); for (let i = 1; i <= 10; i++) if (ra.includes(b * i)) s.push(b * i);
  return T(`Welche Zahlen kommen im kleinen Einmaleins (bis · 10) sowohl in der ${a}er-Reihe als auch in der ${b}er-Reihe vor? Gib alle an.`, [{ t: 'set', v: s, ph: 'z. B. 12; 24' }], `${a}er-Reihe: ${ra.join(', ')}<br>${b}er-Reihe: ${Array.from({ length: 10 }, (_, i) => b * (i + 1)).join(', ')}<br>In beiden: <b>${s.join('; ')}</b>`, 'Schreibe beide Reihen auf und kreise gemeinsame Zahlen ein.'); },
() => { const n = R(6, 14), p = R(2, 6), h = R(2, 9), w = 10 * R(1, Math.max(1, Math.floor(n * (p + h) / 20)));
  return T(`Für einen Ausflug fahren ${n} Kinder mit. Jedes Kind zahlt ${p} € Fahrgeld und ${h} € Eintritt. Die Klassenkasse gibt insgesamt ${w} € dazu. Wie viel muss die Klasse noch bezahlen?`, [A.num(n * (p + h) - w, { u: '€' })], `Pro Kind: ${p} € + ${h} € = ${p + h} €. Für ${n} Kinder: ${n} · ${p + h} € = ${n * (p + h)} €. Abzüglich Klassenkasse: ${n * (p + h)} € − ${w} € = <b>${n * (p + h) - w} €</b>`, 'Erst die Kosten für ein Kind, dann für alle, dann den Zuschuss abziehen.'); },
() => { const st = R(1, 9), d = R(2, 9), m = pick([2, 3]); const seq = [st]; for (let i = 0; i < 5; i++) seq.push(i % 2 ? seq[i] * m : seq[i] + d);
  return T(`Setze die Zahlenfolge fort: ${seq.slice(0, 5).join(', ')}, …`, [A.num(seq[5])], `Die Regel wechselt ab: + ${d}, · ${m}, + ${d}, · ${m}, … Nach ${seq[4]} kommt + ${d}: <b>${seq[5]}</b>`, 'Schau dir die Schritte zwischen den Zahlen an. Wechselt die Regel?'); },
] } });

/* ---------- Zahlen bis zur Million ---------- */
const STW = [[1, 'Einer'], [10, 'Zehner'], [100, 'Hunderter'], [1000, 'Tausender'], [10000, 'Zehntausender'], [100000, 'Hunderttausender']];
M.push({ id: 'zahlenraum', grade: G, short: 'Zahlen bis 1 Million', title: 'Zahlen bis zur Million', area: 'Zahl und Operation', ks: 'Zahlvorstellung · Stellenwerte · Zahlenstrahl', needs: [],
sum: `
<h3>Die Stellenwerttafel</h3>
<table class="t sm"><tr><td>HT</td><td>ZT</td><td>T</td><td>H</td><td>Z</td><td>E</td></tr><tr><td>4</td><td>0</td><td>7</td><td>3</td><td>0</td><td>5</td></tr></table>
<p>407 305 = 4 HT + 0 ZT + 7 T + 3 H + 0 Z + 5 E = 400 000 + 7 000 + 300 + 5. Gesprochen: <i>vierhundertsiebentausenddreihundertfünf</i>. 10 Einer sind 1 Zehner, 10 Zehner 1 Hunderter usw. – jede Stelle ist zehnmal so viel wert wie die rechts daneben.</p>
<div class="merk">1 Million = 1 000 000 = 1 000 Tausender. Große Zahlen schreibt man in Dreiergruppen von rechts: 1 000 000.</div>
<h3>Nachbarn</h3>
<p>Vorgänger von 40 000 ist 39 999, Nachfolger 40 001. Die <b>Nachbartausender</b> von 47 320 sind 47 000 und 48 000, die <b>Nachbarhunderter</b> 47 300 und 47 400.</p>
<h3>Vergleichen, ordnen, Zahlenstrahl</h3>
<p>Mehr Stellen → größere Zahl. Gleich viele Stellen → von links Ziffer für Ziffer vergleichen: 48 109 &lt; 48 190. Am Zahlenstrahl liegt die größere Zahl weiter rechts. Erst den Abstand zwischen zwei Strichen bestimmen!</p>
<h3>Gerade, ungerade, teilbar</h3>
<p>Gerade Zahlen enden auf 0, 2, 4, 6, 8. Durch 10 teilbar: Endziffer 0, durch 100: Endziffern 00, durch 5: Endziffer 0 oder 5.</p>
<h3>Andere Zahlsysteme</h3>
<p>Im <b>Zweiersystem</b> (Binärsystem) gibt es nur 0 und 1. Die Stellen sind 1, 2, 4, 8, 16, …: 1011 = 8 + 0 + 2 + 1 = 11. Computer rechnen so.</p>
<div class="fehl"><b>Typische Fehler:</b> Nullen beim Schreiben vergessen (vierzigtausendfünf = 40 005) · „zwischen 20 und 30“ mitgezählte Randzahlen · größte Zahl aus Ziffernkarten mit 0 vorne.</div>`,
gens: {
1: [
() => { const n = R(10000, 999999), [p, nm] = pick(STW.slice(1, String(n).length)), d = Math.floor(n / p) % 10;
  return T(`Welche Ziffer steht in ${N(n)} an der ${nm}stelle?`, [A.num(d)], `Stellenwerttafel von rechts: E, Z, H, T, ZT, HT. An der ${nm}stelle steht <b>${d}</b>.`, 'Zähle von rechts: Einer, Zehner, Hunderter, Tausender, Zehntausender, Hunderttausender.'); },
() => { let n; do n = R(1, 9) * 100000 + R(0, 9) * 10000 * (Math.random() < .7) + R(0, 9) * 1000 + R(0, 9) * 100 * (Math.random() < .6) + R(0, 9) * 10 + R(0, 9); while (n < 100000);
  const parts = STW.slice().reverse().map(([p]) => Math.floor(n / p) % 10 * p).filter(Boolean);
  return T(`Schreibe als Zahl: ${parts.map(v => N(v)).join(' + ')}`, [A.num(n)], `In die Stellenwerttafel eintragen, leere Stellen mit 0 füllen: <b>${N(n)}</b>`, 'Achte auf Stellen, die fehlen – dort steht eine 0.'); },
() => { const n = R(1, 99) * pick([100, 1000]);
  return T(`Wie heißen Vorgänger und Nachfolger von ${N(n)}?`, [A.num(n - 1, { l: 'Vorgänger' }), A.num(n + 1, { l: 'Nachfolger' })], `Vorgänger: ${N(n)} − 1 = <b>${N(n - 1)}</b>. Nachfolger: ${N(n)} + 1 = <b>${N(n + 1)}</b>`, 'Vorgänger ist 1 kleiner, Nachfolger 1 größer.'); },
() => { const p = pick([100, 1000, 10000]), nm = { 100: 'Nachbarhunderter', 1000: 'Nachbartausender', 10000: 'Nachbarzehntausender' }[p]; let n; do n = R(1000, 999999); while (n % p === 0);
  const lo = Math.floor(n / p) * p;
  return T(`Zwischen welchen ${nm}n liegt ${N(n)}?`, [A.num(lo, { l: 'kleinerer' }), A.num(lo + p, { l: 'größerer' })], `${N(lo)} &lt; ${N(n)} &lt; ${N(lo + p)}. Die ${nm} sind <b>${N(lo)}</b> und <b>${N(lo + p)}</b>.`, 'Setze alle Stellen rechts von der Rundungsstelle auf 0, dann 1 dazu.'); },
() => { const a = R(10000, 99999); let b = a; const k = R(0, 3); if (Math.random() < .85) { const p = 10 ** k; b = a + (Math.random() < .5 ? 1 : -1) * p * R(1, 3); }
  const v = a < b ? 0 : a > b ? 1 : 2;
  return T(`Vergleiche: ${N(a)} ▢ ${N(b)}`, A.ch(['&lt;', '&gt;', '='], v), `Von links Ziffer für Ziffer vergleichen: ${N(a)} <b>${['&lt;', '&gt;', '='][v]}</b> ${N(b)}`, 'Vergleiche die Ziffern von links nach rechts, bis sie sich unterscheiden.'); },
() => { const n = R(100, 99999); return T(`Ist ${N(n)} gerade oder ungerade?`, A.ch(['gerade', 'ungerade'], n % 2), `Nur die letzte Ziffer zählt: ${n % 10} ist ${n % 2 ? 'ungerade' : 'gerade'} → <b>${n % 2 ? 'ungerade' : 'gerade'}</b>`, 'Schau nur auf die Einerziffer.'); },
],
2: [
() => { let n; do n = R(1, 9) * 100000 * (Math.random() < .6) + R(0, 99) * 1000 + R(0, 9) * 100 * (Math.random() < .5) + R(0, 99); while (n < 1000);
  return T(`Schreibe als Zahl: <i>${wort(n)}</i>`, [A.num(n)], `${n >= 1000 ? `${w999(Math.floor(n / 1000))}tausend → ${N(Math.floor(n / 1000))} Tausender, ` : ''}${n % 1000 ? `${wort(n % 1000)} → ${n % 1000}` : 'keine Hunderter, Zehner, Einer'}. Zusammen: <b>${N(n)}</b>`, 'Teile das Wort beim „tausend“. Leere Stellen mit 0 füllen.'); },
() => { const st = pick([2, 5, 10, 20, 25, 50, 100, 250, 500]), a = R(1, 40) * st * pick([1, 10]), k = R(2, 7);
  return T(`Auf einem Zahlenstrahl stehen die Striche im Abstand von ${N(st)}. Am Strich A steht ${N(a)}. Welche Zahl gehört zu dem Strich, der ${k} Striche weiter rechts liegt?`, [A.num(a + k * st)], `${N(a)} + ${k} · ${N(st)} = ${N(a)} + ${N(k * st)} = <b>${N(a + k * st)}</b>`, 'Jeder Strich nach rechts ist ' + N(st) + ' mehr.'); },
() => { const d = pick([2, 5, 10, 100]); let n = R(100, 99999); if (Math.random() < .5) n -= n % d;
  const ok = n % d === 0, why = { 2: `Die Endziffer ${n % 10} ist ${n % 2 ? 'ungerade' : 'gerade'}.`, 5: `Die Endziffer ist ${n % 10}.`, 10: `Die Endziffer ist ${n % 10}.`, 100: `Die letzten zwei Ziffern sind ${String(n % 100).padStart(2, '0')}.` }[d];
  return T(`Ist ${N(n)} durch ${d} teilbar?`, A.ch(['ja', 'nein'], ok ? 0 : 1), `${why} Also <b>${ok ? 'ja' : 'nein'}</b>.`, { 2: 'Ist die Endziffer gerade?', 5: 'Endet die Zahl auf 0 oder 5?', 10: 'Endet die Zahl auf 0?', 100: 'Endet die Zahl auf 00?' }[d]); },
() => { const b = R(10000, 98999), xs = shuffle([b, b + R(1, 9) * 100, b + R(1, 9) * 10, b + R(1, 9) * 1000].map((v, i) => v + i)); const mx = Math.max(...xs), mode = Math.random() < .5;
  const tgt = mode ? mx : Math.min(...xs);
  return T(`Welche Zahl ist die ${mode ? 'größte' : 'kleinste'}?`, A.ch(xs.map(v => N(v)), xs.indexOf(tgt)), `Geordnet: ${xs.slice().sort((p, q) => p - q).map(v => N(v)).join(' &lt; ')}. ${mode ? 'Größte' : 'Kleinste'}: <b>${N(tgt)}</b>`, 'Vergleiche von links: Zehntausender, dann Tausender, dann Hunderter …'); },
() => { const p = pick([10, 100, 1000]), nm = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender' }[p], n = R(100, 9999) * p + R(0, p - 1);
  return T(`Wie viele ${nm} hat ${N(n)} insgesamt?`, [A.num(Math.floor(n / p))], `Alles links von der ${nm}stelle zählt mit: ${N(n)} = ${N(Math.floor(n / p))} · ${N(p)} + ${N(n % p)}. Also <b>${N(Math.floor(n / p))}</b> ${nm}.`, 'Streiche die Ziffern rechts von der ' + nm + 'stelle weg.'); },
() => { const n = R(1000, 99999), p = pick([100, 1000]), v = Math.round(n / p) * p, nm = p === 100 ? 'Hunderter' : 'Tausender', d = Math.floor(n / (p / 10)) % 10;
  return T(`Runde ${N(n)} auf ${nm}.`, [A.num(v)], `Die Ziffer rechts neben der ${nm}stelle ist ${d}. ${d >= 5 ? 'Aufrunden' : 'Abrunden'}: <b>${N(v)}</b>`, '0 bis 4 abrunden, 5 bis 9 aufrunden.'); },
],
3: [
() => { const ds = shuffle([0, ...shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4)]);
  const big = +ds.slice().sort((p, q) => q - p).join(''), asc = ds.slice().sort((p, q) => p - q); const s0 = asc.findIndex(x => x > 0), sm = [asc[s0], ...asc.filter((_, i) => i !== s0)], small = +sm.join(''), mode = Math.random() < .5;
  return mode ? T(`Bilde aus den Ziffernkarten ${ds.join(', ')} die größte fünfstellige Zahl. Jede Karte einmal.`, [A.num(big)], `Größte Ziffer nach vorn, dann absteigend: <b>${N(big)}</b>`, 'Die größte Ziffer gehört an die höchste Stelle.')
    : T(`Bilde aus den Ziffernkarten ${ds.join(', ')} die kleinste fünfstellige Zahl. Jede Karte einmal.`, [A.num(small)], `Vorn darf keine 0 stehen, also die kleinste Ziffer außer 0 nach vorn, dann aufsteigend: <b>${N(small)}</b>`, 'Achtung: Eine Zahl darf nicht mit 0 anfangen.'); },
() => { const n = R(5, 31), b = n.toString(2);
  return T(`Im Zweiersystem gibt es nur die Ziffern 0 und 1. Die Stellen haben von rechts die Werte 1, 2, 4, 8, 16. Welche Zahl ist <b>${b}</b>?`, [A.num(n)], `${b.split('').map((c, i) => `${c} · ${2 ** (b.length - 1 - i)}`).join(' + ')} = <b>${n}</b>`, 'Schreibe über jede Ziffer ihren Stellenwert (…, 16, 8, 4, 2, 1) und addiere die Stellen mit einer 1.'); },
() => { const a = R(10, 900) * pick([10, 100]), d = 2 * R(5, 400) * pick([1, 10]), b = a + d;
  return T(`Welche Zahl liegt genau in der Mitte zwischen ${N(a)} und ${N(b)}?`, [A.num(a + d / 2)], `Abstand: ${N(b)} − ${N(a)} = ${N(d)}, die Hälfte ist ${N(d / 2)}. ${N(a)} + ${N(d / 2)} = <b>${N(a + d / 2)}</b>`, 'Bestimme den Abstand der beiden Zahlen und halbiere ihn.'); },
() => { const a = R(10, 500) * pick([1, 10]), b = a + R(5, 60);
  return T(`Wie viele ganze Zahlen liegen zwischen ${N(a)} und ${N(b)}? (${N(a)} und ${N(b)} selbst zählen nicht mit.)`, [A.num(b - a - 1)], `Von ${N(a + 1)} bis ${N(b - 1)}: ${N(b - 1)} − ${N(a + 1)} + 1 = <b>${b - a - 1}</b>. Vorsicht: ${N(b)} − ${N(a)} = ${b - a} wäre eins zu viel.`, 'Probiere es mit kleinen Zahlen: Zwischen 3 und 6 liegen 4 und 5 – das sind 2, nicht 3.'); },
() => { const t = R(1, 4), e = 2 * t, h = R(0, 9 - t), z = R(0, 9), n = t * 1000 + h * 100 + z * 10 + e, ds = [t, h, z, e].reduce((s, x) => s + x, 0);
  return T(`Ich bin eine vierstellige Zahl. Meine Tausenderziffer ist ${t}. Meine Einerziffer ist doppelt so groß wie die Tausenderziffer. Meine Hunderterziffer ist ${h === t ? 'genauso groß wie' : h < t ? 'um ' + (t - h) + ' kleiner als' : 'um ' + (h - t) + ' größer als'} die Tausenderziffer. Meine Quersumme ist ${ds}. Wer bin ich?`, [A.num(n)],
    `Tausender ${t}, Einer 2 · ${t} = ${e}, Hunderter ${h}. Zehner: ${ds} − ${t} − ${h} − ${e} = ${z}. Die Zahl ist <b>${N(n)}</b>.`, 'Trage die Ziffern Schritt für Schritt in eine Stellenwerttafel ein. Die Quersumme verrät die letzte Ziffer.'); },
() => { const p = pick([1000, 10000]), n = R(2, 9) * p * 10 + R(1, 9) * p; const k = pick([10, 100]);
  return T(`Wie oft passt ${N(k)} in ${N(n)}?`, [A.num(n / k)], `${N(n)} : ${N(k)} – ${k === 10 ? 'eine Null' : 'zwei Nullen'} streichen: <b>${N(n / k)}</b>`, 'Teilen durch 10 oder 100 heißt: Nullen am Ende streichen.'); },
] } });

/* ---------- Schriftlich rechnen ---------- */
M.push({ id: 'schriftlich', grade: G, short: 'Schriftlich rechnen', title: 'Schriftliche Rechenverfahren', area: 'Zahl und Operation', ks: 'Schriftliche Addition, Subtraktion, Multiplikation, Division · Überschlag', needs: ['einmaleins', 'zahlenraum'],
sum: `
<h3>Immer zuerst: Überschlag</h3>
<p>Runde die Zahlen und rechne grob im Kopf. So merkst du, ob das Ergebnis passen kann: 389 + 512 ≈ 400 + 500 = 900.</p>
<h3>Schriftlich addieren und subtrahieren</h3>
<div class="merk">Zahlen <b>stellengerecht</b> untereinander schreiben: Einer unter Einer, Zehner unter Zehner. Rechts bei den Einern anfangen. Ist eine Stelle 10 oder mehr, entsteht ein <b>Übertrag</b> für die nächste Stelle.</div>
<p>Subtraktion durch Ergänzen: 7 − 4: „4 plus 3 gleich 7“, schreibe 3. Ist die obere Ziffer zu klein, ergänze bis zur Zahl mit 1 davor (z. B. 13) und schreibe beim nächsten Subtrahenden einen Übertrag 1.</p>
<div class="bsp">&nbsp;&nbsp;5 0 3<br>− 2 7 8<br>&nbsp;&nbsp;<sub>1 1</sub><br>&nbsp;&nbsp;2 2 5</div>
<h3>Schriftlich multiplizieren</h3>
<p>Mit einer einstelligen Zahl: von rechts jede Ziffer malnehmen, Übertrag merken. Mit einer zweistelligen Zahl: erst mit den Zehnern, dann mit den Einern multiplizieren. Die Teilergebnisse stellengerecht (um eine Stelle versetzt) untereinander schreiben und addieren.</p>
<div class="bsp">312 · 23: 312 · 2 = 624 (Zehner, also 6 240) und 312 · 3 = 936 → 6 240 + 936 = 7 176</div>
<h3>Schriftlich dividieren</h3>
<p>Von links Stelle für Stelle: Wie oft passt der Divisor hinein? Malnehmen, abziehen, nächste Ziffer herunterholen. Probe: Ergebnis · Divisor (+ Rest) = Dividend.</p>
<div class="bsp">852 : 4 → 8 : 4 = 2, 5 : 4 = 1 Rest 1, 12 : 4 = 3 → 213. Probe: 213 · 4 = 852 ✓</div>
<div class="fehl"><b>Typische Fehler:</b> Übertrag vergessen · bei der Subtraktion „kleinere von größerer Ziffer“ abziehen (503 − 278 = 375 ist falsch); Teilergebnisse beim Malnehmen nicht versetzt · eine 0 im Ergebnis der Division vergessen (824 : 4 = 206, nicht 26).</div>`,
gens: {
1: [
() => { const a = R(1000, 8999), b = R(100, 9999 - a); return T(`Rechne schriftlich: ${N(a)} + ${N(b)}`, [A.num(a + b)], `Stellengerecht untereinander, von rechts mit Übertrag: <b>${N(a + b)}</b>. Überschlag: ${N(Math.round(a / 1000) * 1000)} + ${N(Math.round(b / 1000) * 1000)} = ${N(Math.round(a / 1000) * 1000 + Math.round(b / 1000) * 1000)}`, 'Einer unter Einer schreiben und rechts beginnen.'); },
() => { const a = R(1000, 9999), b = R(100, a - 100); return T(`Rechne schriftlich: ${N(a)} − ${N(b)}`, [A.num(a - b)], `Stellengerecht, von rechts ergänzen: <b>${N(a - b)}</b>. Probe: ${N(a - b)} + ${N(b)} = ${N(a)}`, 'Ist die obere Ziffer zu klein: bis zur Zahl mit 1 davor ergänzen und den Übertrag beim nächsten Subtrahenden mitschreiben.'); },
() => { const a = R(102, 989), b = R(3, 9); return T(`Rechne schriftlich: ${a} · ${b}`, [A.num(a * b)], `Von rechts: Einer, Zehner, Hunderter jeweils mal ${b}, Überträge addieren: <b>${N(a * b)}</b>`, 'Beginne mit den Einern und merke dir den Übertrag.'); },
() => { const q = R(21, 199), d = R(3, 9); return T(`Rechne schriftlich: ${N(q * d)} : ${d}`, [A.num(q)], `Von links Stelle für Stelle: <b>${q}</b>. Probe: ${q} · ${d} = ${N(q * d)} ✓`, 'Wie oft passt ' + d + ' in die erste Ziffer (oder die ersten zwei)?'); },
() => { const a = R(110, 990), b = R(110, 990), op = pick(['+', '·']), v = op === '+' ? a + b : a * (b % 8 + 2), b2 = op === '+' ? b : b % 8 + 2;
  const opts = shuffle([v, v * 10, Math.round(v / 10), v + (op === '+' ? 100 : 1000) * pick([1, -1])].filter((x, i, s) => x > 0 && s.indexOf(x) === i));
  return T(`Welches Ergebnis kann für ${a} ${op} ${b2} stimmen? Mache einen Überschlag.`, A.ch(opts.map(x => N(x)), opts.indexOf(v)), `Überschlag: ${Math.round(a / 100) * 100} ${op} ${op === '+' ? Math.round(b / 100) * 100 : b2} = ${N(op === '+' ? Math.round(a / 100) * 100 + Math.round(b / 100) * 100 : Math.round(a / 100) * 100 * b2)}. Genau: <b>${N(v)}</b>`, 'Runde auf Hunderter und rechne im Kopf.'); },
],
2: [
() => { const a = R(1000, 30000), b = R(1000, 30000), c = R(100, 9999); return T(`Rechne schriftlich: ${N(a)} + ${N(b)} + ${N(c)}`, [A.num(a + b + c)], `Alle drei Zahlen stellengerecht untereinander. Der Übertrag kann jetzt auch 2 sein. Ergebnis: <b>${N(a + b + c)}</b>`, 'Bei drei Zahlen kann der Übertrag größer als 1 werden.'); },
() => { const a = R(20000, 99999), b = R(1000, Math.floor(a / 3)), c = R(1000, Math.floor(a / 3)); return T(`Rechne schriftlich: ${N(a)} − ${N(b)} − ${N(c)}`, [A.num(a - b - c)], `Entweder nacheinander abziehen (${N(a)} − ${N(b)} = ${N(a - b)}, dann − ${N(c)}) oder beide Subtrahenden zuerst addieren: ${N(b)} + ${N(c)} = ${N(b + c)}. Ergebnis: <b>${N(a - b - c)}</b>`, 'Tipp: Erst die beiden Subtrahenden addieren, dann einmal abziehen.'); },
() => { const a = R(102, 2999), b = R(12, 98), t = Math.floor(b / 10), o = b % 10;
  return T(`Rechne schriftlich: ${N(a)} · ${b}`, [A.num(a * b)], `${N(a)} · ${t} = ${N(a * t)} (Zehner, also ${N(a * t * 10)})<br>${N(a)} · ${o} = ${N(a * o)}<br>Summe: <b>${N(a * b)}</b>`, 'Erst mit den Zehnern, dann mit den Einern – Teilergebnisse versetzt untereinander.'); },
() => { const d = R(3, 9), q = R(105, 999), r = R(0, d - 1), n = q * d + r;
  return T(`Rechne schriftlich: ${N(n)} : ${d}. Gib Ergebnis und Rest an (Rest 0, wenn es aufgeht).`, [A.num(q, { l: 'Ergebnis' }), A.num(r, { l: 'Rest' })], `Stelle für Stelle: ${N(n)} : ${d} = <b>${q}</b> Rest <b>${r}</b>. Probe: ${q} · ${d} + ${r} = ${N(n)}`, 'Wenn der Divisor nicht in eine Stelle passt, schreibe eine 0 ins Ergebnis.'); },
() => { const d = pick([20, 30, 40, 50, 60, 80]), q = R(12, 240);
  return T(`Rechne: ${N(q * d)} : ${d}`, [A.num(q)], `Durch ${d} teilen heißt: durch 10 und durch ${d / 10} teilen. ${N(q * d)} : 10 = ${N(q * d / 10)}, ${N(q * d / 10)} : ${d / 10} = <b>${q}</b>`, 'Teile erst durch 10, dann durch ' + d / 10 + '.'); },
() => { let a, b, w; do { a = R(301, 999); b = R(102, a - 50); w = +String(a).split('').map((c, i) => Math.abs(+c - +String(b).padStart(3, '0')[i])).join(''); } while (w === a - b);
  return T(`Tim rechnet schriftlich ${a} − ${b} und erhält ${w}. Stimmt das?`, A.ch(['ja', 'nein'], 1), `Nein. Tim hat an jeder Stelle die kleinere von der größeren Ziffer abgezogen. Richtig: ${a} − ${b} = <b>${a - b}</b>. Probe: ${a - b} + ${b} = ${a}`, 'Mach die Probe: Ergebnis + Subtrahend muss den Minuenden ergeben.'); },
],
3: [
() => { const b = R(12, 38), h = R(2, 9), pb = R(8, 19), ph = R(1, 4), z = Math.ceil((b * pb + h * ph + 1) / 50) * 50 + pick([0, 50, 100]);
  return T(`Die Schulbibliothek kauft ${b} Bücher zu je ${pb} € und ${h} Spiele zu je ${ph} €. Sie bezahlt mit ${z} €. Wie viel Geld bekommt sie zurück?`, [A.num(z - b * pb - h * ph, { u: '€' })], `Bücher: ${b} · ${pb} € = ${b * pb} €. Spiele: ${h} · ${ph} € = ${h * ph} €. Zusammen ${b * pb + h * ph} €. Rückgeld: ${z} € − ${b * pb + h * ph} € = <b>${z - b * pb - h * ph} €</b>`, 'Erst alle Kosten ausrechnen, dann vom bezahlten Geld abziehen.'); },
() => { const s = pick([28, 32, 45, 48, 50, 54]), n = R(3, 12) * s + R(1, s - 1);
  return T(`${n} Kinder fahren ins Schullandheim. In einen Bus passen ${s} Kinder. Wie viele Busse braucht man mindestens?`, [A.num(Math.ceil(n / s))], `${n} : ${s} = ${Math.floor(n / s)} Rest ${n % s}. Die ${n % s} übrigen Kinder brauchen auch einen Bus: <b>${Math.ceil(n / s)}</b> Busse.`, 'Rechne mit Rest. Was passiert mit dem Rest?'); },
() => { const a = R(112, 989), b = R(12, 49), w = a * Math.floor(b / 10) + a * (b % 10);
  return T(`Lisa rechnet ${a} · ${b}. Sie schreibt ${a} · ${Math.floor(b / 10)} = ${N(a * Math.floor(b / 10))} und ${a} · ${b % 10} = ${N(a * (b % 10))} <b>bündig</b> untereinander und erhält ${N(w)}. Was ist das richtige Ergebnis?`, [A.num(a * b)], `Das erste Teilergebnis gehört zu den Zehnern und muss eine Stelle nach links versetzt stehen: ${N(a * Math.floor(b / 10) * 10)} + ${N(a * (b % 10))} = <b>${N(a * b)}</b>. Überschlag: ${Math.round(a / 100) * 100} · ${Math.round(b / 10) * 10} = ${N(Math.round(a / 100) * 100 * Math.round(b / 10) * 10)}`, 'Überschlage: Kann ' + N(w) + ' für ' + a + ' · ' + b + ' stimmen?'); },
() => { const d = R(3, 9), q = R(101, 999), n = q * d, k = Math.random() < .5;
  return k ? T(`Ergänze: ▢ · ${d} = ${N(n)}`, [A.num(q)], `Umkehraufgabe: ${N(n)} : ${d} = <b>${q}</b>`, 'Die Umkehraufgabe der Multiplikation ist die Division.')
    : T(`Ergänze: ▢ : ${d} = ${q}`, [A.num(n)], `Umkehraufgabe: ${q} · ${d} = <b>${N(n)}</b>`, 'Die Umkehraufgabe der Division ist die Multiplikation.'); },
() => { const ds = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4); let best = 0, bs = '';
  const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
  for (const [p, q, r, s] of perms(ds)) { const v = (10 * p + q) * (10 * r + s); if (v > best) { best = v; bs = `${p}${q} · ${r}${s}`; } }
  return T(`Setze die Ziffern ${ds.join(', ')} so in ▢▢ · ▢▢ ein, dass das Produkt möglichst groß wird. Wie groß ist es?`, [A.num(best)], `Die beiden größten Ziffern kommen an die Zehnerstellen. Probieren zeigt: <b>${bs} = ${N(best)}</b>`, 'Die großen Ziffern gehören nach vorn. Probiere die zwei Möglichkeiten für die Einer aus.'); },
() => { const a = R(1200, 9800), b = R(200, 999), c = a - b;
  return T(`Ergänze: ${N(a)} − ▢ = ${N(c)}`, [A.num(b)], `Gesucht ist der Unterschied: ${N(a)} − ${N(c)} = <b>${b}</b>. Probe: ${N(a)} − ${b} = ${N(c)}`, 'Was fehlt von ' + N(c) + ' bis ' + N(a) + '?'); },
] } });

/* ---------- Größen im Alltag ---------- */
const UMR = [['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['m', 'dm', 10], ['kg', 'g', 1000], ['t', 'kg', 1000], ['l', 'ml', 1000], ['h', 'min', 60], ['min', 's', 60]];
const BRG = [['¼ l', 'ml', 250], ['½ l', 'ml', 500], ['¾ l', 'ml', 750], ['¼ h', 'min', 15], ['½ h', 'min', 30], ['¾ h', 'min', 45], ['½ kg', 'g', 500], ['¼ kg', 'g', 250], ['¼ km', 'm', 250], ['¾ km', 'm', 750], ['½ m', 'cm', 50], ['½ t', 'kg', 500]];
M.push({ id: 'groessen-gs', grade: G, short: 'Größen Alltag', title: 'Größen im Alltag: Geld, Zeit, Längen, Gewichte', area: 'Größen und Messen', ks: 'Geld · Zeit · Längen · Massen · Hohlmaße · Sachrechnen', needs: ['einmaleins'],
sum: `
<h3>Die wichtigsten Einheiten</h3>
<table class="t">
<tr><td>Geld</td><td>1 € = 100 ct</td></tr>
<tr><td>Länge</td><td>1 km = 1 000 m<br>1 m = 10 dm = 100 cm<br>1 cm = 10 mm</td></tr>
<tr><td>Masse (Gewicht)</td><td>1 t = 1 000 kg<br>1 kg = 1 000 g</td></tr>
<tr><td>Hohlmaß</td><td>1 l = 1 000 ml</td></tr>
<tr><td>Zeit</td><td>1 Tag = 24 h<br>1 h = 60 min<br>1 min = 60 s<br>1 Woche = 7 Tage<br>1 Jahr = 12 Monate = 365 Tage (Monat ≈ 30 Tage)</td></tr>
</table>
<h3>Halbe, Viertel, Dreiviertel</h3>
<p>¼ l = 250 ml; ½ l = 500 ml; ¾ l = 750 ml<br>¼ h = 15 min; ½ h = 30 min; ¾ h = 45 min<br>½ kg = 500 g; ¼ km = 250 m</p>
<h3>Drei Schreibweisen</h3>
<div class="merk">2 km 500 m = 2 500 m = 2,5 km<br>3 € 5 ct = 305 ct = 3,05 €<br>1 m 5 cm = 105 cm = 1,05 m<br>Das Komma trennt die ganze Einheit vom Rest.</div>
<h3>Zeitpunkt und Zeitspanne</h3>
<p>Ein <b>Zeitpunkt</b> ist eine Uhrzeit (8:45 Uhr). Eine <b>Zeitspanne</b> ist eine Dauer (35 min). Zeitspannen bestimmt man in Schritten bis zur vollen Stunde: 8:45 → 9:00 sind 15 min, 9:00 → 9:20 sind 20 min, zusammen 35 min.</p>
<h3>Rückgeld</h3>
<p>Rückgeld durch Ergänzen bestimmen, wie an der Kasse: 3,45 € bis 3,50 € sind 5 ct, bis 4 € 50 ct, bis 5 € 1 € → 1,55 €.</p>
<div class="fehl"><b>Typische Fehler:</b> 1 h = 100 min rechnen; 1 m 5 cm = 15 cm rechnen; 3,5 € als 3 € 5 ct lesen; beim Umrechnen die falsche Richtung (große Einheit → kleine Einheit: die Zahl wird größer).</div>`,
gens: {
1: [
() => { const p = R(51, 995) / 100, z = [5, 10, 20, 50].find(x => x > p + .2), rg = Math.round((z - p) * 100) / 100;
  return T(`Du kaufst etwas für ${E(p)} und bezahlst mit einem ${z}-€-Schein. Wie viel Rückgeld bekommst du?`, [A.num(rg, { u: '€', tol: .001 })], `Ergänzen von ${E(p)} bis ${z} €: ${z} € − ${E(p)} = <b>${E(rg)}</b>`, 'Ergänze erst bis zum vollen Euro, dann bis zum Schein.'); },
() => { const [g, k, f] = pick(UMR), n = R(2, 9); return T(`Wie viel ${k} sind ${n} ${g}?`, [A.num(n * f, { u: k })], `1 ${g} = ${N(f)} ${k}, also ${n} ${g} = ${n} · ${N(f)} ${k} = <b>${N(n * f)} ${k}</b>`, 'Von der großen zur kleinen Einheit wird die Zahl größer.'); },
() => { const [g, k, v] = pick(BRG); return T(`Wie viel ${k} sind ${g}?`, [A.num(v, { u: k })], `${g} = <b>${v} ${k}</b>`, 'Ein Viertel ist die Hälfte von der Hälfte.'); },
() => { const s = R(7, 17) * 60 + R(0, 11) * 5, d = R(2, 11) * 5, e = s + d;
  return T(`Es ist ${clock(s)} Uhr. Wie spät ist es in ${d} Minuten?`, [A.num(Math.floor(e / 60), { l: 'Stunde' }), A.num(e % 60, { l: 'Minuten' })], `${clock(s)} Uhr + ${d} min = <b>${clock(e)} Uhr</b>${Math.floor(e / 60) !== Math.floor(s / 60) ? ` (über die volle Stunde ${Math.floor(e / 60)}:00)` : ''}`, 'Rechne erst bis zur vollen Stunde.'); },
() => { const w = R(1, 6), t = R(1, 6); return T(`Wie viele Tage sind ${w} ${w === 1 ? 'Woche' : 'Wochen'} und ${t} ${t === 1 ? 'Tag' : 'Tage'}?`, [A.num(7 * w + t, { u: 'Tage' })], `${w} · 7 = ${7 * w} Tage, dazu ${t}: <b>${7 * w + t} Tage</b>`, 'Eine Woche hat 7 Tage.'); },
],
2: [
() => { const t = pick(['km', 'kg', 'm', '€']);
  if (t === 'km') { const a = R(1, 9), b = R(1, 99) * 10; return T(`Schreibe ${a} km ${b} m in Metern.`, [A.num(a * 1000 + b, { u: 'm' })], `${a} km = ${N(a * 1000)} m, dazu ${b} m: <b>${N(a * 1000 + b)} m</b>`, '1 km = 1 000 m. Achte auf die Nullen.'); }
  if (t === 'kg') { const a = R(1, 9), b = R(1, 99) * 10; return T(`Wie viel Gramm sind ${N(a + b / 1000, 3)} kg?`, [A.num(a * 1000 + b, { u: 'g' })], `${N(a + b / 1000, 3)} kg = ${a} kg ${b} g = <b>${N(a * 1000 + b)} g</b>`, 'Nach dem Komma stehen bei kg die Gramm in drei Stellen.'); }
  if (t === 'm') { const a = R(1, 4), b = R(1, 9); return T(`Wie viel Zentimeter sind ${a} m ${b} cm?`, [A.num(a * 100 + b, { u: 'cm' })], `${a} m = ${a * 100} cm, dazu ${b} cm: <b>${a * 100 + b} cm</b> (also ${N(a + b / 100, 2)} m)`, '1 m = 100 cm. Bei einstelligen Zentimetern steht eine 0 dazwischen.'); }
  const a = R(1, 19), b = R(1, 9) * pick([1, 10]); return T(`Wie viel Cent sind ${E(a + b / 100)}?`, [A.num(a * 100 + b, { u: 'ct' })], `${a} € = ${a * 100} ct, dazu ${b} ct: <b>${a * 100 + b} ct</b>`, '1 € = 100 ct. Die zwei Ziffern nach dem Komma sind die Cent.'); },
() => { const s = R(7, 15) * 60 + R(0, 11) * 5, d = R(25, 170), e = s + d;
  return T(`Die Wanderung beginnt um ${clock(s)} Uhr und endet um ${clock(e)} Uhr. Wie lange dauert sie?`, [A.num(Math.floor(d / 60), { l: 'Stunden', u: 'h' }), A.num(d % 60, { l: 'Minuten', u: 'min' })], `Bis zur vollen Stunde, dann weiter in Stunden und Minuten: zusammen ${d} min = <b>${Math.floor(d / 60)} h ${d % 60} min</b>`, 'Springe erst bis zur vollen Stunde, dann zu der Endzeit.'); },
() => { const its = shuffle([['Brot', R(19, 39) / 10], ['Milch', R(9, 15) / 10], ['Käse', R(19, 35) / 10], ['Äpfel', R(15, 29) / 10], ['Butter', R(15, 25) / 10]]).slice(0, 3), s = Math.round(its.reduce((x, y) => x + y[1], 0) * 100) / 100, z = s < 10 ? 10 : 20, rg = Math.round((z - s) * 100) / 100;
  return T(`Einkauf: ${its.map(([n, p]) => `${n} ${E(p)}`).join(', ')}. Du bezahlst mit ${z} €. Wie viel Rückgeld bekommst du?`, [A.num(rg, { u: '€', tol: .001 })], `Summe: ${its.map(x => E(x[1])).join(' + ')} = ${E(s)}. Rückgeld: ${z} € − ${E(s)} = <b>${E(rg)}</b>`, 'Erst alles zusammenrechnen, dann bis zum Schein ergänzen.'); },
() => { const [g, k, v] = pick(BRG), d = pick([-1, 0, 1]) * pick([50, 100, 5, 10]), o0 = v + (k === 'min' ? Math.sign(d) * 5 : d), o = o0 > 0 ? o0 : 2 * v, w = o > v ? 1 : o < v ? 0 : 2;
  return T(`Was ist mehr: ${g} oder ${N(o)} ${k}?`, A.ch([g, `${N(o)} ${k}`, 'beides gleich viel'], w), `${g} = ${v} ${k}. ${w === 2 ? 'Beides ist <b>gleich viel</b>.' : `Also ist <b>${w ? N(o) + ' ' + k : g}</b> mehr.`}`, 'Rechne beides in dieselbe Einheit um.'); },
() => { const t = R(2, 9), k = R(1, 9) * 100; return T(`Ein Lastwagen hat ${N(t + k / 1000, 1)} t geladen. Wie viel Kilogramm sind das?`, [A.num(t * 1000 + k, { u: 'kg' })], `1 t = 1 000 kg. ${N(t + k / 1000, 1)} t = ${t} t ${k} kg = <b>${N(t * 1000 + k)} kg</b>`, '1 t = 1 000 kg.'); },
() => { const g = pick([100, 200, 250]), l = pick([1, 2, 3]), n = l * 1000 / g, k = Math.random() < .5;
  return k ? T(`Wie viele Gläser mit je ${g} ml kann man aus ${l} l Saft füllen?`, [A.num(n)], `${l} l = ${N(l * 1000)} ml. ${N(l * 1000)} : ${g} = <b>${n}</b> Gläser`, 'Rechne die Liter erst in Milliliter um.')
    : T(`Aus einer Flasche werden ${n} Gläser mit je ${g} ml gefüllt. Wie viel Liter waren in der Flasche?`, [A.num(l, { u: 'l' })], `${n} · ${g} ml = ${N(n * g)} ml = <b>${l} l</b>`, '1 000 ml = 1 l.'); },
],
3: [
() => { const s = R(6, 18) * 60 + R(0, 59), d = R(35, 190), e = s + d;
  return T(`Ein Zug fährt um ${clock(s)} Uhr ab und kommt um ${clock(e)} Uhr an. Wie viele Minuten dauert die Fahrt?`, [A.num(d, { u: 'min' })], `${clock(s)} → ${clock(Math.ceil(s / 60) * 60)}: ${Math.ceil(s / 60) * 60 - s} min. ${clock(Math.ceil(s / 60) * 60)} → ${clock(e)}: ${e - Math.ceil(s / 60) * 60} min. Zusammen <b>${d} min</b> ${d >= 60 ? '(' + Math.floor(d / 60) + ' h ' + d % 60 + ' min)' : ''}`, 'Erst bis zur vollen Stunde, dann volle Stunden, dann der Rest.'); },
() => { const s = R(16, 19) * 60 + R(0, 11) * 5, h = R(1, 3), m = R(1, 11) * 5, e = s + h * 60 + m;
  return T(`Eine Kerze brennt ${h} h ${m} min. Sie wird um ${clock(s)} Uhr angezündet. Wann ist sie heruntergebrannt?`, [A.num(Math.floor(e / 60) % 24, { l: 'Stunde' }), A.num(e % 60, { l: 'Minuten' })], `${clock(s)} + ${h} h = ${clock(s + h * 60)}, dann + ${m} min = <b>${clock(e % 1440)} Uhr</b>`, 'Addiere erst die Stunden, dann die Minuten.'); },
() => { const a = R(1, 3) + R(1, 9) / 10, b = R(1, 9) * 50, c = R(1, 3), d = R(1, 9) * 10, sum = Math.round(a * 1000) + b + c * 1000 + d;
  return T(`Lea läuft ${N(a, 1)} km, dann ${b} m und zum Schluss ${c} km ${d} m. Wie viele Meter sind das zusammen?`, [A.num(sum, { u: 'm' })], `Alles in Metern: ${N(Math.round(a * 1000))} m + ${b} m + ${N(c * 1000 + d)} m = <b>${N(sum)} m</b> (${N(sum / 1000, 3)} km)`, 'Rechne alles in dieselbe Einheit um, am besten in Meter.'); },
() => { const r = R(3, 15), k1 = R(2, 9), k2 = R(10, 49) / 10, start = Math.round((r + k1 + k2) * 100) / 100;
  return T(`Paul kauft ein Heft für ${E(k2)} und ein Buch für ${k1} €. Danach hat er noch ${r} €. Wie viel Geld hatte er vorher?`, [A.num(start, { u: '€', tol: .001 })], `Rückwärts: ${r} € + ${k1} € + ${E(k2)} = <b>${E(start)}</b>`, 'Rechne rückwärts: Was er ausgegeben hat, kommt wieder dazu.'); },
() => { const n = pick([2, 3, 4, 5]), c = R(25, 60), m = pick([6, 7, 8, 9, 10, 12]);
  return T(`${n} Brötchen kosten ${E(n * c / 100)}. Wie viel kosten ${m} Brötchen?`, [A.num(m * c / 100, { u: '€', tol: .001 })], `1 Brötchen: ${E(n * c / 100)} : ${n} = ${c} ct. ${m} Brötchen: ${m} · ${c} ct = ${m * c} ct = <b>${E(m * c / 100)}</b>`, 'Rechne erst aus, was ein Brötchen kostet.'); },
() => { const y = R(1, 3), mo = R(1, 11), k = Math.random() < .5;
  return k ? T(`Ein Baby ist ${y} ${y === 1 ? 'Jahr' : 'Jahre'} und ${mo} ${mo === 1 ? 'Monat' : 'Monate'} alt. Wie viele Monate sind das?`, [A.num(12 * y + mo, { u: 'Monate' })], `${y} · 12 = ${12 * y} Monate, dazu ${mo}: <b>${12 * y + mo} Monate</b>`, '1 Jahr = 12 Monate.')
    : T(`Wie viele Sekunden sind ${y + 1} min ${mo * 5} s?`, [A.num(60 * (y + 1) + mo * 5, { u: 's' })], `${y + 1} · 60 s = ${60 * (y + 1)} s, dazu ${mo * 5} s: <b>${60 * (y + 1) + mo * 5} s</b>`, '1 min = 60 s.'); },
] } });

/* ---------- Formen, Körper und Symmetrie ---------- */
const KOERPER = [['Würfel', 8, 12, 6], ['Quader', 8, 12, 6], ['quadratische Pyramide', 5, 8, 5], ['Dreiecksprisma', 6, 9, 5], ['dreiseitige Pyramide', 4, 6, 4]];
const ACHSEN = [['Quadrat', 4], ['Rechteck (kein Quadrat)', 2], ['gleichseitiges Dreieck', 3], ['gleichschenkliges Dreieck (nicht gleichseitig)', 1], ['Raute (kein Quadrat)', 2], ['Parallelogramm (kein Rechteck, keine Raute)', 0], ['regelmäßiges Sechseck', 6]].map(([n, k]) => [(/^(Raute)/.test(n) ? 'eine ' : 'ein ') + n, k]);
const lform = () => { const a = R(5, 10), b = R(4, 7), c = R(1, a - 2), d = R(1, b - 2), cells = []; for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) if (!(x >= a - c && y < d)) cells.push([x, y]); return { a, b, c, d, cells }; };
M.push({ id: 'formen', grade: G, short: 'Formen & Körper', title: 'Formen, Körper und Symmetrie', area: 'Raum und Form', ks: 'Ebene Figuren · Körper · Symmetrie · Umfang und Fläche', needs: ['einmaleins'],
sum: `
<h3>Ebene Figuren</h3>
<table class="t">
<tr><td>Quadrat</td><td>4 gleich lange Seiten, 4 rechte Winkel</td></tr>
<tr><td>Rechteck</td><td>gegenüberliegende Seiten gleich lang, 4 rechte Winkel</td></tr>
<tr><td>Dreieck</td><td>3 Ecken, 3 Seiten</td></tr>
<tr><td>Parallelogramm, Trapez</td><td>Viereck mit zwei Paaren bzw. einem Paar paralleler Seiten</td></tr>
<tr><td>Kreis</td><td>Mittelpunkt M, Radius r, Durchmesser d = 2 · r</td></tr></table>
<h3>Körper</h3>
<table class="t sm"><tr><td></td><td>Ecken</td><td>Kanten</td><td>Flächen</td></tr><tr><td>Würfel, Quader</td><td>8</td><td>12</td><td>6</td></tr><tr><td>Pyramide (quadratisch)</td><td>5</td><td>8</td><td>5</td></tr><tr><td>Dreiecksprisma</td><td>6</td><td>9</td><td>5</td></tr></table>
<p>Kugel, Zylinder und Kegel haben gekrümmte Flächen. Ein <b>Körpernetz</b> ist die aufgeklappte Oberfläche. Beim Spielwürfel ergeben gegenüberliegende Seiten immer 7.</p>
<h3>Umfang und Flächeninhalt</h3>
<div class="merk"><b>Umfang</b> = einmal ganz außen herum: Rechteck U = a + b + a + b. <b>Flächeninhalt</b> = wie viele Einheitsquadrate (Kästchen) hineinpassen: Rechteck a · b Kästchen.</div>
<p>Rauminhalt: Wie viele Einheitswürfel passen hinein? Quader mit 4 · 3 · 2 Würfeln = 24 Würfel. Ein <b>Bauplan</b> zeigt das Würfelgebäude von oben, die Zahl sagt, wie viele Würfel übereinander stehen.</p>
<h3>Symmetrie</h3>
<p>Eine Figur ist <b>achsensymmetrisch</b>, wenn man sie so falten kann, dass beide Hälften genau aufeinanderliegen. Die Faltlinie heißt Symmetrieachse. Beim Spiegeln hat jeder Punkt und sein Spiegelpunkt denselben Abstand zur Achse.</p>
<div class="fehl"><b>Typische Fehler:</b> Umfang und Fläche verwechseln · beim Rechteck nur zwei Seiten addieren · Diagonale beim Rechteck für eine Symmetrieachse halten · versteckte Würfel im Gebäude nicht mitzählen.</div>`,
gens: {
1: [
() => { const [n, e, k, f] = pick(KOERPER), w = pick([['Ecken', e], ['Kanten', k], ['Flächen', f]]);
  return T(`Wie viele ${w[0]} hat ein${/Pyramide/.test(n) ? 'e' : ''} ${n}?`, [A.num(w[1])], `${n}: ${e} Ecken, ${k} Kanten, ${f} Flächen → <b>${w[1]}</b>`, 'Nimm einen echten Gegenstand (Würfel, Schachtel) in die Hand und zähle mit dem Finger.'); },
() => { const a = R(2, 15), b = R(2, 15); return T(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Wie groß ist sein Umfang?`, [A.num(2 * (a + b), { u: 'cm' })], `U = ${a} + ${b} + ${a} + ${b} = <b>${2 * (a + b)} cm</b>`, 'Einmal ganz herum: alle vier Seiten addieren.'); },
() => { const a = R(3, 10), b = R(2, 6), cells = []; for (let x = 0; x < a; x++) for (let y = 0; y < b; y++) cells.push([x, y]);
  return T('Wie viele Kästchen ist die gefärbte Fläche groß?', [A.num(a * b, { u: 'Kästchen' })], `${b} Reihen mit je ${a} Kästchen: ${b} · ${a} = <b>${a * b}</b> Kästchen`, 'Zähle die Kästchen einer Reihe und wie viele Reihen es gibt.', gitter(a + 1, b + 1, cells)); },
() => { const [n, k] = pick(ACHSEN); return T(`Wie viele Symmetrieachsen hat ${n}?`, [A.num(k)], `${n[0].toUpperCase() + n.slice(1)} hat <b>${k}</b> Symmetrieachse${k === 1 ? '' : 'n'}.${/Rechteck \(/.test(n) ? ' Die Diagonalen sind keine Symmetrieachsen!' : ''}`, 'Zeichne die Figur, schneide sie aus und probiere zu falten.'); },
() => { const r = R(2, 20), k = Math.random() < .5;
  return k ? T(`Ein Kreis hat den Radius r = ${r} cm. Wie groß ist sein Durchmesser?`, [A.num(2 * r, { u: 'cm' })], `d = 2 · r = 2 · ${r} cm = <b>${2 * r} cm</b>`, 'Der Durchmesser geht einmal ganz durch den Mittelpunkt.')
    : T(`Ein Kreis hat den Durchmesser d = ${2 * r} cm. Wie groß ist sein Radius?`, [A.num(r, { u: 'cm' })], `r = d : 2 = ${2 * r} cm : 2 = <b>${r} cm</b>`, 'Der Radius geht vom Mittelpunkt bis zum Rand.'); },
() => { const o = R(1, 6); return T(`Ein Spielwürfel liegt auf dem Tisch. Oben siehst du ${o} Augen. Wie viele Augen liegen unten?`, [A.num(7 - o)], `Gegenüberliegende Seiten ergeben zusammen 7: 7 − ${o} = <b>${7 - o}</b>`, 'Nimm einen Würfel in die Hand. Was ergeben oben und unten zusammen?'); },
],
2: [
() => { const r = R(2, 3), c = R(2, 3), g = Array.from({ length: r }, () => Array.from({ length: c }, () => R(0, 4))); if (g.flat().every(v => !v)) g[0][0] = 2; const s = g.flat().reduce((x, y) => x + y, 0);
  return T('Der Bauplan zeigt ein Würfelgebäude von oben. Jede Zahl sagt, wie viele Würfel dort übereinander stehen. Wie viele Würfel hat das Gebäude?', [A.num(s)], `Alle Zahlen addieren: ${g.flat().filter(Boolean).join(' + ')} = <b>${s}</b>`, 'Baue das Gebäude mit Würfeln oder Legosteinen nach.', bauplan(g)); },
() => { const a = R(3, 20), b = R(2, 15); return T(`Ein Rechteck hat den Umfang ${2 * (a + b)} cm. Eine Seite ist ${a} cm lang. Wie lang ist die andere Seite?`, [A.num(b, { u: 'cm' })], `Halber Umfang: ${2 * (a + b)} : 2 = ${a + b} cm = a + b. Also b = ${a + b} − ${a} = <b>${b} cm</b>`, 'Der halbe Umfang ist eine lange plus eine kurze Seite.'); },
() => { const s = R(2, 12); return T(`Ein Quadrat hat den Umfang ${4 * s} cm. Wie viele Quadratzentimeter (1-cm-Kästchen) ist es groß?`, [A.num(s * s, { u: 'cm²' })], `Seite: ${4 * s} : 4 = ${s} cm. Fläche: ${s} · ${s} = <b>${s * s} cm²</b>`, 'Bestimme erst die Seitenlänge.'); },
() => { const a = R(2, 6), b = R(2, 5), c = R(2, 4); return T(`Ein Quader wird aus Einheitswürfeln gebaut: ${a} Würfel lang, ${b} Würfel breit und ${c} Würfel hoch. Wie viele Würfel braucht man?`, [A.num(a * b * c)], `Eine Schicht: ${a} · ${b} = ${a * b} Würfel. ${c} Schichten: ${a * b} · ${c} = <b>${a * b * c}</b>`, 'Zähle erst die Würfel einer Schicht, dann die Schichten.'); },
() => { const { a, b, c, d, cells } = lform();
  return T('Die gefärbte Figur besteht aus Kästchen. Bestimme den Flächeninhalt (in Kästchen) und den Umfang (in Kästchenlängen).', [A.num(cells.length, { l: 'Fläche', u: 'Kästchen' }), A.num(2 * (a + b), { l: 'Umfang', u: 'Längen' })], `Fläche: großes Rechteck ${a} · ${b} = ${a * b}, ausgeschnittene Ecke ${c} · ${d} = ${c * d}, also <b>${cells.length}</b> Kästchen.<br>Umfang: Die eingeschnittenen Kanten sind zusammen genauso lang wie die fehlende Ecke, daher wie beim Rechteck: 2 · (${a} + ${b}) = <b>${2 * (a + b)}</b>`, 'Fahre den Rand mit dem Finger nach und zähle die Kästchenkanten.', gitter(a + 1, b + 1, cells)); },
() => { const a = R(2, 9), b = R(2, 9), k = pick([2, 3]); return T(`Ein Rechteck mit den Seiten ${a} cm und ${b} cm wird ${k === 2 ? 'doppelt' : 'dreimal'} so groß gezeichnet (alle Seiten ${k}-mal so lang). Wie groß ist der neue Umfang?`, [A.num(2 * k * (a + b), { u: 'cm' })], `Neue Seiten: ${k * a} cm und ${k * b} cm. U = 2 · (${k * a} + ${k * b}) = <b>${2 * k * (a + b)} cm</b> – ${k}-mal so groß wie vorher.`, 'Rechne erst die neuen Seitenlängen aus.'); },
],
3: [
() => { const n = R(3, 5), w = pick([[3, 8, 'genau 3 rote Flächen'], [2, 12 * (n - 2), 'genau 2 rote Flächen'], [1, 6 * (n - 2) ** 2, 'genau 1 rote Fläche'], [0, (n - 2) ** 3, 'gar keine rote Fläche']]);
  return T(`Ein großer Würfel ist aus ${n} · ${n} · ${n} = ${n ** 3} kleinen Würfeln gebaut und wird außen rot angemalt. Wie viele kleine Würfel haben ${w[2]}?`, [A.num(w[1])],
    ({ 3: 'Nur die 8 Eckwürfel haben drei rote Flächen: <b>8</b>.', 2: `Auf jeder der 12 Kanten liegen zwischen den Ecken ${n - 2} Würfel: 12 · ${n - 2} = <b>${12 * (n - 2)}</b>.`, 1: `Auf jeder der 6 Seitenflächen liegen innen ${n - 2} · ${n - 2} = ${(n - 2) ** 2} Würfel: 6 · ${(n - 2) ** 2} = <b>${6 * (n - 2) ** 2}</b>.`, 0: `Innen versteckt liegt ein Würfel aus ${n - 2} · ${n - 2} · ${n - 2} = <b>${(n - 2) ** 3}</b> Würfeln.` })[w[0]], 'Unterscheide Ecken, Kanten, Seitenflächen und das Innere. Baue es mit kleinen Würfeln nach.'); },
() => { const r = 2, c = R(2, 3); let g; do g = Array.from({ length: r }, () => Array.from({ length: c }, () => R(1, 4))); while (new Set(g.flat()).size < 2); const mx = Math.max(...g.flat()), s = g.flat().reduce((x, y) => x + y, 0);
  return T(`Der Bauplan zeigt ein Würfelgebäude von oben. Wie viele Würfel fehlen noch, damit ein Quader mit der Höhe ${mx} entsteht?`, [A.num(r * c * mx - s)], `Voller Quader: ${r} · ${c} · ${mx} = ${r * c * mx} Würfel. Vorhanden: ${s}. Es fehlen <b>${r * c * mx - s}</b>.`, 'Wie viele Würfel hätte der volle Quader? Wie viele sind schon da?', bauplan(g)); },
() => { const a = R(3, 15), b = R(2, 10); return T(`Ein rechteckiges Beet ist ${a} m lang und ${b} m breit. Rundherum soll alle 1 m ein Pfahl stehen, auch an den Ecken. Wie viele Pfähle braucht man?`, [A.num(2 * (a + b))], `Der Umfang ist 2 · (${a} + ${b}) = ${2 * (a + b)} m. Bei einem geschlossenen Zaun gibt es genauso viele Pfähle wie 1-m-Abstände: <b>${2 * (a + b)}</b>.`, 'Zeichne ein kleines Beispiel (3 m mal 2 m) und zähle die Pfähle.'); },
() => { const n = R(2, 4), s = n * (n + 1) * (2 * n + 1) / 6, cells = []; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) cells.push([x, y]);
  return T(`Wie viele Quadrate (alle Größen) findest du in einem Gitter aus ${n} · ${n} Kästchen?`, [A.num(s)], `${Array.from({ length: n }, (_, i) => `${i + 1}er-Quadrate: ${(n - i) ** 2}`).join(', ')}. Zusammen <b>${s}</b>.`, 'Zähle zuerst die kleinen Quadrate, dann die aus 2 · 2 Kästchen usw.', gitter(n, n, cells)); },
() => { const A0 = pick([12, 16, 18, 20, 24, 30, 36]), ps = []; for (let a = 1; a * a <= A0; a++) if (A0 % a === 0) ps.push(`${a} · ${A0 / a}`);
  return T(`Wie viele verschiedene Rechtecke aus ganzen Kästchen mit genau ${A0} Kästchen gibt es? (Gedrehte zählen nicht extra.)`, [A.num(ps.length)], `${ps.join(', ')} → <b>${ps.length}</b> Rechtecke`, 'Lege ' + A0 + ' Plättchen zu Rechtecken. Welche Reihenlängen gehen auf?'); },
() => { const { a, b, c, d, cells } = lform();
  return T('Die Figur wird zu einem vollen Rechteck ergänzt. Wie viele Kästchen fehlen, und wie groß ist dann die Fläche?', [A.num(c * d, { l: 'fehlen', u: 'Kästchen' }), A.num(a * b, { l: 'Fläche', u: 'Kästchen' })], `Volles Rechteck: ${a} · ${b} = <b>${a * b}</b> Kästchen. Vorhanden ${cells.length}, also fehlen <b>${c * d}</b> (${c} · ${d}).`, 'Bestimme Länge und Breite des ganzen Rechtecks.', gitter(a + 1, b + 1, cells)); },
] } });

/* ---------- Muster, Daten und Zufall ---------- */
const DAT = [['Lieblingsobst', ['Apfel', 'Banane', 'Birne', 'Kiwi', 'Mango']], ['Lieblingstier', ['Hund', 'Katze', 'Pferd', 'Hase', 'Vogel']], ['Schulweg', ['Fuß', 'Rad', 'Bus', 'Auto']], ['Lieblingssport', ['Fußball', 'Turnen', 'Tanzen', 'Judo', 'Reiten']]];
const WUE = [['eine Zahl größer als 6 werfen', 2], ['eine Zahl kleiner als 7 werfen', 0], ['eine 6 werfen', 1], ['eine gerade Zahl werfen', 1], ['eine 0 werfen', 2], ['eine Zahl zwischen 1 und 6 (mit 1 und 6) werfen', 0], ['eine Zahl größer als 4 werfen', 1], ['eine 7 werfen', 2]];
M.push({ id: 'muster-daten', grade: G, short: 'Muster & Daten', title: 'Muster, Daten und Zufall', area: 'Daten und Zufall', ks: 'Zahlenfolgen · Kombinatorik · Diagramme · Chancen', needs: ['einmaleins'],
sum: `
<h3>Muster und Zahlenfolgen</h3>
<p>Finde die Regel zwischen den Zahlen: 3, 7, 11, 15 → immer + 4. 2, 6, 18, 54 → immer · 3. 1, 2, 4, 7, 11 → + 1, + 2, + 3, + 4. Manchmal wechseln sich zwei Regeln ab.</p>
<div class="merk">Plättchen-Muster: Kommt bei jeder Figur dieselbe Anzahl dazu, gilt <b>Anzahl = Start + (Nummer − 1) · Zuwachs</b>. Figur 10 bei Start 4 und Zuwachs 3: 4 + 9 · 3 = 31.</div>
<h3>Kombinieren</h3>
<p>3 T-Shirts und 2 Hosen ergeben 3 · 2 = 6 Möglichkeiten. Ein <b>Baumdiagramm</b> oder eine Tabelle hilft, nichts zu vergessen. Jeder gibt jedem die Hand: bei 5 Kindern 5 · 4 : 2 = 10 Mal.</p>
<h3>Daten darstellen</h3>
<p>Daten sammelt man mit einer <b>Strichliste</b> (|||| = 5), ordnet sie in einer Tabelle und zeigt sie im <b>Säulen-</b> oder <b>Balkendiagramm</b>. Erst die Einteilung der Achse ablesen!</p>
<h3>Zufall und Chancen</h3>
<table class="t"><tr><td>sicher</td><td>passiert immer (mit einem Würfel eine Zahl unter 7)</td></tr><tr><td>möglich</td><td>kann passieren (eine 6)</td></tr><tr><td>unmöglich</td><td>passiert nie (eine 7)</td></tr></table>
<p>Je mehr Kugeln einer Farbe im Beutel sind, desto <b>wahrscheinlicher</b> zieht man diese Farbe.</p>
<div class="fehl"><b>Typische Fehler:</b> nur den ersten Schritt einer Folge ansehen · beim Händeschütteln doppelt zählen · Diagramm ablesen, ohne auf die Achseneinteilung zu achten.</div>`,
gens: {
1: [
() => { const s = R(1, 40), d = R(2, 12), dn = Math.random() < .3; const seq = Array.from({ length: 6 }, (_, i) => dn ? s + 5 * d - i * d : s + i * d);
  return T(`Setze die Zahlenfolge fort: ${seq.slice(0, 5).join(', ')}, …`, [A.num(seq[5])], `Immer ${dn ? '−' : '+'} ${d}: ${seq[4]} ${dn ? '−' : '+'} ${d} = <b>${seq[5]}</b>`, 'Wie groß ist der Schritt von einer Zahl zur nächsten?'); },
() => { const s = R(1, 5), m = pick([2, 2, 3]); const seq = Array.from({ length: 6 }, (_, i) => s * m ** i);
  return T(`Setze die Zahlenfolge fort: ${seq.slice(0, 5).join(', ')}, …`, [A.num(seq[5])], `Immer · ${m}: ${seq[4]} · ${m} = <b>${seq[5]}</b>`, 'Die Schritte werden immer größer. Wird vielleicht multipliziert?'); },
() => { const [e, v] = pick(WUE); return T(`Mit einem normalen Spielwürfel ${e}: Ist das sicher, möglich oder unmöglich?`, A.ch(['sicher', 'möglich', 'unmöglich'], v), `Ein Würfel zeigt 1, 2, 3, 4, 5 oder 6. Also <b>${['sicher', 'möglich', 'unmöglich'][v]}</b>.`, 'Welche Zahlen kann ein Würfel zeigen?'); },
() => { const [th, labs0] = pick(DAT), labs = labs0.slice(0, R(3, labs0.length)), st = pick([1, 2]), vals = labs.map((_, q) => (q + 1) * st), sh = shuffle(vals.map(() => R(1, 8) * st)); if (new Set(sh).size > 1) vals.splice(0, vals.length, ...sh); let i = R(0, labs.length - 1), j; do j = R(0, labs.length - 1); while (j === i || vals[i] === vals[j]); if (vals[i] < vals[j]) [i, j] = [j, i];
  return T(`Klasse 3b hat nach dem ${th} gefragt. Wie viele Kinder mehr haben „${labs[i]}“ gewählt als „${labs[j]}“?`, [A.num(vals[i] - vals[j])], `Ablesen: ${labs[i]} ${vals[i]}, ${labs[j]} ${vals[j]}. Unterschied: <b>${vals[i] - vals[j]}</b>`, 'Lies erst die Einteilung der Hochachse ab.', saeulen(labs, vals, st * 2)); },
() => { const a = R(2, 5), b = R(2, 4), [x, y] = pick([['T-Shirts', 'Hosen'], ['Eissorten', 'Becher-Farben'], ['Brotsorten', 'Beläge']]);
  return T(`Du hast ${a} ${x} und ${b} ${y}. Wie viele verschiedene Kombinationen kannst du bilden (immer eins von jedem)?`, [A.num(a * b)], `Jede der ${a} Möglichkeiten lässt sich mit jeder der ${b} anderen kombinieren: ${a} · ${b} = <b>${a * b}</b>`, 'Zeichne ein Baumdiagramm oder lege die Möglichkeiten mit Kärtchen.'); },
],
2: [
() => { const s = R(1, 20), d0 = R(1, 3); const seq = [s]; for (let i = 1; i < 6; i++) seq.push(seq[i - 1] + d0 + i - 1);
  return T(`Setze die Zahlenfolge fort: ${seq.slice(0, 5).join(', ')}, …`, [A.num(seq[5])], `Die Schritte wachsen: ${seq.slice(1, 5).map((v, i) => '+' + (v - seq[i])).join(', ')}. Nächster Schritt + ${seq[5] - seq[4]}: <b>${seq[5]}</b>`, 'Schreibe die Schritte zwischen den Zahlen darunter.'); },
() => { const s = R(10, 40), a = R(3, 9), b = R(1, a - 1); const seq = [s]; for (let i = 1; i < 7; i++) seq.push(seq[i - 1] + (i % 2 ? a : -b));
  return T(`Setze die Zahlenfolge fort: ${seq.slice(0, 6).join(', ')}, …`, [A.num(seq[6])], `Abwechselnd + ${a} und − ${b}. Nach ${seq[5]} kommt + ${a}: <b>${seq[6]}</b>`, 'Die Folge geht hoch und runter. Welche zwei Schritte wechseln sich ab?'); },
() => { const n = R(3, 5), rep = Math.random() < .5, v = rep ? n * n : n * (n - 1), ds = [1, 2, 3, 4, 5].slice(0, n);
  return T(`Wie viele zweistellige Zahlen kannst du aus den Ziffern ${ds.join(', ')} bilden, ${rep ? 'wenn eine Ziffer auch doppelt vorkommen darf' : 'wenn jede Ziffer höchstens einmal vorkommt'}?`, [A.num(v)], `Zehnerziffer: ${n} Möglichkeiten. Einerziffer: ${rep ? n : n - 1} Möglichkeiten${rep ? '' : ' (die Zehnerziffer ist schon verbraucht)'}. ${n} · ${rep ? n : n - 1} = <b>${v}</b>`, 'Schreibe systematisch alle Zahlen mit 1 vorn auf, dann mit 2 vorn …'); },
() => { const n = R(4, 9); return T(`${n} Kinder treffen sich. Jedes Kind gibt jedem anderen Kind genau einmal die Hand. Wie oft werden Hände geschüttelt?`, [A.num(n * (n - 1) / 2)], `Jedes Kind schüttelt ${n - 1} Hände: ${n} · ${n - 1} = ${n * (n - 1)}. So ist aber jeder Handschlag doppelt gezählt: ${n * (n - 1)} : 2 = <b>${n * (n - 1) / 2}</b>`, 'Spielt es mit 3 oder 4 Personen durch und zählt mit.'); },
() => { let r, b, g; do { r = R(1, 8); b = R(1, 8); g = R(0, 6); } while (r === b || r === g || b === g);
  const cs = [['rot', r], ['blau', b], ['grün', g]].filter(x => x[1] > 0), mx = cs.reduce((p, q) => q[1] > p[1] ? q : p);
  return T(`Im Beutel sind ${cs.map(([c, k]) => `${k} ${c}e`).join(', ').replace(/, ([^,]*)$/, ' und $1')} Kugeln. Welche Farbe ziehst du am wahrscheinlichsten, wenn du ohne Hinsehen ziehst?`, A.ch(cs.map(x => x[0]), cs.indexOf(mx)), `Von ${mx[0]} sind die meisten Kugeln im Beutel (${mx[1]}). Also ist <b>${mx[0]}</b> am wahrscheinlichsten – sicher ist es aber nicht.`, 'Je mehr Kugeln einer Farbe, desto größer die Chance.'); },
() => { const [th, labs0] = pick(DAT), labs = labs0.slice(0, 4), st = pick([1, 2, 5]), vals = labs.map(() => R(1, 8) * st), s = vals.reduce((x, y) => x + y, 0);
  return T(`Das Diagramm zeigt das Ergebnis einer Umfrage zum ${th}. Wie viele Kinder wurden insgesamt befragt?`, [A.num(s)], `Alle Säulen addieren: ${vals.join(' + ')} = <b>${s}</b>`, 'Lies jede Säule ab und addiere. Achte auf die Einteilung der Achse.', saeulen(labs, vals, st * 2)); },
],
3: [
() => { const s = R(2, 8), z = R(2, 6), n = R(8, 20);
  return T(`Ein Plättchen-Muster: Figur 1 hat ${s} Plättchen, Figur 2 hat ${s + z}, Figur 3 hat ${s + 2 * z}. Wie viele Plättchen hat Figur ${n}?`, [A.num(s + (n - 1) * z)], `Pro Figur kommen ${z} dazu. Von Figur 1 bis Figur ${n} sind es ${n - 1} Schritte: ${s} + ${n - 1} · ${z} = <b>${s + (n - 1) * z}</b>`, 'Wie viele kommen pro Figur dazu? Wie viele Schritte sind es von Figur 1 bis Figur ' + n + '?'); },
() => { const a = R(1, 5), b = R(1, 5); const seq = [a, b]; for (let i = 2; i < 7; i++) seq.push(seq[i - 1] + seq[i - 2]);
  return T(`Setze die Zahlenfolge fort: ${seq.slice(0, 6).join(', ')}, …`, [A.num(seq[6])], `Jede Zahl ist die Summe der beiden davor: ${seq[4]} + ${seq[5]} = <b>${seq[6]}</b>`, 'Vergleiche jede Zahl mit den beiden Zahlen davor.'); },
() => { const a = R(2, 4), b = R(2, 4), c = R(2, 3);
  return T(`Im Restaurant gibt es ${a} Vorspeisen, ${b} Hauptgerichte und ${c} Nachspeisen. Wie viele verschiedene Menüs aus je einer Vorspeise, einem Hauptgericht und einer Nachspeise gibt es?`, [A.num(a * b * c)], `Im Baumdiagramm verzweigt sich jeder Weg: ${a} · ${b} · ${c} = <b>${a * b * c}</b>`, 'Zeichne ein Baumdiagramm mit drei Stufen.'); },
() => { const s = R(2, 12), outs = []; for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j === s) outs.push(`${i}+${j}`);
  return T(`Ein roter und ein blauer Würfel werden geworfen. Auf wie viele Arten kann die Augensumme ${s} entstehen? (Rot 1, Blau 2 ist etwas anderes als Rot 2, Blau 1.)`, [A.num(outs.length)], `Rot + Blau: ${outs.join(', ')} → <b>${outs.length}</b> Möglichkeiten`, 'Schreibe systematisch: Rot 1, Rot 2, … und überlege jeweils, was Blau zeigen muss.'); },
() => { let n, st; do { n = R(6, 40); st = [n]; for (let i = 0; i < 4; i++) { const x = st[i]; st.push(x % 2 ? 3 * x + 1 : x / 2); } } while (st[4] > 200);
  return T(`Ein Rechenroboter arbeitet so: Ist die Zahl gerade, halbiert er sie. Ist sie ungerade, rechnet er · 3 + 1. Er startet mit ${n}. Welche Zahl hat er nach 4 Schritten?`, [A.num(st[4])], `${st.map((v, i) => i ? (st[i - 1] % 2 ? `· 3 + 1 → ${v}` : `: 2 → ${v}`) : v).join(' ')}. Ergebnis: <b>${st[4]}</b>`, 'Führe den Algorithmus Schritt für Schritt aus und schreibe jede Zahl auf.'); },
() => { const p = R(2, 6), k = R(3, 8), m = pick([5, 6, 7, 9, 10, 12]);
  return T(`Für ${k} Muffins braucht man ${p * k * 10} g Mehl. Wie viel Mehl braucht man für ${m} Muffins? (Je mehr Muffins, desto mehr Mehl – gleichmäßig.)`, [A.num(p * m * 10, { u: 'g' })], `Für 1 Muffin: ${p * k * 10} g : ${k} = ${p * 10} g. Für ${m} Muffins: ${m} · ${p * 10} g = <b>${p * m * 10} g</b>`, 'Rechne zuerst, was man für einen Muffin braucht.'); },
] } });
}
