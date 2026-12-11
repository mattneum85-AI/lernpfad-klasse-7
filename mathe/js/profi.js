// Mathematik – Stufe 4 „Profi“: deutlich schwerer als ★★★. Lange Ketten, mehrere Schritte, Aufgaben wie im Mathe-Wettbewerb.
// Nur Stoff bis Klasse 7; was später kommt (Potenzgesetze, Pythagoras, Formeln aus Klasse 8) wird nicht vorausgesetzt.
{
const { R, pick, nz, gcd, shuffle, N, P, F, FR, FP, A, round } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a: Array.isArray(a) && a.length === 1 && a[0].t === 'choice' ? a[0] : a, sol, hint, fig: fg || '' });
const CH = (right, wrong) => { const o = shuffle([right, ...wrong.filter(w => w !== right)]); return A.ch(o, o.indexOf(right)); };
const num = (v, o) => A.num(v, o || {});
const ap = (v, u, d = 1, l) => A.num(round(v, d), { u, tol: .51 * 10 ** -d, ...(l ? { l } : {}) });
const lcm = (a, b) => a / gcd(a, b) * b;
const fac = n => (n <= 1 ? 1 : n * fac(n - 1));
const C2 = n => n * (n - 1) / 2;
const uhr = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const P4 = (id, arr) => { const m = LP.MODS.find(x => x.id === id); if (!m) { console.error('Profi: Modul fehlt', id); return; } m.gens[4] = (m.gens[4] || []).concat(arr); };

/* ===================== Klasse 1–4 (als Profi-Knobelei für Klasse 7) ===================== */

P4('einmaleins', [
  () => { const a = R(23, 89), k = pick([99, 101, 999, 98]);
    const w = k === 99 ? `${a} · 100 − ${a}` : k === 101 ? `${a} · 100 + ${a}` : k === 999 ? `${a} · 1000 − ${a}` : `${a} · 100 − ${a} · 2`;
    return T(`Rechne im Kopf: ${a} · ${k}`, [num(a * k)], `Zerlegen: ${k} = ${k === 101 ? '100 + 1' : k === 99 ? '100 − 1' : k === 999 ? '1000 − 1' : '100 − 2'}.<br>${w} = <b>${N(a * k)}</b>`, `Schreibe ${k} als runde Zahl plus oder minus etwas Kleines.`); },
  () => { const n = R(1, 9), z = 10 * n + 5;
    return T(`Rechne im Kopf: ${z} · ${z}`, [num(z * z)], `Trick für Zahlen mit 5 am Ende: ${n} · ${n + 1} = ${n * (n + 1)}, dahinter 25.<br>Begründung: ${z} · ${z} = (${10 * n} + 5) · (${10 * n} + 5) = ${10 * n} · ${10 * n + 10} + 25.<br>Ergebnis: <b>${N(z * z)}</b>`, `Rechne ${n} · ${n + 1} und hänge 25 an.`); },
  () => { let x, m, a, d, e; do { x = R(3, 20); m = R(3, 9); a = R(5, 30); d = pick([2, 3, 4, 5]); } while ((x * m + a) % d); e = (x * m + a) / d;
    return T(`Ich denke mir eine Zahl. Ich multipliziere sie mit ${m}, addiere ${a} und teile das Ergebnis durch ${d}. Heraus kommt ${e}. Welche Zahl habe ich gedacht?`, [num(x)], `Rückwärts mit den Umkehraufgaben:<br>${e} · ${d} = ${e * d}<br>${e * d} − ${a} = ${e * d - a}<br>${e * d - a} : ${m} = <b>${x}</b>`, 'Arbeite rückwärts: Aus „teilen“ wird „mal“, aus „addieren“ wird „minus“.'); },
  () => { const [a, b] = pick([[3, 4], [4, 6], [6, 8], [3, 5], [4, 10], [6, 9]]), n = R(100, 200), l = lcm(a, b), v = Math.floor(n / a) + Math.floor(n / b) - Math.floor(n / l);
    return T(`Wie viele Zahlen von 1 bis ${n} sind durch ${a} oder durch ${b} teilbar (oder durch beide)?`, [num(v)], `Durch ${a}: ${n} : ${a} → ${Math.floor(n / a)} Zahlen.<br>Durch ${b}: ${Math.floor(n / b)} Zahlen.<br>Doppelt gezählt sind die Zahlen, die durch beide teilbar sind, also durch ${l}: ${Math.floor(n / l)} Zahlen.<br>${Math.floor(n / a)} + ${Math.floor(n / b)} − ${Math.floor(n / l)} = <b>${v}</b>`, 'Zähle beide Gruppen und ziehe die doppelt gezählten ab. Durch beide teilbar heißt: durch das kgV teilbar.'); },
]);

P4('zahlenraum', [
  () => { const n = R(120, 999), v = 9 + 2 * 90 + 3 * (n - 99);
    return T(`Wie viele Ziffern schreibst du, wenn du alle Zahlen von 1 bis ${n} aufschreibst?`, [num(v)], `1 bis 9: 9 Zahlen mit 1 Ziffer → 9<br>10 bis 99: 90 Zahlen mit 2 Ziffern → 180<br>100 bis ${n}: ${n - 99} Zahlen mit 3 Ziffern → ${3 * (n - 99)}<br>Zusammen: <b>${N(v)}</b>`, 'Teile in einstellige, zweistellige und dreistellige Zahlen auf.'); },
  () => { const a = R(2, 40) * 1000, step = pick([250, 500, 2500, 5000]), n = pick([4, 5, 8, 10]), b = a + step * n, k = R(1, n - 1) + R(0, 1) * .5;
    return T(`Auf einem Zahlenstrahl steht bei einem Strich ${N(a)} und ${n} gleich große Abschnitte weiter ${N(b)}. Welche Zahl gehört zu der Stelle ${N(k)} Abschnitte rechts von ${N(a)}?`, [num(a + step * k)], `Ein Abschnitt: (${N(b)} − ${N(a)}) : ${n} = ${N(step)}.<br>${N(k)} Abschnitte: ${N(k)} · ${N(step)} = ${N(step * k)}.<br>${N(a)} + ${N(step * k)} = <b>${N(a + step * k)}</b>`, 'Bestimme zuerst, wie viel ein Abschnitt wert ist. Auch halbe Abschnitte sind möglich.'); },
  () => { let d; do d = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6); while (!d.some(x => x % 2 === 0 && x !== 0) || !d.includes(0));
    const perms = a => a.length <= 1 ? [a] : a.flatMap((x, i) => perms([...a.slice(0, i), ...a.slice(i + 1)]).map(p => [x, ...p]));
    const ok = perms(d).filter(p => p[0] !== 0 && p[5] % 2 === 0).map(p => +p.join('')); const v = Math.min(...ok);
    return T(`Bilde aus den Ziffern ${d.join(', ')} die kleinste <b>gerade</b> sechsstellige Zahl. Jede Ziffer genau einmal.`, [num(v)], `Vorn darf keine 0 stehen, hinten muss eine gerade Ziffer stehen. Die vorderen Stellen so klein wie möglich, aber eine gerade Ziffer für die letzte Stelle aufheben.<br>Ergebnis: <b>${v}</b>`, 'Achte auf zwei Bedingungen gleichzeitig: nicht mit 0 anfangen, mit gerader Ziffer enden.'); },
  () => { const z = pick([7, 3, 5]), lo = 1, hi = pick([200, 300, 500, 1000]); let c = 0; for (let x = lo; x <= hi; x++) if (String(x).includes(String(z))) c++;
    const H = hi / 100 - (z < hi / 100 ? 1 : 0), base = H * 81, hiZ = String(hi).includes(String(z)), ohne = base - 1 + (hiZ ? 0 : 1);
    return T(`Wie viele der Zahlen von 1 bis ${N(hi)} enthalten mindestens einmal die Ziffer ${z}?`, [num(c)], `Geschickter über das Gegenteil: Zähle die Zahlen <b>ohne</b> die Ziffer ${z}.<br>Schreibe 0 bis ${hi - 1} dreistellig mit führenden Nullen (007, 042, …). Hunderterziffer: ${H} Möglichkeiten, Zehner- und Einerziffer je 9 → ${H} · 9 · 9 = ${base}.<br>Die 0 zählt nicht mit${hiZ ? '' : `, dafür kommt ${hi} dazu`}: ${ohne} Zahlen ohne ${z}.<br>Mit ${z}: ${N(hi)} − ${ohne} = <b>${hi - ohne}</b>`, 'Zähle lieber die Zahlen, in denen die Ziffer gar nicht vorkommt.'); },
]);

