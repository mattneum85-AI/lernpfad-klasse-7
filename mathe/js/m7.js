// Klasse 7 (Doppeljahrgang 7/8) – Merkwissen und Aufgabengeneratoren
{
const { R, pick, nz, gcd, lcm, shuffle, N, P, F, FP, FR, red, poly, polyA, A } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const M = LP.MODS;
const sum = xs => xs.reduce((a, b) => a + b, 0);
const REL = { '<': '&lt;', '>': '&gt;', '<=': '≤', '>=': '≥' }, FLIP = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' };
const ineqAns = (rel, v) => ({ t: 'ineq', rel, v, ph: 'z. B. x < 3', l: '' });
const pr = (x, d = 2) => N(x, d);

/* ---------- Rationale Zahlen und Wurzeln ---------- */
M.push({ id: 'rationale-zahlen', grade: '7', short: 'Rationale Zahlen', title: 'Rationale Zahlen und Wurzeln', area: 'Zahlen und Größen', ks: 'Rationale Zahlen und Wurzeln', needs: ['brueche', 'teilbarkeit', 'daten'],
sum: `
<h3>Zahlengerade, Betrag, Gegenzahl</h3>
<p>Negative Zahlen liegen links von 0. Je weiter links, desto kleiner: −7 &lt; −3 &lt; 0 &lt; 2. Der <b>Betrag</b> ist der Abstand zur 0: |−5| = 5. Die <b>Gegenzahl</b> von 4 ist −4, die von −2,5 ist 2,5.</p>
<h3>Addieren und Subtrahieren</h3>
<div class="merk"><b>Gleiche Vorzeichen:</b> Beträge addieren, Vorzeichen behalten: (−3) + (−5) = −8.<br><b>Verschiedene Vorzeichen:</b> kleineren Betrag vom größeren abziehen, Vorzeichen der Zahl mit dem größeren Betrag: (−9) + 4 = −5.<br><b>Subtrahieren</b> heißt: die Gegenzahl addieren. 3 − (−5) = 3 + 5 = 8.</div>
<h3>Multiplizieren und Dividieren</h3>
<div class="merk">Gleiche Vorzeichen → Ergebnis <b>positiv</b>. Verschiedene Vorzeichen → Ergebnis <b>negativ</b>. Bei mehreren Faktoren: gerade Anzahl Minuszeichen → positiv.</div>
<div class="bsp">(−6) · (−4) = 24 · (−36) : 9 = −4 · (−2) · 3 · (−5) = 30</div>
<h3>Potenzen</h3>
<p>(−3)<sup>2</sup> = (−3) · (−3) = 9, aber −3<sup>2</sup> = −(3 · 3) = −9. Ungerade Hochzahl: (−2)<sup>3</sup> = −8.</p>
<h3>Koordinatensystem mit vier Quadranten</h3>
<table class="t"><tr><td>I. Quadrant: x &gt; 0, y &gt; 0</td><td>II. Quadrant: x &lt; 0, y &gt; 0</td></tr><tr><td>III. Quadrant: x &lt; 0, y &lt; 0</td><td>IV. Quadrant: x &gt; 0, y &lt; 0</td></tr></table>
<h3>Wurzeln</h3>
<p>√a ist die nicht negative Zahl, die mit sich selbst multipliziert a ergibt: √49 = 7, √0,09 = 0,3. Radizieren ist die Umkehrung des Quadrierens. Kubikwurzel: ∛125 = 5. √2 ≈ 1,414 ist <b>irrational</b>: ein unendlicher, nicht periodischer Dezimalbruch. Gerundete Werte sind Näherungswerte, nicht genaue Werte.</p>
<h3>Zahlenbereiche</h3>
<p>ℕ (natürliche) ⊂ ℤ (ganze) ⊂ ℚ (rationale, alle Brüche) ⊂ ℝ (reelle, auch √2 und π).</p>
<div class="fehl"><b>Typische Fehler:</b> −3<sup>2</sup> = 9 rechnen · bei −(−4) ein Minus vergessen · −7 &gt; −3 denken, weil 7 &gt; 3.</div>`,
gens: {
1: [
() => { const a = nz(-20, 20), b = nz(-20, 20), plus = Math.random() < .5, v = plus ? a + b : a - b;
  return T(`Berechne: ${N(a)} ${plus ? '+' : '−'} ${P(b)}`, [A.num(v)], plus ? `${(a < 0) === (b < 0) ? 'Gleiche Vorzeichen: Beträge addieren' : 'Verschiedene Vorzeichen: Beträge subtrahieren, Vorzeichen der Zahl mit größerem Betrag'} → <b>${N(v)}</b>` : `Subtrahieren heißt Gegenzahl addieren: ${N(a)} − ${P(b)} = ${N(a)} + ${P(-b)} = <b>${N(v)}</b>`, 'Male dir eine Zahlengerade: + heißt nach rechts, − nach links.'); },
() => { const x = nz(-30, 30) / pick([1, 1, 10]); return Math.random() < .5 ? T(`Berechne: |${N(x)}|`, [A.num(Math.abs(x))], `Der Betrag ist der Abstand zur 0: <b>${N(Math.abs(x))}</b>`, 'Ein Abstand ist nie negativ.') : T(`Wie lautet die Gegenzahl von ${N(x)}?`, [A.num(-x)], `Die Gegenzahl hat das andere Vorzeichen: <b>${N(-x)}</b>`, 'Spiegle die Zahl an der 0.'); },
() => { let a, b; do { a = nz(-20, 20) / pick([1, 10]); b = nz(-20, 20) / pick([1, 10]); } while (a === b || (a > 0 && b > 0)); return T(`Setze &lt; oder &gt; ein: ${N(a)} ☐ ${N(b)}`, A.ch(['&lt;', '&gt;'], a < b ? 0 : 1), `Auf der Zahlengeraden liegt ${N(Math.min(a, b))} weiter links. Also ${N(a)} <b>${a < b ? '&lt;' : '&gt;'}</b> ${N(b)}`, 'Bei negativen Zahlen ist die mit dem größeren Betrag kleiner.'); },
() => { const a = nz(-12, 12), b = nz(-12, 12); return Math.random() < .5 ? T(`Berechne: ${N(a)} · ${P(b)}`, [A.num(a * b)], `${(a < 0) === (b < 0) ? 'Gleiche Vorzeichen → positiv' : 'Verschiedene Vorzeichen → negativ'}: <b>${N(a * b)}</b>`, 'Erst das Vorzeichen bestimmen, dann die Beträge rechnen.') : T(`Berechne: ${N(a * b)} : ${P(b)}`, [A.num(a)], `${(a * b < 0) === (b < 0) ? 'Gleiche Vorzeichen → positiv' : 'Verschiedene Vorzeichen → negativ'}: <b>${N(a)}</b>`, 'Vorzeichenregel wie beim Multiplizieren.'); },
() => { const x = nz(-9, 9), y = nz(-9, 9), q = x > 0 ? (y > 0 ? 0 : 3) : (y > 0 ? 1 : 2); return T(`In welchem Quadranten liegt der Punkt P(${N(x)} | ${N(y)})?`, A.ch(['I', 'II', 'III', 'IV'], q), `x ist ${x > 0 ? 'positiv' : 'negativ'}, y ist ${y > 0 ? 'positiv' : 'negativ'} → <b>${['I', 'II', 'III', 'IV'][q]}. Quadrant</b>`, 'I oben rechts, dann gegen den Uhrzeigersinn: II oben links, III unten links, IV unten rechts.'); },
() => { const n = R(2, 20); return Math.random() < .6 ? T(`Berechne: √${N(n * n)}`, [A.num(n)], `${n} · ${n} = ${n * n}, also √${n * n} = <b>${n}</b>`, 'Welche Zahl mal sich selbst ergibt ' + n * n + '?') : (k => T(`Berechne: √${N(k * k / 100)}`, [A.num(k / 10)], `${N(k / 10)} · ${N(k / 10)} = ${N(k * k / 100)} → <b>${N(k / 10)}</b>`, 'Denke ohne Komma und achte auf die Nachkommastellen: Das Ergebnis hat halb so viele.'))(R(2, 9)); },
() => { const s = R(-2, 9), x = R(2, 9), down = Math.random() < .6, e = down ? s - x : s + x; const nm = f => f === 0 ? 'im Erdgeschoss' : f > 0 ? `im ${f}. Stock` : `im ${-f}. Untergeschoss`;
  return T(`Ein Aufzug steht ${nm(s)} (Stockwerk ${N(s)}) und fährt ${x} Stockwerke nach ${down ? 'unten' : 'oben'}. In welchem Stockwerk hält er? Erdgeschoss = 0, Untergeschosse sind negativ.`, [A.num(e)], `${N(s)} ${down ? '−' : '+'} ${x} = <b>${N(e)}</b>, also ${nm(e)}.`, 'Nach unten heißt minus, nach oben plus.'); },
],
2: [
() => { const a = nz(-15, 15), b = R(2, 15), c = nz(-15, 15), d = nz(-15, 15), v = a + b + c - d; return T(`Berechne: ${N(a)} − (−${b}) + ${P(c)} − ${P(d)}`, [A.num(v)], `Minus einer negativen Zahl wird Plus: ${N(a)} + ${b} ${c < 0 ? '− ' + -c : '+ ' + c} ${d < 0 ? '+ ' + -d : '− ' + d} = <b>${N(v)}</b>`, 'Schreibe die Rechnung zuerst ohne Klammern.'); },
() => { const a = nz(-6, 6), b = nz(-6, 6), c = nz(-6, 6); if (Math.random() < .5) return T(`Berechne: ${N(a)} · ${P(b)} · ${P(c)}`, [A.num(a * b * c)], `Anzahl der Minuszeichen: ${[a, b, c].filter(x => x < 0).length} → ${[a, b, c].filter(x => x < 0).length % 2 ? 'negativ' : 'positiv'}. Betrag: ${Math.abs(a * b * c)} → <b>${N(a * b * c)}</b>`, 'Zähle die Minuszeichen.');
  return T(`Berechne: ${N(a * b * c)} : ${P(b)} : ${P(c)}`, [A.num(a)], `Von links nach rechts: ${N(a * b * c)} : ${P(b)} = ${N(a * c)}, dann ${N(a * c)} : ${P(c)} = <b>${N(a)}</b>`, 'Von links nach rechts rechnen.'); },
() => { const a = R(2, 5), k = R(0, 3), ex = k < 2 ? 2 : 3, v = [(-a) ** 2, -(a ** 2), (-a) ** 3, -(a ** 3)][k], txt = [`(−${a})<sup>2</sup>`, `−${a}<sup>2</sup>`, `(−${a})<sup>3</sup>`, `−${a}<sup>3</sup>`][k];
  return T(`Berechne: ${txt}`, [A.num(v)], k % 2 ? `Die Potenz bindet stärker als das Minus: −(${Array(ex).fill(a).join(' · ')}) = <b>${N(v)}</b>` : `Die Klammer gehört zur Basis: ${Array(ex).fill(`(−${a})`).join(' · ')} = <b>${N(v)}</b>`, 'Gehört das Minus zur Basis (steht es in der Klammer)?'); },
() => { if (Math.random() < .5) { const m = R(-12, -1), t = R(1, 15); return T(`Am Morgen ist es ${N(m)} °C, am Mittag ${t} °C. Um wie viel Grad ist es wärmer geworden?`, [A.num(t - m, { u: '°C' })], `${t} − ${P(m)} = ${t} + ${-m} = <b>${t - m} Grad</b>`, 'Differenz: späterer Wert minus früherer Wert.'); }
  const s = R(-5, 6), f = R(4, 15); return T(`Es ist ${N(s)} °C. Bis zur Nacht fällt die Temperatur um ${f} Grad. Wie kalt ist es dann?`, [A.num(s - f, { u: '°C' })], `${N(s)} − ${f} = <b>${N(s - f)} °C</b>`, 'Fallen heißt subtrahieren.'); },
() => { const k = -R(5, 30) * 10, e = R(5, 40) * 10, a = R(3, 30) * 10, v = k + e - a; return T(`Ein Konto steht bei ${N(k)} €. Es werden ${e} € eingezahlt und ${a} € abgebucht. Wie ist der neue Kontostand?`, [A.num(v, { u: '€' })], `${N(k)} + ${e} − ${a} = <b>${N(v)} €</b>`, 'Einzahlung: +, Abbuchung: −.'); },
() => { let n; do n = R(3, 150); while (Number.isInteger(Math.sqrt(n))); const lo = Math.floor(Math.sqrt(n)); return T(`Zwischen welchen aufeinanderfolgenden ganzen Zahlen liegt √${n}?`, [A.num(lo, { l: 'untere' }), A.num(lo + 1, { l: 'obere' })], `${lo}<sup>2</sup> = ${lo * lo} &lt; ${n} &lt; ${(lo + 1) ** 2} = ${lo + 1}<sup>2</sup>, also <b>${lo} &lt; √${n} &lt; ${lo + 1}</b> (√${n} ≈ ${N(Math.sqrt(n), 3)})`, 'Suche die Quadratzahlen direkt unter und über ' + n + '.'); },
() => { const [a, b] = [R(1, 8), R(2, 9)], [c, d] = [R(1, 8), R(2, 9)]; return T(`Berechne: ${FP(-a, b)} · ${F(c, d)}`, [A.frac(-a * c, b * d, { red: true })], `Verschiedene Vorzeichen → negativ. ${F(a + ' · ' + c, b + ' · ' + d)} = ${F(a * c, b * d)} → <b>${FR(-a * c, b * d)}</b>`, 'Vorzeichenregel und Bruchrechnung kombinieren.'); },
],
3: [
() => { const a = nz(-6, 6), b = nz(-9, 9), c = nz(-9, 9), e = nz(-6, 6), d = e * nz(-9, 9), v = a * (b - c) + d / e; return T(`Berechne: ${N(a)} · (${N(b)} − ${P(c)}) + ${P(d)} : ${P(e)}`, [A.num(v)], `Klammer: ${N(b)} − ${P(c)} = ${N(b - c)}. Punkt: ${N(a)} · ${P(b - c)} = ${N(a * (b - c))} und ${P(d)} : ${P(e)} = ${N(d / e)}. Strich: ${N(a * (b - c))} + ${P(d / e)} = <b>${N(v)}</b>`, 'Klammer → Punkt → Strich – und auf jedes Vorzeichen achten.'); },
() => { const L = [['7', 0], ['−4', 1], ['−2/3', 2, F(-2, 3)], ['0,25', 2], ['√2', 3], ['√16', 0], ['−√9', 1], ['π', 3], ['−0,5', 2], ['12/4', 0, F(12, 4)]], [t, v, html] = pick(L);
  return T(`Zu welchem kleinsten Zahlenbereich gehört ${html || t}?`, A.ch(['ℕ', 'ℤ', 'ℚ', 'ℝ'], v), `${html || t} ${['ist eine natürliche Zahl', 'ist ganz, aber negativ', 'ist ein Bruch, aber nicht ganz', 'ist irrational (unendlicher, nicht periodischer Dezimalbruch)'][v]} → <b>${['ℕ', 'ℤ', 'ℚ', 'ℝ'][v]}</b>`, 'Rechne den Wert erst aus, wenn möglich (z. B. √16).'); },
() => { let xs; do xs = Array.from({ length: 5 }, () => R(-10, 8)); while (sum(xs) % 5); return T(`Tagestiefsttemperaturen einer Woche in Magdeburg (°C): ${xs.map(N).join('; ')}. Berechne den Mittelwert.`, [A.num(sum(xs) / 5, { u: '°C' })], `Summe: ${N(sum(xs))}. Mittelwert: ${N(sum(xs))} : 5 = <b>${N(sum(xs) / 5)} °C</b>`, 'Summe aller Werte geteilt durch die Anzahl – negative Werte mitrechnen.'); },
() => { const a = R(1, 60) / pick([1, 2, 10]), b = R(1, 60) / pick([1, 2, 10]); return T(`Wie weit liegen −${N(a)} und ${N(b)} auf der Zahlengeraden auseinander?`, [A.num(a + b)], `Abstand = ${N(b)} − (−${N(a)}) = ${N(b)} + ${N(a)} = <b>${N(a + b)}</b>`, 'Abstand: größere minus kleinere Zahl.'); },
() => { const k = R(0, 2); if (k === 0) { const n = R(2, 6); return T(`Berechne: ∛${n ** 3}`, [A.num(n)], `${n} · ${n} · ${n} = ${n ** 3} → <b>${n}</b>`, 'Welche Zahl hoch 3 ergibt ' + n ** 3 + '?'); }
  if (k === 1) { const a = R(1, 12), b = R(2, 12); return a === b ? M[9].gens[3][4]() : T(`Berechne: √(${F(a * a, b * b)})`, [A.frac(a, b, { red: false })], `√${a * a} = ${a} und √${b * b} = ${b} → <b>${F(a, b)}</b>`, 'Zähler und Nenner einzeln radizieren.'); }
  const n = R(2, 9); return T(`Berechne: √${N(n * n / 10000, 6)}`, [A.num(n / 100)], `${N(n / 100)} · ${N(n / 100)} = ${N(n * n / 10000, 6)} → <b>${N(n / 100)}</b>`, 'Das Ergebnis hat halb so viele Nachkommastellen.'); },
() => { const k = R(11, 99); return Math.random() < .5 ? T(`Rechne vorteilhaft: (−25) · ${k} · (−4)`, [A.num(100 * k)], `(−25) · (−4) = 100, also 100 · ${k} = <b>${N(100 * k)}</b>`, 'Faktoren tauschen.') : T(`Rechne vorteilhaft: (−8) · ${k} · 125`, [A.num(-1000 * k)], `(−8) · 125 = −1000, also <b>${N(-1000 * k)}</b>`, 'Faktoren tauschen: 8 · 125 = 1000.'); },
] } });

/* ---------- Terme ---------- */
M.push({ id: 'terme', grade: '7', short: 'Terme', title: 'Terme und Variablen', area: 'Zahlen und Größen', ks: 'Arbeiten mit Variablen', needs: ['rationale-zahlen', 'teilbarkeit', 'gleichungen-56'],
sum: `
<h3>Termwert und Termstruktur</h3>
<p>Setzt man für die Variable eine Zahl ein, erhält man den <b>Termwert</b>. Negative Zahlen beim Einsetzen in Klammern setzen: 3x − 5 für x = −2: 3 · (−2) − 5 = −11.</p>
<p>Die <b>zuletzt</b> ausgeführte Rechenart bestimmt die Termart: 4x − 7 ist eine Differenz, 3 · (x + 2) ein Produkt, (x + 2)<sup>2</sup> eine Potenz.</p>
<h3>Zusammenfassen und Multiplizieren</h3>
<div class="merk">Nur <b>gleichartige</b> Glieder (gleiche Variable, gleicher Exponent) darf man addieren: 3x + 5 + 2x − 1 = 5x + 4. Aber 3x<sup>2</sup> + 2x lässt sich nicht zusammenfassen.</div>
<p>Produkte: Zahlen multiplizieren, Variablen dahinter: 3x · 4y = 12xy, 2a · 5a = 10a<sup>2</sup>.</p>
<h3>Klammern auflösen</h3>
<table class="t"><tr><td>Ausmultiplizieren</td><td>a(b + c) = ab + ac<br>Beispiel: −3(2x − 5) = −6x + 15</td></tr><tr><td>Minus vor der Klammer</td><td>−(b − c) = −b + c: alle Vorzeichen in der Klammer drehen sich um</td></tr><tr><td>Ausklammern</td><td>6x + 9 = 3(2x + 3) – den größten gemeinsamen Faktor nach vorn</td></tr><tr><td>Summe mal Summe</td><td>(a + b)(c + d) = ac + ad + bc + bd</td></tr></table>
<p><b>Bruchterme:</b> Der Nenner darf nicht 0 werden. ${F(5, 'x − 4')} ist für x = 4 nicht definiert, der Variablengrundbereich ist ℚ ohne 4.</p>
<h3>Binomische Formeln</h3>
<table class="t"><tr><td>1.</td><td>(a + b)<sup>2</sup> = a<sup>2</sup> + 2ab + b<sup>2</sup></td></tr><tr><td>2.</td><td>(a − b)<sup>2</sup> = a<sup>2</sup> − 2ab + b<sup>2</sup></td></tr><tr><td>3.</td><td>(a + b)(a − b) = a<sup>2</sup> − b<sup>2</sup></td></tr></table>
<p class="cap">Eingabe in den Aufgaben: x² als x^2 schreiben, das Malzeichen darf fehlen (3x, 2xy).</p>
<div class="fehl"><b>Typische Fehler:</b> (x + 3)<sup>2</sup> = x<sup>2</sup> + 9 · bei −(2x − 3) nur das erste Vorzeichen umdrehen; 3x + 2 = 5x rechnen.</div>`,
gens: {
1: [
() => { if (Math.random() < .5) { const a = nz(-9, 9), b = nz(-20, 20), x = nz(-6, 6), v = a * x + b; return T(`Berechne den Termwert von ${poly([[a, 'x'], [b, '']])} für x = ${N(x)}.`, [A.num(v)], `${N(a)} · ${P(x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${N(a * x)} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = <b>${N(v)}</b>`, 'Setze die Zahl in Klammern ein.'); }
  const x = nz(-6, 6), c = R(1, 20); return T(`Berechne den Termwert von x<sup>2</sup> − ${c} für x = ${N(x)}.`, [A.num(x * x - c)], `${P(x)}<sup>2</sup> − ${c} = ${x * x} − ${c} = <b>${N(x * x - c)}</b>`, 'Achtung: (−3)² = +9.'); },
() => { let a, c; do { a = nz(-9, 9); c = nz(-9, 9); } while (a + c === 0); const b = nz(-12, 12), d = nz(-12, 12), r = [[a + c, 'x'], [b + d, '']];
  return T(`Fasse zusammen: ${poly([[a, 'x'], [b, ''], [c, 'x'], [d, '']])}`, [A.term(polyA(r), { form: 'noparen', maxTerms: 2, ph: 'z. B. 5x + 4' })], `x-Glieder: ${N(a)}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}x = ${N(a + c)}x. Zahlen: ${N(b)} ${d < 0 ? '−' : '+'} ${Math.abs(d)} = ${N(b + d)}. Ergebnis: <b>${poly(r)}</b>`, 'Sortiere: erst alle x-Glieder, dann alle Zahlen.'); },
() => { const L = [['3 · (x + 2)', 2], ['(x + 2)<sup>2</sup>', 4], ['4x − 7', 1], ['a + b · c', 0], ['(a − b) : c', 3], ['2x · (x − 1)', 2], ['x<sup>2</sup> + 1', 0]], [t, v] = pick(L);
  return T(`Welche Termart ist ${t}?`, A.ch(['Summe', 'Differenz', 'Produkt', 'Quotient', 'Potenz'], v), `Die zuletzt ausgeführte Rechnung ist ${['eine Addition', 'eine Subtraktion', 'eine Multiplikation', 'eine Division', 'das Potenzieren'][v]} → <b>${['Summe', 'Differenz', 'Produkt', 'Quotient', 'Potenz'][v]}</b>`, 'Welche Rechnung würdest du beim Ausrechnen als letzte machen?'); },
() => { const a = nz(-7, 7), b = nz(-7, 7); return Math.random() < .5 ? T(`Vereinfache: ${N(a)}x · ${P(b)}y`, [A.term(`${a * b}*x*y`, { form: 'noparen' })], `Zahlen: ${N(a)} · ${P(b)} = ${N(a * b)}, Variablen: x · y = xy → <b>${N(a * b)}xy</b>`, 'Zahlen mit Zahlen, Variablen mit Variablen.') : T(`Vereinfache: ${N(a)}a · ${P(b)}a`, [A.term(`${a * b}*a^2`, { form: 'noparen' })], `${N(a)} · ${P(b)} = ${N(a * b)}, a · a = a<sup>2</sup> → <b>${N(a * b)}a<sup>2</sup></b>`, 'a · a = a²'); },
],
2: [
() => { const k = nz(-6, 6), m = nz(-6, 6), n = nz(-9, 9), r = [[k * m, 'x'], [k * n, '']]; return T(`Multipliziere aus: ${N(k)} · (${poly([[m, 'x'], [n, '']])})`, [A.term(polyA(r), { form: 'noparen' })], `Jedes Glied mit ${N(k)} multiplizieren: ${N(k)} · ${P(m)}x ${'+'} ${N(k)} · ${P(n)} = <b>${poly(r)}</b>`, 'Der Faktor vor der Klammer wird mit jedem Glied in der Klammer multipliziert.'); },
() => { let a, b; do { a = nz(-9, 9); b = nz(-9, 9); } while (a === b); const c = nz(-9, 9), d = nz(-12, 12), r = [[a - b, 'x'], [c + d, '']];
  return T(`Löse die Klammer auf und fasse zusammen: ${poly([[a, 'x']])} − (${poly([[b, 'x'], [-c, '']])}) ${d < 0 ? '−' : '+'} ${Math.abs(d)}`, [A.term(polyA(r), { form: 'noparen', maxTerms: 2 })], `Minus vor der Klammer dreht alle Vorzeichen: ${poly([[a, 'x'], [-b, 'x'], [c, ''], [d, '']])} = <b>${poly(r)}</b>`, 'Ein Minus vor der Klammer dreht jedes Vorzeichen in der Klammer um.'); },
() => { const k = R(2, 9); let m, n; do { m = R(1, 9); n = nz(-9, 9); } while (gcd(m, Math.abs(n)) !== 1); return T(`Klammere den größten gemeinsamen Faktor aus: ${poly([[k * m, 'x'], [k * n, '']])}`, [A.term(polyA([[k * m, 'x'], [k * n, '']]), { form: 'paren', ph: 'z. B. 3(2x + 3)' })], `ggT(${k * m}; ${Math.abs(k * n)}) = ${k} → <b>${k}(${poly([[m, 'x'], [n, '']])})</b>. Kontrolle: Ausmultiplizieren ergibt wieder den Ausgangsterm.`, 'Suche den ggT der Zahlen.'); },
() => { let a, b, c, d; do { a = nz(-6, 6); b = nz(-6, 6); c = nz(-6, 6); d = nz(-6, 6); } while (a + c === 0 || b + d === 0); const r = [[a + c, 'x^2'], [b + d, 'xy']];
  return T(`Fasse zusammen: ${poly([[a, 'x^2'], [b, 'xy'], [c, 'x^2'], [d, 'xy']])}`, [A.term(polyA(r), { form: 'noparen', maxTerms: 2 })], `x<sup>2</sup>-Glieder: ${N(a + c)}x<sup>2</sup>, xy-Glieder: ${N(b + d)}xy → <b>${poly(r)}</b>`, 'x² und xy sind verschiedenartig.'); },
() => { const b = nz(-9, 9), a = R(1, 9), k = pick([1, 1, 2, 3]), den = poly([[k, 'x'], [-k * b, '']]);
  return T(`Für welche Zahl x ist der Bruchterm ${F(a, den)} <b>nicht</b> definiert?`, [A.num(b, { l: 'x =' })], `Durch 0 darf man nicht teilen. ${den} = 0 → ${k > 1 ? `${k}x = ${N(k * b)} → ` : ''}x = <b>${N(b)}</b>. Der Variablengrundbereich ist also ℚ ohne ${N(b)}.`, 'Wann wird der Nenner 0?'); },
],
3: [
() => { const a = nz(-9, 9), b = nz(-9, 9), r = [[1, 'x^2'], [a + b, 'x'], [a * b, '']]; return T(`Multipliziere aus und fasse zusammen: (${poly([[1, 'x'], [a, '']])})(${poly([[1, 'x'], [b, '']])})`, [A.term(polyA(r), { form: 'noparen', maxTerms: 3 })], `Jedes Glied mit jedem: x · x + x · ${P(b)} + ${N(a)} · x + ${N(a)} · ${P(b)} = <b>${poly(r)}</b>`, 'Summe mal Summe: jedes Glied der ersten Klammer mit jedem der zweiten.'); },
() => { const k = R(0, 2), c = pick([1, 1, 2, 3]), a = R(1, 9), X = c === 1 ? 'x' : c + 'x';
  const r = k === 0 ? [[c * c, 'x^2'], [2 * a * c, 'x'], [a * a, '']] : k === 1 ? [[c * c, 'x^2'], [-2 * a * c, 'x'], [a * a, '']] : [[c * c, 'x^2'], [-a * a, '']];
  const q = k === 0 ? `(${X} + ${a})<sup>2</sup>` : k === 1 ? `(${X} − ${a})<sup>2</sup>` : `(${X} + ${a})(${X} − ${a})`;
  return T(`Wende eine binomische Formel an: ${q}`, [A.term(polyA(r), { form: 'noparen' })], `${k + 1}. binomische Formel: ${k === 2 ? `(${X})<sup>2</sup> − ${a}<sup>2</sup>` : `(${X})<sup>2</sup> ${k ? '−' : '+'} 2 · ${X} · ${a} + ${a}<sup>2</sup>`} = <b>${poly(r)}</b>`, 'Das Mittelglied 2ab nicht vergessen!'); },
() => { const a = R(2, 9); return T(`Ein Rechteck ist x cm breit und ${a} cm länger als breit. Stelle Terme für Umfang und Flächeninhalt auf und vereinfache sie.`, [A.term(polyA([[4, 'x'], [2 * a, '']]), { l: 'u =', form: 'noparen' }), A.term(polyA([[1, 'x^2'], [a, 'x']]), { l: 'A =', form: 'noparen' })], `Länge: x + ${a}. u = 2 · x + 2 · (x + ${a}) = <b>4x + ${2 * a}</b>. A = x · (x + ${a}) = <b>x<sup>2</sup> + ${a}x</b>`, 'Länge = x + ' + a); },
() => pick([
  T('Vereinfache die Summe aus einer natürlichen Zahl n und ihren beiden Nachfolgern: n + (n + 1) + (n + 2). Was folgt daraus?', [A.term('3n+3', { form: 'noparen', ph: 'Term mit n' })], 'n + n + 1 + n + 2 = <b>3n + 3</b> = 3(n + 1). Das ist immer ein Vielfaches von 3: Die Summe dreier aufeinanderfolgender Zahlen ist stets durch 3 teilbar – für jede Zahl n, nicht nur für Beispiele.', 'Fasse alle n und alle Zahlen zusammen.'),
  T('Die mittlere von drei aufeinanderfolgenden Zahlen heißt n. Vereinfache die Summe (n − 1) + n + (n + 1).', [A.term('3n', { form: 'noparen' })], '(n − 1) + n + (n + 1) = <b>3n</b>: die Summe ist das Dreifache der mittleren Zahl.', 'Die −1 und +1 heben sich auf.'),
  T('Vereinfache die Summe zweier aufeinanderfolgender gerader Zahlen: 2n + (2n + 2).', [A.term('4n+2', { form: 'noparen' })], '2n + 2n + 2 = <b>4n + 2</b> = 2(2n + 1): immer gerade, aber nie durch 4 teilbar.', 'Fasse zusammen.')]),
() => { const a = nz(-4, 4), b = nz(-4, 4), v = 2 * a * a - 3 * a * b; return T(`Berechne den Termwert von 2a<sup>2</sup> − 3ab für a = ${N(a)} und b = ${N(b)}.`, [A.num(v)], `2 · ${P(a)}<sup>2</sup> − 3 · ${P(a)} · ${P(b)} = 2 · ${a * a} − ${P(3 * a * b)} = ${2 * a * a} ${3 * a * b < 0 ? '+ ' + -3 * a * b : '− ' + 3 * a * b} = <b>${N(v)}</b>`, 'Erst die Potenz, dann die Produkte.'); },
] } });

/* ---------- Gleichungen und Ungleichungen ---------- */
M.push({ id: 'gleichungen', grade: '7', short: 'Gleichungen', title: 'Gleichungen und Ungleichungen', area: 'Zahlen und Größen', ks: 'Gleichungen und Ungleichungen', needs: ['terme', 'gleichungen-56', 'rationale-zahlen', 'brueche'],
sum: `
<h3>Äquivalenzumformungen</h3>
<div class="merk">Eine Gleichung bleibt gleichwertig, wenn man auf <b>beiden Seiten</b> dasselbe addiert oder subtrahiert oder mit derselben Zahl (≠ 0) multipliziert oder dividiert.</div>
<h3>Lösungsplan</h3>
<ol><li>Klammern auflösen</li><li>jede Seite zusammenfassen</li><li>x-Glieder auf eine Seite, Zahlen auf die andere</li><li>durch den Faktor vor x teilen</li><li>Probe in der Ausgangsgleichung</li></ol>
<div class="bsp">3(x − 2) + 4 = x + 8<br>3x − 2 = x + 8 &nbsp;| − x<br>2x − 2 = 8 &nbsp;| + 2<br>2x = 10 &nbsp;| : 2<br>x = 5 → L = {5}. Probe: 3 · 3 + 4 = 13 = 5 + 8 ✓</div>
<p><b>Sonderfälle:</b> Entsteht eine falsche Aussage (0 = 5), gibt es keine Lösung: L = { }. Entsteht eine wahre Aussage (0 = 0), ist jede Zahl Lösung: L = ℚ.</p>
<h3>Ungleichungen</h3>
<div class="merk">Gleiche Regeln – aber beim <b>Multiplizieren oder Dividieren mit einer negativen Zahl</b> dreht sich das Zeichen um: −2x &gt; 6 | : (−2) → x &lt; −3.</div>
<h3>Verhältnisgleichungen und Formeln</h3>
<p>${F('x', 4)} = ${F(6, 8)} → x = 6 · 4 : 8 = 3. Formeln stellt man genauso um: A = ${F('g · h', 2)} → h = ${F('2A', 'g')}.</p>
<p><b>Inhaltlich lösen</b> (auch nichtlineare Gleichungen): 2<sup>k</sup> = 8 → k = 3 · x<sup>2</sup> = 49 → x = 7 oder x = −7 · √x = 3 → x = 9. <b>Steht x im Nenner</b>, zuerst mit dem Nenner multiplizieren: ${F(12, 'x')} = 3 → 12 = 3x → x = 4 (x ≠ 0).</p>
<p><b>Betragsgleichung:</b> |x + 2| = 4 → x + 2 = 4 oder x + 2 = −4 → L = {2; −6}.</p>
<h3>Textaufgaben</h3>
<p>1. Variable festlegen (x = …), 2. Gleichung aufstellen, 3. lösen, 4. Probe am Text, 5. Antwortsatz.</p>
<div class="fehl"><b>Typische Fehler:</b> nur eine Seite umformen · bei Ungleichungen das Zeichen nicht umdrehen · beim Ausmultiplizieren ein Glied vergessen.</div>`,
gens: {
1: [
() => { const x = nz(-10, 10), a = pick([-1, 1]) * R(2, 9), b = nz(-20, 20), c = a * x + b; return T(`Löse: ${poly([[a, 'x'], [b, '']])} = ${N(c)}`, [A.num(x, { l: 'x =' })], `${poly([[a, 'x'], [b, '']])} = ${N(c)} &nbsp;| ${b < 0 ? '+ ' + -b : '− ' + b}<br>${N(a)}x = ${N(c - b)} &nbsp;| : ${P(a)}<br>x = <b>${N(x)}</b>`, 'Zuerst die Zahl ohne x auf die andere Seite bringen.'); },
() => { if (Math.random() < .5) { const x = nz(-20, 20), a = nz(-20, 20); return T(`Löse: x ${a < 0 ? '−' : '+'} ${Math.abs(a)} = ${N(x + a)}`, [A.num(x, { l: 'x =' })], `| ${a < 0 ? '+ ' + -a : '− ' + a} → x = <b>${N(x)}</b>`, 'Auf beiden Seiten dieselbe Zahl addieren oder subtrahieren.'); }
  const a = pick([-1, 1]) * R(2, 9), b = nz(-9, 9); return T(`Löse: ${F('x', a)} = ${N(b)}`, [A.num(a * b, { l: 'x =' })], `| · ${P(a)} → x = <b>${N(a * b)}</b>`, 'Mit dem Nenner multiplizieren.'); },
() => { const a = nz(-15, 15), b = nz(-15, 15), rel = pick(['<', '>', '<=', '>=']); return T(`Löse die Ungleichung: x ${a < 0 ? '−' : '+'} ${Math.abs(a)} ${REL[rel]} ${N(b)}`, [ineqAns(rel, b - a)], `| ${a < 0 ? '+ ' + -a : '− ' + a} → <b>x ${REL[rel]} ${N(b - a)}</b>`, 'Wie bei Gleichungen. Schreibe die Lösung als x < … oder x >= …'); },
],
2: [
() => { let a, c; do { a = nz(-9, 9); c = nz(-9, 9); } while (a === c); const x = nz(-9, 9), b = nz(-15, 15), d = a * x + b - c * x;
  return T(`Löse: ${poly([[a, 'x'], [b, '']])} = ${poly([[c, 'x'], [d, '']])}`, [A.num(x, { l: 'x =' })], `| ${c < 0 ? '+ ' + -c + 'x' : '− ' + c + 'x'} → ${poly([[a - c, 'x'], [b, '']])} = ${N(d)}<br>| ${b < 0 ? '+ ' + -b : '− ' + b} → ${poly([[a - c, 'x']])} = ${N(d - b)}<br>| : ${P(a - c)} → x = <b>${N(x)}</b>`, 'Bringe alle x-Glieder auf eine Seite.'); },
() => { const a = R(2, 5), b = nz(-6, 6), c = R(1, 10), x = nz(-8, 8); let d; do d = nz(-5, 5); while (d === a); const e = a * (x + b) - c - d * x;
  return T(`Löse: ${a}(${poly([[1, 'x'], [b, '']])}) − ${c} = ${poly([[d, 'x'], [e, '']])}`, [A.num(x, { l: 'x =' })], `Klammer auflösen: ${poly([[a, 'x'], [a * b - c, '']])} = ${poly([[d, 'x'], [e, '']])}<br>x-Glieder links: ${poly([[a - d, 'x'], [a * b - c, '']])} = ${N(e)}<br>${poly([[a - d, 'x']])} = ${N(e - a * b + c)} → x = <b>${N(x)}</b>`, 'Zuerst die Klammer ausmultiplizieren.'); },
() => { let a, b, c; do { a = R(2, 12); b = R(1, 12); c = R(2, 12); } while ((a * b) % c || a === c); return T(`Löse die Verhältnisgleichung: ${F('x', a)} = ${F(b, c)}`, [A.num(a * b / c, { l: 'x =' })], `| · ${a} → x = ${F(b + ' · ' + a, c)} = <b>${N(a * b / c)}</b>`, 'Multipliziere beide Seiten mit ' + a + '.'); },
() => { const a = R(2, 6), x0 = nz(-8, 8), b = nz(-15, 15), c = -a * x0 + b, rel = pick(['<', '>', '<=', '>=']);
  return T(`Löse die Ungleichung: ${poly([[-a, 'x'], [b, '']])} ${REL[rel]} ${N(c)}`, [ineqAns(FLIP[rel], x0)], `| ${b < 0 ? '+ ' + -b : '− ' + b} → −${a}x ${REL[rel]} ${N(c - b)}<br>| : (−${a}) – <b>Zeichen dreht sich um!</b> → <b>x ${REL[FLIP[rel]]} ${N(x0)}</b>`, 'Achtung beim Teilen durch eine negative Zahl.'); },
() => { const a = R(2, 6), b = nz(-9, 9), c = R(1, 4), x0 = nz(-6, 6), d = a * x0 + b - c * x0, t = Math.random() < .5 ? x0 : x0 + pick([-1, 1]);
  return T(`Ist x = ${N(t)} eine Lösung von ${poly([[a, 'x'], [b, '']])} = ${poly([[c, 'x'], [d, '']])}?`, A.ch(['ja', 'nein'], t === x0 ? 0 : 1), `Probe: links ${N(a * t + b)}, rechts ${N(c * t + d)} → ${t === x0 ? 'gleich, <b>ja</b>' : 'verschieden, <b>nein</b>'}.`, 'Setze die Zahl auf beiden Seiten ein.'); },
() => { const k = R(0, 2); if (k === 0) { const b = pick([2, 3, 5]), n = b === 2 ? R(2, 7) : R(2, 4); return T(`Löse durch Überlegen: ${b}<sup>k</sup> = ${b ** n}`, [A.num(n, { l: 'k =' })], `${Array(n).fill(b).join(' · ')} = ${b ** n} → k = <b>${n}</b>`, `Wie oft muss man ${b} mit sich selbst multiplizieren?`); }
  if (k === 1) { const n = R(2, 15); return T(`Löse durch Überlegen: x<sup>2</sup> = ${n * n}. Gib beide Lösungen an.`, [{ t: 'set', v: [n, -n], ph: 'z. B. 4; −4' }], `${n} · ${n} = ${n * n} und (−${n}) · (−${n}) = ${n * n} → L = {<b>−${n}; ${n}</b>}`, 'Auch eine negative Zahl ergibt quadriert etwas Positives.'); }
  const a = R(2, 12); return T(`Löse durch Überlegen: √x = ${a}`, [A.num(a * a, { l: 'x =' })], `Radizieren rückgängig machen heißt quadrieren: x = ${a}<sup>2</sup> = <b>${a * a}</b>`, 'Welche Zahl hat die Wurzel ' + a + '?'); },
],
3: [
() => { if (Math.random() < .5) { const x = R(2, 12), b = R(2, 9); return T(`Löse: ${F(b * x, 'x')} = ${b}`, [A.num(x, { l: 'x =' })], `| · x → ${b * x} = ${b}x &nbsp;| : ${b} → x = <b>${x}</b>. x = 0 ist ausgeschlossen (Nenner).`, 'Multipliziere beide Seiten mit x.'); }
  const b = R(2, 6), c = nz(-8, 8), a = nz(-9, 9), x = b * c - a; return T(`Löse: ${F(poly([[1, 'x'], [a, '']]), b)} = ${N(c)}`, [A.num(x, { l: 'x =' })], `| · ${b} → ${poly([[1, 'x'], [a, '']])} = ${N(b * c)} &nbsp;| ${a < 0 ? '+ ' + -a : '− ' + a} → x = <b>${N(x)}</b>`, 'Zuerst mit dem Nenner multiplizieren.'); },
() => { if (Math.random() < .5) { const k = R(2, 5), t = R(5, 15); return T(`Eine Mutter ist ${k}-mal so alt wie ihre Tochter. Zusammen sind sie ${(k + 1) * t} Jahre alt. Wie alt ist die Tochter?`, [A.num(t, { u: 'Jahre' })], `x = Alter der Tochter. x + ${k}x = ${(k + 1) * t} → ${k + 1}x = ${(k + 1) * t} → x = <b>${t}</b>. Die Mutter ist ${k * t}.`, 'x sei das Alter der Tochter.'); }
  const d = R(2, 8), l = R(6, 20); return T(`Paul ist ${d} Jahre älter als Lisa. Zusammen sind sie ${2 * l + d} Jahre alt. Wie alt ist Lisa?`, [A.num(l, { u: 'Jahre' })], `x + (x + ${d}) = ${2 * l + d} → 2x = ${2 * l} → x = <b>${l}</b>`, 'x sei Lisas Alter.'); },
() => { for (;;) { const a = R(2, 6), c = R(a + 1, 9), x = R(2, 20), b = R(1, 20), e = (c - a) * x - b; if (e > 0) return T(`Addiert man zum ${a}-Fachen einer Zahl ${b}, erhält man dasselbe, wie wenn man vom ${c}-Fachen der Zahl ${e} subtrahiert. Wie heißt die Zahl?`, [A.num(x)], `${a}x + ${b} = ${c}x − ${e} &nbsp;| − ${a}x | + ${e}<br>${b + e} = ${c - a}x → x = <b>${x}</b>`, 'Übersetze Satz für Satz in eine Gleichung.'); } },
() => { const b = R(3, 15), a = R(2, 10), U = 2 * (2 * b + a); return T(`Ein Rechteck ist ${a} cm länger als breit. Sein Umfang beträgt ${U} cm. Wie breit und wie lang ist es?`, [A.num(b, { l: 'Breite', u: 'cm' }), A.num(b + a, { l: 'Länge', u: 'cm' })], `2x + 2(x + ${a}) = ${U} → 4x + ${2 * a} = ${U} → 4x = ${U - 2 * a} → x = <b>${b}</b>. Länge: <b>${b + a} cm</b>`, 'x = Breite, x + ' + a + ' = Länge.'); },
() => { const a = nz(-9, 9), b = R(1, 9); return T(`Löse die Betragsgleichung: |${poly([[1, 'x'], [a, '']])}| = ${b}. Gib beide Lösungen an.`, [{ t: 'set', v: [b - a, -b - a], ph: 'z. B. 2; −6' }], `x ${a < 0 ? '−' : '+'} ${Math.abs(a)} = ${b} → x = ${N(b - a)}<br>x ${a < 0 ? '−' : '+'} ${Math.abs(a)} = −${b} → x = ${N(-b - a)}<br>L = {<b>${N(Math.min(b - a, -b - a))}; ${N(Math.max(b - a, -b - a))}</b>}`, 'Der Inhalt des Betrags kann +' + b + ' oder −' + b + ' sein.'); },
() => { const k = R(0, 2), a = R(2, 6), b = R(1, 9), c = nz(-9, 9);
  const q = [`${a}(x + ${b}) = ${a}x + ${a * b}`, `${a}x + ${b} = ${a}x ${c < 0 ? '−' : '+'} ${Math.abs(c) === b ? Math.abs(c) + 1 : Math.abs(c)}`, `${a}x + ${b} = ${a + 1}x ${c < 0 ? '−' : '+'} ${Math.abs(c)}`][k];
  return T(`Wie viele Lösungen hat die Gleichung ${q}?`, A.ch(['genau eine', 'keine', 'unendlich viele (jede Zahl)'], k === 0 ? 2 : k === 1 ? 1 : 0), ['Nach dem Ausmultiplizieren stehen links und rechts gleiche Terme: 0 = 0 ist immer wahr → L = ℚ.', 'Zieht man ' + a + 'x ab, bleibt eine falsche Aussage (zwei verschiedene Zahlen) → L = { }.', 'Die x-Glieder heben sich nicht auf, also gibt es genau eine Lösung.'][k], 'Bringe die x-Glieder auf eine Seite und schau, was übrig bleibt.'); },
() => { const L = [['A = g · h : 2 nach h', ['h = 2A : g', 'h = A : (2g)', 'h = 2g : A', 'h = A − g : 2']], ['u = 2a + 2b nach b', ['b = (u − 2a) : 2', 'b = u − a', 'b = u : 2 − 2a', 'b = (u + 2a) : 2']], ['V = a · b · c nach c', ['c = V : (a · b)', 'c = V − a · b', 'c = a · b : V', 'c = V · a · b']], ['Z = K · p · t : 100 nach p', ['p = 100Z : (K · t)', 'p = Z : (100 · K · t)', 'p = K · t : (100Z)', 'p = 100 · K · t : Z']]], [t, o] = pick(L), sh = shuffle(o);
  return T(`Stelle die Formel ${t} um.`, A.ch(sh, sh.indexOf(o[0])), `Die gesuchte Größe wird mit Umkehroperationen freigestellt: <b>${o[0]}</b>. Kontrolle: Zahlen einsetzen und prüfen.`, 'Mache die Rechnungen um die gesuchte Größe rückwärts rückgängig.'); },
() => { const g = R(5, 12), p = R(5, 15) / 100, m = R(18, 35), mx = Math.floor((m - g) / p - 1e-9); return T(`Ein Handytarif kostet ${g} € Grundgebühr im Monat und ${N(p, 2)} € pro Minute. Wie viele volle Minuten darf man höchstens telefonieren, damit die Rechnung unter ${m} € bleibt?`, [A.num(mx, { u: 'min' })], `${g} + ${N(p, 2)}x &lt; ${m} → ${N(p, 2)}x &lt; ${m - g} → x &lt; ${N((m - g) / p, 2)}. Höchstens <b>${mx} Minuten</b>.`, 'Stelle eine Ungleichung auf.'); },
] } });

/* ---------- Prozent- und Zinsrechnung ---------- */
M.push({ id: 'prozente', grade: '7', short: 'Prozente & Zinsen', title: 'Prozent- und Zinsrechnung', area: 'Zahlen und Größen', ks: 'Prozentrechnung', needs: ['brueche', 'zuordnungen', 'gleichungen-56'],
sum: `
<h3>Grundbegriffe</h3>
<table class="t"><tr><td>Grundwert G</td><td>das Ganze (100 %)</td></tr><tr><td>Prozentwert W</td><td>der Anteil davon</td></tr><tr><td>Prozentsatz p %</td><td>der Anteil in Hundertsteln</td></tr></table>
<div class="merk"><b>W = G · ${F('p', 100)}</b> &nbsp;·&nbsp; <b>G = W · ${F(100, 'p')}</b> &nbsp;·&nbsp; <b>p % = ${F('W', 'G')}</b><br>Alternative: Dreisatz über 1 %.</div>
<div class="bsp">35 % = ${F(35, 100)} = 0,35<br>18 % von 250 € = 250 € · 0,18 = 45 €<br>12 € sind 15 % → 1 % = 0,80 € → 100 % = 80 €</div>
<h3>Vermehrter und verminderter Grundwert</h3>
<p>Erhöhung <b>um</b> p %: neuer Wert = G · (1 + ${F('p', 100)}). Senkung um p %: G · (1 − ${F('p', 100)}). „Um 20 % gesenkt“ heißt „<b>auf</b> 80 % gesenkt“.</p>
<p>Alltag: <b>Rabatt</b> (Preisnachlass), <b>Skonto</b> (Nachlass bei schneller Zahlung, meist 2 bis 3 %), <b>Brutto</b> = Netto + Mehrwertsteuer (19 %, bei Lebensmitteln 7 %).</p>
<h3>Zinsen</h3>
<table class="t"><tr><td>Jahreszinsen</td><td>Z = K · ${F('p', 100)}</td></tr><tr><td>Monatszinsen</td><td>Z = K · ${F('p', 100)} · ${F('m', 12)}</td></tr><tr><td>Tageszinsen</td><td>Z = K · ${F('p', 100)} · ${F('t', 360)} (Bankjahr: 360 Tage, Monat 30 Tage)</td></tr><tr><td>Zinseszins</td><td>K<sub>n</sub> = K · (1 + ${F('p', 100)})<sup>n</sup></td></tr></table>
<h3>Promille und Kreisdiagramme</h3>
<p>1 ‰ = ${F(1, 1000)}. Im Kreisdiagramm entspricht 1 % einem Winkel von 3,6°, also 25 % = 90°.</p>
<div class="fehl"><b>Typische Fehler:</b> +20 % und danach −20 % ergibt <b>nicht</b> den alten Wert · nach einem Rabatt den neuen Preis als Grundwert nehmen.</div>`,
gens: {
1: [
() => { const p = pick([1, 5, 10, 20, 25, 50, 75, 30, 40]), G = R(1, 40) * (100 / gcd(p, 100)), W = G * p / 100; return T(`Berechne ${p} % von ${N(G)} €.`, [A.num(W, { u: '€' })], `W = ${N(G)} € · ${F(p, 100)} = <b>${N(W)} €</b>`, p === 25 ? '25 % ist ein Viertel.' : p === 50 ? '50 % ist die Hälfte.' : 'Rechne zuerst 1 % oder 10 % aus.'); },
() => { let G, p; do { G = pick([20, 25, 40, 50, 80, 200, 250, 400, 500]); p = R(1, 19) * 5; } while ((G * p) % 100); const W = G * p / 100; return T(`Wie viel Prozent sind ${W} von ${G}?`, [A.num(p, { u: '%' })], `p % = ${F(W, G)} = ${N(W / G)} = <b>${p} %</b>`, 'Teile den Anteil durch das Ganze.'); },
() => { const k = R(0, 2), p = R(1, 99); return [T(`Schreibe ${N(p / 100)} in Prozent.`, [A.num(p, { u: '%' })], `${N(p / 100)} = ${F(p, 100)} = <b>${p} %</b>`, 'Komma um zwei Stellen nach rechts.'), T(`Schreibe ${p} % als Dezimalzahl.`, [A.num(p / 100)], `${p} % = ${F(p, 100)} = <b>${N(p / 100)}</b>`, 'Prozent heißt Hundertstel.'), (([n, d]) => T(`Schreibe ${F(n, d)} in Prozent.`, [A.num(n / d * 100, { u: '%' })], `${F(n, d)} = ${F(n * 100 / d, 100)} = <b>${N(n / d * 100)} %</b>`, 'Erweitere auf den Nenner 100.'))(pick([[3, 20], [7, 25], [9, 50], [1, 4], [3, 5], [11, 20], [17, 50], [2, 25]]))][k]; },
() => { const p = pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50]); return T(`Ein Anteil von ${p} % soll in einem Kreisdiagramm dargestellt werden. Wie groß ist der Winkel?`, [A.num(3.6 * p, { u: '°' })], `100 % ≙ 360°, also 1 % ≙ 3,6°. ${p} · 3,6° = <b>${N(3.6 * p)}°</b>`, '100 % entsprechen 360°.'); },
() => { const p = R(1, 9), G = R(2, 20) * 1000; return T(`Bei einer Tombola mit ${N(G)} Losen sind ${p} ‰ Hauptgewinne. Wie viele Hauptgewinne gibt es?`, [A.num(G * p / 1000)], `${p} ‰ = ${F(p, 1000)}. ${N(G)} · ${F(p, 1000)} = <b>${N(G * p / 1000)}</b>`, 'Promille heißt Tausendstel.'); },
],
2: [
() => { const p = pick([2, 4, 5, 8, 10, 12, 15, 20, 25, 40]), G = R(2, 60) * (100 / gcd(p, 100)), W = G * p / 100; return T(`${p} % eines Betrags sind ${N(W)} €. Wie groß ist der ganze Betrag?`, [A.num(G, { u: '€' })], `1 % = ${N(W)} € : ${p} = ${N(W / p)} €. 100 % = <b>${N(G)} €</b>`, 'Gesucht ist der Grundwert. Rechne über 1 %.'); },
() => { const P0 = R(4, 60) * 5, r = pick([10, 15, 20, 25, 30, 40]); return T(`Eine Jacke kostet ${P0} €. Im Schlussverkauf gibt es ${r} % Rabatt. Was kostet sie jetzt?`, [A.num(P0 * (1 - r / 100), { u: '€', tol: .005 })], `Neuer Preis = ${P0} € · (1 − ${N(r / 100)}) = ${P0} € · ${N(1 - r / 100)} = <b>${pr(P0 * (1 - r / 100))} €</b>`, `Nach dem Rabatt zahlt man ${100 - r} %.`); },
() => { const n = R(500, 9999) / 100; return Math.random() < .5 ? T(`Ein Fahrradschloss kostet netto ${pr(n)} €. Wie hoch ist der Preis mit 19 % Mehrwertsteuer (brutto)?`, [A.num(Math.round(n * 119) / 100, { u: '€', tol: .011 })], `Brutto = ${pr(n)} € · 1,19 = <b>${pr(n * 1.19)} €</b>`, 'Brutto ist 119 % des Nettopreises.') : (b => T(`Ein Rucksack kostet brutto ${pr(b)} € (inklusive 19 % MwSt). Wie hoch ist der Nettopreis?`, [A.num(b / 1.19, { u: '€', tol: .011 })], `Brutto = 119 %. Netto = ${pr(b)} € : 1,19 ≈ <b>${pr(b / 1.19)} €</b>`, 'Der Bruttopreis ist der vermehrte Grundwert (119 %).'))(Math.round(n * 119) / 100); },
() => { const K = R(5, 80) * 100, p = R(2, 9) / 2; return T(`Ein Guthaben von ${N(K)} € wird ein Jahr lang mit ${N(p)} % verzinst. Wie viele Zinsen gibt es?`, [A.num(K * p / 100, { u: '€', tol: .005 })], `Z = ${N(K)} € · ${F(N(p), 100)} = <b>${pr(K * p / 100)} €</b>`, 'Jahreszinsen: Z = K · p / 100'); },
() => { const K = R(5, 60) * 200, p = pick([1.5, 2, 2.5, 3, 4, 6]), m = R(2, 11); return T(`${N(K)} € werden für ${m} Monate zu ${N(p)} % angelegt. Berechne die Zinsen.`, [A.num(K * p / 100 * m / 12, { u: '€', tol: .006 })], `Z = ${N(K)} € · ${F(N(p), 100)} · ${F(m, 12)} = <b>${pr(K * p / 100 * m / 12)} €</b>`, 'Monatszinsen: Jahreszinsen · m / 12'); },
() => { const alt = R(2, 40) * 20, p = R(1, 12) * 5, up = Math.random() < .5, neu = alt * (1 + (up ? p : -p) / 100); return T(`Der Preis einer Konzertkarte ändert sich von ${N(alt)} € auf ${pr(neu)} €. Um wie viel Prozent ist er ${up ? 'gestiegen' : 'gesunken'}?`, [A.num(p, { u: '%' })], `Änderung: ${pr(Math.abs(neu - alt))} €. Bezogen auf den alten Preis: ${pr(Math.abs(neu - alt))} : ${N(alt)} = ${N(p / 100)} = <b>${p} %</b>`, 'Der alte Preis ist der Grundwert.'); },
],
3: [
() => { const r = pick([10, 20, 25, 30, 40]), G = R(4, 50) * 10, Nn = G * (1 - r / 100); return T(`Nach einem Rabatt von ${r} % kostet ein Paar Schuhe noch ${pr(Nn)} €. Wie teuer war es vorher?`, [A.num(G, { u: '€', tol: .005 })], `${pr(Nn)} € sind ${100 - r} % des alten Preises. G = ${pr(Nn)} € : ${N(1 - r / 100)} = <b>${N(G)} €</b>`, `Achtung: Der neue Preis ist nicht 100 %, sondern ${100 - r} %.`); },
() => { const P0 = R(4, 40) * 10, p = pick([10, 20, 25, 50]), e = P0 * (1 + p / 100) * (1 - p / 100); return T(`Ein Spiel kostet ${P0} €. Der Preis wird erst um ${p} % erhöht und später um ${p} % gesenkt. Was kostet es danach?`, [A.num(e, { u: '€', tol: .005 })], `${P0} · ${N(1 + p / 100)} = ${pr(P0 * (1 + p / 100))} €, dann · ${N(1 - p / 100)} = <b>${pr(e)} €</b>. Weniger als vorher, weil sich die Senkung auf den größeren Grundwert bezieht.`, 'Die zweite Änderung bezieht sich auf den neuen Preis.'); },
() => { const K = R(2, 20) * 500, p = pick([1.5, 2, 2.5, 3, 4, 5]), n = R(2, 4), Kn = K * (1 + p / 100) ** n; return T(`${N(K)} € werden ${n} Jahre lang mit ${N(p)} % Zinseszins angelegt. Wie hoch ist das Guthaben danach? Runde auf Cent.`, [A.num(Kn, { u: '€', tol: .011 })], `K<sub>${n}</sub> = ${N(K)} € · ${N(1 + p / 100, 3)}<sup>${n}</sup> ≈ <b>${pr(Kn)} €</b>`, 'Jedes Jahr wird mit dem Faktor (1 + p/100) multipliziert.'); },
() => { const K = R(2, 40) * 500, p = pick([3, 4, 4.5, 6, 7.5, 9]), t = R(10, 300); return T(`Ein Kredit über ${N(K)} € läuft ${t} Tage zu ${N(p)} % Zinsen. Wie viele Zinsen fallen an? Rechne mit 360 Zinstagen pro Jahr und runde auf Cent.`, [A.num(K * p / 100 * t / 360, { u: '€', tol: .011 })], `Z = ${N(K)} € · ${F(N(p), 100)} · ${F(t, 360)} ≈ <b>${pr(K * p / 100 * t / 360)} €</b>`, 'Tageszinsen: Z = K · p/100 · t/360'); },
() => { const L0 = R(10, 80) * 10, r = pick([5, 10, 15, 20]), s = pick([2, 3]), z = L0 * (1 - r / 100) * (1 - s / 100); return T(`Ein Laden kauft Ware für ${L0} € ein. Er bekommt ${r} % Rabatt und zahlt sofort, deshalb zieht er vom neuen Betrag noch ${s} % Skonto ab. Wie viel zahlt er?`, [A.num(z, { u: '€', tol: .006 })], `Nach Rabatt: ${L0} · ${N(1 - r / 100)} = ${pr(L0 * (1 - r / 100))} €. Nach Skonto: · ${N(1 - s / 100)} = <b>${pr(z)} €</b>`, 'Erst Rabatt, dann Skonto auf den neuen Betrag.'); },
() => { if (Math.random() < .5) { const K = R(4, 40) * 250, p = R(2, 12) / 2, Z = K * p / 100; return T(`Für ${N(K)} € Guthaben gab es in einem Jahr ${pr(Z)} € Zinsen. Wie hoch war der Zinssatz?`, [A.num(p, { u: '%' })], `p % = ${F(pr(Z), N(K))} = <b>${N(p)} %</b>`, 'Zinssatz = Zinsen : Kapital.'); }
  const K = R(4, 40) * 300, p = pick([2, 3, 4, 6]), m = R(2, 11), Z = K * p / 100 * m / 12; return T(`${N(K)} € bringen bei ${p} % Zinsen ${pr(Z)} €. Wie viele Monate war das Geld angelegt?`, [A.num(m, { u: 'Monate' })], `Jahreszinsen: ${N(K)} · ${F(p, 100)} = ${pr(K * p / 100)} €. Pro Monat: ${pr(K * p / 1200)} €. ${pr(Z)} : ${pr(K * p / 1200)} = <b>${m} Monate</b>`, 'Rechne zuerst die Zinsen für einen Monat aus.'); },
() => { const n = pick([24, 25, 26, 27, 28, 29, 30]), k = R(3, n - 3), p = k / n * 100; return T(`In einer Klasse mit ${n} Kindern spielen ${k} ein Instrument. Wie viel Prozent sind das? Runde auf eine Nachkommastelle.`, [A.num(Math.round(p * 10) / 10, { u: '%', tol: .051 })], `${F(k, n)} = ${N(k / n, 4)} ≈ <b>${N(p, 1)} %</b>`, 'Anteil : Ganzes, dann · 100.'); },
] } });

