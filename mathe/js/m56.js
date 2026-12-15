// Fundament Klasse 5/6 – Merkwissen und Aufgabengeneratoren
{
const { R, pick, nz, gcd, lcm, shuffle, N, P, F, FR, red, pf, clock, fig, A } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const M = LP.MODS;
const RV = { M: 1000, CM: 900, D: 500, CD: 400, C: 100, XC: 90, L: 50, XL: 40, X: 10, IX: 9, V: 5, IV: 4, I: 1 };
const roman = n => { let s = ''; for (const [r, v] of Object.entries(RV)) while (n >= v) { s += r; n -= v; } return s; };

/* ---------- Natürliche Zahlen und Teilbarkeit ---------- */
M.push({ id: 'teilbarkeit', grade: '5/6', short: 'Zahlen & Teiler', title: 'Natürliche Zahlen und Teilbarkeit', area: 'Zahlen und Größen', ks: 'Natürliche Zahlen', needs: ['einmaleins', 'zahlenraum', 'schriftlich'],
sum: `
<h3>Rechenreihenfolge</h3>
<div class="merk"><b>Klammer → Potenz → Punkt → Strich.</b> Punktrechnung (· und :) geht vor Strichrechnung (+ und −). Bei gleichen Rechenarten rechnet man von links nach rechts.</div>
<div class="bsp">50 − 2 · (3 + 1)<sup>2</sup> = 50 − 2 · 16 = 50 − 32 = 18</div>
<h3>Rechengesetze</h3>
<table class="t"><tr><td>Kommutativgesetz</td><td>a + b = b + a, a · b = b · a</td></tr><tr><td>Assoziativgesetz</td><td>(a + b) + c = a + (b + c), ebenso für ·</td></tr><tr><td>Distributivgesetz</td><td>a · (b + c) = a · b + a · c</td></tr></table>
<div class="bsp">Vorteilhaft: 25 · 17 · 4 = (25 · 4) · 17 = 1700<br>37 · 98 + 37 · 2 = 37 · 100 = 3700</div>
<h3>Potenzen und Runden</h3>
<p>a<sup>n</sup> = a · a · … · a (n Faktoren). a heißt Basis, n Exponent. 10<sup>3</sup> = 1000, 2<sup>5</sup> = 32.</p>
<p>Runden: Die Ziffer rechts neben der Rundungsstelle entscheidet. 0 bis 4 → abrunden, 5 bis 9 → aufrunden.</p>
<h3>Schriftlich rechnen und römische Zahlen</h3>
<p>Schriftlich multiplizieren: erst mit den Zehnern, dann mit den Einern des zweiten Faktors, die Teilergebnisse stellengerecht addieren. Schriftlich dividieren: von links Stelle für Stelle teilen, mit der Probe (Ergebnis · Divisor) kontrollieren.</p>
<p>Römisch: I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Ein kleineres Zeichen vor einem größeren wird abgezogen: IV = 4, XC = 90, MCMXCIX = 1999.</p>
<h3>Teilbarkeitsregeln</h3>
<table class="t"><tr><td>durch 2</td><td>letzte Ziffer gerade</td></tr><tr><td>durch 5</td><td>letzte Ziffer 0 oder 5</td></tr><tr><td>durch 10</td><td>letzte Ziffer 0</td></tr><tr><td>durch 3</td><td>Quersumme durch 3 teilbar</td></tr><tr><td>durch 9</td><td>Quersumme durch 9 teilbar</td></tr><tr><td>durch 4</td><td>letzte zwei Ziffern durch 4 teilbar</td></tr></table>
<h3>Primzahlen, ggT und kgV</h3>
<div class="merk">Eine <b>Primzahl</b> hat genau zwei Teiler: 1 und sich selbst (2, 3, 5, 7, 11, 13, 17, 19, 23 …). 1 ist keine Primzahl.</div>
<p><b>Primfaktorzerlegung:</b> immer wieder durch die kleinste passende Primzahl teilen: 60 = 2 · 2 · 3 · 5 = 2<sup>2</sup> · 3 · 5.</p>
<p><b>ggT</b> (größter gemeinsamer Teiler): alle gemeinsamen Primfaktoren. <b>kgV</b> (kleinstes gemeinsames Vielfaches): jeder Primfaktor so oft, wie er höchstens vorkommt. Merkhilfe: ggT · kgV = a · b.</p>
<div class="bsp">12 = 2<sup>2</sup> · 3, 18 = 2 · 3<sup>2</sup> → ggT = 2 · 3 = 6, kgV = 2<sup>2</sup> · 3<sup>2</sup> = 36</div>
<div class="fehl"><b>Typische Fehler:</b> 2<sup>3</sup> mit 2 · 3 verwechseln · „Strich vor Punkt“ rechnen · 1 als Primzahl zählen.</div>`,
gens: {
1: [
() => { const n = R(10000, 999999), pl = pick([10, 100, 1000]), nm = { 10: 'Zehner', 100: 'Hunderter', 1000: 'Tausender' }[pl], d = Math.floor(n / (pl / 10)) % 10, v = Math.round(n / pl) * pl;
  return T(`Runde ${N(n)} auf ${nm}.`, [A.num(v)], `Entscheidend ist die Ziffer rechts neben der ${nm}stelle: ${d}. ${d >= 5 ? 'Ab 5 wird aufgerundet.' : 'Unter 5 wird abgerundet.'} Ergebnis: <b>${N(v)}</b>`, 'Die Ziffer rechts neben der Rundungsstelle entscheidet: 0–4 abrunden, 5–9 aufrunden.'); },
() => { const b = pick([2, 3, 4, 5, 10]), e = { 2: R(3, 7), 3: R(2, 4), 4: R(2, 3), 5: R(2, 3), 10: R(3, 6) }[b], v = b ** e;
  return T(`Berechne ${b}<sup>${e}</sup>.`, [A.num(v)], `${b}<sup>${e}</sup> = ${Array(e).fill(b).join(' · ')} = <b>${N(v)}</b>`, 'Der Exponent sagt, wie oft die Basis als Faktor vorkommt.'); },
() => { const d = pick([2, 3, 4, 5, 9, 10]); let n = R(100, 9999); if (Math.random() < .5) { n -= n % d; if (n < 100) n += d; }
  const ok = n % d === 0, qs = String(n).split('').reduce((s, c) => s + +c, 0);
  const why = { 2: `Die letzte Ziffer ${n % 10} ist ${n % 2 ? 'ungerade' : 'gerade'}.`, 3: `Quersumme: ${String(n).split('').join(' + ')} = ${qs}; ${qs} ist ${qs % 3 ? 'nicht ' : ''}durch 3 teilbar.`, 9: `Quersumme: ${String(n).split('').join(' + ')} = ${qs}; ${qs} ist ${qs % 9 ? 'nicht ' : ''}durch 9 teilbar.`, 5: `Die letzte Ziffer ist ${n % 10}.`, 10: `Die letzte Ziffer ist ${n % 10}.`, 4: `Die letzten zwei Ziffern bilden ${n % 100}; das ist ${n % 100 % 4 ? 'nicht ' : ''}durch 4 teilbar.` }[d];
  return T(`Ist ${N(n)} durch ${d} teilbar?`, A.ch(['ja', 'nein'], ok ? 0 : 1), `${why} Also: <b>${ok ? 'ja' : 'nein'}</b>.`, { 2: 'Ist die Endziffer gerade?', 3: 'Bilde die Quersumme.', 9: 'Bilde die Quersumme.', 5: 'Endet die Zahl auf 0 oder 5?', 10: 'Endet die Zahl auf 0?', 4: 'Prüfe die letzten zwei Ziffern.' }[d]); },
() => { const b = R(2, 12), c = R(2, 12), a = R(10, 99);
  return Math.random() < .5
    ? T(`Berechne ${a} + ${b} · ${c}.`, [A.num(a + b * c)], `Punkt vor Strich: ${b} · ${c} = ${b * c}, dann ${a} + ${b * c} = <b>${a + b * c}</b>`, 'Punktrechnung (· und :) vor Strichrechnung (+ und −).')
    : T(`Berechne ${a + b * c} − ${b * c} : ${b}.`, [A.num(a + b * c - c)], `Punkt vor Strich: ${b * c} : ${b} = ${c}, dann ${a + b * c} − ${c} = <b>${a + b * c - c}</b>`, 'Punktrechnung vor Strichrechnung.'); },
() => { const n = R(4, 2026), s = roman(n); return T(`Welche Zahl ist die römische Zahl <b>${s}</b>?`, [A.num(n)], `${s.match(/CM|CD|XC|XL|IX|IV|[MDCLXVI]/g).map(p => `${p} = ${RV[p]}`).join(', ')}. Zusammen: <b>${n}</b>`, 'I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000. Steht ein kleineres Zeichen vor einem größeren, wird es abgezogen (IV = 4).'); },
],
2: [
() => { if (Math.random() < .5) { const a = R(102, 989), b = R(12, 98), t = Math.floor(b / 10), o = b % 10;
  return T(`Rechne schriftlich: ${a} · ${b}`, [A.num(a * b)], `${a} · ${t * 10} = ${N(a * t * 10)}<br>${a} · ${o} = ${N(a * o)}<br>Summe: <b>${N(a * b)}</b>`, 'Multipliziere nacheinander mit den Zehnern und den Einern, dann addieren.'); }
  const q = R(105, 999), d = pick([3, 4, 6, 7, 8, 9, 12, 15]); return T(`Rechne schriftlich: ${N(q * d)} : ${d}`, [A.num(q)], `Stelle für Stelle teilen: ${N(q * d)} : ${d} = <b>${q}</b>. Probe: ${q} · ${d} = ${N(q * d)} ✓`, 'Beginne links: Wie oft passt ' + d + ' in die ersten Ziffern?'); },
() => { let a, b; do { a = R(6, 60); b = R(6, 60); } while (a === b); const g = gcd(a, b);
  return T(`Sind ${a} und ${b} teilerfremd?`, A.ch(['ja', 'nein'], g === 1 ? 0 : 1), `ggT(${a}; ${b}) = ${g}. ${g === 1 ? 'Der einzige gemeinsame Teiler ist 1 → <b>ja</b>.' : `Beide sind durch ${g} teilbar → <b>nein</b>.`}`, 'Teilerfremd heißt: Der ggT ist 1.'); },
() => { let n, fs; do { fs = []; const k = R(3, 5); for (let i = 0; i < k; i++) fs.push(pick([2, 2, 2, 3, 3, 5, 7, 11])); n = fs.reduce((x, y) => x * y, 1); } while (n > 2000 || n < 24);
  fs.sort((x, y) => x - y); const st = []; let m = n; for (const p of fs) { st.push(`${N(m)} : ${p} = ${N(m / p)}`); m /= p; }
  return T(`Zerlege ${N(n)} in Primfaktoren.`, [{ t: 'pf', n, ph: 'z. B. 2·2·3 oder 2^2·3' }], `${st.join('<br>')}<br>Also ${N(n)} = ${fs.join(' · ')} = <b>${pf(n)}</b>`, 'Teile immer wieder durch die kleinste passende Primzahl: 2, 3, 5, 7, 11 …'); },
() => { const g = R(2, 12); let m1, m2; do { m1 = R(2, 9); m2 = R(2, 9); } while (m1 === m2 || gcd(m1, m2) !== 1); const a = g * m1, b = g * m2;
  return T(`Bestimme ggT und kgV von ${a} und ${b}.`, [A.num(g, { l: 'ggT' }), A.num(g * m1 * m2, { l: 'kgV' })], `${a} = ${pf(a)}, ${b} = ${pf(b)}<br>ggT: alle gemeinsamen Primfaktoren → <b>${g}</b><br>kgV: ${a} · ${b} : ggT = ${N(a * b)} : ${g} = <b>${g * m1 * m2}</b>`, 'ggT: größte Zahl, die beide teilt. kgV: kleinste Zahl, die in beiden Einmaleins-Reihen vorkommt.'); },
() => { const b = R(1, 4), c = R(1, 4), a = R(2, 6), d = R(1, 20), q = (b + c) ** 2, v = a * q - d;
  return T(`Berechne ${a} · (${b} + ${c})<sup>2</sup> − ${d}.`, [A.num(v)], `Klammer: ${b} + ${c} = ${b + c}. Potenz: ${b + c}<sup>2</sup> = ${q}. Punkt: ${a} · ${q} = ${a * q}. Strich: ${a * q} − ${d} = <b>${v}</b>`, 'Klammer → Potenz → Punkt → Strich.'); },
() => { if (Math.random() < .5) { const k = R(11, 99); return T(`Rechne vorteilhaft: 25 · ${k} · 4`, [A.num(100 * k)], `Faktoren tauschen (Kommutativgesetz): 25 · 4 = 100, also 100 · ${k} = <b>${N(100 * k)}</b>`, 'Suche zwei Faktoren, die zusammen ein bequemes Produkt ergeben.'); }
  const a = R(12, 49), b = R(11, 89), c = 100 - b;
  return T(`Rechne vorteilhaft: ${a} · ${b} + ${a} · ${c}`, [A.num(100 * a)], `Distributivgesetz: ${a} · (${b} + ${c}) = ${a} · 100 = <b>${N(100 * a)}</b>`, 'Klammere den gemeinsamen Faktor aus.'); },
],
3: [
() => { const f = R(2, 5), a = f * R(1, 4), b = R(1, 20), d = R(1, 9), c = d + R(1, 9), e = R(2, 6), v = b + (c - d) * e;
  return T(`Berechne: ${a} · [${b} + (${c} − ${d}) · ${e}] : ${f}`, [A.num(a * v / f)], `Von innen nach außen: (${c} − ${d}) = ${c - d}; ${c - d} · ${e} = ${(c - d) * e}; [${b} + ${(c - d) * e}] = ${v}. Dann von links nach rechts: ${a} · ${v} = ${a * v}; ${a * v} : ${f} = <b>${N(a * v / f)}</b>`, 'Erst die innerste Klammer, dann die eckige Klammer, dann von links nach rechts.'); },
() => { let t1, t2; const L = [6, 8, 9, 10, 12, 15, 18, 20]; do { t1 = pick(L); t2 = pick(L); } while (t1 === t2 || lcm(t1, t2) === Math.max(t1, t2)); const k = lcm(t1, t2);
  return T(`Um 7:00 Uhr fahren Bus A und Bus B gleichzeitig an einer Haltestelle ab. Bus A fährt alle ${t1} Minuten, Bus B alle ${t2} Minuten. Nach wie vielen Minuten fahren beide das nächste Mal gleichzeitig ab?`, [A.num(k, { u: 'min' })], `Gesucht ist das kgV von ${t1} und ${t2}: ${t1} = ${pf(t1)}, ${t2} = ${pf(t2)} → kgV = <b>${k}</b>. Das nächste gemeinsame Abfahren ist um ${clock(420 + k)} Uhr.`, 'Gesucht ist die kleinste Zahl, die in beiden Takt-Reihen vorkommt.'); },
() => { const g = R(4, 25); let m1, m2; do { m1 = R(2, 7); m2 = R(2, 7); } while (m1 === m2 || gcd(m1, m2) !== 1); const a = g * m1, b = g * m2;
  return T(`Zwei Geschenkbänder sind ${a} cm und ${b} cm lang. Beide sollen ohne Rest in gleich lange, möglichst lange Stücke geschnitten werden. Wie lang ist ein Stück, und wie viele Stücke entstehen insgesamt?`, [A.num(g, { l: 'Stücklänge', u: 'cm' }), A.num(m1 + m2, { l: 'Anzahl' })], `Die Stücklänge muss beide Längen teilen und möglichst groß sein: ggT(${a}; ${b}) = <b>${g} cm</b>.<br>Stücke: ${a} : ${g} + ${b} : ${g} = ${m1} + ${m2} = <b>${m1 + m2}</b>`, '„Ohne Rest“ und „möglichst groß“ → ggT.'); },
() => { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 45, 48, 60, 72, 100]), ds = []; for (let i = 1; i <= n; i++) if (n % i === 0) ds.push(i);
  return T(`Wie viele Teiler hat ${n}?`, [A.num(ds.length)], `T<sub>${n}</sub> = {${ds.join('; ')}} → <b>${ds.length}</b> Teiler`, 'Suche Teiler paarweise: 1 · ' + n + ', 2 · … bis sich die Paare treffen.'); },
() => { const a = R(1, 9), b = R(0, 9), dv = pick([3, 9]), s = []; for (let d = 0; d <= 9; d++) if ((a + d + b) % dv === 0) s.push(d);
  return T(`Welche Ziffern kann man für ✱ in ${a}✱${b} einsetzen, damit die Zahl durch ${dv} teilbar ist? Gib alle an.`, [{ t: 'set', v: s, ph: 'z. B. 2; 5; 8' }], `Die Quersumme ${a} + ✱ + ${b} = ${a + b} + ✱ muss durch ${dv} teilbar sein.<br>Möglich: <b>${s.join('; ')}</b>`, 'Nutze die Quersummenregel.'); },
() => { const [a, b, c, d] = pick([[2, 10, 10, 3], [3, 4, 4, 3], [2, 6, 6, 2], [5, 3, 3, 5], [2, 4, 4, 2], [2, 5, 5, 2], [10, 2, 2, 7]]), x = a ** b, y = c ** d;
  return T(`Was ist größer: ${a}<sup>${b}</sup> oder ${c}<sup>${d}</sup>?`, A.ch([`${a}<sup>${b}</sup>`, `${c}<sup>${d}</sup>`, 'beide gleich groß'], x > y ? 0 : x < y ? 1 : 2), `${a}<sup>${b}</sup> = ${N(x)} und ${c}<sup>${d}</sup> = ${N(y)}. Basis und Exponent darf man nicht einfach tauschen.`, 'Rechne beide Potenzen aus.'); },
] } });