P4('schriftlich', [
  () => { let a, b, A0, B0, p, sols; do { a = R(1, 9); b = R(1, 9); A0 = 307 + 10 * a; B0 = 20 + b; p = A0 * B0; sols = []; for (let x = 0; x < 10; x++) for (let y = 0; y < 10; y++) if ((307 + 10 * x) * (20 + y) === p) sols.push([x, y]); } while (sols.length !== 1);
    return T(`Setze die fehlenden Ziffern ein: 3□7 · 2□ = ${N(p)}`, [num(a, { l: 'erste Lücke' }), num(b, { l: 'zweite Lücke' })], `Überschlag: ${N(p)} : 300 ≈ ${Math.round(p / 300)}, also liegt der zweite Faktor zwischen 20 und 29.<br>Die letzte Ziffer von ${N(p)} ist ${p % 10}: 7 · □ muss auf ${p % 10} enden, also □ = ${b}.<br>${N(p)} : 2${b} = ${A0}. Die Lücken sind <b>${a}</b> und <b>${b}</b>.`, 'Schau zuerst auf die letzte Ziffer des Ergebnisses. Dann teilen.'); },
  () => { const [s, l] = pick([[[4, 5, 6], 60], [[6, 8, 9], 72], [[7, 8, 9], 504], [[5, 6, 7], 210], [[3, 4, 7], 84]]), r = R(1, Math.min(...s) - 1), v = Math.ceil((1000 - r) / l) * l + r;
    return T(`Welches ist die kleinste vierstellige Zahl, die bei Division durch ${s.join(', ')} jeweils den Rest ${r} lässt?`, [num(v)], `Zieht man ${r} ab, ist die Zahl durch ${s.join(', ')} teilbar, also durch das kgV ${l}.<br>Kleinstes Vielfaches von ${l} mit Zahl + ${r} ≥ 1000: ${N(v - r)}.<br>${N(v - r)} + ${r} = <b>${N(v)}</b>`, 'Zahl minus Rest ist durch alle Teiler teilbar.'); },
  () => { const n = R(10, 49), z = Math.floor(n / 5) + Math.floor(n / 25);
    return T(`Auf wie viele Nullen endet das Produkt 2 · 4 · 6 · 8 · … · ${2 * n}?`, [num(z)], `Jede Null am Ende entsteht aus einem Faktor 2 und einem Faktor 5. Faktoren 2 gibt es reichlich.<br>Umschreiben: 2 · 4 · 6 · … · ${2 * n} = (2 · 1) · (2 · 2) · (2 · 3) · … · (2 · ${n}). Die Fünfen stecken also in 1 · 2 · 3 · … · ${n}.<br>Vielfache von 5 bis ${n}: ${Math.floor(n / 5)}${Math.floor(n / 25) ? `; Vielfache von 25 bringen eine zweite 5: ${Math.floor(n / 25)}` : ''}.<br>Nullen: <b>${z}</b>`, 'Eine Null am Ende = Faktor 10 = 2 · 5. Zähle die Fünfen.'); },
  () => { const d = R(7, 13), first = Math.ceil(100 / d) * d, last = Math.floor(999 / d) * d, n = (last - first) / d + 1, v = (first + last) * n / 2;
    return T(`Berechne die Summe aller dreistelligen Zahlen, die durch ${d} teilbar sind.`, [num(v)], `Kleinste: ${first}, größte: ${last}, Anzahl: (${last} − ${first}) : ${d} + 1 = ${n}.<br>Trick (Gauß): Erste und letzte, zweite und vorletzte … ergeben jeweils ${first + last}.<br>${first + last} · ${n} : 2 = <b>${N(v)}</b>`, 'Paare von außen nach innen bilden: Jedes Paar hat dieselbe Summe.'); },
]);

P4('groessen-gs', [
  () => { let a, b, s1, s2, t; do { a = pick([12, 15, 18, 20, 24]); b = pick([8, 10, 14, 16, 25]); s1 = 6 * 60 + R(0, 20); s2 = 6 * 60 + R(0, 20); t = null; for (let x = Math.max(s1, s2); x < s1 + 600; x++) if ((x - s1) % a === 0 && (x - s2) % b === 0) { t = x; break; } } while (t === null || t === Math.max(s1, s2));
    return T(`Ein Bus fährt ab ${uhr(s1)} Uhr alle ${a} Minuten. Eine Bahn fährt an derselben Haltestelle ab ${uhr(s2)} Uhr alle ${b} Minuten. Wann fahren beide zum ersten Mal gleichzeitig?`, [num(Math.floor(t / 60), { l: 'Stunde' }), num(t % 60, { l: 'Minute' })], `Bus: ${[0, 1, 2, 3, 4].map(k => uhr(s1 + k * a)).join('; ')}; …<br>Bahn: ${[0, 1, 2, 3, 4].map(k => uhr(s2 + k * b)).join('; ')}; …<br>Erste gemeinsame Zeit: <b>${uhr(t)} Uhr</b>`, 'Schreibe beide Fahrpläne als Listen auf und vergleiche.'); },
  () => { const h = R(1, 11), m = pick([10, 15, 20, 25, 35, 40, 45, 50]); let w = Math.abs(30 * h - 5.5 * m); if (w > 180) w = 360 - w;
    return T(`Welchen Winkel bilden Stunden- und Minutenzeiger einer Uhr um ${h}:${String(m).padStart(2, '0')} Uhr? (der kleinere Winkel)`, [ap(w, '°', 1)], `Minutenzeiger: ${m} · 6° = ${6 * m}° (pro Minute 6°).<br>Stundenzeiger: ${h} · 30° + ${m} · 0,5° = ${N(30 * h + .5 * m)}° (er wandert pro Minute 0,5° weiter).<br>Unterschied: ${N(Math.abs(30 * h + .5 * m - 6 * m))}°${Math.abs(30 * h - 5.5 * m) > 180 ? `, der kleinere Winkel ist 360° − ${N(Math.abs(30 * h - 5.5 * m))}°` : ''} → <b>${N(w)}°</b>`, 'Der Stundenzeiger steht nicht genau auf der Zahl, er wandert mit.'); },
  () => { const n = R(8, 16); let c = 0; for (let f = 0; f * 5 <= n; f++) for (let z = 0; z * 2 + f * 5 <= n; z++) c++;
    return T(`Auf wie viele Arten kann man genau ${n} € mit 1-€-, 2-€- und 5-€-Münzen bezahlen? (Nur die Anzahl der Münzen jeder Sorte zählt, nicht die Reihenfolge.)`, [num(c)], `Systematisch nach der Zahl der 5-€-Münzen ordnen. Für jede Zahl von 5-€-Münzen: so viele 2-€-Münzen wie möglich, dann eine weniger usw.; der Rest sind 1-€-Münzen.<br>${[...Array(Math.floor(n / 5) + 1).keys()].map(f => `${f} × 5 €: ${Math.floor((n - 5 * f) / 2) + 1} ${Math.floor((n - 5 * f) / 2) ? 'Möglichkeiten' : 'Möglichkeit'}`).join('<br>')}<br>Zusammen: <b>${c}</b>`, 'Ordne systematisch: erst nach 5-€-Münzen, dann nach 2-€-Münzen.'); },
  () => { const a = R(12, 25) * 10, b = R(6, 20) * 10, x = pick([3, 4]), y = pick([1, 2]), s1 = x * a + 2 * b, s2 = y * a + 2 * b;
    return T(`${x} Äpfel und 2 Birnen wiegen zusammen ${N(s1)} g. ${y} ${y === 1 ? 'Apfel' : 'Äpfel'} und 2 Birnen wiegen ${N(s2)} g. Alle Äpfel sind gleich schwer, alle Birnen auch. Wie schwer ist eine Birne?`, [num(b, { u: 'g' })], `Unterschied: ${x - y} Äpfel wiegen ${N(s1)} g − ${N(s2)} g = ${N(s1 - s2)} g, also ein Apfel ${N(a)} g.<br>2 Birnen: ${N(s2)} g − ${y} · ${N(a)} g = ${N(2 * b)} g.<br>Eine Birne: <b>${N(b)} g</b>`, 'Vergleiche beide Angaben: Was ist der Unterschied?'); },
]);

P4('formen', [
  () => { const n = R(4, 8); let s = 0; for (let k = 1; k <= n; k++) s += k * k;
    return T(`Wie viele Quadrate (alle Größen) findest du in einem Gitter aus ${n} × ${n} Kästchen?`, [num(s)], `${[...Array(n).keys()].map(i => `${i + 1} × ${i + 1}: ${(n - i) ** 2}`).join('<br>')}<br>Zusammen: <b>${s}</b>`, 'Zähle getrennt: Wie viele 1×1-Quadrate, 2×2-Quadrate, …?'); },
  () => { const m = R(2, 3), n = R(3, 6), v = C2(m + 1) * C2(n + 1);
    return T(`Wie viele Rechtecke (alle Größen, auch Quadrate) gibt es in einem Gitter aus ${m} × ${n} Kästchen?`, [num(v)], `Ein Rechteck ist durch 2 von ${m + 1} waagerechten und 2 von ${n + 1} senkrechten Linien festgelegt.<br>Waagerecht: ${C2(m + 1)} Möglichkeiten, senkrecht: ${C2(n + 1)} Möglichkeiten.<br>${C2(m + 1)} · ${C2(n + 1)} = <b>${v}</b>`, 'Jedes Rechteck wird von zwei waagerechten und zwei senkrechten Gitterlinien begrenzt.'); },
  () => { const n = R(3, 7), k = R(0, 3), v = [(n - 2) ** 3, 6 * (n - 2) ** 2, 12 * (n - 2), 8][k], w = ['keine', 'genau eine', 'genau zwei', 'genau drei'][k];
    return T(`Ein großer Würfel aus ${n} · ${n} · ${n} = ${n ** 3} kleinen Würfeln wird außen rot angemalt. Wie viele kleine Würfel haben ${w} rote Seite${k === 1 ? '' : 'n'}?`, [num(v)], `Ecken: 8 Würfel mit 3 roten Seiten.<br>Kanten (ohne Ecken): 12 · ${n - 2} = ${12 * (n - 2)} Würfel mit 2 roten Seiten.<br>Flächen (ohne Rand): 6 · ${n - 2} · ${n - 2} = ${6 * (n - 2) ** 2} Würfel mit 1 roten Seite.<br>Innen: ${n - 2} · ${n - 2} · ${n - 2} = ${(n - 2) ** 3} ohne Farbe.<br>Gesucht: <b>${v}</b>`, 'Ecken, Kanten, Flächen und Inneres getrennt zählen.'); },
  () => { const s = R(8, 15), t = R(2, s - 4);
    return T(`Aus einer Ecke eines Quadrats mit ${s} cm Seitenlänge wird ein Quadrat mit ${t} cm Seitenlänge herausgeschnitten. Berechne Umfang und Flächeninhalt der Restfigur.`, [num(4 * s, { l: 'u', u: 'cm' }), num(s * s - t * t, { l: 'A', u: 'cm²' })], `Umfang: Die zwei weggeschnittenen Kanten werden durch zwei gleich lange neue Kanten ersetzt. Der Umfang bleibt 4 · ${s} cm = <b>${4 * s} cm</b>.<br>Fläche: ${s * s} cm² − ${t * t} cm² = <b>${s * s - t * t} cm²</b>`, 'Der Umfang ändert sich nicht, die Fläche schon.'); },
]);

