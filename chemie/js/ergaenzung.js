// Chemie – Ergänzungen nach dem Abgleich mit dem Schulbuch-Inhaltsverzeichnis (Chemie heute SI, Gesamtband)
// Nur Themen, die im Buch für den Anfangsunterricht stehen und hier noch fehlten. Alle Texte und Aufgaben selbst geschrieben.
// Lädt nach praxis.js: hängt Merkwissen, Aufgaben und Versuche an bestehende Module an.
{
const { R, pick, shuffle, N, A, round } = LP;
const { F, EQ, CH, KAT } = LP.CHEM;
// Auswahlaufgaben erwartet die App als einzelnes Objekt, Zahlenfelder als Liste
const T = (q, a, sol, hint, fg) => ({ q, a: Array.isArray(a) && a.length === 1 && a[0].t === 'choice' ? a[0] : a, sol, hint, fig: fg || '' });
const ap = (v, u, d = 1) => A.num(round(v, d), { u, tol: .51 * 10 ** -d });
const mod = id => LP.MODS.find(m => m.id === id);
// Text an das Ende eines Abschnitts anhängen
const dazu = (id, h, html) => {
  const m = mod(id), k = `<h3>${h}</h3>`, i = m ? m.sum.indexOf(k) : -1;
  if (i < 0) { console.error('Ergänzung: Abschnitt fehlt', id, h); return; }
  let e = m.sum.indexOf('<h3>', i + k.length); if (e < 0) e = m.sum.indexOf('<div class="fehl">'); if (e < 0) e = m.sum.length;
  m.sum = m.sum.slice(0, e) + html + '\n' + m.sum.slice(e);
};
// neuen Abschnitt vor einem Abschnitt einfügen
const neu = (id, vor, html) => {
  const m = mod(id), e = m ? m.sum.indexOf(`<h3>${vor}</h3>`) : -1;
  if (e < 0) { console.error('Ergänzung: Abschnitt fehlt', id, vor); return; }
  m.sum = m.sum.slice(0, e) + html + '\n' + m.sum.slice(e);
};
const auf = (id, add) => { const m = mod(id); if (m) for (const l of [1, 2, 3]) m.gens[l].push(...(add[l] || [])); };
const act = (id, ...a) => { if (LP.ACT) (LP.ACT[id] = LP.ACT[id] || []).push(...a); };

/* ===================== Stoffe & Labor ===================== */

/* ---- Sicher entsorgen ---- */
const ENTS = [['verdünnte Salzsäure', 'Säuren und Laugen'], ['Reste von Natronlauge', 'Säuren und Laugen'], ['Kupfersulfat-Lösung', 'Schwermetallsalze'], ['Lösung mit Silbernitrat', 'Schwermetallsalze'], ['Reste von Waschbenzin', 'organische Lösemittel'], ['Aceton aus der Chromatografie', 'organische Lösemittel'], ['Filterpapier mit Sand', 'feste Abfälle'], ['verbrauchte Streichhölzer', 'feste Abfälle']];
const EKAT = ['Säuren und Laugen', 'Schwermetallsalze', 'organische Lösemittel', 'feste Abfälle'];
dazu('stoffe', 'Sicherheit im Labor', `<p><b>Sicher entsorgen:</b> Chemikalienreste kommen nicht in den Hausmüll und nicht in den Ausguss. Im Fachraum stehen getrennte <b>Sammelbehälter</b>, zum Beispiel für:</p>
<ul><li><b>Säuren und Laugen</b> – sie werden vorher meist neutralisiert</li><li><b>Schwermetallsalze</b> – Verbindungen von Kupfer, Blei, Silber und ähnlichen Metallen; sie sind giftig für Wasserlebewesen</li><li><b>organische Lösemittel</b> – Benzin, Aceton und Ähnliches</li><li><b>feste Abfälle</b> – Filterpapier, Reste von Feststoffen</li></ul>
<p>Nur was die Lehrkraft ausdrücklich freigibt, zum Beispiel verdünnte Kochsalzlösung, darf mit viel Wasser in den Ausguss. Glasbruch kommt in einen eigenen Behälter.</p>`);
auf('stoffe', { 1: [
  () => { const [s, k] = pick(ENTS); return T(`In welchen Sammelbehälter gehört dieser Rest: <b>${s}</b>?`, [KAT(k, EKAT)], `<b>${k}</b>`, 'Überlege: Ist es eine Säure oder Lauge, enthält es ein Schwermetall wie Kupfer oder Silber, ist es ein Lösemittel oder ein Feststoff?'); },
] });

/* ---- Löslichkeit und gesättigte Lösung ---- */
// Löslichkeit in g pro 100 g Wasser bei 20 °C (gerundet)
const LSL = [['Kochsalz', 36], ['Zucker', 204], ['Natron', 10], ['Kaliumnitrat', 32], ['Gips', .2], ['Kalk', .001]];
neu('stoffe', 'Trennverfahren', `<h3>Löslichkeit und gesättigte Lösung</h3>
<p>Eine <b>Lösung</b> besteht aus dem <b>Lösungsmittel</b> (meist Wasser) und dem <b>gelösten Stoff</b>. Sie ist klar und überall gleich zusammengesetzt. Wasser löst vieles, aber <b>nicht beliebig viel</b>.</p>
<div class="merk">Die <b>Löslichkeit</b> gibt an, wie viel Gramm eines Stoffes sich höchstens in <b>100 g Wasser</b> lösen – bei einer bestimmten Temperatur. Löst sich nichts mehr, ist die Lösung <b>gesättigt</b>; der Rest bleibt als <b>Bodensatz</b> liegen. Vorher ist sie <b>ungesättigt</b>.</div>
<table class="t"><tr><td><b>Stoff</b></td><td><b>Löslichkeit bei 20 °C</b></td></tr>${LSL.map(l => `<tr><td>${l[0]}</td><td>${l[1] < 1 ? (l[1] < .01 ? 'fast nichts (unter 0,01 g)' : N(l[1]) + ' g') : 'etwa ' + N(l[1]) + ' g'} in 100 g Wasser</td></tr>`).join('')}</table>
<p><b>Temperatur:</b> Die meisten Feststoffe lösen sich in warmem Wasser besser – Kaliumnitrat sehr stark (bei 60 °C etwa 110 g), Kochsalz fast gleich gut (bei 100 °C etwa 39 g). Kühlt eine heiße gesättigte Lösung ab, scheidet sich der überschüssige Stoff als <b>Kristalle</b> ab. <b>Gase</b> verhalten sich umgekehrt: In warmem Wasser lösen sie sich schlechter. Warmer Sprudel verliert schneller Kohlenstoffdioxid, und in warmen Seen wird der Sauerstoff für Fische knapp.</p>
<div class="bsp">In 250 g Wasser lösen sich höchstens 36 g · 250 : 100 = 90 g Kochsalz. Gibt man 100 g hinein, bleiben 10 g als Bodensatz.</div>`);
auf('stoffe', {
  1: [
    () => { const w = pick([50, 100, 200]), m = 36 * w / 100 + pick([-12, -6, 6, 12, 20]), r = m > 36 * w / 100 ? 'gesättigt, mit Bodensatz' : 'ungesättigt'; return T(`Die Löslichkeit von Kochsalz beträgt 36 g in 100 g Wasser. Du gibst ${N(m)} g Kochsalz in ${w} g Wasser und rührst lange. Was liegt vor?`, [KAT(r, ['ungesättigt', 'gesättigt, mit Bodensatz'])], `In ${w} g Wasser lösen sich höchstens ${N(36 * w / 100)} g. ${N(m)} g sind ${m > 36 * w / 100 ? 'mehr' : 'weniger'} → <b>${r}</b>`, 'Rechne zuerst aus, wie viel sich in dieser Wassermenge höchstens löst.'); },
    () => { const [s, r] = pick([['Zucker in warmem Tee', 'besser als in kaltem'], ['Kohlenstoffdioxid in warmem Sprudel', 'schlechter als in kaltem'], ['Sauerstoff in einem warmen Teich', 'schlechter als in kaltem'], ['Kaliumnitrat in heißem Wasser', 'besser als in kaltem']]); return T(`Wie löst sich ${s}?`, [KAT(r, ['besser als in kaltem', 'schlechter als in kaltem'])], `<b>${r}</b>. Feststoffe lösen sich meist in Wärme besser, Gase schlechter.`, 'Feststoff oder Gas?'); },
  ],
  2: [
    () => { const w = pick([50, 150, 200, 250, 500]); return T(`Wie viel Kochsalz löst sich höchstens in ${w} g Wasser? (Löslichkeit: 36 g in 100 g Wasser)`, [ap(36 * w / 100, 'g', 0)], `36 g · ${w} : 100 = <b>${N(36 * w / 100)} g</b>`, 'Dreisatz: erst auf 1 g Wasser, dann auf die gegebene Menge.'); },
    () => { const w = pick([100, 200, 250, 500]), mx = 36 * w / 100, m = mx + pick([4, 10, 14, 20]); return T(`Du gibst ${N(m)} g Kochsalz in ${w} g Wasser. Wie viel Gramm bleiben als Bodensatz liegen? (Löslichkeit: 36 g in 100 g Wasser)`, [ap(m - mx, 'g', 0)], `Es lösen sich höchstens ${N(mx)} g. Bodensatz: ${N(m)} g − ${N(mx)} g = <b>${N(m - mx)} g</b>`, 'Zuerst die größte lösbare Menge berechnen, dann abziehen.'); },
  ],
  3: [
    () => { const w = pick([50, 100, 200, 300]); return T(`Eine bei 60 °C gesättigte Kaliumnitrat-Lösung mit ${w} g Wasser wird auf 20 °C abgekühlt. Wie viel Gramm Kaliumnitrat kristallisieren aus? (Löslichkeit: 110 g bei 60 °C, 32 g bei 20 °C, jeweils in 100 g Wasser)`, [ap((110 - 32) * w / 100, 'g', 0)], `Pro 100 g Wasser: 110 g − 32 g = 78 g. Für ${w} g Wasser: 78 g · ${w} : 100 = <b>${N(78 * w / 100)} g</b>`, 'Was gelöst war, minus was bei 20 °C noch gelöst bleiben kann.'); },
    () => { const m = pick([9, 18, 27, 45, 72]); return T(`Wie viel Wasser brauchst du mindestens, um ${m} g Kochsalz vollständig zu lösen? (Löslichkeit: 36 g in 100 g Wasser)`, [ap(m * 100 / 36, 'g', 0)], `${m} g : 36 g · 100 g = <b>${N(m * 100 / 36)} g</b> Wasser`, 'Wie oft passen 36 g in die Salzmenge? So oft braucht man 100 g Wasser.'); },
  ],
});

/* ===================== Metalle & Atombau ===================== */

/* ---- Element und Verbindung ---- */
const ELV = [['Fe', 'Element'], ['O2', 'Element'], ['Cu', 'Element'], ['S', 'Element'], ['N2', 'Element'], ['He', 'Element'], ['H2', 'Element'], ['H2O', 'Verbindung'], ['NaCl', 'Verbindung'], ['CO2', 'Verbindung'], ['MgO', 'Verbindung'], ['CaCO3', 'Verbindung'], ['FeS', 'Verbindung']];
const GEMV = [['Eisenpulver und Schwefelpulver, vermischt', 'Gemisch'], ['Eisensulfid (aus Eisen und Schwefel durch Erhitzen)', 'Verbindung'], ['Messing', 'Gemisch'], ['Wasser', 'Verbindung'], ['Luft', 'Gemisch'], ['Kohlenstoffdioxid', 'Verbindung'], ['Zuckerwasser', 'Gemisch'], ['Kochsalz', 'Verbindung']];
dazu('metalle', 'Elemente und Symbole', `<div class="merk">Eine <b>Verbindung</b> ist ein Reinstoff aus <b>mindestens zwei Elementen</b>, die chemisch fest verbunden sind. Sie hat ganz neue Eigenschaften und lässt sich nur durch eine <b>chemische Reaktion</b> zerlegen, zum Beispiel Wasser in Wasserstoff und Sauerstoff. Ein <b>Element</b> lässt sich chemisch nicht weiter zerlegen.</div>
<p><b>Gemisch oder Verbindung?</b> Eisenpulver und Schwefelpulver kann man in jedem Verhältnis mischen und mit dem Magneten wieder trennen – ein Gemisch. Erhitzt man beides, entsteht <b>Eisensulfid</b> (FeS): ein grauschwarzer Stoff, den der Magnet nicht mehr anzieht, mit immer gleichem Massenverhältnis – eine Verbindung.</p>`);
auf('metalle', {
  1: [() => { const [s, k] = pick(ELV); return T(`Ist ${F(s)} ein Element oder eine Verbindung?`, [KAT(k, ['Element', 'Verbindung'])], `<b>${k}</b>: ${k === 'Element' ? 'nur eine Atomart' : 'mehrere Elemente verbunden'}`, 'Wie viele verschiedene Elementsymbole stehen in der Formel? Die kleine Zahl zählt nicht.'); }],
  2: [() => { const [s, k] = pick(GEMV); return T(`Gemisch oder Verbindung? <b>${s}</b>`, [KAT(k, ['Gemisch', 'Verbindung'])], `<b>${k}</b>`, 'Ein Gemisch lässt sich mit einfachen Mitteln trennen und hat die Eigenschaften seiner Bestandteile. Eine Verbindung hat neue Eigenschaften.'); }],
});

/* ---- Elementfamilien ---- */
const FAM = ['Alkalimetalle', 'Erdalkalimetalle', 'Halogene', 'Edelgase'];
const FAMEIG = [['wird unter Paraffinöl aufbewahrt, weil es heftig mit Luft und Wasser reagiert', 'Alkalimetalle'], ['ist so weich, dass man es mit dem Messer schneiden kann, und bildet mit Wasser eine Lauge', 'Alkalimetalle'], ['sind einatomige Gase und reagieren fast nie', 'Edelgase'], ['leuchten in Gasentladungsröhren farbig', 'Edelgase'], ['bilden zweiatomige Moleküle und mit Metallen Salze', 'Halogene'], ['ihr Name bedeutet „Salzbildner“', 'Halogene'], ['sind Metalle mit zwei Außenelektronen', 'Erdalkalimetalle'], ['ein Element dieser Familie steckt in Knochen und Kalk', 'Erdalkalimetalle']];
const ALK = ['Lithium', 'Natrium', 'Kalium', 'Rubidium'], HAL = ['Fluor', 'Chlor', 'Brom', 'Iod'];
neu('metalle', 'Metallbindung und Metallgitter', `<h3>Elementfamilien</h3>
<p>Die Elemente einer Hauptgruppe heißen <b>Elementfamilie</b>. Sie haben gleich viele Außenelektronen und deshalb ähnliche Eigenschaften.</p>
<table class="t"><tr><td><b>Gruppe</b></td><td><b>Familie</b></td><td><b>Außen&shy;elektronen</b></td><td><b>typisch</b></td></tr>
<tr><td>1</td><td>Alkalimetalle (Li, Na, K)</td><td>1</td><td>weiche, sehr unedle Leichtmetalle; reagieren heftig mit Wasser zu Wasserstoff und Lauge; werden unter Paraffinöl aufbewahrt</td></tr>
<tr><td>2</td><td>Erdalkalimetalle (Mg, Ca)</td><td>2</td><td>unedle Leichtmetalle, reagieren ruhiger als die Alkalimetalle; Calcium in Knochen, Kalk und Gips</td></tr>
<tr><td>17</td><td>Halogene (F, Cl, Br, I)</td><td>7</td><td>giftige, sehr reaktionsfreudige Nichtmetalle aus zweiatomigen Molekülen (Cl₂); „Salzbildner“: Natrium + Chlor → Natriumchlorid</td></tr>
<tr><td>18</td><td>Edelgase (He, Ne, Ar)</td><td>8 (Helium 2)</td><td>einatomige Gase, reagieren fast nie; Füllgas, Schutzgas, Leuchtreklame</td></tr></table>
<div class="merk">Bei den <b>Alkalimetallen</b> nimmt die Heftigkeit der Reaktion <b>nach unten zu</b>: Lithium reagiert lebhaft, Natrium heftig, Kalium entzündet sich auf Wasser. Bei den <b>Halogenen</b> nimmt sie <b>nach unten ab</b>: Fluor ist das reaktionsfreudigste Element überhaupt, Iod reagiert viel ruhiger.</div>
<p>Aussehen der Halogene bei Zimmertemperatur: Chlor ist ein gelbgrünes Gas, Brom eine rotbraune Flüssigkeit, Iod ein grauschwarzer Feststoff, der beim Erwärmen violette Dämpfe bildet.</p>`);
auf('metalle', {
  1: [() => { const [s, k] = pick(FAMEIG); return T(`Welche Elementfamilie ist gemeint? Sie … <b>${s}</b>.`, [KAT(k, FAM)], `<b>${k}</b>`, 'Gruppe 1, 2, 17 oder 18?'); }],
  2: [
    () => { const alk = Math.random() < .5, L = alk ? ALK : HAL, i = R(0, L.length - 2), j = R(i + 1, L.length - 1), a = L[i], b = L[j], best = alk ? b : a; return T(`Welches Element reagiert heftiger: <b>${a}</b> oder <b>${b}</b>? (${b} steht im PSE unter ${a}.)`, [KAT(best, [a, b])], `<b>${best}</b>. ${alk ? 'Bei den Alkalimetallen nimmt die Heftigkeit nach unten zu.' : 'Bei den Halogenen nimmt die Heftigkeit nach unten ab.'}`, alk ? 'Alkalimetalle: nach unten heftiger.' : 'Halogene: nach unten ruhiger.'); },
    () => { const [f, q] = pick([['Alkalimetalle', '1+'], ['Erdalkalimetalle', '2+'], ['Halogene', '1−']]); return T(`Welche Ladung haben die Ionen der ${f}?`, [CH(q, ['1+', '2+', '3+', '1−', '2−'])], `<b>${q}</b>: ${f === 'Halogene' ? 'sie nehmen 1 Elektron auf (7 + 1 = 8 Außenelektronen)' : `sie geben ${q[0]} Außenelektron${q[0] === '1' ? '' : 'en'} ab`}`, 'Wie viele Außenelektronen haben sie, und wie kommen sie am schnellsten zur vollen Schale?'); },
  ],
  3: [() => { const [q, r, w] = pick([['Caesium steht in Gruppe 1 unter Rubidium. Was erwartest du, wenn ein Körnchen Caesium auf Wasser fällt?', 'eine noch heftigere Reaktion als bei Kalium', ['keine Reaktion', 'eine ruhigere Reaktion als bei Lithium', 'es löst sich ohne Gasbildung']], ['Astat steht in Gruppe 17 unter Iod. Was erwartest du?', 'ein Halogen, das noch ruhiger reagiert als Iod', ['ein Gas, das heftiger reagiert als Fluor', 'ein Edelgas', 'ein Alkalimetall']], ['Radon steht in Gruppe 18. Was erwartest du?', 'ein Gas, das fast nie reagiert', ['ein Metall, das mit Wasser Lauge bildet', 'ein Salzbildner', 'ein weiches Leichtmetall']]]); return T(q, [CH(r, w)], `<b>${r}</b>. Elemente einer Familie verhalten sich ähnlich, und die Heftigkeit ändert sich innerhalb der Gruppe gleichmäßig.`, 'Nutze die Regel der Familie und die Richtung im PSE.'); }],
});

/* ===================== Luft & Verbrennung: Vorgriff Reduktion ===================== */
const RED = [['Kupferoxid + Kohlenstoff → Kupfer + Kohlenstoffdioxid', 'Kupferoxid', 'Kohlenstoff'], ['Eisenoxid + Aluminium → Eisen + Aluminiumoxid', 'Eisenoxid', 'Aluminium'], ['Eisenoxid + Kohlenstoffmonooxid → Eisen + Kohlenstoffdioxid', 'Eisenoxid', 'Kohlenstoffmonooxid'], ['Kupferoxid + Wasserstoff → Kupfer + Wasser', 'Kupferoxid', 'Wasserstoff'], ['Kupferoxid + Magnesium → Kupfer + Magnesiumoxid', 'Kupferoxid', 'Magnesium'], ['Bleioxid + Kohlenstoff → Blei + Kohlenstoffdioxid', 'Bleioxid', 'Kohlenstoff']];
const UNEDEL = ['Magnesium', 'Aluminium', 'Zink', 'Eisen', 'Blei', 'Kupfer', 'Silber'];
neu('luft', 'Luftschadstoffe', `<h3>Vom Erz zum Metall (Vorgriff)</h3>
<p><i>Vorgriff auf Klasse 9/10 – hier nur in einfacher Form.</i> Die meisten Metalle kommen in der Natur nicht rein vor, sondern als <b>Erze</b>: Verbindungen, oft Oxide. Eisenerz enthält zum Beispiel Eisenoxid. Um das Metall zu gewinnen, muss man dem Oxid den Sauerstoff wegnehmen.</p>
<div class="merk"><b>Oxidation</b> = ein Stoff nimmt Sauerstoff auf. <b>Reduktion</b> = ein Oxid gibt Sauerstoff ab. Beides geschieht immer gleichzeitig: Der eine Stoff gibt den Sauerstoff ab, der andere nimmt ihn auf.</div>
<p>Den Sauerstoff kann ein Stoff übernehmen, der ihn stärker bindet – Kohlenstoff oder ein <b>unedleres Metall</b>:</p>
<div class="bsp">Kupferoxid + Kohlenstoff → Kupfer + Kohlenstoffdioxid<br>${EQ([[2, 'CuO'], [1, 'C']], [[2, 'Cu'], [1, 'CO2']])}<br>Kupferoxid wird reduziert, Kohlenstoff wird oxidiert.</div>
<p><b>Thermitverfahren:</b> Eisenoxid + Aluminium → Eisen + Aluminiumoxid. Die Reaktion ist so stark exotherm, dass flüssiges Eisen entsteht. So werden Eisenbahnschienen verschweißt.</p>
<p><b>Hochofen:</b> Eisenerz, Koks (fast reiner Kohlenstoff) und Kalk werden oben eingefüllt, unten wird heiße Luft eingeblasen. Aus dem Koks entsteht Kohlenstoffmonooxid, das dem Eisenoxid den Sauerstoff entzieht. Unten fließt flüssiges <b>Roheisen</b> ab. Roheisen enthält etwa 4 % Kohlenstoff und ist spröde. Bläst man Sauerstoff hindurch, verbrennt ein Teil des Kohlenstoffs – es entsteht <b>Stahl</b> mit weniger als 2 % Kohlenstoff, der sich schmieden und walzen lässt.</p>
<p><b>Recycling:</b> Metalle lassen sich fast beliebig oft einschmelzen. Aus Schrott Aluminium zu gewinnen, braucht nur einen kleinen Teil der Energie, die man für Aluminium aus Erz braucht. Eisenschrott wird mit Magneten aussortiert.</p>`);
auf('luft', {
  1: [() => { const [g, r, o] = pick(RED), ask = Math.random() < .5; return T(`${g}<br>Welcher Stoff wird ${ask ? '<b>reduziert</b> (gibt Sauerstoff ab)' : '<b>oxidiert</b> (nimmt Sauerstoff auf)'}?`, [CH(ask ? r : o, [ask ? o : r, ...g.split(/ \+ | → /).filter(x => x !== r && x !== o)])], `${r} gibt den Sauerstoff ab (Reduktion), ${o} nimmt ihn auf (Oxidation). Gesucht: <b>${ask ? r : o}</b>`, 'Das Oxid auf der linken Seite verliert den Sauerstoff.'); }],
  2: [
    () => { let a, b; do { a = pick(UNEDEL); b = pick(UNEDEL); } while (a === b); const ja = UNEDEL.indexOf(a) < UNEDEL.indexOf(b); return T(`Kann ${a} dem ${b}oxid beim Erhitzen den Sauerstoff entreißen?`, [KAT(ja ? 'ja' : 'nein', ['ja', 'nein'])], `${ja ? `<b>Ja</b>: ${a} ist unedler als ${b} und bindet Sauerstoff stärker.` : `<b>Nein</b>: ${a} ist edler als ${b} und bindet Sauerstoff schwächer.`}`, `Reihe von unedel nach edel: ${UNEDEL.join(' – ')}.`); },
    () => { const [q, r, w] = pick([['Was entsteht im Hochofen zunächst?', 'Roheisen mit etwa 4 % Kohlenstoff', ['reiner Stahl', 'Aluminium', 'Eisenoxid']], ['Wodurch wird aus Roheisen Stahl?', 'Sauerstoff verbrennt einen Teil des Kohlenstoffs', ['man gibt mehr Koks hinzu', 'man kühlt es schnell ab', 'man löst es in Wasser']], ['Welcher Stoff nimmt im Hochofen dem Eisenoxid den Sauerstoff weg?', 'Kohlenstoffmonooxid aus dem Koks', ['Stickstoff aus der Luft', 'Kalk', 'Wasserdampf']]]); return T(q, [CH(r, w)], `<b>${r}</b>`, 'Denke an Reduktion (Sauerstoff weg) und Oxidation (Sauerstoff dazu).'); },
  ],
  3: [() => { const m = pick([10, 20, 50, 80, 120, 200]); return T(`Eisenoxid (${F('Fe2O3')}) besteht zu 70 % aus Eisen (Massenanteil). Wie viel Tonnen Eisen lassen sich höchstens aus ${m} t Eisenoxid gewinnen?`, [ap(m * .7, 't', 1)], `70 % von ${m} t = 0,7 · ${m} t = <b>${N(round(m * .7, 1))} t</b>`, 'Prozentwert = Grundwert · Prozentsatz.'); }],
});

/* ===================== Wasser & Ionen: Trinkwasser und Kläranlage ===================== */
const KLAER = [['Ein Rechen hält Blätter, Papier und Lappen zurück.', 'mechanische Stufe'], ['Sand setzt sich im Sandfang ab.', 'mechanische Stufe'], ['Schlamm setzt sich im Vorklärbecken ab.', 'mechanische Stufe'], ['Bakterien bauen gelöste Schmutzstoffe ab.', 'biologische Stufe'], ['Das Belebungsbecken wird kräftig belüftet.', 'biologische Stufe'], ['Ein Fällungsmittel bindet Phosphat.', 'chemische Stufe']];
const TW = [['Das Wasser läuft durch Schichten aus Sand und Kies.', 'Filtrieren'], ['Schwebstoffe setzen sich im Becken ab, das klare Wasser wird oben abgezogen.', 'Sedimentieren und Dekantieren'], ['Geruchs- und Farbstoffe bleiben an Aktivkohle haften.', 'Adsorption an Aktivkohle']];
dazu('wasser', 'Wasser als Ressource', `<p><b>Vom Rohwasser zum Trinkwasser:</b> Wasserwerke nutzen Grundwasser, Quellwasser oder Talsperren, zum Beispiel die Rappbodetalsperre im Harz. Typische Schritte: <b>Belüften</b> (gelöstes Eisen und Mangan flocken aus), <b>Absetzen</b>, <b>Filtern</b> durch Sand und Kies, <b>Aktivkohle</b> gegen Geruchs- und Geschmacksstoffe und bei Bedarf <b>Desinfizieren</b> mit UV-Licht oder wenig Chlor. Trinkwasser ist in Deutschland das am strengsten überwachte Lebensmittel.</p>
<p><b>Kläranlage:</b> Abwasser wird in drei Stufen gereinigt:</p>
<ol><li><b>mechanisch:</b> Rechen, Sandfang und Vorklärbecken (Sieben, Absetzen)</li><li><b>biologisch:</b> Bakterien bauen gelöste Schmutzstoffe ab; dafür wird Luft eingeblasen</li><li><b>chemisch:</b> Fällungsmittel binden Phosphat, das sonst Flüsse und Seen überdüngt</li></ol>
<p>Danach fließt das gereinigte Wasser in einen Fluss. Öl, Farbreste und Medikamente gehören nicht in den Ausguss, weil die Kläranlage sie kaum entfernen kann.</p>`);
auf('wasser', {
  1: [() => { const [s, k] = pick(KLAER); return T(`In welcher Stufe der Kläranlage passiert das? <i>${s}</i>`, [KAT(k, ['mechanische Stufe', 'biologische Stufe', 'chemische Stufe'])], `<b>${k}</b>`, 'Mechanisch = sieben und absetzen, biologisch = Bakterien, chemisch = Fällungsmittel.'); }],
  2: [() => { const [s, k] = pick(TW); return T(`Welches Trennverfahren nutzt das Wasserwerk hier? <i>${s}</i>`, [KAT(k, ['Filtrieren', 'Sedimentieren und Dekantieren', 'Adsorption an Aktivkohle', 'Destillieren'])], `<b>${k}</b>`, 'Erinnere dich an die Trennverfahren aus „Stoffe & Labor“.'); }],
});

/* ===================== Versuche zum Selbermachen ===================== */
act('stoffe', 'Gesättigte Lösung: Gib 100 ml Wasser in ein Glas. Rühre gestrichene Teelöffel Salz ein (je etwa 6 g) und zähle mit, bis ein Bodensatz liegen bleibt. Wiederhole das mit Zucker. Wie viele Löffel passen jeweils hinein? Vergleiche mit der Löslichkeit im Merkwissen.');
act('metalle', 'Familien-Quartett: Bastle 16 Karten für Li, Na, K, Rb, Be, Mg, Ca, Sr, F, Cl, Br, I, He, Ne, Ar, Kr: vorne Symbol und Name, hinten die Familie und die Außenelektronen als Punkte. Lege daraus die vier Spalten des PSE. Spiele danach Quartett.');
act('wasser', 'Mini-Kläranlage: Rühre Wasser mit Erde, kleinen Blättern und einem Tropfen Speiseöl an. Gieße es durch ein Küchensieb (Rechen), lass es 20 Minuten stehen (Absetzbecken) und gieße das Obere durch eine abgeschnittene Plastikflasche mit Kaffeefilter, Sand und Kies (Filter). Was hält welche Stufe zurück? Das Wasser nicht trinken!');
}