/* ---------- Brüche und Dezimalbrüche ---------- */
const fracPair = () => { let d = R(2, 12), n = R(1, d - 1); [n, d] = red(n, d); return [n, d]; };
M.push({ id: 'brueche', grade: '5/6', short: 'Brüche', title: 'Brüche und Dezimalbrüche', area: 'Zahlen und Größen', ks: 'Brüche · Gebrochene Zahlen', needs: ['teilbarkeit'],
sum: `
<h3>Grundbegriffe</h3>
<p>${F('Zähler', 'Nenner')} – der Nenner sagt, in wie viele gleiche Teile das Ganze geteilt wird, der Zähler, wie viele Teile man nimmt. Echte Brüche sind kleiner als 1, unechte größer, z. B. ${F(7, 4)} = 1${F(3, 4)} (gemischte Zahl).</p>
<div class="merk"><b>Erweitern:</b> Zähler und Nenner mit derselben Zahl multiplizieren. <b>Kürzen:</b> Zähler und Nenner durch dieselbe Zahl teilen. Der Wert bleibt gleich. Vollständig gekürzt ist ein Bruch, wenn Zähler und Nenner teilerfremd sind (ggT = 1).</div>
<h3>Rechnen mit Brüchen</h3>
<table class="t">
<tr><td>Addieren, Subtrahieren</td><td>gleichnamig machen (Hauptnenner = kgV der Nenner), dann Zähler rechnen: ${F(1, 4)} + ${F(2, 3)} = ${F(3, 12)} + ${F(8, 12)} = ${F(11, 12)}</td></tr>
<tr><td>Multiplizieren</td><td>Zähler mal Zähler, Nenner mal Nenner, vorher kürzen: ${F(3, 4)} · ${F(2, 9)} = ${F(6, 36)} = ${F(1, 6)}</td></tr>
<tr><td>Dividieren</td><td>mit dem Kehrwert multiplizieren: ${F(3, 4)} : ${F(1, 2)} = ${F(3, 4)} · ${F(2, 1)} = ${F(3, 2)}</td></tr>
<tr><td>Anteil von</td><td>„von“ heißt mal: ${F(3, 4)} von 60 € = 60 € : 4 · 3 = 45 €</td></tr></table>
<h3>Dezimalbrüche</h3>
<p>0,375 = ${F(375, 1000)} = ${F(3, 8)}. Umgekehrt: Zähler durch Nenner teilen. Ein vollständig gekürzter Bruch ist ein <b>endlicher</b> Dezimalbruch, wenn der Nenner nur die Primfaktoren 2 und 5 hat, sonst <b>periodisch</b>: ${F(1, 3)} = 0,333… = 0,<span class="ov">3</span>.</p>
<p>Komma beim Multiplizieren: so viele Nachkommastellen wie beide Faktoren zusammen (0,3 · 0,04 = 0,012). Beim Dividieren beide Zahlen mit 10, 100 … malnehmen, bis der Divisor ganzzahlig ist (1,2 : 0,4 = 12 : 4 = 3).</p>
<h3>Bequeme Prozentsätze</h3>
<table class="t"><tr><td>${F(1, 2)} = 50 %</td><td>${F(1, 4)} = 25 %</td><td>${F(3, 4)} = 75 %</td></tr><tr><td>${F(1, 5)} = 20 %</td><td>${F(1, 10)} = 10 %</td><td>${F(1, 100)} = 1 %</td></tr></table>
<div class="fehl"><b>Typische Fehler:</b> ${F(1, 2)} + ${F(1, 3)} = ${F(2, 5)} (Nenner nie addieren!) · beim Dividieren den Kehrwert vom ersten statt vom zweiten Bruch bilden.</div>`,
gens: {
1: [
() => { const [n, d] = fracPair(), k = R(2, 9); return T(`Kürze vollständig: ${F(n * k, d * k)}`, [A.frac(n, d, { red: true, ph: 'z. B. 3/4' })], `ggT(${n * k}; ${d * k}) = ${k}. ${F(n * k, d * k)} = ${F(n, d)} (beide durch ${k} geteilt).`, 'Teile Zähler und Nenner durch ihren größten gemeinsamen Teiler.'); },
() => { const [n, d] = fracPair(), k = R(2, 8); return T(`Erweitere: ${F(n, d)} = ${F('?', d * k)}. Welcher Zähler fehlt?`, [A.num(n * k)], `Der Nenner wurde mit ${k} multipliziert, also auch der Zähler: ${n} · ${k} = <b>${n * k}</b>`, `Womit wurde ${d} multipliziert?`); },
() => { const [x, n, d] = pick([[0.5, 1, 2], [0.25, 1, 4], [0.75, 3, 4], [0.2, 1, 5], [0.4, 2, 5], [0.6, 3, 5], [0.8, 4, 5], [0.125, 1, 8], [0.375, 3, 8], [0.05, 1, 20], [0.35, 7, 20], [0.15, 3, 20], [1.5, 3, 2], [0.04, 1, 25]]);
  const p = String(x).split('.')[1].length, z = 10 ** p; return T(`Schreibe ${N(x)} als vollständig gekürzten Bruch.`, [A.frac(n, d, { red: true, ph: 'z. B. 3/4' })], `${N(x)} = ${F(Math.round(x * z), z)} = <b>${F(n, d)}</b>`, 'Schreibe zuerst als Zehnerbruch (Zehntel, Hundertstel, Tausendstel) und kürze dann.'); },
() => { const [n, d, p] = pick([[1, 2, 50], [1, 4, 25], [3, 4, 75], [1, 5, 20], [2, 5, 40], [3, 5, 60], [1, 10, 10], [3, 10, 30], [1, 20, 5], [7, 20, 35], [1, 8, 12.5], [9, 25, 36]]);
  return T(`Wie viel Prozent sind ${F(n, d)}?`, [A.num(p, { u: '%' })], `Auf Hundertstel bringen: ${F(n, d)} = ${F(N(p), 100)} = <b>${N(p)} %</b>`, 'Erweitere oder kürze auf den Nenner 100.'); },
() => { const [n, d] = fracPair(), k = R(2, 12), x = d * k, u = pick(['€', 'kg', 'm', 'min']);
  return T(`Berechne ${F(n, d)} von ${x} ${u}.`, [A.num(n * k, { u })], `${x} ${u} : ${d} = ${k} ${u}, das ist ein ${d}tel. Mal ${n}: <b>${n * k} ${u}</b>`, 'Erst durch den Nenner teilen, dann mit dem Zähler multiplizieren.'); },
],
2: [
() => { let [a, b] = fracPair(), [c, d] = fracPair(); const plus = Math.random() < .6; if (!plus && a / b < c / d) [a, b, c, d] = [c, d, a, b]; if (!plus && a * d === c * b) return M[1].gens[2][0]();
  const h = lcm(b, d), x = a * h / b, y = c * h / d, z = plus ? x + y : x - y;
  return T(`Berechne: ${F(a, b)} ${plus ? '+' : '−'} ${F(c, d)}`, [A.frac(z, h, { red: true, ph: 'z. B. 7/12' })], `Hauptnenner ${h}: ${F(x, h)} ${plus ? '+' : '−'} ${F(y, h)} = ${F(z, h)}${gcd(z, h) > 1 ? ' = <b>' + FR(z, h) + '</b>' : ''}`, 'Mache die Brüche erst gleichnamig (kgV der Nenner).'); },
() => { const [a, b] = fracPair(), [c, d] = fracPair();
  return T(`Berechne: ${F(a, b)} · ${F(c, d)}`, [A.frac(a * c, b * d, { red: true })], `${F(a + ' · ' + c, b + ' · ' + d)} = ${F(a * c, b * d)}${gcd(a * c, b * d) > 1 ? ' = <b>' + FR(a * c, b * d) + '</b>' : ''}`, 'Zähler mal Zähler, Nenner mal Nenner – am besten vorher kürzen.'); },
() => { let a, b, c, d; do { [a, b] = fracPair(); [c, d] = fracPair(); } while (a === c && b === d);
  return T(`Berechne: ${F(a, b)} : ${F(c, d)}`, [A.frac(a * d, b * c, { red: true })], `Mit dem Kehrwert von ${F(c, d)} multiplizieren: ${F(a, b)} · ${F(d, c)} = ${F(a * d, b * c)}${gcd(a * d, b * c) > 1 ? ' = <b>' + FR(a * d, b * c) + '</b>' : ''}`, 'Durch einen Bruch teilt man, indem man mit seinem Kehrwert multipliziert.'); },
() => { let [a, b] = fracPair(), [c, d] = fracPair(); if (Math.random() < .2) { const k = R(2, 4); c = a * k; d = b * k; }
  const l = a * d, r = c * b; return T(`Setze das richtige Zeichen ein: ${F(a, b)} ☐ ${F(c, d)}`, A.ch(['<', '>', '='], l < r ? 0 : l > r ? 1 : 2), `Gleichnamig machen (Nenner ${b * d}): ${F(l, b * d)} und ${F(r, b * d)} → ${F(a, b)} <b>${l < r ? '<' : l > r ? '>' : '='}</b> ${F(c, d)}`, 'Mache die Brüche gleichnamig oder vergleiche als Dezimalzahl.'); },
() => { if (Math.random() < .5) { const x = R(2, 15), y = R(2, 9), py = pick([10, 100]); return T(`Berechne: ${N(x / 10)} · ${N(y / py)}`, [A.num(x * y / 10 / py)], `${x} · ${y} = ${x * y}; Nachkommastellen: 1 + ${py === 10 ? 1 : 2} = ${py === 10 ? 2 : 3} → <b>${N(x * y / 10 / py)}</b>`, 'Erst ohne Komma rechnen, dann Nachkommastellen zählen.'); }
  const y = R(2, 9), q = R(2, 12), x = y * q; return T(`Berechne: ${N(x / 10)} : ${N(y / 10)}`, [A.num(q)], `Beide mit 10 multiplizieren: ${x} : ${y} = <b>${q}</b>`, 'Verschiebe das Komma bei beiden Zahlen gleich weit, bis der Divisor ganzzahlig ist.'); },
],
3: [
() => { const a = R(1, 3), b = R(1, 3), [n1, d1] = fracPair(), [n2, d2] = fracPair(), h = lcm(d1, d2), z = (a * d1 + n1) * h / d1 + (b * d2 + n2) * h / d2;
  return T(`Berechne: ${a}${F(n1, d1)} + ${b}${F(n2, d2)}`, [A.frac(z, h, { red: true, ph: 'z. B. 4 1/12 oder 49/12' })], `In unechte Brüche umwandeln: ${F(a * d1 + n1, d1)} + ${F(b * d2 + n2, d2)}. Hauptnenner ${h}: ${F((a * d1 + n1) * h / d1, h)} + ${F((b * d2 + n2) * h / d2, h)} = <b>${FR(z, h)}</b> = ${Math.floor(z / h)}${z % h ? FR(z % h, h) : ''}`, 'Ganze und Brüche getrennt addieren – oder alles in unechte Brüche umwandeln.'); },
() => { const [[n1, d1], [n2, d2]] = pick([[[1, 4], [2, 5]], [[1, 3], [1, 4]], [[2, 7], [1, 2]], [[1, 5], [3, 10]], [[1, 6], [1, 3]]]), N0 = lcm(d1, d2) * R(1, 2) * (lcm(d1, d2) < 14 ? 2 : 1), a = N0 * n1 / d1, b = N0 * n2 / d2, r = N0 - a - b;
  return T(`In einer Klasse sind ${N0} Kinder. ${F(n1, d1)} kommt mit dem Bus, ${F(n2, d2)} mit dem Rad, der Rest zu Fuß. Wie viele Kinder kommen zu Fuß, und welcher Anteil ist das?`, [A.num(r, { l: 'Anzahl' }), A.frac(r, N0, { l: 'Anteil', red: true, ph: 'Bruch' })], `Bus: ${N0} : ${d1} · ${n1} = ${a}. Rad: ${N0} : ${d2} · ${n2} = ${b}. Zu Fuß: ${N0} − ${a} − ${b} = <b>${r}</b>. Anteil: ${F(r, N0)} = <b>${FR(r, N0)}</b>`, 'Berechne zuerst, wie viele Kinder Bus und Rad nehmen.'); },
() => { const [a, b] = fracPair(); const d = b + 1, c = Math.ceil(a * d / b + .0001); const lo = Math.min(a / b, c / d), hi = Math.max(a / b, c / d);
  if (hi - lo < 1e-9) return M[1].gens[3][1]();
  const m = (lo + hi) / 2; return T(`Gib einen Bruch an, der zwischen ${lo === a / b ? F(a, b) : F(c, d)} und ${hi === a / b ? F(a, b) : F(c, d)} liegt.`, [{ t: 'between', lo, hi, ph: 'z. B. 5/12' }], `Beide Brüche auf einen gemeinsamen, großen Nenner erweitern (z. B. ${2 * b * d}): ${FR(Math.round(lo * 2 * b * d), 2 * b * d)} und ${FR(Math.round(hi * 2 * b * d), 2 * b * d)}. Dazwischen liegt z. B. die Mitte ≈ ${N(m)}. Zwischen zwei Brüchen liegen immer unendlich viele weitere (Dichtheit).`, 'Erweitere beide Brüche auf einen gemeinsamen, großen Nenner.'); },
() => { const ok = pick([3, 6, 7, 9, 11, 12, 15]), opts = [[R(1, 2), 2], [R(1, 3), 4], [R(1, 4), 5], [R(1, 7), 8], [R(1, 19), 20], [R(1, 24), 25]].map(([n, d]) => red(n, d)).filter(([n, d], i, arr) => d > 1 && arr.findIndex(([x, y]) => x === n && y === d) === i);
  let pn = R(1, ok - 1); while (gcd(pn, ok) !== 1) pn = R(1, ok - 1);
  const ch = shuffle(opts).slice(0, 3); const all = shuffle([...ch, [pn, ok]]); const v = all.findIndex(([n, d]) => d === ok);
  return T('Welcher Bruch ergibt einen <b>periodischen</b> Dezimalbruch?', A.ch(all.map(([n, d]) => F(n, d)), v), `Ein vollständig gekürzter Bruch ist nur dann ein endlicher Dezimalbruch, wenn der Nenner nur die Primfaktoren 2 und 5 hat. ${ok} = ${pf(ok)} enthält einen anderen Primfaktor → ${F(pn, ok)} = ${N(pn / ok, 6)}…`, 'Zerlege die Nenner in Primfaktoren.'); },
() => { const [a, b] = fracPair(), [c, d] = fracPair(), [e, f] = fracPair(), h = lcm(b, d), z = a * h / b + c * h / d;
  return T(`Berechne: (${F(a, b)} + ${F(c, d)}) · ${F(e, f)}`, [A.frac(z * e, h * f, { red: true })], `Klammer zuerst: ${F(a * h / b, h)} + ${F(c * h / d, h)} = ${F(z, h)}. Dann ${F(z, h)} · ${F(e, f)} = ${F(z * e, h * f)} = <b>${FR(z * e, h * f)}</b>`, 'Erst die Klammer, dann multiplizieren.'); },
] } });