P4('muster-daten', [
  () => { const a = R(1, 3), b = R(-3, 5), c = R(-4, 6), f = n => a * n * n + b * n + c, k = R(7, 10);
    return T(`Setze die Zahlenfolge fort: ${[1, 2, 3, 4, 5].map(f).map(N).join('; ')}; … Welche Zahl steht an ${k}. Stelle?`, [num(f(k))], `Differenzen: ${[1, 2, 3, 4].map(n => f(n + 1) - f(n)).join('; ')} – sie wachsen jedes Mal um ${2 * a}.<br>Weiter: ${[5, 6, 7, 8, 9].slice(0, k - 5).map(n => `${N(f(n))} + ${f(n + 1) - f(n)} = ${N(f(n + 1))}`).join('<br>')}<br>An ${k}. Stelle: <b>${N(f(k))}</b>`, 'Bilde die Differenzen und dann die Differenzen der Differenzen.'); },
  () => { const z = R(4, 6), even = Math.random() < .5; let c = 0; for (let x = 1; x <= z; x++) for (let y = 1; y <= z; y++) for (let w = 1; w <= z; w++) if (x !== y && y !== w && x !== w && (!even || w % 2 === 0)) c++;
    const ev = Math.floor(z / 2);
    return T(`Wie viele dreistellige Zahlen kann man aus den Ziffern 1 bis ${z} bilden, wenn jede Ziffer höchstens einmal vorkommt${even ? ' und die Zahl gerade sein soll' : ''}?`, [num(c)], even ? `Letzte Stelle zuerst: ${ev} gerade Ziffern.<br>Erste Stelle: ${z - 1} übrige Ziffern, mittlere: ${z - 2}.<br>${ev} · ${z - 1} · ${z - 2} = <b>${c}</b>` : `Erste Stelle: ${z}, zweite: ${z - 1}, dritte: ${z - 2} Möglichkeiten.<br>${z} · ${z - 1} · ${z - 2} = <b>${c}</b>`, even ? 'Fang mit der Stelle an, die eine Bedingung hat.' : 'Zähle für jede Stelle die Möglichkeiten und multipliziere.'); },
  () => { const n = R(4, 6), a = R(60, 80) / 10, b = round(a + pick([.2, .3, .4, .5]), 1), need = round((n + 1) * b - n * a, 1);
    if (need > 15 || need < 0) return T('Nach 4 Tests hat Mia im Schnitt 11 Punkte. Wie viele Punkte braucht sie im 5. Test für einen Schnitt von 12 Punkten?', [num(16)], 'Bisher: 4 · 11 = 44 Punkte. Ziel: 5 · 12 = 60 Punkte. Nötig: 60 − 44 = <b>16</b>', 'Rechne mit Summen statt mit Durchschnitten.');
    return T(`Nach ${n} Tests hat Mia im Schnitt ${N(a)} Punkte. Wie viele Punkte braucht sie im ${n + 1}. Test, damit ihr Schnitt genau ${N(b)} Punkte beträgt?`, [ap(need, '', 1)], `Bisherige Summe: ${n} · ${N(a)} = ${N(n * a)}.<br>Benötigte Summe: ${n + 1} · ${N(b)} = ${N((n + 1) * b)}.<br>Nötig: ${N((n + 1) * b)} − ${N(n * a)} = <b>${N(need)}</b>`, 'Rechne mit Summen statt mit Durchschnitten.'); },
  () => { const x = R(1, 6), y = R(1, 6), t = [x, y]; for (let i = 2; i < 7; i++) t.push(t[i - 1] + t[i - 2]);
    return T(`In einer Folge ist jede Zahl die Summe der beiden Zahlen davor. Die 5. Zahl ist ${t[4]}, die 7. Zahl ist ${t[6]}. Wie heißen die 1. und die 2. Zahl?`, [num(x, { l: '1. Zahl' }), num(y, { l: '2. Zahl' })], `6. Zahl = 7. − 5. = ${t[6]} − ${t[4]} = ${t[5]}.<br>4. Zahl = 6. − 5. = ${t[3]}; 3. Zahl = 5. − 4. = ${t[2]}; 2. Zahl = 4. − 3. = ${t[1]}; 1. Zahl = 3. − 2. = ${t[0]}.<br>Lösung: <b>${x}</b> und <b>${y}</b>`, 'Rechne rückwärts: Jede Zahl ist die Differenz der beiden Zahlen danach.'); },
]);

/* ===================== Klasse 5/6 ===================== */

P4('teilbarkeit', [
  () => { const [p, q, r] = shuffle([2, 3, 5, 7]).slice(0, 3).sort((a, b) => a - b), a = R(1, 3), b = R(1, 2), c = R(1, 2), n = p ** a * q ** b * r ** c, v = (a + 1) * (b + 1) * (c + 1);
    return T(`Wie viele Teiler hat die Zahl ${N(n)}? (1 und ${N(n)} zählen mit)`, [num(v)], `Primfaktoren: ${N(n)} = ${[[p, a], [q, b], [r, c]].map(([x, e]) => e > 1 ? `${x}<sup>${e}</sup>` : x).join(' · ')}.<br>Jeder Teiler nimmt von ${p} 0 bis ${a}, von ${q} 0 bis ${b}, von ${r} 0 bis ${c} Faktoren: ${a + 1} · ${b + 1} · ${c + 1} Möglichkeiten.<br>Anzahl: <b>${v}</b>`, 'Zerlege in Primfaktoren. Wie viele Möglichkeiten gibt es für jeden Primfaktor?'); },
  () => { const g = R(2, 12), x = pick([2, 3, 5, 7]), y = pick([4, 9, 11, 13].filter(k => gcd(k, x) === 1)), a = g * x, b = g * y, k = g * x * y;
    return T(`Zwei Zahlen haben den ggT ${g} und das kgV ${k}. Eine der Zahlen ist ${a}. Wie heißt die andere?`, [num(b)], `Es gilt immer: ggT · kgV = Produkt der beiden Zahlen.<br>${g} · ${k} = ${g * k}; ${g * k} : ${a} = <b>${b}</b><br>Probe: ggT(${a}; ${b}) = ${g}, kgV = ${k}.`, 'ggT · kgV = erste Zahl · zweite Zahl.'); },
  () => { const [S, p] = pick([[[2, 3, 4, 5, 6], 7], [[2, 3, 4], 5], [[3, 4, 5], 7], [[2, 4, 5], 3], [[2, 3, 5], 7]]), r = 1, l = S.reduce(lcm); let x = l + r; while (x % p) x += l;
    return T(`Welche ist die kleinste Zahl größer als 1, die bei Division durch ${S.join(', ')} jeweils den Rest 1 lässt und durch ${p} teilbar ist?`, [num(x)], `Rest 1 bei allen heißt: Zahl − 1 ist durch das kgV ${l} teilbar. Kandidaten: ${[1, 2, 3, 4, 5, 6].map(k => k * l + 1).join(', ')}, …<br>Davon die erste, die durch ${p} teilbar ist: <b>${x}</b>`, 'Rest 1 überall → Zahl − 1 ist ein Vielfaches des kgV.'); },
  () => { const [d, rule] = pick([[12, '3 und 4'], [36, '4 und 9'], [18, '2 und 9'], [15, '3 und 5'], [45, '5 und 9']]), a = R(1, 9), c = R(0, 9); let n = 0; const L = [];
    for (let x = 0; x < 10; x++) for (let y = 0; y < 10; y++) { const z = +`${a}${x}${c}${y}`; if (z % d === 0) { n++; L.push(z); } }
    return T(`In der Zahl ${a}□${c}□ fehlen zwei Ziffern. Wie viele Möglichkeiten gibt es, die Lücken so zu füllen, dass die Zahl durch ${d} teilbar ist?`, [num(n)], `Durch ${d} teilbar heißt durch ${rule} teilbar. Prüfe zuerst die Endstelle(n), dann die Quersumme.<br>Möglich: ${L.length ? L.join(', ') : 'keine'}<br>Anzahl: <b>${n}</b>`, `${d} = Produkt aus ${rule}. Prüfe beide Regeln.`); },
]);

