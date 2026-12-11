// Biologie – Schuljahrgänge 7/8, Teil 2: der Mensch (Ernährung, Atmung und Kreislauf, Immunbiologie, Individualentwicklung) und der Stoffwechsel der Samenpflanzen
// Grundlage: Fachlehrplan Biologie Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 4 und 5 des Doppeljahrgangs 7/8
{
const { R, pick, shuffle, N, A, round } = LP;
const { T, CH, WD, PK, PW, NUM, ap } = LP.BIO;
const MODS = LP.MODS;
const sub = s => s.replace(/(\d+)/g, '<sub>$1</sub>');

/* ===================== Ernährung und Verdauung ===================== */
const NST = [['Kohlenhydrate', 'Energielieferant (Zucker, Stärke)', 'Brot, Nudeln, Kartoffeln, Reis'], ['Fette', 'Energiespeicher, Wärmedämmung, Träger fettlöslicher Vitamine', 'Butter, Öl, Nüsse, Käse'], ['Eiweiße (Proteine)', 'Baustoff für Muskeln, Haut, Enzyme und Antikörper', 'Fleisch, Fisch, Eier, Milch, Linsen, Bohnen']];
const ERG = [['Vitamin C', 'stärkt die Abwehr; in Paprika, Zitrusfrüchten'], ['Vitamin D', 'für feste Knochen; wird mit Sonnenlicht in der Haut gebildet'], ['Vitamin A', 'wichtig für das Sehen; aus Möhren'], ['Calcium', 'Mineralstoff für Knochen und Zähne; in Milch und Käse'], ['Eisen', 'Mineralstoff für den roten Blutfarbstoff; in Fleisch, Hülsenfrüchten'], ['Iod', 'Mineralstoff für die Schilddrüse; in Seefisch und Iodsalz'], ['Ballaststoffe', 'unverdauliche Pflanzenfasern, halten die Verdauung in Gang'], ['Wasser', 'Lösungs- und Transportmittel; täglich etwa 1,5 Liter trinken']];
const LM = [['Spaghetti', 'Kohlenhydrate'], ['Kartoffeln', 'Kohlenhydrate'], ['Haferflocken', 'Kohlenhydrate'], ['Butter', 'Fette'], ['Olivenöl', 'Fette'], ['Speck', 'Fette'], ['Hähnchenbrust', 'Eiweiße (Proteine)'], ['Magerquark', 'Eiweiße (Proteine)'], ['Linsen', 'Eiweiße (Proteine)'], ['Eiklar', 'Eiweiße (Proteine)']];
const NAW = [['Stärke', 'Iod-Kaliumiodid-Lösung', 'blauviolett bis schwarz'], ['Glucose (Traubenzucker)', 'Glucose-Teststreifen', 'Testfeld verfärbt sich (laut Farbskala)'], ['Eiweiß (Protein)', 'Biuret-Probe oder Eiweiß-Teststreifen', 'violett'], ['Fett', 'Fettfleckprobe auf Papier', 'durchscheinender Fleck bleibt']];
const VORG = [['Mund', 'Zähne zerkleinern; Speichel mit Enzym (Amylase) spaltet Stärke in Malzzucker'], ['Speiseröhre', 'Muskelwellen schieben den Bissen zum Magen'], ['Magen', 'Magensäure tötet Keime ab; das Enzym Pepsin beginnt die Eiweißverdauung'], ['Dünndarm', 'Enzyme aus Bauchspeichel und Darmwand zerlegen alle Nährstoffe; Bausteine gehen über die Darmzotten ins Blut'], ['Dickdarm', 'entzieht dem Nahrungsbrei Wasser; Darmbakterien leben hier'], ['Leber', 'bildet Gallenflüssigkeit, die Fette in feine Tröpfchen zerteilt'], ['Bauchspeicheldrüse', 'gibt Verdauungssaft mit Enzymen für Kohlenhydrate, Fette und Eiweiße in den Dünndarm']];
const WEG = ['Mund', 'Speiseröhre', 'Magen', 'Dünndarm', 'Dickdarm', 'Mastdarm und After'];
const END = [['Stärke (Kohlenhydrate)', 'Glucose (Traubenzucker)'], ['Eiweiße', 'Aminosäuren'], ['Fette', 'Glycerin und Fettsäuren']];
const EB = ['Zelle', 'Gewebe', 'Organ', 'Organsystem', 'Organismus'];
const KJ = { KH: 17, EW: 17, F: 39 };

MODS.push({ id: 'ernaehrung', grade: '7/8', short: 'Ernährung', title: 'Der Mensch: Ernährung und Verdauung', area: 'Mensch', ks: 'System und Systemebenen am Beispiel des Menschen unter Einbeziehung seiner Umwelt erklären', needs: ['zelle'],
sum: `
<h3>Der Mensch als System</h3>
<div class="merk"><b>Zelle → Gewebe → Organ → Organsystem → Organismus.</b> Beispiel: Zellen der Darmschleimhaut bilden das Schleimhautgewebe; mehrere Gewebe bilden das Organ Dünndarm; Mund, Magen, Darm, Leber und Bauchspeicheldrüse bilden das <b>Verdauungssystem</b>. Es arbeitet eng mit dem Atmungs- und dem Herz-Kreislauf-System zusammen.</div>
<h3>Woraus unsere Nahrung besteht</h3>
<table class="t"><tr><td><b>Nährstoff</b></td><td><b>Aufgabe</b></td><td><b>steckt z. B. in</b></td></tr>${NST.map(n => `<tr><td><b>${n[0]}</b></td><td>${n[1]}</td><td>${n[2]}</td></tr>`).join('')}</table>
<p>Dazu kommen <b>Ergänzungsstoffe</b>, die keine Energie liefern, aber lebenswichtig sind:</p>
<table class="t">${ERG.map(e => `<tr><td><b>${e[0]}</b></td><td>${e[1]}</td></tr>`).join('')}</table>
<h3>Energie aus der Nahrung</h3>
<div class="merk">1 g Kohlenhydrate liefert etwa <b>17 kJ</b>, 1 g Eiweiß etwa <b>17 kJ</b>, 1 g Fett etwa <b>39 kJ</b> (Kilojoule). Fett liefert also mehr als doppelt so viel Energie.</div>
<p>Der <b>Grundumsatz</b> ist die Energie, die der Körper in völliger Ruhe braucht (Herzschlag, Atmung, Körpertemperatur). Dazu kommt der <b>Leistungsumsatz</b> für Bewegung, Sport und Lernen. Jugendliche brauchen je nach Alter und Bewegung etwa 8 000 bis 12 000 kJ am Tag. Auf Verpackungen steht der Brennwert oft auch in kcal: 1 kcal ≈ 4,2 kJ.</p>
<h3>Ausgewogen essen</h3>
<p>Der Ernährungskreis und die Ernährungspyramide zeigen die Mengen: <b>reichlich</b> Getränke (Wasser, ungesüßter Tee), Gemüse, Obst und Vollkorn; <b>mäßig</b> Milchprodukte, Fisch, Fleisch und Eier; <b>sparsam</b> Fette, Süßigkeiten und salzige Snacks. Faustregel: „5 am Tag“ – fünf Portionen Obst und Gemüse. Wer vegetarisch isst, bekommt Eiweiß aus Hülsenfrüchten, Milch und Eiern; bei veganer Ernährung muss Vitamin B12 ergänzt werden. Zu viel Energie führt zu Übergewicht, einseitige Kost zu Mangelerscheinungen.</p>
<h3>Nährstoffe nachweisen</h3>
<table class="t"><tr><td><b>Nährstoff</b></td><td><b>Nachweismittel</b></td><td><b>positives Ergebnis</b></td></tr>${NAW.map(n => `<tr><td>${n[0]}</td><td>${n[1]}</td><td>${n[2]}</td></tr>`).join('')}</table>
<p>Zu jedem Nachweis gehört eine <b>Blindprobe</b> (z. B. Wasser), um zu sehen, wie das Nachweismittel ohne den Stoff aussieht.</p>
<h3>Der Weg der Nahrung</h3>
<p>${WEG.join(' → ')}. Leber und Bauchspeicheldrüse geben ihre Säfte in den Dünndarm.</p>
<table class="t">${VORG.map(v => `<tr><td><b>${v[0]}</b></td><td>${v[1]}</td></tr>`).join('')}</table>
<p>Am Ende der Verdauung sind die großen Nährstoffe in ihre <b>Bausteine</b> zerlegt: Stärke in Glucose, Eiweiße in Aminosäuren, Fette in Glycerin und Fettsäuren. Nur diese kleinen Teilchen gelangen durch die Darmwand ins Blut.</p>
<h3>Enzyme</h3>
<div class="merk"><b>Enzyme</b> sind Eiweißstoffe, die Stoffe zerlegen oder umbauen, ohne selbst verbraucht zu werden. Jedes Enzym passt nur zu einem bestimmten Stoff wie ein Schlüssel zum Schloss (<b>Schlüssel-Schloss-Prinzip</b>). Sie arbeiten am besten bei Körpertemperatur (etwa 37 °C) und im passenden Milieu (Pepsin im sauren Magen).</div>
<p>Versuch: Gibt man Speichel zu Stärkelösung, färbt sich die Probe mit Iod-Lösung nach einigen Minuten nicht mehr blau – die Stärke wurde zerlegt. Gekochter Speichel wirkt nicht: Hitze zerstört Enzyme.</p>
<h3>Die Darmzotten</h3>
<p>Die Innenwand des Dünndarms ist gefaltet und mit Millionen fingerförmiger <b>Darmzotten</b> besetzt, deren Zellen noch feinere Ausstülpungen tragen. Diese <b>Oberflächenvergrößerung</b> macht die Aufnahmefläche riesig, sodass die Bausteine schnell ins Blut übergehen. In den Zellen baut der Körper daraus <b>körpereigene Stoffe</b> auf (heterotrophe Assimilation), z. B. Muskeleiweiß.</p>
<div class="fehl"><b>Typische Fehler:</b> Iod-Lösung weist Stärke nach, nicht Zucker; Verdauung beginnt schon im Mund, nicht erst im Magen; Ballaststoffe sind nicht überflüssig; Enzyme werden nicht verbraucht.</div>`,
gens: {
1: [
() => { const [n, f] = pick(NST); return CH(`Welche Hauptaufgabe haben diese Nährstoffe: <b>${n}</b>?`, f, NST.map(x => x[1])); },
() => { const [l, n] = pick(LM); return CH(`Welcher Nährstoff überwiegt in <b>${l}</b>?`, n, NST.map(x => x[0])); },
() => { const [e, f] = pick(ERG); return CH(`Welche Aussage passt zu <b>${e}</b>?`, f, ERG.map(x => x[1])); },
() => { const [n, m] = pick(NAW); return CH(`Womit weist man <b>${n}</b> nach?`, m, NAW.map(x => x[1])); },
() => { const [o, f] = pick(VORG); return CH(`Was geschieht hier: <b>${o}</b>?`, f, VORG.map(x => x[1])); },
PW([
  ['Wie heißen die fingerförmigen Ausstülpungen der Dünndarmwand?', ['Darmzotten', 'Zotten'], ''],
  ['Wie heißen Eiweißstoffe, die Nährstoffe zerlegen, ohne verbraucht zu werden?', ['Enzyme', 'Enzym'], ''],
  ['Welcher Nährstoff liefert pro Gramm am meisten Energie?', ['Fett', 'Fette'], ''],
  ['In welchem Organ werden die Bausteine der Nährstoffe ins Blut aufgenommen?', ['Dünndarm'], ''],
  ['In welche Bausteine werden Eiweiße zerlegt?', ['Aminosäuren', 'Aminosäure'], ''],
  ['Wie heißt die Energie, die der Körper in völliger Ruhe braucht?', ['Grundumsatz'], ''],
]),
],
2: [
() => { const k = R(10, 60), e = R(2, 20), f = R(1, 30), E = k * KJ.KH + e * KJ.EW + f * KJ.F; return T(`Eine Portion enthält ${k} g Kohlenhydrate, ${e} g Eiweiß und ${f} g Fett. Wie viel Energie liefert sie? (17 kJ/g; 17 kJ/g; 39 kJ/g)`, [NUM(E, { u: 'kJ' })], `${k} · 17 + ${e} · 17 + ${f} · 39 = ${k * 17} + ${e * 17} + ${f * 39} = <b>${N(E)} kJ</b>`, 'Jede Nährstoffmenge mit ihrem Energiewert multiplizieren und addieren.'); },
() => { const i = R(0, WEG.length - 2); return CH(`Weg der Nahrung: ${WEG[i]} → ?`, WEG[i + 1], WEG.filter((_, j) => j !== i + 1).concat(['Leber', 'Lunge']), WEG.join(' → ')); },
() => { const [s, b] = pick(END); return CH(`In welche Bausteine werden <b>${s}</b> bei der Verdauung zerlegt?`, b, END.map(x => x[1])); },
() => { const p = pick([['Muskelzelle', 'Zelle'], ['Magenschleimhaut', 'Gewebe'], ['Magen', 'Organ'], ['Verdauungssystem', 'Organsystem'], ['Leber', 'Organ'], ['Darmzotten-Zelle', 'Zelle'], ['Mensch', 'Organismus']]); return CH(`Zu welcher Systemebene gehört: <b>${p[0]}</b>?`, p[1], EB); },
() => { const n = pick(NAW), [l, ok] = pick([['Brot', ['Stärke']], ['Apfelsaft', ['Glucose (Traubenzucker)']], ['Eiklar', ['Eiweiß (Protein)']], ['Erdnuss', ['Fett', 'Eiweiß (Protein)']], ['Kartoffel', ['Stärke']], ['Weintraube', ['Glucose (Traubenzucker)']]]), pos = ok.includes(n[0]);
  return CH(`Nachweis auf ${n[0]} mit ${n[1]} bei <b>${l}</b>: Welches Ergebnis erwartest du?`, pos ? n[2] : 'kein positives Ergebnis (Farbe wie bei der Blindprobe)', [n[2], 'kein positives Ergebnis (Farbe wie bei der Blindprobe)'], pos ? `${l} enthält viel ${n[0]}.` : `${l} enthält kaum ${n[0]}.`, 'Welcher Nährstoff überwiegt im Lebensmittel?'); },
PK([
  ['Welches Frühstück ist am ausgewogensten?', 'Vollkornbrot mit Käse, Gurke, ein Apfel und Wasser', ['Croissant mit Nuss-Nougat-Creme und Limonade', 'nur ein Glas Orangensaft', 'Speck mit Spiegelei und Cola']],
  ['Warum soll man Vollkorn statt Weißmehl essen?', 'Vollkorn enthält mehr Ballaststoffe, Vitamine und Mineralstoffe und macht länger satt', ['Vollkorn enthält mehr Fett', 'Weißmehl ist giftig', 'Vollkorn hat keine Kohlenhydrate']],
  ['Wer sich vegan ernährt, muss besonders auf einen Stoff achten. Welchen?', 'Vitamin B12', ['Vitamin C', 'Kohlenhydrate', 'Ballaststoffe']],
], 'Denke an den Ernährungskreis: viel Pflanzliches, mäßig Tierisches, wenig Fett und Zucker.'),
],
3: [
() => { const p = pick([['Nuss-Nougat-Creme', 57, 6, 31, 20], ['Müsli', 60, 10, 8, 60], ['Kartoffelchips', 50, 6, 34, 30], ['Joghurt (3,5 %)', 5, 4, 3.5, 150]]), [n, k, e, f, por] = p, E = (k * 17 + e * 17 + f * 39) * por / 100;
  return T(`Laut Verpackung enthalten 100 g ${n}: ${N(k)} g Kohlenhydrate, ${N(e)} g Eiweiß, ${N(f)} g Fett. Wie viel Energie liefert eine Portion von ${por} g? (auf ganze kJ)`, [ap(E, 'kJ', 0)], `100 g: ${N(k)} · 17 + ${N(e)} · 17 + ${N(f)} · 39 = ${N(k * 17 + e * 17 + f * 39)} kJ<br>${por} g: ${N(k * 17 + e * 17 + f * 39)} · ${por} : 100 ≈ <b>${N(round(E, 0))} kJ</b>`, 'Erst die Energie für 100 g, dann auf die Portion umrechnen.'); },
() => { const b = pick([9000, 10000, 11000]), g = pick([500, 700, 900, 1100]); return T(`Ein Jugendlicher braucht am Tag etwa ${N(b)} kJ. Ein Schokoriegel liefert ${g} kJ. Wie viel Prozent des Tagesbedarfs sind das? (auf eine Nachkommastelle)`, [ap(g / b * 100, '%', 1)], `${g} : ${N(b)} · 100 % ≈ <b>${N(round(g / b * 100, 1))} %</b>`, 'Anteil = Teil : Ganzes.'); },
PK([
  ['Versuch: Stärkelösung + Speichel bei 37 °C; nach 10 min mit Iod-Lösung keine Blaufärbung. Kontrolle: Stärkelösung + Wasser bleibt blau. Was folgt?', 'Ein Stoff im Speichel (ein Enzym) hat die Stärke zerlegt', ['Speichel färbt Iod-Lösung', 'Die Stärke ist verdunstet', 'Wasser zerlegt Stärke']],
  ['Derselbe Versuch mit vorher gekochtem Speichel: Die Probe bleibt blau. Warum?', 'Das Enzym im Speichel wurde durch die Hitze zerstört', ['Gekochter Speichel enthält Stärke', 'Iod wirkt nur bei Hitze', 'Die Stärke wurde schneller abgebaut']],
  ['Derselbe Versuch bei 0 °C: Die Probe ist auch nach 10 min noch blau, bei 37 °C nicht. Was zeigt das?', 'Enzyme arbeiten bei Körpertemperatur viel schneller als in der Kälte', ['Kälte zerstört Stärke', 'Bei 0 °C gibt es keinen Speichel', 'Iod friert ein']],
], 'Vergleiche immer mit dem Kontrollansatz.'),
PK([
  ['Warum ist die riesige Oberfläche des Dünndarms wichtig?', 'Je größer die Fläche, desto mehr Nährstoffbausteine gehen in kurzer Zeit ins Blut über', ['Damit mehr Enzyme hineinpassen', 'Damit der Darm länger ist', 'Damit Bakterien keinen Platz haben']],
  ['Ein Mensch hat zu wenig Gallenflüssigkeit. Welche Nahrung verträgt er am schlechtesten?', 'sehr fetthaltige Nahrung', ['Obst', 'Reis', 'Wasser']],
  ['Warum wird Stärke im Magen nicht weiter zerlegt, obwohl die Verdauung im Mund begann?', 'Die Magensäure hemmt das Speichel-Enzym; erst im Dünndarm wirken wieder passende Enzyme', ['Im Magen gibt es keine Nahrung', 'Stärke wird im Magen sofort ins Blut aufgenommen', 'Der Magen verdaut nur Wasser']],
], 'Verknüpfe Bau und Funktion der Verdauungsorgane.'),
() => { const k = R(5, 9), f = R(2, 5); return CH(`Ein Riegel liefert ${N(k * 17 + f * 39)} kJ. Er enthält ${k} g Kohlenhydrate und ${f} g Fett. Woher stammt der größere Teil der Energie?`, (f * 39 > k * 17) ? 'aus dem Fett' : 'aus den Kohlenhydraten', ['aus dem Fett', 'aus den Kohlenhydraten', 'aus beiden gleich viel'], `Kohlenhydrate: ${k} · 17 = ${k * 17} kJ; Fett: ${f} · 39 = ${f * 39} kJ.`, 'Rechne beide Anteile aus.'); },
],
} });

/* ===================== Atmung, Blut und Kreislauf ===================== */
const LUFTW = ['Nase', 'Rachen', 'Kehlkopf', 'Luftröhre', 'Bronchien', 'Lungenbläschen'];
const ATM = [['Nase', 'erwärmt, befeuchtet und reinigt die Atemluft'], ['Kehlkopf', 'Kehldeckel verschließt beim Schlucken die Luftröhre; hier liegen die Stimmbänder'], ['Luftröhre', 'Knorpelspangen halten sie offen, Flimmerhärchen befördern Staub nach oben'], ['Bronchien', 'verzweigen sich in der Lunge wie ein Baum'], ['Lungenbläschen', 'hier geht Sauerstoff ins Blut und Kohlenstoffdioxid aus dem Blut (Gasaustausch)'], ['Zwerchfell', 'Muskelplatte unter der Lunge; zieht sich beim Einatmen zusammen (Bauchatmung)']];
const BLUT = [['rote Blutzellen', 'transportieren Sauerstoff (mit dem roten Blutfarbstoff Hämoglobin)'], ['weiße Blutzellen', 'wehren Krankheitserreger ab'], ['Blutplättchen', 'verschließen Wunden (Blutgerinnung)'], ['Blutplasma', 'flüssiger Teil; transportiert Nährstoffe, Kohlenstoffdioxid, Hormone und Wärme']];
const GEF = [['Arterien', 'führen Blut vom Herzen weg; dicke, elastische Wand; hier fühlt man den Puls'], ['Venen', 'führen Blut zum Herzen hin; dünnere Wand mit Venenklappen'], ['Kapillaren', 'haarfeine Gefäße, in denen Stoffe mit den Zellen ausgetauscht werden']];
const KREIS = ['rechte Herzkammer', 'Lungenarterie', 'Lunge', 'Lungenvene', 'linker Vorhof', 'linke Herzkammer', 'Aorta (Körperschlagader)', 'Kapillaren im Körper', 'Hohlvenen', 'rechter Vorhof'];
const O2 = { 'rechte Herzkammer': 'sauerstoffarm', 'rechter Vorhof': 'sauerstoffarm', 'Lungenarterie': 'sauerstoffarm', 'Hohlvenen': 'sauerstoffarm', 'linke Herzkammer': 'sauerstoffreich', 'linker Vorhof': 'sauerstoffreich', 'Lungenvene': 'sauerstoffreich', 'Aorta (Körperschlagader)': 'sauerstoffreich' };
const AUS = [['Kohlenstoffdioxid', 'Lunge (Ausatemluft)'], ['Harnstoff und überschüssige Salze', 'Nieren (Harn)'], ['Wasser und etwas Salz beim Schwitzen', 'Haut (Schweiß)']];

MODS.push({ id: 'kreislauf', grade: '7/8', short: 'Atmung & Kreislauf', title: 'Der Mensch: Atmung, Blut und Kreislauf', area: 'Mensch', ks: 'System und Systemebenen am Beispiel des Menschen unter Einbeziehung seiner Umwelt erklären', needs: ['ernaehrung'],
sum: `
<h3>Das Atmungssystem</h3>
<p>Die Luft strömt: ${LUFTW.join(' → ')}.</p>
<table class="t">${ATM.map(a => `<tr><td><b>${a[0]}</b></td><td>${a[1]}</td></tr>`).join('')}</table>
<p>Die Lunge besteht aus rund 300 Millionen <b>Lungenbläschen</b>. Ihre Wand ist hauchdünn und von einem Netz aus Kapillaren umgeben – eine riesige Fläche für den Gasaustausch.</p>
<h3>Gasaustausch in den Lungenbläschen</h3>
<div class="merk">Sauerstoff <b>diffundiert</b> aus der Luft im Lungenbläschen ins Blut, Kohlenstoffdioxid aus dem Blut in das Lungenbläschen – jeweils von der höheren zur niedrigeren Konzentration.</div>
<table class="t"><tr><td></td><td><b>Sauerstoff</b></td><td><b>Kohlenstoffdioxid</b></td></tr><tr><td>Einatemluft</td><td>etwa 21 %</td><td>etwa 0,04 %</td></tr><tr><td>Ausatemluft</td><td>etwa 16 %</td><td>etwa 4 %</td></tr></table>
<h3>Ein- und Ausatmen</h3>
<p><b>Brustatmung:</b> Die Zwischenrippenmuskeln heben die Rippen, der Brustraum wird weiter. <b>Bauchatmung:</b> Das Zwerchfell zieht sich zusammen und flacht ab. In beiden Fällen dehnt sich die Lunge mit, und Luft strömt ein. Beim Ausatmen erschlaffen die Muskeln, der Brustraum wird kleiner. In Ruhe atmet ein Jugendlicher etwa 12- bis 20-mal pro Minute (<b>Atemfrequenz</b>) und jedes Mal etwa 0,5 Liter Luft ein (<b>Atemzugvolumen</b>).</p>
<div class="merk"><b>Atemminutenvolumen = Atemzugvolumen · Atemfrequenz.</b> Beispiel: 0,5 l · 16 pro Minute = 8 l pro Minute.</div>
<h3>Das Herz</h3>
<p>Das Herz ist ein faustgroßer Hohlmuskel mit <b>vier Räumen</b>: rechter und linker <b>Vorhof</b>, rechte und linke <b>Herzkammer</b>. Die Scheidewand trennt beide Hälften: rechts fließt <b>sauerstoffarmes</b>, links <b>sauerstoffreiches</b> Blut. <b>Herzklappen</b> arbeiten wie Ventile: Segelklappen zwischen Vorhof und Kammer, Taschenklappen am Ausgang der Kammern – das Blut fließt nur in eine Richtung.</p>
<p>Ziehen sich die Kammern zusammen, wird Blut in die Arterien gepresst; jeder Herzschlag ist als <b>Puls</b> zu fühlen (in Ruhe bei Jugendlichen etwa 60- bis 100-mal pro Minute). Pro Schlag pumpt eine Kammer etwa 70 ml Blut (<b>Schlagvolumen</b>).</p>
<div class="merk"><b>Herzminutenvolumen = Schlagvolumen · Puls.</b> Beispiel: 70 ml · 70 pro Minute = 4 900 ml ≈ 5 l pro Minute – fast das ganze Blut einmal pro Minute.</div>
<h3>Der doppelte Blutkreislauf</h3>
<div class="merk"><b>Lungenkreislauf:</b> rechte Kammer → Lungenarterie → Lunge (Blut nimmt Sauerstoff auf) → Lungenvene → linker Vorhof.<br><b>Körperkreislauf:</b> linke Kammer → Aorta → Arterien → Kapillaren im Körper (Blut gibt Sauerstoff ab) → Venen → Hohlvenen → rechter Vorhof.</div>
<p>Achtung: Die <b>Lungenarterie</b> führt sauerstoffarmes Blut, die <b>Lungenvene</b> sauerstoffreiches. Arterie oder Vene richtet sich nach der Richtung (vom Herzen weg oder zum Herzen hin), nicht nach dem Sauerstoff.</p>
<h3>Blutgefäße</h3>
<table class="t">${GEF.map(g => `<tr><td><b>${g[0]}</b></td><td>${g[1]}</td></tr>`).join('')}</table>
<p>Der <b>Blutdruck</b> wird in zwei Werten angegeben, z. B. 120 zu 80: der höhere beim Zusammenziehen des Herzens, der niedrigere in der Erschlaffung.</p>
<h3>Das Blut</h3>
<p>Ein Erwachsener hat etwa 5 bis 6 Liter Blut (etwa 8 % der Körpermasse).</p>
<table class="t">${BLUT.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td></tr>`).join('')}</table>
<h3>Stofftransport und Ausscheidung</h3>
<p>Das Blut bringt Sauerstoff aus der Lunge und Nährstoffbausteine aus dem Darm zu allen Zellen und nimmt Abfallstoffe mit.</p>
<table class="t">${AUS.map(a => `<tr><td><b>${a[0]}</b></td><td>${a[1]}</td></tr>`).join('')}</table>
<p>Die <b>Nieren</b> filtern das Blut: Aus etwa 180 Litern Vorharn am Tag holen sie Wasser und Nährstoffe zurück; übrig bleiben etwa 1,5 Liter Harn, der in der Harnblase gesammelt wird.</p>
<h3>Zellatmung: Energie für die Muskeln</h3>
<div class="merk"><b>Glucose + Sauerstoff → Kohlenstoffdioxid + Wasser</b> (+ Energie)<br><b>C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O</b> (+ Energie)<br>Die Zellatmung läuft in den <b>Mitochondrien</b> ab. Die freigesetzte Energie nutzen die Zellen für Muskelarbeit, Wachstum und Wärme.</div>
<p>Hier greifen die Organsysteme ineinander: Das Verdauungssystem liefert Glucose, das Atmungssystem Sauerstoff, das Kreislaufsystem bringt beides zu den Zellen und nimmt Kohlenstoffdioxid mit. Bei Anstrengung brauchen die Muskeln mehr Sauerstoff: <b>Atemfrequenz, Puls und Blutdruck steigen</b>. Nach der Belastung sinken sie wieder; bei Trainierten schneller.</p>
<h3>Gesund bleiben: Bewegung und Rauchen</h3>
<p><b>Ausdauertraining</b> stärkt das Herz: Es wird kräftiger, das Schlagvolumen steigt, der Ruhepuls sinkt. <b>Rauchen</b> schadet: Teer verklebt die Flimmerhärchen (Raucherhusten) und kann Lungenkrebs auslösen; Kohlenstoffmonoxid blockiert die roten Blutzellen, sodass weniger Sauerstoff transportiert wird; Nikotin macht abhängig und verengt die Blutgefäße – das Risiko für Herzinfarkt und Schlaganfall steigt. Auch E-Zigaretten enthalten meist Nikotin.</p>
<div class="fehl"><b>Typische Fehler:</b> „Arterien führen immer sauerstoffreiches Blut“ – die Lungenarterie nicht; die Seiten des Herzens verwechseln (im Bild ist die rechte Herzhälfte links, weil man das Herz von vorn sieht); „Ausatemluft enthält keinen Sauerstoff“ – sie enthält noch etwa 16 %.</div>`,
gens: {
1: [
() => { const [o, f] = pick(ATM); return CH(`Welche Aufgabe hat: <b>${o}</b>?`, f, ATM.map(x => x[1])); },
() => { const [b, f] = pick(BLUT); return CH(`Welche Aufgabe haben die/das <b>${b}</b>?`, f, BLUT.map(x => x[1])); },
() => { const [g, f] = pick(GEF); return CH(`Welche Beschreibung passt zu den <b>${g}</b>?`, f, GEF.map(x => x[1])); },
() => { const k = pick(Object.keys(O2)); return CH(`Fließt hier sauerstoffreiches oder sauerstoffarmes Blut: <b>${k}</b>?`, O2[k], ['sauerstoffreich', 'sauerstoffarm'], 'Rechte Herzhälfte und Lungenarterie: sauerstoffarm. Lungenvene, linke Herzhälfte, Aorta: sauerstoffreich.', 'Kommt das Blut gerade aus der Lunge oder aus dem Körper?'); },
() => { const s = R(15, 30); return T(`Du zählst in 15 Sekunden ${s} Pulsschläge. Wie hoch ist dein Puls pro Minute?`, [NUM(s * 4, { u: 'pro Minute' })], `${s} · 4 = <b>${s * 4} Schläge pro Minute</b>`, 'Eine Minute hat viermal 15 Sekunden.'); },
PW([
  ['In welchen Teilen der Lunge findet der Gasaustausch statt?', ['Lungenbläschen', 'Alveolen'], ''],
  ['Wie heißt der rote Blutfarbstoff, der Sauerstoff bindet?', ['Hämoglobin'], ''],
  ['Wie heißt die große Körperschlagader, die von der linken Herzkammer abgeht?', ['Aorta', 'Hauptschlagader', 'Körperschlagader'], ''],
  ['In welchen Zellorganellen läuft die Zellatmung ab?', ['Mitochondrien', 'Mitochondrium'], ''],
  ['Welche Organe filtern das Blut und bilden Harn?', ['Nieren', 'Niere'], ''],
  ['Wie heißt die Muskelplatte, die bei der Bauchatmung arbeitet?', ['Zwerchfell'], ''],
]),
],
2: [
() => { const i = R(0, LUFTW.length - 2); return CH(`Weg der Atemluft: ${LUFTW[i]} → ?`, LUFTW[i + 1], LUFTW.filter((_, j) => j !== i + 1).concat(['Speiseröhre']), LUFTW.join(' → ')); },
() => { const i = R(0, KREIS.length - 2); return CH(`Blutkreislauf: ${KREIS[i]} → ?`, KREIS[i + 1], KREIS.filter((_, j) => j !== i + 1), KREIS.join(' → ') + ' → rechte Herzkammer …', 'Lungenkreislauf beginnt rechts, Körperkreislauf links.'); },
() => { const sv = pick([60, 70, 80]), p = R(60, 90); return T(`Das Herz pumpt pro Schlag ${sv} ml Blut, der Puls beträgt ${p} pro Minute. Wie viel Blut pumpt es pro Minute (in Litern)?`, [ap(sv * p / 1000, 'l', 2)], `${sv} ml · ${p} = ${N(sv * p)} ml = <b>${N(sv * p / 1000)} l</b>`, 'Herzminutenvolumen = Schlagvolumen · Puls.'); },
() => { const v = pick([.4, .5, .6]), f = R(12, 20); return T(`Ein Atemzug bringt ${N(v)} l Luft in die Lunge, die Atemfrequenz ist ${f} pro Minute. Wie groß ist das Atemminutenvolumen?`, [ap(v * f, 'l', 1)], `${N(v)} l · ${f} = <b>${N(v * f)} l pro Minute</b>`, 'Atemzugvolumen · Atemfrequenz.'); },
() => CH('Wie lautet die Wortgleichung der Zellatmung?', 'Glucose + Sauerstoff → Kohlenstoffdioxid + Wasser', ['Kohlenstoffdioxid + Wasser → Glucose + Sauerstoff', 'Glucose → Ethanol + Kohlenstoffdioxid', 'Glucose + Wasser → Sauerstoff + Kohlenstoffdioxid'], 'Die Zellatmung ist die Umkehrung der Fotosynthese.'),
() => { const [s, o] = pick(AUS); return CH(`Über welches Organ wird vor allem ausgeschieden: <b>${s}</b>?`, o, AUS.map(x => x[1])); },
],
3: [
() => { const r = R(62, 78), b = R(130, 160), e1 = R(Math.round((r + b) / 2), b - 10), e2 = R(r + 2, r + 12); return CH(`Puls einer Schülerin: in Ruhe ${r}, direkt nach 30 Kniebeugen ${b}, nach 2 Minuten ${e1}, nach 5 Minuten ${e2}. Welche Aussage ist richtig?`, `Der Puls steigt bei Belastung, weil die Muskeln mehr Sauerstoff brauchen, und sinkt danach wieder fast auf den Ruhewert.`, ['Der Puls bleibt bei Belastung gleich.', 'Der Puls ist nach 5 Minuten höher als direkt nach der Belastung.', 'Kniebeugen senken den Puls.'], `Anstieg um ${b - r} Schläge; nach 5 Minuten noch ${e2 - r} über dem Ruhewert.`, 'Vergleiche die Werte der Reihe nach.'); },
() => { const n = R(2, 6); return T(`Zellatmung: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub> → 6 CO<sub>2</sub> + 6 H<sub>2</sub>O. Wie viele Sauerstoffmoleküle werden gebraucht, um ${n} Glucosemoleküle abzubauen, und wie viele Kohlenstoffdioxidmoleküle entstehen?`, [NUM(6 * n, { l: 'O₂' }), NUM(6 * n, { l: 'CO₂' })], `Pro Glucosemolekül 6 O<sub>2</sub> und 6 CO<sub>2</sub>.<br>${n} · 6 = <b>${6 * n}</b> und <b>${6 * n}</b>`, 'Lies die Zahlen vor den Formeln ab und multipliziere.'); },
() => { const v = .5, f = R(14, 18), h = 24 * 60, ein = v * f * h; return T(`Ein Mensch atmet in Ruhe ${f}-mal pro Minute je 0,5 l Luft ein. Wie viele Liter Luft sind das an einem Tag? Und wie viele Liter Sauerstoff nimmt er davon auf, wenn die Einatemluft 21 % und die Ausatemluft 16 % Sauerstoff enthält?`, [NUM(ein, { u: 'l', l: 'Luft' }), ap(ein * .05, 'l', 0, 'Sauerstoff')], `Luft: 0,5 l · ${f} · 1 440 min = <b>${N(ein)} l</b><br>Aufgenommen werden 21 % − 16 % = 5 % davon: ${N(ein)} l · 0,05 = <b>${N(ein * .05)} l</b>`, 'Ein Tag hat 1 440 Minuten. Aufgenommen wird der Unterschied zwischen Ein- und Ausatemluft.'); },
PK([
  ['Kohlenstoffmonoxid aus dem Zigarettenrauch bindet sich fester an die roten Blutzellen als Sauerstoff. Welche Folge hat das für einen Raucher beim Sport?', 'Er bekommt schneller Atemnot, weil weniger Sauerstoff zu den Muskeln gelangt', ['Er wird ausdauernder', 'Sein Puls sinkt', 'Er braucht weniger Sauerstoff']],
  ['Bei einem Ausdauersportler pumpt das Herz pro Schlag 100 ml statt 70 ml. Warum ist sein Ruhepuls niedriger?', 'Für dasselbe Herzminutenvolumen braucht er weniger Schläge', ['Sein Blut ist dicker', 'Er hat weniger Blut', 'Seine Muskeln brauchen keinen Sauerstoff']],
  ['Warum ist die Wand der Kapillaren nur eine Zellschicht dünn?', 'So können Sauerstoff, Nährstoffe und Abfallstoffe schnell zwischen Blut und Zellen ausgetauscht werden', ['Damit das Blut schneller fließt', 'Damit man den Puls fühlt', 'Weil Kapillaren kein Blut führen']],
  ['Warum ist die Wand der linken Herzkammer dicker als die der rechten?', 'Sie muss das Blut durch den ganzen Körperkreislauf pumpen, die rechte nur durch die Lunge', ['Sie enthält mehr Sauerstoff', 'Sie arbeitet langsamer', 'Sie ist älter']],
], 'Verknüpfe Bau und Funktion – und die Organsysteme untereinander.'),
() => { const m = R(40, 70), p = 8; return T(`Etwa ${p} % der Körpermasse sind Blut. Wie viele Liter Blut hat ein Mensch mit ${m} kg ungefähr? (1 kg Blut ≈ 1 l)`, [ap(m * p / 100, 'l', 1)], `${m} kg · ${p} : 100 = ${N(m * p / 100)} kg ≈ <b>${N(m * p / 100)} l</b>`, 'Prozentwert berechnen.'); },
() => CH('Ein Blutstropfen fließt von der Lungenvene bis zur Aorta. Durch welche Räume kommt er dazwischen?', 'linker Vorhof, dann linke Kammer', ['rechter Vorhof, dann rechte Kammer', 'linke Kammer, dann linker Vorhof', 'rechte Kammer, dann Lunge'], 'Aus der Lunge kommt das Blut in die linke Herzhälfte: erst Vorhof, dann Kammer.', 'Vorhöfe nehmen auf, Kammern pumpen hinaus.'),
],
} });

/* ===================== Immunbiologie ===================== */
const ERR = [['Grippe', 'Viren'], ['Erkältung (Schnupfen)', 'Viren'], ['Masern', 'Viren'], ['Windpocken', 'Viren'], ['Corona (COVID-19)', 'Viren'], ['Salmonellen-Vergiftung', 'Bakterien'], ['Scharlach', 'Bakterien'], ['Tetanus (Wundstarrkrampf)', 'Bakterien'], ['Borreliose', 'Bakterien'], ['Fußpilz', 'Pilze'], ['Malaria', 'Einzeller (Parasiten)']];
const ERR_O = ['Viren', 'Bakterien', 'Pilze', 'Einzeller (Parasiten)'];
const UEB = [['Husten und Niesen', 'Tröpfcheninfektion'], ['Türklinken und ungewaschene Hände', 'Kontakt- und Schmierinfektion'], ['verdorbene oder nicht durchgegarte Speisen', 'Infektion über Lebensmittel'], ['Zeckenstich', 'Übertragung durch Tiere'], ['ungeschützter Geschlechtsverkehr', 'Übertragung über Körperflüssigkeiten (sexuell)']];
const VERL = ['Ansteckung (Infektion)', 'Inkubationszeit: Erreger vermehren sich, noch keine Beschwerden', 'Ausbruch der Krankheit mit Beschwerden (z. B. Fieber)', 'Abwehr: das Immunsystem bekämpft die Erreger', 'Genesung, oft mit Immunität'];
const ABW = [['Haut', 'unspezifisch'], ['Schleimhäute mit Flimmerhärchen', 'unspezifisch'], ['Magensäure', 'unspezifisch'], ['Fresszellen', 'unspezifisch'], ['Fieber', 'unspezifisch'], ['Antikörper', 'spezifisch'], ['Gedächtniszellen', 'spezifisch'], ['Killerzellen (T-Zellen)', 'spezifisch']];
const ZEL = [['Fresszellen', 'nehmen Erreger und Fremdkörper auf und verdauen sie'], ['Plasmazellen (aus B-Zellen)', 'bilden Antikörper'], ['Antikörper', 'passen genau zu den Antigenen eines Erregers und verklumpen ihn'], ['Helferzellen (T-Zellen)', 'erkennen Erreger und geben Alarm an andere Abwehrzellen'], ['Killerzellen (T-Zellen)', 'zerstören vom Virus befallene Körperzellen'], ['Gedächtniszellen', 'merken sich den Erreger jahrelang – beim zweiten Kontakt geht die Abwehr schneller']];
const IMM = [['Impfung gegen Masern im Kindesalter', 'aktive Immunisierung'], ['Spritze mit fertigen Antikörpern nach einem Biss eines tollwütigen Tiers', 'passive Immunisierung'], ['Auffrischungsimpfung gegen Tetanus', 'aktive Immunisierung'], ['Antikörper-Gabe bei einer Vergiftung mit Schlangengift', 'passive Immunisierung'], ['HPV-Impfung für 9- bis 14-Jährige', 'aktive Immunisierung']];
const STI = [['HIV', 'Virus; schwächt das Immunsystem (AIDS); behandelbar, aber nicht heilbar'], ['HPV', 'Viren; können Gebärmutterhalskrebs auslösen; Impfung möglich'], ['Chlamydien', 'Bakterien; oft ohne Beschwerden, können unfruchtbar machen; mit Antibiotika heilbar'], ['Syphilis', 'Bakterien; Geschwüre, später Organschäden; mit Antibiotika heilbar']];
const HIVW = [['Händeschütteln', false], ['gemeinsam aus einem Glas trinken', false], ['Umarmen', false], ['Husten und Niesen', false], ['Mückenstich', false], ['ungeschützter Geschlechtsverkehr', true], ['gemeinsam benutzte Spritzen', true], ['von der Mutter auf das Kind bei Geburt oder Stillen (ohne Behandlung)', true]];

MODS.push({ id: 'immunbiologie', grade: '7/8', short: 'Immunbiologie', title: 'Der Mensch: Immunbiologie', area: 'Mensch', ks: 'System und Systemebenen am Beispiel des Menschen unter Einbeziehung seiner Umwelt erklären', needs: ['mikroorganismen', 'kreislauf'],
sum: `
<h3>Krankheitserreger</h3>
<table class="t"><tr><td><b>Bakterien</b></td><td>Einzeller ohne Zellkern, vermehren sich selbst durch Teilung; Antibiotika wirken</td></tr>
<tr><td><b>Viren</b></td><td>keine Zellen, etwa 100-mal kleiner als Bakterien; vermehren sich nur in Körperzellen, die sie dabei zerstören; Antibiotika wirken <b>nicht</b></td></tr>
<tr><td><b>Pilze</b></td><td>z. B. Fußpilz, Hautpilz</td></tr>
<tr><td><b>Einzeller und Würmer (Parasiten)</b></td><td>z. B. Malaria-Erreger, Bandwurm</td></tr></table>
<p>Beispiele: ${ERR.map(e => `${e[0]} (${e[1]})`).join('; ')}.</p>
<h3>Wie Erreger übertragen werden</h3>
<table class="t">${UEB.map(u => `<tr><td><b>${u[1]}</b></td><td>${u[0]}</td></tr>`).join('')}</table>
<h3>Verlauf einer Infektionskrankheit</h3>
<ol>${VERL.map(v => `<li>${v}</li>`).join('')}</ol>
<p>Die <b>Inkubationszeit</b> ist je nach Krankheit verschieden: bei Grippe 1 bis 3 Tage, bei Windpocken 2 bis 3 Wochen. Schon in dieser Zeit kann man andere anstecken.</p>
<h3>Die unspezifische Abwehr</h3>
<div class="merk">Sie wirkt gegen <b>alle</b> Erreger gleich und sofort: <b>Haut</b> und <b>Schleimhäute</b> als Barriere, Flimmerhärchen und Schleim in den Atemwegen, Enzyme in Tränen und Speichel, die <b>Magensäure</b>, <b>Fresszellen</b>, die alles Fremde aufnehmen, und <b>Fieber</b>, das die Vermehrung der Erreger bremst.</div>
<h3>Die spezifische Abwehr</h3>
<p>Jeder Erreger trägt an seiner Oberfläche typische Merkmale, die <b>Antigene</b>. Das Immunsystem bildet dazu passende Abwehrstoffe:</p>
<table class="t">${ZEL.map(z => `<tr><td><b>${z[0]}</b></td><td>${z[1]}</td></tr>`).join('')}</table>
<div class="merk">Antikörper und Antigen passen zusammen wie <b>Schlüssel und Schloss</b>: Ein Antikörper wirkt nur gegen einen bestimmten Erreger. Beim ersten Kontakt dauert es einige Tage, bis genug Antikörper da sind. <b>Gedächtniszellen</b> sorgen dafür, dass beim zweiten Kontakt sehr schnell viele Antikörper gebildet werden – man wird meist gar nicht krank: Man ist <b>immun</b>.</div>
<h3>Impfen: aktive und passive Immunisierung</h3>
<table class="t"><tr><td></td><td><b>aktive Immunisierung</b> (Schutzimpfung)</td><td><b>passive Immunisierung</b> (Heilimpfung)</td></tr>
<tr><td>Was wird gegeben?</td><td>abgeschwächte oder abgetötete Erreger oder Teile davon</td><td>fertige Antikörper</td></tr>
<tr><td>Was passiert?</td><td>Der Körper bildet selbst Antikörper und Gedächtniszellen</td><td>Die Antikörper wirken sofort</td></tr>
<tr><td>Schutz</td><td>beginnt nach 1 bis 2 Wochen, hält Jahre (Auffrischung)</td><td>sofort, aber nur wenige Wochen</td></tr></table>
<p>Sind sehr viele Menschen geimpft, kann sich ein Erreger kaum ausbreiten. Das schützt auch die, die nicht geimpft werden können (<b>Gemeinschaftsschutz</b>, „Herdenimmunität“). Welche Impfungen empfohlen sind, steht im Impfkalender der Ständigen Impfkommission (STIKO).</p>
<h3>Hygiene und Antibiotika</h3>
<p>Händewaschen mit Seife (20 bis 30 Sekunden), in die Armbeuge niesen, Abstand bei Erkältung, Wunden sauber halten. <b>Antibiotika</b> helfen nur gegen Bakterien; falsch eingesetzt, entstehen resistente Bakterien.</p>
<h3>Sexuell übertragbare Infektionen</h3>
<table class="t">${STI.map(s => `<tr><td><b>${s[0]}</b></td><td>${s[1]}</td></tr>`).join('')}</table>
<div class="merk"><b>Kondome</b> schützen beim Geschlechtsverkehr vor den meisten sexuell übertragbaren Infektionen. HIV wird nur über Blut, Sperma, Scheidenflüssigkeit und Muttermilch übertragen – <b>nicht</b> durch Händeschütteln, Umarmen, Husten, gemeinsames Geschirr oder Mückenstiche.</div>
<div class="fehl"><b>Typische Fehler:</b> Antibiotika gegen Viren; aktive und passive Immunisierung verwechseln; „Gedächtniszellen bilden Antikörper“ (das machen Plasmazellen); Angst vor Ansteckung mit HIV im Alltag.</div>`,
gens: {
1: [
() => { const [k, e] = pick(ERR); return CH(`Welche Art von Erreger verursacht diese Krankheit: <b>${k}</b>?`, e, ERR_O); },
() => { const [w, a] = pick(UEB); return CH(`Welcher Übertragungsweg ist das: <b>${w}</b>?`, a, UEB.map(x => x[1])); },
() => { const [x, a] = pick(ABW); return CH(`Gehört das zur unspezifischen oder zur spezifischen Abwehr: <b>${x}</b>?`, a, ['unspezifisch', 'spezifisch'], a === 'spezifisch' ? 'Wirkt gezielt gegen einen bestimmten Erreger.' : 'Wirkt gegen alle Erreger gleich.', 'Wirkt es gegen jeden Erreger oder nur gegen einen bestimmten?'); },
() => { const [z, f] = pick(ZEL); return CH(`Welche Aufgabe haben: <b>${z}</b>?`, f, ZEL.map(x => x[1])); },
() => { const [s, f] = pick(STI); return CH(`Welche Beschreibung passt zu <b>${s}</b>?`, f, STI.map(x => x[1])); },
PW([
  ['Wie heißt die Zeit zwischen Ansteckung und Ausbruch der Krankheit?', ['Inkubationszeit'], ''],
  ['Wie heißen die Oberflächenmerkmale eines Erregers, die das Immunsystem erkennt?', ['Antigene', 'Antigen'], ''],
  ['Wie heißen die Abwehrstoffe, die genau zu einem Erreger passen?', ['Antikörper'], ''],
  ['Welche Zellen merken sich einen Erreger über Jahre?', ['Gedächtniszellen', 'Gedächtniszelle'], ''],
  ['Gegen welche Erreger wirken Antibiotika nicht?', ['Viren', 'Virus'], ''],
  ['Wie heißt die Schutzimpfung, bei der der Körper selbst Antikörper bildet?', ['aktive Immunisierung', 'aktive Impfung'], ''],
]),
],
2: [
() => { const i = R(0, VERL.length - 2); return CH(`Verlauf einer Infektionskrankheit: „${VERL[i]}“ → ?`, VERL[i + 1], VERL.filter((_, j) => j !== i + 1)); },
() => { const [m, a] = pick(IMM); return CH(`Aktive oder passive Immunisierung? <b>${m}</b>`, a, ['aktive Immunisierung', 'passive Immunisierung'], a.startsWith('aktiv') ? 'Der Körper bildet selbst Antikörper und Gedächtniszellen.' : 'Es werden fertige Antikörper gegeben – Schutz sofort, aber kurz.', 'Werden Erreger(teile) oder fertige Antikörper gegeben?'); },
() => { const [w, ok] = pick(HIVW); return CH(`Kann HIV auf diesem Weg übertragen werden: <b>${w}</b>?`, ok ? 'ja' : 'nein', ['ja', 'nein'], ok ? 'Übertragung über Blut, Sperma, Scheidenflüssigkeit oder Muttermilch.' : 'Im Alltag besteht keine Ansteckungsgefahr.', 'HIV wird nur über Blut, Sperma, Scheidenflüssigkeit und Muttermilch übertragen.'); },
() => { const d = R(2, 20), m = pick([3, 4, 5, 9, 10]), ink = pick([[2, 'Grippe'], [14, 'Windpocken'], [10, 'Masern']]), [dd, mm] = [((d + ink[0] - 1) % 30) + 1, d + ink[0] > 30 ? m + 1 : m];
  return T(`Ein Kind steckt sich am ${d}.${m}. mit ${ink[1]} an. Die Inkubationszeit beträgt etwa ${ink[0]} Tage. Wann treten ungefähr die ersten Beschwerden auf? Gib den Tag an (Monate mit 30 Tagen gerechnet).`, [NUM(dd, { l: 'Tag' })], `${d} + ${ink[0]} = ${d + ink[0]}${d + ink[0] > 30 ? ` → ${dd}. des nächsten Monats` : ''}: um den <b>${dd}.${mm}.</b>`, 'Zähle die Inkubationszeit zum Datum der Ansteckung dazu.'); },
PK([
  ['Warum soll man in die Armbeuge niesen statt in die Hand?', 'Sonst gelangen die Erreger über die Hände an Türklinken und andere Menschen', ['Weil die Armbeuge Erreger abtötet', 'Damit man besser Luft bekommt', 'Weil das höflicher aussieht']],
  ['Warum bekommt man Fieber, wenn man krank ist?', 'Die höhere Temperatur bremst die Vermehrung der Erreger und beschleunigt die Abwehr', ['Die Erreger sind heiß', 'Der Körper verliert Wasser', 'Fieber hat keinen Sinn']],
  ['Warum soll man Wunden säubern und abdecken?', 'Die Haut als Barriere ist verletzt – Erreger könnten eindringen', ['Damit die Wunde schneller blutet', 'Weil Pflaster Antikörper enthalten', 'Damit sich Gedächtniszellen bilden']],
], 'Denke an die erste Abwehrlinie: Haut, Schleimhäute, Hygiene.'),
() => CH('Warum wird man nach überstandenen Windpocken meist nie wieder daran krank?', 'Gedächtniszellen erkennen den Erreger sofort, die Abwehr ist schneller als die Vermehrung', ['Das Virus stirbt aus', 'Antikörper bleiben für immer in großer Menge im Blut', 'Fresszellen werden größer'], 'Das nennt man Immunität.'),
],
3: [
() => CH('Antikörper-Menge im Blut: Beim ersten Kontakt mit einem Erreger steigt sie erst nach etwa 7 Tagen langsam auf einen mittleren Wert. Beim zweiten Kontakt Monate später steigt sie schon nach 2 Tagen auf einen viel höheren Wert. Wie erklärt man das?', 'Gedächtniszellen aus dem ersten Kontakt starten sofort eine starke Antikörperbildung', ['Der Erreger ist beim zweiten Mal schwächer', 'Die Antikörper aus dem ersten Kontakt sind noch alle da', 'Beim zweiten Mal wirken Antibiotika mit'], 'Das ist das Prinzip der Schutzimpfung.', 'Was bleibt nach der ersten Infektion im Körper zurück?'),
() => { const g = pick([90, 95]), b = pick([1000, 2000, 500]), ng = b * (100 - g) / 100; return T(`In einer Stadt mit ${N(b)} Kindern sind ${g} % gegen Masern geimpft. Wie viele Kinder sind nicht geimpft?`, [NUM(ng, { u: 'Kinder' })], `${100 - g} % von ${N(b)} = ${N(b)} · ${100 - g} : 100 = <b>${N(ng)}</b>. Ist die Impfquote hoch genug, schützt der Gemeinschaftsschutz auch sie.`, 'Erst den Prozentsatz der Ungeimpften bestimmen.'); },
PK([
  ['Ein Mensch wird von einem Hund gebissen, dessen Tollwut-Impfstatus unbekannt ist. Warum gibt der Arzt aktive und passive Immunisierung gleichzeitig?', 'Die fertigen Antikörper schützen sofort, die Impfung sorgt danach für eigenen, lang anhaltenden Schutz', ['Weil eine allein nie wirkt', 'Damit der Hund geschützt ist', 'Weil Antibiotika fehlen']],
  ['Das HI-Virus befällt die Helferzellen. Warum werden Menschen mit unbehandeltem HIV schließlich durch harmlose Erreger krank?', 'Ohne Helferzellen wird die spezifische Abwehr nicht mehr alarmiert', ['Das Virus bildet Antikörper', 'Die Haut wird dünner', 'Fresszellen vermehren sich zu stark']],
  ['Ein Impfstoff enthält nur ein Eiweiß von der Oberfläche eines Virus. Warum reicht das für den Schutz?', 'Das Immunsystem erkennt den Erreger an seinen Antigenen – Antikörper und Gedächtniszellen bilden sich auch so', ['Das Eiweiß tötet das Virus', 'Ohne das ganze Virus entsteht kein Schutz', 'Das Eiweiß ist ein Antibiotikum']],
], 'Denke an Antigene, Antikörper, Helferzellen und Gedächtniszellen.'),
PK([
  ['Welche Maßnahme schützt bei Geschlechtsverkehr vor HIV und den meisten anderen sexuell übertragbaren Infektionen?', 'ein Kondom', ['die Pille', 'danach duschen', 'eine HPV-Impfung allein']],
  ['Warum empfiehlt die STIKO die HPV-Impfung schon für 9- bis 14-Jährige?', 'Sie soll vor dem ersten möglichen Kontakt mit dem Virus schützen und wirkt in diesem Alter besonders gut', ['Weil HPV nur Kinder befällt', 'Weil sie gegen alle Krebsarten schützt', 'Weil Erwachsene sie nicht vertragen']],
  ['Chlamydien verursachen oft keine Beschwerden. Warum sind sie trotzdem gefährlich?', 'Sie werden unbemerkt weitergegeben und können unbehandelt unfruchtbar machen', ['Sie sind immer tödlich', 'Sie lassen sich nicht behandeln', 'Sie werden durch Händeschütteln übertragen']],
], 'Schutz vor sexuell übertragbaren Infektionen: Kondom, Impfung, Tests.'),
() => { const [k, e] = pick(ERR.filter(x => x[1] === 'Viren' || x[1] === 'Bakterien')); return CH(`Bei <b>${k}</b> verlangt ein Patient ein Antibiotikum. Ist das sinnvoll?`, e === 'Bakterien' ? 'Ja – der Erreger ist ein Bakterium; der Arzt entscheidet' : 'Nein – der Erreger ist ein Virus, Antibiotika wirken nicht', ['Ja – der Erreger ist ein Bakterium; der Arzt entscheidet', 'Nein – der Erreger ist ein Virus, Antibiotika wirken nicht', 'Ja – Antibiotika wirken gegen alle Erreger'], `${k} wird durch ${e} verursacht.`, 'Bakterium oder Virus?'); },
],
} });

/* ===================== Individualentwicklung ===================== */
const DR = [['Hirnanhangsdrüse (Hypophyse)', 'steuert andere Hormondrüsen und das Wachstum'], ['Schilddrüse', 'regelt den Stoffwechsel; braucht Iod'], ['Bauchspeicheldrüse', 'bildet Insulin, das den Blutzucker senkt'], ['Nebennieren', 'bilden Adrenalin für schnelle Reaktionen bei Stress'], ['Eierstöcke', 'bilden Östrogen und Progesteron'], ['Hoden', 'bilden Testosteron']];
const ZH = [['Hormon der Hirnanhangsdrüse (FSH)', 'lässt im Eierstock einen Follikel mit Eizelle reifen'], ['Östrogen', 'lässt die Gebärmutterschleimhaut wachsen'], ['Hormon der Hirnanhangsdrüse (LH)', 'löst den Eisprung aus'], ['Progesteron (aus dem Gelbkörper)', 'erhält die Schleimhaut und bereitet sie auf die Einnistung vor']];
const ENTW = ['Befruchtung der Eizelle im Eileiter', 'Zellteilungen auf dem Weg zur Gebärmutter', 'Einnistung in die Gebärmutterschleimhaut (nach etwa 6 bis 7 Tagen)', 'Embryo: alle Organe werden angelegt (bis etwa zur 8. Woche)', 'Fetus: die Organe wachsen und reifen', 'Geburt'];
const GEB = ['Eröffnungsphase: Wehen öffnen den Muttermund, die Fruchtblase platzt', 'Austreibungsphase: Presswehen schieben das Kind (meist mit dem Kopf voran) hinaus', 'Nachgeburtsphase: der Mutterkuchen (Plazenta) wird ausgestoßen'];
const PLZ = [['Plazenta (Mutterkuchen)', 'hier gehen Nährstoffe und Sauerstoff aus dem Blut der Mutter in das Blut des Kindes über – die beiden Blutkreisläufe bleiben getrennt'], ['Nabelschnur', 'verbindet das Kind mit der Plazenta; enthält Blutgefäße'], ['Fruchtblase mit Fruchtwasser', 'schützt das Kind vor Stößen und hält die Temperatur gleich']];
const LEB = ['Säugling (1. Lebensjahr)', 'Kleinkind (bis 3 Jahre)', 'Kindheit', 'Jugend mit Pubertät', 'Erwachsenenalter', 'Alter'];
const VH = [['Kondom', 'verhindert, dass Spermien in die Scheide gelangen; schützt als einziges Mittel auch vor sexuell übertragbaren Infektionen', 'mechanisch'], ['Pille', 'Hormone verhindern den Eisprung; muss täglich genommen werden', 'hormonell'], ['Hormonspirale', 'gibt Hormone in der Gebärmutter ab; wird von der Frauenärztin eingesetzt', 'hormonell'], ['Kupferspirale', 'Kupfer hemmt die Spermien; wird in die Gebärmutter eingesetzt', 'mechanisch-chemisch']];
const SCH = [['Alkohol', 'kann Organe und Gehirn des Kindes dauerhaft schädigen'], ['Rauchen', 'verengt die Gefäße der Plazenta – das Kind bekommt weniger Sauerstoff'], ['Röteln-Infektion', 'kann zu Fehlbildungen führen – darum wird vorher geimpft'], ['rohes Fleisch', 'kann Toxoplasmose-Erreger übertragen'], ['Medikamente ohne ärztlichen Rat', 'viele Stoffe gelangen über die Plazenta zum Kind']];

MODS.push({ id: 'entwicklung', grade: '7/8', short: 'Entwicklung', title: 'Der Mensch: Hormone und Individualentwicklung', area: 'Mensch', ks: 'System und Systemebenen am Beispiel des Menschen unter Einbeziehung seiner Umwelt erklären', needs: ['pubertaet', 'zelle'],
sum: `
<h3>Hormone als Botenstoffe</h3>
<div class="merk"><b>Hormone</b> werden in <b>Hormondrüsen</b> gebildet und ins <b>Blut</b> abgegeben. Sie wirken schon in winzigen Mengen nur an den Zielorganen, deren Zellen passende Empfänger haben (Schlüssel-Schloss-Prinzip). Hormone steuern langsame, lang anhaltende Vorgänge wie Wachstum, Stoffwechsel und Fortpflanzung.</div>
<table class="t">${DR.map(d => `<tr><td><b>${d[0]}</b></td><td>${d[1]}</td></tr>`).join('')}</table>
<p>Fehlt ein Hormon, wird man krank: Ohne genug Insulin steigt der Blutzucker (Diabetes, „Zuckerkrankheit“).</p>
<h3>Die hormonelle Steuerung des Menstruationszyklus</h3>
<table class="t">${ZH.map(z => `<tr><td><b>${z[0]}</b></td><td>${z[1]}</td></tr>`).join('')}</table>
<p>Nach dem Eisprung wird der leere Follikel zum <b>Gelbkörper</b>, der Progesteron bildet. Wird die Eizelle nicht befruchtet, zerfällt der Gelbkörper nach etwa zwei Wochen, der Progesteronspiegel sinkt – die Schleimhaut wird abgestoßen: Die <b>Menstruation</b> beginnt. Ist die Eizelle befruchtet, bildet der Embryo ein eigenes Hormon, das den Gelbkörper erhält. Dieses Hormon weist ein Schwangerschaftstest im Urin nach.</p>
<h3>Befruchtung und Einnistung</h3>
<p>Beim Geschlechtsverkehr gelangen Millionen Spermienzellen in die Scheide. Sie schwimmen durch die Gebärmutter in die Eileiter. Trifft eine Spermienzelle dort auf eine Eizelle, verschmelzen ihre Zellkerne: die <b>Befruchtung</b>. Eine Eizelle ist nach dem Eisprung etwa 12 bis 24 Stunden befruchtungsfähig, Spermienzellen leben bis zu 5 Tage.</p>
<ol>${ENTW.map(e => `<li>${e}</li>`).join('')}</ol>
<h3>Schwangerschaft</h3>
<p>Eine Schwangerschaft dauert etwa <b>40 Wochen</b> (280 Tage), gerechnet ab dem ersten Tag der letzten Menstruation. Bis etwa zur 8. Woche nach der Befruchtung heißt das Kind <b>Embryo</b>: In dieser Zeit werden alle Organe angelegt, ab der 4. Woche schlägt das Herz. Danach heißt es <b>Fetus</b>; es wächst und seine Organe reifen.</p>
<table class="t">${PLZ.map(p => `<tr><td><b>${p[0]}</b></td><td>${p[1]}</td></tr>`).join('')}</table>
<h3>Schutz des Ungeborenen</h3>
<table class="t">${SCH.map(s => `<tr><td><b>${s[0]}</b></td><td>${s[1]}</td></tr>`).join('')}</table>
<p>Regelmäßige Vorsorgeuntersuchungen, gesunde Ernährung und Bewegung helfen Mutter und Kind. Besonders empfindlich ist das Kind in den ersten Wochen, wenn die Organe angelegt werden – oft weiß die Frau dann noch nicht, dass sie schwanger ist.</p>
<h3>Die Geburt</h3>
<ol>${GEB.map(g => `<li>${g}</li>`).join('')}</ol>
<p>Nach der Geburt wird die Nabelschnur durchtrennt (abgenabelt); das Kind atmet nun selbst. Ist eine natürliche Geburt zu gefährlich, wird das Kind per Kaiserschnitt geholt.</p>
<h3>Lebensabschnitte</h3>
<p>${LEB.join(' → ')}. Jeder Abschnitt bringt neue körperliche und geistige Fähigkeiten; im Alter lassen manche Fähigkeiten nach. Wie gesund wir alt werden, hängt auch von der Lebensführung ab.</p>
<h3>Schwangerschaftsverhütung</h3>
<table class="t">${VH.map(v => `<tr><td><b>${v[0]}</b></td><td>${v[1]}</td></tr>`).join('')}</table>
<div class="merk">Der <b>Pearl-Index</b> gibt an, wie viele von 100 Frauen in einem Jahr trotz dieses Verhütungsmittels schwanger werden. <b>Je kleiner der Pearl-Index, desto sicherer</b> ist das Mittel. Grobe Werte bei typischer Anwendung: Pille etwa 1 bis 7, Kondom etwa 2 bis 13, Spiralen unter 1. Ohne Verhütung werden etwa 85 von 100 Frauen in einem Jahr schwanger.</div>
<p>Nur das Kondom schützt zusätzlich vor sexuell übertragbaren Infektionen. „Aufpassen“ (Rückzug vor dem Samenerguss) ist keine sichere Verhütung. Beratung bieten Frauenärztinnen und Beratungsstellen wie pro familia.</p>
<h3>Sexualität und Verantwortung</h3>
<p>Menschen fühlen sich zu verschiedenen Geschlechtern hingezogen (hetero-, homo-, bisexuell) – alle Orientierungen sind gleichwertig. Sexuelle Handlungen sind nur in Ordnung, wenn <b>alle Beteiligten einverstanden</b> sind. Ein Schwangerschaftsabbruch ist in Deutschland gesetzlich geregelt und an eine Beratung gebunden. Pornografie zeigt keine echte Sexualität; sie Kindern und Jugendlichen zu zeigen oder zu schicken, ist verboten.</p>
<div class="fehl"><b>Typische Fehler:</b> Hormone wirken über das Blut, nicht über Nerven; die Befruchtung findet im Eileiter statt; „das Blut von Mutter und Kind mischt sich“ – nein, es bleibt getrennt; ein kleiner Pearl-Index bedeutet hohe Sicherheit.</div>`,
gens: {
1: [
() => { const [d, f] = pick(DR); return CH(`Welche Aufgabe hat diese Hormondrüse: <b>${d}</b>?`, f, DR.map(x => x[1])); },
() => { const [h, f] = pick(ZH); return CH(`Was bewirkt im Menstruationszyklus: <b>${h}</b>?`, f, ZH.map(x => x[1])); },
() => { const [p, f] = pick(PLZ); return CH(`Welche Aufgabe hat: <b>${p}</b>?`, f, PLZ.map(x => x[1])); },
() => { const [v, f] = pick(VH); return CH(`Wie wirkt dieses Verhütungsmittel: <b>${v}</b>?`, f, VH.map(x => x[1])); },
() => { const [s, f] = pick(SCH); return CH(`Warum ist in der Schwangerschaft gefährlich: <b>${s}</b>?`, f, SCH.map(x => x[1])); },
PW([
  ['Wie heißen Botenstoffe, die über das Blut wirken?', ['Hormone', 'Hormon'], ''],
  ['Wo findet die Befruchtung der Eizelle statt?', ['Eileiter', 'im Eileiter'], ''],
  ['Wie heißt das Organ, über das das Ungeborene von der Mutter versorgt wird?', ['Plazenta', 'Mutterkuchen'], ''],
  ['Wie heißt das ungeborene Kind ab etwa der 9. Woche?', ['Fetus', 'Fötus'], ''],
  ['Welches Hormon der Bauchspeicheldrüse senkt den Blutzucker?', ['Insulin'], ''],
  ['Welches Verhütungsmittel schützt auch vor sexuell übertragbaren Infektionen?', ['Kondom', 'Kondome'], ''],
]),
],
2: [
() => { const i = R(0, ENTW.length - 2); return CH(`Entwicklung eines Kindes: „${ENTW[i]}“ → ?`, ENTW[i + 1], ENTW.filter((_, j) => j !== i + 1)); },
() => { const i = R(0, 1); return CH(`Geburt: „${GEB[i]}“ → ?`, GEB[i + 1], GEB.filter((_, j) => j !== i + 1).concat(['Einnistung in die Gebärmutterschleimhaut'])); },
() => { const w = R(3, 39); return CH(`Eine Schwangere ist in der ${w}. Woche. Wie heißt das Ungeborene jetzt?`, w <= 10 ? 'Embryo' : 'Fetus', ['Embryo', 'Fetus'], `Gerechnet ab der letzten Menstruation entspricht die 10. Woche etwa der 8. Woche nach der Befruchtung. ${w <= 10 ? 'Die Organe werden noch angelegt.' : 'Die Organe sind angelegt und reifen.'}`, 'Bis etwa 8 Wochen nach der Befruchtung (10. Schwangerschaftswoche): Embryo.'); },
() => { const p = pick([['Pille', 1], ['Kondom', 3], ['Kupferspirale', .5], ['Temperaturmethode allein', 5]]), f = pick([200, 500, 1000]); return T(`Der Pearl-Index von „${p[0]}“ ist ${N(p[1])}. Wie viele von ${N(f)} Frauen werden in einem Jahr trotz dieser Verhütung ungefähr schwanger?`, [ap(p[1] * f / 100, 'Frauen', 0)], `${N(p[1])} von 100 → ${N(p[1])} · ${f / 100} = <b>${N(p[1] * f / 100)}</b>`, 'Pearl-Index = Schwangerschaften pro 100 Frauen in einem Jahr.'); },
PK([
  ['Warum kann ein Schwangerschaftstest schon kurz nach dem Ausbleiben der Periode positiv sein?', 'Der Embryo bildet ein eigenes Hormon, das der Test im Urin nachweist', ['Der Test misst den Herzschlag', 'Der Test misst die Körpertemperatur', 'Der Test zeigt den Eisprung']],
  ['Warum bleibt in der Schwangerschaft die Menstruation aus?', 'Der Gelbkörper bleibt erhalten und bildet weiter Progesteron – die Schleimhaut wird nicht abgestoßen', ['Die Eierstöcke werden entfernt', 'Das Kind trinkt das Blut', 'Östrogen fehlt völlig']],
  ['Warum wirken Hormone nur an bestimmten Organen, obwohl sie im ganzen Blut verteilt sind?', 'Nur die Zellen der Zielorgane haben passende Empfänger für das Hormon', ['Die anderen Organe haben kein Blut', 'Hormone wirken immer überall', 'Nerven leiten sie zum Ziel']],
], 'Hormone: Drüse → Blut → Zielzelle mit passendem Empfänger.'),
() => { const [l] = [LEB]; const i = R(0, LEB.length - 2); return CH(`Lebensabschnitte: ${LEB[i]} → ?`, LEB[i + 1], LEB.filter((_, j) => j !== i + 1)); },
],
3: [
() => { const d = R(1, 25), m = R(1, 4); const tag = 280; const MON = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; let dd = d + tag, mm = m; while (dd > MON[mm - 1]) { dd -= MON[mm - 1]; mm = mm % 12 + 1; }
  return T(`Der erste Tag der letzten Menstruation war der ${d}.${m}. (kein Schaltjahr). Eine Schwangerschaft dauert etwa 280 Tage. Welcher Monat ist der voraussichtliche Geburtsmonat? (Zahl 1 bis 12)`, [NUM(mm, { l: 'Monat' })], `${d}.${m}. + 280 Tage → etwa <b>${dd}.${mm}.</b> Grob gerechnet: 280 Tage sind gut 9 Monate.`, '280 Tage sind etwa 9 Monate und eine Woche.'); },
() => { const a = pick([['Pille', 0.3, 7]]), f = 100; return CH('Eine Studie misst für ein Verhütungsmittel bei perfekter Anwendung den Pearl-Index 0,3, bei typischer Anwendung im Alltag 7. Wie erklärt sich der Unterschied?', 'Im Alltag wird die Pille manchmal vergessen oder ihre Wirkung durch Erbrechen oder Medikamente gestört', ['Die Pille wird im Alltag stärker', 'Der Pearl-Index wird jedes Jahr neu erfunden', 'Bei perfekter Anwendung wird man eher schwanger'], 'Anwendungsfehler machen ein sicheres Mittel unsicherer.', 'Was kann im Alltag schiefgehen?'); },
PK([
  ['Ein Paar hatte am Zyklustag 10 Geschlechtsverkehr, der Eisprung war an Tag 14. Ist eine Schwangerschaft möglich?', 'Ja – Spermienzellen können bis zu 5 Tage überleben und die Eizelle noch befruchten', ['Nein – Spermien leben nur Minuten', 'Nein – Befruchtung ist nur am Tag des Eisprungs möglich', 'Nein – an Tag 10 gibt es keine Gebärmutter']],
  ['Warum gilt die Zeit der Organanlage (bis etwa zur 8. Woche nach der Befruchtung) als besonders empfindlich?', 'Schadstoffe können jetzt Fehlbildungen der gerade entstehenden Organe verursachen', ['Weil das Kind dann schon atmet', 'Weil die Plazenta dann noch Alkohol abbaut', 'Weil es dann am schnellsten wächst und nichts passieren kann']],
  ['Eine Frau hat Diabetes, ihr Körper bildet kein Insulin. Was passiert ohne Behandlung mit dem Blutzucker nach einer Mahlzeit?', 'Er steigt stark an und bleibt hoch', ['Er sinkt stark', 'Er bleibt gleich', 'Er wird über die Lunge ausgeatmet']],
], 'Verknüpfe Hormone, Zeitpunkte und Wirkungen.'),
PK([
  ['Zwei Jugendliche wollen verhüten und sich vor Infektionen schützen. Was ist die beste Wahl?', 'Kondom – eventuell zusätzlich ein hormonelles Mittel', ['nur die Pille', 'nur „Aufpassen“', 'gar nichts beim ersten Mal']],
  ['Was bedeutet „Einvernehmlichkeit“ bei sexuellen Handlungen?', 'Alle Beteiligten sind wirklich einverstanden – ein Nein oder Zögern muss respektiert werden', ['Einer entscheidet für beide', 'Schweigen bedeutet Ja', 'Wer verliebt ist, muss mitmachen']],
], 'Verhütung und Schutz sind Verantwortung beider.'),
() => { const p1 = pick([.5, 1, 2]), p2 = pick([5, 8, 12]), f = pick([1000, 2000]); return T(`Mittel A hat den Pearl-Index ${N(p1)}, Mittel B den Pearl-Index ${p2}. Um wie viele Schwangerschaften mehr kommt es bei ${N(f)} Frauen in einem Jahr mit Mittel B als mit Mittel A?`, [ap((p2 - p1) * f / 100, '', 0)], `A: ${N(p1)} · ${f / 100} = ${N(p1 * f / 100)}; B: ${p2} · ${f / 100} = ${N(p2 * f / 100)}<br>Unterschied: <b>${N((p2 - p1) * f / 100)}</b>`, 'Erst beide Anzahlen ausrechnen.'); },
],
} });

/* ===================== Stoff- und Energiewechsel der Samenpflanzen ===================== */
const BLATT = [['Wachsschicht (Kutikula)', 'schützt vor Verdunstung'], ['obere Epidermis', 'durchsichtiges Abschlussgewebe, lässt Licht durch'], ['Palisadengewebe', 'lang gestreckte Zellen mit sehr vielen Chloroplasten – Hauptort der Fotosynthese'], ['Schwammgewebe', 'locker, mit Lufträumen für den Gasaustausch'], ['Leitbündel (Blattader)', 'bringt Wasser ins Blatt und Zucker hinaus'], ['Spaltöffnungen mit Schließzellen', 'regeln den Austausch von Kohlenstoffdioxid, Sauerstoff und Wasserdampf']];
const LB = [['Holzteil (Xylem)', 'leitet Wasser und Mineralstoffe von der Wurzel nach oben'], ['Siebteil (Phloem)', 'leitet Zuckerlösung von den Blättern zu allen Teilen der Pflanze']];
const MIN = [['Stickstoff (als Nitrat)', 'für Eiweiße und Chlorophyll; Mangel: kleine, gelbliche Blätter'], ['Phosphor (als Phosphat)', 'für Wurzeln, Blüten und den Energiestoffwechsel'], ['Kalium', 'für den Wasserhaushalt und die Festigkeit'], ['Magnesium', 'Baustein des Chlorophylls']];
const FS = [['Lichtstärke', 'mehr Licht → mehr Fotosynthese, bis ein Höchstwert erreicht ist'], ['Kohlenstoffdioxid-Gehalt', 'mehr Kohlenstoffdioxid → mehr Fotosynthese, bis ein Höchstwert erreicht ist'], ['Temperatur', 'steigt bis zu einem Optimum (etwa 25 bis 30 °C), darüber fällt sie stark ab'], ['Wasser', 'bei Wassermangel schließen sich die Spaltöffnungen – kaum noch Kohlenstoffdioxid gelangt ins Blatt']];
const HIST = [['Jan Baptist van Helmont (um 1640)', 'Eine Weide nahm in 5 Jahren um 74 kg zu, die Erde im Topf verlor nur etwa 57 g', 'Die Masse der Pflanze stammt nicht aus der Erde'], ['Joseph Priestley (1771)', 'Eine Maus unter einer Glasglocke überlebte länger, wenn eine Minzpflanze dabei war', 'Pflanzen „verbessern“ die Luft (heute: sie bilden Sauerstoff)'], ['Jan Ingenhousz (1779)', 'Wasserpflanzen bildeten nur im Licht und nur an grünen Teilen Gasbläschen', 'Pflanzen brauchen Licht und grüne Teile, um Sauerstoff zu bilden'], ['Julius Sachs (um 1862)', 'In einem teilweise abgedeckten Blatt fand er Stärke nur in den belichteten Teilen', 'Im Licht bildet das Blatt Stärke (aus Glucose)']];
const OSM = [['Kartoffelstreifen in Salzwasser', 'wird schlaff und leichter – Wasser strömt hinaus'], ['Kartoffelstreifen in Leitungswasser', 'bleibt fest oder wird schwerer – Wasser strömt hinein'], ['Kirschen nach starkem Regen', 'platzen – Wasser strömt in die zuckerreichen Früchte'], ['Salat mit Salz-Dressing nach einer Stunde', 'wird welk – Wasser strömt aus den Zellen'], ['Rote Zwiebelhaut in Zuckerlösung unter dem Mikroskop', 'das Zellplasma löst sich von der Zellwand – Wasser strömt hinaus']];
const OSM_O = ['wird schlaff und leichter – Wasser strömt hinaus', 'bleibt fest oder wird schwerer – Wasser strömt hinein', 'platzen – Wasser strömt in die zuckerreichen Früchte', 'wird welk – Wasser strömt aus den Zellen', 'das Zellplasma löst sich von der Zellwand – Wasser strömt hinaus'];
const TRA = [['Sonne und Wärme', 'mehr Verdunstung'], ['Wind', 'mehr Verdunstung'], ['hohe Luftfeuchtigkeit', 'weniger Verdunstung'], ['geschlossene Spaltöffnungen', 'weniger Verdunstung'], ['dicke Wachsschicht', 'weniger Verdunstung']];

MODS.push({ id: 'pflanzen', grade: '7/8', short: 'Stoffwechsel Pflanzen', title: 'Stoff- und Energiewechsel bei Samenpflanzen', area: 'Pflanzen', ks: 'System und Systemebenen am Beispiel von Samenpflanzen unter Einbeziehung der Umwelt erklären', needs: ['samenpflanzen', 'zelle'],
sum: `
<h3>Die Pflanze als System</h3>
<div class="merk"><b>Zelle → Gewebe → Organ → Organismus.</b> Pflanzenzellen bilden Gewebe: <b>Abschlussgewebe</b> (Epidermis), <b>Leitgewebe</b> (Leitbündel), <b>Grundgewebe</b> (z. B. Palisaden- und Speichergewebe). Die Gewebe bilden die Organe <b>Wurzel, Sprossachse und Laubblatt</b>, die beim Stoff- und Energiewechsel zusammenarbeiten.</div>
<h3>Der Bau des Laubblatts</h3>
<p>Ein Querschnitt durch das Blatt zeigt von oben nach unten:</p>
<table class="t">${BLATT.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td></tr>`).join('')}</table>
<p>Die Spaltöffnungen liegen meist auf der <b>Unterseite</b> des Blattes. Zwei bohnenförmige Schließzellen öffnen sie, wenn sie prall mit Wasser gefüllt sind, und schließen sie bei Trockenheit.</p>
<h3>Wurzel und Sprossachse</h3>
<p>Feine <b>Wurzelhaare</b> vergrößern die Oberfläche der Wurzel enorm; über sie nimmt die Pflanze Wasser und Mineralstoffe auf. In der Sprossachse liegen die <b>Leitbündel</b>:</p>
<table class="t">${LB.map(l => `<tr><td><b>${l[0]}</b></td><td>${l[1]}</td></tr>`).join('')}</table>
<h3>Diffusion und Osmose</h3>
<div class="merk"><b>Diffusion:</b> Teilchen verteilen sich durch ihre Eigenbewegung von selbst – vom Ort <b>höherer</b> zum Ort <b>niedrigerer</b> Konzentration (ein Tropfen Tinte färbt das ganze Wasser).<br><b>Osmose:</b> Wasser diffundiert durch eine <b>halbdurchlässige Membran</b> (lässt Wasser durch, gelöste Stoffe nicht) zu der Seite, auf der <b>mehr Stoffe gelöst</b> sind.</div>
<table class="t">${OSM.map(o => `<tr><td>${o[0]}</td><td>${o[1]}</td></tr>`).join('')}</table>
<p>Modellversuch: Ein Schlauch aus Cellophan (halbdurchlässig) mit Zuckerlösung in Wasser – der Schlauch füllt sich prall, Wasser strömt hinein.</p>
<h3>Der Wasserhaushalt</h3>
<p><b>Aufnahme:</b> Wurzelhaare nehmen Wasser durch Osmose auf (in den Zellen sind mehr Stoffe gelöst als im Bodenwasser). <b>Transport:</b> Im Holzteil steigt das Wasser nach oben – vor allem durch den <b>Verdunstungssog</b>: Was an den Blättern verdunstet, wird von unten nachgezogen wie bei einem Strohhalm. <b>Abgabe:</b> An den Spaltöffnungen verdunstet Wasserdampf (<b>Transpiration</b>). Ein großer Laubbaum verdunstet an einem heißen Sommertag mehrere hundert Liter Wasser.</p>
<table class="t">${TRA.map(t => `<tr><td>${t[0]}</td><td>${t[1]}</td></tr>`).join('')}</table>
<p>Pflanzen trockener Standorte sind angepasst: Kakteen speichern Wasser und haben Dornen statt Blätter, viele Pflanzen haben eine dicke Wachsschicht oder eingesenkte Spaltöffnungen.</p>
<h3>Die Fotosynthese</h3>
<div class="merk"><b>Kohlenstoffdioxid + Wasser → Glucose + Sauerstoff</b> (mit Lichtenergie und Chlorophyll)<br><b>6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub></b><br>Sie läuft in den <b>Chloroplasten</b> ab. Lichtenergie wird in chemische Energie der Glucose umgewandelt.</div>
<p>Aus Glucose baut die Pflanze <b>Stärke</b> (Speicher), <b>Cellulose</b> (Zellwände), Fette und – mit Mineralstoffen aus dem Boden – Eiweiße auf. Das ist <b>autotrophe Assimilation</b>: aus energiearmen, anorganischen Stoffen entstehen energiereiche, körpereigene Stoffe. Den Sauerstoff weist man mit der Glimmspanprobe nach (Wasserpest im Licht bildet Gasbläschen), die Stärke im Blatt mit Iod-Kaliumiodid-Lösung.</p>
<h3>Was die Fotosynthese beeinflusst</h3>
<table class="t">${FS.map(f => `<tr><td><b>${f[0]}</b></td><td>${f[1]}</td></tr>`).join('')}</table>
<p>Der Faktor, der am knappsten ist, begrenzt die Fotosynthese (<b>begrenzender Faktor</b>). Im Gewächshaus erhöht man darum oft Licht, Wärme und den Kohlenstoffdioxid-Gehalt.</p>
<h3>Assimilation und Dissimilation</h3>
<p><b>Assimilation</b> = Aufbau körpereigener Stoffe (bei Pflanzen durch Fotosynthese). <b>Dissimilation</b> = Abbau von Stoffen zur Energiegewinnung, z. B. die <b>Zellatmung</b>: Glucose + Sauerstoff → Kohlenstoffdioxid + Wasser. Auch Pflanzen atmen – Tag und Nacht, in allen lebenden Zellen. Im Licht überwiegt die Fotosynthese (die Pflanze gibt Sauerstoff ab), im Dunkeln nur die Zellatmung. Die Fotosynthese ist damit die <b>Voraussetzung</b> für die Dissimilation aller Lebewesen.</p>
<h3>Historische Experimente</h3>
<table class="t"><tr><td><b>Forscher</b></td><td><b>Versuch</b></td><td><b>Erkenntnis</b></td></tr>${HIST.map(h => `<tr><td>${h[0]}</td><td>${h[1]}</td><td>${h[2]}</td></tr>`).join('')}</table>
<h3>Mineralsalze und Düngung</h3>
<table class="t">${MIN.map(m => `<tr><td><b>${m[0]}</b></td><td>${m[1]}</td></tr>`).join('')}</table>
<div class="merk"><b>Gesetz des Minimums:</b> Der Nährstoff, der am meisten fehlt, begrenzt das Wachstum – wie das kürzeste Brett die Füllhöhe einer Holztonne. Mehr von den anderen Nährstoffen hilft dann nicht.</div>
<p>Mit der Ernte werden dem Boden Mineralsalze entzogen; Landwirte ersetzen sie durch <b>Düngung</b> (Mineraldünger, Gülle, Kompost). Zu viel Dünger schadet: <b>Nitrat</b> gelangt ins Grundwasser (Trinkwasser), <b>Phosphat und Nitrat</b> in Seen führen zu Algenblüten und Sauerstoffmangel – Fische sterben. Der ökologische Landbau düngt mit Kompost und baut Hülsenfrüchte an, deren Knöllchenbakterien Stickstoff aus der Luft binden.</p>
<h3>Bedeutung der Pflanzen</h3>
<p>Pflanzen liefern den <b>Sauerstoff</b> zum Atmen und die Grundlage aller <b>Nahrungsketten</b>. Sie binden Kohlenstoffdioxid (wichtig für das Klima), liefern Rohstoffe (Holz, Fasern, Öle, Arzneistoffe), schützen den Boden vor Abtragung und kühlen durch Verdunstung ihre Umgebung: In einem Park ist es an heißen Tagen merklich kühler als auf einem Parkplatz (Mikroklima).</p>
<div class="fehl"><b>Typische Fehler:</b> „Pflanzen atmen nur nachts“ – sie atmen immer; „Pflanzen holen ihre Masse aus der Erde“ – sie stammt vor allem aus Kohlenstoffdioxid der Luft; bei der Osmose wandern nicht die Salzteilchen, sondern das Wasser; Holzteil und Siebteil verwechseln.</div>`,
gens: {
1: [
() => { const [g, f] = pick(BLATT); return CH(`Welche Aufgabe hat im Laubblatt: <b>${g}</b>?`, f, BLATT.map(x => x[1])); },
() => { const [l, f] = pick(LB); return CH(`Was leitet der/das <b>${l}</b>?`, f, LB.map(x => x[1]).concat(['nur Sauerstoff von den Blättern zur Wurzel', 'Licht von oben nach unten'])); },
() => { const [m, f] = pick(MIN); return CH(`Wofür braucht die Pflanze diesen Mineralstoff: <b>${m}</b>?`, f, MIN.map(x => x[1])); },
() => CH('Wie lautet die Wortgleichung der Fotosynthese?', 'Kohlenstoffdioxid + Wasser → Glucose + Sauerstoff', ['Glucose + Sauerstoff → Kohlenstoffdioxid + Wasser', 'Sauerstoff + Wasser → Glucose + Kohlenstoffdioxid', 'Glucose → Ethanol + Kohlenstoffdioxid'], 'Dazu werden Lichtenergie und Chlorophyll gebraucht.'),
() => { const [x, e] = pick(TRA); return CH(`Wie wirkt sich das auf die Verdunstung (Transpiration) aus: <b>${x}</b>?`, e, ['mehr Verdunstung', 'weniger Verdunstung']); },
PW([
  ['Wie heißt der grüne Farbstoff der Chloroplasten?', ['Chlorophyll'], ''],
  ['Wie heißt die Wasserabgabe der Pflanze über die Spaltöffnungen?', ['Transpiration', 'Verdunstung'], ''],
  ['Wie heißt das Blattgewebe mit den meisten Chloroplasten?', ['Palisadengewebe'], ''],
  ['Wie heißt die Diffusion von Wasser durch eine halbdurchlässige Membran?', ['Osmose'], ''],
  ['Welches Gas gibt eine Pflanze bei der Fotosynthese ab?', ['Sauerstoff', 'O2'], ''],
  ['Wie heißt der Aufbau körpereigener Stoffe?', ['Assimilation'], ''],
]),
],
2: [
() => { const [v, e] = pick(OSM); return CH(`Was beobachtest du? <b>${v}</b>`, e, OSM_O, 'Wasser strömt zur Seite mit mehr gelösten Stoffen.', 'Wo sind mehr Stoffe gelöst: in der Zelle oder außen?'); },
() => { const [f, w] = pick(FS); return CH(`Wie beeinflusst dieser Faktor die Fotosynthese: <b>${f}</b>?`, w, FS.map(x => x[1])); },
() => { const [h, v, e] = pick(HIST); return CH(`${h}: ${v}. Welche Erkenntnis folgt daraus?`, e, HIST.map(x => x[2])); },
() => { const n = R(2, 8); return T(`Fotosynthese: 6 CO<sub>2</sub> + 6 H<sub>2</sub>O → C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> + 6 O<sub>2</sub>. Wie viele Kohlenstoffdioxidmoleküle braucht eine Pflanze für ${n} Glucosemoleküle, und wie viele Sauerstoffmoleküle entstehen dabei?`, [NUM(6 * n, { l: 'CO₂' }), NUM(6 * n, { l: 'O₂' })], `Pro Glucosemolekül 6 CO<sub>2</sub> und 6 O<sub>2</sub>: ${n} · 6 = <b>${6 * n}</b> und <b>${6 * n}</b>`, 'Lies die Zahlen vor den Formeln ab.'); },
() => { const m0 = pick([250, 300, 400]), d = R(8, 30), h = pick([4, 5, 6, 8]); return T(`Eine Topfpflanze (Topf mit Folie abgedeckt, damit aus der Erde nichts verdunstet) wiegt ${m0} g. Nach ${h} Stunden in der Sonne wiegt sie ${m0 - d} g. Wie viel Wasser hat sie pro Stunde verdunstet?`, [ap(d / h, 'g', 1)], `${d} g : ${h} h = <b>${N(round(d / h, 1))} g pro Stunde</b>`, 'Massenverlust durch Zeit.'); },
PK([
  ['Warum verwelken Pflanzen an heißen Tagen manchmal mittags, obwohl die Erde feucht ist?', 'Sie verdunsten mehr Wasser, als die Wurzeln nachliefern können', ['Sie bekommen zu viel Licht für die Fotosynthese', 'Die Erde wird zu kalt', 'Sie atmen mittags nicht']],
  ['Warum liegen die meisten Spaltöffnungen auf der Blattunterseite?', 'Dort ist es schattiger und kühler – es verdunstet weniger Wasser', ['Weil oben kein Platz ist', 'Weil Kohlenstoffdioxid schwerer ist als Luft', 'Damit Regen hineinläuft']],
  ['Ein Selleriestängel steht in Wasser mit blauer Tinte. Nach einigen Stunden sind die Blätter blau geädert. Was zeigt das?', 'Wasser wird in Leitbündeln bis in die Blätter transportiert', ['Sellerie ist von Natur aus blau', 'Die Tinte diffundiert durch die Luft', 'Sellerie betreibt im Wasser Fotosynthese']],
], 'Denke an Wasseraufnahme, Transport und Transpiration.'),
],
3: [
() => { const d = [10, 20, 30, 40, 50], b = [48, 30, 18, 11, 7], k = R(0, 4); return CH(`Wasserpest im Becherglas, eine Lampe in verschiedenen Abständen. Gasbläschen pro Minute: ${d.map((x, i) => `${x} cm: ${b[i]}`).join('; ')}. Welche Aussage ist richtig?`, 'Je näher die Lampe, desto mehr Licht – und desto mehr Sauerstoff entsteht durch Fotosynthese', ['Je weiter die Lampe, desto mehr Fotosynthese', 'Die Bläschen enthalten Kohlenstoffdioxid aus der Zellatmung', 'Der Abstand hat keinen Einfluss'], 'Lichtstärke ist hier der begrenzende Faktor. Achtung: Die Lampe darf das Wasser nicht erwärmen, sonst ändern sich zwei Faktoren.', 'Vergleiche Abstand und Bläschenzahl.'); },
() => { const m = pick([20, 25, 30]), c = pick([-12, -8, -15]), w = pick([6, 9, 10]); return T(`Osmose-Versuch: Drei gleiche Kartoffelstreifen wiegen je ${m},0 g. Nach einer Stunde: in Salzwasser ${N(m * (100 + c) / 100)} g, in Leitungswasser ${N(m * (100 + w) / 100)} g. Um wie viel Prozent hat sich die Masse jeweils verändert?`, [ap(c, '%', 0, 'Salzwasser'), ap(w, '%', 0, 'Leitungswasser')], `Salzwasser: (${N(m * (100 + c) / 100)} − ${m}) : ${m} · 100 % = <b>${c} %</b> (Wasser strömt hinaus)<br>Leitungswasser: (${N(m * (100 + w) / 100)} − ${m}) : ${m} · 100 % = <b>+${w} %</b> (Wasser strömt hinein)`, 'Änderung durch Anfangswert, mal 100 %. Abnahme negativ angeben.'); },
() => { const nn = { N: R(40, 90), P: R(40, 90), K: R(40, 90) }, min = Object.keys(nn).reduce((a, b) => (nn[a] <= nn[b] ? a : b)), nm = { N: 'Stickstoff', P: 'Phosphor', K: 'Kalium' };
  return CH(`Ein Boden enthält von dem, was die Pflanze braucht: Stickstoff ${nn.N} %, Phosphor ${nn.P} %, Kalium ${nn.K} %. Welcher Dünger steigert den Ertrag am meisten?`, `ein ${nm[min]}-Dünger`, ['ein Stickstoff-Dünger', 'ein Phosphor-Dünger', 'ein Kalium-Dünger'], `Nach dem Gesetz des Minimums begrenzt der knappste Nährstoff: ${nm[min]} mit ${nn[min]} %.`, 'Das kürzeste Brett der Tonne bestimmt die Füllhöhe.'); },
PK([
  ['Ein Blatt einer Topfpflanze wird zur Hälfte mit Alufolie abgedeckt und einen Tag belichtet. Dann wird es entfärbt und mit Iod-Lösung getestet. Was erwartest du?', 'Nur der belichtete Teil färbt sich blauschwarz', ['Nur der abgedeckte Teil färbt sich blauschwarz', 'Das ganze Blatt färbt sich gleich', 'Kein Teil färbt sich']],
  ['Eine Pflanze steht 2 Tage im Dunkeln und wird dann auf Stärke getestet: kaum Stärke. Warum war das „Entstärken“ vor dem Versuch nötig?', 'Sonst wüsste man nicht, ob die Stärke vorher schon da war oder im Versuch neu gebildet wurde', ['Damit die Pflanze wächst', 'Weil Iod im Licht nicht wirkt', 'Weil Pflanzen nachts Stärke bilden']],
  ['In einer verschlossenen Glasglocke mit Pflanze und Kerze erlischt die Kerze im Dunkeln schneller als im Licht. Warum?', 'Nur im Licht bildet die Pflanze durch Fotosynthese Sauerstoff', ['Im Licht brennt Wachs langsamer', 'Im Dunkeln verbraucht die Pflanze keinen Sauerstoff', 'Kerzen brauchen Licht']],
], 'Denke an Kontrollansatz und Variablenkontrolle.'),
PK([
  ['Van Helmont meinte, die Weide sei nur aus Wasser gewachsen. Was hat er übersehen?', 'Das Kohlenstoffdioxid aus der Luft – aus ihm stammt der größte Teil der Pflanzenmasse', ['Die Mineralstoffe aus der Erde, die 74 kg wogen', 'Das Licht, das schwer ist', 'Den Sauerstoff, den die Pflanze aufnimmt']],
  ['Nach starker Düngung eines Feldes in Seenähe kommt es im Sommer zur Algenblüte und zum Fischsterben. Erkläre die Ursache.', 'Ausgeschwemmte Nitrate und Phosphate lassen Algen wuchern; beim Abbau toter Algen verbrauchen Bakterien den Sauerstoff', ['Dünger ist direkt giftig für Fische', 'Algen fressen die Fische', 'Der Dünger erwärmt das Wasser']],
  ['Warum ist es in einem Stadtpark an heißen Tagen kühler als auf einem Parkplatz?', 'Bäume spenden Schatten und kühlen durch die Verdunstung von Wasser', ['Bäume erzeugen Kälte durch Fotosynthese', 'Asphalt verdunstet mehr Wasser', 'Im Park ist weniger Sauerstoff']],
], 'Verknüpfe Fotosynthese, Wasserhaushalt und Umwelt.'),
() => { const t = pick([[5, 'Zellatmung überwiegt, Kohlenstoffdioxid wird abgegeben', 'Dunkelheit']]), lux = Math.random() < .5; return CH(`Eine Pflanze steht in einem geschlossenen Gefäß, ein Messgerät misst den Kohlenstoffdioxid-Gehalt. ${lux ? 'Im hellen Licht sinkt er.' : 'Im Dunkeln steigt er.'} Wie erklärst du das?`, lux ? 'Die Fotosynthese verbraucht mehr Kohlenstoffdioxid, als die Zellatmung bildet' : 'Ohne Licht gibt es keine Fotosynthese – nur die Zellatmung bildet Kohlenstoffdioxid', ['Die Fotosynthese verbraucht mehr Kohlenstoffdioxid, als die Zellatmung bildet', 'Ohne Licht gibt es keine Fotosynthese – nur die Zellatmung bildet Kohlenstoffdioxid', 'Pflanzen atmen nur im Licht', 'Kohlenstoffdioxid zerfällt im Dunkeln'], 'Zellatmung läuft immer, Fotosynthese nur im Licht.', 'Welche Vorgänge laufen jeweils ab?'); },
],
} });
}