/* ---------- Zufall und Wahrscheinlichkeit ---------- */
const PA = (n, d, o = {}) => A.frac(n, d, { prob: true, ph: 'Bruch, z. B. 1/6', ...o });
M.push({ id: 'zufall', grade: '7', short: 'Zufall', title: 'Zufall und Wahrscheinlichkeit', area: 'Daten und Zufall', ks: 'Zufällige Ereignisse, Häufigkeiten, Wahrscheinlichkeiten', needs: ['brueche', 'daten', 'prozente'],
sum: `
<h3>Grundbegriffe</h3>
<p>Ein <b>Zufallsversuch</b> hat mehrere mögliche Ergebnisse, man weiß vorher nicht, welches eintritt. Alle Ergebnisse bilden die <b>Ergebnismenge</b> Ω, beim Würfel Ω = {1; 2; 3; 4; 5; 6}. Ein <b>Ereignis</b> ist eine Teilmenge davon, z. B. „gerade Zahl“ = {2; 4; 6}.</p>
<h3>Häufigkeiten</h3>
<p><b>Absolute Häufigkeit</b>: wie oft ein Ergebnis eintrat. <b>Relative Häufigkeit</b> = absolute Häufigkeit : Anzahl der Versuche. Bei sehr vielen Versuchen wird die relative Häufigkeit stabil und ist ein guter Schätzwert für die Wahrscheinlichkeit.</p>
<h3>Laplace-Versuche</h3>
<div class="merk">Sind alle Ergebnisse gleich wahrscheinlich (fairer Würfel, Münze, gleich große Felder), gilt: <b>P(E) = ${F('Anzahl der günstigen Ergebnisse', 'Anzahl aller Ergebnisse')}</b></div>
<div class="bsp">Würfel, Ereignis „mehr als 4“ = {5; 6}: P = ${F(2, 6)} = ${F(1, 3)} ≈ 33,3 %</div>
<p>0 ≤ P(E) ≤ 1. Unmögliches Ereignis: P = 0. Sicheres Ereignis: P = 1. <b>Gegenereignis</b>: P(Ē) = 1 − P(E).</p>
<h3>Ausblick: mehrstufige Versuche</h3>
<p>Im Baumdiagramm multipliziert man entlang eines Pfades (1. Pfadregel) und addiert die Pfade eines Ereignisses (2. Pfadregel). Zwei Würfel haben 6 · 6 = 36 gleich wahrscheinliche Ergebnisse.</p>
<p class="cap">Antworten als Bruch (1/6), Dezimalzahl (0,25) oder in Prozent (25 %) eingeben.</p>
<div class="fehl"><b>Typischer Fehler:</b> Augensumme 7 und Augensumme 12 für gleich wahrscheinlich halten – 7 hat 6 Möglichkeiten, 12 nur eine.</div>`,
gens: {
1: [
() => { const [t, k] = pick([['eine gerade Zahl', 3], ['eine Zahl größer als 4', 2], ['eine Primzahl', 3], ['eine durch 3 teilbare Zahl', 2], ['eine 6', 1], ['höchstens eine 2', 2], ['eine Zahl kleiner als 7', 6], ['eine 7', 0], ['mindestens eine 3', 4]]);
  return T(`Ein fairer Würfel wird geworfen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, [PA(k, 6, { red: false })], `${k} von 6 gleich wahrscheinlichen Ergebnissen sind günstig: P = ${F(k, 6)}${k && k !== 6 && gcd(k, 6) > 1 ? ' = ' + FR(k, 6) : ''}${k === 0 ? ' = 0 (unmögliches Ereignis)' : k === 6 ? ' = 1 (sicheres Ereignis)' : ''}`, 'Zähle die günstigen Augenzahlen.'); },
() => { const r = R(1, 8), b = R(1, 8), g = R(0, 6), n = r + b + g; return T(`In einer Urne liegen ${r} rote, ${b} blaue${g ? ' und ' + g + ' grüne' : ''} Kugeln. Eine Kugel wird zufällig gezogen. Wie groß ist P(rot)?`, [PA(r, n)], `P(rot) = ${F(r, n)}${gcd(r, n) > 1 ? ' = ' + FR(r, n) : ''}`, 'Günstig: rote Kugeln. Alle: alle Kugeln.'); },
() => { const n = pick([20, 40, 50, 100, 200]), k = R(Math.round(n * .3), Math.round(n * .7)); return T(`Eine Münze wurde ${n}-mal geworfen, ${k}-mal fiel „Zahl“. Wie groß ist die relative Häufigkeit von „Zahl“?`, [PA(k, n)], `h = ${F(k, n)} = ${N(k / n)} = ${N(k / n * 100)} %`, 'Relative Häufigkeit = absolute Häufigkeit : Anzahl der Würfe.'); },
() => { const [t, v] = pick([['Mit einem Würfel eine Zahl kleiner als 10 werfen', 0], ['Mit einem Würfel eine 0 werfen', 1], ['Beim Münzwurf Wappen werfen', 2], ['Aus einer Urne mit nur roten Kugeln eine rote ziehen', 0], ['Mit einem Würfel eine 2 werfen', 2], ['Mit zwei Würfeln die Augensumme 13 werfen', 1]]); return T(`Welche Art von Ereignis ist das? <b>${t}</b>`, A.ch(['sicher', 'unmöglich', 'zufällig'], v), ['Es tritt immer ein: P = 1.', 'Es kann nie eintreten: P = 0.', 'Es kann eintreten, muss aber nicht: 0 < P < 1.'][v], 'Kann es immer, nie oder manchmal passieren?'); },
],
2: [
() => { const d = pick([5, 8, 10, 12, 20, 25]), n = R(1, d - 1); return T(`Die Wahrscheinlichkeit, dass ein Bus pünktlich ist, beträgt ${F(n, d)}. Wie groß ist die Wahrscheinlichkeit, dass er nicht pünktlich ist?`, [PA(d - n, d)], `Gegenereignis: 1 − ${F(n, d)} = <b>${FR(d - n, d)}</b>`, 'P(Ē) = 1 − P(E)'); },
() => { const [t, k] = pick([['eine Herz-Karte', 8], ['ein Ass', 4], ['eine Bildkarte (Bube, Dame oder König)', 12], ['das Herz-Ass', 1], ['eine rote Karte (Herz oder Karo)', 16], ['eine Zahlkarte (7, 8, 9 oder 10)', 16], ['keine Kreuz-Karte', 24]]);
  return T(`Aus einem gemischten Skatblatt (32 Karten: 4 Farben mit je 7, 8, 9, 10, Bube, Dame, König, Ass) wird eine Karte gezogen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, [PA(k, 32)], `${k} günstige von 32 Karten: P = ${F(k, 32)} = <b>${FR(k, 32)}</b>`, 'Zähle die günstigen Karten.'); },
() => { const r = R(2, 6), y = R(2, 5), b = R(1, 4), n = r + y + b; return T(`Ein Glücksrad hat ${n} gleich große Felder: ${r} rot, ${y} gelb und ${b} blau. Wie groß ist die Wahrscheinlichkeit, <b>nicht</b> auf Rot zu landen?`, [PA(n - r, n)], `P(nicht rot) = 1 − ${F(r, n)} = <b>${FR(n - r, n)}</b>`, 'Gegenereignis oder direkt gelb und blau zählen.'); },
() => { const n = pick([300, 600, 1200]), k = Math.round(n / 6 + R(-25, 25)); return T(`Ein Würfel wurde ${n}-mal geworfen, die 6 fiel ${k}-mal. Wie groß ist die relative Häufigkeit in Prozent? Runde auf eine Nachkommastelle.`, [A.num(Math.round(k / n * 1000) / 10, { u: '%', tol: .051 })], `${F(k, n)} ≈ <b>${N(k / n * 100, 1)} %</b>. Zum Vergleich: Die Wahrscheinlichkeit ist ${F(1, 6)} ≈ 16,7 %.`, 'Absolute Häufigkeit : Anzahl · 100.'); },
() => { const n = pick([60, 120, 300, 600]), [t, p, q] = pick([['eine 6', 1, 6], ['eine gerade Zahl', 1, 2], ['eine Zahl größer als 4', 1, 3]]); return T(`Wie oft erwartet man ungefähr ${t}, wenn man einen fairen Würfel ${n}-mal wirft?`, [A.num(n * p / q)], `${n} · ${F(p, q)} = <b>${n * p / q}</b>`, 'Anzahl der Würfe · Wahrscheinlichkeit.'); },
],
3: [
() => { const s = R(2, 12), k = 6 - Math.abs(7 - s); return T(`Zwei faire Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit für die Augensumme ${s}?`, [PA(k, 36)], `Es gibt 6 · 6 = 36 gleich wahrscheinliche Paare. Augensumme ${s}: ${Array.from({ length: 6 }, (_, i) => i + 1).filter(a => s - a >= 1 && s - a <= 6).map(a => `(${a}|${s - a})`).join(', ')} → ${k} Paare. P = ${F(k, 36)}${gcd(k, 36) > 1 ? ' = <b>' + FR(k, 36) + '</b>' : ''}`, 'Schreibe alle Paare (erster Würfel | zweiter Würfel) auf.'); },
() => { const [t, k] = pick([['zweimal Kopf', 1], ['genau einmal Kopf', 2], ['mindestens einmal Kopf', 3], ['keinmal Kopf', 1]]); return T(`Eine Münze wird zweimal geworfen. Wie groß ist die Wahrscheinlichkeit für ${t}?`, [PA(k, 4)], `Ω = {KK; KZ; ZK; ZZ}, alle gleich wahrscheinlich. Günstig: ${k} → P = ${F(k, 4)}${gcd(k, 4) > 1 ? ' = ' + FR(k, 4) : ''}`, 'Schreibe alle vier Ergebnisse auf.'); },
() => { const r = R(2, 5), b = R(2, 5), n = r + b, mit = Math.random() < .5, z = mit ? r * r : r * (r - 1), d = mit ? n * n : n * (n - 1);
  return T(`In einer Urne liegen ${r} rote und ${b} blaue Kugeln. Es werden nacheinander zwei Kugeln ${mit ? '<b>mit</b>' : '<b>ohne</b>'} Zurücklegen gezogen. Wie groß ist die Wahrscheinlichkeit, zwei rote Kugeln zu ziehen?`, [PA(z, d)], `Pfadregel (entlang des Pfades multiplizieren): ${F(r, n)} · ${F(mit ? r : r - 1, mit ? n : n - 1)} = ${F(z, d)} = <b>${FR(z, d)}</b>${mit ? '' : '. Ohne Zurücklegen ist beim zweiten Zug eine rote Kugel weniger da.'}`, 'Zeichne ein Baumdiagramm mit zwei Stufen.'); },
() => T('Welcher Zufallsversuch ist ein Laplace-Versuch?', A.ch(['einen fairen Würfel werfen', 'eine Reißzwecke werfen (Spitze oben oder seitlich)', 'ein Glücksrad mit unterschiedlich großen Feldern drehen', 'das Wetter von morgen'], 0), 'Nur beim fairen Würfel sind alle Ergebnisse gleich wahrscheinlich. Bei der Reißzwecke kann man Wahrscheinlichkeiten nur über relative Häufigkeiten schätzen.', 'Sind alle Ergebnisse gleich wahrscheinlich?'),
() => { const b = pick([4, 6, 8, 9, 10, 12]), [p, q] = pick([[1, 3], [1, 4], [1, 2], [2, 5], [1, 5]]); const r = b * p / (q - p); return Number.isInteger(r) ? T(`In einer Urne liegen ${b} blaue Kugeln. Wie viele rote Kugeln muss man dazulegen, damit P(rot) = ${F(p, q)} ist?`, [A.num(r)], `${F('r', `r + ${b}`)} = ${F(p, q)} → ${q}r = ${p}r + ${p * b} → ${q - p}r = ${p * b} → r = <b>${r}</b>. Probe: ${F(r, r + b)} = ${FR(r, r + b)} ✓`, 'Stelle eine Gleichung mit r roten Kugeln auf.') : M[13].gens[3][3](); },
] } });