P4('brueche', [
  () => { const n = R(5, 15);
    return T(`Berechne und kürze: ${F(1, '1 · 2')} + ${F(1, '2 · 3')} + ${F(1, '3 · 4')} + … + ${F(1, `${n} · ${n + 1}`)}`, [A.frac(n, n + 1)], `Trick: ${F(1, 'k · (k + 1)')} = ${F(1, 'k')} − ${F(1, 'k + 1')}, z. B. ${F(1, 6)} = ${F(1, 2)} − ${F(1, 3)}.<br>Summe = (1 − ${F(1, 2)}) + (${F(1, 2)} − ${F(1, 3)}) + … + (${F(1, n)} − ${F(1, n + 1)}).<br>Alles in der Mitte hebt sich auf: 1 − ${F(1, n + 1)} = <b>${F(n, n + 1)}</b>`, 'Schreibe 1/6 als 1/2 − 1/3 und 1/12 als 1/3 − 1/4. Was fällt dir auf?'); },
  () => { let a, b, c, d; do { b = R(3, 9); d = R(3, 9); a = R(1, b - 1); c = R(1, d - 1); } while (a * d === b * c || gcd(a, b) > 1 || gcd(c, d) > 1);
    const [n, m] = LP.red(a * d + c * b, 2 * b * d);
    return T(`Welcher Bruch liegt genau in der Mitte zwischen ${F(a, b)} und ${F(c, d)}? Gib ihn gekürzt an.`, [A.frac(n, m, { red: true })], `Mitte = (${F(a, b)} + ${F(c, d)}) : 2.<br>${F(a, b)} + ${F(c, d)} = ${F(a * d, b * d)} + ${F(c * b, b * d)} = ${F(a * d + c * b, b * d)}.<br>Halbieren: ${F(a * d + c * b, 2 * b * d)} = <b>${F(n, m)}</b>`, 'Die Mitte zweier Zahlen ist ihr Mittelwert.'); },
  () => { const n = R(5, 20), [x, y] = LP.red(n + 1, 2);
    return T(`Berechne: (1 + ${F(1, 2)}) · (1 + ${F(1, 3)}) · (1 + ${F(1, 4)}) · … · (1 + ${F(1, n)})`, [A.frac(n + 1, 2)], `Jede Klammer umschreiben: ${F(3, 2)} · ${F(4, 3)} · ${F(5, 4)} · … · ${F(n + 1, n)}.<br>Jeder Zähler kürzt sich mit dem nächsten Nenner. Übrig: ${F(n + 1, 2)}${y === 1 ? ` = ${x}` : ''}.<br>Ergebnis: <b>${FR(n + 1, 2)}</b>`, 'Schreibe jede Klammer als einen Bruch.'); },
  () => { const a = R(2, 4), rest = (a - 1) / a * a / (a + 1) * (a + 1) / (a + 2), k = R(2, 8), end = k * (a - 1), start = end * (a + 2) / (a - 1);
    return T(`Lena gibt zuerst ${F(1, a)} ihres Geldes aus, dann ${F(1, a + 1)} vom Rest, dann ${F(1, a + 2)} vom neuen Rest. Jetzt hat sie noch ${end} €. Wie viel Geld hatte sie am Anfang?`, [num(start, { u: '€' })], `Nach jedem Schritt bleibt: ${F(a - 1, a)}, dann ${F(a, a + 1)}, dann ${F(a + 1, a + 2)} des Betrags.<br>${F(a - 1, a)} · ${F(a, a + 1)} · ${F(a + 1, a + 2)} = ${FR(a - 1, a + 2)} des Anfangsbetrags.<br>${FR(a - 1, a + 2)} entsprechen ${end} €, also Anfang = ${end} : ${FR(a - 1, a + 2)} = <b>${start} €</b>`, 'Rechne aus, welcher Anteil am Ende übrig bleibt. Kürze dabei geschickt.'); },
]);

P4('groessen', [
  () => { const m = pick([25000, 50000, 20000]), c = R(40, 140) / 10, v = pick([4, 5, 12, 15]), km = c * m / 100000, t = round(km / v * 60, 0);
    return T(`Auf einer Wanderkarte im Maßstab 1 : ${N(m)} ist ein Weg ${N(c)} cm lang. Wie viele Minuten braucht man bei ${v} km/h?`, [A.num(t, { u: 'min', tol: 1 })], `Wirkliche Länge: ${N(c)} cm · ${N(m)} = ${N(c * m)} cm = ${N(km)} km.<br>Zeit: ${N(km)} km : ${v} km/h = ${N(km / v, 3)} h.<br>${N(km / v, 3)} · 60 min ≈ <b>${t} min</b>`, 'Erst in Kilometer umrechnen, dann Zeit = Weg : Geschwindigkeit.'); },
  () => { const a = R(6, 12) * 10, b = R(3, 6) * 10, h = R(4, 7) * 10, u = R(2, 8), v = a * b * (h - u) / 1000;
    return T(`Ein Aquarium ist innen ${a} cm lang, ${b} cm breit und ${h} cm hoch. Es wird bis ${u} cm unter den Rand gefüllt. Wie viele Liter Wasser sind darin?`, [ap(v, 'l', 1)], `Wasserhöhe: ${h} cm − ${u} cm = ${h - u} cm.<br>V = ${a} cm · ${b} cm · ${h - u} cm = ${N(a * b * (h - u))} cm³.<br>1 l = 1 dm³ = 1000 cm³ → <b>${N(v)} l</b>`, '1 Liter = 1000 cm³.'); },
  () => { const h = R(6, 20), mi = R(0, 59), dh = R(1, 4), dm = R(5, 55), late = R(7, 48), t = (h * 60 + mi + dh * 60 + dm + late) % (24 * 60);
    return T(`Ein Zug fährt um ${uhr(h * 60 + mi)} Uhr ab. Die Fahrt dauert planmäßig ${dh} h ${dm} min, unterwegs sammelt er ${late} min Verspätung. Wann kommt er an?`, [num(Math.floor(t / 60), { l: 'Stunde' }), num(t % 60, { l: 'Minute' })], `Gesamtdauer: ${dh} h ${dm} min + ${late} min = ${dh} h ${dm + late} min${dm + late >= 60 ? ` = ${dh + 1} h ${dm + late - 60} min` : ''}.<br>${uhr(h * 60 + mi)} Uhr + ${Math.floor((dh * 60 + dm + late) / 60)} h ${(dh * 60 + dm + late) % 60} min = <b>${uhr(t)} Uhr</b>`, 'Erst die Minuten zusammenzählen und über 60 umrechnen.'); },
  () => { const ha = pick([.35, .48, .6, .72, 1.2]), b = pick([12.5, 25, 20, 16, 8]), n = round(ha * 10000 / b, 4);
    return T(`Ein Feld ist ${N(ha)} ha groß. Es wird in gleich große Beete von je ${N(b)} m² aufgeteilt. Wie viele Beete entstehen?`, [num(n)], `1 ha = 100 a = 10 000 m², also ${N(ha)} ha = ${N(ha * 10000)} m².<br>${N(ha * 10000)} m² : ${N(b)} m² = <b>${N(n)}</b>`, 'Erst in m² umrechnen: 1 ha = 10 000 m².'); },
]);

P4('gleichungen-56', [
  () => { let K, a, c, b; do { K = R(4, 12); a = R(4, 7); c = R(2, a - 1); b = K * (a - c) / (c - 1); } while (!Number.isInteger(b) || b < 2 || b > 30);
    return T(`Eine Mutter ist heute ${a}-mal so alt wie ihr Kind. In ${b} Jahren ist sie nur noch ${c}-mal so alt. Wie alt ist das Kind heute?`, [num(K, { u: 'Jahre' })], `Kind heute: x Jahre, Mutter: ${a}x.<br>In ${b} Jahren: ${a}x + ${b} = ${c} · (x + ${b}) = ${c}x + ${c * b}.<br>${a - c}x = ${c * b - b} → x = <b>${K}</b><br>Probe: Mutter ${a * K}, in ${b} Jahren ${a * K + b} = ${c} · ${K + b}.`, 'Stelle eine Gleichung auf: Mutter = a · Kind, heute und später.'); },
  () => { const x = 2 * R(2, 30) + 1, n = pick([3, 5, 7]), S = n * (x + n - 1);
    return T(`Die Summe von ${n} aufeinanderfolgenden ungeraden Zahlen ist ${S}. Wie heißt die größte dieser Zahlen?`, [num(x + 2 * (n - 1))], `Die mittlere Zahl ist der Durchschnitt: ${S} : ${n} = ${S / n}.<br>Die Zahlen liegen im Abstand 2: ${[...Array(n).keys()].map(i => x + 2 * i).join(', ')}.<br>Größte: <b>${x + 2 * (n - 1)}</b>`, 'Bei gleichmäßigen Abständen ist die mittlere Zahl der Durchschnitt.'); },
  () => { const h = R(5, 30), k = R(5, 30), K = h + k, B = 2 * h + 4 * k;
    return T(`Auf einem Hof leben Hühner und Kaninchen. Zusammen haben sie ${K} Köpfe und ${B} Beine. Wie viele Kaninchen sind es?`, [num(k)], `Hätten alle ${K} Tiere 2 Beine, wären es ${2 * K} Beine.<br>Es sind ${B} − ${2 * K} = ${B - 2 * K} Beine mehr. Jedes Kaninchen bringt 2 zusätzliche Beine.<br>${B - 2 * K} : 2 = <b>${k}</b> Kaninchen`, 'Stell dir vor, alle Tiere wären Hühner. Wie viele Beine fehlen dann?'); },
  () => { const g = pick([3.5, 4, 4.2, 3.9]), p = pick([1.8, 2.1, 2.4, 2.25]), c = R(20, 45), x = Math.floor((c - g) / p + 1e-9);
    return T(`Ein Taxi kostet ${N(g, 2)} € Grundgebühr und ${N(p, 2)} € pro gefahrenem Kilometer. Wie viele ganze Kilometer kann man höchstens fahren, wenn man ${c} € hat?`, [num(x, { u: 'km' })], `${N(g, 2)} + ${N(p, 2)} · x ≤ ${c}<br>${N(p, 2)} · x ≤ ${N(c - g, 2)}<br>x ≤ ${N((c - g) / p, 3)}<br>Höchstens <b>${x} km</b> (nicht aufrunden, sonst reicht das Geld nicht).`, 'Stelle eine Ungleichung auf und runde am Ende passend.'); },
]);

