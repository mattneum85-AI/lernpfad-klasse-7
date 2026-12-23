// Geschichte – Schuljahrgänge 7/8, erster Teil (laut Lehrplan Klasse 7): Entdeckungen, Reformation, Absolutismus, Französische Revolution
// Grundlage: Fachlehrplan Geschichte Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 7/8
{
const { R, pick, shuffle, N, A } = LP;
const { T, CH, WD, PK, PW, Y, tlSol } = LP.GES;
const MODS = LP.MODS;

/* ===================== Europäische Entdeckung der Welt ===================== */
const ENTD = [[1418, 'Heinrich der Seefahrer lässt die Westküste Afrikas erkunden'], [1488, 'Bartolomeu Dias umsegelt die Südspitze Afrikas'], [1492, 'Christoph Kolumbus erreicht die Karibik'], [1498, 'Vasco da Gama erreicht auf dem Seeweg Indien'], [1519, 'Magellan bricht zur ersten Weltumsegelung auf (Rückkehr 1522)'], [1521, 'Hernán Cortés erobert die Aztekenhauptstadt Tenochtitlan'], [1533, 'Francisco Pizarro erobert das Inkareich']];
const URS = [['Handel', 'Der Landweg nach Asien war teuer; Gewürze, Seide und Gold sollten direkt geholt werden'], ['Wissen', 'Man nahm wieder an, dass die Erde eine Kugel ist; neue Karten wurden gezeichnet'], ['Technik', 'Kompass, Jakobsstab und Astrolabium halfen bei der Navigation; die Karavelle konnte gegen den Wind kreuzen'], ['Religion', 'Man wollte den christlichen Glauben verbreiten'], ['Ruhm und Neugier', 'Seefahrer und Herrscher suchten Ehre, Macht und Abenteuer']];
const AUST = [['Kartoffel', 'von Amerika nach Europa'], ['Mais', 'von Amerika nach Europa'], ['Tomate', 'von Amerika nach Europa'], ['Kakao', 'von Amerika nach Europa'], ['Tabak', 'von Amerika nach Europa'], ['Pferd', 'von Europa nach Amerika'], ['Rind', 'von Europa nach Amerika'], ['Weizen', 'von Europa nach Amerika'], ['Zuckerrohr', 'von Europa (ursprünglich Asien) nach Amerika'], ['Pocken', 'von Europa nach Amerika']];
const AZ = [['Azteken', 'Hauptstadt Tenochtitlan auf einer Insel im Texcoco-See (heute Mexiko-Stadt); Pyramidentempel, Märkte, Bilderschrift'], ['Inka', 'Reich in den Anden mit der Hauptstadt Cusco; Straßennetz, Terrassenfelder, Knotenschnüre (Quipus) zum Zählen']];
const DREIECK = [['Europa → Afrika', 'Waffen, Stoffe, Alkohol, Glasperlen'], ['Afrika → Amerika', 'versklavte Menschen'], ['Amerika → Europa', 'Zucker, Baumwolle, Tabak, Silber']];

MODS.push({ id: 'entdeckung', grade: '7/8', short: 'Entdeckungen', title: 'Die europäische Entdeckung und Eroberung der Welt', area: 'Frühe Neuzeit', ks: 'Die europäische Entdeckung der Welt als Begegnung von Kulturen beurteilen', needs: ['quellen', 'mittelalter'],
sum: `
<h3>Warum brachen die Europäer auf?</h3>
<p>Um 1500 begann eine neue Epoche: die <b>Neuzeit</b>. Europäische Seefahrer fuhren über die Ozeane. Die Gründe:</p>
<table class="t"><tr><td><b>Bereich</b></td><td><b>Grund</b></td></tr>${URS.map(([b, g]) => `<tr><td>${b}</td><td>${g}</td></tr>`).join('')}</table>
<p>Seit die <b>Osmanen</b> 1453 Konstantinopel erobert hatten, kontrollierten sie wichtige Handelswege; Waren aus Asien wurden auf dem Landweg durch viele Zwischenhändler sehr teuer. <b>Portugal</b> und <b>Spanien</b> suchten deshalb einen Seeweg nach Indien.</p>
<h3>Die großen Fahrten</h3>
<table class="t"><tr><td><b>Jahr</b></td><td><b>Ereignis</b></td></tr>${ENTD.map(([j, e]) => `<tr><td>${j}</td><td>${e}</td></tr>`).join('')}</table>
<p><b>Kolumbus</b> wollte nach Westen nach Indien segeln, weil er die Erde für kleiner hielt, als sie ist. Er landete am 12. Oktober 1492 auf einer Insel der Bahamas und glaubte bis zu seinem Tod, in Asien zu sein – deshalb nannte er die Bewohner „Indios“. Den Namen <b>Amerika</b> erhielt der neue Kontinent nach dem Seefahrer Amerigo Vespucci. Im <b>Vertrag von Tordesillas</b> (1494) teilten Spanien und Portugal die außereuropäische Welt unter sich auf – ohne die Menschen dort zu fragen.</p>
<h3>Hochkulturen in Amerika</h3>
<table class="t"><tr><td><b>Volk</b></td><td><b>Merkmale</b></td></tr>${AZ.map(([v, m]) => `<tr><td>${v}</td><td>${m}</td></tr>`).join('')}</table>
<p>Tenochtitlan war mit etwa 200 000 Einwohnern größer als jede Stadt Spaniens. Wenige hundert spanische <b>Konquistadoren</b> (Eroberer) unter <b>Cortés</b> (Azteken, 1519–1521) und <b>Pizarro</b> (Inka, ab 1532) zerstörten diese Reiche. Gründe: Pferde, Stahlwaffen und Feuerwaffen, Verbündete unter den Völkern, die von den Azteken unterdrückt wurden, Streit innerhalb des Inkareiches – und vor allem <b>Krankheiten</b> wie die Pocken, gegen die die Menschen in Amerika keine Abwehrkräfte hatten. Millionen starben.</p>
<h3>Folgen: Ausbeutung, Sklavenhandel und Austausch</h3>
<p>Die Spanier zwangen die einheimische Bevölkerung zur Arbeit in Silberminen und auf Plantagen. Der Mönch <b>Bartolomé de Las Casas</b> klagte die Grausamkeiten an. Als die einheimischen Arbeitskräfte fehlten, verschleppten Europäer Millionen Menschen aus Afrika als <b>Sklavinnen und Sklaven</b> nach Amerika. So entstand der <b>transatlantische Dreieckshandel</b>:</p>
<table class="t"><tr><td><b>Route</b></td><td><b>Waren</b></td></tr>${DREIECK.map(([r, w]) => `<tr><td>${r}</td><td>${w}</td></tr>`).join('')}</table>
<p>Vom 16. bis ins 19. Jahrhundert wurden etwa <b>12 Millionen</b> Menschen aus Afrika verschleppt; viele starben schon bei der Überfahrt unter unmenschlichen Bedingungen. Zugleich kam es zu einem <b>Austausch</b> von Pflanzen, Tieren und Krankheiten zwischen den Kontinenten (man spricht vom „Columbian Exchange“):</p>
<table class="t"><tr><td><b>Pflanze, Tier, Krankheit</b></td><td><b>Richtung</b></td></tr>${AUST.map(([p, r]) => `<tr><td>${p}</td><td>${r}</td></tr>`).join('')}</table>
<h3>Entdeckung oder Invasion?</h3>
<div class="merk">Der Begriff „<b>Entdeckung</b>“ beschreibt die Sicht der Europäer: Für sie war Amerika neu. Für die Menschen, die dort seit Jahrtausenden lebten, war die Ankunft der Europäer eine <b>Invasion</b> und <b>Eroberung</b>. Begegnungen von Kulturen können verschieden verlaufen: friedlicher <b>Austausch</b>, gegenseitige <b>Anpassung</b>, <b>Unterwerfung</b> oder <b>Vernichtung</b>. In Amerika überwog die gewaltsame Unterwerfung.</div>
<div class="fehl"><b>Typische Fehler:</b> Kolumbus war nicht der erste Europäer in Amerika (Wikinger um 1000) und wusste nicht, dass er einen neuen Kontinent erreicht hatte; die Menschen im Mittelalter hielten die Erde nicht alle für eine Scheibe; die Konquistadoren siegten nicht nur durch Waffen, sondern vor allem durch Krankheiten und Verbündete.</div>`,
gens: {
1: [
() => { const [j, e] = pick(ENTD); return CH(`Wann geschah: <b>${e}</b>?`, String(j), ENTD.map(x => String(x[0]))); },
() => { const [b, g] = pick(URS); return CH(`Zu welchem Bereich gehört dieser Grund für die Entdeckungsfahrten: <b>${g}</b>?`, b, URS.map(x => x[0])); },
() => { const [p, r] = pick(AUST); return CH(`In welche Richtung gelangte <b>${p}</b> nach 1492?`, r, ['von Amerika nach Europa', 'von Europa nach Amerika', 'von Europa (ursprünglich Asien) nach Amerika'].concat(['von Afrika nach Asien'])); },
() => { const [v, m] = pick(AZ); return CH(`Welches Volk ist gemeint: <b>${m}</b>?`, v, ['Azteken', 'Inka', 'Maya', 'Wikinger']); },
PW([
  ['Wie hießen die spanischen Eroberer in Amerika?', ['Konquistadoren', 'Konquistador'], ''],
  ['Welcher Seefahrer erreichte 1492 die Karibik?', ['Kolumbus', 'Christoph Kolumbus'], ''],
  ['Wie hieß die Hauptstadt der Azteken?', ['Tenochtitlan'], ''],
  ['Nach welchem Seefahrer wurde Amerika benannt (Vorname genügt)?', ['Amerigo', 'Amerigo Vespucci', 'Vespucci'], ''],
  ['Welcher Seefahrer erreichte 1498 auf dem Seeweg Indien?', ['Vasco da Gama', 'da Gama'], ''],
  ['Welche Krankheit tötete Millionen Menschen in Amerika?', ['Pocken'], ''],
]),
() => { const [r, w] = pick(DREIECK); return CH(`Was wurde im Dreieckshandel auf der Route <b>${r}</b> transportiert?`, w, DREIECK.map(x => x[1])); },
],
2: [
PK([
  ['Warum suchten Portugal und Spanien einen Seeweg nach Asien?', 'Der Landweg war durch viele Zwischenhändler und die Osmanen teuer; direkter Handel versprach großen Gewinn', ['Weil es in Europa keine Schiffe gab', 'Weil Asien Europa angegriffen hatte', 'Weil der Papst Reisen auf dem Land verbot']],
  ['Warum konnten wenige hundert Spanier das Aztekenreich erobern?', 'Krankheiten, Verbündete unter unterdrückten Völkern sowie Pferde und Stahl- und Feuerwaffen', ['Weil die Azteken keine Krieger hatten', 'Weil die Azteken freiwillig aufgaben', 'Weil es nur wenige Azteken gab']],
  ['Warum verschleppten Europäer Menschen aus Afrika nach Amerika?', 'Auf Plantagen und in Minen fehlten Arbeitskräfte, weil viele Einheimische an Krankheiten und Zwangsarbeit gestorben waren', ['Weil die Afrikaner auswandern wollten', 'Weil in Afrika kein Platz war', 'Um sie zu schützen']],
  ['Warum nannte Kolumbus die Bewohner der Karibik „Indios“?', 'Er glaubte, in Indien bzw. Asien angekommen zu sein', ['Weil sie sich selbst so nannten', 'Weil sie aus Indien eingewandert waren', 'Weil der König es befahl']],
  ['Warum ist der Vertrag von Tordesillas aus heutiger Sicht ungerecht?', 'Spanien und Portugal teilten fremde Länder unter sich auf, ohne die dort lebenden Menschen zu fragen', ['Weil Portugal mehr bekam', 'Weil er auf Latein geschrieben war', 'Weil er nur zehn Jahre galt']],
], 'Denke an Handel, Macht und die Folgen für die Menschen in Amerika.'),
() => { const s = shuffle(ENTD).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Entdeckungsfahrten und Eroberungen in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Afrika – Karibik – Indien – Weltumsegelung – Eroberungen.'); },
() => { const v = pick([[1519, 1522], [1492, 1493]]); const d = v[1] - v[0]; return T(v[0] === 1519 ? 'Magellans Flotte brach 1519 mit 5 Schiffen und etwa 240 Mann auf; 1522 kehrte ein Schiff mit 18 Mann zurück. Wie viel Prozent der Mannschaft kehrten zurück? (gerundet auf ganze Prozent)' : 'Kolumbus’ erste Fahrt dauerte von August 1492 bis März 1493 – etwa 7 Monate. Die Überfahrt nach Westen dauerte 36 Tage für etwa 5 600 km. Wie viele km schaffte er im Schnitt pro Tag? (ganze Zahl)', [A.num(v[0] === 1519 ? Math.round(18 / 240 * 100) : Math.round(5600 / 36), { u: v[0] === 1519 ? '%' : 'km', tol: 1 })], v[0] === 1519 ? '18 : 240 = 0,075 → <b>etwa 8 %</b>' : '5 600 : 36 ≈ <b>156 km</b> pro Tag', 'Anteil oder Durchschnitt berechnen.'); },
PK([
  ['Ein Schulbuch von 1950 schreibt: „Kolumbus entdeckte Amerika.“ Welche Kritik ist berechtigt?', 'Der Satz zeigt nur die europäische Sicht; für die Menschen dort war es eine Invasion, und schon die Wikinger waren früher da', ['Kolumbus war nie in Amerika', 'Amerika gab es 1492 noch nicht', 'Der Satz ist eine Quelle aus dem Jahr 1492']],
  ['Was zeigt der Austausch von Pflanzen und Tieren nach 1492?', 'Die Begegnung veränderte die Ernährung und das Leben auf beiden Seiten des Atlantiks dauerhaft', ['Nur Europa veränderte sich', 'Es wurden keine Pflanzen ausgetauscht', 'Pferde stammen aus Amerika']],
]),
],
3: [
PK([
  ['Las Casas berichtete 1542 von unvorstellbaren Grausamkeiten der Spanier. Ein spanischer Gelehrter behauptete dagegen, die Unterwerfung sei gerechtfertigt. Wie gehst du mit diesen Quellen um?', 'Beide haben eine Absicht; man vergleicht sie, prüft sie an weiteren Quellen und bezieht die Sicht der Unterworfenen ein', ['Man glaubt dem Gelehrten, weil er gebildet war', 'Man glaubt Las Casas alles wörtlich, ohne zu prüfen', 'Quellen, die sich widersprechen, sind beide wertlos']],
  ['Aztekische Bilderhandschriften zeigen die Ankunft der Spanier als Unglück, spanische Berichte als göttlich gewollten Sieg. Was lernst du daraus?', 'Dasselbe Ereignis wird je nach Perspektive ganz unterschiedlich gedeutet', ['Nur die spanischen Berichte sind richtig', 'Die Azteken hatten keine Schrift', 'Bilderhandschriften sind Darstellungen von heute']],
  ['Warum ist es problematisch, versklavte Menschen nur als „Ware“ im Dreieckshandel zu bezeichnen?', 'Es übernimmt die Sicht der Händler und verdeckt, dass es Menschen mit Würde waren, denen schweres Unrecht geschah', ['Weil sie mehr wert waren als Zucker', 'Weil es den Handel nie gab', 'Weil man das Wort „Ware“ nicht benutzen darf']],
  ['Eine Stadt plant 2026 ein Fest „Entdeckung Amerikas“. Welcher Einwand ist am besten begründet?', 'Für die Nachfahren der Ureinwohner und der Versklavten erinnert das Datum an Eroberung und Leid; ein Gedenken sollte beide Sichtweisen zeigen', ['Das Fest ist zu teuer', 'Amerika wurde nie entdeckt', 'Es gibt zu viele Feste']],
], 'Perspektiven vergleichen und Begriffe beurteilen.'),
() => { const ev = [[1453, 'Osmanen erobern Konstantinopel'], [1492, 'Kolumbus erreicht die Karibik'], [1494, 'Vertrag von Tordesillas'], [1498, 'Seeweg nach Indien'], [1521, 'Fall Tenochtitlans'], [1533, 'Ende des Inkareiches'], [1542, 'Las Casas’ Bericht über die Zerstörung Westindiens']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Alle Ereignisse liegen zwischen 1450 und 1550.'); },
() => { const e = pick([[25, 1.5], [20, 1.2]]); return T(`Im Gebiet des heutigen Mexiko lebten um 1519 schätzungsweise ${e[0]} Millionen Menschen, um 1600 nur noch etwa ${N(e[1])} Millionen. Um wie viel Prozent ging die Bevölkerung zurück? (ganze Zahl)`, [A.num(Math.round((1 - e[1] / e[0]) * 100), { u: '%', tol: 1 })], `${N(e[1])} : ${e[0]} = ${N(e[1] / e[0])}; 1 − ${N(e[1] / e[0])} = ${N(1 - e[1] / e[0])} → <b>etwa ${Math.round((1 - e[1] / e[0]) * 100)} %</b> weniger, vor allem durch eingeschleppte Krankheiten`, 'Rest durch Anfang, dann von 100 % abziehen.'); },
],
} });

/* ===================== Reformation ===================== */
const REF = [[1450, 'Gutenberg entwickelt den Buchdruck mit beweglichen Lettern (um 1450)'], [1517, 'Luther veröffentlicht 95 Thesen gegen den Ablasshandel'], [1521, 'Reichstag zu Worms: Luther widerruft nicht; Reichsacht'], [1522, 'Luther übersetzt auf der Wartburg das Neue Testament ins Deutsche'], [1525, 'Bauernkrieg; Thomas Müntzer wird bei Frankenhausen geschlagen'], [1530, 'Augsburger Bekenntnis der Protestanten'], [1546, 'Luther stirbt in Eisleben'], [1555, 'Augsburger Religionsfriede: „Wessen Land, dessen Religion“']];
const LEHRE = [['Allein Christus', 'Nur Jesus Christus vermittelt zwischen Gott und den Menschen, nicht Heilige oder Priester.'], ['Allein die Schrift', 'Nur die Bibel ist Maßstab für den Glauben, nicht die Lehren des Papstes.'], ['Allein durch Gnade', 'Gott schenkt die Vergebung der Sünden; man kann sie nicht kaufen oder verdienen.'], ['Allein durch den Glauben', 'Der Mensch wird durch seinen Glauben gerettet, nicht durch gute Werke oder Ablässe.']];
const ORTE = [['Wittenberg', 'Luther lehrt an der Universität und veröffentlicht 1517 seine Thesen'], ['Eisleben', 'Luthers Geburts- und Sterbeort'], ['Mansfeld', 'Luther verbringt hier seine Kindheit; der Vater arbeitet im Kupferbergbau'], ['Magdeburg', 'Luther geht hier zur Schule; später „Unseres Herrgotts Kanzlei“, wo viele evangelische Schriften gedruckt werden'], ['Worms', 'Reichstag 1521: Luther verweigert den Widerruf'], ['Wartburg', 'Luther übersetzt das Neue Testament ins Deutsche']];
const ALT = [['Papst', 'Oberhaupt der katholischen Kirche in Rom'], ['Ablass', 'Erlass von Sündenstrafen, den man gegen Geld kaufen konnte'], ['Fegefeuer', 'nach damaliger Vorstellung ein Ort der Reinigung nach dem Tod, bevor man in den Himmel kam'], ['Reliquie', 'Überrest eines Heiligen, z. B. Knochen, dem man Wunderkraft zuschrieb'], ['Wallfahrt', 'Reise zu einem heiligen Ort, um Gottes Gnade zu erlangen']];

MODS.push({ id: 'reformation', grade: '7/8', short: 'Reformation', title: 'Die Reformation: Glaubensspaltung und ihre Folgen', area: 'Frühe Neuzeit', ks: 'Die Reformation als Kirchen- und Glaubensspaltung erklären', needs: ['mittelalter'],
sum: `
<h3>Glaube und Kirche um 1500</h3>
<p>Die Menschen um 1500 waren sehr fromm (<b>Volksfrömmigkeit</b>). Sie hatten große Angst vor dem <b>Fegefeuer</b> und der Hölle. Um die Strafen für Sünden zu verkürzen, gingen sie auf <b>Wallfahrten</b>, verehrten <b>Reliquien</b> und kauften <b>Ablassbriefe</b>.</p>
<table class="t"><tr><td><b>Begriff</b></td><td><b>Bedeutung</b></td></tr>${ALT.map(([b, d]) => `<tr><td>${b}</td><td>${d}</td></tr>`).join('')}</table>
<p>Viele kritisierten Missstände: Päpste und Bischöfe lebten oft prachtvoll wie Fürsten, Ämter wurden gekauft, manche Priester waren schlecht ausgebildet. Der Ablassprediger <b>Johann Tetzel</b> warb in der Nähe von Wittenberg mit dem Spruch: „Wenn das Geld im Kasten klingt, die Seele aus dem Fegefeuer springt.“ Das Geld floss auch in den Neubau des Petersdoms in Rom.</p>
<h3>Martin Luther und seine Lehre</h3>
<p><b>Martin Luther</b> (1483–1546) wurde in <b>Eisleben</b> geboren, wuchs in Mansfeld auf, ging in Magdeburg und Eisenach zur Schule und wurde Mönch und Professor in <b>Wittenberg</b>. Am <b>31. Oktober 1517</b> veröffentlichte er <b>95 Thesen</b> gegen den Ablasshandel. Aus Kritik an Missständen wurde eine neue Lehre:</p>
<table class="t"><tr><td><b>Kerngedanke</b></td><td><b>Bedeutung</b></td></tr>${LEHRE.map(([k, b]) => `<tr><td>${k}</td><td>${b}</td></tr>`).join('')}</table>
<p>Der Papst verhängte den Kirchenbann. Auf dem <b>Reichstag zu Worms</b> 1521 weigerte sich Luther vor Kaiser <b>Karl V.</b>, seine Schriften zu widerrufen. Der Kaiser verhängte die <b>Reichsacht</b>: Luther war vogelfrei. Sein Landesherr, <b>Kurfürst Friedrich der Weise</b> von Sachsen, ließ ihn zum Schein entführen und auf der <b>Wartburg</b> verstecken. Dort übersetzte Luther das Neue Testament ins Deutsche – so konnten viele Menschen die Bibel selbst lesen; seine Übersetzung prägte die deutsche Sprache.</p>
<h3>Der Buchdruck und die Flugschriften</h3>
<div class="merk">Ohne den <b>Buchdruck</b> mit beweglichen Lettern, den <b>Johannes Gutenberg</b> um 1450 in Mainz entwickelt hatte, hätte sich die Reformation nicht so schnell verbreitet. <b>Flugschriften</b> und <b>Flugblätter</b> mit Texten und <b>Spottbildern</b> erreichten in wenigen Wochen das ganze Reich. Weil viele nicht lesen konnten, waren Bilder besonders wichtig.</div>
<p><b>Spottbilder</b> (Karikaturen) zeigen eine Seite übertrieben und lächerlich: Evangelische Flugblätter stellten den Papst als Teufel oder Esel dar, katholische zeigten Luther als Werkzeug des Teufels oder als Dudelsack, auf dem der Teufel spielt. So untersuchst du ein Spottbild: Wer ist dargestellt? Welche Symbole werden benutzt? Wer hat es für wen gemacht? Welche Botschaft soll es vermitteln?</p>
<h3>Glaubensspaltung und Konfessionalisierung</h3>
<p>Viele Fürsten und Städte schlossen sich der neuen Lehre an – auch weil sie so Macht und Kirchenbesitz gewinnen konnten. Die Bauern beriefen sich auf die „Freiheit eines Christenmenschen“ und forderten im <b>Bauernkrieg</b> 1525 ein Ende der Leibeigenschaft. In Thüringen führte <b>Thomas Müntzer</b> sie an; bei <b>Frankenhausen</b> wurden sie vernichtend geschlagen. Luther stellte sich gegen die Aufständischen.</p>
<p>Es entstanden getrennte <b>Konfessionen</b>: katholisch und evangelisch (lutherisch, später auch reformiert nach Zwingli und Calvin). Im <b>Augsburger Religionsfrieden 1555</b> wurde festgelegt: Der Landesherr bestimmt die Konfession seiner Untertanen („<b>Wessen Land, dessen Religion</b>“, lateinisch <i>cuius regio, eius religio</i>). Wer nicht wollte, durfte auswandern. Die Spannungen blieben und führten später zum <b>Dreißigjährigen Krieg</b> (1618–1648), in dem Magdeburg 1631 fast völlig zerstört wurde.</p>
<h3>Reformation in Sachsen-Anhalt heute</h3>
<p>Sachsen-Anhalt nennt sich „<b>Ursprungsland der Reformation</b>“. Die <b>Luthergedenkstätten in Wittenberg und Eisleben</b> sind seit 1996 <b>UNESCO-Welterbe</b>. Wittenberg trägt den Beinamen „Lutherstadt“, ebenso Eisleben. 2017 wurde das 500-jährige <b>Reformationsjubiläum</b> gefeiert; der 31. Oktober ist in Sachsen-Anhalt Feiertag (<b>Reformationstag</b>). Gedenken kann informieren, wird aber auch für Tourismus und Werbung genutzt; Luthers judenfeindliche Schriften gehören zu einem ehrlichen Gedenken dazu.</p>
<div class="fehl"><b>Typische Fehler:</b> Luther wollte zunächst keine neue Kirche gründen, sondern die bestehende erneuern; ob er die Thesen wirklich an die Tür der Schlosskirche schlug, ist nicht sicher belegt; der Augsburger Religionsfriede brachte keine Glaubensfreiheit für jeden Einzelnen, sondern für die Landesherren.</div>`,
gens: {
1: [
() => { const [j, e] = pick(REF); return CH(`Wann geschah: <b>${e}</b>?`, String(j), REF.map(x => String(x[0]))); },
() => { const [k, b] = pick(LEHRE); return CH(`Welcher Kerngedanke Luthers ist gemeint: <b>${b}</b>?`, k, LEHRE.map(x => x[0])); },
() => { const [o, b] = pick(ORTE); return CH(`Welcher Ort passt: <b>${b}</b>?`, o, ORTE.map(x => x[0])); },
() => { const [b, d] = pick(ALT); return CH(`Welcher Begriff ist gemeint: <b>${d}</b>?`, b, ALT.map(x => x[0])); },
PW([
  ['Wie viele Thesen veröffentlichte Luther 1517? (Zahl)', ['95'], ''],
  ['Wer entwickelte um 1450 den Buchdruck mit beweglichen Lettern?', ['Gutenberg', 'Johannes Gutenberg'], ''],
  ['Wie heißt eine Bildquelle, die Gegner übertrieben und lächerlich darstellt?', ['Spottbild', 'Karikatur'], ''],
  ['Wie heißt die Glaubensgemeinschaft wie katholisch oder evangelisch?', ['Konfession'], ''],
  ['Auf welcher Burg übersetzte Luther das Neue Testament?', ['Wartburg'], ''],
  ['Welcher Kaiser verhängte 1521 die Reichsacht über Luther?', ['Karl V.', 'Karl der Fünfte', 'Karl V'], ''],
]),
() => CH('An welchem Tag veröffentlichte Luther 1517 seine Thesen – heute Feiertag in Sachsen-Anhalt?', '31. Oktober', ['1. Mai', '3. Oktober', '24. Dezember', '11. November']),
],
2: [
PK([
  ['Warum kritisierte Luther den Ablasshandel?', 'Vergebung der Sünden kann man nicht kaufen; Gott schenkt sie allein durch Gnade dem, der glaubt', ['Weil die Ablassbriefe zu billig waren', 'Weil er selbst Ablässe verkaufen wollte', 'Weil der Kaiser es ihm befahl']],
  ['Warum verbreitete sich die Reformation so schnell?', 'Der Buchdruck vervielfältigte Flugschriften und Spottbilder in kurzer Zeit im ganzen Reich', ['Weil es Fernsehen gab', 'Weil der Papst sie unterstützte', 'Weil alle Menschen lesen konnten']],
  ['Warum war die Bibelübersetzung ins Deutsche so wichtig?', 'Nun konnten die Menschen die Bibel selbst lesen – passend zu Luthers Grundsatz „allein die Schrift“', ['Weil die lateinische Bibel verboten war', 'Weil sie billiger war als ein Ablass', 'Weil der Kaiser kein Latein konnte']],
  ['Warum unterstützten viele Fürsten die Reformation?', 'Aus Glaubensgründen, aber auch, um Kirchenbesitz und mehr Unabhängigkeit von Kaiser und Papst zu gewinnen', ['Weil sie keinen Glauben hatten', 'Weil Luther sie bezahlte', 'Weil die Bauern es verlangten']],
  ['Warum stellte sich Luther gegen die aufständischen Bauern?', 'Er meinte die Freiheit im Glauben, nicht die Abschaffung der weltlichen Ordnung; er forderte Gehorsam gegenüber der Obrigkeit', ['Weil er selbst Grundherr war', 'Weil die Bauern katholisch waren', 'Weil er den Krieg verschlafen hatte']],
], 'Denke an Glauben, Buchdruck und Macht.'),
() => { const s = shuffle(REF).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse der Reformationszeit in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Buchdruck – Thesen – Worms – Bauernkrieg – Religionsfriede.'); },
() => { const v = pick([[1517, 2017], [1546, 2026], [1483, 2026]]); return T(v[0] === 1517 ? 'Wie viele Jahre nach dem Thesenanschlag 1517 wurde 2017 das Reformationsjubiläum gefeiert?' : v[0] === 1546 ? 'Luther starb 1546. Wie viele Jahre ist das 2026 her?' : 'Luther wurde 1483 geboren und starb 1546. Wie alt wurde er (ungefähr)?', [A.num(v[0] === 1483 ? 62 : v[1] - v[0], { u: 'Jahre', tol: v[0] === 1483 ? 1 : 0 })], v[0] === 1483 ? '1546 − 1483 = <b>63</b>; weil er im November geboren wurde und im Februar starb, wurde er genau 62 Jahre alt.' : `${v[1]} − ${v[0]} = <b>${v[1] - v[0]} Jahre</b>`, 'Späteres Jahr minus früheres Jahr.'); },
PK([
  ['Ein Flugblatt zeigt den Papst mit Eselskopf. Wer hat es vermutlich gemacht und warum?', 'Anhänger der Reformation, um den Papst lächerlich zu machen und die Menschen für Luthers Lehre zu gewinnen', ['Der Papst selbst, um bescheiden zu wirken', 'Ein neutraler Künstler ohne Absicht', 'Katholiken, um den Papst zu loben']],
  ['Ein Bild zeigt Luther als Dudelsack, auf dem der Teufel spielt. Was ist die Botschaft?', 'Luther wird als Werkzeug des Teufels dargestellt – ein katholisches Spottbild gegen die Reformation', ['Luther war ein guter Musiker', 'Der Teufel unterstützte die Katholiken', 'Luther spielte gern Dudelsack']],
]),
],
3: [
PK([
  ['Die Formel „Wessen Land, dessen Religion“ beendete 1555 Kämpfe. Welche Schwäche hatte sie?', 'Nicht die einzelnen Menschen, sondern die Landesherren entschieden über den Glauben; Andersgläubige mussten sich fügen oder auswandern', ['Sie galt nur für den Kaiser', 'Sie verbot die evangelische Lehre', 'Sie hatte keine Schwäche']],
  ['Eine Werbebroschüre nennt Sachsen-Anhalt „Ursprungsland der Reformation“ und zeigt nur Luther als Helden. Was fehlt für ein ausgewogenes Bild?', 'die Gewalt der Glaubenskriege, das Schicksal der aufständischen Bauern und Luthers judenfeindliche Schriften', ['nichts, Luther war fehlerlos', 'die Erfindung des Autos', 'die Pyramiden']],
  ['Luther sagte in Worms angeblich: „Hier stehe ich, ich kann nicht anders.“ Die Worte stehen aber erst in später gedruckten Berichten. Was folgt daraus?', 'Der berühmte Satz ist nicht sicher belegt; er kann später hinzugefügt worden sein, um Luther als Helden darzustellen', ['Luther konnte nicht sprechen', 'Der Reichstag fand nie statt', 'Gedruckte Berichte sind immer genau']],
  ['Warum könnte man die Reformation als „Medienereignis“ bezeichnen?', 'Ihr Erfolg hing stark vom neuen Medium Buchdruck ab: Flugschriften und Bilder verbreiteten Botschaften massenhaft und schnell', ['Weil es Radio gab', 'Weil Luther Zeitungen gründete', 'Weil alles mündlich verbreitet wurde']],
], 'Beurteile Folgen und Darstellungen kritisch.'),
() => { const ev = [[1450, 'Buchdruck'], [1492, 'Kolumbus erreicht Amerika'], [1517, '95 Thesen'], [1521, 'Reichstag zu Worms'], [1525, 'Bauernkrieg'], [1555, 'Augsburger Religionsfriede'], [1618, 'Beginn des Dreißigjährigen Krieges'], [1631, 'Zerstörung Magdeburgs']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Zwischen 1450 und 1650.'); },
() => { const n = pick([4000, 5000]), w = 3; return T(`Von Luthers Neuem Testament (1522) wurden zuerst etwa ${N(n)} Stück gedruckt und in rund ${w} Monaten verkauft. Ein Mönch brauchte für eine Abschrift von Hand etwa ein Jahr. Wie viele Jahre hätte ein einzelner Mönch für ${N(n)} Abschriften gebraucht?`, [A.num(n, { u: 'Jahre' })], `${N(n)} Abschriften · 1 Jahr = <b>${N(n)} Jahre</b> – der Buchdruck schaffte das in wenigen Monaten`, 'Eine Abschrift pro Jahr.'); },
],
} });

/* ===================== Absolutismus ===================== */
const ABS = [['stehendes Heer', 'Soldaten, die auch im Frieden ständig unter Waffen stehen und nur dem König gehorchen'], ['Beamte', 'vom König bezahlte, abhängige Verwaltungsleute statt selbstständiger Adliger'], ['Hofstaat', 'der Adel lebt am Hof, ist beschäftigt und abhängig vom König'], ['Peuplierung', 'gezieltes Anwerben von Einwanderern, um das Land zu bevölkern (z. B. Hugenotten in Brandenburg-Preußen)'], ['Merkantilismus', 'Wirtschaftspolitik: viel ausführen, wenig einführen, damit Geld ins Land kommt'], ['Manufaktur', 'Großwerkstatt mit Arbeitsteilung, in der Waren in großer Zahl von Hand hergestellt werden']];
const MERK = [['hohe Zölle auf eingeführte Fertigwaren', 'Schutz der eigenen Manufakturen'], ['Rohstoffe billig aus Kolonien holen', 'günstige Herstellung im Inland'], ['Ausfuhr von Fertigwaren fördern', 'Geld fließt ins Land'], ['Straßen und Kanäle bauen', 'schnellerer Handel im eigenen Land'], ['Fachkräfte ins Land holen', 'neue Gewerbe und Techniken']];
const LUD = [[1643, 'Ludwig XIV. wird mit vier Jahren König von Frankreich'], [1661, 'Ludwig XIV. regiert selbst, ohne leitenden Minister'], [1682, 'Der Hof zieht nach Versailles'], [1685, 'Edikt von Potsdam: Brandenburg nimmt Hugenotten auf'], [1701, 'Friedrich I. krönt sich in Königsberg zum König in Preußen'], [1715, 'Tod Ludwigs XIV.'], [1740, 'Friedrich II. („der Große“) wird König von Preußen']];
const SYM = [['Sonne', 'Ludwig nannte sich „Sonnenkönig“: Wie die Planeten um die Sonne kreist alles um den König'], ['Spiegelsaal', 'Pracht und Reichtum, Licht, Größe Frankreichs'], ['Schlafzimmer in der Mitte des Schlosses', 'Der König ist Mittelpunkt von Schloss, Land und Hof'], ['Hermelinmantel und Krone im Porträt', 'Würde und Herrschaft'], ['Gartenanlage mit geraden Achsen', 'Der König beherrscht sogar die Natur']];

MODS.push({ id: 'absolutismus', grade: '7/8', short: 'Absolutismus', title: 'Absolutismus: Herrschaft und Selbstdarstellung', area: 'Frühe Neuzeit', ks: 'Absolutismus als Herrschaftsform untersuchen', needs: ['reformation'],
sum: `
<h3>Was bedeutet Absolutismus?</h3>
<div class="merk">Im <b>Absolutismus</b> (17. und 18. Jahrhundert) beanspruchte ein Fürst die <b>ganze Staatsgewalt</b> für sich: Er machte die Gesetze, war oberster Richter und Feldherr. Er fühlte sich „losgelöst“ (lateinisch <i>absolutus</i>) von den Gesetzen und nur Gott verantwortlich (<b>Gottesgnadentum</b>). Ludwig XIV. von Frankreich wird der Satz „<b>Der Staat bin ich</b>“ zugeschrieben – belegt ist er nicht, aber er fasst die Idee gut zusammen.</div>
<h3>Wie sicherte der König seine Macht?</h3>
<table class="t"><tr><td><b>Mittel</b></td><td><b>Bedeutung</b></td></tr>${ABS.map(([m, b]) => `<tr><td>${m}</td><td>${b}</td></tr>`).join('')}</table>
<p>Der König entmachtete die alten Eliten: Die <b>Generalstände</b> (Versammlung der Stände) wurden in Frankreich ab 1614 nicht mehr einberufen. Der Adel verlor politischen Einfluss, behielt aber Vorrechte und wurde mit Ämtern und Festen an den Hof gebunden. Herrscher dachten <b>dynastisch</b>: Macht und Land sollten in der eigenen Familie bleiben und durch Heiraten und Erbschaften wachsen – Erbfolgekriege waren die Folge.</p>
<h3>Versailles: Schloss und Hof</h3>
<p>Ludwig XIV. (König 1643–1715) ließ bei Paris das riesige <b>Barockschloss Versailles</b> bauen; ab 1682 lebte der Hof dort, zeitweise mehrere tausend Menschen. Der Tagesablauf des Königs folgte einem strengen <b>Zeremoniell</b>: Schon beim Aufstehen (<i>lever</i>) und Zubettgehen durften Adlige zuschauen und helfen – eine große Ehre. Wer dem König nahe war, hatte Einfluss. Alles in Versailles war <b>Selbstdarstellung</b>:</p>
<table class="t"><tr><td><b>Symbol</b></td><td><b>Bedeutung</b></td></tr>${SYM.map(([s, b]) => `<tr><td>${s}</td><td>${b}</td></tr>`).join('')}</table>
<p>Auch <b>Herrscherporträts</b> dienten der Propaganda. Das berühmte Bild Ludwigs XIV. von Hyacinthe Rigaud (1701) zeigt ihn im Krönungsmantel mit Hermelin und Lilien, mit Zepter, Krone und Schwert, in stolzer Haltung mit vorgestrecktem Bein. So beschreibst du ein Herrscherbild: Haltung, Kleidung, Herrschaftszeichen, Hintergrund – und dann: Was soll der Betrachter über den Herrscher denken? Viele deutsche Fürsten ahmten Versailles nach, etwa mit Schlössern in Potsdam (Sanssouci), Dresden, Würzburg – in Sachsen-Anhalt etwa das Schloss in <b>Dessau-Oranienbaum</b> und das <b>Gartenreich Dessau-Wörlitz</b> (schon im Geist der Aufklärung).</p>
<h3>Merkantilismus und Manufakturen</h3>
<p>Schloss, Hof und das stehende Heer kosteten riesige Summen. Ludwigs Finanzminister <b>Jean-Baptiste Colbert</b> entwickelte dafür den <b>Merkantilismus</b>:</p>
<table class="t"><tr><td><b>Maßnahme</b></td><td><b>Ziel</b></td></tr>${MERK.map(([m, z]) => `<tr><td>${m}</td><td>${z}</td></tr>`).join('')}</table>
<p>In <b>Manufakturen</b> stellten viele Arbeiter in <b>Arbeitsteilung</b> Waren wie Spiegel, Porzellan, Seide oder Tapeten her. Jeder machte nur einen Arbeitsschritt – so ging es schneller und billiger. Maschinen gab es noch kaum. Die Bauern trugen die Hauptlast der Steuern, während Adel und Geistlichkeit kaum Steuern zahlten.</p>
<h3>Brandenburg-Preußen</h3>
<p>Auch in Deutschland herrschten Fürsten absolutistisch. Brandenburg-Preußen holte mit dem <b>Edikt von Potsdam</b> (1685) etwa 20 000 <b>Hugenotten</b> (in Frankreich verfolgte Protestanten) ins Land – auch nach Magdeburg und Halle. Sie brachten Handwerk und Wissen mit. Der „Soldatenkönig“ Friedrich Wilhelm I. baute ein riesiges Heer auf; sein Sohn <b>Friedrich II.</b> nannte sich „ersten Diener des Staates“ (aufgeklärter Absolutismus), führte aber auch Kriege um Schlesien.</p>
<div class="fehl"><b>Typische Fehler:</b> Absolutismus bedeutet nicht, dass der König alles allein tun konnte – er brauchte Beamte, Adel und Geld; Manufakturen sind keine Fabriken mit Maschinen; „Der Staat bin ich“ ist nicht sicher belegt.</div>`,
gens: {
1: [
() => { const [m, b] = pick(ABS); return CH(`Welcher Begriff ist gemeint: <b>${b}</b>?`, m, ABS.map(x => x[0])); },
() => { const [m, z] = pick(MERK); return CH(`Welches Ziel verfolgte die merkantilistische Maßnahme <b>${m}</b>?`, z, MERK.map(x => x[1])); },
() => { const [s, b] = pick(SYM); return CH(`Was sollte in Versailles <b>${s}</b> ausdrücken?`, b, SYM.map(x => x[1])); },
() => { const [j, e] = pick(LUD); return CH(`Wann geschah: <b>${e}</b>?`, String(j), LUD.map(x => String(x[0]))); },
PW([
  ['Wie nannte sich Ludwig XIV.?', ['Sonnenkönig'], ''],
  ['Wie heißt das Schloss Ludwigs XIV. bei Paris?', ['Versailles'], ''],
  ['Wie heißt eine Großwerkstatt mit Arbeitsteilung, aber ohne Maschinen?', ['Manufaktur'], ''],
  ['Wie heißt die Wirtschaftspolitik, die möglichst viel ausführen und wenig einführen will?', ['Merkantilismus'], ''],
  ['Wie hießen die verfolgten französischen Protestanten, die nach Brandenburg kamen?', ['Hugenotten', 'Hugenotte'], ''],
  ['Wie heißen strenge, feste Regeln für Abläufe am Hof?', ['Zeremoniell'], ''],
]),
() => CH('Welcher Satz fasst die Idee des Absolutismus zusammen?', '„Der Staat bin ich.“', ['„Alle Menschen sind gleich.“', '„Freiheit, Gleichheit, Brüderlichkeit.“', '„Wessen Land, dessen Religion.“'], 'Er wird Ludwig XIV. zugeschrieben.'),
],
2: [
PK([
  ['Warum holte Ludwig XIV. den Adel an seinen Hof?', 'Dort war der Adel beschäftigt, unter Aufsicht und abhängig von der Gunst des Königs – er konnte keine Macht gegen ihn aufbauen', ['Weil der Adel kein Zuhause hatte', 'Weil der König einsam war', 'Weil der Adel Steuern verwaltete']],
  ['Warum brauchte der absolutistische Staat den Merkantilismus?', 'Hof, Schlösser, Beamte und stehendes Heer kosteten viel Geld, das durch Ausfuhr ins Land kommen sollte', ['Weil die Bauern reich werden sollten', 'Weil es keine Steuern gab', 'Um die Kolonien zu befreien']],
  ['Warum nahm Brandenburg-Preußen die Hugenotten auf?', 'Das Land war nach dem Dreißigjährigen Krieg entvölkert; man brauchte Menschen und ihr Können (Peuplierung)', ['Weil sie katholisch waren', 'Weil Frankreich es verlangte', 'Weil sie viel Gold mitbrachten']],
  ['Warum war das stehende Heer für den König so wichtig?', 'Es gehorchte nur ihm, sicherte seine Macht nach innen und außen und war jederzeit einsatzbereit', ['Weil es nichts kostete', 'Weil Adlige es führten und gegen den König einsetzten', 'Weil es nur im Krieg existierte']],
  ['Warum arbeiteten Manufakturen schneller als Handwerksbetriebe?', 'Durch Arbeitsteilung: Jeder Arbeiter führte immer denselben Schritt aus', ['Weil sie Dampfmaschinen hatten', 'Weil dort Kinder schneller arbeiteten', 'Weil sie weniger Arbeiter hatten']],
], 'Denke an Macht, Geld und Abhängigkeit.'),
() => { const s = shuffle(LUD).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Zwischen 1643 und 1740.'); },
() => { const n = pick([10, 18]), a = pick([8, 10]), p = pick([4800, 4000]); return T(`In einer Stecknadel-Manufaktur stellen ${a} Arbeiter mit Arbeitsteilung zusammen ${N(p * a)} Nadeln am Tag her. Ein einzelner Handwerker ohne Arbeitsteilung schafft etwa 20 Nadeln am Tag. Wie viele Nadeln schafft ein Manufakturarbeiter im Schnitt, und wie viel Mal so viel ist das?`, [A.num(p, { l: 'Nadeln je Arbeiter' }), A.num(p / 20, { l: 'mal so viel' })], `${N(p * a)} : ${a} = <b>${N(p)}</b> Nadeln je Arbeiter<br>${N(p)} : 20 = <b>${p / 20}-mal</b> so viel`, 'Erst durch die Zahl der Arbeiter teilen.'); },
() => { const r = pick([1643, 1661]), e = 1715; return T(`Ludwig XIV. war von ${r === 1643 ? '1643 (als Kind)' : '1661 (selbstständig)'} bis 1715 König. Wie viele Jahre regierte er ${r === 1643 ? 'insgesamt' : 'selbst'}?`, [A.num(e - r, { u: 'Jahre' })], `1715 − ${r} = <b>${e - r} Jahre</b>${r === 1643 ? ' – eine der längsten Regierungszeiten der europäischen Geschichte' : ''}`, 'Ende minus Anfang.'); },
],
3: [
PK([
  ['Das Porträt Ludwigs XIV. von Rigaud zeigt ihn mit 63 Jahren mit jugendlich wirkenden Beinen in Seidenstrümpfen. Was verrät das über das Bild als Quelle?', 'Es ist Propaganda: Es zeigt nicht, wie der König wirklich aussah, sondern wie er gesehen werden wollte – kraftvoll, würdig, mächtig', ['Ludwig war mit 63 noch jung', 'Das Bild ist eine Fotografie', 'Rigaud konnte nicht malen']],
  ['Ein Minister schreibt: „Der Reichtum eines Staates besteht in der Menge des Geldes, das er besitzt.“ Welche Politik leitet sich daraus ab?', 'Merkantilismus: Ausfuhr fördern, Einfuhr von Fertigwaren durch Zölle bremsen, eigene Manufakturen gründen', ['Freihandel ohne Zölle', 'Abschaffung des Geldes', 'Einfuhr möglichst vieler Fertigwaren']],
  ['Welche Gruppe zahlte in Frankreich die Kosten von Versailles vor allem?', 'die Bauern und Bürger des Dritten Standes durch hohe Steuern und Abgaben', ['der Adel', 'die Geistlichkeit', 'die Nachbarländer']],
  ['War der Absolutismus wirklich „absolut“? Welches Argument spricht dagegen?', 'Der König war auf Beamte, Adel, Steuern und die Kirche angewiesen; in den Provinzen galten oft alte Rechte weiter', ['Der König hatte gar keine Macht', 'Es gab ein Parlament mit allen Rechten', 'Die Bauern wählten den König']],
], 'Selbstdarstellung und Wirklichkeit unterscheiden.'),
() => { const ev = [[1555, 'Augsburger Religionsfriede'], [1618, 'Beginn des Dreißigjährigen Krieges'], [1648, 'Westfälischer Friede'], [1682, 'Hof zieht nach Versailles'], [1685, 'Edikt von Potsdam'], [1701, 'Preußen wird Königreich'], [1740, 'Friedrich II. wird König']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Zwischen 1550 und 1750.'); },
() => { const e = pick([[60, 6], [75, 6], [50, 5]]); return T(`Die französische Staatskasse nahm in einem Jahr etwa ${e[0]} Millionen Livres ein. Der Bau und Unterhalt von Versailles kostete in diesem Jahr etwa ${e[1]} Millionen. Wie viel Prozent der Einnahmen sind das?`, [A.num(e[1] / e[0] * 100, { u: '%', tol: .5 })], `${e[1]} : ${e[0]} · 100 = <b>${N(round2(e[1] / e[0] * 100))} %</b>`, 'Teil durch Ganzes, mal 100.'); },
],
} });
function round2(x) { return Math.round(x * 10) / 10; }

/* ===================== Französische Revolution ===================== */
const STAE = [['Erster Stand', 'Geistlichkeit (Klerus), etwa 0,5 % der Bevölkerung, kaum Steuern, eigener Grundbesitz'], ['Zweiter Stand', 'Adel, etwa 1,5 %, kaum Steuern, hohe Ämter in Heer und Verwaltung'], ['Dritter Stand', 'Bürger, Handwerker, Bauern und Arbeiter, etwa 98 %, trugen fast alle Steuern']];
const AUFK = [['John Locke', 'Jeder Mensch hat natürliche Rechte auf Leben, Freiheit und Eigentum'], ['Montesquieu', 'Gewaltenteilung: Gesetzgebung, Ausführung und Rechtsprechung in verschiedenen Händen'], ['Rousseau', 'Die Herrschaft muss vom Willen des Volkes ausgehen (Volkssouveränität)'], ['Voltaire', 'Toleranz, Meinungsfreiheit, Kritik an der Macht der Kirche'], ['Immanuel Kant', '„Habe Mut, dich deines eigenen Verstandes zu bedienen!“']];
const GEW = [['Legislative', 'gesetzgebende Gewalt (Parlament)'], ['Exekutive', 'ausführende Gewalt (Regierung, Verwaltung)'], ['Judikative', 'rechtsprechende Gewalt (unabhängige Gerichte)']];
const REV = [[1789.05, '5. Mai 1789: Die Generalstände treten in Versailles zusammen'], [1789.17, '17. Juni 1789: Der Dritte Stand erklärt sich zur Nationalversammlung'], [1789.2, '20. Juni 1789: Ballhausschwur'], [1789.7, '14. Juli 1789: Sturm auf die Bastille'], [1789.8, '26. August 1789: Erklärung der Menschen- und Bürgerrechte'], [1791, '1791: Frankreich erhält eine Verfassung (konstitutionelle Monarchie)'], [1792, '1792: Frankreich wird Republik'], [1793, '1793: Hinrichtung Ludwigs XVI.; Schreckensherrschaft der Jakobiner beginnt'], [1794, '1794: Sturz und Hinrichtung Robespierres'], [1799, '1799: Napoleon Bonaparte übernimmt die Macht']];

MODS.push({ id: 'revolution', grade: '7/8', short: 'Französische Revolution', title: 'Aufklärung und Französische Revolution', area: 'Revolutionen', ks: 'Die Französische Revolution als Bruch mit der Ständegesellschaft erklären', needs: ['absolutismus'],
sum: `
<h3>Die Aufklärung</h3>
<p>Im 18. Jahrhundert stellten Gelehrte die alte Ordnung in Frage. Sie wollten die Welt mit der <b>Vernunft</b> verstehen, nicht durch Tradition oder kirchliche Lehre. Diese Bewegung heißt <b>Aufklärung</b>.</p>
<table class="t"><tr><td><b>Denker</b></td><td><b>Idee</b></td></tr>${AUFK.map(([d, i]) => `<tr><td>${d}</td><td>${i}</td></tr>`).join('')}</table>
<div class="merk"><b>Gewaltenteilung</b> nach Montesquieu: Die Staatsgewalt wird auf drei voneinander unabhängige Gewalten verteilt, damit niemand seine Macht missbrauchen kann. Das ist bis heute die Grundlage unserer Demokratie.</div>
<table class="t"><tr><td><b>Gewalt</b></td><td><b>Aufgabe</b></td></tr>${GEW.map(([g, a]) => `<tr><td>${g}</td><td>${a}</td></tr>`).join('')}</table>
<p>Die Ideen der Aufklärung wirkten zuerst in <b>Nordamerika</b>: Die 13 Kolonien erklärten sich 1776 von England unabhängig und beriefen sich auf die Menschenrechte.</p>
<h3>Frankreich vor der Revolution</h3>
<p>Frankreich war eine <b>Ständegesellschaft</b>:</p>
<table class="t"><tr><td><b>Stand</b></td><td><b>Wer und welche Lage</b></td></tr>${STAE.map(([s, w]) => `<tr><td>${s}</td><td>${w}</td></tr>`).join('')}</table>
<p>Der Staat war hoch verschuldet (Kriege, Hof, Unterstützung der Amerikaner). Missernten ließen 1788 die Brotpreise stark steigen; viele hungerten. Das reiche Bürgertum hatte Geld und Bildung, aber keine politischen Rechte. Um neue Steuern zu beschließen, rief König <b>Ludwig XVI.</b> 1789 die <b>Generalstände</b> ein – zum ersten Mal seit 1614.</p>
<h3>1789: Die Revolution beginnt</h3>
<table class="t"><tr><td><b>Datum</b></td><td><b>Ereignis</b></td></tr>${REV.map(([, e]) => `<tr><td colspan="2">${e}</td></tr>`).join('')}</table>
<p>In den Generalständen sollte nach Ständen abgestimmt werden (jeder Stand eine Stimme) – so konnten Klerus und Adel den Dritten Stand immer überstimmen. Der Dritte Stand verlangte Abstimmung nach Köpfen, erklärte sich zur <b>Nationalversammlung</b> und schwor im Ballhaus, nicht auseinanderzugehen, bis Frankreich eine Verfassung hat (<b>Ballhausschwur</b>). Am <b>14. Juli 1789</b> stürmten Pariser die <b>Bastille</b>, ein Gefängnis und Symbol der Willkür – heute Nationalfeiertag. In der Nacht des 4. August wurden die <b>Vorrechte des Adels</b> abgeschafft.</p>
<h3>Menschen- und Bürgerrechte, Verfassung</h3>
<p>Am 26. August 1789 verkündete die Nationalversammlung die <b>Erklärung der Menschen- und Bürgerrechte</b>: Alle Menschen sind frei und gleich an Rechten geboren; dazu gehören Freiheit, Eigentum, Sicherheit, Widerstand gegen Unterdrückung, Meinungs- und Religionsfreiheit. Die Herrschaft geht vom Volk aus. Die Verfassung von 1791 brachte <b>Gewaltenteilung</b>, <b>Rechtsgleichheit</b> und die Einschränkung der Königsmacht (konstitutionelle Monarchie); Kirchengüter wurden verstaatlicht – ein Schritt zur <b>Trennung von Staat und Kirche</b>. Aber: Frauen erhielten keine politischen Rechte. <b>Olympe de Gouges</b> forderte 1791 in einer „Erklärung der Rechte der Frau und Bürgerin“ Gleichberechtigung; 1793 wurde sie hingerichtet. Wählen durften zunächst nur Männer, die genug Steuern zahlten.</p>
<h3>Radikalisierung und Schreckensherrschaft</h3>
<p>Der König versuchte 1791 zu fliehen und wurde gefasst. Österreich und Preußen führten Krieg gegen das revolutionäre Frankreich. 1792 wurde Frankreich <b>Republik</b>, 1793 wurde Ludwig XVI. mit der <b>Guillotine</b> hingerichtet. Die radikalen <b>Jakobiner</b> unter <b>Robespierre</b> errichteten eine <b>Schreckensherrschaft</b> (Terreur): Wer als Feind der Revolution galt, wurde verhaftet; etwa 17 000 Menschen wurden zum Tod verurteilt, viele weitere starben in Gefängnissen und Bürgerkriegskämpfen. 1794 wurde Robespierre selbst gestürzt und hingerichtet. 1799 übernahm der General <b>Napoleon Bonaparte</b> die Macht.</p>
<p>Die Losung der Revolution „<b>Freiheit, Gleichheit, Brüderlichkeit</b>“ und die Menschenrechte wirken bis heute; die Revolution zeigt aber auch, wie Freiheit in Gewalt umschlagen kann.</p>
<div class="fehl"><b>Typische Fehler:</b> In der Bastille saßen 1789 nur sieben Gefangene – wichtig war ihr Symbolwert; die Revolution brachte nicht sofort Gleichheit für alle (Frauen, Arme und Sklaven in den Kolonien blieben zunächst ausgeschlossen); Legislative und Exekutive nicht verwechseln: Gesetze machen – Gesetze ausführen.</div>`,
gens: {
1: [
() => { const [s, w] = pick(STAE); return CH(`Welcher Stand ist gemeint: <b>${w}</b>?`, s, STAE.map(x => x[0])); },
() => { const [d, i] = pick(AUFK); return CH(`Welcher Aufklärer vertrat diese Idee: <b>${i}</b>?`, d, AUFK.map(x => x[0])); },
() => { const [g, a] = pick(GEW); return CH(`Welche Gewalt ist gemeint: <b>${a}</b>?`, g, GEW.map(x => x[0])); },
() => { const e = pick(REV); const m = e[1].split(': '); return CH(`Wann geschah: <b>${m.slice(1).join(': ')}</b>?`, m[0], REV.map(x => x[1].split(': ')[0])); },
PW([
  ['Welches Pariser Gefängnis wurde am 14. Juli 1789 gestürmt?', ['Bastille'], ''],
  ['Wie heißt die Bewegung, die die Welt mit der Vernunft verstehen wollte?', ['Aufklärung'], ''],
  ['Wie hieß der König von Frankreich zur Zeit der Revolution?', ['Ludwig XVI.', 'Ludwig XVI', 'Ludwig der Sechzehnte'], ''],
  ['Wie heißt die radikale Gruppe um Robespierre?', ['Jakobiner'], ''],
  ['Wie heißt der Schwur des Dritten Standes vom 20. Juni 1789?', ['Ballhausschwur'], ''],
  ['Wie heißt die Aufteilung der Staatsmacht auf drei Gewalten?', ['Gewaltenteilung'], ''],
]),
() => CH('Wie lautete die Losung der Französischen Revolution?', 'Freiheit, Gleichheit, Brüderlichkeit', ['Einigkeit und Recht und Freiheit', 'Ora et labora', 'Brot und Spiele', 'Der Staat bin ich']),
],
2: [
PK([
  ['Warum forderte der Dritte Stand die Abstimmung nach Köpfen statt nach Ständen?', 'Nach Ständen hätten Klerus und Adel ihn immer 2 : 1 überstimmt, obwohl er fast die ganze Bevölkerung vertrat', ['Weil er weniger Abgeordnete hatte', 'Weil der König es verlangte', 'Weil Köpfe leichter zu zählen sind']],
  ['Warum rief Ludwig XVI. 1789 die Generalstände ein?', 'Der Staat war bankrott; neue Steuern sollten beschlossen werden', ['Um eine Republik zu gründen', 'Um den Adel abzuschaffen', 'Weil er abdanken wollte']],
  ['Warum wurde der Sturm auf die Bastille zum Symbol der Revolution?', 'Die Bastille stand für die Willkür des absolutistischen Königs; ihr Fall zeigte, dass das Volk die alte Macht stürzen konnte', ['Weil dort viele tausend Gefangene befreit wurden', 'Weil der König dort wohnte', 'Weil dort Gold lag']],
  ['Warum ist die Gewaltenteilung ein Schutz vor Machtmissbrauch?', 'Die drei Gewalten kontrollieren sich gegenseitig; niemand kann allein Gesetze machen, ausführen und darüber urteilen', ['Weil dann der König mehr Macht hat', 'Weil es dann keine Gesetze gibt', 'Weil Gerichte die Regierung wählen']],
  ['Warum war die Erklärung der Menschenrechte 1789 nur ein erster Schritt?', 'Frauen, Besitzlose und versklavte Menschen in den Kolonien erhielten zunächst nicht die gleichen Rechte', ['Weil sie nur für Adlige galt', 'Weil sie nie veröffentlicht wurde', 'Weil sie nur ein Jahr galt']],
], 'Denke an Ständegesellschaft, Rechte und Macht.'),
() => { const s = shuffle(REV).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse der Französischen Revolution in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), s.map(e => e[1]).join(' → '), 'Generalstände – Nationalversammlung – Bastille – Menschenrechte – Republik – Terreur – Napoleon.'); },
() => { const st = pick([[300, 300, 600], [291, 270, 578]]); return T(`In den Generalständen 1789 saßen ${st[0]} Abgeordnete des Ersten, ${st[1]} des Zweiten und ${st[2]} des Dritten Standes. Wie viele Stimmen hätte der Dritte Stand bei Abstimmung <b>nach Köpfen</b>, wie viele die beiden ersten Stände zusammen?`, [A.num(st[2], { l: 'Dritter Stand' }), A.num(st[0] + st[1], { l: 'Erster und Zweiter Stand' })], `Nach Köpfen: Dritter Stand <b>${st[2]}</b>, Erster und Zweiter zusammen <b>${st[0] + st[1]}</b>.${st[2] > st[0] + st[1] ? ' Der Dritte Stand hätte die Mehrheit.' : ' Fast ein Gleichstand – mit Unterstützern aus den anderen Ständen hätte der Dritte Stand gewonnen.'} Nach Ständen dagegen: 2 : 1 gegen ihn.`, 'Zusammenzählen.'); },
() => { const p = pick([[98, 26], [98, 28]]); return T(`Frankreich hatte 1789 etwa ${p[1]} Millionen Einwohner; ${p[0]} % gehörten zum Dritten Stand. Wie viele Millionen Menschen waren das? (eine Nachkommastelle)`, [A.num(Math.round(p[1] * p[0] / 10) / 10, { u: 'Mio.', tol: .1 })], `${p[1]} · 0,98 ≈ <b>${N(Math.round(p[1] * p[0] / 10) / 10)} Millionen</b> – und nur etwa ${N(Math.round(p[1] * 2 / 10) / 10)} Millionen in Klerus und Adel`, '98 % = 0,98.'); },
],
3: [
PK([
  ['Robespierre sagte: „Der Terror ist nichts anderes als die schnelle, strenge, unbeugsame Gerechtigkeit.“ Wie beurteilst du diese Aussage?', 'Er rechtfertigt Gewalt und Hinrichtungen ohne faire Verfahren als „Gerechtigkeit“ – das widerspricht den Menschenrechten, auf die sich die Revolution berief', ['Er hat recht, Terror ist immer gerecht', 'Die Aussage ist neutral', 'Robespierre war gegen die Revolution']],
  ['Olympe de Gouges schrieb: „Die Frau wird frei geboren und bleibt dem Mann an Rechten gleich.“ Warum ist dieser Satz eine Kritik an der Revolution?', 'Er zeigt, dass die Erklärung von 1789 mit „Mensch“ eigentlich nur Männer meinte; Frauen blieben ohne politische Rechte', ['Weil Frauen schon alle Rechte hatten', 'Weil sie gegen die Menschenrechte war', 'Weil sie den König zurückwollte']],
  ['Eine Karikatur von 1789 zeigt einen Bauern, der einen Geistlichen und einen Adligen auf dem Rücken trägt. Was ist die Botschaft?', 'Der Dritte Stand trägt die Last der Steuern für die privilegierten Stände', ['Bauern waren besonders stark', 'Adel und Klerus halfen den Bauern', 'Die Stände spielten zusammen']],
  ['War die Französische Revolution ein „Bruch mit der Ständegesellschaft“? Welches Argument stützt das am stärksten?', 'Vorrechte von Adel und Klerus wurden abgeschafft, Rechtsgleichheit und Volkssouveränität erklärt', ['Der König blieb für immer an der Macht', 'Der Adel bekam mehr Rechte', 'Es änderte sich nichts']],
], 'Quellen beurteilen: Was wird behauptet, was ist die Wirklichkeit?'),
() => { const ev = [[1648, 'Westfälischer Friede'], [1685, 'Edikt von Potsdam'], [1776, 'Unabhängigkeitserklärung der USA'], [1789, 'Sturm auf die Bastille'], [1791, 'erste französische Verfassung'], [1793, 'Hinrichtung Ludwigs XVI.'], [1799, 'Napoleon übernimmt die Macht']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Zwischen 1648 und 1800.'); },
() => { const ps = shuffle([['Legislative', 'Nationalversammlung beschließt Gesetze'], ['Exekutive', 'König und Minister führen die Gesetze aus'], ['Judikative', 'gewählte Richter urteilen unabhängig']]);
  return T('Verfassung von 1791: Ordne jeder Gewalt zu, wer sie ausübt.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Gesetze machen – ausführen – urteilen.'); },
],
} });
}