/* ---------- Größen und Einheiten ---------- */
const UN = {
  Länge: [['mm', 1], ['cm', 10], ['dm', 100], ['m', 1000], ['km', 1e6]],
  Masse: [['mg', 1], ['g', 1e3], ['kg', 1e6], ['t', 1e9]],
  Zeit: [['s', 1], ['min', 60], ['h', 3600], ['d', 86400]],
  Fläche: [['mm²', 1], ['cm²', 100], ['dm²', 1e4], ['m²', 1e6], ['a', 1e8], ['ha', 1e10], ['km²', 1e12]],
  Volumen: [['mm³', 1], ['cm³', 1e3], ['ml', 1e3], ['dm³', 1e6], ['l', 1e6], ['m³', 1e9]],
};
const conv = (kinds, steps) => () => { for (let t = 0; t < 50; t++) {
  const k = pick(kinds), U = UN[k], i = R(0, U.length - 1); let j = i + pick([-1, 1]) * R(1, steps); if (j < 0 || j >= U.length || U[i][1] === U[j][1]) continue;
  const x = R(1, 999) / pick([1, 10, 100]), y = x * U[i][1] / U[j][1]; if (Math.abs(y * 1e4 - Math.round(y * 1e4)) > 1e-6 || y > 1e7) continue;
  return T(`Wandle um: ${N(x)} ${U[i][0]} = ? ${U[j][0]}`, [A.num(y, { u: U[j][0] })], `Umrechnungszahl: 1 ${U[Math.max(i, j)][0]} = ${N(U[Math.max(i, j)][1] / U[Math.min(i, j)][1])} ${U[Math.min(i, j)][0]}. ${i > j ? 'In die kleinere Einheit → multiplizieren' : 'In die größere Einheit → dividieren'}: <b>${N(y)} ${U[j][0]}</b>`, k === 'Fläche' ? 'Bei Flächen ist die Umrechnungszahl 100 (Ar und Hektar mitzählen!).' : k === 'Volumen' ? 'Bei Volumen ist die Umrechnungszahl 1000. 1 l = 1 dm³, 1 ml = 1 cm³.' : k === 'Zeit' ? '1 h = 60 min, 1 min = 60 s, 1 d = 24 h.' : 'Bei Längen ist die Umrechnungszahl 10 (km → m: 1000).'); } };