P4('winkel', [
  () => { const y = R(20, 40), d = 180 - 4 * y;
    return T(`Zwei Geraden schneiden sich. Ein Winkel ist um ${d}° größer als das Dreifache seines Nebenwinkels. Wie groß ist der kleinere der beiden Winkel?`, [num(y, { u: '°' })], `Nebenwinkel: y, Winkel: 3y + ${d}. Zusammen 180°:<br>4y + ${d} = 180 → 4y = ${180 - d} → y = <b>${y}°</b><br>Der andere Winkel: ${3 * y + d}°.`, 'Nebenwinkel ergeben zusammen 180°.'); },
  () => { const w = R(15, 80);
    return T(`Ein Punkt wird erst an der Geraden g und dann an der Geraden h gespiegelt. g und h schneiden sich im Punkt S unter einem Winkel von ${w}°. Um welchen Winkel wurde der Punkt insgesamt um S gedreht?`, [num(2 * w, { u: '°' })], `Zwei Spiegelungen an sich schneidenden Geraden ergeben eine Drehung um den Schnittpunkt.<br>Der Drehwinkel ist doppelt so groß wie der Winkel zwischen den Geraden: 2 · ${w}° = <b>${2 * w}°</b>`, 'Probiere es mit Geodreieck oder Spiegel aus: Wie hängt die Drehung vom Winkel zwischen den Spiegelachsen ab?'); },
  () => { const n = pick([3, 4, 5, 6, 8, 9, 10, 12, 15, 18]), a = 360 / n;
    return T(`Eine Figur wird durch eine Drehung um ${N(a)}° um ihren Mittelpunkt auf sich selbst abgebildet, und ${N(a)}° ist der kleinste solche Winkel. Wie viele verschiedene Drehungen zwischen 0° und 360° (beide ausgeschlossen) bilden sie auf sich ab?`, [num(n - 1)], `Alle Vielfachen von ${N(a)}° unter 360°: ${[...Array(n - 1).keys()].map(k => N((k + 1) * a) + '°').join(', ')}.<br>Das sind 360 : ${N(a)} − 1 = <b>${n - 1}</b>`, 'Wenn eine Drehung passt, passen auch ihre Vielfachen.'); },
  () => { const h = R(1, 10), m = round(60 * h / 11, 1);
    return T(`Um ${h} Uhr stehen Stunden- und Minutenzeiger in einem bestimmten Winkel. Nach wie vielen Minuten liegen sie zum ersten Mal genau übereinander? (auf eine Nachkommastelle)`, [ap(60 * h / 11, 'min', 1)], `Der Minutenzeiger dreht 6° pro Minute, der Stundenzeiger 0,5°. Er holt also 5,5° pro Minute auf.<br>Vorsprung des Stundenzeigers um ${h} Uhr: ${30 * h}°.<br>${30 * h}° : 5,5° pro min = ${N(60 * h / 11, 3)} min ≈ <b>${N(m)} min</b>`, 'Wie viel Grad holt der Minutenzeiger pro Minute auf?'); },
]);

P4('dreiecke', [
  () => { const n = R(5, 20), S = (n - 2) * 180;
    return T(`Die Innenwinkel eines Vielecks ergeben zusammen ${N(S)}°. Wie viele Ecken hat es?`, [num(n)], `Ein n-Eck lässt sich von einer Ecke aus in n − 2 Dreiecke zerlegen: Innenwinkelsumme = (n − 2) · 180°.<br>${N(S)}° : 180° = ${n - 2}, also n = <b>${n}</b>`, 'Zerlege das Vieleck von einer Ecke aus in Dreiecke.'); },
  () => { const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]), w = 180 - 360 / n;
    return T(`In einem regelmäßigen Vieleck ist jeder Innenwinkel ${N(w)}° groß. Wie viele Ecken hat es?`, [num(n)], `Jeder Außenwinkel: 180° − ${N(w)}° = ${N(360 / n)}°. Alle Außenwinkel ergeben zusammen 360°.<br>360° : ${N(360 / n)}° = <b>${n}</b>`, 'Nutze die Außenwinkel: Zusammen ergeben sie immer 360°.'); },
  () => { let a, b, c; do { a = R(1, 6); b = R(1, 6); c = R(1, 8); } while (180 % (a + b + c) || new Set([a, b, c]).size < 3); const k = 180 / (a + b + c), mx = Math.max(a, b, c) * k;
    return T(`Die Winkel eines Dreiecks stehen im Verhältnis α : β : γ = ${a} : ${b} : ${c}. Wie groß ist der größte Winkel?`, [num(mx, { u: '°' })], `${a} + ${b} + ${c} = ${a + b + c} Teile entsprechen 180°.<br>1 Teil = ${k}°.<br>Größter Winkel: ${Math.max(a, b, c)} · ${k}° = <b>${mx}°</b>`, 'Zähle die Teile zusammen. Wie viel Grad ist ein Teil?'); },
  () => { let d, g; do { d = R(3, 40); g = (180 - 2 * d) / 3; } while (!Number.isInteger(g) || g < 10);
    return T(`In einem gleichschenkligen Dreieck ist jeder Basiswinkel um ${d}° größer als der Winkel an der Spitze. Wie groß ist der Winkel an der Spitze?`, [num(g, { u: '°' })], `Spitze: γ, Basiswinkel: γ + ${d}° (beide gleich).<br>γ + 2 · (γ + ${d}°) = 180° → 3γ + ${2 * d}° = 180° → γ = <b>${g}°</b>`, 'Die beiden Basiswinkel sind gleich groß.'); },
]);

P4('flaechen', [
  () => { let a, b; do { a = R(3, 15); b = R(3, 15); } while (a === b); const u = 2 * (a + b), A0 = a * b;
    return T(`Ein Rechteck hat den Umfang ${u} cm und den Flächeninhalt ${A0} cm². Wie lang ist die längere Seite?`, [num(Math.max(a, b), { u: 'cm' })], `a + b = ${u} : 2 = ${a + b} und a · b = ${A0}.<br>Zahlenpaare mit Summe ${a + b} probieren: … ${Math.min(a, b)} · ${Math.max(a, b)} = ${A0} ✓<br>Längere Seite: <b>${Math.max(a, b)} cm</b>`, 'Halber Umfang = a + b. Suche zwei Zahlen mit dieser Summe und dem passenden Produkt.'); },
  () => { const k = R(2, 9), V = k ** 3;
    return T(`Ein Würfel hat das Volumen ${V} cm³. Wie groß ist seine Oberfläche?`, [num(6 * k * k, { u: 'cm²' })], `Kante: Welche Zahl hoch 3 ergibt ${V}? ${k} · ${k} · ${k} = ${V}, also a = ${k} cm.<br>O = 6 · a · a = 6 · ${k * k} cm² = <b>${6 * k * k} cm²</b>`, 'Bestimme zuerst die Kantenlänge.'); },
  () => { const a = R(4, 10), b = R(3, 6), t = R(8, 15) * 10, q = pick([200, 250, 400, 500]), l = a * b * t * 10, h = l / q / 60;
    return T(`Ein Becken ist ${a} m lang und ${b} m breit. Es soll ${t} cm hoch mit Wasser gefüllt werden. Ein Schlauch liefert ${q} l pro Minute. Wie viele Stunden dauert das? (auf eine Nachkommastelle)`, [ap(h, 'h', 1)], `V = ${a} m · ${b} m · ${N(t / 100)} m = ${N(a * b * t / 100)} m³ = ${N(l)} l.<br>${N(l)} l : ${q} l/min = ${N(l / q)} min.<br>${N(l / q)} min : 60 ≈ <b>${N(round(h, 1))} h</b>`, '1 m³ = 1000 l. Alles in dieselben Einheiten bringen.'); },
  () => { const A1 = R(8, 14), B1 = R(6, 12), a = R(2, A1 - 3), b = R(2, B1 - 3);
    return T(`Eine L-förmige Terrasse entsteht aus einem Rechteck ${A1} m × ${B1} m, aus dem an einer Ecke ein Rechteck ${a} m × ${b} m fehlt. Wie viele Meter Randstein braucht man rundherum und wie groß ist die Fläche?`, [num(2 * (A1 + B1), { l: 'Rand', u: 'm' }), num(A1 * B1 - a * b, { l: 'Fläche', u: 'm²' })], `Rand: Die Einbuchtung verschiebt nur Kanten, der Umfang bleibt wie beim großen Rechteck: 2 · (${A1} + ${B1}) = <b>${2 * (A1 + B1)} m</b>.<br>Fläche: ${A1 * B1} − ${a * b} = <b>${A1 * B1 - a * b} m²</b>`, 'Der Umfang ändert sich durch eine Ecke nicht.'); },
]);

P4('zuordnungen', [
  () => { let a, b, c, d, e, v; do { a = R(2, 6); c = R(2, 8); b = a * c * R(3, 20); d = R(2, 9); e = R(2, 10); v = b * d * e / (a * c); } while (!Number.isInteger(v) || d === a);
    return T(`${a} Maschinen stellen in ${c} Stunden ${N(b)} Teile her. Wie viele Teile stellen ${d} Maschinen in ${e} Stunden her?`, [num(v)], `1 Maschine in 1 Stunde: ${N(b)} : ${a} : ${c} = ${N(b / (a * c))} Teile.<br>${d} Maschinen in ${e} Stunden: ${N(b / (a * c))} · ${d} · ${e} = <b>${N(v)}</b>`, 'Rechne zuerst auf 1 Maschine und 1 Stunde zurück.'); },
  () => { let a, b, c, d, rest; do { a = R(4, 12); b = R(6, 20); c = R(1, b - 2); d = R(1, 8); rest = a * (b - c) / (a + d); } while (!Number.isInteger(rest));
    return T(`${a} Arbeiter würden für einen Auftrag ${b} Tage brauchen. Nach ${c} Tagen kommen ${d} weitere Arbeiter dazu. Wie viele Tage dauert der Auftrag insgesamt?`, [num(c + rest, { u: 'Tage' })], `Ganzer Auftrag: ${a} · ${b} = ${a * b} Arbeitertage.<br>Nach ${c} Tagen erledigt: ${a * c} Arbeitertage, Rest: ${a * (b - c)}.<br>Jetzt ${a + d} Arbeiter: ${a * (b - c)} : ${a + d} = ${rest} Tage.<br>Insgesamt: ${c} + ${rest} = <b>${c + rest} Tage</b>`, 'Rechne in „Arbeitertagen“: Arbeiter mal Tage.'); },
  () => { const [a, b] = pick([[3, 6], [4, 12], [6, 12], [10, 15], [12, 24], [20, 30], [6, 3]]), t = a * b / (a + b);
    return T(`Ein Becken wird über Rohr A allein in ${a} Stunden voll, über Rohr B allein in ${b} Stunden. Wie lange dauert es mit beiden Rohren zusammen?`, [num(t, { u: 'h' })], `In 1 Stunde füllt A ${F(1, a)}, B ${F(1, b)} des Beckens.<br>Zusammen: ${F(1, a)} + ${F(1, b)} = ${FR(a + b, a * b)} pro Stunde.<br>Für das ganze Becken: 1 : ${FR(a + b, a * b)} = <b>${N(t)} h</b>`, 'Welcher Anteil wird in einer Stunde gefüllt?'); },
  () => { const [v1, v2] = pick([[30, 60], [40, 60], [60, 90], [20, 30], [12, 6], [60, 40], [80, 120]]), s = lcm(v1, v2) * pick([1, 2]), t = s / v1 + s / v2, v = 2 * s / t;
    return T(`Ein Auto fährt eine Strecke hin mit ${v1} km/h und zurück mit ${v2} km/h. Wie groß ist die Durchschnittsgeschwindigkeit für Hin- und Rückweg?`, [num(v, { u: 'km/h' })], `Achtung: nicht einfach (${v1} + ${v2}) : 2 = ${(v1 + v2) / 2}! Das Auto ist länger mit der kleineren Geschwindigkeit unterwegs.<br>Nimm z. B. ${s} km pro Richtung: hin ${N(s / v1)} h, zurück ${N(s / v2)} h.<br>${2 * s} km : ${N(t)} h = <b>${N(v)} km/h</b>`, 'Denk dir eine konkrete Streckenlänge aus und rechne die Zeiten aus.'); },
]);

