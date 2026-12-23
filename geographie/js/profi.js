// Geographie – Stufe 4 „Profi“: Klimadiagramme und Statistiken auswerten, mehrschrittig rechnen, Räume begründet vergleichen und bewerten.
// Nur Inhalte, die im Lernpfad schon vorkommen.
{
const { R, pick, shuffle, N, A, round } = LP;
const { T, CH, KLIMA, MON, kd, ktab, kmit, ksum, nArid, arid, cmkm, mN } = LP.GEO;
const P4 = (id, arr) => { const m = LP.MODS.find(x => x.id === id); if (!m) { console.error('Profi: Modul fehlt', id); return; } m.gens[4] = (m.gens[4] || []).concat(arr); };
const PK = (pool, hint) => () => { const [q, r, w, ex] = pick(pool); return CH(q, r, w, ex, hint); };

P4('erde', [
  () => { const m = pick([25000, 50000]), a = pick([3, 4, 5, 6]), b = pick([2, 3, 4]), km = (a + b) * cmkm(m), v = pick([4, 5]);
    return T(`Auf einer Wanderkarte (${mN(m)}) misst du für einen Weg zwei Abschnitte: ${a} cm und ${b} cm. Du wanderst ${v} km pro Stunde. Wie lang ist der Weg, und wie viele Minuten brauchst du?`, [A.num(km, { u: 'km', l: 'Weglänge' }), A.num(Math.round(km / v * 60), { u: 'min', tol: 1, l: 'Zeit' })], `(${a} + ${b}) cm · ${N(cmkm(m))} km = <b>${N(km)} km</b><br>${N(km)} km : ${v} km/h = ${N(round(km / v, 3))} h ≈ <b>${Math.round(km / v * 60)} min</b>`, 'Erst die Strecke umrechnen, dann Zeit = Weg : Geschwindigkeit.'); },
  PK([
    ['Am 21. Juni ist es in Magdeburg um 22 Uhr noch hell, in Quito (Äquator) schon seit 18:30 Uhr dunkel. Warum?', 'Im Juni ist die Nordhalbkugel zur Sonne geneigt: Je weiter nördlich, desto länger der Tag; am Äquator sind Tag und Nacht immer etwa 12 Stunden', ['In Quito geht die Sonne immer um 18 Uhr unter, weil es dort Winter ist', 'Magdeburg liegt näher an der Sonne', 'In Quito ist eine andere Zeitzone, deshalb ist es dunkler']],
    ['Magellans Mannschaft kam 1522 nach der Weltumsegelung in Spanien an und hatte im Logbuch einen Tag weniger gezählt. Warum?', 'Sie fuhren immer nach Westen, der Sonne hinterher; jeder Tag war etwas länger, insgesamt fehlte ein Sonnenaufgang', ['Sie hatten einen Tag verschlafen', 'Die Erde hatte sich langsamer gedreht', 'Der Februar hatte 30 Tage']],
  ], 'Denke an Achsneigung und Erddrehung.'),
]);
P4('deutschland', [
  () => { const p = pick([['Berlin', 3880000, 891], ['Hamburg', 1910000, 755], ['Bremen', 690000, 419]]), q = ['Brandenburg', 2580000, 29650], d1 = Math.round(p[1] / p[2]), d2 = Math.round(q[1] / q[2]);
    return T(`${p[0]} hat ${N(p[1])} Einwohner auf ${N(p[2])} km², Brandenburg ${N(q[1])} Einwohner auf ${N(q[2])} km². Wie viel Mal so dicht besiedelt ist ${p[0]}? (ganze Zahl)`, [A.num(Math.round(d1 / d2), { tol: 1 })], `${p[0]}: ${N(p[1])} : ${N(p[2])} ≈ ${N(d1)} EW/km²<br>Brandenburg: ${N(q[1])} : ${N(q[2])} ≈ ${N(d2)} EW/km²<br>${N(d1)} : ${N(d2)} ≈ <b>${Math.round(d1 / d2)}</b>`, 'Erst beide Dichten, dann teilen.'); },
  PK([
    ['Ein Chemieunternehmen will sich in Sachsen-Anhalt ansiedeln. Welcher Standort ist am besten geeignet?', 'Im Raum Halle–Leipzig: Fachkräfte, bestehende Chemieparks mit Leitungen, Autobahnen, Bahn und Flughafen', ['Mitten im Nationalpark Harz', 'Auf einer Hallig', 'In der Magdeburger Börde auf bestem Ackerland ohne Verkehrsanschluss']],
    ['Warum wäre es falsch, aus der Bevölkerungsdichte von Sachsen-Anhalt (105 EW/km²) zu schließen, dass überall gleich viele Menschen wohnen?', 'Die Dichte ist ein Durchschnitt; in Städten wohnen viel mehr, in der Altmark viel weniger Menschen je km²', ['Weil die Zahl falsch ist', 'Weil man Fläche durch Einwohner rechnen muss', 'Weil in Sachsen-Anhalt niemand auf dem Land wohnt']],
    ['Die Elbe wird in einem Abschnitt wieder an alte Auen angeschlossen (Deich zurückverlegt). Welche Folgen hat das?', 'Bei Hochwasser kann sich das Wasser ausbreiten, flussabwärts sinkt der Pegel; neue Lebensräume entstehen', ['Das Hochwasser wird schlimmer', 'Die Elbe fließt schneller', 'Schiffe können nicht mehr fahren']],
  ], 'Mehrere Geofaktoren und Folgen verknüpfen.'),
]);
P4('europa', [
  () => { const [a, b] = shuffle(['Brest', 'Moskau', 'Rom', 'Magdeburg']).slice(0, 2), ka = KLIMA[a], kb = KLIMA[b];
    return T(`Vergleiche ${a} und ${b}: Berechne jeweils den Jahresniederschlag.${ktab(a)}${ktab(b)}`, [A.num(ksum(ka.n), { u: 'mm', l: a }), A.num(ksum(kb.n), { u: 'mm', l: b })], `${a}: <b>${ksum(ka.n)} mm</b>; ${b}: <b>${ksum(kb.n)} mm</b>. ${ksum(ka.n) > ksum(kb.n) ? a : b} ist feuchter.`, 'Je zwölf Werte addieren.'); },
  PK([
    ['Brest (Atlantik) und Moskau liegen auf fast derselben Breite. Brest hat im Januar 7 °C, Moskau −7 °C. Wie erklärst du das?', 'Brest hat Seeklima: Der Atlantik (mit dem warmen Nordatlantikstrom) gibt im Winter Wärme ab; Moskau liegt weit im Landesinneren (Landklima)', ['Moskau liegt höher in den Bergen', 'In Brest scheint im Winter mehr Sonne, weil es südlicher liegt', 'Moskau liegt nördlich des Polarkreises']],
    ['Ein Dorf in der Altmark liegt auf einer Endmoräne. Was erwartest du dort?', 'Hügel mit steinigem, sandigem Boden und Wald; Kiesgruben', ['Fruchtbare Schwarzerde und Zuckerrüben', 'Ein breites Flusstal mit Auen', 'Weinberge mit Mittelmeerklima']],
  ], 'Lage, Klima und Entstehung verknüpfen.'),
]);
P4('ordnung', [
  () => { const st = pick(['Magdeburg', 'Rom', 'Moskau', 'Kano', 'Niamey']), k = KLIMA[st], m = kmit(k), s = ksum(k.n), a = nArid(k);
    return T(`Werte das Klimadiagramm von ${st} vollständig aus: Jahresmitteltemperatur (eine Stelle nach dem Komma), Jahresniederschlag und Zahl der ariden Monate.${ktab(st)}`, [A.num(m, { u: '°C', tol: .051, l: 'Jahresmittel' }), A.num(s, { u: 'mm', l: 'Niederschlag' }), A.num(a, { l: 'aride Monate' })], `Jahresmittel: ${N(ksum(k.t))} : 12 ≈ <b>${N(m)} °C</b><br>Jahresniederschlag: <b>${s} mm</b><br>arid (N &lt; 2T): ${MON.filter((_, i) => arid(k)[i]).join(', ') || 'keiner'} → <b>${a}</b><br>Zone: ${k.zone}, Vegetation: ${k.veg}.`, 'Drei Rechnungen nacheinander.', kd(st)); },
  () => { const l = pick([[52, 12, 'Magdeburg'], [41, 12, 'Rom'], [60, 11, 'Oslo']]), d = l[0] * 111;
    return T(`Wie hoch steht die Sonne am 21. Juni mittags in ${l[2]} (${l[0]}° N)? Tipp: An diesem Tag steht die Sonne über dem nördlichen Wendekreis im Zenit; je Grad weiter nördlich steht sie 1° tiefer.`, [A.num(round(90 - (l[0] - 23.5), 1), { u: '°' })], `Abstand zum Wendekreis: ${l[0]}° − 23,5° = ${N(l[0] - 23.5)}°<br>Mittagshöhe: 90° − ${N(l[0] - 23.5)}° = <b>${N(90 - (l[0] - 23.5))}°</b>`, 'Erst den Abstand zum Wendekreis bestimmen.'); },
]);
P4('orient', [
  PK([
    ['Ein Bewässerungsprojekt in Ägypten soll neue Felder in der Wüste schaffen. Welches Vorgehen ist am nachhaltigsten?', 'Tropfbewässerung mit gereinigtem Abwasser, Entwässerungsgräben gegen Versalzung, salztolerante Pflanzen', ['Furchenbewässerung mit möglichst viel Nilwasser', 'Kreisberegnung mit fossilem Grundwasser ohne Begrenzung', 'Felder jedes Jahr wechseln und die alten versalzen lassen']],
    ['Warum wäre ein sinkender Ölpreis für Saudi-Arabien gefährlicher als für Dubai (Vereinigte Arabische Emirate)?', 'Dubai hat seine Wirtschaft mit Handel, Tourismus und Finanzen verbreitert; Saudi-Arabien hängt noch stärker vom Öl ab', ['Dubai hat mehr Öl als Saudi-Arabien', 'Saudi-Arabien verkauft kein Öl', 'Dubai liegt nicht am Persischen Golf']],
  ], 'Problemorientierte Raumanalyse: Ursachen, Folgen, Lösungen.'),
  () => { const n = pick([1000, 1500, 2000]), t = pick([.3, .4, .5]); return T(`Ein Feld bekommt im Jahr ${N(n)} mm Bewässerungswasser. Das Wasser enthält ${N(t)} g Salz je Liter. Wie viele Kilogramm Salz gelangen pro Jahr auf 1 m² Feld, wenn alles verdunstet? (1 mm auf 1 m² = 1 Liter)`, [A.num(round(n * t / 1000, 2), { u: 'kg', tol: .006 })], `${N(n)} mm auf 1 m² = ${N(n)} Liter<br>${N(n)} L · ${N(t)} g/L = ${N(n * t)} g = <b>${N(round(n * t / 1000, 2))} kg</b> – jedes Jahr!`, '1 mm Niederschlag oder Bewässerung = 1 Liter je m².'); },
]);
P4('tropen', [
  () => { const [a, b] = ['Kano', 'Niamey'], ha = 12 - nArid(KLIMA[a]), hb = 12 - nArid(KLIMA[b]);
    return T(`Bestimme für Kano und Niamey die Zahl der humiden Monate.${ktab(a)}${ktab(b)}`, [A.num(ha, { l: 'Kano' }), A.num(hb, { l: 'Niamey' })], `Humid, wenn N ≥ 2 · T.<br>Kano: <b>${ha}</b> humide Monate (Trockensavanne)<br>Niamey: <b>${hb}</b> (Dornsavanne) – Niamey liegt näher an der Sahara.`, 'Für jeden Monat N mit 2 · T vergleichen.'); },
  PK([
    ['Eine Karikatur zeigt einen dicken Europäer, der an einem Tisch voller Schokolade sitzt, und einen dünnen Kakaobauern, der ihm eine Kakaobohne reicht. Welche Aussage passt?', 'Der Gewinn aus Kakao kommt vor allem in den Industrieländern an, die Erzeuger bleiben arm', ['Europäer sollen mehr Schokolade essen', 'Kakaobauern sind reich', 'Kakao wächst in Europa']],
    ['In einem Dorf im Sahel werden Bäume gepflanzt und Steinreihen quer zum Hang gelegt. Welche Wirkungskette ist gemeint?', 'Regenwasser fließt langsamer ab und versickert, Boden wird festgehalten, Ernten steigen, weniger Desertifikation', ['Steine speichern Wärme und lassen es regnen', 'Bäume vertreiben die Ziegen für immer', 'Die Steine verkauft man als Baumaterial']],
  ], 'Ursache-Folge-Ketten und Perspektiven bedenken.'),
]);
P4('erdgestalt', [
  () => { const v = pick([2, 3, 5]), d = pick([600, 1000, 1500, 3000]); return T(`Zwei Kontinente sind ${N(d)} km voneinander entfernt und driften mit ${v} cm pro Jahr auseinander. Wie viele Millionen Jahre hat es gedauert, bis sie so weit voneinander entfernt waren? (eine Stelle nach dem Komma)`, [A.num(round(d * 100000 / v / 1e6, 1), { u: 'Mio. Jahre', tol: .06 })], `${N(d)} km = ${N(d * 100000)} cm<br>${N(d * 100000)} cm : ${v} cm/Jahr = ${N(d * 100000 / v)} Jahre = <b>${N(round(d * 100000 / v / 1e6, 1))} Mio. Jahre</b>`, 'km in cm umrechnen, dann teilen.'); },
  PK([
    ['Am Mittelatlantischen Rücken ist das Gestein nahe der Mitte jung und wird zu beiden Seiten hin immer älter. Was beweist das?', 'Neuer Meeresboden entsteht in der Mitte und wird nach beiden Seiten weggeschoben (Plattentektonik)', ['Der Atlantik trocknet aus', 'Das Gestein kommt aus dem Weltall', 'Die Kontinente bewegen sich aufeinander zu']],
    ['Warum ist Japan sowohl von Vulkanen als auch von starken Erdbeben und Tsunamis betroffen?', 'Mehrere Platten treffen dort aufeinander; ozeanische Platten tauchen ab (Subduktion), Magma steigt auf, Spannungen lösen sich ruckartig', ['Japan liegt auf einem ozeanischen Rücken', 'Weil Japan eine Insel ist, gibt es dort immer Beben', 'Weil der Pazifik dort sehr warm ist']],
  ], 'Beobachtungen mit der Plattentektonik erklären.'),
]);
P4('asien', [
  () => { const k = KLIMA.Mumbai, s = ksum(k.n), m = Math.max(...k.n); return T(`Mumbai: Wie hoch ist der Jahresniederschlag, und wie viel Prozent davon fallen allein im regenreichsten Monat? (ganze Prozent)${ktab('Mumbai')}`, [A.num(s, { u: 'mm', l: 'Jahr' }), A.num(Math.round(m / s * 100), { u: '%', tol: 1, l: 'Anteil' })], `Jahr: <b>${s} mm</b>; Juli: ${m} mm; ${m} : ${s} ≈ <b>${Math.round(m / s * 100)} %</b>`, 'Summe bilden, dann Anteil.'); },
  PK([
    ['China baut zugleich mehr Kohlekraftwerke und mehr Solaranlagen als jedes andere Land. Wie passt das zusammen?', 'Der Energiebedarf wächst schnell durch Industrie und Verstädterung; erneuerbare Energien wachsen, reichen aber noch nicht', ['China braucht keine Energie', 'Solaranlagen funktionieren nur mit Kohle', 'Kohle ist dort verboten']],
    ['Warum ist der Begriff „Werkbank der Welt“ für China heute nur noch teilweise richtig?', 'China produziert zunehmend eigene Hochtechnologie (E-Autos, Solarzellen, Elektronik); einfache Fertigung wandert in billigere Länder ab', ['China hat alle Fabriken geschlossen', 'China stellt nur noch Spielzeug her', 'Weil in China keine Menschen mehr arbeiten']],
  ], 'Wirtschaftliche Entwicklung mehrperspektivisch betrachten.'),
]);
P4('russland', [
  () => { const k = KLIMA.Jakutsk, m = kmit(k), a = Math.max(...k.t) - Math.min(...k.t), mo = k.t.filter(t => t > 0).length;
    return T(`Jakutsk: Berechne die Jahresmitteltemperatur (eine Stelle nach dem Komma), die Temperaturschwankung und zähle die Monate über 0 °C.${ktab('Jakutsk')}`, [A.num(m, { u: '°C', tol: .051, l: 'Jahresmittel' }), A.num(a, { u: '°C', l: 'Schwankung' }), A.num(mo, { l: 'Monate über 0 °C' })], `Jahresmittel: ${N(ksum(k.t))} : 12 ≈ <b>${N(m)} °C</b><br>Schwankung: 19 − (−39) = <b>${a} °C</b><br>über 0 °C: <b>${mo}</b> Monate (Mai bis September) – kurzer Sommer, darum Dauerfrostboden.`, 'Minusgrade sorgfältig verrechnen.'); },
  PK([
    ['Die Erdgaslieferungen aus Russland nach Europa sind seit 2022 stark gesunken. Welche Folge ist für Russland langfristig wahrscheinlich?', 'Es muss neue Abnehmer in Asien suchen und neue Leitungen bauen; bis dahin sinken Einnahmen', ['Russland braucht kein Geld aus Gas', 'Europa liefert Gas nach Russland', 'Die Taiga wächst schneller']],
    ['Der Nördliche Seeweg wird durch den Klimawandel länger eisfrei. Bewerte diese Entwicklung.', 'Vorteil: kürzerer Weg Europa–Ostasien; Nachteil: Gefahr von Ölunfällen in einer sehr empfindlichen Umwelt, Folge des Klimawandels', ['Nur Vorteile, weil Schiffe schneller fahren', 'Nur Nachteile, weil es kälter wird', 'Ohne Bedeutung, weil dort keine Schiffe fahren dürfen']],
  ], 'Chancen und Risiken abwägen.'),
]);
P4('meer', [
  () => { const t = pick([14000, 18000, 20000, 24000]), w = pick([8, 10, 12]); return T(`Ein Containerschiff trägt ${N(t)} Container (Standardgröße). Jeder Container ist 6 m lang. Wie viele Kilometer lang wäre eine Reihe aller Container hintereinander? Und wie viele Güterzüge mit je ${w * 10} Containern bräuchte man an Land?`, [A.num(t * 6 / 1000, { u: 'km', l: 'Reihe' }), A.num(Math.ceil(t / (w * 10)), { l: 'Güterzüge' })], `${N(t)} · 6 m = ${N(t * 6)} m = <b>${N(t * 6 / 1000)} km</b><br>${N(t)} : ${w * 10} = <b>${Math.ceil(t / (w * 10))} Züge</b>`, 'Länge = Anzahl · 6 m; Züge = Container : Container je Zug (aufrunden).'); },
  PK([
    ['Ein Forscherteam bohrt in der Antarktis einen 3 km langen Eiskern. Was kann man daraus lernen?', 'In Luftbläschen ist alte Luft eingeschlossen; man kann Temperatur und CO₂-Gehalt vieler Hunderttausend Jahre rekonstruieren', ['Wie viele Pinguine früher lebten', 'Wo Erdöl liegt', 'Wie tief der Pazifik ist']],
    ['Warum kann die Überfischung vor Westafrika auch Menschen in Afrika schaden, obwohl europäische Schiffe dort fischen?', 'Den einheimischen Kleinfischern fehlen die Fische für Nahrung und Einkommen', ['Weil die Fische dann zu groß werden', 'Weil Fisch in Afrika nicht gegessen wird', 'Weil die Schiffe Süßwasser verbrauchen']],
  ], 'Verschiedene Nutzergruppen und Folgen bedenken.'),
]);
}