M.push({ id: 'groessen', grade: '5/6', short: 'Größen', title: 'Größen und Einheiten', area: 'Zahlen und Größen', ks: 'Größen', needs: ['brueche', 'groessen-gs'],
sum: `
<h3>Einheiten und Umrechnungszahlen</h3>
<table class="t">
<tr><td>Länge</td><td>km —1000→ m —10→ dm —10→ cm —10→ mm</td></tr>
<tr><td>Masse</td><td>t —1000→ kg —1000→ g —1000→ mg</td></tr>
<tr><td>Zeit</td><td>1 d = 24 h, 1 h = 60 min, 1 min = 60 s</td></tr>
<tr><td>Fläche</td><td>km² —100→ ha —100→ a —100→ m² —100→ dm² —100→ cm² —100→ mm²</td></tr>
<tr><td>Volumen</td><td>m³ —1000→ dm³ —1000→ cm³ —1000→ mm³</td></tr></table>
<div class="merk"><b>1 l = 1 dm³; 1 ml = 1 cm³; 1 m³ = 1000 l.</b> Von groß nach klein multiplizieren, von klein nach groß dividieren.</div>
<div class="bsp">3,5 km = 3500 m; 2,5 h = 150 min; 4 ha = 40 000 m²; 0,75 l = 750 ml</div>
<h3>Maßstab</h3>
<p>Maßstab 1 : 25 000 heißt: 1 cm auf der Karte sind 25 000 cm = 250 m in Wirklichkeit.</p>
<div class="bsp">4,2 cm auf der Karte · 25 000 = 105 000 cm = 1,05 km</div>
<div class="fehl"><b>Typische Fehler:</b> bei Flächen nur mit 10 statt 100 umrechnen · Uhrzeiten wie Dezimalzahlen behandeln (1,5 h sind 90 min, nicht 150 min).</div>`,
gens: {
1: [conv(['Länge', 'Masse'], 1), conv(['Länge', 'Masse', 'Zeit'], 1), () => { const h = R(1, 4), q = pick([0.25, 0.5, 0.75]); return T(`Wie viele Minuten sind ${N(h + q)} h?`, [A.num((h + q) * 60, { u: 'min' })], `${N(h + q)} h = ${h} h + ${N(q)} h = ${h * 60} min + ${q * 60} min = <b>${(h + q) * 60} min</b>`, '1 h = 60 min; 0,5 h = 30 min.'); }],
2: [conv(['Fläche'], 2), conv(['Volumen'], 2), () => { const m = pick([10000, 25000, 50000, 100000]), c = R(12, 95) / 10, km = c * m / 100000;
  return T(`Eine Karte hat den Maßstab 1 : ${N(m)}. Zwei Orte sind auf der Karte ${N(c)} cm voneinander entfernt. Wie weit ist das in Wirklichkeit?`, [A.num(km, { u: 'km' })], `${N(c)} cm · ${N(m)} = ${N(c * m)} cm = ${N(c * m / 100)} m = <b>${N(km)} km</b>`, 'Multipliziere mit der Maßstabszahl und rechne dann cm in km um (1 km = 100 000 cm).'); }],
3: [
() => { const a = R(1, 4), b = R(10, 95), c = R(11, 39) / 10, d = R(15, 95); const v = a + b / 100 + c + d / 100;
  return T(`Berechne und gib in Metern an: ${a} m ${b} cm + ${N(c)} m + ${d} cm`, [A.num(v, { u: 'm' })], `Alles in m: ${N(a + b / 100)} m + ${N(c)} m + ${N(d / 100)} m = <b>${N(v)} m</b>`, 'Wandle zuerst alles in dieselbe Einheit um.'); },
() => { const s = R(6 * 60, 10 * 60), dur = R(70, 320), e = s + dur;
  return T(`Ein Zug fährt um ${clock(s)} Uhr ab und kommt um ${clock(e)} Uhr an. Wie lange dauert die Fahrt in Minuten?`, [A.num(dur, { u: 'min' })], `Von ${clock(s)} Uhr bis ${clock(s + Math.floor(dur / 60) * 60)} Uhr sind es ${Math.floor(dur / 60)} h, dann noch ${dur % 60} min bis ${clock(e)} Uhr. ${Math.floor(dur / 60)} · 60 + ${dur % 60} = <b>${dur} min</b>`, 'Rechne in Schritten: bis zur vollen Stunde, ganze Stunden, Rest.'); },
() => { const km = R(2, 9), cm = pick([8, 10, 12, 16, 20]), m = km * 100000 / cm;
  return Number.isInteger(m) ? T(`Eine Strecke von ${km} km ist auf einer Karte ${cm} cm lang. Welchen Maßstab hat die Karte? Gib die Zahl x in 1 : x an.`, [A.num(m, { l: '1 :' })], `${km} km = ${N(km * 100000)} cm. ${N(km * 100000)} : ${cm} = ${N(m)} → Maßstab <b>1 : ${N(m)}</b>`, 'Wandle beide Längen in cm um und teile.') : M[2].gens[3][0](); },
] } });

/* ---------- Gleichungen Klasse 5/6 ---------- */
M.push({ id: 'gleichungen-56', grade: '5/6', short: 'Gleichungen 5/6', title: 'Gleichungen inhaltlich lösen', area: 'Zahlen und Größen', ks: 'Gleichungen und Ungleichungen', needs: ['teilbarkeit'],
sum: `
<h3>Begriffe</h3>
<p>Eine <b>Variable</b> (z. B. x) ist ein Platzhalter für eine Zahl. Eine <b>Gleichung</b> enthält ein Gleichheitszeichen, eine Ungleichung &lt; oder &gt;. Eine <b>Lösung</b> macht die Gleichung zu einer wahren Aussage.</p>
<h3>Lösen mit Umkehroperationen</h3>
<div class="merk">Rückwärts rechnen: + wird zu −, · wird zu : (und umgekehrt). Immer mit der <b>Probe</b> kontrollieren: Lösung einsetzen.</div>
<table class="t"><tr><td>x + 7 = 15</td><td>x = 15 − 7 = 8</td></tr><tr><td>4 · x = 36</td><td>x = 36 : 4 = 9</td></tr><tr><td>3 · x + 5 = 26</td><td>3 · x = 21 → x = 7</td></tr><tr><td>2 · (x + 4) = 18</td><td>x + 4 = 9 → x = 5</td></tr><tr><td>x : 6 = 7</td><td>x = 7 · 6 = 42</td></tr></table>
<div class="bsp">Probe für 3 · x + 5 = 26 mit x = 7: 3 · 7 + 5 = 26 ✓</div>
<div class="fehl"><b>Typischer Fehler:</b> bei 3 · x + 5 = 26 zuerst durch 3 teilen. Die zuletzt ausgeführte Rechnung (+ 5) wird zuerst rückgängig gemacht.</div>`,
gens: {
1: [
() => { const x = R(2, 60), a = R(2, 40); return pick([
  T(`Löse: x + ${a} = ${x + a}`, [A.num(x, { l: 'x =' })], `x = ${x + a} − ${a} = <b>${x}</b>. Probe: ${x} + ${a} = ${x + a} ✓`, 'Umkehroperation von + ist −.'),
  T(`Löse: x − ${a} = ${x}`, [A.num(x + a, { l: 'x =' })], `x = ${x} + ${a} = <b>${x + a}</b>`, 'Umkehroperation von − ist +.')]); },
() => { const x = R(2, 15), a = R(2, 12); return pick([
  T(`Löse: ${a} · x = ${a * x}`, [A.num(x, { l: 'x =' })], `x = ${a * x} : ${a} = <b>${x}</b>`, 'Umkehroperation von · ist :.'),
  T(`Löse: x : ${a} = ${x}`, [A.num(a * x, { l: 'x =' })], `x = ${x} · ${a} = <b>${a * x}</b>`, 'Umkehroperation von : ist ·.')]); },
],
2: [
() => { const x = R(1, 15), a = R(2, 9), b = R(1, 30); return T(`Löse: ${a} · x + ${b} = ${a * x + b}`, [A.num(x, { l: 'x =' })], `Zuerst − ${b}: ${a} · x = ${a * x}. Dann : ${a}: x = <b>${x}</b>. Probe: ${a} · ${x} + ${b} = ${a * x + b} ✓`, 'Mache zuerst das + rückgängig, dann das ·.'); },
() => { const x = R(1, 12), a = R(2, 9), b = R(1, 12); return T(`Löse: ${a} · (x + ${b}) = ${a * (x + b)}`, [A.num(x, { l: 'x =' })], `Zuerst : ${a}: x + ${b} = ${x + b}. Dann − ${b}: x = <b>${x}</b>`, 'Teile zuerst durch den Faktor vor der Klammer.'); },
() => { const q = R(2, 12), a = R(2, 9), b = R(1, 20), x = q * a; return T(`Löse: x : ${a} − ${b} = ${q - b}`, [A.num(x, { l: 'x =' })], `Zuerst + ${b}: x : ${a} = ${q}. Dann · ${a}: x = <b>${x}</b>`, 'Mache zuerst das − rückgängig.'); },
],
3: [
() => { const x = R(2, 20), a = R(2, 9), b = R(2, 30); return T(`Ich denke mir eine Zahl, multipliziere sie mit ${a} und addiere ${b}. Ich erhalte ${a * x + b}. Wie heißt die Zahl?`, [A.num(x)], `Gleichung: ${a} · x + ${b} = ${a * x + b} → ${a} · x = ${a * x} → x = <b>${x}</b>`, 'Stelle eine Gleichung auf und rechne rückwärts.'); },
() => { const x = R(2, 20), a = R(2, 15), k = R(2, 5); return T(`Wenn ich zu einer Zahl ${a} addiere und das Ergebnis mit ${k} multipliziere, erhalte ich ${(x + a) * k}. Wie heißt die Zahl?`, [A.num(x)], `Gleichung: (x + ${a}) · ${k} = ${(x + a) * k} → x + ${a} = ${x + a} → x = <b>${x}</b>`, 'Achte auf die Klammer: Erst wird addiert, dann multipliziert.'); },
() => { const a = R(2, 6), b = R(1, 9), c = R(15, 50), mx = Math.ceil((c - b) / a) - 1; return T(`Welche ist die größte natürliche Zahl x, für die gilt: ${a} · x + ${b} &lt; ${c}?`, [A.num(mx, { l: 'x =' })], `${a} · x + ${b} &lt; ${c} → ${a} · x &lt; ${c - b} → x &lt; ${N((c - b) / a, 2)}. Größte natürliche Zahl: <b>${mx}</b>. Probe: ${a} · ${mx} + ${b} = ${a * mx + b} &lt; ${c} ✓, aber ${a} · ${mx + 1} + ${b} = ${a * (mx + 1) + b} nicht.`, 'Löse zuerst die Gleichung ' + a + ' · x + ' + b + ' = ' + c + ' und überlege dann.'); },
] } });