P4('daten', [
  () => { const S = R(60, 95), a = S / 25, k = R(2, 5), x = R(1, 6), m = (S + k * x) / (25 + k);
    return T(`In einer Klasse haben 25 Kinder eine Arbeit mit dem Schnitt ${N(a)} geschrieben. ${k} Kinder schreiben nach und bekommen alle die Note ${x}. Wie lautet jetzt der Schnitt aller ${25 + k} Kinder? (auf zwei Nachkommastellen)`, [ap(m, '', 2)], `Notensumme der 25: 25 · ${N(a)} = ${S}.<br>Dazu: ${k} · ${x} = ${k * x}. Neue Summe: ${S + k * x}.<br>${S + k * x} : ${25 + k} ≈ <b>${N(round(m, 2))}</b>`, 'Rechne mit Notensummen statt mit Durchschnitten.'); },
  () => { const x = R(3, 9) * 10 / 10, y = R(3, 9), s = 7 * x; const removed = s - 6 * y;
    if (removed < 1) return T('Sieben Zahlen haben den Mittelwert 8. Lässt man eine weg, haben die übrigen sechs den Mittelwert 7. Welche Zahl wurde weggelassen?', [num(14)], '7 · 8 = 56; 6 · 7 = 42; 56 − 42 = <b>14</b>', 'Rechne mit Summen.');
    return T(`Sieben Zahlen haben den Mittelwert ${x}. Lässt man eine davon weg, haben die übrigen sechs den Mittelwert ${y}. Welche Zahl wurde weggelassen?`, [num(removed)], `Summe aller sieben: 7 · ${x} = ${s}.<br>Summe der sechs: 6 · ${y} = ${6 * y}.<br>Weggelassen: ${s} − ${6 * y} = <b>${removed}</b>`, 'Mittelwert · Anzahl = Summe.'); },
  () => { const n1 = R(20, 30), n2 = R(20, 30), a = R(22, 38) / 10, b = R(22, 38) / 10, m = (n1 * a + n2 * b) / (n1 + n2);
    return T(`Klasse 7a (${n1} Kinder) hat in einer Vergleichsarbeit den Schnitt ${N(a)}, Klasse 7b (${n2} Kinder) den Schnitt ${N(b)}. Wie groß ist der Schnitt aller Kinder zusammen? (auf zwei Nachkommastellen)`, [ap(m, '', 2)], `Nicht einfach (${N(a)} + ${N(b)}) : 2 rechnen, die Klassen sind unterschiedlich groß!<br>Notensummen: ${n1} · ${N(a)} = ${N(n1 * a)}; ${n2} · ${N(b)} = ${N(n2 * b)}.<br>(${N(n1 * a)} + ${N(n2 * b)}) : ${n1 + n2} ≈ <b>${N(round(m, 2))}</b>`, 'Gewichteter Mittelwert: Rechne mit den Notensummen.'); },
  () => { let d, x; do { d = [R(1, 5), R(6, 9), R(10, 14), R(15, 19)]; x = 5 * d[2] - d.reduce((s, v) => s + v, 0); } while (x <= d[3]);
    return T(`Die Zahlen ${shuffle(d).join('; ')} und eine fünfte Zahl x, die größer als alle anderen ist. Wie groß muss x sein, damit Mittelwert und Median gleich sind?`, [num(x)], `Da x die größte Zahl ist, steht in der Mitte der geordneten Liste ${d[2]}: Median = ${d[2]}.<br>Mittelwert = ${d[2]} heißt: Summe = 5 · ${d[2]} = ${5 * d[2]}.<br>x = ${5 * d[2]} − ${d.reduce((s, v) => s + v, 0)} = <b>${x}</b>`, 'Bestimme zuerst den Median, er hängt hier nicht von x ab.'); },
]);

/* ===================== Klasse 7 ===================== */

P4('terme', [
  () => { const n = R(4, 9), k = n * (n - 1) / 2;
    return T(`Schreibe als möglichst kurzen Term: Die Summe von ${n} aufeinanderfolgenden ganzen Zahlen, die kleinste ist x.`, [A.term(`${n}*x+${k}`, { form: 'noparen', maxTerms: 2, ph: 'z. B. 3x + 3' })], `x + (x + 1) + (x + 2) + … + (x + ${n - 1})<br>= ${n}x + (1 + 2 + … + ${n - 1}) = <b>${n}x + ${k}</b>`, 'Zähle die x und addiere die Zahlen einzeln.'); },
  () => { const a = nz(-4, 4), b = nz(-6, 6), c = nz(-4, 4), d = nz(-6, 6), e = nz(-3, 3), f = nz(-5, 5), g = nz(-3, 3), h = nz(-5, 5);
    const x2 = a * c - e * g, x1 = a * d + b * c - (e * h + f * g), x0 = b * d - f * h;
    const tt = (p, q) => `(${p === 1 ? '' : p === -1 ? '−' : N(p)}x ${q < 0 ? '−' : '+'} ${Math.abs(q)})`;
    return T(`Multipliziere aus und fasse zusammen: ${tt(a, b)} · ${tt(c, d)} − ${tt(e, f)} · ${tt(g, h)}`, [A.term(LP.polyA([[x2, 'x^2'], [x1, 'x'], [x0, '']]), { form: 'noparen', maxTerms: 3, ph: 'z. B. 2x^2 − 3x + 1' })], `Erstes Produkt: ${LP.poly([[a * c, 'x²'], [a * d + b * c, 'x'], [b * d, '']])}<br>Zweites Produkt: ${LP.poly([[e * g, 'x²'], [e * h + f * g, 'x'], [f * h, '']])}<br>Minus vor dem zweiten Produkt: alle Vorzeichen umkehren.<br>Ergebnis: <b>${LP.poly([[x2, 'x²'], [x1, 'x'], [x0, '']]) || '0'}</b>`, 'Jedes Glied der ersten Klammer mal jedes Glied der zweiten. Das zweite Produkt erst in Klammern setzen, dann das Minus auflösen.'); },
  () => { const k = R(5, 30), v = 2 * k * (k + 1);
    return T(`Aus Streichhölzern wird ein quadratisches Gitter mit ${k} × ${k} Kästchen gelegt (jede Kästchenseite ein Hölzchen). Wie viele Hölzchen braucht man?`, [num(v)], `Waagerecht: ${k + 1} Reihen mit je ${k} Hölzchen = ${k * (k + 1)}.<br>Senkrecht genauso: ${k * (k + 1)}.<br>Term: 2 · n · (n + 1); für n = ${k}: <b>${N(v)}</b>`, 'Zähle waagerechte und senkrechte Hölzchen getrennt. Wie viele Linien gibt es in jeder Richtung?'); },
  () => { const a = nz(-4, 4), b = nz(-5, 5), c = nz(-4, 4), d = nz(-5, 5), p = nz(-5, 5), q = pick([2, 3, 4, 5]); if (gcd(Math.abs(p), q) !== 1) return T('Vereinfache und berechne für x = −2/3: 3x(x − 2) − 3(x² − 1)', [A.frac(7, 1)], '3x² − 6x − 3x² + 3 = −6x + 3. Für x = −2/3: 4 + 3 = <b>7</b>', 'Erst vereinfachen, dann einsetzen.');
    const qa = a - c, qb = a * b, qc = c * d, num_ = qa * p * p + qb * p * q + qc * q * q, den = q * q;
    return T(`Vereinfache zuerst und berechne dann den Wert für x = ${FR(p, q)}:<br>${N(a)}x · (x ${b < 0 ? '−' : '+'} ${Math.abs(b)}) − ${P(c)} · (x² ${d < 0 ? '+' : '−'} ${Math.abs(d)})`, [A.frac(num_, den)], `Ausmultiplizieren: ${LP.poly([[a, 'x²'], [a * b, 'x']])} ${LP.poly([[-c, 'x²'], [c * d, '']]).replace(/^(?!−)/, '+ ')}<br>Zusammenfassen: ${LP.poly([[qa, 'x²'], [qb, 'x'], [qc, '']]) || '0'}<br>Einsetzen x = ${FR(p, q)}: <b>${FR(num_, den)}</b>`, 'Erst vereinfachen, dann einsetzen – das spart viel Bruchrechnung.'); },
]);