/* ---------- Kreise ---------- */
const PI = Math.PI, tolR = v => .051 + Math.abs(v) * .0015;
M.push({ id: 'kreise', grade: '7', short: 'Kreise', title: 'Kreise', area: 'Raum und Form', ks: 'Kreise', needs: ['flaechen', 'winkel', 'dreiecke', 'groessen'],
sum: `
<h3>Begriffe</h3>
<p>Alle Punkte eines <b>Kreises</b> haben vom Mittelpunkt M denselben Abstand r (Radius). Durchmesser d = 2r. Eine <b>Sehne</b> verbindet zwei Kreispunkte. Eine <b>Sekante</b> schneidet den Kreis zweimal, eine <b>Tangente</b> berührt ihn genau einmal und steht senkrecht auf dem Berührungsradius, eine <b>Passante</b> verfehlt ihn.</p>
<h3>Umfang und Flächeninhalt</h3>
<div class="merk"><b>u = 2πr = πd</b> &nbsp;·&nbsp; <b>A = πr<sup>2</sup></b> &nbsp;·&nbsp; π ≈ 3,14159 (irrational)</div>
<div class="bsp">r = 5 cm: u = 2 · π · 5 ≈ 31,4 cm, A = π · 25 ≈ 78,5 cm²<br>Rückwärts: u = 50 cm → r = u : (2π) ≈ 7,96 cm</div>
<table class="t"><tr><td>Kreisring</td><td>A = π(r<sub>a</sub><sup>2</sup> − r<sub>i</sub><sup>2</sup>)</td></tr><tr><td>Kreisausschnitt (Winkel α)</td><td>A = ${F('α', '360°')} · πr<sup>2</sup>, Bogen b = ${F('α', '360°')} · 2πr</td></tr><tr><td>Halbkreis-Umfang</td><td>πr + 2r (Bogen plus Durchmesser)</td></tr></table>
<h3>Winkel am Kreis</h3>
<div class="merk"><b>Satz des Thales:</b> Liegt C auf einem Halbkreis über AB, dann ist der Winkel bei C ein rechter Winkel (90°).</div>
<p>Peripheriewinkel über demselben Bogen sind gleich groß. Der Zentriwinkel ist doppelt so groß wie der Peripheriewinkel über demselben Bogen.</p>
<p class="cap">In den Aufgaben: mit der π-Taste rechnen und auf eine Nachkommastelle runden.</p>
<div class="fehl"><b>Typische Fehler:</b> Durchmesser statt Radius in A = πr² einsetzen · r² mit 2r verwechseln.</div>`,
gens: {
1: [
() => { const r = R(2, 20), d = Math.random() < .5; return T(`Ein Kreis hat ${d ? 'den Durchmesser d = ' + 2 * r : 'den Radius r = ' + r} cm. Berechne den Umfang.`, [A.num(2 * PI * r, { u: 'cm', tol: tolR(2 * PI * r) })], `u = ${d ? `π · d = π · ${2 * r}` : `2 · π · ${r}`} ≈ <b>${N(2 * PI * r, 1)} cm</b>`, 'u = 2πr = πd'); },
() => { const r = R(2, 15); return T(`Ein Kreis hat den Radius r = ${r} cm. Berechne den Flächeninhalt.`, [A.num(PI * r * r, { u: 'cm²', tol: tolR(PI * r * r) })], `A = π · ${r}<sup>2</sup> = π · ${r * r} ≈ <b>${N(PI * r * r, 1)} cm²</b>`, 'A = π · r · r'); },
() => { const d = R(2, 30) * 2; return T(`Ein Kreis hat den Durchmesser ${d} cm. Wie groß ist der Radius?`, [A.num(d / 2, { u: 'cm' })], `r = d : 2 = <b>${d / 2} cm</b>`, 'Der Radius ist halb so lang wie der Durchmesser.'); },
],
2: [
() => { const u = R(20, 150); return T(`Ein Kreis hat den Umfang ${u} cm. Wie groß ist sein Radius?`, [A.num(u / (2 * PI), { u: 'cm', tol: tolR(u / (2 * PI)) })], `u = 2πr → r = ${F('u', '2π')} = ${F(u, '2π')} ≈ <b>${N(u / (2 * PI), 1)} cm</b>`, 'Stelle u = 2πr nach r um.'); },
() => { const r = R(2, 12), Ar = PI * r * r; return T(`Ein kreisrundes Beet hat einen Flächeninhalt von ${N(Ar, 1)} m². Wie groß ist sein Radius?`, [A.num(r, { u: 'm', tol: .051 })], `r<sup>2</sup> = A : π ≈ ${N(Ar / PI, 1)} → r = √${N(r * r)} = <b>${r} m</b>`, 'A = πr² → r² = A : π, dann die Wurzel ziehen.'); },
() => { const ra = R(5, 15), ri = R(2, ra - 2), v = PI * (ra * ra - ri * ri); return T(`Ein Kreisring hat den Außenradius ${ra} cm und den Innenradius ${ri} cm. Berechne seinen Flächeninhalt.`, [A.num(v, { u: 'cm²', tol: tolR(v) })], `A = π · (${ra}<sup>2</sup> − ${ri}<sup>2</sup>) = π · ${ra * ra - ri * ri} ≈ <b>${N(v, 1)} cm²</b>`, 'Großer Kreis minus kleiner Kreis.'); },
() => { const r = R(2, 12), v = PI * r + 2 * r; return T(`Berechne den Umfang eines Halbkreises mit dem Radius ${r} cm.`, [A.num(v, { u: 'cm', tol: tolR(v) })], `Bogen: π · ${r} ≈ ${N(PI * r, 1)} cm. Dazu der Durchmesser ${2 * r} cm. u ≈ <b>${N(v, 1)} cm</b>`, 'Der Rand besteht aus dem halben Kreisbogen und dem Durchmesser.'); },
],
3: [
() => { const a = R(15, 75); return T(`Das Dreieck ABC hat die Ecke C auf dem Halbkreis über AB (Thaleskreis). Der Winkel bei A beträgt ${a}°. Wie groß ist der Winkel bei B?`, [A.num(90 - a, { u: '°' })], `Satz des Thales: γ = 90°. Innenwinkelsumme: β = 180° − 90° − ${a}° = <b>${90 - a}°</b>`, 'Welcher Winkel ist nach Thales bekannt?', LP.fig.tri({ A: a + '°', B: 'β', C: '90°', cx: 150 })); },
() => { const r = R(3, 12), al = pick([30, 45, 60, 72, 90, 120, 135, 150]), v = al / 360 * PI * r * r; return T(`Berechne den Flächeninhalt eines Kreisausschnitts mit r = ${r} cm und dem Mittelpunktswinkel ${al}°.`, [A.num(v, { u: 'cm²', tol: tolR(v) })], `A = ${F(al, 360)} · π · ${r}<sup>2</sup> ≈ <b>${N(v, 1)} cm²</b>`, 'Welcher Bruchteil des Vollkreises ist der Ausschnitt?'); },
() => { const d = pick([50, 60, 66, 70, 71]), km = R(1, 5), n = Math.floor(km * 100000 / (PI * d)); return T(`Ein Fahrradreifen hat einen Durchmesser von ${d} cm. Wie viele volle Umdrehungen macht er auf einer Strecke von ${km} km?`, [A.num(n)], `Eine Umdrehung: π · ${d} cm ≈ ${N(PI * d, 1)} cm. ${km} km = ${N(km * 100000)} cm. ${N(km * 100000)} : ${N(PI * d, 1)} ≈ ${N(km * 100000 / (PI * d), 1)} → <b>${n}</b> volle Umdrehungen`, 'Strecke geteilt durch den Umfang des Reifens.'); },
() => { const [d1, d2] = pick([[32, 22], [30, 20], [40, 28], [36, 26]]), A1 = PI * (d1 / 2) ** 2, A2 = 2 * PI * (d2 / 2) ** 2; return T(`Was bekommt man mehr Pizza: eine Pizza mit ${d1} cm Durchmesser oder zwei Pizzen mit je ${d2} cm Durchmesser?`, A.ch(['eine große', 'zwei kleine', 'gleich viel'], A1 > A2 ? 0 : 1), `Eine große: π · ${d1 / 2}<sup>2</sup> ≈ ${N(A1, 0)} cm². Zwei kleine: 2 · π · ${d2 / 2}<sup>2</sup> ≈ ${N(A2, 0)} cm² → <b>${A1 > A2 ? 'die große' : 'die zwei kleinen'}</b>. Die Fläche wächst mit dem Quadrat des Radius.`, 'Vergleiche die Flächen, nicht die Durchmesser.'); },
() => { const a = R(4, 12); const v = a * a - PI * (a / 2) ** 2; return T(`In ein Quadrat mit der Seitenlänge ${a} cm wird der größtmögliche Kreis gezeichnet. Wie groß ist die Fläche, die vom Quadrat übrig bleibt?`, [A.num(v, { u: 'cm²', tol: tolR(v) })], `Quadrat: ${a * a} cm². Kreis: r = ${N(a / 2)} cm, A = π · ${N(a / 2)}<sup>2</sup> ≈ ${N(PI * (a / 2) ** 2, 1)} cm². Rest: ≈ <b>${N(v, 1)} cm²</b>`, 'Der Kreisdurchmesser ist so lang wie die Quadratseite.'); },
] } });
}