/* ---------- Winkel ---------- */
M.push({ id: 'winkel', grade: '5/6', short: 'Winkel', title: 'Geometrische Grundbegriffe und Winkel', area: 'Raum und Form', ks: 'Geometrische Grundbegriffe und Abbildungen · Winkelbeziehungen', needs: ['formen'],
sum: `
<h3>Grundbegriffe</h3>
<p><b>Strecke</b> AB: zwei Endpunkte. <b>Strahl</b>: ein Anfangspunkt. <b>Gerade</b>: unbegrenzt. g ∥ h: parallel. g ⊥ h: senkrecht. Der <b>Abstand</b> eines Punktes von einer Geraden wird auf dem Lot gemessen.</p>
<h3>Winkelarten</h3>
<table class="t"><tr><td>spitz</td><td>0° &lt; α &lt; 90°</td></tr><tr><td>recht</td><td>α = 90°</td></tr><tr><td>stumpf</td><td>90° &lt; α &lt; 180°</td></tr><tr><td>gestreckt</td><td>α = 180°</td></tr><tr><td>überstumpf</td><td>180° &lt; α &lt; 360°</td></tr><tr><td>Vollwinkel</td><td>α = 360°</td></tr></table>
<h3>Winkel an Geradenkreuzungen</h3>
<div class="merk"><b>Nebenwinkel</b> ergänzen sich zu 180°. <b>Scheitelwinkel</b> sind gleich groß. An geschnittenen <b>Parallelen</b> sind <b>Stufenwinkel</b> (gleiche Lage) und <b>Wechselwinkel</b> (über Kreuz) gleich groß.</div>
${fig.cross(62, { α: 'on', β: '', γ: '', δ: '' })}
<p class="cap">α und γ sind Scheitelwinkel, α und β Nebenwinkel. Ist α = 62°, dann β = 118°, γ = 62°, δ = 118°.</p>
<h3>Abbildungen</h3>
<p><b>Achsenspiegelung</b>: Bildpunkt liegt auf dem Lot zur Spiegelachse, gleich weit entfernt. <b>Verschiebung</b>: alle Punkte um denselben Pfeil. <b>Drehung</b>: um ein Zentrum mit festem Winkel. Original und Bild sind deckungsgleich (kongruent).</p>
<div class="fehl"><b>Typischer Fehler:</b> Stufen- und Wechselwinkel sind nur an <b>parallelen</b> Geraden gleich groß.</div>`,
gens: {
1: [
() => { const [a, k] = pick([[R(5, 85), 0], [90, 1], [R(95, 175), 2], [180, 3], [R(185, 355), 4]]); return T(`Welche Winkelart ist ein Winkel von ${a}°?`, A.ch(['spitz', 'recht', 'stumpf', 'gestreckt', 'überstumpf'], k), `${a}° liegt ${['zwischen 0° und 90°', 'genau bei 90°', 'zwischen 90° und 180°', 'genau bei 180°', 'zwischen 180° und 360°'][k]} → <b>${['spitz', 'recht', 'stumpf', 'gestreckt', 'überstumpf'][k]}</b>`, 'Vergleiche mit 90°, 180° und 360°.'); },
() => { const a = R(25, 80); return T(`Zwei Geraden schneiden sich. α = ${a}°. Wie groß ist β?`, [A.num(180 - a, { u: '°' })], `α und β sind Nebenwinkel: β = 180° − ${a}° = <b>${180 - a}°</b>`, 'Nebenwinkel ergänzen sich zu 180°.', fig.cross(a, { α: 'on', β: '' })); },
() => { const a = R(25, 80); return T(`Zwei Geraden schneiden sich. α = ${a}°. Wie groß ist γ?`, [A.num(a, { u: '°' })], `α und γ sind Scheitelwinkel, also gleich groß: γ = <b>${a}°</b>`, 'Gegenüberliegende Winkel an einer Kreuzung heißen Scheitelwinkel.', fig.cross(a, { α: 'on', γ: '' })); },
() => { const m = pick([5, 10, 15, 20, 25, 30, 40, 45, 50]); return T(`Um wie viel Grad dreht sich der Minutenzeiger einer Uhr in ${m} Minuten?`, [A.num(6 * m, { u: '°' })], `In 60 min dreht er sich um 360°, also in 1 min um 6°. ${m} · 6° = <b>${6 * m}°</b>`, 'Eine volle Stunde ist eine volle Drehung (360°).'); },
],
2: [
() => { const a = R(25, 80); return T(`Zwei Geraden schneiden sich, α = ${a}°. Berechne β, γ und δ.`, [A.num(180 - a, { l: 'β', u: '°' }), A.num(a, { l: 'γ', u: '°' }), A.num(180 - a, { l: 'δ', u: '°' })], `β = 180° − ${a}° = ${180 - a}° (Nebenwinkel). γ = α = ${a}° (Scheitelwinkel). δ = β = ${180 - a}° (Scheitelwinkel zu β).`, 'Nutze Neben- und Scheitelwinkel.', fig.cross(a, { α: 'on', β: '', γ: '', δ: '' })); },
() => { const a = R(40, 78), pos = pick(['ur', 'll']), v = a; const nm = pos === 'ur' ? 'Stufenwinkel' : 'Wechselwinkel';
  return T(`g ist parallel zu h, α = ${a}°. Wie groß ist β?`, [A.num(v, { u: '°' })], `β ist ${nm} zu α an parallelen Geraden, also gleich groß: β = <b>${v}°</b>`, 'Stufenwinkel: gleiche Lage. Wechselwinkel: über Kreuz.', fig.par(a, pos)); },
() => { const d = 2 * R(5, 50); return T(`Ein Winkel ist um ${d}° größer als sein Nebenwinkel. Wie groß sind die beiden Winkel?`, [A.num((180 + d) / 2, { l: 'größerer', u: '°' }), A.num((180 - d) / 2, { l: 'kleinerer', u: '°' })], `x + (x + ${d}°) = 180° → 2x = ${180 - d}° → x = ${(180 - d) / 2}°. Der andere: ${(180 + d) / 2}°.`, 'Beide zusammen ergeben 180°.'); },
],
3: [
() => { const h = R(1, 11), half = Math.random() < .5; const hh = 30 * h + (half ? 15 : 0), mm = half ? 180 : 0; let d = Math.abs(hh - mm); d = Math.min(d, 360 - d);
  return T(`Wie groß ist der kleinere Winkel zwischen Stunden- und Minutenzeiger um ${h}:${half ? '30' : '00'} Uhr?`, [A.num(d, { u: '°' })], `Der Stundenzeiger steht bei ${h} · 30°${half ? ' + 15° (halbe Stunde weiter)' : ''} = ${hh}°, der Minutenzeiger bei ${mm}°. Unterschied: ${Math.abs(hh - mm)}°${Math.abs(hh - mm) > 180 ? ', der kleinere Winkel ist 360° − ' + Math.abs(hh - mm) + '°' : ''} = <b>${d}°</b>`, 'Zwischen zwei Stundenzahlen liegen 30°. Um halb bewegt sich auch der Stundenzeiger um 15° weiter.'); },
() => { const a = R(40, 78), pos = pick(['ul', 'lr']);
  return T(`g ist parallel zu h, α = ${a}°. Wie groß ist β? Begründe für dich mit zwei Winkelsätzen.`, [A.num(180 - a, { u: '°' })], `Der Stufenwinkel zu α an h ist auch ${a}°. β ist dessen ${pos === 'ul' ? 'Nebenwinkel' : 'Scheitelwinkel des Nebenwinkels'}: β = 180° − ${a}° = <b>${180 - a}°</b>`, 'Gehe in zwei Schritten: erst Stufen- oder Wechselwinkel, dann Nebenwinkel.', fig.par(a, pos)); },
() => { const k = pick([2, 3, 4, 5]); return T(`Ein Winkel ist ${k === 2 ? 'doppelt' : k + '-mal'} so groß wie sein Nebenwinkel. Wie groß ist der kleinere Winkel?`, [A.num(180 / (k + 1), { u: '°' })], `x + ${k}x = 180° → ${k + 1}x = 180° → x = <b>${N(180 / (k + 1))}°</b>`, 'Nenne den kleineren Winkel x. Dann ist der andere ' + k + 'x.'); },
() => T('Warum sind Scheitelwinkel immer gleich groß?', A.ch(['Weil beide denselben Winkel zu 180° ergänzen (beide sind Nebenwinkel desselben Winkels).', 'Weil sie an parallelen Geraden liegen.', 'Weil man es mit dem Geodreieck nachmessen kann.', 'Weil alle Winkel an einer Kreuzung gleich groß sind.'], 0), 'α + β = 180° und γ + β = 180°. Also ist α = 180° − β = γ. Messen zeigt es nur für ein Beispiel, ein Beweis gilt immer.', 'Schau dir die Nebenwinkel an.'),
] } });