const ineqAns = (rel, v) => ({ t: 'ineq', rel, v, ph: 'z. B. x < 3', l: '' });
P4('gleichungen', [
  () => { let a, b, c, d, e, f, g, x; do { x = nz(-8, 8); a = nz(-5, 5); b = nz(-6, 6); c = nz(-4, 4); d = nz(-3, 3); e = nz(-6, 6); f = nz(-5, 5); g = a * (x - b) - c * (d * x + e) - f * x; } while (a - c * d - f === 0);
    return T(`Löse die Gleichung: ${N(a)} · (x ${b < 0 ? '+' : '−'} ${Math.abs(b)}) − ${P(c)} · (${N(d)}x ${e < 0 ? '−' : '+'} ${Math.abs(e)}) = ${N(f)}x ${g < 0 ? '−' : '+'} ${Math.abs(g)}`, [num(x, { l: 'x' })], `Klammern auflösen: ${LP.poly([[a, 'x'], [-a * b, '']])} ${LP.poly([[-c * d, 'x'], [-c * e, '']]).replace(/^(?!−)/, '+ ')} = ${LP.poly([[f, 'x'], [g, '']])}<br>Zusammenfassen: ${LP.poly([[a - c * d, 'x'], [-a * b - c * e, '']])} = ${LP.poly([[f, 'x'], [g, '']])}<br>${LP.poly([[a - c * d - f, 'x']])} = ${N(g + a * b + c * e)} → x = <b>${N(x)}</b>`, 'Klammern auflösen (Vorzeichen!), x-Glieder auf eine Seite, Zahlen auf die andere.'); },
  () => { let x, a, b, c, d; do { x = nz(-12, 12); b = pick([2, 3, 4, 5, 6]); d = pick([2, 3, 4, 6].filter(k => k !== b)); a = nz(-6, 6); c = nz(-6, 6); } while (Math.abs(1 / b - 1 / d) < 1e-9);
    const [en, ed] = LP.red((x + a) * d - (x - c) * b, b * d);
    return T(`Löse die Gleichung: ${F(`x ${a < 0 ? '−' : '+'} ${Math.abs(a)}`, b)} − ${F(`x ${c < 0 ? '+' : '−'} ${Math.abs(c)}`, d)} = ${FR(en, ed)}`, [num(x, { l: 'x' })], `Mit dem Hauptnenner ${lcm(b, d)} multiplizieren:<br>${lcm(b, d) / b} · (x ${a < 0 ? '−' : '+'} ${Math.abs(a)}) − ${lcm(b, d) / d} · (x ${c < 0 ? '+' : '−'} ${Math.abs(c)}) = ${N(lcm(b, d) * en / ed)}<br>Lösen: x = <b>${N(x)}</b><br>Probe: ${FR(x + a, b)} − ${FR(x - c, d)} = ${FR(en, ed)} ✓`, 'Multipliziere die ganze Gleichung mit dem Hauptnenner. Achtung beim Minus vor dem zweiten Bruch!'); },
  () => { const v1 = pick([12, 15, 16, 18, 20]), v2 = pick([10, 12, 14, 24]), d = pick([15, 20, 30]), t = pick([30, 45, 60, 75, 90]), s = round(v1 * (t + d) / 60 + v2 * t / 60, 2);
    return T(`Anna und Ben wohnen ${N(s)} km voneinander entfernt und radeln sich entgegen. Anna fährt mit ${v1} km/h los, Ben startet ${d} Minuten später mit ${v2} km/h. Wie viele Minuten nach Bens Start treffen sie sich?`, [num(t, { u: 'min' })], `Ben fährt t Minuten, Anna t + ${d} Minuten. Zusammen schaffen sie ${N(s)} km:<br>${v1} · ${F(`t + ${d}`, 60)} + ${v2} · ${F('t', 60)} = ${N(s)}<br>${v1}t + ${v1 * d} + ${v2}t = ${N(s * 60)} → ${v1 + v2}t = ${N(s * 60 - v1 * d)} → t = <b>${t} min</b>`, 'Stelle die Gleichung „Annas Weg + Bens Weg = Abstand“ auf. Minuten in Stunden: durch 60.'); },
  () => { let a, b, c, d, x0; do { a = R(2, 20); b = R(2, 6); c = R(2, 5); d = nz(-6, 6); x0 = (a + c * d) / (b + c); } while (!Number.isInteger(x0));
    const rel = pick(['≥', '>']), relInv = rel === '≥' ? '<=' : '<', relShow = rel === '≥' ? '≤' : '<';
    return T(`Löse die Ungleichung: ${a} − ${b}x ${rel} ${c} · (x ${d < 0 ? '+' : '−'} ${Math.abs(d)})`, [ineqAns(relInv, x0)], `Klammer auflösen: ${a} − ${b}x ${rel} ${c}x ${-c * d < 0 ? '−' : '+'} ${Math.abs(c * d)}<br>x-Glieder rechts sammeln: ${a} ${c * d < 0 ? '−' : '+'} ${Math.abs(c * d)} ${rel} ${b + c}x → ${a + c * d} ${rel} ${b + c}x<br>Durch ${b + c} teilen: <b>x ${relShow} ${N(x0)}</b>`, 'Sammle die x-Glieder auf der Seite, wo sie positiv bleiben – dann musst du das Zeichen nicht umdrehen.'); },
]);

P4('prozente', [
  () => { const p = pick([10, 20, 25, 30, 40, 50]), q = pick([10, 20, 25, 30, 40, 50]), up = Math.random() < .5, f = up ? (1 + p / 100) * (1 - q / 100) : (1 - p / 100) * (1 + q / 100), ch = round((f - 1) * 100, 2);
    return T(`Ein Preis wird erst um ${p} % ${up ? 'erhöht' : 'gesenkt'} und danach um ${q} % ${up ? 'gesenkt' : 'erhöht'}. Um wie viel Prozent hat er sich insgesamt verändert? (Erhöhung positiv, Senkung negativ)`, [A.num(ch, { u: '%', tol: .01 })], `Wachstumsfaktoren multiplizieren: ${N(up ? 1 + p / 100 : 1 - p / 100)} · ${N(up ? 1 - q / 100 : 1 + q / 100)} = ${N(f, 4)}.<br>${N(f, 4)} − 1 = ${N(f - 1, 4)} → <b>${N(ch)} %</b>`, 'Nicht einfach die Prozente addieren! Rechne mit Faktoren wie 1,2 und 0,8.'); },
  () => { const p = pick([3, 4, 5, 6, 7, 8, 10, 12]); let k = 1, n = 0; while (k < 2) { k *= 1 + p / 100; n++; }
    return T(`Ein Guthaben wird jedes Jahr mit ${p} % verzinst, die Zinsen bleiben auf dem Konto. Nach wie vielen vollen Jahren hat es sich zum ersten Mal mindestens verdoppelt?`, [num(n, { u: 'Jahre' })], `Jedes Jahr mal ${N(1 + p / 100)}: ${N(1 + p / 100)}<sup>${n - 1}</sup> ≈ ${N((1 + p / 100) ** (n - 1), 3)} &lt; 2,${N(1 + p / 100)}<sup>${n}</sup> ≈ ${N((1 + p / 100) ** n, 3)} ≥ 2.<br>Antwort: <b>${n} Jahre</b> (Faustregel: 72 : ${p} ≈ ${N(72 / p, 1)})`, 'Multipliziere 1 so lange mit dem Zinsfaktor, bis 2 erreicht ist.'); },
  () => { const N0 = R(40, 300) * 5, r = pick([10, 15, 20, 25, 30]), E = round(N0 * (1 - r / 100) * 1.19, 2);
    return T(`Ein Fahrrad kostet nach ${r} % Rabatt und mit 19 % Mehrwertsteuer ${N(E, 2)} €. Der Rabatt wurde auf den Nettopreis gegeben, danach kam die Steuer dazu. Wie hoch war der Nettopreis vor dem Rabatt?`, [A.num(N0, { u: '€', tol: .01 })], `E = Netto · ${N(1 - r / 100)} · 1,19<br>Netto = ${N(E, 2)} € : 1,19 : ${N(1 - r / 100)} = <b>${N(N0, 2)} €</b>`, 'Rückwärts rechnen: durch die Faktoren teilen.'); },
  () => { const a = pick([200, 300, 400, 500, 600]), p = pick([10, 12, 15, 20, 25]), q = pick([2, 4, 5, 6, 8].filter(k => k < p && (a * p) % k === 0)), w = a * p / q - a;
    return T(`${a} g Salzlösung enthalten ${p} % Salz. Wie viel Gramm Wasser muss man dazugeben, damit sie nur noch ${q} % Salz enthält?`, [num(w, { u: 'g' })], `Salz: ${p} % von ${a} g = ${a * p / 100} g – das bleibt gleich.<br>${a * p / 100} g sollen ${q} % der neuen Lösung sein: ${a * p / 100} : ${N(q / 100)} =${N(a * p / q)} g.<br>Wasser dazu: ${N(a * p / q)} − ${a} = <b>${N(w)} g</b>`, 'Die Salzmenge ändert sich nicht, nur die Gesamtmasse.'); },
]);

