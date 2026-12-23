// Geographie – Schuljahrgänge 7/8, Teil 2: Gestalt der Erde, Ost-/Süd-/Südostasien mit China und Indien, Russland, Weltmeer und Polargebiete
// Kompetenzschwerpunkte „Veränderungen der Gestalt der Erde …“, „Strukturen und Prozesse in Wirtschaftsräumen …“, „Raumnutzung unter dem Aspekt der Nachhaltigkeit …“
{
const { R, pick, shuffle, N, A, round } = LP;
const { T, CH, WD, PK, PW, ap, oth, uniq, KLIMA, MON, kd, ktab, kmit, ksum, arid, nArid } = LP.GEO;
const MODS = LP.MODS;

/* ===================== Veränderungen der Gestalt der Erde ===================== */
const SCH = [['Erdkruste', 'feste Gesteinshülle, unter Kontinenten etwa 30–70 km, unter Ozeanen 5–10 km dick'], ['Erdmantel', 'heißes, zähplastisches Gestein bis in 2 900 km Tiefe'], ['äußerer Erdkern', 'flüssiges Eisen und Nickel bis 5 100 km Tiefe'], ['innerer Erdkern', 'fester Kern aus Eisen und Nickel, über 5 000 °C heiß']];
const PG = [['divergent (auseinander)', 'Magma steigt auf, neuer Meeresboden entsteht: ozeanischer Rücken, Spaltenvulkane', 'Mittelatlantischer Rücken, Island, Ostafrikanischer Graben'], ['konvergent (Subduktion)', 'die schwerere ozeanische Platte taucht unter die kontinentale ab: Tiefseegraben, Vulkane, Erdbeben', 'Anden, Japan, Marianengraben'], ['konvergent (Kollision)', 'zwei Kontinentalplatten stoßen zusammen: Gesteine werden gefaltet und gehoben', 'Himalaya, Alpen'], ['transform (aneinander vorbei)', 'Platten gleiten seitlich aneinander vorbei, verhaken sich: starke Erdbeben', 'San-Andreas-Verwerfung in Kalifornien']];
const VW = [['Frostsprengung', 'physikalisch', 'Wasser gefriert in Felsspalten, dehnt sich aus und sprengt das Gestein'], ['Temperaturverwitterung', 'physikalisch', 'Gestein dehnt sich bei Hitze aus und zieht sich nachts zusammen, bis es zerspringt'], ['Salzsprengung', 'physikalisch', 'Salzkristalle wachsen in Poren und sprengen das Gestein'], ['Lösungsverwitterung', 'chemisch', 'kohlensäurehaltiges Regenwasser löst Kalkstein auf (Karst, Tropfsteinhöhlen)'], ['Wurzelsprengung', 'biologisch', 'Pflanzenwurzeln wachsen in Spalten und drücken sie auseinander']];
const GST = [['Granit', 'Magmatit (Tiefengestein)', 'Magma erstarrt langsam tief in der Erdkruste; große Kristalle', 'Pflastersteine, Treppen, Grabsteine'], ['Basalt', 'Magmatit (Ergussgestein)', 'Lava erstarrt schnell an der Oberfläche; feinkörnig, dunkel', 'Schotter, Pflaster'], ['Sandstein', 'Sedimentgestein', 'Sandkörner werden abgelagert und verfestigt', 'Bauwerke, z. B. Dresdner Frauenkirche'], ['Kalkstein', 'Sedimentgestein', 'aus Kalkschalen von Meerestieren am Meeresgrund', 'Zement, Branntkalk, Baustein'], ['Steinsalz', 'Sedimentgestein', 'Meerwasser verdunstet, Salz bleibt zurück', 'Speisesalz, Streusalz, Chemie (Bernburg, Staßfurt)'], ['Gneis', 'Metamorphit', 'Granit wird durch Druck und Hitze umgewandelt; streifig', 'Platten, Mauersteine'], ['Marmor', 'Metamorphit', 'Kalkstein wird durch Druck und Hitze umgewandelt', 'Bildhauerei, Fensterbänke'], ['Tonschiefer', 'Metamorphit', 'Ton wird durch Druck umgewandelt; spaltet in Platten', 'Dachschiefer']];
const ENDEX = [['Vulkanausbruch', 'endogen'], ['Erdbeben', 'endogen'], ['Gebirgsbildung durch Faltung', 'endogen'], ['Plattenbewegung', 'endogen'], ['Frostsprengung', 'exogen'], ['Abtragung durch einen Fluss', 'exogen'], ['Bildung von Dünen durch Wind', 'exogen'], ['Ausschürfen eines U-Tals durch einen Gletscher', 'exogen'], ['Brandung an einer Steilküste', 'exogen']];

MODS.push({ id: 'erdgestalt', grade: '7/8', short: 'Gestalt der Erde', title: 'Veränderungen der Gestalt der Erde', area: 'Erde', ks: 'Veränderungen der Gestalt der Erde analysieren und erläutern', needs: ['europa'],
sum: `
<h3>Blick ins Erdinnere</h3>
<p>Die Erde ist aus <b>Schalen</b> aufgebaut, ähnlich wie ein Pfirsich (Haut, Fruchtfleisch, Kern). Ihr Radius beträgt etwa 6 370 km.</p>
<table class="t"><tr><td><b>Schale</b></td><td><b>Merkmal</b></td></tr>${SCH.map(([s, m]) => `<tr><td>${s}</td><td>${m}</td></tr>`).join('')}</table>
<p>Die Erdkruste und der oberste, feste Teil des Mantels bilden die <b>Lithosphäre</b>. Sie ist in große <b>Platten</b> zerbrochen, die auf dem zähplastischen Mantel „schwimmen“.</p>
<h3>Von der Kontinentaldrift zur Plattentektonik</h3>
<p>1912 stellte <b>Alfred Wegener</b> fest: Die Küsten von Südamerika und Afrika passen wie Puzzleteile zusammen; auf beiden Kontinenten findet man gleiche Fossilien (z. B. das Reptil Mesosaurus), gleiche Gesteine und Spuren einer gemeinsamen Vereisung. Er folgerte: Alle Kontinente bildeten einst den Urkontinent <b>Pangäa</b> und sind auseinandergedriftet. Erst Jahrzehnte später erklärte die <b>Plattentektonik</b> den Antrieb: <b>Konvektionsströme</b> im heißen Erdmantel bewegen die Platten um einige Zentimeter pro Jahr – etwa so schnell, wie Fingernägel wachsen.</p>
<div class="bsp">Der Atlantik wird um etwa 2 cm pro Jahr breiter. In einer Million Jahren sind das 2 cm · 1 000 000 = 2 000 000 cm = <b>20 km</b>.</div>
<h3>Plattenbewegungen und ihre Folgen</h3>
<table class="t"><tr><td><b>Plattengrenze</b></td><td><b>Was passiert?</b></td><td><b>Beispiele</b></td></tr>${PG.map(([g, w, b]) => `<tr><td>${g}</td><td>${w}</td><td>${b}</td></tr>`).join('')}</table>
<p>Die meisten Vulkane und Erdbeben liegen darum an Plattengrenzen, besonders rund um den Pazifik (<b>Pazifischer Feuerring</b>). Im <b>Tiefseegraben</b> liegen die tiefsten Stellen der Ozeane (Marianengraben, fast 11 000 m), am <b>ozeanischen Rücken</b> entsteht neuer Meeresboden.</p>
<h3>Leben mit Naturereignissen</h3>
<p><b>Vulkane</b>: Ein <b>Schichtvulkan</b> (z. B. Vesuv, Fuji) hat zähflüssige, gasreiche Lava und bricht explosiv aus; er ist steil, aus Schichten von Asche und Lava. Ein <b>Schildvulkan</b> (z. B. auf Hawaii) hat dünnflüssige Lava, ist flach und bricht ruhiger aus.</p>
<p><b>Erdbeben</b> entstehen, wenn sich verhakte Platten ruckartig lösen. Der Herd in der Tiefe heißt <b>Hypozentrum</b>, der Punkt darüber an der Oberfläche <b>Epizentrum</b>. Seismographen messen die Stärke, angegeben als <b>Magnitude</b>: Jede Stufe mehr bedeutet etwa 32-mal so viel freigesetzte Energie. Ein Beben unter dem Meer kann einen <b>Tsunami</b> auslösen: Eine Welle rast mit der Geschwindigkeit eines Flugzeugs über den Ozean und türmt sich an der Küste meterhoch auf (Indischer Ozean 2004, Japan 2011).</p>
<div class="merk">Schutz: erdbebensicher bauen, Gefahrenkarten, Frühwarnsysteme und Warn-Apps (in Deutschland z. B. NINA und Cell Broadcast), Übungen, Notfallrucksack. Bei einem Beben: unter einen stabilen Tisch, weg von Fenstern; draußen weg von Gebäuden. Bei Tsunami-Warnung: sofort auf höheres Gelände.</div>
<p><b>Deutschland</b> ist wenig gefährdet: schwache Erdbeben gibt es in der Niederrheinischen Bucht, auf der Schwäbischen Alb und im Vogtland; in der Eifel zeugen Maare und der Laacher See von Vulkanismus. Häufiger sind Hochwasser, Starkregen und Stürme.</p>
<h3>Exogene Kräfte gestalten die Erdoberfläche</h3>
<p><b>Endogene</b> Kräfte wirken aus dem Erdinneren (Plattenbewegung, Vulkanismus, Erdbeben, Gebirgsbildung). <b>Exogene</b> Kräfte wirken von außen, angetrieben von Sonne und Schwerkraft: Sie tragen die Gebirge wieder ab. Ihre Arbeit hat drei Schritte: <b>Verwitterung</b> (Gestein wird gelockert), <b>Abtragung</b> (Erosion) und <b>Ablagerung</b> (Sedimentation).</p>
<table class="t"><tr><td><b>Verwitterung</b></td><td><b>Art</b></td><td><b>Vorgang</b></td></tr>${VW.map(([v, a, w]) => `<tr><td>${v}</td><td>${a}</td><td>${w}</td></tr>`).join('')}</table>
<p>Flüsse graben im Gebirge ein <b>Kerbtal</b> (V-Form), im Flachland ein <b>Sohlental</b>; in Flussschlingen (<b>Mäandern</b>) wird am Außenufer (Prallhang) abgetragen und am Innenufer (Gleithang) abgelagert. Gletscher schürfen <b>U-Täler</b> (Trogtäler) aus, der Wind formt Dünen, die Brandung des Meeres Steilküsten. Ein Beispiel aus Sachsen-Anhalt ist das tief eingeschnittene <b>Bodetal</b> im Harz.</p>
<h3>Gesteine und ihre Nutzung</h3>
<p>Gesteine teilt man nach ihrer Entstehung in drei <b>Hauptgruppen</b>, die im <b>Gesteinskreislauf</b> ineinander übergehen:</p>
<ul><li><b>Magmatite</b> (Erstarrungsgesteine): aus erstarrtem Magma oder Lava</li><li><b>Sedimentgesteine</b> (Ablagerungsgesteine): aus abgelagerten und verfestigten Teilchen</li><li><b>Metamorphite</b> (Umwandlungsgesteine): durch Druck und Hitze umgewandelt</li></ul>
<table class="t"><tr><td><b>Gestein</b></td><td><b>Gruppe</b></td><td><b>Verwendung</b></td></tr>${GST.map(([g, gr, , v]) => `<tr><td>${g}</td><td>${gr}</td><td>${v}</td></tr>`).join('')}</table>
<p>In Sachsen-Anhalt werden Kali- und Steinsalz (Staßfurt, Bernburg, Zielitz), Kalkstein (Bernburg, Karsdorf), Kies und Sand abgebaut; im Mansfelder Land wurde Jahrhunderte lang Kupferschiefer gefördert. Im Harz steht Granit an (Brocken). Geowissenschaftler erforschen den Untergrund, um Rohstoffe zu finden, Erdbeben besser vorherzusagen und Endlager zu suchen.</p>
<div class="fehl"><b>Typische Fehler:</b> Der Erdmantel ist nicht flüssig, sondern zähplastisch; der äußere Kern ist flüssig, der innere fest; endogen = von innen, exogen = von außen; Marmor ist kein Sedimentgestein, sondern umgewandelter Kalkstein.</div>`,
gens: {
1: [
() => { const [s, m] = pick(SCH); return CH(`Welche Schale der Erde ist gemeint: <b>${m}</b>?`, s, SCH.map(x => x[0])); },
() => { const [g, w] = pick(PG); return CH(`Welche Plattengrenze: <b>${w}</b>?`, g, PG.map(x => x[0])); },
() => { const [v, e] = pick(ENDEX); return CH(`Ist „<b>${v}</b>“ ein endogener oder ein exogener Vorgang?`, e, ['endogen', 'exogen'], e === 'endogen' ? 'Endogene Kräfte wirken aus dem Erdinneren.' : 'Exogene Kräfte wirken von außen (Wasser, Eis, Wind, Temperatur).'); },
() => { const [g, gr] = pick(GST); return CH(`Zu welcher Gesteinsgruppe gehört <b>${g}</b>?`, gr.split(' (')[0], ['Magmatit', 'Sedimentgestein', 'Metamorphit']); },
PW([
  ['Wie heißt der Forscher, der 1912 die Kontinentaldrift vorschlug?', ['Wegener', 'Alfred Wegener'], ''],
  ['Wie hieß der Urkontinent, aus dem alle heutigen Kontinente entstanden?', ['Pangäa', 'Pangaea', 'Pangea'], ''],
  ['Wie heißt eine riesige Welle, die durch ein Seebeben ausgelöst wird?', ['Tsunami'], ''],
  ['Wie heißt die Lockerung und Zerkleinerung von Gestein an der Erdoberfläche?', ['Verwitterung'], ''],
  ['Wie heißt der Punkt an der Erdoberfläche direkt über einem Erdbebenherd?', ['Epizentrum'], ''],
  ['Wie heißt die tiefe Rinne im Meeresboden, wo eine Platte abtaucht?', ['Tiefseegraben'], ''],
  ['Wie heißt die Lehre von der Bewegung der Lithosphärenplatten?', ['Plattentektonik'], ''],
]),
() => { const [v, a] = pick(VW); return CH(`Welche Art der Verwitterung ist <b>${v}</b>?`, a, ['physikalisch', 'chemisch', 'biologisch']); },
],
2: [
() => { const v = pick([1, 2, 3, 4, 5, 6, 8, 10]), j = pick([100000, 500000, 1000000, 5000000, 10000000]), km = v * j / 100000;
  return T(`Zwei Platten entfernen sich um <b>${v} cm pro Jahr</b> voneinander. Wie viele Kilometer sind es nach <b>${N(j)} Jahren</b>?`, [A.num(km, { u: 'km' })], `${v} cm · ${N(j)} = ${N(v * j)} cm<br>${N(v * j)} cm = ${N(v * j / 100)} m = <b>${N(km)} km</b>`, '1 km = 100 000 cm.'); },
() => { const [g, , b] = pick(PG); return CH(`Welche Plattengrenze findet man bei: <b>${b}</b>?`, g, PG.map(x => x[0])); },
() => { const [g, gr, e] = pick(GST); return CH(`Welches Gestein: <b>${e}</b>?`, g, GST.map(x => x[0])); },
PK([
  ['Warum gibt es in den Anden Vulkane und einen Tiefseegraben vor der Küste?', 'Die ozeanische Nazca-Platte taucht unter die Südamerikanische Platte ab; dabei schmilzt Gestein, Magma steigt auf', ['Die Platten bewegen sich dort auseinander', 'Ein Gletscher hat den Graben ausgeschürft', 'Der Pazifik ist dort besonders salzig']],
  ['Warum liegt Island auf einem Vulkangebiet?', 'Island liegt auf dem Mittelatlantischen Rücken, wo zwei Platten auseinanderdriften und Magma aufsteigt', ['Weil es nahe am Nordpol liegt', 'Weil dort zwei Kontinente zusammenstoßen', 'Weil es eine Koralleninsel ist']],
  ['Warum wird der Himalaya noch immer höher?', 'Die Indische Platte schiebt sich weiter gegen die Eurasische, die Gesteine werden gefaltet und gehoben', ['Weil dort Vulkane Lava aufschichten', 'Weil Schnee sich ansammelt', 'Weil der Meeresspiegel sinkt']],
  ['Wie entstehen Tropfsteinhöhlen?', 'Kohlensäurehaltiges Wasser löst Kalkstein; beim Tropfen scheidet sich Kalk wieder ab', ['Durch Frostsprengung', 'Durch Vulkane', 'Durch Bergbau']],
  ['Warum ist Frostsprengung im Hochgebirge so wirksam?', 'Wasser gefriert und taut dort sehr oft; Eis braucht mehr Platz als Wasser und sprengt Spalten auf', ['Weil es dort keine Pflanzen gibt', 'Weil die Sonne dort schwächer ist', 'Weil Schnee schwer ist']],
], 'Denke an Platten, Magma, Wasser und Temperatur.'),
() => { const m1 = R(4, 6), d = pick([1, 2]); return T(`Ein Erdbeben hat die Magnitude ${m1}, ein anderes ${m1 + d}. Jede Stufe bedeutet etwa 32-mal so viel Energie. Wie viel Mal so viel Energie setzt das stärkere Beben ungefähr frei?`, [A.num(32 ** d)], `${d} Stufe${d > 1 ? 'n' : ''} mehr: ${d > 1 ? '32 · 32 = ' : ''}<b>${N(32 ** d)}-mal</b> so viel`, 'Pro Stufe mal 32.'); },
],
3: [
PK([
  ['Ein Dorf am Fuß eines aktiven Schichtvulkans wird gewarnt: Der Boden hebt sich, Gase treten aus. Welche Maßnahme ist am wichtigsten?', 'Die Menschen rechtzeitig evakuieren, wie es der Notfallplan vorsieht', ['Abwarten, bis Lava fließt', 'Häuser mit Sandsäcken schützen', 'Fenster schließen und im Haus bleiben']],
  ['Warum sterben bei Erdbeben gleicher Stärke in armen Ländern oft viel mehr Menschen als in Japan?', 'Häuser sind seltener erdbebensicher gebaut, Warnsysteme und Rettungsdienste fehlen', ['Weil die Erdbeben dort länger dauern', 'Weil in Japan keine Menschen wohnen', 'Weil arme Länder auf anderen Platten liegen']],
  ['Ein Seebeben ereignet sich 600 km vor der Küste. Ein Tsunami ist etwa 700 km/h schnell. Was folgt daraus für die Warnung?', 'Es bleibt weniger als eine Stunde – Frühwarnsysteme müssen in Minuten Alarm geben', ['Man hat mehrere Tage Zeit', 'Ein Tsunami erreicht nie die Küste', 'Man muss nur bei Sturm reagieren']],
  ['Ein Steinbruch für Kalkstein soll erweitert werden. Welches Argument spricht dagegen?', 'Landschaft und Lebensräume gehen verloren, Staub und Lärm belasten Anwohner', ['Kalk wird nicht gebraucht', 'Kalkstein wächst schnell nach', 'Steinbrüche sind unsichtbar']],
], 'Wäge Gefahren, Schutz und Folgen ab.'),
() => { const d = pick([200, 300, 500, 700, 1000, 1400]), v = 700; return T(`Ein Tsunami breitet sich mit etwa <b>${v} km/h</b> aus. Nach wie vielen Minuten erreicht er eine <b>${d} km</b> entfernte Küste? (ganze Minuten)`, [A.num(Math.round(d / v * 60), { u: 'min', tol: 1 })], `t = ${d} km : ${v} km/h ≈ ${N(round(d / v, 2))} h = <b>${Math.round(d / v * 60)} min</b>`, 'Zeit = Weg : Geschwindigkeit, dann in Minuten umrechnen.'); },
() => { const r = pick([['Granit wird tief in der Erde großem Druck und Hitze ausgesetzt.', 'Gneis (Metamorphit)'], ['Ein Granitfelsen verwittert, der Sand wird vom Fluss abgelagert und verfestigt.', 'Sandstein (Sedimentgestein)'], ['Kalkstein gerät bei der Gebirgsbildung in große Tiefe.', 'Marmor (Metamorphit)'], ['Gestein schmilzt in der Tiefe, das Magma dringt nach oben und erstarrt an der Oberfläche.', 'Basalt (Magmatit)']]);
  return CH(`Gesteinskreislauf: ${r[0]} Welches Gestein entsteht?`, r[1], ['Gneis (Metamorphit)', 'Sandstein (Sedimentgestein)', 'Marmor (Metamorphit)', 'Basalt (Magmatit)', 'Granit (Magmatit)']); },
() => { const r = pick([['Im Querprofil eines Tals siehst du eine V-Form mit einem Bach ganz unten.', 'Kerbtal: ein Fluss hat sich eingetieft'], ['Im Querprofil siehst du eine U-Form mit steilen Wänden und breitem Boden.', 'Trogtal: ein Gletscher hat es ausgeschürft'], ['Das Profil zeigt in der Mitte eine tiefe Rinne im Meeresboden neben einer Gebirgskette an der Küste.', 'Tiefseegraben an einer Subduktionszone'], ['Das Profil zeigt mitten im Ozean einen Gebirgsrücken mit einer Spalte in der Mitte.', 'ozeanischer Rücken an einer divergenten Plattengrenze']]);
  return CH(`Profilskizze: ${r[0]} Was ist dargestellt?`, r[1], ['Kerbtal: ein Fluss hat sich eingetieft', 'Trogtal: ein Gletscher hat es ausgeschürft', 'Tiefseegraben an einer Subduktionszone', 'ozeanischer Rücken an einer divergenten Plattengrenze']); },
],
} });

/* ===================== Ost-, Südost- und Südasien, China und Indien ===================== */
const ASL = [['China', 'Peking', 'Ostasien'], ['Japan', 'Tokio', 'Ostasien'], ['Südkorea', 'Seoul', 'Ostasien'], ['Mongolei', 'Ulan-Bator', 'Ostasien'], ['Vietnam', 'Hanoi', 'Südostasien'], ['Thailand', 'Bangkok', 'Südostasien'], ['Indonesien', 'Jakarta', 'Südostasien'], ['Philippinen', 'Manila', 'Südostasien'], ['Indien', 'Neu-Delhi', 'Südasien'], ['Pakistan', 'Islamabad', 'Südasien'], ['Bangladesch', 'Dhaka', 'Südasien'], ['Nepal', 'Kathmandu', 'Südasien']];
const FLA = [['Jangtsekiang', 'längster Fluss Asiens; mit dem Drei-Schluchten-Staudamm'], ['Huang He', 'Gelber Fluss; trägt viel Löss mit sich'], ['Ganges', 'heiliger Fluss der Hindus; mündet mit dem Brahmaputra in einem riesigen Delta'], ['Mekong', 'fließt durch sechs Länder Südostasiens'], ['Indus', 'Hauptfluss Pakistans']];
const ENTW = [['Japan', 'Industrieland'], ['Südkorea', 'Industrieland'], ['Singapur', 'Industrieland'], ['China', 'Schwellenland'], ['Indien', 'Schwellenland'], ['Thailand', 'Schwellenland'], ['Indonesien', 'Schwellenland'], ['Myanmar', 'Entwicklungsland']];
const STURM = [['Taifun', 'im westlichen Pazifik (Ostasien)'], ['Zyklon', 'im Indischen Ozean (Indien, Bangladesch)'], ['Hurrikan', 'im Atlantik und Karibik (Amerika)']];

MODS.push({ id: 'asien', grade: '7/8', short: 'Asien, China, Indien', title: 'Ost-, Südost- und Südasien – China und Indien', area: 'Asien', ks: 'Strukturen und Prozesse in Wirtschaftsräumen analysieren und erläutern', needs: ['tropen', 'erdgestalt'],
sum: `
<h3>Kulturelle Vielfalt und Überblick</h3>
<p>In Ost-, Südost- und Südasien lebt mehr als die Hälfte der Menschheit. Der Raum ist kulturell sehr vielfältig: In <b>Ostasien</b> (China, Japan, Korea) prägen chinesische Schriftzeichen, Konfuzianismus und Buddhismus; in <b>Südasien</b> (Indien und Nachbarn) Hinduismus und Islam; in <b>Südostasien</b> Buddhismus (Thailand, Vietnam), Islam (Indonesien, das Land mit den meisten Muslimen) und Christentum (Philippinen).</p>
<table class="t"><tr><td><b>Land</b></td><td><b>Hauptstadt</b></td><td><b>Teilraum</b></td></tr>${ASL.map(([l, h, r]) => `<tr><td>${l}</td><td>${h}</td><td>${r}</td></tr>`).join('')}</table>
<h3>Naturräumliche Ausstattung</h3>
<p>Im Zentrum liegen der <b>Himalaya</b> (Mount Everest, 8 849 m) und das Hochland von Tibet. Sie entstanden, weil die Indische Platte gegen die Eurasische stößt. Von hier fließen die großen Ströme:</p>
<table class="t"><tr><td><b>Fluss</b></td><td><b>Merkmal</b></td></tr>${FLA.map(([f, m]) => `<tr><td>${f}</td><td>${m}</td></tr>`).join('')}</table>
<p>An ihren Unterläufen haben die Flüsse riesige, flache <b>Aufschüttungsebenen</b> aus Schlamm und Löss abgelagert (Große Ebene in Nordchina, Gangestiefland). Sie sind fruchtbar und sehr dicht besiedelt, aber von Überschwemmungen bedroht.</p>
<div class="merk"><b>Monsun</b> heißt „Jahreszeitenwind“. Im <b>Sommer</b> erwärmt sich das Land stärker als das Meer, über dem Land entsteht ein Tief. Feuchte Luft strömt vom Indischen Ozean aufs Land (Sommermonsun), steigt an den Gebirgen auf und bringt starke <b>Regenzeiten</b>. Im <b>Winter</b> kühlt das Land stärker ab, über ihm liegt ein Hoch; trockene Luft weht vom Land zum Meer (Wintermonsun) – <b>Trockenzeit</b>.</div>
<p>Über warmem Meerwasser (über 26 °C) entstehen <b>tropische Wirbelstürme</b> mit einem ruhigen „Auge“ in der Mitte und Windgeschwindigkeiten über 118 km/h. Sie heißen je nach Region unterschiedlich:</p>
<table class="t"><tr><td><b>Name</b></td><td><b>Region</b></td></tr>${STURM.map(([n, r]) => `<tr><td>${n}</td><td>${r}</td></tr>`).join('')}</table>
<p>Dazu kommen Erdbeben, Vulkanausbrüche und Tsunamis entlang des Pazifischen Feuerrings (Japan, Philippinen, Indonesien).</p>
<h3>Grundnahrungsmittel Reis</h3>
<p><b>Reis</b> ist das wichtigste Nahrungsmittel des Raumes. <b>Nassreis</b> wächst auf überfluteten Feldern, oft auf <b>Terrassen</b> an Hängen; in den Tropen sind zwei bis drei Ernten im Jahr möglich. Der Anbau ist arbeitsintensiv. China und Indien sind die größten Reiserzeuger. Die <b>Grüne Revolution</b> (Hochertragssorten, Dünger, Bewässerung) steigerte ab den 1960er-Jahren die Ernten stark – mit Nachteilen wie sinkendem Grundwasser, Bodenbelastung und Schulden armer Bauern.</p>
<h3>Entwicklungsstand: Industrie-, Schwellen- und Entwicklungsländer</h3>
<p>Ein <b>Industrieland</b> hat ein hohes Einkommen, die meisten arbeiten in Industrie und Dienstleistungen (Japan, Südkorea, Singapur). Ein <b>Schwellenland</b> steht an der „Schwelle“: Die Industrie wächst schnell, aber es gibt noch große Unterschiede zwischen Arm und Reich und zwischen Stadt und Land (China, Indien, Thailand). In einem <b>Entwicklungsland</b> sind Einkommen und Versorgung niedrig (z. B. Myanmar).</p>
<p><b>Japan</b> ist ein Inselstaat mit vier Hauptinseln, zu drei Vierteln gebirgig. Die Menschen drängen sich in den schmalen Küstenebenen; der Großraum <b>Tokio</b> ist mit rund 37 Millionen Menschen die größte Metropolregion der Welt. Japan hat kaum Rohstoffe, ist aber durch Hochtechnologie (Autos, Elektronik, Roboter) reich geworden. Probleme: Erdbeben und Tsunamis, eine alternde Bevölkerung.</p>
<h3>China – aufstrebender Wirtschaftsraum</h3>
<p>In China leben rund 1,4 Milliarden Menschen, vor allem im feuchten <b>Osten</b>; der trockene, gebirgige Westen (Tibet, Wüste Gobi) ist dünn besiedelt. Um das Wachstum zu bremsen, galt von 1980 bis 2015 die <b>Ein-Kind-Politik</b>. Heute altert die Bevölkerung, und es gibt mehr Männer als Frauen. Im Norden wächst Weizen, im feuchten Süden Reis.</p>
<p>Ab 1978 öffnete sich China: In <b>Sonderwirtschaftszonen</b> (zuerst Shenzhen) durften ausländische Firmen investieren. China wurde zur „Werkbank der Welt“ und ist heute die zweitgrößte Volkswirtschaft. <b>Shanghai</b> mit dem Stadtteil Pudong und dem größten Containerhafen der Welt ist ihr Schaufenster. Millionen <b>Wanderarbeiter</b> zogen vom Land in die Städte. Folgen: Smog, verschmutzte Flüsse, hoher Kohleverbrauch – China baut aber auch mehr Wind- und Solarkraftwerke als jedes andere Land.</p>
<h3>Indien – Wachstum und Verstädterung</h3>
<p><b>Indien</b> hat seit 2023 die meisten Einwohner der Welt (über 1,4 Milliarden). Die Bevölkerung ist jung und wächst noch. Viele Menschen ziehen vom Land in die Städte: <b>Verstädterung</b>. Gründe sind <b>Push-Faktoren</b> auf dem Land (Armut, wenig Arbeit, Dürre) und <b>Pull-Faktoren</b> in der Stadt (Arbeit, Schulen, Krankenhäuser). In Megastädten wie Mumbai, Delhi und Kolkata leben viele in <b>Slums</b>. Indien ist stark in der <b>IT-Branche</b> (Bengaluru), Pharmazie und Raumfahrt; zugleich arbeiten noch viele in der Landwirtschaft.</p>
<h3>Globalisierung</h3>
<p><b>Globalisierung</b> heißt: Wirtschaft und Gesellschaft auf der ganzen Welt verflechten sich immer enger – durch Handel, Containerschiffe, Internet und weltweit tätige Firmen. Ein T-Shirt wird z. B. aus indischer Baumwolle in Bangladesch genäht und in Deutschland verkauft. Gründe für die Produktion in <b>Niedriglohnländern</b> sind geringe Löhne und Kosten. Probleme: schlechte Arbeitsbedingungen (2013 starben beim Einsturz der Textilfabrik Rana Plaza in Bangladesch über 1 100 Menschen), Umweltverschmutzung. Verbraucher können mit fair gehandelten Produkten, weniger Kleidung und Siegeln etwas ändern.</p>
<div class="fehl"><b>Typische Fehler:</b> Der Sommermonsun weht vom Meer zum Land, nicht umgekehrt; Taifun, Zyklon und Hurrikan sind dasselbe Phänomen mit verschiedenen Namen; Indien hat inzwischen mehr Einwohner als China; Schwellenland heißt nicht „arm“, sondern „im schnellen Wandel“.</div>`,
gens: {
1: [
() => { const [l, h] = pick(ASL); return CH(`Wie heißt die Hauptstadt von <b>${l}</b>?`, h, ASL.map(x => x[1]).concat(['Shanghai', 'Mumbai'])); },
() => { const [l, , r] = pick(ASL); return CH(`Zu welchem Teilraum gehört <b>${l}</b>?`, r, ['Ostasien', 'Südostasien', 'Südasien']); },
() => { const [f, m] = pick(FLA); return CH(`Welcher Fluss: <b>${m}</b>?`, f, FLA.map(x => x[0])); },
() => { const [n, r] = pick(STURM); return CH(`Wie heißt ein tropischer Wirbelsturm <b>${r}</b>?`, n, STURM.map(x => x[0]).concat(['Tornado'])); },
PW([
  ['Wie heißt der Jahreszeitenwind Süd- und Ostasiens?', ['Monsun'], ''],
  ['Wie heißt eine große, flache Ebene aus abgelagertem Flussschlamm?', ['Aufschüttungsebene'], ''],
  ['Wie heißt ein Land, dessen Industrie schnell wächst, das aber noch große Unterschiede zwischen Arm und Reich hat?', ['Schwellenland'], ''],
  ['Wie heißt die weltweite Verflechtung von Wirtschaft und Gesellschaft?', ['Globalisierung'], ''],
  ['Wie heißt das Wachstum der Städte durch Zuzug vom Land?', ['Verstädterung'], ''],
  ['Wie heißt die Hauptstadt Japans?', ['Tokio', 'Tokyo'], ''],
]),
() => { const [l, s] = pick(ENTW); return CH(`Zu welcher Ländergruppe zählt <b>${l}</b>?`, s, ['Industrieland', 'Schwellenland', 'Entwicklungsland']); },
],
2: [
PK([
  ['Warum bringt der Sommermonsun Indien starke Regenfälle?', 'Das Land erwärmt sich stärker als das Meer; feuchte Meeresluft strömt ins Tief über dem Land und regnet an Gebirgen ab', ['Kalte Luft aus dem Himalaya bringt Schnee', 'Der Passat weht vom Land aufs Meer', 'Die Sonne steht im Sommer im Süden']],
  ['Warum sind die Aufschüttungsebenen Chinas so dicht besiedelt?', 'Sie sind flach und haben fruchtbaren Schwemmland- und Lössboden mit Wasser für den Reisanbau', ['Weil dort keine Überschwemmungen vorkommen', 'Weil es dort Erdöl gibt', 'Weil sie hoch liegen']],
  ['Warum verlagern Modefirmen die Produktion nach Bangladesch?', 'Die Löhne und Produktionskosten sind dort sehr niedrig', ['Weil dort mehr Baumwolle wächst als überall sonst', 'Weil die Transportwege kürzer sind', 'Weil dort die besten Maschinen stehen']],
  ['Warum ist Japan trotz Rohstoffarmut ein reiches Industrieland?', 'Es importiert Rohstoffe und verarbeitet sie mit hoher Technik zu wertvollen Produkten', ['Weil es viel Erdöl hat', 'Weil es nur Landwirtschaft betreibt', 'Weil es keine Erdbeben gibt']],
  ['Welche Folge hatte die Ein-Kind-Politik in China?', 'Die Bevölkerung altert schnell, es gibt mehr Männer als Frauen', ['Die Bevölkerung wuchs schneller', 'Es gibt heute mehr Kinder als früher', 'Alle Familien haben drei Kinder']],
], 'Denke an Land-Meer-Erwärmung, Böden, Löhne und Bevölkerung.'),
() => CH('Welches Klima zeigt dieses Diagramm?', 'Monsunklima: wenige sehr regenreiche Sommermonate, sonst trocken', ['Mittelmeerklima', 'immerfeuchtes Klima des Regenwaldes', 'Wüstenklima'], 'Es ist Mumbai: Von Juni bis September bringt der Sommermonsun über 2 000 mm Regen.', 'Wann fällt der Regen?', kd('Mumbai', { anon: 'M' })),
() => { const k = KLIMA.Mumbai, s = k.n[5] + k.n[6] + k.n[7] + k.n[8], g = ksum(k.n);
  return T(`Mumbai: Wie viel Prozent des Jahresniederschlags fallen in den vier Monsunmonaten Juni bis September? (ganze Prozent)${ktab('Mumbai')}`, [A.num(Math.round(s / g * 100), { u: '%', tol: 1 })], `Juni bis September: ${k.n.slice(5, 9).join(' + ')} = ${s} mm<br>Jahr: ${g} mm<br>${s} : ${g} ≈ <b>${Math.round(s / g * 100)} %</b>`, 'Teil durch Ganzes, mal 100.'); },
() => { const r = pick([['Armut und fehlende Arbeit auf dem Land', 'Push-Faktor'], ['Dürre und Missernten', 'Push-Faktor'], ['Arbeitsplätze in Fabriken und Büros', 'Pull-Faktor'], ['bessere Schulen und Krankenhäuser in der Stadt', 'Pull-Faktor'], ['Hoffnung auf ein besseres Leben in der Stadt', 'Pull-Faktor'], ['kein eigenes Land zum Bewirtschaften', 'Push-Faktor']]);
  return CH(`Landflucht in Indien: Ist „<b>${r[0]}</b>“ ein Push- oder ein Pull-Faktor?`, r[1], ['Push-Faktor', 'Pull-Faktor'], 'Push-Faktoren drücken vom Land weg, Pull-Faktoren ziehen in die Stadt.'); },
() => { const e = R(30, 40), f = pick([1.4, 1.5, 1.6]), n = pick([20, 25, 30]); return T(`Eine Näherin in Bangladesch verdient etwa ${e} € im Monat. Ein T-Shirt kostet bei uns ${n} €; davon kommen nur rund 0,6 % bei den Näherinnen an. Wie viele Cent sind das je T-Shirt?`, [A.num(round(n * .6, 1), { u: 'ct', tol: .06 })], `0,6 % von ${n} € = ${n} € · 0,006 = ${N(round(n * .006, 3))} € = <b>${N(round(n * .6, 1))} ct</b>`, '0,6 % = 0,006.'); },
],
3: [
PK([
  ['Shanghai war 1990 Ackerland mit kleinen Dörfern (Pudong), heute steht dort eine Hochhausstadt. Welche Ursache war entscheidend?', 'Die Öffnungspolitik mit Sonderrechten für ausländische Investitionen, verbunden mit Hafen und Lage an der Jangtse-Mündung', ['Ein Erdbeben machte Platz', 'Der Jangtse änderte seinen Lauf', 'Die Ein-Kind-Politik']],
  ['Ein Taifun naht auf Bangladesch. Warum ist das Land besonders gefährdet?', 'Große Teile liegen im flachen Gangesdelta nur wenige Meter über dem Meer, sehr dicht besiedelt', ['Weil es im Hochgebirge liegt', 'Weil es keine Küste hat', 'Weil dort keine Menschen wohnen']],
  ['Die Grüne Revolution steigerte in Indien die Reisernten. Welcher Nachteil zeigte sich später?', 'Der Grundwasserspiegel sank durch Bewässerung, Böden wurden durch Dünger und Pestizide belastet', ['Es gab zu wenig Reis', 'Der Monsun hörte auf', 'Die Bauern wurden alle reich']],
  ['Welche Maßnahme verbessert die Lage von Näherinnen in Niedriglohnländern am direktesten?', 'Verbindliche Regeln für Firmen (Lieferkettengesetz) und Kontrollen von Sicherheit und Löhnen', ['Noch billigere Kleidung kaufen', 'Fabriken sofort schließen', 'Mehr Werbung für Mode']],
], 'Verknüpfe Natur, Wirtschaft und Politik.'),
() => { const p = pick([['China', 1410, 9600000], ['Indien', 1440, 3290000], ['Japan', 124, 378000], ['Bangladesch', 173, 148000]]), d = Math.round(p[1] * 1e6 / p[2]);
  return T(`${p[0]} hat etwa ${N(p[1])} Millionen Einwohner auf ${N(p[2])} km². Berechne die Bevölkerungsdichte (gerundet).`, [A.num(d, { u: 'EW/km²', tol: 2 })], `${N(p[1])} 000 000 : ${N(p[2])} ≈ <b>${N(d)} EW/km²</b>`, 'Einwohner (nicht in Millionen!) durch Fläche.'); },
() => { const g = pick([5, 6, 7, 8]), j = pick([10, 15, 20]), f = Math.pow(1 + g / 100, j);
  return T(`Die Wirtschaftsleistung eines Schwellenlandes wächst ${j} Jahre lang um ${g} % pro Jahr. Auf das Wievielfache steigt sie? (eine Stelle nach dem Komma)`, [A.num(round(f, 1), { tol: .06 })], `${N(1 + g / 100)}<sup>${j}</sup> ≈ <b>${N(round(f, 1))}</b>`, 'Jedes Jahr mal (1 + Wachstum).'); },
() => { const s = pick([['ein dichtes, rechtwinkliges Netz aus Hochhäusern und einen riesigen Hafen an einer Flussmündung', 'Shanghai: wachsender Wirtschafts- und Hafenstandort'], ['viele dicht gedrängte Hütten mit Wellblechdächern neben Hochhäusern', 'einen Slum in einer indischen Megastadt'], ['grüne Reisterrassen an steilen Hängen', 'Nassreisanbau in einem Bergland Südostasiens']]);
  return CH(`Ein Satellitenbild zeigt <b>${s[0]}</b>. Was ist zu sehen?`, s[1], ['Shanghai: wachsender Wirtschafts- und Hafenstandort', 'einen Slum in einer indischen Megastadt', 'Nassreisanbau in einem Bergland Südostasiens', 'eine Oase in der Wüste']); },
],
} });

/* ===================== Russland ===================== */
const RZ = [['Tundra', 'kalte Zone (subpolar)', 'Moose, Flechten, Zwergsträucher; Dauerfrostboden'], ['Taiga', 'kalte gemäßigte Zone', 'riesige Nadelwälder (Fichte, Kiefer, Lärche)'], ['Mischwald', 'gemäßigte Zone', 'Laub- und Nadelbäume'], ['Steppe', 'gemäßigte Zone (trocken)', 'Gräser, fruchtbare Schwarzerde, Weizenanbau']];
const RRES = [['Westsibirien', 'Erdöl und Erdgas'], ['Norilsk', 'Nickel, Kupfer und Platin'], ['Kusbass (Kusnezker Becken)', 'Steinkohle'], ['Jakutien', 'Diamanten und Gold'], ['Taiga', 'Holz']];

MODS.push({ id: 'russland', grade: '7/8', short: 'Russland', title: 'Russland – Erschließung und Nutzung des Raumes', area: 'Russland', ks: 'Raumnutzung unter dem Aspekt der Nachhaltigkeit analysieren und erläutern', needs: ['ordnung', 'europa'],
sum: `
<h3>Russland im Überblick</h3>
<p>Russland ist das <b>größte Land der Erde</b> (rund 17 Millionen km², fast fünfzigmal so groß wie Deutschland) und erstreckt sich über <b>elf Zeitzonen</b>. Der <b>Ural</b> teilt es in einen europäischen und einen asiatischen Teil (<b>Sibirien</b>). Von den rund 146 Millionen Einwohnern lebt etwa drei Viertel im europäischen Teil. Die Hauptstadt <b>Moskau</b> (über 12 Millionen Einwohner) ist politisches und wirtschaftliches Zentrum, <b>Sankt Petersburg</b> wurde 1703 von Zar Peter dem Großen als „Fenster zum Westen“ an der Ostsee gegründet.</p>
<p>Wie man sich Russland vorstellt, kann man in einer <b>Mentalmap</b> zeichnen (einer Karte aus dem Kopf). Sie zeigt mehr über unsere Vorstellungen als über die Wirklichkeit – zum Beispiel, dass viele Sibirien nur als „kalt und leer“ kennen.</p>
<h3>Naturräumliche Ausstattung</h3>
<p>Westlich des Ural liegt das Osteuropäische Tiefland, östlich das Westsibirische Tiefland, dann Bergländer und Gebirge bis zum Pazifik. Die großen Flüsse <b>Ob, Jenissei und Lena</b> fließen nach Norden ins Nordpolarmeer. Im Frühjahr taut ihr Oberlauf im Süden zuerst, während der Unterlauf im Norden noch zugefroren ist: Das Wasser staut sich am Eis, es kommt zu großen <b>Hochwassern</b>. Die <b>Wolga</b> ist der längste Fluss Europas und mündet ins Kaspische Meer. Der <b>Baikalsee</b> ist der tiefste See der Erde (über 1 600 m).</p>
<div class="merk">Russland hat ein ausgeprägtes <b>Landklima</b> (Kontinentalklima): Weit weg vom Meer fehlt dessen ausgleichende Wirkung. Die Sommer sind warm, die Winter extrem kalt; in Ostsibirien schwankt die Temperatur zwischen Sommer und Winter um mehr als 50 °C. Bei Oimjakon wurden fast −70 °C gemessen.</div>
<table class="t"><tr><td><b>Vegetationszone</b></td><td><b>Klimazone</b></td><td><b>Merkmale</b></td></tr>${RZ.map(([v, k, m]) => `<tr><td>${v}</td><td>${k}</td><td>${m}</td></tr>`).join('')}</table>
<h3>Dauerfrostboden</h3>
<p>Auf rund zwei Dritteln Russlands ist der Boden ganzjährig gefroren: <b>Dauerfrostboden</b> (Permafrost), stellenweise Hunderte Meter tief. Im Sommer taut nur die oberste Schicht auf. Weil das Schmelzwasser nicht versickern kann, entstehen Sümpfe und Mücken. Häuser stehen auf <b>Pfählen</b> oder Stelzen, damit ihre Wärme den Boden nicht auftaut; Rohrleitungen werden oberirdisch verlegt. Durch den Klimawandel taut der Permafrost: Häuser und Straßen sacken ab, und das Treibhausgas Methan entweicht.</p>
<h3>Subpolare Zone: Ressourcennutzung</h3>
<p>Der hohe Norden ist reich an Rohstoffen (<b>Ressourcen</b>): Erdgas auf der Halbinsel Jamal, Nickel in <b>Norilsk</b> (eine der kältesten und am stärksten verschmutzten Städte der Welt). <b>Murmansk</b> hat dank eines Ausläufers des warmen Nordatlantikstroms einen <b>eisfreien Hafen</b> nördlich des Polarkreises. Der <b>Nördliche Seeweg</b> entlang der Küste wird durch schmelzendes Meereis länger befahrbar. Große Teile des Nordens sind <b>Anökumene</b> (nicht dauerhaft bewohnbar) – im Gegensatz zur <b>Ökumene</b>, dem dauerhaft besiedelten Raum.</p>
<h3>Gemäßigte Zone: Ressourcennutzung</h3>
<table class="t"><tr><td><b>Raum</b></td><td><b>Rohstoff</b></td></tr>${RRES.map(([r, s]) => `<tr><td>${r}</td><td>${s}</td></tr>`).join('')}</table>
<p>Die <b>Taiga</b> ist das größte Waldgebiet der Erde; Kahlschläge zerstören sie, die Wälder wachsen im kalten Klima nur langsam nach. In der <b>Steppe</b> im Süden mit Schwarzerde wird viel Weizen angebaut – Russland ist einer der größten Weizenexporteure. Erdöl und Erdgas aus Westsibirien wurden über lange Pipelines nach Europa geliefert; seit dem Angriff auf die Ukraine 2022 sind diese Lieferungen stark gesunken, Russland verkauft mehr nach Asien.</p>
<h3>Bevölkerung, Verkehr und Infrastruktur</h3>
<p>Ein Land braucht <b>Infrastruktur</b>: Straßen, Bahnen, Leitungen, Häfen, Schulen, Krankenhäuser. In Sibirien fehlt sie oft, die Wege sind riesig. Die wichtigste Verkehrsader ist die <b>Transsibirische Eisenbahn</b> von Moskau nach Wladiwostok (rund 9 300 km, etwa sieben Tage Fahrt) – die längste Eisenbahnstrecke der Welt. Entlang der Bahn liegen die großen Städte Sibiriens, zum Beispiel <b>Nowosibirsk</b> am Ob, die größte Stadt Sibiriens mit vielen Forschungsinstituten.</p>
<h3>Nachhaltigkeit</h3>
<div class="merk"><b>Nachhaltig</b> ist eine Nutzung, die die Bedürfnisse der heute lebenden Menschen erfüllt, ohne künftigen Generationen die Lebensgrundlagen zu nehmen. Sie verbindet Umwelt, Wirtschaft und Soziales: nicht mehr Wald fällen, als nachwächst; Schadstoffe vermeiden; Menschen vor Ort beteiligen.</div>
<p>In Russland stehen Rohstoffabbau, Arbeitsplätze und Umweltschutz oft im Konflikt: lecke Ölleitungen, verschmutzte Flüsse, Abgase in Norilsk, Kahlschläge in der Taiga, Waldbrände. Wer die Nutzung bewerten will, muss die Sicht verschiedener Gruppen kennen: Rohstofffirmen, Arbeiter, indigene Völker (z. B. Rentierhirten), Umweltschützer, Käuferländer.</p>
<div class="fehl"><b>Typische Fehler:</b> Die sibirischen Flüsse fließen nach Norden, nicht nach Süden; Dauerfrostboden taut im Sommer nur oben auf; Murmansk ist eisfrei wegen des Nordatlantikstroms, nicht wegen der Sonne; Moskau liegt im europäischen Teil Russlands.</div>`,
gens: {
1: [
() => { const [v, k, m] = pick(RZ); return CH(`Welche Vegetationszone Russlands: <b>${m}</b>?`, v, RZ.map(x => x[0])); },
() => { const [r, s] = pick(RRES); return CH(`Welcher Rohstoff wird vor allem in <b>${r}</b> gewonnen?`, s, RRES.map(x => x[1])); },
PW([
  ['Wie heißt ganzjährig gefrorener Boden?', ['Dauerfrostboden', 'Permafrost', 'Permafrostboden'], ''],
  ['Wie heißt das Gebirge zwischen dem europäischen und dem asiatischen Teil Russlands?', ['Ural'], ''],
  ['Wie heißt der tiefste See der Erde?', ['Baikalsee', 'Baikal'], ''],
  ['Wie heißt die Eisenbahnlinie von Moskau nach Wladiwostok?', ['Transsibirische Eisenbahn', 'Transsib'], ''],
  ['Wie heißt der dauerhaft besiedelte Teil der Erde?', ['Ökumene', 'Oekumene'], ''],
  ['Wie heißt der nicht dauerhaft bewohnbare Teil der Erde?', ['Anökumene', 'Anoekumene'], ''],
  ['Wie heißen Einrichtungen wie Straßen, Leitungen, Schulen und Krankenhäuser zusammen?', ['Infrastruktur'], ''],
  ['Wie heißt der längste Fluss Europas?', ['Wolga'], ''],
]),
() => CH('Wie viele Zeitzonen hat Russland?', '11', ['3', '5', '24', '1'], 'Russland erstreckt sich über elf Zeitzonen.'),
() => CH('In welchem Teil Russlands lebt der größte Teil der Bevölkerung?', 'im europäischen Teil westlich des Ural', ['in Sibirien', 'am Pazifik', 'im hohen Norden'], 'Etwa drei Viertel der Menschen leben westlich des Ural.'),
],
2: [
PK([
  ['Warum kommt es an Ob, Jenissei und Lena im Frühjahr zu großen Hochwassern?', 'Der südliche Oberlauf taut zuerst, der nördliche Unterlauf ist noch gefroren; das Wasser staut sich am Eis', ['Weil es im Frühjahr am meisten regnet', 'Weil die Flüsse nach Süden fließen', 'Weil der Meeresspiegel steigt']],
  ['Warum stehen Häuser in Jakutsk auf Pfählen?', 'Damit die Wärme des Hauses den Dauerfrostboden nicht auftaut und das Haus nicht absackt', ['Wegen Überschwemmungen durch Regen', 'Damit Bären nicht hineinkommen', 'Wegen der Erdbeben']],
  ['Warum sind die Winter in Sibirien viel kälter als in Westeuropa auf gleicher Breite?', 'Sibirien liegt fern vom Meer, das Wärme speichern und abgeben könnte (Landklima)', ['Weil Sibirien höher liegt als die Alpen', 'Weil dort die Sonne nie scheint', 'Weil es dort mehr schneit']],
  ['Warum ist der Hafen von Murmansk im Winter eisfrei?', 'Ein Ausläufer des warmen Nordatlantikstroms erwärmt das Meer', ['Weil dort Eisbrecher wohnen', 'Weil das Wasser dort süß ist', 'Weil Murmansk südlich von Moskau liegt']],
  ['Warum liegen viele Städte Sibiriens an der Transsibirischen Eisenbahn?', 'Die Bahn ist oft der einzige ganzjährige Verkehrsweg; Handel und Industrie siedelten sich dort an', ['Weil dort der Dauerfrostboden fehlt', 'Weil es dort Erdöl gibt', 'Weil dort das Klima tropisch ist']],
], 'Denke an Klima, Boden und Verkehr.'),
() => { const st = pick(['Jakutsk', 'Moskau', 'Murmansk']), k = KLIMA[st], a = Math.max(...k.t) - Math.min(...k.t);
  return T(`Klimadiagramm ${st}: Wie groß ist die Temperaturschwankung zwischen wärmstem und kältestem Monat?`, [A.num(a, { u: '°C', tol: 1 })], `${N(Math.max(...k.t))} °C − (${N(Math.min(...k.t))} °C) = <b>${N(a)} °C</b>`, 'Bei Minusgraden: minus minus wird plus.', kd(st)); },
() => { const v = pick([60, 70, 80]), d = 9300; return T(`Die Transsibirische Eisenbahn ist etwa ${N(d)} km lang. Ein Zug fährt im Durchschnitt ${v} km/h. Wie viele Stunden und wie viele Tage (eine Stelle nach dem Komma) dauert die Fahrt ohne Pausen?`, [A.num(round(d / v, 0), { u: 'h', tol: 1, l: 'Stunden' }), A.num(round(d / v / 24, 1), { u: 'Tage', tol: .06, l: 'Tage' })], `${N(d)} : ${v} ≈ <b>${N(round(d / v, 0))} h</b> ≈ <b>${N(round(d / v / 24, 1))} Tage</b>`, 'Zeit = Weg : Geschwindigkeit; Tage = Stunden : 24.'); },
() => { const f = pick([17100000]), d = 357600; return T(`Russland ist etwa ${N(f)} km² groß, Deutschland ${N(d)} km². Wie viel Mal so groß ist Russland? (gerundet auf ganze Zahlen)`, [A.num(Math.round(f / d), { tol: 1 })], `${N(f)} : ${N(d)} ≈ <b>${Math.round(f / d)}</b>`, 'Teilen.'); },
() => { const r = pick([['Taiga', 'Holz'], ['Steppe', 'Weizen'], ['Westsibirien', 'Erdgas'], ['Norilsk', 'Nickel']]); return CH(`Welche Nutzung ist typisch für ${r[0]}?`, r[1], ['Holz', 'Weizen', 'Erdgas', 'Nickel', 'Reis', 'Kakao']); },
],
3: [
PK([
  ['Durch den Klimawandel taut der Dauerfrostboden. Welche Kausalkette stimmt?', 'Permafrost taut → Methan entweicht → Treibhauseffekt verstärkt sich → noch mehr Permafrost taut', ['Permafrost taut → Böden werden trockener → Wüsten entstehen', 'Permafrost taut → es wird kälter → mehr Eis', 'Permafrost taut → Flüsse fließen nach Süden']],
  ['In Norilsk gibt es Arbeitsplätze mit hohen Löhnen, aber die Luft ist stark verschmutzt. Was wäre ein nachhaltiger Weg?', 'Filter und moderne Hütten einbauen, damit Arbeit erhalten bleibt und Schadstoffe sinken', ['Die Hütte schließen und alle Arbeiter entlassen', 'Mehr produzieren, damit die Stadt reicher wird', 'Die Verschmutzung ignorieren, weil dort wenige Menschen wohnen']],
  ['Ein Holzkonzern will in der Taiga großflächig kahlschlagen. Warum ist das nicht nachhaltig?', 'Im kalten Klima wachsen die Bäume sehr langsam nach; Böden erodieren, Tiere verlieren Lebensraum', ['Weil Holz nicht gebraucht wird', 'Weil die Taiga ein Regenwald ist', 'Weil die Bäume dort zu klein sind']],
  ['Wer hat bei der Erschließung eines Gasfeldes auf Jamal welche Interessen?', 'Firma: Gewinn; Arbeiter: Lohn; Rentierhirten: ungestörte Weiden; Umweltschützer: Schutz der Tundra', ['Alle wollen dasselbe', 'Nur die Firma hat Interessen', 'Rentierhirten wollen möglichst viele Pipelines']],
], 'Denke an Umwelt, Wirtschaft und Menschen (drei Säulen der Nachhaltigkeit).'),
() => { const st = pick(['Jakutsk', 'Murmansk', 'Moskau']), k = KLIMA[st];
  return CH('Ordne die russische Station zu.', k.veg, ['Taiga (Nadelwald)', 'Tundra', 'Mischwald', 'Steppe'], `Es ist ${st}: ${k.zone}. ${st === 'Jakutsk' ? 'Extrem kalte Winter, warmer Sommer – Taiga.' : st === 'Murmansk' ? 'Kühler, kurzer Sommer – Tundra.' : 'Warmer Sommer, kalter Winter, ausreichend Regen – Mischwald.'}`, 'Wie warm wird der Sommer, wie kalt der Winter?', kd(st, { anon: 'R' })); },
() => { const h = pick([6, 8, 10, 12]), z = pick([2, 4, 7, 9]); return T(`In Moskau (UTC + 3) ist es <b>${h} Uhr</b>. Wie spät ist es dann in Wladiwostok (UTC + 10)? Und in Kaliningrad (UTC + 2)?`, [A.num((h + 7) % 24, { u: 'Uhr', l: 'Wladiwostok' }), A.num(h - 1, { u: 'Uhr', l: 'Kaliningrad' })], `Wladiwostok: ${h} + 7 = <b>${(h + 7) % 24} Uhr</b><br>Kaliningrad: ${h} − 1 = <b>${h - 1} Uhr</b>`, 'Osten später, Westen früher.'); },
],
} });

/* ===================== Weltmeer und Polargebiete ===================== */
const STR = [['Golfstrom / Nordatlantikstrom', 'warm', 'bringt Wärme nach West- und Nordeuropa'], ['Humboldtstrom', 'kalt', 'vor Peru und Chile; fischreich, Küstenwüste Atacama'], ['Labradorstrom', 'kalt', 'vor Kanada; bringt Eisberge nach Süden'], ['Kuroshio', 'warm', 'vor Japan']];
const NUTZ = [['Fischerei', 'Nahrung'], ['Containerschifffahrt', 'Verkehr und Welthandel'], ['Offshore-Windparks', 'Energie'], ['Bohrinseln', 'Erdöl und Erdgas'], ['Badestrände und Kreuzfahrten', 'Tourismus'], ['Abbau von Manganknollen', 'Rohstoffe vom Meeresboden']];
const ENG = [['Suezkanal', 'verbindet Mittelmeer und Rotes Meer'], ['Panamakanal', 'verbindet Atlantik und Pazifik'], ['Straße von Malakka', 'zwischen Malaysia und Sumatra; Weg von Europa nach Ostasien'], ['Straße von Gibraltar', 'Ausgang des Mittelmeers zum Atlantik'], ['Straße von Hormus', 'Ausgang des Persischen Golfs; Weg der Öltanker']];
const POL = [['Arktis', 'Meer, von Kontinenten umgeben, mit schwimmendem Meereis', 'Eisbären, Inuit und andere Völker leben dort'], ['Antarktis', 'Kontinent, bedeckt von einem bis 4,8 km dicken Eisschild', 'Pinguine, keine dauerhaften Einwohner, nur Forschungsstationen']];

MODS.push({ id: 'meer', grade: '7/8', short: 'Meer und Polargebiete', title: 'Weltmeer und Polargebiete', area: 'Weltmeer', ks: 'Raumnutzung unter dem Aspekt der Nachhaltigkeit analysieren und erläutern', needs: ['ordnung'],
sum: `
<h3>Das Weltmeer: Gliederung und Naturraum</h3>
<p>Rund <b>71 %</b> der Erdoberfläche sind Meer. Das zusammenhängende <b>Weltmeer</b> gliedert man in die <b>Ozeane</b> (Pazifik, Atlantik, Indischer Ozean, dazu Nord- und Südpolarmeer) und <b>Nebenmeere</b> (z. B. Mittelmeer, Nordsee, Ostsee). Meerwasser enthält im Mittel etwa <b>35 g Salz je Liter</b> (3,5 %); die Ostsee ist mit wenigen Gramm brackig, weil viele Flüsse Süßwasser bringen.</p>
<p>Der Meeresboden ist gegliedert: An der Küste liegt der flache <b>Schelf</b> (bis etwa 200 m tief), es folgt der steile <b>Kontinentalabhang</b>, dann die <b>Tiefseebecken</b> (4 000–6 000 m). Mitten im Ozean erheben sich <b>ozeanische Rücken</b>, an manchen Rändern liegen <b>Tiefseegräben</b> (Marianengraben fast 11 000 m).</p>
<h3>Meeresströmungen</h3>
<p><b>Meeresströmungen</b> sind wie riesige Flüsse im Meer. Sie werden vom Wind (z. B. den Passaten) und von Unterschieden in Temperatur und Salzgehalt angetrieben. Kaltes, salziges Wasser ist schwerer und sinkt ab – so entsteht ein weltweites „Förderband“.</p>
<table class="t"><tr><td><b>Strömung</b></td><td><b>Art</b></td><td><b>Wirkung</b></td></tr>${STR.map(([s, a, w]) => `<tr><td>${s}</td><td>${a}</td><td>${w}</td></tr>`).join('')}</table>
<h3>Wirtschaftsraum Weltmeer</h3>
<table class="t"><tr><td><b>Nutzung</b></td><td><b>Bereich</b></td></tr>${NUTZ.map(([n, b]) => `<tr><td>${n}</td><td>${b}</td></tr>`).join('')}</table>
<p>Fisch ist für Milliarden Menschen eine wichtige Eiweißquelle. Doch viele Bestände sind <b>überfischt</b>: Es wird mehr gefangen, als nachwächst. Gegenmaßnahmen sind Fangquoten, Schutzgebiete, größere Maschen und Siegel für nachhaltigen Fang. <b>Aquakultur</b> (Fischzucht) liefert inzwischen etwa die Hälfte des Speisefisches, kann aber Küsten verschmutzen.</p>
<p>Nach dem Seerecht gehören die ersten <b>12 Seemeilen</b> vor der Küste zum Staatsgebiet; bis <b>200 Seemeilen</b> darf ein Staat allein fischen und Rohstoffe abbauen (ausschließliche Wirtschaftszone). Eine Seemeile sind 1,852 km. Die Hohe See dahinter gehört allen.</p>
<h3>Verkehrsraum Weltmeer</h3>
<p>Rund <b>90 % des Welthandels</b> werden mit Schiffen transportiert, die meisten Güter in genormten <b>Containern</b>. Große Containerschiffe tragen über 20 000 Container. Wichtige Wege führen durch Meerengen und Kanäle:</p>
<table class="t"><tr><td><b>Engstelle</b></td><td><b>Bedeutung</b></td></tr>${ENG.map(([e, b]) => `<tr><td>${e}</td><td>${b}</td></tr>`).join('')}</table>
<p>Wird eine Engstelle blockiert (z. B. 2021 durch ein quer liegendes Containerschiff im Suezkanal), stockt der <b>Welthandel</b> weltweit.</p>
<h3>Gefährdung und Schutz des Weltmeeres</h3>
<p>Das Meer ist bedroht durch <b>Plastikmüll</b> (er zerfällt zu Mikroplastik und sammelt sich in riesigen Müllstrudeln), <b>Öl</b> aus Unfällen, <b>Überdüngung</b> durch Flüsse (Algenblüten, sauerstoffarme „Todeszonen“, z. B. in der Ostsee), <b>Erwärmung und Versauerung</b> durch den Klimawandel (Korallenbleiche) und den steigenden Meeresspiegel. Schutz: Meeresschutzgebiete, internationale Abkommen (2023 wurde ein Abkommen zum Schutz der Hohen See beschlossen), weniger Plastik, Kläranlagen, Klimaschutz.</p>
<h3>Polargebiete: räumlicher Überblick und Naturraum</h3>
<table class="t"><tr><td></td><td><b>Naturraum</b></td><td><b>Leben</b></td></tr>${POL.map(([p, n, l]) => `<tr><td><b>${p}</b></td><td>${n}</td><td>${l}</td></tr>`).join('')}</table>
<p>Jenseits der Polarkreise gibt es <b>Polartag</b> und <b>Polarnacht</b>; am Pol selbst dauern sie je ein halbes Jahr. Die Antarktis ist der kälteste (bei Wostok wurden −89 °C gemessen), trockenste und windigste Kontinent. In ihrem Eis sind rund 70 % des Süßwassers der Erde gespeichert. Eisberge brechen von Gletschern und Schelfeis ab.</p>
<div class="merk">Schmilzt schwimmendes <b>Meereis</b>, steigt der Meeresspiegel kaum (das Eis verdrängt schon so viel Wasser, wie es wiegt). Schmilzt dagegen <b>Landeis</b> (Grönland, Antarktis), fließt zusätzliches Wasser ins Meer – der Meeresspiegel steigt.</div>
<h3>Polargebiete: Leben, Nutzung und Forschung</h3>
<p>Die <b>Arktis</b> erwärmt sich drei- bis viermal so schnell wie der Rest der Erde. Das Meereis schrumpft: Eisbären verlieren ihr Jagdgebiet, die Lebensweise der Inuit verändert sich, neue Schifffahrtswege und Rohstofflager werden zugänglich – das weckt Begehrlichkeiten der Anrainerstaaten.</p>
<p>Die <b>Antarktis</b> gehört niemandem: Der <b>Antarktisvertrag</b> von 1959 bestimmt sie zum Gebiet für Frieden und Forschung; seit 1991 ist der Abbau von Rohstoffen verboten. Rund 70 Forschungsstationen (die deutsche heißt <b>Neumayer III</b>) untersuchen Klima, Eis und Tierwelt. Eisbohrkerne verraten das Klima der letzten 800 000 Jahre. Der Tourismus wächst und muss streng geregelt werden.</p>
<div class="fehl"><b>Typische Fehler:</b> Eisbären leben in der Arktis, Pinguine in der Antarktis; die Arktis ist ein Meer, die Antarktis ein Kontinent; schmelzendes Meereis hebt den Meeresspiegel kaum, schmelzendes Landeis schon; der Golfstrom ist warm, der Humboldtstrom kalt.</div>`,
gens: {
1: [
() => { const [s, a] = pick(STR); return CH(`Ist der <b>${s}</b> eine warme oder eine kalte Meeresströmung?`, a, ['warm', 'kalt']); },
() => { const [n, b] = pick(NUTZ); return CH(`Zu welchem Nutzungsbereich gehört <b>${n}</b>?`, b, NUTZ.map(x => x[1])); },
() => { const [e, b] = pick(ENG); return CH(`Welche Engstelle: <b>${b}</b>?`, e, ENG.map(x => x[0])); },
() => { const r = pick([['Eisbären', 'Arktis'], ['Pinguine', 'Antarktis'], ['Inuit', 'Arktis'], ['Forschungsstation Neumayer III', 'Antarktis'], ['Antarktisvertrag', 'Antarktis'], ['schwimmendes Meereis über einem Ozean', 'Arktis'], ['Eisschild auf einem Kontinent', 'Antarktis']]); return CH(`Wohin gehört: <b>${r[0]}</b>?`, r[1], ['Arktis', 'Antarktis']); },
PW([
  ['Wie heißt der flache Meeresboden an der Küste bis etwa 200 m Tiefe?', ['Schelf'], ''],
  ['Wie heißt die Zeit, in der die Sonne jenseits des Polarkreises nicht untergeht?', ['Polartag'], ''],
  ['Wie heißt ein Fang von mehr Fischen, als nachwachsen können?', ['Überfischung', 'Ueberfischung'], ''],
  ['Wie heißt die Zucht von Fischen und Meerestieren in Becken oder Netzgehegen?', ['Aquakultur'], ''],
  ['Wie heißt die warme Meeresströmung, die Europa mildes Klima bringt?', ['Golfstrom', 'Nordatlantikstrom'], ''],
  ['Wie heißt der Vertrag von 1959, der die Antarktis zum Gebiet für Frieden und Forschung macht?', ['Antarktisvertrag'], ''],
  ['Wie heißt ein natürlicher Vorrat, den der Mensch nutzt, z. B. Erdöl, Fisch oder Wasser?', ['Ressource', 'Ressourcen'], ''],
]),
() => CH('Wie viel Prozent der Erdoberfläche sind vom Meer bedeckt?', 'etwa 71 %', ['etwa 29 %', 'etwa 50 %', 'etwa 90 %']),
],
2: [
() => { const s = pick([12, 24, 50, 100, 200]); return T(`Eine Seemeile ist 1,852 km lang. Wie viele Kilometer sind <b>${s} Seemeilen</b>? (eine Stelle nach dem Komma)`, [A.num(round(s * 1.852, 1), { u: 'km', tol: .06 })], `${s} · 1,852 km = <b>${N(round(s * 1.852, 1))} km</b>`, 'Mit 1,852 multiplizieren.'); },
PK([
  ['Warum ist es in Norwegen im Winter an der Küste milder als in Kanada auf gleicher Breite?', 'Der warme Nordatlantikstrom bringt Wärme an Europas Küsten, vor Kanada fließt der kalte Labradorstrom', ['Weil Norwegen näher an der Sonne liegt', 'Weil Kanada höher liegt', 'Weil in Norwegen weniger Schnee fällt']],
  ['Warum ist die Atacama an der Küste Chiles eine Wüste?', 'Der kalte Humboldtstrom kühlt die Luft am Boden; sie kann nicht aufsteigen, es regnet kaum', ['Weil dort Vulkane sind', 'Weil die Sonne dort nie scheint', 'Weil das Meer dort süß ist']],
  ['Warum werden so viele Güter mit Containerschiffen transportiert?', 'Sehr große Mengen lassen sich billig und genormt über weite Strecken bringen', ['Weil Flugzeuge verboten sind', 'Weil Schiffe am schnellsten sind', 'Weil Container nicht verladen werden müssen']],
  ['Warum steigt der Meeresspiegel, wenn Grönlands Eis schmilzt, aber kaum, wenn das Meereis der Arktis schmilzt?', 'Grönlands Eis liegt an Land und kommt neu ins Meer; Meereis schwimmt schon und verdrängt sein Gewicht an Wasser', ['Weil Grönlandeis salziger ist', 'Weil Meereis gar nicht schmilzt', 'Weil die Arktis ein Kontinent ist']],
  ['Warum sind Algenblüten in der Ostsee ein Problem?', 'Abgestorbene Algen werden zersetzt, das verbraucht Sauerstoff; am Grund entstehen Todeszonen', ['Weil Algen das Wasser salziger machen', 'Weil Algen Schiffe versenken', 'Weil Algen den Meeresspiegel heben']],
], 'Denke an Strömungen, Dichte und Kreisläufe.'),
() => { const [p, n] = pick(POL); return CH(`Welches Polargebiet: <b>${n}</b>?`, p, ['Arktis', 'Antarktis']); },
() => { const m = pick([3, 4, 5]), b = R(20, 40); return T(`Ein Meeresgebiet hatte einen Fischbestand von ${b * 10} 000 t. Jedes Jahr wachsen etwa 10 % nach, gefangen werden aber ${m * 10} % des Bestands. Wie groß ist der Bestand nach einem Jahr (in Tonnen)?`, [A.num(Math.round(b * 10000 * (1 + .1 - m / 10)), { u: 't' })], `Nachwachsen: + 10 %, Fang: − ${m * 10} % → ${N(110 - m * 10)} % des Bestands<br>${N(b * 10000)} t · ${N(round(1.1 - m / 10, 2))} = <b>${N(Math.round(b * 10000 * (1.1 - m / 10)))} t</b> – der Bestand schrumpft.`, 'Zuwachs und Fang verrechnen: Bestand · (1 + 0,1 − Fanganteil).'); },
() => { const r = pick([['Panamakanal', 'Schiffe zwischen Atlantik und Pazifik müssen nicht um Südamerika herumfahren'], ['Suezkanal', 'Schiffe zwischen Europa und Asien müssen nicht um Afrika herumfahren']]);
  return CH(`Warum ist der <b>${r[0]}</b> so wichtig?`, r[1], ['Schiffe zwischen Atlantik und Pazifik müssen nicht um Südamerika herumfahren', 'Schiffe zwischen Europa und Asien müssen nicht um Afrika herumfahren', 'Er verbindet Nord- und Ostsee', 'Er liefert Trinkwasser']); },
],
3: [
PK([
  ['Die Arktis eisfrei: Welche Folge ist ein Interessenkonflikt?', 'Anrainerstaaten wollen Rohstoffe und Seewege nutzen, Umweltschützer und indigene Völker wollen die empfindliche Natur schützen', ['Alle sind sich einig, nichts zu nutzen', 'Eisbären profitieren vom eisfreien Meer', 'Der Meeresspiegel sinkt']],
  ['Warum ist der Rohstoffabbau in der Antarktis verboten, obwohl dort Bodenschätze vermutet werden?', 'Die Staaten haben sich im Antarktisvertrag auf Frieden, Forschung und Umweltschutz geeinigt; die Natur ist extrem empfindlich', ['Weil es dort keine Rohstoffe gibt', 'Weil es dort zu warm ist', 'Weil die Antarktis einem einzigen Land gehört']],
  ['Welche Maßnahme gegen Plastik im Meer setzt am frühesten an?', 'Weniger Einwegplastik verwenden und Müll an Land sammeln und verwerten, bevor er in Flüsse gelangt', ['Müll im Meer versenken', 'Fische mit Plastik füttern', 'Nur Strände reinigen']],
  ['Ein Land will vor seiner Küste Manganknollen in 4 000 m Tiefe abbauen. Welches Argument spricht dagegen?', 'Der Tiefseeboden mit unbekannten Arten würde zerstört; Schlammwolken schädigen weite Gebiete', ['Manganknollen wachsen schnell nach', 'Die Tiefsee ist leblos', 'Der Abbau ist sehr billig']],
], 'Wer hat welches Interesse? Was ist nachhaltig?'),
() => { const a = pick([10, 15, 20]), v = pick([3, 4, 5]); return T(`Das Eisvolumen eines Gletschers in Grönland beträgt ${a * 10} km³. Es schrumpft jedes Jahr um ${v} km³. Nach wie vielen Jahren wäre er bei gleichbleibender Rate verschwunden? (ganze Jahre)`, [A.num(Math.ceil(a * 10 / v), { u: 'Jahre', tol: 1 })], `${a * 10} : ${v} ≈ <b>${Math.ceil(a * 10 / v)} Jahre</b>`, 'Teilen.'); },
() => { const l = pick([66.5, 70, 75, 80, 90]), t = l === 66.5 ? 'einen Tag' : l === 70 ? 'etwa zwei Monate' : l === 75 ? 'etwa drei Monate' : l === 80 ? 'etwa vier Monate' : 'ein halbes Jahr';
  return CH(`Wie lange dauert der Polartag ungefähr bei <b>${N(l)}° N</b>?`, t, ['einen Tag', 'etwa zwei Monate', 'etwa drei Monate', 'etwa vier Monate', 'ein halbes Jahr'], 'Am Polarkreis gibt es nur einen Tag ohne Sonnenuntergang; je näher am Pol, desto länger; am Pol ein halbes Jahr.'); },
() => CH('Ordne diese Station zu.', 'Polargebiet: Tundra und Kältewüste der Arktis', ['tropischer Regenwald', 'Taiga (Nadelwald)', 'Mittelmeerklima'], 'Es ist Utqiagvik in Alaska (71° N): nur zwei Monate über 0 °C, sehr wenig Niederschlag.', 'Wie viele Monate liegen über 0 °C?', kd('Utqiagvik', { anon: 'P' })),
],
} });
}