/* ---------- Dreiecke und Vierecke ---------- */
M.push({ id: 'dreiecke', grade: '5/6', short: 'Dreiecke & Vierecke', title: 'Dreiecke und Vierecke', area: 'Raum und Form', ks: 'Dreiecke · Vierecke', needs: ['winkel'],
sum: `
<h3>Winkelsummen</h3>
<div class="merk"><b>Innenwinkelsatz:</b> Im Dreieck ist α + β + γ = 180°, im Viereck ist die Summe 360°.</div>
<h3>Dreiecksarten</h3>
<p>Nach Winkeln: spitzwinklig (alle &lt; 90°), rechtwinklig (ein 90°-Winkel), stumpfwinklig (ein Winkel &gt; 90°). Nach Seiten: unregelmäßig, gleichschenklig (zwei gleich lange Schenkel, gleich große Basiswinkel), gleichseitig (alle Winkel 60°).</p>
<p><b>Dreiecksungleichung:</b> Zwei Seiten zusammen sind immer länger als die dritte. Der größten Seite liegt der größte Winkel gegenüber.</p>
<h3>Kongruenzsätze</h3>
<p>Ein Dreieck ist eindeutig festgelegt durch <b>SSS</b> (drei Seiten), <b>SWS</b> (zwei Seiten und der eingeschlossene Winkel), <b>WSW</b> (eine Seite und die beiden anliegenden Winkel) oder <b>SsW</b> (zwei Seiten und der Winkel, der der <i>größeren</i> Seite gegenüberliegt).</p>
<p>Besondere Linien: Mittelsenkrechten schneiden sich im Umkreismittelpunkt, Winkelhalbierende im Inkreismittelpunkt. Die Höhe steht senkrecht auf einer Seite.</p>
<h3>Flächeninhalte</h3>
<table class="t"><tr><td>Dreieck</td><td>A = ${F('g · h', 2)}</td></tr><tr><td>Parallelogramm</td><td>A = g · h</td></tr><tr><td>Trapez</td><td>A = ${F('a + c', 2)} · h</td></tr><tr><td>Raute, Drachenviereck</td><td>A = ${F('e · f', 2)} (Diagonalen)</td></tr></table>
<h3>Vierecke</h3>
<p>Quadrat ⊂ Rechteck ⊂ Parallelogramm ⊂ Trapez. Quadrat ⊂ Raute ⊂ Drachenviereck. Im Parallelogramm sind gegenüberliegende Winkel gleich groß, benachbarte ergänzen sich zu 180°.</p>
<div class="fehl"><b>Typische Fehler:</b> beim Dreieck das „: 2“ vergessen · als Höhe eine schräge Seite nehmen statt der senkrechten Höhe.</div>`,
gens: {
1: [
() => { const a = R(25, 90), b = R(20, 150 - a), c = 180 - a - b; return T(`In einem Dreieck ist α = ${a}° und β = ${b}°. Berechne γ.`, [A.num(c, { u: '°' })], `γ = 180° − ${a}° − ${b}° = <b>${c}°</b>`, 'Die Innenwinkel im Dreieck ergeben zusammen 180°.', fig.tri({ A: a + '°', B: b + '°', C: 'γ' })); },
() => { const k = R(0, 2), big = [R(20, 89), 90, R(91, 150)][k], a = R(10, 180 - big - 10), c = 180 - big - a; const ws = shuffle([big, a, c]);
  return T(`Ein Dreieck hat die Winkel ${ws.join('°, ')}°. Welche Art von Dreieck ist es?`, A.ch(['spitzwinklig', 'rechtwinklig', 'stumpfwinklig'], Math.max(...ws) < 90 ? 0 : Math.max(...ws) === 90 ? 1 : 2), `Der größte Winkel ist ${Math.max(...ws)}° → <b>${['spitzwinklig', 'rechtwinklig', 'stumpfwinklig'][Math.max(...ws) < 90 ? 0 : Math.max(...ws) === 90 ? 1 : 2]}</b>`, 'Entscheidend ist der größte Winkel.'); },
() => { const g = R(3, 14), h = R(2, 12); return T(`Ein Dreieck hat die Grundseite g = ${g} cm und die Höhe h = ${h} cm. Berechne den Flächeninhalt.`, [A.num(g * h / 2, { u: 'cm²' })], `A = ${F(`${g} cm · ${h} cm`, 2)} = <b>${N(g * h / 2)} cm²</b>`, 'A = g · h : 2'); },
() => { const a = R(60, 120), b = R(60, 120), c = R(50, 110), d = 360 - a - b - c; return d > 20 && d < 200 ? T(`Ein Viereck hat die Winkel α = ${a}°, β = ${b}° und γ = ${c}°. Berechne δ.`, [A.num(d, { u: '°' })], `δ = 360° − ${a}° − ${b}° − ${c}° = <b>${d}°</b>`, 'Im Viereck ergeben die Innenwinkel zusammen 360°.') : M[5].gens[1][0](); },
],
2: [
() => { if (Math.random() < .5) { const g = 2 * R(10, 70); return T(`In einem gleichschenkligen Dreieck ist der Winkel an der Spitze γ = ${g}°. Wie groß ist jeder Basiswinkel?`, [A.num((180 - g) / 2, { u: '°' })], `Die Basiswinkel sind gleich groß: (180° − ${g}°) : 2 = <b>${(180 - g) / 2}°</b>`, 'Basiswinkel sind gleich groß.'); }
  const b = R(20, 85); return T(`In einem gleichschenkligen Dreieck ist ein Basiswinkel ${b}° groß. Wie groß ist der Winkel an der Spitze?`, [A.num(180 - 2 * b, { u: '°' })], `γ = 180° − 2 · ${b}° = <b>${180 - 2 * b}°</b>`, 'Beide Basiswinkel sind gleich groß.'); },
() => { const a = R(2, 9), b = R(2, 9), ok = Math.random() < .5, c = ok ? R(Math.abs(a - b) + 1, a + b - 1) : pick([a + b, a + b + R(1, 4)]);
  return T(`Gibt es ein Dreieck mit den Seitenlängen ${a} cm, ${b} cm und ${c} cm?`, A.ch(['ja', 'nein'], ok ? 0 : 1), `Prüfe: Sind je zwei Seiten zusammen länger als die dritte? ${a} + ${b} = ${a + b} ${a + b > c ? '&gt;' : '≤'} ${c}. ${ok ? 'Alle Bedingungen erfüllt → <b>ja</b>.' : 'Nicht erfüllt → <b>nein</b>.'}`, 'Dreiecksungleichung.'); },
() => { const s = () => R(3, 9), w = () => R(30, 110); const c = pick([
  [`a = ${s()} cm, b = ${s()} cm, c = ${s()} cm`, 0], [`a = ${s()} cm, b = ${s()} cm, γ = ${w()}°`, 1], [`c = ${s()} cm, α = ${R(30, 70)}°, β = ${R(30, 70)}°`, 2], [`a = ${R(7, 9)} cm, b = ${R(3, 6)} cm, α = ${w()}°`, 3], [`a = ${R(3, 5)} cm, b = ${R(7, 9)} cm, α = ${R(20, 40)}°`, 4]]);
  return T(`Nach welchem Kongruenzsatz ist das Dreieck mit ${c[0]} eindeutig konstruierbar?`, A.ch(['SSS', 'SWS', 'WSW', 'SsW', 'nicht eindeutig'], c[1]), ['Drei Seiten gegeben → SSS.', 'γ liegt zwischen a und b (eingeschlossener Winkel) → SWS.', 'α und β liegen an c an → WSW.', 'α liegt a gegenüber, und a ist die größere Seite → SsW.', 'α liegt der <i>kleineren</i> Seite a gegenüber → es kann zwei verschiedene Dreiecke geben, nicht eindeutig.'][c[1]], 'Der Winkel γ liegt zwischen a und b, α liegt gegenüber von a.'); },
() => { const k = R(0, 2); if (k === 0) { const g = R(3, 12), h = R(2, 9); return T(`Ein Parallelogramm hat g = ${g} cm und h = ${h} cm. Berechne A.`, [A.num(g * h, { u: 'cm²' })], `A = g · h = <b>${g * h} cm²</b>`, 'A = g · h'); }
  if (k === 1) { const a = R(6, 14), c = R(2, a - 2), h = R(2, 8); return T(`Ein Trapez hat die parallelen Seiten a = ${a} cm und c = ${c} cm und die Höhe h = ${h} cm. Berechne A.`, [A.num((a + c) / 2 * h, { u: 'cm²' })], `A = ${F(`${a} + ${c}`, 2)} · ${h} = ${N((a + c) / 2)} · ${h} = <b>${N((a + c) / 2 * h)} cm²</b>`, 'Mittelwert der parallelen Seiten mal Höhe.'); }
  const e = R(3, 12), f = R(3, 12); return T(`Ein Drachenviereck hat die Diagonalen e = ${e} cm und f = ${f} cm. Berechne A.`, [A.num(e * f / 2, { u: 'cm²' })], `A = ${F(`${e} · ${f}`, 2)} = <b>${N(e * f / 2)} cm²</b>`, 'A = e · f : 2'); },
() => { const a = R(4, 7), b = R(3, 6), g = pick([40, 50, 60, 70, 80, 90]), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(g * Math.PI / 180));
  return T(`Konstruiere auf Papier ein Dreieck mit a = ${a} cm, b = ${b} cm und γ = ${g}° (SWS). Miss die Seite c.`, [A.num(Math.round(c * 10) / 10, { u: 'cm', tol: .2 })], `Zeichne b, trage in C den Winkel γ = ${g}° an, miss a ab. c ≈ <b>${N(c, 1)} cm</b> (Messungen bis ±2 mm gelten als richtig).`, 'Beginne mit einer Seite, trage am gemeinsamen Eckpunkt C den Winkel an.'); },
],
3: [
() => { const g = R(4, 15), h = R(3, 12), A0 = g * h / 2; return T(`Ein Dreieck hat den Flächeninhalt ${N(A0)} cm² und die Grundseite ${g} cm. Wie lang ist die Höhe?`, [A.num(h, { u: 'cm' })], `A = g · h : 2 → h = 2 · A : g = 2 · ${N(A0)} : ${g} = <b>${h} cm</b>`, 'Stelle die Flächenformel nach h um.'); },
() => { const a = R(40, 85); return T(`In einem Parallelogramm ist α = ${a}°. Berechne β, γ und δ.`, [A.num(180 - a, { l: 'β', u: '°' }), A.num(a, { l: 'γ', u: '°' }), A.num(180 - a, { l: 'δ', u: '°' })], `Benachbarte Winkel ergänzen sich zu 180°: β = δ = ${180 - a}°. Gegenüberliegende sind gleich: γ = α = ${a}°.`, 'Im Parallelogramm: gegenüber gleich, benachbart zusammen 180°.'); },
() => { for (;;) { const k = R(2, 3), d = 2 * R(1, 15), al = (180 - d) / (2 + k); if (Number.isInteger(al) && k * al < 170) return T(`In einem Dreieck ist β ${k === 2 ? 'doppelt' : 'dreimal'} so groß wie α, und γ ist ${d}° größer als α. Berechne α.`, [A.num(al, { u: '°' })], `α + ${k}α + (α + ${d}°) = 180° → ${k + 2}α = ${180 - d}° → α = <b>${al}°</b> (β = ${k * al}°, γ = ${al + d}°)`, 'Drücke alle Winkel durch α aus und nutze die Winkelsumme.'); } },
() => { const a = R(6, 12), b = R(4, 8), h = R(2, 5); return T(`Die Vorderseite eines Hauses besteht aus einem Rechteck (Breite ${a} m, Höhe ${b} m) und einem dreieckigen Giebel darauf (Höhe ${h} m). Wie groß ist die Fläche?`, [A.num(a * b + a * h / 2, { u: 'm²' })], `Rechteck: ${a} · ${b} = ${a * b} m². Giebel: ${a} · ${h} : 2 = ${N(a * h / 2)} m². Zusammen: <b>${N(a * b + a * h / 2)} m²</b>`, 'Zerlege die Figur in bekannte Teilflächen.'); },
() => { const L = [['genau ein Paar paralleler Seiten', 0], ['vier gleich lange Seiten, aber nicht unbedingt rechte Winkel', 1], ['Diagonalen, die sich halbieren, aber weder gleich lang noch senkrecht sein müssen', 2], ['gleich lange Diagonalen, die sich halbieren, aber nicht senkrecht aufeinander stehen müssen', 3], ['gleich lange Diagonalen, die sich halbieren und senkrecht aufeinander stehen', 4], ['zwei Paare gleich langer, benachbarter Seiten', 5]], o = ['Trapez', 'Raute', 'Parallelogramm', 'Rechteck', 'Quadrat', 'Drachenviereck'], [t, v] = pick(L);
  return T(`Welches Viereck hat im Allgemeinen ${t}?`, A.ch(o, v), `Das ist die typische Eigenschaft des <b>${o[v]}s</b>.`, 'Denke an das „Haus der Vierecke“.'); },
() => { const c = R(5, 8), a = R(35, 65), b = R(35, 65), g = 180 - a - b, s = c * Math.sin(a * Math.PI / 180) / Math.sin(g * Math.PI / 180);
  return T(`Konstruiere auf Papier ein Dreieck mit c = ${c} cm, α = ${a}° und β = ${b}° (WSW). Wie groß ist γ, und wie lang ist die Seite a?`, [A.num(g, { l: 'γ', u: '°' }), A.num(Math.round(s * 10) / 10, { l: 'a', u: 'cm', tol: .2 })], `γ = 180° − ${a}° − ${b}° = <b>${g}°</b> (berechnet, nicht gemessen). a ≈ <b>${N(s, 1)} cm</b> (±2 mm).`, 'Zeichne c, trage an A den Winkel α und an B den Winkel β an.'); },
] } });