P4('zufall', [
  () => { const k = R(0, 2); let c = 0, txt;
    if (k === 0) { const s = R(8, 11); for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (i + j >= s) c++; txt = `die Augensumme mindestens ${s}`; }
    else if (k === 1) { for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if ((i * j) % 2 === 0) c++; txt = 'das Produkt der Augenzahlen gerade'; }
    else { const d = R(2, 3); for (let i = 1; i <= 6; i++) for (let j = 1; j <= 6; j++) if (Math.abs(i - j) >= d) c++; txt = `der Unterschied der Augenzahlen mindestens ${d}`; }
    return T(`Zwei Würfel werden geworfen. Wie groß ist die Wahrscheinlichkeit, dass ${txt} ist? Gib einen gekürzten Bruch an.`, [A.frac(c, 36)], `Es gibt 6 · 6 = 36 gleich wahrscheinliche Paare. Günstige Paare (in einer Tabelle abzählen): ${c}.<br>P = ${F(c, 36)} = <b>${FR(c, 36)}</b>`, 'Lege eine 6×6-Tabelle an und markiere die passenden Felder.'); },
  () => { const r = R(2, 6), b = R(2, 6), n = r + b, c = r * (r - 1) + b * (b - 1);
    return T(`In einer Dose liegen ${r} rote und ${b} blaue Kugeln. Du ziehst zwei Kugeln nacheinander <b>ohne Zurücklegen</b>. Wie groß ist die Wahrscheinlichkeit, dass beide dieselbe Farbe haben?`, [A.frac(c, n * (n - 1))], `Beide rot: ${F(r, n)} · ${F(r - 1, n - 1)} = ${F(r * (r - 1), n * (n - 1))}.<br>Beide blau: ${F(b, n)} · ${F(b - 1, n - 1)} = ${F(b * (b - 1), n * (n - 1))}.<br>Zusammen: ${F(c, n * (n - 1))} = <b>${FR(c, n * (n - 1))}</b>`, 'Beim zweiten Zug ist eine Kugel weniger in der Dose.'); },
  () => { const n = R(2, 3), all = 6 ** n, none = 5 ** n;
    return T(`Wie groß ist die Wahrscheinlichkeit, bei ${n} Würfen mit einem Würfel <b>mindestens eine</b> Sechs zu werfen? Gib einen Bruch an.`, [A.frac(all - none, all)], `Gegenereignis: keine Sechs. P = ${Array(n).fill(F(5, 6)).join(' · ')} = ${F(none, all)}.<br>Mindestens eine Sechs: 1 − ${F(none, all)} = <b>${F(all - none, all)}</b>`, 'Rechne über das Gegenereignis „gar keine Sechs“.'); },
  () => { const e = pick([1, 2]), sec = R(2, 4), p1 = pick([2, 3, 5]), w1 = pick([5, 6, 8, 10]), w2 = pick([1, 2, 3]), tot = 8;
    const g = (p1 * w1 + sec * w2) / tot - e;
    return T(`Ein Glücksrad hat 8 gleich große Felder. Auf ${p1} Feldern gewinnt man ${w1} €, auf ${sec} Feldern ${w2} €, sonst nichts. Ein Dreh kostet ${e} €. Wie viel Euro gewinnt (+) oder verliert (−) man auf lange Sicht im Durchschnitt pro Dreh?`, [A.num(round(g, 3), { u: '€', tol: .005 })], `Bei 8 Drehungen erwartet man ${p1} × ${w1} € und ${sec} × ${w2} €: ${p1 * w1 + sec * w2} €.<br>Pro Dreh: ${p1 * w1 + sec * w2} € : 8 = ${N((p1 * w1 + sec * w2) / 8, 3)} €.<br>Minus Einsatz: ${N((p1 * w1 + sec * w2) / 8, 3)} − ${e} = <b>${N(g, 3)} €</b>`, 'Stell dir 8 Drehungen vor, bei denen jedes Feld genau einmal kommt.'); },
]);

P4('kreise', [
  () => { const d1 = pick([26, 28, 30]), d2 = pick([36, 40, 45]), p1 = pick([7.5, 8, 8.5, 9]), p2 = round(p1 * (d2 / d1) ** 2, 2);
    return T(`Eine Pizza mit ${d1} cm Durchmesser kostet ${N(p1, 2)} €. Wie viel dürfte eine Pizza mit ${d2} cm Durchmesser kosten, damit man pro cm² genauso viel bezahlt?`, [A.num(p2, { u: '€', tol: .02 })], `Die Fläche wächst mit dem Quadrat des Durchmessers: (${d2} : ${d1})² = ${N((d2 / d1) ** 2, 4)}.<br>${N(p1, 2)} € · ${N((d2 / d1) ** 2, 4)} ≈ <b>${N(p2, 2)} €</b><br>(π kürzt sich weg.)`, 'Wievielmal so groß ist die Fläche? Dafür brauchst du π gar nicht.'); },
  () => { const d = pick([50, 56, 60, 66, 71]), s = R(2, 15), u = Math.PI * d, n = s * 100000 / u;
    return T(`Ein Fahrradreifen hat ${d} cm Durchmesser. Wie viele Umdrehungen macht das Rad auf ${s} km? (auf ganze Umdrehungen gerundet)`, [A.num(Math.round(n), { tol: 1 })], `Umfang: π · ${d} cm ≈ ${N(u, 2)} cm.<br>${s} km = ${N(s * 100000)} cm.<br>${N(s * 100000)} : ${N(u, 2)} ≈ <b>${N(Math.round(n))}</b>`, 'Eine Umdrehung = ein Umfang. Alles in cm umrechnen.'); },
  () => { const r = R(4, 12), a = pick([40, 60, 72, 90, 120, 135, 150]), b = 2 * Math.PI * r * a / 360, A0 = Math.PI * r * r * a / 360;
    return T(`Ein Kreisausschnitt hat den Radius ${r} cm und die Bogenlänge ${N(round(b, 2))} cm. Berechne den Mittelpunktswinkel und den Flächeninhalt des Ausschnitts.`, [A.num(a, { l: 'α', u: '°', tol: .5 }), A.num(round(A0, 1), { l: 'A', u: 'cm²', tol: .2 })], `Ganzer Umfang: 2 · π · ${r} ≈ ${N(2 * Math.PI * r, 2)} cm. Anteil: ${N(round(b, 2))} : ${N(2 * Math.PI * r, 2)} ≈ ${N(a / 360, 3)}.<br>α ≈ ${N(a / 360, 3)} · 360° = <b>${a}°</b><br>A = ${N(a / 360, 3)} · π · ${r}² ≈ <b>${N(round(A0, 1))} cm²</b>`, 'Bogenlänge und Fläche haben denselben Anteil am ganzen Kreis wie der Winkel an 360°.'); },
  () => { const r1 = pick([8, 10, 12]), r2 = pick([5, 6, 7]), h = pick([24, 12]), w = 2 * Math.PI * r1 * h + 2 * Math.PI * r2 * h / 12;
    return T(`Der Minutenzeiger einer Uhr ist ${r1} cm lang, der Stundenzeiger ${r2} cm. Welchen Weg legen die beiden Zeigerspitzen in ${h} Stunden zusammen zurück? (auf cm gerundet)`, [A.num(Math.round(w), { u: 'cm', tol: 1 })], `Minutenzeiger: ${h} Runden · 2π · ${r1} cm ≈ ${N(2 * Math.PI * r1 * h, 1)} cm.<br>Stundenzeiger: ${h / 12} ${h === 12 ? 'Runde' : 'Runden'} · 2π · ${r2} cm ≈ ${N(2 * Math.PI * r2 * h / 12, 1)} cm.<br>Zusammen ≈ <b>${N(Math.round(w))} cm</b>`, 'Wie viele Runden schafft jeder Zeiger?'); },
]);

P4('koerperdarstellung', [
  () => { const m = R(3, 9), k = pick([3, 4, 5, 6, 8]), per = 12 * k, n = Math.floor(m * 100 / per), rest = m * 100 - n * per;
    return T(`Aus ${m} m Draht sollen möglichst viele Kantenmodelle von Würfeln mit ${k} cm Kantenlänge gebogen werden. Wie viele Modelle werden fertig und wie viel Draht bleibt übrig?`, [num(n, { l: 'Modelle' }), num(rest, { l: 'Rest', u: 'cm' })], `Ein Würfel hat 12 Kanten: 12 · ${k} cm = ${per} cm Draht.<br>${m} m = ${m * 100} cm; ${m * 100} : ${per} = ${n} Rest ${rest}.<br><b>${n} Modelle</b>, <b>${rest} cm</b> Rest`, 'Wie viele Kanten hat ein Würfel?'); },
  () => { const prism = Math.random() < .5, n = R(5, 12), K = prism ? 3 * n : 2 * n, e = prism ? 2 * n : n + 1, f = prism ? n + 2 : n + 1;
    return T(`Ein ${prism ? 'gerades Prisma' : 'Pyramide'} hat insgesamt ${K} Kanten. Wie viele Ecken und wie viele Flächen hat ${prism ? 'es' : 'sie'}?`, [num(e, { l: 'Ecken' }), num(f, { l: 'Flächen' })], prism ? `Ein Prisma mit n-Eck als Grundfläche hat 3n Kanten (n unten, n oben, n senkrecht): n = ${K} : 3 = ${n}.<br>Ecken: 2n = <b>${e}</b>, Flächen: n + 2 = <b>${f}</b><br>Probe mit Euler: ${e} + ${f} − ${K} = 2 ✓` : `Eine Pyramide mit n-Eck als Grundfläche hat 2n Kanten (n unten, n zur Spitze): n = ${K} : 2 = ${n}.<br>Ecken: n + 1 = <b>${e}</b>, Flächen: n + 1 = <b>${f}</b><br>Probe mit Euler: ${e} + ${f} − ${K} = 2 ✓`, 'Wie viele Kanten hat der Körper, wenn die Grundfläche ein n-Eck ist?'); },
  () => { const a = R(3, 8), b = R(2, 8) * 2, c = R(2, 6), L = 4 * a + 4 * c + 4 * b / 2;
    return T(`Ein Quader ist ${a} cm breit, ${b} cm tief und ${c} cm hoch. Er wird als Schrägbild gezeichnet (45°, nach hinten laufende Kanten halb so lang). Wie viele Zentimeter Kanten zeichnest du insgesamt, wenn du auch die verdeckten Kanten (gestrichelt) mitzählst?`, [num(L, { u: 'cm' })], `4 Breitenkanten: 4 · ${a} = ${4 * a} cm (in wahrer Länge)<br>4 Höhenkanten: 4 · ${c} = ${4 * c} cm (in wahrer Länge)<br>4 Tiefenkanten: 4 · ${b} : 2 = ${2 * b} cm (verkürzt)<br>Zusammen: <b>${L} cm</b>`, 'Nur die Kanten nach hinten werden verkürzt.'); },
  () => { const n = R(3, 8), v = n ** 3 - (n - 1) ** 3;
    return T(`Ein großer Würfel ist aus ${n ** 3} kleinen Würfeln gebaut (${n} · ${n} · ${n}). Du schaust schräg von vorn, rechts und oben darauf. Wie viele kleine Würfel kannst du höchstens sehen?`, [num(v)], `Unsichtbar bleibt ein Würfel aus (${n} − 1)³ = ${(n - 1) ** 3} Würfeln hinten, links, unten.<br>Sichtbar: ${n ** 3} − ${(n - 1) ** 3} = <b>${v}</b><br>Oder: 3 Flächen · ${n * n} − 3 Kanten · ${n} + 1 Ecke = ${3 * n * n - 3 * n + 1}.`, 'Welche Würfel sieht man nicht? Sie bilden selbst einen Würfel.'); },
]);
}