/* ---------- Fläche und Volumen ---------- */
M.push({ id: 'flaechen', grade: '5/6', short: 'Fläche & Volumen', title: 'Umfang, Flächeninhalt und Volumen', area: 'Raum und Form', ks: 'Umfang, Flächeninhalt und Volumen', needs: ['groessen', 'formen'],
sum: `
<h3>Rechteck und Quadrat</h3>
<table class="t"><tr><td>Rechteck</td><td>u = 2a + 2b<br>A = a · b</td></tr><tr><td>Quadrat</td><td>u = 4a<br>A = a²</td></tr></table>
<div class="merk">Der <b>Umfang</b> ist die Länge des Randes (cm), der <b>Flächeninhalt</b> die Größe der Fläche (cm²). Vor dem Rechnen alle Längen in dieselbe Einheit umrechnen!</div>
<h3>Quader und Würfel</h3>
<table class="t"><tr><td>Quader</td><td>V = a · b · c<br>A<sub>O</sub> = 2 · (ab + ac + bc)</td></tr><tr><td>Würfel</td><td>V = a³<br>A<sub>O</sub> = 6a²</td></tr></table>
<div class="bsp">Quader 5 cm × 3 cm × 2 cm: V = 30 cm³, A<sub>O</sub> = 2 · (15 + 10 + 6) = 62 cm²</div>
<p>Ein Quader hat 6 Flächen, 12 Kanten und 8 Ecken. Das <b>Netz</b> ist die aufgeklappte Oberfläche, das <b>Schrägbild</b> zeichnet nach hinten laufende Kanten unter 45° und halb so lang.</p>
<div class="fehl"><b>Typische Fehler:</b> Umfang und Fläche verwechseln · bei Liter an 1 dm³ = 1 l denken, nicht 1 m³ = 1 l.</div>`,
gens: {
1: [
() => { const a = R(3, 15), b = R(2, 12); return T(`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Berechne Umfang und Flächeninhalt.`, [A.num(2 * a + 2 * b, { l: 'u', u: 'cm' }), A.num(a * b, { l: 'A', u: 'cm²' })], `u = 2 · ${a} + 2 · ${b} = <b>${2 * a + 2 * b} cm</b>. A = ${a} · ${b} = <b>${a * b} cm²</b>`, 'u = 2a + 2b, A = a · b'); },
() => { const a = R(2, 12); return T(`Ein Würfel hat die Kantenlänge ${a} cm. Berechne sein Volumen.`, [A.num(a ** 3, { u: 'cm³' })], `V = a³ = ${a} · ${a} · ${a} = <b>${a ** 3} cm³</b>`, 'V = a · a · a'); },
() => { const a = R(3, 20); return T(`Ein Quadrat hat die Seitenlänge ${a} m. Berechne den Flächeninhalt.`, [A.num(a * a, { u: 'm²' })], `A = ${a} · ${a} = <b>${a * a} m²</b>`, 'A = a · a'); },
],
2: [
() => { const a = R(2, 10), b = R(2, 8), c = R(2, 6); return T(`Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Berechne Volumen und Oberflächeninhalt.`, [A.num(a * b * c, { l: 'V', u: 'cm³' }), A.num(2 * (a * b + a * c + b * c), { l: 'A<sub>O</sub>', u: 'cm²' })], `V = ${a} · ${b} · ${c} = <b>${a * b * c} cm³</b>. A<sub>O</sub> = 2 · (${a * b} + ${a * c} + ${b * c}) = <b>${2 * (a * b + a * c + b * c)} cm²</b>`, 'Ein Quader hat drei Paare gleicher Flächen.'); },
() => { const a = R(3, 15), b = R(2, 12); return T(`Ein Rechteck hat den Flächeninhalt ${a * b} cm² und ist ${a} cm lang. Wie breit ist es, und wie groß ist sein Umfang?`, [A.num(b, { l: 'b', u: 'cm' }), A.num(2 * a + 2 * b, { l: 'u', u: 'cm' })], `b = A : a = ${a * b} : ${a} = <b>${b} cm</b>. u = 2 · ${a} + 2 · ${b} = <b>${2 * (a + b)} cm</b>`, 'Rechne rückwärts: b = A : a'); },
() => { const a = R(2, 9), b = R(20, 90); return T(`Ein Rechteck ist ${a} m lang und ${b} cm breit. Berechne den Flächeninhalt in m².`, [A.num(a * b / 100, { u: 'm²' })], `${b} cm = ${N(b / 100)} m. A = ${a} · ${N(b / 100)} = <b>${N(a * b / 100)} m²</b>`, 'Zuerst gleiche Einheiten!'); },
],
3: [
() => { const l = R(5, 12), b = R(3, 6), t = R(12, 20) / 10, v = l * b * t; return T(`Ein Pool ist ${l} m lang, ${b} m breit und ${N(t)} m tief. Wie viele Liter Wasser passen hinein?`, [A.num(v * 1000, { u: 'l' })], `V = ${l} · ${b} · ${N(t)} = ${N(v)} m³. 1 m³ = 1000 l → <b>${N(v * 1000)} l</b>`, '1 m³ = 1000 l'); },
() => { const a = R(2, 10); return T(`Ein Würfel hat das Volumen ${a ** 3} cm³. Wie lang ist eine Kante, und wie groß ist die Oberfläche?`, [A.num(a, { l: 'a', u: 'cm' }), A.num(6 * a * a, { l: 'A<sub>O</sub>', u: 'cm²' })], `Welche Zahl hoch 3 ergibt ${a ** 3}? a = <b>${a} cm</b>. A<sub>O</sub> = 6 · ${a}² = <b>${6 * a * a} cm²</b>`, 'Probiere: 2³ = 8, 3³ = 27, 4³ = 64 …'); },
() => { const W = R(8, 14), H = R(6, 10), w = R(2, W - 3), h = R(2, H - 3); return T(`Aus einem Rechteck (${W} cm × ${H} cm) wird an einer Ecke ein Rechteck (${w} cm × ${h} cm) herausgeschnitten. Es entsteht ein L. Berechne Flächeninhalt und Umfang des L.`, [A.num(W * H - w * h, { l: 'A', u: 'cm²' }), A.num(2 * (W + H), { l: 'u', u: 'cm' })], `A = ${W * H} − ${w * h} = <b>${W * H - w * h} cm²</b>. Umfang: Die zwei inneren Kanten des L sind genauso lang wie die fehlenden Außenstücke, also bleibt u = 2 · (${W} + ${H}) = <b>${2 * (W + H)} cm</b>.`, 'Für den Umfang: Verschiebe die inneren Kanten gedanklich nach außen.'); },
() => { const a = R(2, 9), b = R(2, 9), c = R(2, 9); return T(`Aus Draht soll das Kantenmodell eines Quaders (${a} cm × ${b} cm × ${c} cm) gebaut werden. Wie viel Draht braucht man?`, [A.num(4 * (a + b + c), { u: 'cm' })], `Jede Kantenlänge kommt 4-mal vor: 4 · (${a} + ${b} + ${c}) = <b>${4 * (a + b + c)} cm</b>`, 'Ein Quader hat 12 Kanten.'); },
] } });

/* ---------- Zuordnungen ---------- */
M.push({ id: 'zuordnungen', grade: '5/6', short: 'Zuordnungen', title: 'Zuordnungen und Dreisatz', area: 'Zuordnungen und Funktionen', ks: 'Zuordnungen, direkte und indirekte Proportionalität', needs: ['brueche'],
sum: `
<h3>Proportional und antiproportional</h3>
<table class="t"><tr><th></th><th>proportional (y ~ x)</th><th>antiproportional (y ~ ${F(1, 'x')})</th></tr>
<tr><td>Regel</td><td>doppelt so viel → doppelt so viel</td><td>doppelt so viel → halb so viel</td></tr>
<tr><td>Kennzeichen</td><td>Quotient y : x ist immer gleich (Proportionalitätsfaktor k)</td><td>Produkt x · y ist immer gleich</td></tr>
<tr><td>Graph</td><td>Halbgerade durch den Ursprung</td><td>Hyperbel</td></tr></table>
<h3>Dreisatz</h3>
<div class="merk">1. Satz: bekannte Angabe. 2. Satz: auf <b>eine</b> Einheit schließen. 3. Satz: auf die gesuchte Menge schließen.</div>
<div class="bsp">Proportional: 3 Hefte kosten 4,50 € → 1 Heft 1,50 € → 7 Hefte 10,50 €<br>Antiproportional: 6 Helfer brauchen 10 Tage → 1 Helfer 60 Tage → 4 Helfer 15 Tage</div>
<div class="fehl"><b>Typischer Fehler:</b> Nicht jede Zuordnung ist proportional! Taxi mit Grundgebühr oder Alter → Körpergröße sind weder proportional noch antiproportional.</div>`,
gens: {
1: [
() => { const n = R(2, 6), p = R(35, 290) / 100; let m; do m = R(2, 12); while (m === n); return T(`${n} Hefte kosten ${N(n * p, 2)} €. Wie viel kosten ${m} Hefte?`, [A.num(m * p, { u: '€', tol: .005 })], `${n} Hefte: ${N(n * p, 2)} €<br>1 Heft: ${N(n * p, 2)} € : ${n} = ${N(p, 2)} €<br>${m} Hefte: ${N(p, 2)} € · ${m} = <b>${N(m * p, 2)} €</b>`, 'Rechne zuerst den Preis für ein Heft aus.'); },
() => { const L = [['Anzahl Brötchen → Preis', 0], ['Fahrzeit → Strecke bei gleichbleibender Geschwindigkeit', 0], ['Liter Benzin → Preis', 0], ['Anzahl Personen → Anteil an einer Pizza', 1], ['Geschwindigkeit → Fahrzeit für eine feste Strecke', 1], ['Anzahl Pumpen → Zeit zum Leeren eines Beckens', 1], ['Alter eines Kindes → Körpergröße', 2], ['Taxifahrt mit Grundgebühr: Strecke → Preis', 2], ['Uhrzeit → Temperatur', 2]], [t, v] = pick(L);
  return T(`Wie ist diese Zuordnung? <b>${t}</b>`, A.ch(['proportional', 'antiproportional', 'weder noch'], v), ['Doppelte Menge → doppelter Wert: <b>proportional</b>.', 'Doppelte Menge → halber Wert: <b>antiproportional</b>.', 'Keine der beiden Regeln gilt immer: <b>weder noch</b>.'][v], 'Was passiert, wenn du die erste Größe verdoppelst?'); },
],
2: [
() => { const a = R(2, 8), d = R(3, 15) * 2, b = pick([1, 2, 3, 4, 5, 6, 8].filter(x => x !== a && a * d % x === 0)) || 2;
  return T(`${a} Helfer brauchen ${d} Stunden, um einen Saal zu schmücken. Wie lange brauchen ${b} Helfer (gleiches Tempo)?`, [A.num(a * d / b, { u: 'h' })], `Antiproportional: ${a} · ${d} h = ${a * d} h Arbeit. ${a * d} : ${b} = <b>${N(a * d / b)} h</b>`, 'Mehr Helfer → weniger Zeit. Rechne die Arbeit für einen Helfer aus.'); },
() => { const k = R(2, 9) * pick([1, 0.5, 1.5]), xs = [R(1, 4), R(5, 8), R(9, 12)]; const i = R(0, 2);
  return T(`Die Zuordnung ist proportional. Ergänze den fehlenden Wert.<table class="t sm"><tr><td>x</td>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><td>y</td>${xs.map((x, j) => `<td>${j === i ? '?' : N(k * x)}</td>`).join('')}</tr></table>`, [A.num(k * xs[i])], `Proportionalitätsfaktor k = y : x = ${N(k)}. Gesucht: ${xs[i]} · ${N(k)} = <b>${N(k * xs[i])}</b>`, 'Berechne y : x für ein bekanntes Paar.'); },
() => { const p = pick([12, 24, 36, 48, 60, 72]), xs = [2, 3, 4, 6].filter(x => p % x === 0), x = pick(xs.slice(1)); return T(`Die Zuordnung ist antiproportional. Bei x = 2 ist y = ${p / 2}. Wie groß ist y bei x = ${x}?`, [A.num(p / x)], `Produkt: 2 · ${p / 2} = ${p}. y = ${p} : ${x} = <b>${p / x}</b>`, 'Bei antiproportionalen Zuordnungen ist x · y konstant.'); },
],
3: [
() => { const v = R(50, 80) / 10, s = R(25, 60) * 10, pr = R(165, 199) / 100, l = v * s / 100; return T(`Ein Auto verbraucht ${N(v)} l Benzin auf 100 km. Wie viel braucht es für ${s} km, und was kostet das bei ${N(pr, 2)} € pro Liter?`, [A.num(l, { l: 'Benzin', u: 'l' }), A.num(l * pr, { l: 'Kosten', u: '€', tol: .01 })], `${s} km sind ${N(s / 100)}-mal 100 km: ${N(s / 100)} · ${N(v)} l = <b>${N(l)} l</b>. Kosten: ${N(l)} · ${N(pr, 2)} € ≈ <b>${N(l * pr, 2)} €</b>`, 'Erst den Verbrauch, dann den Preis.'); },
() => { const p = R(2, 6) * 2, g = R(4, 10) * 25, q = R(3, 9); return T(`Für einen Kuchen für ${p} Personen braucht man ${g} g Mehl. Wie viel Mehl braucht man für ${q} Personen? Runde auf ganze Gramm.`, [A.num(Math.round(g * q / p), { u: 'g', tol: .51 })], `1 Person: ${g} : ${p} ≈ ${N(g / p, 2)} g. ${q} Personen: ${g} · ${q} : ${p} ≈ <b>${Math.round(g * q / p)} g</b>`, 'Erst auf eine Person umrechnen.'); },
() => { const k = R(2, 6), xs = [2, 4, 6], prop = Math.random() < .5, ys = xs.map(x => prop ? k * x : k * x + R(1, 3)); return T(`Ist die Zuordnung proportional?<table class="t sm"><tr><td>x</td>${xs.map(x => `<td>${x}</td>`).join('')}</tr><tr><td>y</td>${ys.map(y => `<td>${y}</td>`).join('')}</tr></table>`, A.ch(['ja', 'nein'], new Set(xs.map((x, i) => ys[i] / x)).size === 1 ? 0 : 1), `Quotienten y : x: ${xs.map((x, i) => N(ys[i] / x, 2)).join(', ')}. ${new Set(xs.map((x, i) => ys[i] / x)).size === 1 ? 'Alle gleich → <b>ja</b>.' : 'Nicht alle gleich → <b>nein</b>.'}`, 'Prüfe, ob y : x immer gleich ist.'); },
() => { const a = pick([3, 4, 5, 6]), h = pick([4, 6, 8, 10, 12]), b = pick([2, 3, 4, 6, 8].filter(x => x !== a && a * h % x === 0)); return T(`${a} gleich starke Pumpen leeren ein Becken in ${h} Stunden. Wie lange brauchen ${b} Pumpen?`, [A.num(a * h / b, { u: 'h' })], `Antiproportional: ${a} · ${h} = ${a * h} Pumpenstunden. ${a * h} : ${b} = <b>${N(a * h / b)} h</b>`, 'Mehr Pumpen → weniger Zeit.'); },
] } });

/* ---------- Daten ---------- */
const data = (n, lo, hi) => Array.from({ length: n }, () => R(lo, hi));
M.push({ id: 'daten', grade: '5/6', short: 'Daten', title: 'Daten erfassen und auswerten', area: 'Daten und Zufall', ks: 'Erfassen, Darstellen und Auswerten von Daten · Kenngrößen von Daten', needs: ['brueche', 'muster-daten'],
sum: `
<h3>Darstellen</h3>
<p>Daten werden mit <b>Strichlisten</b> erfasst, in <b>Häufigkeitstabellen</b> geordnet und in <b>Säulen- oder Balkendiagrammen</b> dargestellt. Achte auf die Achsenbeschriftung und die Einteilung.</p>
<h3>Kenngrößen</h3>
<table class="t"><tr><td>arithmetisches Mittel</td><td>Summe aller Werte : Anzahl der Werte</td></tr><tr><td>Median (Zentralwert)</td><td>Werte ordnen, der mittlere Wert. Bei gerader Anzahl: Mittel der beiden mittleren</td></tr><tr><td>Modalwert</td><td>der häufigste Wert</td></tr><tr><td>Spannweite</td><td>größter Wert − kleinster Wert</td></tr></table>
<div class="bsp">2, 3, 3, 5, 12 → Mittel = 25 : 5 = 5, Median = 3, Modalwert = 3, Spannweite = 10</div>
<div class="merk">Das arithmetische Mittel liegt nicht unbedingt „in der Mitte“. Ein <b>Ausreißer</b> (hier 12) verschiebt das Mittel stark, den Median kaum.</div>`,
gens: {
1: [
() => { let xs; do xs = data(5, 1, 20); while (xs.reduce((a, b) => a + b) % 5); const s = xs.reduce((a, b) => a + b); return T(`Berechne das arithmetische Mittel: ${xs.join('; ')}`, [A.num(s / 5)], `Summe: ${xs.join(' + ')} = ${s}. Mittel: ${s} : 5 = <b>${s / 5}</b>`, 'Alle Werte addieren, durch die Anzahl teilen.'); },
() => { const xs = data(R(5, 8), 1, 40); return T(`Bestimme die Spannweite: ${xs.join('; ')}`, [A.num(Math.max(...xs) - Math.min(...xs))], `Größter Wert ${Math.max(...xs)}, kleinster ${Math.min(...xs)}: ${Math.max(...xs)} − ${Math.min(...xs)} = <b>${Math.max(...xs) - Math.min(...xs)}</b>`, 'Größter minus kleinster Wert.'); },
() => { const m = R(1, 6), xs = shuffle([m, m, m, ...[1, 2, 3, 4, 5, 6].filter(x => x !== m).slice(0, 3), R(1, 6) === m ? m : (m % 6) + 1]); return T(`Gewürfelte Augenzahlen: ${xs.join('; ')}. Wie lautet der Modalwert?`, [A.num(m)], `${m} kommt am häufigsten vor → Modalwert <b>${m}</b>`, 'Welcher Wert kommt am häufigsten vor?'); },
],
2: [
() => { const n = pick([6, 7, 8]), xs = data(n, 1, 30), s = xs.slice().sort((a, b) => a - b), md = n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  return T(`Bestimme den Median: ${xs.join('; ')}`, [A.num(md)], `Geordnet: ${s.join('; ')}. ${n % 2 ? `Der mittlere (${(n + 1) / 2}.) Wert: <b>${md}</b>` : `Die beiden mittleren: ${s[n / 2 - 1]} und ${s[n / 2]} → (${s[n / 2 - 1]} + ${s[n / 2]}) : 2 = <b>${N(md)}</b>`}`, 'Zuerst der Größe nach ordnen!'); },
() => { let xs; do xs = data(6, 1, 6); while (xs.reduce((a, b) => a + b) % 3); const s = xs.reduce((a, b) => a + b);
  return T(`Noten einer Gruppe: ${xs.join('; ')}. Berechne Mittel und Spannweite.`, [A.num(s / 6, { l: 'Mittel', tol: .005 }), A.num(Math.max(...xs) - Math.min(...xs), { l: 'Spannweite' })], `Mittel: ${s} : 6 = <b>${N(s / 6, 2)}</b>. Spannweite: ${Math.max(...xs)} − ${Math.min(...xs)} = <b>${Math.max(...xs) - Math.min(...xs)}</b>`, 'Summe : Anzahl; größter − kleinster Wert.'); },
],
3: [
() => { let n, m, xs, x; do { n = R(4, 6); m = R(2, 4) + .5 * R(0, 1); xs = data(n, 1, 5); x = m * (n + 1) - xs.reduce((a, b) => a + b); } while (x < 1 || x > 6 || !Number.isInteger(x));
  return T(`Lena hat die Noten ${xs.join('; ')}. Welche Note braucht sie in der nächsten Arbeit, damit ihr Durchschnitt genau ${N(m)} ist?`, [A.num(x)], `Bei ${n + 1} Noten muss die Summe ${N(m)} · ${n + 1} = ${N(m * (n + 1))} sein. Bisher: ${xs.reduce((a, b) => a + b)}. Fehlt: <b>${x}</b>`, 'Rechne aus, wie groß die Summe aller Noten sein muss.'); },
() => T('Eine Messreihe enthält einen extremen Ausreißer. Welche Kenngröße wird davon <b>am wenigsten</b> beeinflusst?', A.ch(['arithmetisches Mittel', 'Median', 'Spannweite'], 1), 'Der <b>Median</b> hängt nur von der Reihenfolge ab, nicht davon, wie extrem der größte Wert ist. Mittel und Spannweite ändern sich stark.', 'Probiere es mit 2; 3; 4 und 2; 3; 100 aus.'),
() => { let xs; do xs = data(4, 10, 30); while (xs.reduce((a, b) => a + b) % 4); const s = xs.reduce((a, b) => a + b), y = R(5, 60), ns = s + y;
  return T(`Vier Kinder sammeln im Schnitt ${s / 4} Kastanien (zusammen ${s}). Ein fünftes Kind kommt mit ${y} Kastanien dazu. Wie groß ist der neue Durchschnitt?`, [A.num(ns / 5)], `Neue Summe: ${s} + ${y} = ${ns}. ${ns} : 5 = <b>${N(ns / 5)}</b>`, 'Rechne mit der neuen Summe und der neuen Anzahl.'); },
] } });
}
