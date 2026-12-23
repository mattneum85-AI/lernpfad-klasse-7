// Geschichte – Fundament Schuljahrgänge 5/6: Quellen und Zeitrechnung, Frühgeschichte, Ägypten, Athen und Rom, Dreiteilung der Mittelmeerwelt und Ottonen, Leben im Mittelalter
// Grundlage: Fachlehrplan Geschichte Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 5/6
// Gemeinsame Helfer für alle Geschichts-Dateien stehen in LP.GES (Jahreszahlen, Zeitstrahl, Jahrhunderte).
{
const { R, pick, shuffle, N, A, round } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const uniq = a => [...new Set(a)];
const CH = (q, r, w, ex, hint, fg) => { const o = shuffle([r, ...shuffle(uniq(w).filter(x => x !== r)).slice(0, 3)]); return T(q, A.ch(o, o.indexOf(r)), `<b>${r}</b>${ex ? '<br>' + ex : ''}`, hint, fg); };
const WD = (q, w, ex, hint, fg) => T(q, [A.word(w)], `<b>${[].concat(w)[0]}</b>${ex ? '<br>' + ex : ''}`, hint, fg);
const PK = (pool, hint) => () => { const [q, r, w, ex, h] = pick(pool); return CH(q, r, w, ex, h || hint); };
const PW = (pool, hint) => () => { const [q, w, ex, h] = pick(pool); return WD(q, w, ex, h || hint); };
// Jahreszahlen: negative Zahlen = v. Chr.
const Y = y => y < 0 ? `${N(-y)} v. Chr.` : `${y}`;
const YN = y => y < 0 ? `${N(-y)} v. Chr.` : `${y} n. Chr.`;
const JH = y => Math.ceil(Math.abs(y) / 100); // Jahrhundert (ohne Jahr 0)
const JHT = y => `${JH(y)}. Jahrhundert${y < 0 ? ' v. Chr.' : ''}`;
// Ordnet eine Liste [Jahr, Ereignis] chronologisch und baut die Lösung
const tlSol = s => s.map(e => `${Y(e[0])}: ${e[1]}`).join(' → ');
LP.GES = { T, CH, WD, PK, PW, Y, YN, JH, JHT, tlSol, uniq };
const MODS = LP.MODS;

/* ===================== Geschichte erforschen: Quellen und Zeit ===================== */
const QART = [['ein Faustkeil aus Feuerstein', 'Sachquelle'], ['eine römische Münze', 'Sachquelle'], ['ein Spielzeug deiner Großeltern', 'Sachquelle'], ['eine mittelalterliche Burgruine', 'Sachquelle'], ['ein Brief aus dem Jahr 1850', 'Schriftquelle'], ['eine Urkunde Ottos des Großen', 'Schriftquelle'], ['eine Inschrift auf einem Grabstein', 'Schriftquelle'], ['ein Tagebuch', 'Schriftquelle'], ['eine Höhlenmalerei', 'Bildquelle'], ['ein altes Familienfoto', 'Bildquelle'], ['ein Gemälde eines Königs', 'Bildquelle'], ['eine Tonaufnahme einer Rede', 'mündliche Quelle (Tonquelle)'], ['das Interview mit einer Zeitzeugin', 'mündliche Quelle (Tonquelle)']];
const QD = [['ein Brief eines Soldaten von 1813', 'Quelle'], ['ein Faustkeil im Museum', 'Quelle'], ['eine Urkunde von 965', 'Quelle'], ['ein Foto von 1989', 'Quelle'], ['der Text im Geschichtsbuch', 'Darstellung'], ['eine Rekonstruktionszeichnung eines Steinzeitdorfes', 'Darstellung'], ['ein Spielfilm über die Römer', 'Darstellung'], ['ein heutiges Sachbuch über Ägypten', 'Darstellung'], ['ein Modell einer Burg im Museum', 'Darstellung']];
const EPO = [['Ur- und Frühgeschichte', 'bis etwa 3000 v. Chr. (in Mitteleuropa länger)'], ['Antike', 'etwa 3000 v. Chr. bis 500 n. Chr.'], ['Mittelalter', 'etwa 500 bis 1500'], ['Neuzeit', 'seit etwa 1500']];

MODS.push({ id: 'quellen', grade: '5/6', short: 'Quellen und Zeit', title: 'Geschichte erforschen: Quellen, Zeitrechnung, Museen', area: 'Methoden', ks: 'Erstes Fachpraktikum: Gegenständliche Quellen aus der Lebenswelt untersuchen', needs: [],
sum: `
<h3>Woher wissen wir etwas über die Vergangenheit?</h3>
<p>Geschichte ist das, was Menschen früher erlebt und getan haben – und das, was wir heute darüber herausfinden. Dafür brauchen wir <b>Quellen</b>: alles, was aus der Vergangenheit übrig geblieben ist.</p>
<table class="t"><tr><td><b>Quellenart</b></td><td><b>Beispiele</b></td></tr>
<tr><td>Sachquellen (gegenständliche Quellen)</td><td>Werkzeuge, Münzen, Kleidung, Spielzeug, Gebäude, Knochen</td></tr>
<tr><td>Schriftquellen</td><td>Briefe, Urkunden, Tagebücher, Inschriften, Zeitungen, Gesetze</td></tr>
<tr><td>Bildquellen</td><td>Höhlenmalereien, Gemälde, Fotos, Karikaturen, Spottbilder</td></tr>
<tr><td>mündliche Quellen und Tonquellen</td><td>Erzählungen von Zeitzeugen, Lieder, Tonaufnahmen</td></tr></table>
<div class="merk">Eine <b>Quelle</b> stammt <b>aus der Zeit</b>, um die es geht. Eine <b>Darstellung</b> wurde <b>später</b> über diese Zeit verfasst – zum Beispiel der Text im Schulbuch, eine Rekonstruktionszeichnung, ein Sachbuch oder ein Film. Darstellungen beruhen auf Quellen, enthalten aber auch Vermutungen und Deutungen.</div>
<h3>Eine Sachquelle untersuchen</h3>
<p>So gehst du vor: 1. <b>Beschreiben</b>: Aussehen, Material, Größe, Gewicht, Zustand. 2. <b>Einordnen</b>: Wie alt ist der Gegenstand, woher stammt er, wem gehörte er? 3. <b>Deuten</b>: Wofür wurde er benutzt? Was verrät er über das Leben der Menschen damals? Und wie wird er heute verwendet oder aufbewahrt? 4. <b>Beurteilen</b>: Was kann die Quelle uns sagen – und was nicht? Ein einzelner Gegenstand zeigt immer nur einen kleinen Ausschnitt.</p>
<h3>Zeitrechnung und Zeitstrahl</h3>
<p>Wir zählen die Jahre ab der Geburt von Jesus Christus: <b>vor Christus (v. Chr.)</b> und <b>nach Christus (n. Chr.)</b>. Ein Jahr 0 gibt es nicht – auf 1 v. Chr. folgt 1 n. Chr. Jahre vor Christus zählen <b>rückwärts</b>: 500 v. Chr. liegt vor 200 v. Chr. Andere Kulturen zählen anders: Die jüdische Zeitrechnung beginnt mit der Erschaffung der Welt nach biblischer Überlieferung, die islamische mit der Auswanderung Mohammeds nach Medina (622 n. Chr.).</p>
<div class="merk"><b>Jahrhunderte:</b> Das 1. Jahrhundert umfasst die Jahre 1 bis 100, das 20. Jahrhundert die Jahre 1901 bis 2000. Faustregel: Die Hunderterstelle plus 1 – das Jahr 1517 liegt im <b>16.</b> Jahrhundert, das Jahr 962 im <b>10.</b> Jahrhundert. Ein <b>Jahrtausend</b> sind 1 000 Jahre.</div>
<p>Auf einem <b>Zeitstrahl</b> ordnet man Ereignisse nach <b>vorher – nachher – gleichzeitig</b>. Wichtig: gleiche Abstände für gleiche Zeitspannen. Große Zeiträume teilt man in <b>Epochen</b>:</p>
<table class="t"><tr><td><b>Epoche</b></td><td><b>Zeitraum (ungefähr)</b></td></tr>${EPO.map(([e, z]) => `<tr><td>${e}</td><td>${z}</td></tr>`).join('')}</table>
<h3>Archäologie und Museen</h3>
<p><b>Archäologen</b> suchen und erforschen Spuren im Boden. Bei einer Ausgrabung wird Schicht für Schicht abgetragen; was <b>tiefer</b> liegt, ist meist <b>älter</b>. Jeder Fund wird vermessen, fotografiert und beschrieben. Das Alter bestimmt man zum Beispiel mit der <b>Radiokarbonmethode</b> (Zerfall von Kohlenstoff in Knochen, Holz) oder mit <b>Baumringen</b>. Funde kommen ins <b>Museum</b>: Dort werden sie erforscht, sicher aufbewahrt und ausgestellt. In Sachsen-Anhalt zeigt das <b>Landesmuseum für Vorgeschichte in Halle</b> zum Beispiel die Himmelsscheibe von Nebra.</p>
<div class="fehl"><b>Typische Fehler:</b> Das Jahr 1900 gehört noch zum 19. Jahrhundert; 300 v. Chr. ist früher als 100 v. Chr.; ein Schulbuchtext ist keine Quelle, sondern eine Darstellung; ein Foto ist eine Bildquelle, auch wenn es „nur“ die Großeltern zeigt.</div>`,
gens: {
1: [
() => { const [d, a] = pick(QART); return CH(`Welche Quellenart ist <b>${d}</b>?`, a, ['Sachquelle', 'Schriftquelle', 'Bildquelle', 'mündliche Quelle (Tonquelle)']); },
() => { const [d, a] = pick(QD); return CH(`Ist <b>${d}</b> eine Quelle oder eine Darstellung?`, a, ['Quelle', 'Darstellung'], a === 'Quelle' ? 'Sie stammt aus der Zeit selbst.' : 'Sie wurde später über diese Zeit gemacht.'); },
() => { const y = R(1, 20) * 100 + pick([-99, -50, -1, 0, 17, 64]), yy = Math.max(1, y); return T(`In welchem Jahrhundert liegt das Jahr <b>${yy}</b>? (Zahl eingeben)`, [A.num(JH(yy))], `${yy} → <b>${JH(yy)}. Jahrhundert</b>${yy % 100 === 0 ? ' (ein volles Hundert gehört noch zum alten Jahrhundert)' : ''}`, 'Hunderterstelle plus 1 – aber volle Hunderter (1900) gehören zum vorigen Jahrhundert.'); },
() => { const [e, z] = pick(EPO); return CH(`Welche Epoche umfasst <b>${z}</b>?`, e, EPO.map(x => x[0])); },
PW([
  ['Wie nennt man alles, was aus der Vergangenheit übrig geblieben ist und uns Auskunft gibt?', ['Quelle', 'Quellen'], ''],
  ['Wie heißt die Wissenschaft, die Spuren der Vergangenheit im Boden ausgräbt und erforscht?', ['Archäologie', 'Archaeologie'], ''],
  ['Wie nennt man einen später verfassten Text oder ein Bild über die Vergangenheit, z. B. im Schulbuch?', ['Darstellung'], ''],
  ['Wie heißt ein großer Zeitabschnitt der Geschichte wie Antike oder Mittelalter?', ['Epoche'], ''],
  ['Wie heißt eine Person, die von Ereignissen erzählt, die sie selbst erlebt hat?', ['Zeitzeuge', 'Zeitzeugin', 'Zeitzeugen'], ''],
]),
() => { const [a, b] = shuffle([R(2, 9) * 100, R(2, 9) * 100 + 50]); return CH(`Was liegt <b>früher</b>: ${a} v. Chr. oder ${b} v. Chr.?`, `${Math.max(a, b)} v. Chr.`, [`${a} v. Chr.`, `${b} v. Chr.`, 'beides gleichzeitig'].filter(x => x !== `${Math.max(a, b)} v. Chr.`).concat([`${Math.min(a, b)} v. Chr.`]), 'Jahre vor Christus zählen rückwärts: Die größere Zahl liegt weiter zurück.'); },
],
2: [
() => { const y = pick([-753, -490, -332, -44, 9, 395, 622, 800, 962, 1347, 1492, 1517, 1648, 1789, 1871]); return CH(`In welchem Jahrhundert liegt das Jahr <b>${Y(y)}</b>?`, JHT(y), [JH(y) - 1, JH(y) + 1, JH(y) + 2].filter(x => x > 0).map(x => `${x}. Jahrhundert${y < 0 ? ' v. Chr.' : ''}`).concat([`${JH(y)}. Jahrhundert${y < 0 ? '' : ' v. Chr.'}`]), '', 'Hunderterstelle plus 1. Bei v. Chr. genauso, nur rückwärts gezählt.'); },
() => { const a = R(10, 19) * 100 + R(0, 99), b = a + R(20, 300); return T(`Wie viele Jahre liegen zwischen ${a} und ${b}?`, [A.num(b - a, { u: 'Jahre' })], `${b} − ${a} = <b>${b - a} Jahre</b>`, 'Späteres Jahr minus früheres Jahr.'); },
() => { const a = R(3, 30) * 100, b = R(1, a / 100 - 1) * 100; return T(`Wie viele Jahre liegen zwischen <b>${a} v. Chr.</b> und <b>${b} v. Chr.</b>?`, [A.num(a - b, { u: 'Jahre' })], `${a} − ${b} = <b>${a - b} Jahre</b> (vor Christus wird rückwärts gezählt)`, 'Beide v. Chr.: größere minus kleinere Zahl.'); },
PK([
  ['Bei einer Ausgrabung findet man eine Tonscherbe in 2 m Tiefe und eine Münze in 0,5 m Tiefe. Was ist vermutlich älter?', 'die Tonscherbe, denn tiefere Schichten sind meist älter', ['die Münze, denn Metall ist älter als Ton', 'beide gleich alt', 'Das kann man nie sagen']],
  ['Warum ist ein einzelnes Spielzeug aus der Kindheit deiner Großeltern nur begrenzt aussagekräftig?', 'Es zeigt nur einen kleinen Ausschnitt; ob alle Kinder damals so spielten, verrät es nicht', ['Weil Spielzeug keine Quelle ist', 'Weil es zu neu ist', 'Weil es aus Plastik ist']],
  ['Warum steht im Schulbuch oft „vermutlich“ oder „wahrscheinlich“?', 'Darstellungen beruhen auf Quellen, die nicht alles verraten; manches muss gedeutet werden', ['Weil die Autoren nichts wissen', 'Weil Quellen immer lügen', 'Weil Geschichte erfunden ist']],
  ['Wozu dienen Museen?', 'Sie bewahren Funde sicher auf, erforschen sie und stellen sie aus', ['Sie verkaufen Funde an Sammler', 'Sie erfinden Geschichten', 'Sie graben nur aus']],
], 'Denke an Quelle, Darstellung und Aussagekraft.'),
() => { const ev = [[-3000, 'Hieroglyphen in Ägypten'], [-776, 'erste Olympische Spiele'], [-753, 'Gründung Roms (Sage)'], [800, 'Kaiserkrönung Karls des Großen'], [1492, 'Kolumbus erreicht Amerika'], [1517, 'Luthers Thesen']], s = shuffle(ev).slice(0, 4).sort((a, b) => a[0] - b[0]);
  return T('Bringe die Ereignisse in die zeitliche Reihenfolge (das früheste zuerst).', A.ord(s.map(e => e[1])), tlSol(s), 'Achte auf v. Chr.: Die größere Zahl ist früher.'); },
],
3: [
() => { const y = pick([-2560, -1600, -776, -480]), heute = 2026, d = -y + heute - 1; return T(`Wie viele Jahre liegt das Jahr <b>${Y(y)}</b> vor dem Jahr ${heute}? (Es gibt kein Jahr 0!)`, [A.num(d, { u: 'Jahre', tol: 1 })], `${N(-y)} Jahre bis Christi Geburt, dann ${heute} Jahre: ${N(-y)} + ${heute} = ${N(-y + heute)}; weil es kein Jahr 0 gibt, genau genommen ein Jahr weniger: <b>${N(d)} Jahre</b>`, 'Über Christi Geburt hinweg: beide Zahlen addieren.'); },
() => { const y = pick([1400, 1520, 1600, 1750, 1810, 1900]); return CH(`Ein Zeitstrahl beginnt bei 1000 und endet bei 2000; 1 cm sind 100 Jahre. Wie viele cm vom Anfang entfernt liegt das Jahr ${y}?`, `${N((y - 1000) / 100)} cm`, [`${N((y - 1000) / 100 + 1)} cm`, `${N((y - 1000) / 10)} cm`, `${N((2000 - y) / 100)} cm`].filter(x => x !== `${N((y - 1000) / 100)} cm`), `(${y} − 1000) : 100 = <b>${N((y - 1000) / 100)} cm</b>`, 'Abstand zum Anfang in Jahren durch 100.'); },
PK([
  ['Ein Händler bietet eine „römische Münze mit der Aufschrift 45 v. Chr.“ an. Warum ist sie sicher gefälscht?', 'Die Römer kannten die Zählung „v. Chr.“ noch nicht – sie entstand erst Jahrhunderte später', ['Weil es 45 v. Chr. kein Geld gab', 'Weil Münzen keine Jahreszahl haben dürfen', 'Weil Rom erst 45 n. Chr. gegründet wurde']],
  ['Ein Zeitzeuge erzählt 2025 von seiner Schulzeit 1955. Was musst du bei dieser Quelle bedenken?', 'Erinnerungen können sich nach so langer Zeit verändern; man sollte sie mit anderen Quellen vergleichen', ['Zeitzeugen sagen immer die Wahrheit', 'Mündliche Quellen sind wertlos', 'Er kann 1955 noch nicht gelebt haben']],
  ['Ein Film über Ritter zeigt Ritter mit Armbanduhren. Was lernst du daraus über Darstellungen?', 'Darstellungen können Fehler enthalten; man muss sie mit Quellen prüfen', ['Ritter hatten Armbanduhren', 'Filme sind Quellen', 'Fehler sind in Filmen verboten']],
], 'Frage: Wer hat das wann gemacht, und was kann es wirklich belegen?'),
() => { const ev = [[-2560, 'Bau der Cheops-Pyramide'], [-1600, 'Himmelsscheibe von Nebra'], [-776, 'erste Olympische Spiele'], [-44, 'Ermordung Caesars'], [9, 'Varusschlacht'], [622, 'Hedschra Mohammeds'], [962, 'Kaiserkrönung Ottos I.']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Bringe die Ereignisse in die zeitliche Reihenfolge (das früheste zuerst).', A.ord(s.map(e => e[1])), tlSol(s), 'Vor Christus: größere Zahl = früher.'); },
],
} });

/* ===================== Frühgeschichte ===================== */
const STZ = [['Altsteinzeit', 'Jäger und Sammler, Faustkeil, Feuer, Höhlenmalerei, Leben in Zelten und Höhlen, umherziehend'], ['Jungsteinzeit', 'Ackerbau und Viehzucht, sesshaft in Langhäusern, Tongefäße, geschliffene Steinbeile, Weben'], ['Bronzezeit', 'Werkzeuge und Schmuck aus Bronze (Kupfer und Zinn), Handel über weite Wege, Himmelsscheibe von Nebra'], ['Eisenzeit', 'härtere, billigere Werkzeuge und Waffen aus Eisen, befestigte Siedlungen']];
const NEOL = [['Pflug und Hacke', 'Ackerbau'], ['Getreide wie Emmer und Einkorn', 'Ackerbau'], ['Schaf, Ziege, Rind, Schwein', 'Viehzucht'], ['Langhaus aus Holz und Lehm', 'Sesshaftigkeit'], ['Vorratsgefäße aus gebranntem Ton', 'Vorratshaltung'], ['Webstuhl', 'Kleidung aus Leinen und Wolle']];

MODS.push({ id: 'steinzeit', grade: '5/6', short: 'Frühgeschichte', title: 'Das Leben der Menschen in der Frühgeschichte', area: 'Ur- und Frühgeschichte', ks: 'Das Leben von Menschen in der Frühgeschichte – zeitliche Verläufe darstellen', needs: ['quellen'],
sum: `
<h3>Die Ausbreitung des modernen Menschen</h3>
<p>Der moderne Mensch (<i>Homo sapiens</i>) entstand vor etwa <b>300 000 Jahren in Afrika</b>. Von dort breitete er sich aus: nach Asien, vor etwa <b>45 000 Jahren nach Europa</b>, nach Australien und zuletzt über eine Landbrücke nach Amerika. In Europa lebte er eine Zeit lang <b>gleichzeitig</b> mit dem Neandertaler, der vor etwa 40 000 Jahren ausstarb.</p>
<h3>Die Altsteinzeit</h3>
<p>In der <b>Altsteinzeit</b> (bis etwa 10 000 v. Chr.) lebten die Menschen als <b>Jäger und Sammler</b> in kleinen Gruppen. Sie zogen den Tierherden (Rentiere, Wildpferde, Mammuts) hinterher und sammelten Beeren, Nüsse und Wurzeln. Ihr wichtigstes Werkzeug war der <b>Faustkeil</b> aus Feuerstein; später kamen Speerschleudern, Harpunen und Nadeln aus Knochen dazu. Sie wohnten in Zelten aus Fellen und unter Felsdächern, kleideten sich mit Fellen und beherrschten das <b>Feuer</b>.</p>
<p><b>Höhlenmalereien</b> (z. B. in Lascaux in Frankreich) und kleine Figuren zeigen Tiere und Menschen. Wahrscheinlich hatten sie eine Bedeutung für den <b>Glauben</b>, etwa für Jagdglück. Tote wurden mit Beigaben bestattet – ein Hinweis auf Vorstellungen von einem Leben nach dem Tod.</p>
<h3>Die Jungsteinzeit</h3>
<div class="merk">Nach dem Ende der Eiszeit begannen die Menschen im „Fruchtbaren Halbmond“ (Vorderasien) um <b>10 000 v. Chr.</b>, <b>Ackerbau</b> und <b>Viehzucht</b> zu betreiben und <b>sesshaft</b> zu werden. Diese tiefgreifende Veränderung heißt <b>neolithische Revolution</b>. In Mitteleuropa kam sie um <b>5500 v. Chr.</b> an.</div>
<p>Die Menschen bauten feste <b>Langhäuser</b>, töpferten Vorratsgefäße, webten Stoffe und schliffen Steinbeile, um Wald zu roden. Sie begannen, ihre Umwelt zu <b>gestalten</b>: Felder, Weiden und Dörfer entstanden. Weil Vorräte möglich wurden, wuchs die Bevölkerung; es gab erstmals Besitz – und Streit darum. In Sachsen-Anhalt liegt die <b>Kreisgrabenanlage von Goseck</b> (um 4900 v. Chr.), vermutlich eine Art Kalenderbau.</p>
<h3>Die Metallzeit</h3>
<p>Ab etwa 2200 v. Chr. lernten die Menschen in Mitteleuropa, <b>Bronze</b> herzustellen, eine Mischung aus <b>Kupfer und Zinn</b>. Bronze ist härter als Kupfer und lässt sich gießen. Weil Kupfer und Zinn nur an wenigen Orten vorkommen, entstanden weite <b>Handelswege</b>: Bernstein von der Ostsee, Zinn aus England, Salz, Kupfer aus den Alpen. Es gab Spezialisten wie Bergleute und Schmiede. Ab etwa 800 v. Chr. folgte die <b>Eisenzeit</b>: Eisen war häufiger und härter.</p>
<p>Zur Frühgeschichte gehört auch <b>Ötzi</b>, ein Mann, der um 3300 v. Chr. in den Alpen starb und als Gletschermumie mit Kupferbeil gefunden wurde.</p>
<h3>Die Himmelsscheibe von Nebra</h3>
<p>Die <b>Himmelsscheibe von Nebra</b> ist eine runde Bronzescheibe (etwa 32 cm) mit Goldauflagen: Sonne oder Vollmond, Mondsichel, Sterne (wohl das Siebengestirn, die Plejaden) und zwei Randbögen, die den Sonnenlauf zwischen Sommer- und Winteranfang zeigen. Sie ist etwa <b>3 600 Jahre</b> alt und gilt als älteste konkrete Darstellung des Himmels. <b>Raubgräber</b> fanden sie 1999 auf dem Mittelberg bei Nebra; erst 2002 wurde sie in einem Polizeieinsatz sichergestellt. Heute liegt sie im Landesmuseum für Vorgeschichte in Halle und gehört zum <b>UNESCO-Weltdokumentenerbe</b>. Sie wird stark vermarktet (Besucherzentrum „Arche Nebra“, Briefmarken, Souvenirs) – das macht sie bekannt, kann aber auch vereinfachen.</p>
<div class="fehl"><b>Typische Fehler:</b> Menschen lebten nicht gleichzeitig mit Dinosauriern (die starben 66 Millionen Jahre früher aus); die neolithische Revolution geschah nicht an einem Tag, sondern über Jahrhunderte; Bronze ist kein reines Metall, sondern eine Mischung (Legierung).</div>`,
gens: {
1: [
() => { const [z, m] = pick(STZ); return CH(`Welche Zeit passt zu: <b>${m}</b>?`, z, STZ.map(x => x[0])); },
() => { const [d, b] = pick(NEOL); return CH(`Wofür stand in der Jungsteinzeit: <b>${d}</b>?`, b, NEOL.map(x => x[1])); },
PW([
  ['Wie heißt das wichtigste Werkzeug der Altsteinzeit aus Feuerstein?', ['Faustkeil'], ''],
  ['Wie heißt der Übergang zu Ackerbau, Viehzucht und Sesshaftigkeit?', ['neolithische Revolution', 'Neolithische Revolution'], ''],
  ['Aus welchen zwei Metallen besteht Bronze? Nenne das Metall, das den größten Anteil hat.', ['Kupfer'], 'Bronze = Kupfer + Zinn.'],
  ['Wo wurde die Himmelsscheibe gefunden (Ortsname)?', ['Nebra'], 'auf dem Mittelberg bei Nebra in Sachsen-Anhalt'],
  ['Wie nennt man Menschen, die nicht an einem festen Ort wohnen, sondern Tieren und Pflanzen nachziehen?', ['Jäger und Sammler', 'Jaeger und Sammler'], ''],
]),
() => CH('Auf welchem Kontinent entstand der moderne Mensch?', 'Afrika', ['Europa', 'Asien', 'Amerika', 'Australien'], 'vor etwa 300 000 Jahren in Afrika'),
PK([
  ['Was zeigt die Himmelsscheibe von Nebra?', 'Sonne oder Vollmond, Mondsichel, Sterne und Bögen für den Sonnenlauf', ['eine Landkarte Europas', 'einen König auf dem Thron', 'eine Jagdszene mit Mammuts']],
  ['Wo wird die Himmelsscheibe heute aufbewahrt?', 'im Landesmuseum für Vorgeschichte in Halle', ['im Louvre in Paris', 'im Magdeburger Dom', 'im British Museum in London']],
  ['Wovon ernährten sich die Menschen der Altsteinzeit?', 'von der Jagd und gesammelten Pflanzen', ['von Brot aus eigenem Getreide', 'von Fisch aus Zuchtteichen', 'von Milch ihrer Kühe']],
]),
],
2: [
PK([
  ['Warum wurden die Menschen in der Jungsteinzeit sesshaft?', 'Felder und Vieh mussten versorgt werden, und Vorräte ließen sich im Dorf lagern', ['Weil es keine Tiere mehr zum Jagen gab', 'Weil sie keine Schuhe hatten', 'Weil ein König es befahl']],
  ['Warum entstanden in der Bronzezeit weite Handelswege?', 'Kupfer und Zinn kommen nur an wenigen Orten vor und mussten herangeschafft werden', ['Weil Bronze überall im Boden lag', 'Weil es Eisenbahnen gab', 'Weil Geld erfunden wurde']],
  ['Warum gab es mit der Sesshaftigkeit erstmals Streit um Besitz?', 'Felder, Vieh und Vorräte waren wertvoll und konnten geraubt werden', ['Weil alle gleich viel hatten', 'Weil die Menschen keine Sprache hatten', 'Weil es keine Werkzeuge gab']],
  ['Was verraten Grabbeigaben in der Altsteinzeit?', 'Die Menschen hatten vermutlich Vorstellungen von einem Leben nach dem Tod', ['Die Toten waren reich', 'Es gab schon Schrift', 'Die Menschen waren sesshaft']],
], 'Überlege, was sich durch Ackerbau und Metall verändert hat.'),
() => { const ev = [[-300000, 'moderner Mensch entsteht in Afrika'], [-45000, 'moderner Mensch erreicht Europa'], [-10000, 'Beginn von Ackerbau in Vorderasien'], [-5500, 'Ackerbau erreicht Mitteleuropa'], [-3300, 'Ötzi stirbt in den Alpen'], [-1600, 'Himmelsscheibe von Nebra'], [-800, 'Beginn der Eisenzeit in Mitteleuropa']], s = shuffle(ev).slice(0, 4).sort((a, b) => a[0] - b[0]);
  return T('Bringe die Ereignisse der Frühgeschichte in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Vor Christus: größere Zahl = länger her.'); },
() => { const k = pick([9, 8.8, 9]), m = pick([500, 1000, 2000, 300]); return T(`Für Bronze mischt man etwa 9 Teile Kupfer mit 1 Teil Zinn. Wie viel Gramm Zinn braucht man für ${m} g Bronze?`, [A.num(m / 10, { u: 'g' })], `9 + 1 = 10 Teile; 1 Teil = ${m} g : 10 = <b>${N(m / 10)} g</b> Zinn`, 'Alle Teile zusammenzählen, dann teilen.'); },
PK([
  ['In einem Grab liegen ein Bronzeschwert und Bernstein von der Ostsee, gefunden in Sachsen-Anhalt. Was zeigt das?', 'Es gab Handel über weite Strecken', ['Die Ostsee reichte bis Sachsen-Anhalt', 'Der Tote war ein Fischer', 'Bernstein wächst in Sachsen-Anhalt']],
  ['Ein Rekonstruktionsbild zeigt ein Steinzeitdorf mit Langhäusern und Feldern. Was ist das?', 'eine Darstellung, die auf Funden beruht, aber auch Vermutungen enthält', ['eine Quelle aus der Steinzeit', 'ein Foto', 'eine Höhlenmalerei']],
]),
],
3: [
PK([
  ['Warum wurde die Himmelsscheibe von Nebra erst 2002 bekannt, obwohl sie 1999 gefunden wurde?', 'Raubgräber hatten sie illegal ausgegraben und verkaufen wollen; die Polizei stellte sie erst 2002 sicher', ['Sie lag drei Jahre im Museumskeller', 'Man hielt sie für wertlos', 'Sie war in Gold eingeschmolzen']],
  ['Warum ist es ein großer Verlust, wenn Raubgräber einen Fund aus dem Boden reißen?', 'Die Fundumstände (Lage, Schicht, Beifunde) gehen verloren, die für die Datierung und Deutung wichtig sind', ['Weil der Fund dann rostet', 'Weil das Museum keinen Eintritt bekommt', 'Weil Funde nur nachts ausgegraben werden dürfen']],
  ['Ein Andenkenladen verkauft „Himmelsscheiben“ als Kühlschrankmagnet. Wie kann man das beurteilen?', 'Es macht den Fund bekannt, vereinfacht ihn aber stark und dient vor allem dem Verkauf', ['Das ist eine echte Quelle', 'Das schadet dem Original', 'Das ist verboten']],
], 'Denke an Fundumstände und den Umgang mit Geschichte heute.'),
() => { const ev = [[-10000, 'Die ersten Bauern säen Getreide.'], [-9500, 'Sie bauen feste Häuser neben ihren Feldern.'], [-9000, 'Vorräte in Tongefäßen erlauben mehr Kinder.'], [-8500, 'Dörfer wachsen, es entsteht Streit um Land.']];
  return T('Bringe die Folgen der neolithischen Revolution in eine sinnvolle Reihenfolge (eine kurze Darstellung).', A.ord(ev.map(e => e[1])), ev.map(e => e[1]).join(' → '), 'Zuerst … danach … schließlich …'); },
() => { const [w, j] = pick([['die Kreisgrabenanlage von Goseck', 6900], ['der Gletschermann Ötzi', 5300], ['der Beginn des Ackerbaus in Mitteleuropa', 7500]]); return T(`Die Himmelsscheibe von Nebra ist etwa 3 600 Jahre alt, ${w} etwa ${N(j)} Jahre. Wie viele Jahre älter ist das ungefähr?`, [A.num(j - 3600, { u: 'Jahre' })], `${N(j)} − 3 600 = <b>${N(j - 3600)} Jahre</b>`, 'Älter minus jünger.'); },
],
} });

/* ===================== Ägyptische Hochkultur ===================== */
const AGY = [['Pharao', 'König, galt als Sohn des Sonnengottes; oberster Herrscher, Richter und Priester'], ['Wesir', 'höchster Beamter, leitete die Verwaltung'], ['Priester', 'dienten den Göttern in den Tempeln'], ['Schreiber', 'beherrschten die Schrift, führten Listen über Ernten und Steuern'], ['Handwerker', 'Steinmetze, Maler, Töpfer, Goldschmiede'], ['Bauern', 'die große Mehrheit; bestellten die Felder und gaben Abgaben'], ['Sklaven', 'meist Kriegsgefangene; arbeiteten in Bergwerken und Haushalten']];
const HK = ['Vorratswirtschaft und Arbeitsteilung', 'soziale Schichtung', 'Schrift und Verwaltung', 'Zusammenhalt durch Religion und Gesetz', 'technischer Fortschritt', 'Totenkult'];
const GOTT = [['Re (Ra)', 'Sonnengott'], ['Osiris', 'Gott des Totenreichs'], ['Isis', 'Göttin der Mutterschaft und Zauberkraft, Frau des Osiris'], ['Horus', 'Himmelsgott mit Falkenkopf; der Pharao galt als sein Abbild'], ['Anubis', 'Gott der Mumifizierung mit Schakalkopf']];
const NIL = [['Juli bis Oktober', 'Überschwemmung: Der Nil tritt über die Ufer und bringt fruchtbaren Schlamm'], ['November bis Februar', 'Aussaat: Die Bauern säen in den feuchten Schlamm'], ['März bis Juni', 'Ernte: Getreide wird geerntet und in Speichern gelagert']];

MODS.push({ id: 'aegypten', grade: '5/6', short: 'Ägypten', title: 'Das Leben in der ägyptischen Hochkultur', area: 'Antike', ks: 'Das Leben in der ägyptischen Hochkultur – einfache Darstellungen schreiben', needs: ['steinzeit'],
sum: `
<h3>Der Nil – Grundlage des Lebens</h3>
<p>Ägypten ist fast überall Wüste. Nur am <b>Nil</b> konnten Menschen leben. Jedes Jahr trat der Fluss über die Ufer und hinterließ <b>fruchtbaren Schlamm</b>. Danach richtete sich das ganze Jahr:</p>
<table class="t"><tr><td><b>Jahreszeit</b></td><td><b>Was geschah?</b></td></tr>${NIL.map(([z, w]) => `<tr><td>${z}</td><td>${w}</td></tr>`).join('')}</table>
<p>Um das Wasser zu nutzen, legten die Ägypter <b>Kanäle, Dämme und Speicherbecken</b> an und hoben Wasser mit dem Schaduf (Schöpfbaum) auf die Felder. Sie gestalteten ihren Lebensraum gemeinsam um – eine solche <b>Flusstalkultur</b> brauchte Planung und Zusammenarbeit. Um <b>3000 v. Chr.</b> wurden Ober- und Unterägypten zu einem Reich vereinigt.</p>
<h3>Merkmale einer Hochkultur</h3>
<div class="merk">Eine <b>Hochkultur</b> erkennt man an: <b>Vorratswirtschaft und Arbeitsteilung</b>, <b>sozialer Schichtung</b> (verschiedene Gruppen mit unterschiedlichen Rechten), <b>Schrift und Verwaltung</b>, <b>Zusammenhalt durch Religion und Gesetz</b>, <b>technischem Fortschritt</b> (Bauwerke, Kalender, Rechnen) und einem ausgeprägten <b>Totenkult</b>.</div>
<p>Weil die Bauern mehr ernteten, als sie selbst brauchten, konnten andere Menschen als Handwerker, Schreiber, Priester oder Beamte arbeiten (<b>Arbeitsteilung</b>). Die Ernte wurde in staatlichen Speichern gesammelt (<b>Vorratswirtschaft</b>) – für Notzeiten und für die Versorgung der Arbeiter.</p>
<h3>Die ägyptische Gesellschaft</h3>
<p>Die Gesellschaft war wie eine <b>Pyramide</b> aufgebaut – oben wenige Mächtige, unten viele Bauern:</p>
<table class="t"><tr><td><b>Gruppe</b></td><td><b>Aufgabe und Stellung</b></td></tr>${AGY.map(([g, a]) => `<tr><td>${g}</td><td>${a}</td></tr>`).join('')}</table>
<h3>Schrift und Verwaltung</h3>
<p>Die Ägypter entwickelten um 3000 v. Chr. die <b>Hieroglyphen</b>, eine Bilderschrift mit über 700 Zeichen. Geschrieben wurde mit Binsen auf <b>Papyrus</b> (aus der Papyrusstaude) oder in Stein gemeißelt. Die <b>Schreiber</b> hielten Ernten, Abgaben, Vorräte und Arbeitskräfte fest – ohne sie hätte die Verwaltung des großen Reiches nicht funktioniert. Erst 1822 gelang es dem Franzosen <b>Jean-François Champollion</b>, die Hieroglyphen mithilfe des <b>Steins von Rosette</b> zu entziffern, auf dem derselbe Text auch auf Griechisch stand.</p>
<p>Die Ägypter beobachteten den Himmel und schufen einen <b>Kalender mit 365 Tagen</b>. Sie konnten Felder vermessen und große Mengen berechnen.</p>
<h3>Religion und Totenkult</h3>
<p>Die Ägypter verehrten viele Götter (<b>Polytheismus</b>):</p>
<table class="t"><tr><td><b>Gott</b></td><td><b>Bedeutung</b></td></tr>${GOTT.map(([g, b]) => `<tr><td>${g}</td><td>${b}</td></tr>`).join('')}</table>
<p>Sie glaubten an ein <b>Leben nach dem Tod</b>. Dafür musste der Körper erhalten bleiben: Er wurde einbalsamiert und in Leinenbinden gewickelt (<b>Mumie</b>). Beim Totengericht wurde das Herz gegen eine Feder gewogen. Grabbeigaben sollten im Jenseits helfen. Für die Pharaonen wurden riesige Gräber gebaut: die <b>Pyramiden</b>. Die größte ist die <b>Cheops-Pyramide</b> bei Gizeh (um 2560 v. Chr., ursprünglich etwa 146 m hoch). Gebaut wurde sie nicht von Sklaven, sondern vor allem von bezahlten Arbeitern und Bauern, die während der Überschwemmung nicht auf den Feldern arbeiten konnten.</p>
<h3>Schriftliche Quellen auswerten</h3>
<p>So arbeitest du mit einer Schriftquelle: 1. <b>Wer</b> hat sie verfasst, <b>wann</b>, für <b>wen</b>? 2. <b>Was</b> steht darin? 3. <b>Welche Absicht</b> hatte der Verfasser? 4. <b>Was</b> verrät sie über die Zeit – und was nicht? Eine Inschrift, in der ein Pharao seine Siege rühmt, übertreibt vermutlich.</p>
<div class="fehl"><b>Typische Fehler:</b> Die Pyramiden wurden nicht von Sklaven gebaut; der Nil überschwemmte das Land im Sommer und Herbst, nicht im Frühling; Hieroglyphen sind nicht nur Bilder, viele Zeichen stehen für Laute.</div>`,
gens: {
1: [
() => { const [g, a] = pick(AGY); return CH(`Welche Gruppe der ägyptischen Gesellschaft ist gemeint: <b>${a}</b>?`, g, AGY.map(x => x[0])); },
() => { const [g, b] = pick(GOTT); return CH(`Welcher Gott oder welche Göttin: <b>${b}</b>?`, g, GOTT.map(x => x[0])); },
() => { const [z, w] = pick(NIL); return CH(`Was geschah im Jahreslauf am Nil von <b>${z}</b>?`, w, NIL.map(x => x[1])); },
PW([
  ['Wie heißt die Bilderschrift der alten Ägypter?', ['Hieroglyphen', 'Hieroglyphe'], ''],
  ['Wie heißt der König im alten Ägypten?', ['Pharao'], ''],
  ['Auf welches Material schrieben die Ägypter?', ['Papyrus'], ''],
  ['Wie heißt ein einbalsamierter, in Binden gewickelter Körper?', ['Mumie'], ''],
  ['Wie heißt der Glaube an viele Götter?', ['Polytheismus'], ''],
  ['Wer entzifferte 1822 die Hieroglyphen?', ['Champollion', 'Jean-François Champollion'], ''],
]),
() => { const r = pick(HK); return CH('Welches ist ein Merkmal einer Hochkultur?', r, ['Leben als Jäger und Sammler', 'keine Arbeitsteilung', 'Wohnen in Höhlen', 'alle Menschen haben dieselben Aufgaben'], 'Merkmale: ' + HK.join(', ') + '.'); },
],
2: [
PK([
  ['Warum brauchte Ägypten Schreiber?', 'Sie hielten Ernten, Abgaben und Vorräte fest; ohne sie hätte die Verwaltung des Reiches nicht funktioniert', ['Weil die Pharaonen nicht sprechen konnten', 'Um Briefe ins Ausland zu schicken', 'Um Bücher zu verkaufen']],
  ['Warum konnte Ägypten viele Handwerker, Priester und Beamte ernähren?', 'Die Bauern ernteten dank Nilschlamm und Bewässerung mehr, als sie selbst brauchten', ['Weil sie Lebensmittel aus Europa kauften', 'Weil niemand Hunger hatte', 'Weil Handwerker nichts aßen']],
  ['Warum war der Totenkult so wichtig?', 'Die Ägypter glaubten an ein Leben nach dem Tod, für das der Körper erhalten bleiben musste', ['Weil Tote Steuern zahlten', 'Weil man die Mumien verkaufte', 'Weil es keine Friedhöfe gab']],
  ['Warum wurde die Pyramide vor allem während der Nilüberschwemmung gebaut?', 'Die Bauern konnten dann nicht auf den Feldern arbeiten und standen als Arbeiter zur Verfügung', ['Weil die Steine auf dem Wasser schwammen', 'Weil es dann kühler war', 'Weil der Pharao Urlaub hatte']],
  ['Warum entstand gerade am Nil eine Hochkultur?', 'Der Fluss lieferte Wasser und fruchtbaren Boden; Bewässerung erforderte Planung und Zusammenarbeit', ['Weil es dort viele Wälder gab', 'Weil dort keine Menschen lebten', 'Weil es dort oft regnete']],
], 'Denke an Nil, Vorrat, Verwaltung und Glauben.'),
() => { const ev = [['Der Nil tritt über die Ufer.', 1], ['Die Bauern säen in den Schlamm.', 2], ['Das Getreide wird geerntet.', 3], ['Schreiber notieren die Abgaben.', 4], ['Das Korn kommt in die Speicher des Pharaos.', 5]];
  return T('Bringe die Schritte im ägyptischen Jahr in die richtige Reihenfolge.', A.ord(ev.map(e => e[0])), ev.map(e => e[0]).join(' → '), 'Zuerst kommt das Wasser.'); },
() => { const h = pick([146, 140, 138]), d = 2026 + 2560 - 1; return T(`Die Cheops-Pyramide wurde um 2560 v. Chr. gebaut. Wie viele Jahre ist das von 2026 aus her? (ungefähr)`, [A.num(d, { u: 'Jahre', tol: 2 })], `2 560 + 2 026 = 4 586; ohne Jahr 0 rund <b>4 585 Jahre</b>`, 'Über Christi Geburt hinweg: addieren.'); },
() => { const b = pick([500, 1000, 2000]), a = pick([10, 20]); return T(`Ein Bauer erntet ${b} Sack Getreide. ${a} % muss er als Abgabe an die Speicher des Pharaos liefern. Wie viele Sack sind das?`, [A.num(b * a / 100, { u: 'Sack' })], `${a} % von ${b} = ${b} · ${a} : 100 = <b>${b * a / 100} Sack</b>`, 'Prozent: durch 100, mal Prozentsatz.'); },
],
3: [
PK([
  ['Eine Inschrift berichtet, der Pharao habe ganz allein tausend Feinde besiegt. Wie gehst du mit dieser Quelle um?', 'Kritisch: Der Pharao wollte sich verherrlichen; die Zahl ist vermutlich übertrieben, man muss andere Quellen vergleichen', ['Ich glaube sie, weil sie in Stein steht', 'Ich verwerfe sie ganz, sie ist wertlos', 'Ich frage den Pharao']],
  ['Ein Reiseprospekt zeigt Ägypten nur mit Pyramiden, Kamelen und Mumien. Was fehlt in dieser Darstellung?', 'das Alltagsleben der vielen Bauern und das heutige Ägypten; der Prospekt will vor allem Touristen locken', ['nichts, so war Ägypten immer', 'die Eisenbahn', 'die Eiszeit']],
  ['Warum war der Stein von Rosette der Schlüssel zu den Hieroglyphen?', 'Er enthielt denselben Text auch auf Griechisch, das man lesen konnte', ['Er hatte ein Wörterbuch eingraviert', 'Er war aus Gold', 'Ein Pharao hatte die Lösung hinterlassen']],
  ['Ein Comic zeigt Sklaven, die mit Peitschen zum Pyramidenbau getrieben werden. Wie beurteilst du das?', 'Er gibt ein veraltetes Bild wieder; Funde von Arbeiterdörfern zeigen bezahlte, versorgte Arbeiter', ['Er ist eine zuverlässige Quelle', 'Er beweist, dass es keine Pyramiden gab', 'Er ist richtig, weil Comics geprüft werden']],
], 'Frage nach Verfasser, Absicht und anderen Quellen.'),
() => { const ev = [[-3000, 'Vereinigung Ägyptens, Entstehung der Hieroglyphen'], [-2560, 'Bau der Cheops-Pyramide'], [-1330, 'Tutanchamun regiert'], [-30, 'Ägypten wird römische Provinz'], [1822, 'Champollion entziffert die Hieroglyphen']], s = shuffle(ev).slice(0, 4).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zur Geschichte Ägyptens zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'v. Chr.: größere Zahl = früher.'); },
() => { const s = pick([2.5, 2.3]), n = pick([2000000, 2300000]); return T(`Die Cheops-Pyramide besteht aus etwa ${N(n)} Steinblöcken. Angenommen, man baute 20 Jahre lang an 300 Tagen im Jahr. Wie viele Blöcke mussten täglich verbaut werden? (ganze Zahl)`, [A.num(Math.round(n / 6000), { tol: 1 })], `20 · 300 = 6 000 Arbeitstage<br>${N(n)} : 6 000 ≈ <b>${N(Math.round(n / 6000))} Blöcke</b> pro Tag – eine riesige Organisationsleistung`, 'Erst die Arbeitstage, dann teilen.'); },
],
} });

/* ===================== Athen und Rom ===================== */
const GOE = [['Zeus', 'Jupiter', 'Göttervater, Himmel und Blitz'], ['Hera', 'Juno', 'Ehe und Familie'], ['Poseidon', 'Neptun', 'Meer'], ['Athene', 'Minerva', 'Weisheit; Schutzgöttin Athens'], ['Ares', 'Mars', 'Krieg'], ['Aphrodite', 'Venus', 'Liebe und Schönheit'], ['Hermes', 'Merkur', 'Götterbote, Handel']];
const LEHN = [['Fenster', 'fenestra'], ['Mauer', 'murus'], ['Straße', 'strata (via strata)'], ['Wein', 'vinum'], ['Keller', 'cellarium'], ['Ziegel', 'tegula'], ['Kaiser', 'Caesar'], ['Münze', 'moneta'], ['Schule', 'schola']];
const ATH = [['Volksversammlung', 'alle männlichen Bürger ab 20 Jahren stimmten über Gesetze, Krieg und Frieden ab'], ['Rat der 500', 'bereitete die Volksversammlung vor; per Los bestimmt'], ['Scherbengericht', 'Bürger konnten einen zu mächtigen Mann für zehn Jahre verbannen'], ['Volksgericht', 'Geschworene aus dem Volk sprachen Recht']];
const ROM = [[-753, 'Gründung Roms (nach der Sage durch Romulus und Remus)'], [-509, 'Rom wird Republik'], [-44, 'Ermordung Caesars'], [-27, 'Augustus wird erster Kaiser'], [9, 'Varusschlacht: Germanen besiegen drei römische Legionen'], [117, 'größte Ausdehnung des Reiches'], [395, 'Teilung des Reiches in West und Ost']];

MODS.push({ id: 'antike', grade: '5/6', short: 'Athen und Rom', title: 'Zusammenleben in Athen und im Römischen Reich', area: 'Antike', ks: 'Zusammenleben in der Polis Athen und im Römischen Weltreich untersuchen', needs: ['aegypten'],
sum: `
<h3>Die Griechen: Poleis und Kolonien</h3>
<p>Griechenland ist gebirgig und zerklüftet. Darum entstand kein einheitlicher Staat, sondern viele selbstständige Stadtstaaten, die <b>Poleis</b> (Einzahl: Polis), etwa Athen und Sparta. Weil das Land knapp war, gründeten Griechen ab etwa 750 v. Chr. <b>Kolonien</b> rund um Mittelmeer und Schwarzes Meer (z. B. Massalia = Marseille, Neapolis = Neapel). So verbreiteten sich griechische Sprache, Handel und Kultur.</p>
<h3>Götter, Feste und Alltag</h3>
<p>Griechen und Römer glaubten an viele Götter, die wie Menschen fühlten und handelten. Man brachte ihnen <b>Opfer</b> und befragte <b>Orakel</b> (z. B. in Delphi) nach der Zukunft.</p>
<table class="t"><tr><td><b>Griechisch</b></td><td><b>Römisch</b></td><td><b>zuständig für</b></td></tr>${GOE.map(([g, r, z]) => `<tr><td>${g}</td><td>${r}</td><td>${z}</td></tr>`).join('')}</table>
<p>Zu Ehren des Zeus fanden in Olympia ab <b>776 v. Chr.</b> alle vier Jahre die <b>Olympischen Spiele</b> statt. Im Theater wurden Tragödien und Komödien aufgeführt. Philosophen wie <b>Sokrates, Platon und Aristoteles</b> fragten nach dem guten Leben und der Natur der Dinge. Jungen aus reichen Familien lernten Lesen, Schreiben, Musik und Sport; Mädchen blieben meist im Haus.</p>
<h3>Die Demokratie in Athen</h3>
<div class="merk">In Athen entstand im 5. Jahrhundert v. Chr. (Blütezeit unter <b>Perikles</b>) die <b>Demokratie</b> (griechisch: „Herrschaft des Volkes“). Alle <b>männlichen Bürger</b> durften in der <b>Volksversammlung</b> mitbestimmen; es galt das <b>Mehrheitsprinzip</b>. Ausgeschlossen waren aber <b>Frauen, Sklaven und Metöken</b> (zugezogene Fremde) – also die meisten Einwohner.</div>
<table class="t"><tr><td><b>Einrichtung</b></td><td><b>Aufgabe</b></td></tr>${ATH.map(([e, a]) => `<tr><td>${e}</td><td>${a}</td></tr>`).join('')}</table>
<h3>Rom: vom Dorf zum Weltreich</h3>
<table class="t"><tr><td><b>Jahr</b></td><td><b>Ereignis</b></td></tr>${ROM.map(([j, e]) => `<tr><td>${Y(j)}</td><td>${e}</td></tr>`).join('')}</table>
<p>Rom eroberte zuerst Italien, dann den ganzen Mittelmeerraum. Das Mittelmeer nannten die Römer „unser Meer“ (<i>mare nostrum</i>). Ein starkes Heer aus <b>Legionen</b>, gut gebaute <b>Straßen</b>, Städte mit Wasserleitungen und ein einheitliches Recht hielten das Reich zusammen. In der Kaiserzeit regierten <b>Kaiser</b> wie Augustus allein; der Senat verlor an Macht.</p>
<h3>Alltag im Römischen Reich</h3>
<p>Das Leben spielte sich in der Stadt ab: <b>Forum</b> (Markt und Versammlungsplatz), <b>Thermen</b> (Bäder), Tempel, Mietshäuser für die Armen, Villen für die Reichen. Kostenlose Spiele im <b>Amphitheater</b> (Gladiatorenkämpfe, z. B. im Kolosseum) und Wagenrennen im Circus sollten das Volk zufriedenstellen („Brot und Spiele“). Der Vater (<i>pater familias</i>) hatte die Macht über die ganze Familie. Viele Menschen waren <b>Sklaven</b>.</p>
<h3>Römer und Germanen</h3>
<p>Im Jahr <b>9 n. Chr.</b> besiegten Germanen unter <b>Arminius</b> drei römische Legionen unter <b>Varus</b> (Varusschlacht, vermutlich bei Kalkriese). Danach sicherten die Römer ihre Grenze zu den Germanen mit dem <b>Limes</b>, einem Grenzwall mit Wachtürmen und Kastellen. Der Limes war aber keine undurchlässige Mauer: Über Grenzübergänge wurde <b>gehandelt</b>, und viele Germanen dienten im <b>römischen Heer</b>.</p>
<h3>Antike in unserem Leben</h3>
<p>Viele deutsche Wörter stammen aus dem Lateinischen (<b>Lehnwörter</b>):</p>
<table class="t"><tr><td><b>Deutsch</b></td><td><b>Latein</b></td></tr>${LEHN.map(([d, l]) => `<tr><td>${d}</td><td>${l}</td></tr>`).join('')}</table>
<p>Monatsnamen (Juli nach Julius Caesar, August nach Augustus), Planetennamen (Mars, Venus, Jupiter), Wörter wie Demokratie, Politik oder Theater, römische Zahlen, Stadtgründungen wie Köln, Trier und Augsburg und die Idee der Bürgerbeteiligung erinnern bis heute an die Antike.</p>
<div class="fehl"><b>Typische Fehler:</b> In Athen durften nicht „alle“ mitbestimmen, nur die männlichen Bürger; der Limes war keine geschlossene Mauer wie eine Grenze heute; Rom wurde nicht 753 n. Chr. gegründet, sondern (nach der Sage) 753 v. Chr.</div>`,
gens: {
1: [
() => { const [g, r] = pick(GOE); return Math.random() < .5 ? CH(`Wie heißt der griechische Gott <b>${g}</b> bei den Römern?`, r, GOE.map(x => x[1])) : CH(`Wofür war <b>${g}</b> (römisch ${r}) zuständig?`, pick(GOE.filter(x => x[0] === g))[2], GOE.map(x => x[2])); },
() => { const [d, l] = pick(LEHN); return CH(`Aus welchem lateinischen Wort stammt das Wort <b>${d}</b>?`, l, LEHN.map(x => x[1])); },
() => { const [e, a] = pick(ATH); return CH(`Welche Einrichtung der athenischen Demokratie: <b>${a}</b>?`, e, ATH.map(x => x[0])); },
() => { const [j, e] = pick(ROM); return CH(`Wann geschah: <b>${e}</b>?`, Y(j), ROM.map(x => Y(x[0]))); },
PW([
  ['Wie heißt ein griechischer Stadtstaat?', ['Polis', 'Poleis'], ''],
  ['Wie heißt der Grenzwall der Römer zu den Germanen?', ['Limes'], ''],
  ['Wie heißt die Herrschaftsform, bei der das Volk mitbestimmt?', ['Demokratie'], ''],
  ['Wie hießen zugezogene Fremde in Athen, die nicht mitbestimmen durften?', ['Metöken', 'Metoeken'], ''],
  ['Wie hieß der germanische Anführer in der Varusschlacht?', ['Arminius'], ''],
  ['Wie heißt der zentrale Markt- und Versammlungsplatz einer römischen Stadt?', ['Forum'], ''],
]),
() => CH('Wer war in der Volksversammlung von Athen stimmberechtigt?', 'männliche Bürger Athens', ['alle Einwohner', 'Frauen und Männer', 'Metöken und Sklaven', 'nur der König'], 'Frauen, Sklaven und Metöken waren ausgeschlossen.'),
],
2: [
PK([
  ['Warum gründeten die Griechen Kolonien?', 'Das Land in der Heimat war knapp; Kolonien boten Ackerland und Handelsmöglichkeiten', ['Um den Persern zu entkommen', 'Weil sie keine Schiffe hatten', 'Um die Olympischen Spiele zu verbreiten']],
  ['Warum entstand in Griechenland kein einheitlicher Staat?', 'Gebirge und Meer trennten die Landschaften; jede Stadt regierte sich selbst', ['Weil die Griechen keine Sprache gemeinsam hatten', 'Weil Rom es verbot', 'Weil es keine Städte gab']],
  ['Warum war die athenische Demokratie keine Demokratie im heutigen Sinn?', 'Frauen, Sklaven und Metöken waren ausgeschlossen – nur eine Minderheit durfte abstimmen', ['Weil es keine Wahlen gab', 'Weil ein König herrschte', 'Weil nur Frauen abstimmten']],
  ['Warum bauten die Römer gute Straßen durch das ganze Reich?', 'Legionen, Händler und Boten sollten schnell überall hinkommen; das hielt das Reich zusammen', ['Für Autorennen', 'Weil Pferde nicht laufen konnten', 'Um die Germanen einzuladen']],
  ['Warum veranstalteten die Kaiser kostenlose Spiele?', 'Das Volk sollte zufrieden sein und den Kaiser unterstützen („Brot und Spiele“)', ['Um Geld zu verdienen', 'Weil die Götter es verlangten', 'Um Gladiatoren auszubilden']],
], 'Denke an Landschaft, Macht und Zusammenhalt.'),
() => { const s = shuffle(ROM).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse der römischen Geschichte in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'v. Chr. rückwärts zählen, dann n. Chr.'); },
() => { const n = pick(['XIV', 'XXIX', 'XLII', 'LXXV', 'XCIX', 'CXL', 'MDXVII', 'MCMLXXXIX', 'DCCC']), v = { XIV: 14, XXIX: 29, XLII: 42, LXXV: 75, XCIX: 99, CXL: 140, MDXVII: 1517, MCMLXXXIX: 1989, DCCC: 800 }[n];
  return T(`Welche Zahl ist die römische Zahl <b>${n}</b>?`, [A.num(v)], `<b>${v}</b> (I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000; ein kleineres Zeichen vor einem größeren wird abgezogen)`, 'Von links nach rechts addieren; steht ein kleineres Zeichen vor einem größeren, abziehen.'); },
() => { const v = pick([[1, 'Athen', 'Volksversammlung mit allen männlichen Bürgern'], [0, 'Rom (Kaiserzeit)', 'Kaiser regiert allein, der Senat berät']]); return CH(`Zu welchem Staat passt: <b>${v[2]}</b>?`, v[1], ['Athen', 'Rom (Kaiserzeit)', 'Ägypten', 'Sparta']); },
],
3: [
PK([
  ['Ein Athener schrieb: „Wir haben eine Verfassung, bei der die Macht in den Händen der Mehrheit liegt.“ Was musst du beim Auswerten bedenken?', 'Mit „Mehrheit“ sind nur die männlichen Bürger gemeint; die Quelle will Athen loben', ['Die Quelle beweist, dass alle Einwohner abstimmten', 'Die Quelle ist eine Darstellung aus heutiger Zeit', 'Die Quelle stammt aus Rom']],
  ['Auf einer Geschichtskarte reicht das Römische Reich im Jahr 117 von Britannien bis Mesopotamien. Was zeigt eine zweite Karte für 200 v. Chr.?', 'ein viel kleineres Gebiet um Italien – das Reich hat sich über Jahrhunderte durch Eroberungen ausgedehnt', ['ein größeres Reich, das später schrumpfte', 'genau dasselbe Gebiet', 'nur die Stadt Rom']],
  ['Ein Film zeigt die Varusschlacht als heldenhaften Sieg „der Deutschen“. Wie beurteilst du das?', 'Problematisch: Ein „Deutschland“ gab es damals nicht; die Germanen waren viele verschiedene Stämme', ['Richtig, Arminius war deutscher König', 'Richtig, die Römer waren Deutsche', 'Egal, Filme müssen nicht stimmen']],
  ['In einem Kastell am Limes fand man germanischen Schmuck und römische Münzen in germanischen Dörfern. Was folgt?', 'Am Limes gab es Handel und Kontakte, er war keine undurchlässige Grenze', ['Germanen und Römer führten ständig Krieg', 'Die Funde sind Fälschungen', 'Der Limes war eine Mauer ohne Tore']],
], 'Quellen und Karten aufeinander beziehen; Darstellungen kritisch prüfen.'),
() => { const ev = [[-776, 'erste Olympische Spiele'], [-753, 'Gründung Roms (Sage)'], [-450, 'Blütezeit der Demokratie in Athen'], [-44, 'Ermordung Caesars'], [9, 'Varusschlacht'], [395, 'Teilung des Römischen Reiches']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne Ereignisse aus Griechenland und Rom zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'v. Chr.: größere Zahl = früher.'); },
() => { const a = 776, b = pick([393, 2024, 1896]); return T(b === 393 ? 'Die antiken Olympischen Spiele fanden von 776 v. Chr. bis 393 n. Chr. statt. Wie viele Jahre gab es sie ungefähr?' : `Die ersten Olympischen Spiele waren 776 v. Chr., die ersten der Neuzeit ${b}. Wie viele Jahre liegen dazwischen (ungefähr)?`, [A.num(a + b - 1, { u: 'Jahre', tol: 1 })], `${a} + ${b} = ${a + b}; ohne Jahr 0 genau genommen <b>${a + b - 1} Jahre</b>`, 'Über Christi Geburt: addieren.'); },
],
} });

/* ===================== Dreiteilung der Mittelmeerwelt und die Ottonen ===================== */
const DREI = [['Westen', 'christlich, lateinisch-römisch geprägt', 'Frankenreich, Papst in Rom'], ['Osten', 'christlich, griechisch geprägt', 'Byzantinisches Reich mit Konstantinopel'], ['Süden', 'islamisch, arabisch geprägt', 'Kalifenreiche in Nordafrika, Vorderasien und Spanien']];
const INS = [['Krone', 'Herrschaft über das Reich'], ['Zepter', 'Macht zu herrschen und zu richten'], ['Reichsapfel', 'Herrschaft über die (christliche) Welt'], ['Schwert', 'Schutz des Reiches und der Kirche'], ['Heilige Lanze', 'Reliquie, die Sieg verheißen sollte (Otto I. auf dem Lechfeld)'], ['Mantel', 'Würde des Herrschers']];
const OTTO = [[919, 'Heinrich I. wird erster König aus dem Geschlecht der Sachsen (Ottonen)'], [936, 'Otto I. wird in Aachen zum König gekrönt'], [955, 'Sieg über die Ungarn auf dem Lechfeld'], [962, 'Otto I. wird in Rom zum Kaiser gekrönt'], [968, 'Gründung des Erzbistums Magdeburg'], [973, 'Otto I. stirbt in Memleben, begraben im Magdeburger Dom']];
const ISL = [['Ziffern', 'die „arabischen“ Ziffern mit der Null (aus Indien übernommen)'], ['Algebra', 'Rechnen mit Unbekannten (das Wort ist arabisch)'], ['Medizin', 'Ärzte wie Ibn Sina schrieben Lehrbücher, die in Europa jahrhundertelang benutzt wurden'], ['Baukunst', 'Moscheen und Paläste mit Kuppeln, Bögen und Ornamenten, z. B. die Alhambra'], ['Philosophie', 'Schriften griechischer Philosophen wurden übersetzt und so bewahrt']];

MODS.push({ id: 'reiche', grade: '5/6', short: 'Frühes Mittelalter', title: 'Nach Rom: drei Welten und die Herrschaft der Ottonen', area: 'Mittelalter', ks: 'Die Dreiteilung der Mittelmeerwelt beschreiben; Werte und Normen der Machtausübung im Mittelalter erklären', needs: ['antike'],
sum: `
<h3>Die Dreiteilung der Mittelmeerwelt</h3>
<p>Im Jahr <b>395</b> wurde das Römische Reich in ein <b>Westreich</b> und ein <b>Ostreich</b> geteilt. Das Westreich zerfiel unter dem Ansturm germanischer Völker; <b>476</b> wurde der letzte weströmische Kaiser abgesetzt (um 500 gab es kein Westreich mehr). So entstanden um das Mittelmeer drei Kulturräume:</p>
<table class="t"><tr><td><b>Raum</b></td><td><b>Religion und Kultur</b></td><td><b>Reich</b></td></tr>${DREI.map(([r, k, s]) => `<tr><td>${r}</td><td>${k}</td><td>${s}</td></tr>`).join('')}</table>
<h3>Das Byzantinische Reich</h3>
<p>Das Oströmische Reich bestand noch tausend Jahre weiter, bis die Osmanen <b>1453</b> seine Hauptstadt eroberten. Nach dem alten Namen Byzanz heißt es <b>Byzantinisches Reich</b>. Seine Kaiser sahen sich als <b>einzig rechtmäßige Nachfolger</b> der römischen Kaiser. <b>Konstantinopel</b> (heute Istanbul) war mit mehreren Hunderttausend Einwohnern die größte Stadt des Mittelalters. Man sprach Griechisch, der Glaube war christlich-orthodox; die Hagia Sophia war die prächtigste Kirche der Christenheit.</p>
<h3>Mohammed und die Ausbreitung des Islam</h3>
<p><b>Mohammed</b> (um 570–632) verkündete in Mekka den Glauben an den einen Gott (Allah). Weil er dort verfolgt wurde, zog er <b>622</b> nach Medina: die <b>Hedschra</b>. Mit ihr beginnt die islamische Zeitrechnung. Nach seinem Tod breitete sich der Islam unter den Kalifen rasch aus – über Vorderasien und Nordafrika bis nach <b>Spanien</b> (ab 711). Die Offenbarungen stehen im <b>Koran</b>.</p>
<table class="t"><tr><td><b>Bereich</b></td><td><b>Leistung der islamischen Kultur</b></td></tr>${ISL.map(([b, l]) => `<tr><td>${b}</td><td>${l}</td></tr>`).join('')}</table>
<h3>Das Frankenreich</h3>
<p>Im Westen wurden die <b>Franken</b> zum mächtigsten germanischen Volk. König <b>Chlodwig</b> ließ sich um 500 taufen und verband so fränkische Herrschaft mit der römischen Kirche. <b>Karl der Große</b> vergrößerte das Reich stark und wurde im Jahr <b>800</b> in Rom vom Papst zum <b>Kaiser</b> gekrönt. Er förderte Bildung, Klöster und eine einheitliche Verwaltung. Nach ihm zerfiel das Reich; aus dem Ostteil wurde später das deutsche Reich.</p>
<h3>Die Ottonen und das Gottesgnadentum</h3>
<p>919 wurde der Sachsenherzog <b>Heinrich I.</b> König. Sein Sohn <b>Otto I.</b> wurde <b>936</b> in Aachen gekrönt. Die Ottonen begründeten ihre Herrschaft mit dem <b>Gottesgnadentum</b>: Der König sei von Gott eingesetzt. Mit der <b>Salbung</b> und <b>Krönung</b> durch einen Bischof wurde das sichtbar. Wichtige <b>Herrschaftszeichen</b> (Insignien) waren:</p>
<table class="t"><tr><td><b>Insignie</b></td><td><b>Bedeutung</b></td></tr>${INS.map(([i, b]) => `<tr><td>${i}</td><td>${b}</td></tr>`).join('')}</table>
<h3>Herrschaft ausweiten und Konflikte lösen</h3>
<table class="t"><tr><td><b>Jahr</b></td><td><b>Ereignis</b></td></tr>${OTTO.map(([j, e]) => `<tr><td>${j}</td><td>${e}</td></tr>`).join('')}</table>
<p>Otto I. musste Aufstände von Herzögen und sogar von Verwandten niederschlagen. Er stützte sich auf <b>Bischöfe und Äbte</b>, denen er Land und Rechte gab, weil sie ihr Amt nicht vererben konnten. Er förderte die <b>Christianisierung</b> der Slawen östlich der Elbe und gründete dafür <b>968 das Erzbistum Magdeburg</b>. Nach dem Sieg über die <b>Ungarn</b> auf dem Lechfeld 955 und der <b>Kaiserkrönung 962</b> nannte man ihn „<b>den Großen</b>“. Ob der Beiname verdient ist, kann man diskutieren: Er sicherte das Reich, aber auch mit Gewalt.</p>
<h3>Burgen, Pfalzen und Reisekönigtum</h3>
<p>Es gab keine Hauptstadt. Der König zog mit seinem Hof von Ort zu Ort (<b>Reisekönigtum</b>), sprach Recht, hielt Hoftage ab und zeigte sich den Menschen. Er wohnte in <b>Pfalzen</b> (königlichen Höfen) und Burgen. In Sachsen-Anhalt lagen viele davon: <b>Magdeburg</b> (Ottos Lieblingsort), <b>Quedlinburg</b> (Grab Heinrichs I., heute UNESCO-Welterbe), <b>Memleben</b>, Tilleda, Allstedt. Otto ist im <b>Magdeburger Dom</b> begraben, neben ihm seine erste Frau Editha. Magdeburg wirbt heute als „<b>Ottostadt</b>“ – das macht die Stadt bekannt, stellt die Geschichte aber vereinfacht und werbend dar.</p>
<div class="fehl"><b>Typische Fehler:</b> Das Oströmische Reich ging nicht 476 unter, sondern erst 1453; Karl der Große wurde 800 Kaiser, Otto I. 962; Otto residierte nicht in einer Hauptstadt, er reiste umher; die arabischen Ziffern stammen ursprünglich aus Indien.</div>`,
gens: {
1: [
() => { const [r, k, s] = pick(DREI); return CH(`Welcher Teil der Mittelmeerwelt war <b>${k}</b>?`, `${r}: ${s}`, DREI.map(x => `${x[0]}: ${x[2]}`)); },
() => { const [i, b] = pick(INS); return CH(`Welche Insignie steht für: <b>${b}</b>?`, i, INS.map(x => x[0])); },
() => { const [j, e] = pick(OTTO); return CH(`Wann geschah: <b>${e}</b>?`, String(j), OTTO.map(x => String(x[0]))); },
() => { const [b, l] = pick(ISL); return CH(`Welche Leistung der islamischen Kultur ist gemeint: <b>${l}</b>?`, b, ISL.map(x => x[0])); },
PW([
  ['Wie heißt die Auswanderung Mohammeds nach Medina im Jahr 622?', ['Hedschra'], ''],
  ['Wie hieß die Hauptstadt des Byzantinischen Reiches?', ['Konstantinopel', 'Byzanz'], ''],
  ['Wie nennt man die Vorstellung, der König sei von Gott eingesetzt?', ['Gottesgnadentum'], ''],
  ['Wie heißt ein königlicher Hof, in dem der reisende König wohnte?', ['Pfalz', 'Pfalzen'], ''],
  ['In welcher Stadt ist Otto der Große begraben?', ['Magdeburg'], 'im Magdeburger Dom'],
  ['Wie heißt das heilige Buch des Islam?', ['Koran'], ''],
]),
() => CH('Wer wurde im Jahr 800 in Rom zum Kaiser gekrönt?', 'Karl der Große', ['Otto der Große', 'Chlodwig', 'Heinrich I.', 'Augustus']),
],
2: [
PK([
  ['Warum stützte sich Otto I. auf Bischöfe und Äbte?', 'Sie konnten ihr Amt nicht vererben; Land und Macht fielen nach ihrem Tod an den König zurück', ['Weil sie die besten Krieger waren', 'Weil Herzöge verboten waren', 'Weil der Papst es befahl']],
  ['Warum gab es im Mittelalter ein Reisekönigtum?', 'Der König musste überall Recht sprechen, sich zeigen und die Versorgung seines Hofes auf viele Orte verteilen', ['Weil der König gern Urlaub machte', 'Weil Burgen zu klein waren', 'Weil es eine Hauptstadt gab, die zu weit weg war']],
  ['Warum ließ sich Otto I. salben und krönen?', 'Die Zeremonie zeigte allen, dass seine Herrschaft von Gott kam (Gottesgnadentum)', ['Weil er krank war', 'Weil die Krone sonst nicht passte', 'Um Steuern zu senken']],
  ['Warum gründete Otto I. das Erzbistum Magdeburg?', 'Um die Slawen östlich der Elbe zu christianisieren und seine Herrschaft dort zu festigen', ['Weil Magdeburg die größte Stadt der Welt war', 'Um den Islam zu verbreiten', 'Weil der Papst in Magdeburg wohnte']],
  ['Warum sahen sich die byzantinischen Kaiser als einzig rechtmäßige Nachfolger Roms?', 'Ihr Reich war das ununterbrochen fortbestehende Oströmische Reich', ['Weil sie Latein sprachen', 'Weil sie Rom erobert hatten', 'Weil Karl der Große es erlaubte']],
], 'Denke an Macht, Glaube und Nachfolge.'),
() => { const s = shuffle(OTTO).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Ordne die Ereignisse der Ottonenzeit.', A.ord(s.map(e => e[1])), tlSol(s), '919, 936, 955, 962, 968, 973.'); },
() => { const ev = [[395, 'Teilung des Römischen Reiches'], [476, 'Absetzung des letzten weströmischen Kaisers'], [622, 'Hedschra'], [711, 'Muslime erreichen Spanien'], [800, 'Kaiserkrönung Karls des Großen'], [962, 'Kaiserkrönung Ottos I.'], [1453, 'Eroberung Konstantinopels durch die Osmanen']], s = shuffle(ev).slice(0, 4).sort((a, b) => a[0] - b[0]);
  return T('Bringe die Ereignisse in die zeitliche Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Alle n. Chr.: kleinere Zahl zuerst.'); },
() => { const y = pick([[622, 'der Hedschra'], [800, 'der Kaiserkrönung Karls des Großen'], [962, 'der Kaiserkrönung Ottos I.'], [968, 'der Gründung des Erzbistums Magdeburg']]); return T(`Wie viele Jahre ist das Jahr ${y[0]} (Jahr ${y[1]}) im Jahr 2026 her?`, [A.num(2026 - y[0], { u: 'Jahre' })], `2026 − ${y[0]} = <b>${2026 - y[0]} Jahre</b>`, 'Heute minus damals.'); },
],
3: [
PK([
  ['Otto I. erhielt den Beinamen „der Große“. Welches Argument spricht dafür, welches dagegen?', 'Dafür: Sieg über die Ungarn, Kaiserkrönung, Stärkung des Reiches; dagegen: Herrschaft auch durch Gewalt gegen Aufständische und Slawen', ['Dafür: Er war körperlich groß; dagegen: nichts', 'Dafür: Er erfand die Krone; dagegen: Er war nie König', 'Dafür: Er gründete Berlin; dagegen: Er verlor alle Schlachten']],
  ['Magdeburg nennt sich „Ottostadt“. Wie kann man diese Werbung beurteilen?', 'Sie knüpft an echte Geschichte an (Dom, Erzbistum, Grab), stellt sie aber vereinfacht und werbend dar, um Touristen anzuziehen', ['Sie ist falsch, Otto war nie in Magdeburg', 'Sie ist eine Quelle aus dem Mittelalter', 'Sie ist verboten']],
  ['Ein Chronist im Dienst Ottos beschreibt ihn als gerecht, fromm und siegreich. Was ist bei dieser Quelle zu beachten?', 'Der Chronist war von Otto abhängig und wollte ihn loben; man braucht weitere Quellen', ['Sie ist objektiv, weil sie alt ist', 'Chronisten durften nicht lügen', 'Sie ist eine Darstellung von heute']],
  ['Warum verwenden wir heute Ziffern, die in Europa „arabisch“ heißen?', 'Über die islamische Welt kamen indische Ziffern mit der Null nach Europa; sie machten das Rechnen viel einfacher als römische Zahlen', ['Weil die Römer sie erfanden', 'Weil Karl der Große sie befahl', 'Weil sie aus Ägypten stammen']],
], 'Quellen kritisch prüfen und Urteile begründen.'),
() => { const ev = [[-44, 'Ermordung Caesars'], [395, 'Teilung des Römischen Reiches'], [622, 'Hedschra'], [800, 'Kaiserkrönung Karls des Großen'], [955, 'Schlacht auf dem Lechfeld'], [1453, 'Fall Konstantinopels']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne zeitlich – von der Antike ins Mittelalter.', A.ord(s.map(e => e[1])), tlSol(s), 'v. Chr. zuerst.'); },
() => { const a = 395, b = 1453; return T('Das Byzantinische Reich entstand bei der Reichsteilung 395 und endete 1453. Wie viele Jahre bestand es? In wie vielen Jahrhunderten lag es ganz oder teilweise?', [A.num(b - a, { u: 'Jahre', l: 'Dauer' }), A.num(JH(b) - JH(a) + 1, { l: 'Jahrhunderte' })], `1453 − 395 = <b>1 058 Jahre</b><br>vom 4. bis zum 15. Jahrhundert: <b>${JH(b) - JH(a) + 1} Jahrhunderte</b>`, 'Jahrhunderte: 395 → 4., 1453 → 15.; mitzählen.'); },
],
} });

/* ===================== Leben im Mittelalter: Land, Kloster, Stadt ===================== */
const LEHNS = [['König', 'oberster Lehnsherr; vergibt Land (Lehen) an Kronvasallen'], ['Kronvasallen', 'Herzöge, Grafen, Bischöfe; schwören Treue und leisten Heeresdienst'], ['Untervasallen', 'Ritter; erhalten Land von den Kronvasallen'], ['Bauern', 'bewirtschaften das Land, geben Abgaben und leisten Frondienste']];
const STAND = [['Klerus (Geistliche)', 'beten'], ['Adel', 'schützen und kämpfen'], ['Bauern', 'arbeiten und ernähren alle']];
const STADT = [['Stadtmauer und Tore', 'Schutz; nachts wurden die Tore geschlossen'], ['Markt', 'Handel; Marktrecht mit festen Markttagen'], ['Rathaus', 'Sitz des Rates, der die Stadt verwaltete'], ['Kirchen', 'Gottesdienst, Mittelpunkt des Glaubens; oft das größte Gebäude'], ['Roland', 'Standbild, Zeichen für Marktrecht und eigene Gerichtsbarkeit, z. B. in Halle und Stendal'], ['Zunfthaus', 'Treffpunkt der Handwerker eines Berufs']];
const STADTR = [['Marktrecht', 'Erlaubnis, regelmäßig Markt abzuhalten'], ['Zollrecht', 'Recht, Gebühren auf Waren zu erheben'], ['Münzrecht', 'Recht, eigene Münzen zu prägen'], ['„Stadtluft macht frei“', 'Ein Höriger, der ein Jahr und einen Tag in der Stadt lebte, war frei']];

MODS.push({ id: 'mittelalter', grade: '5/6', short: 'Land und Stadt', title: 'Leben im Mittelalter: Grundherrschaft, Lehnswesen, Kloster und Stadt', area: 'Mittelalter', ks: 'Abhängigkeiten in Grundherrschaft und Lehnswesen untersuchen; die Anziehungskraft urbanen Lebens erklären', needs: ['reiche'],
sum: `
<h3>Lehnswesen und Grundherrschaft</h3>
<p>Im Mittelalter gehörte fast alles Land dem König, dem Adel oder der Kirche. Der König vergab Land als <b>Lehen</b> an Gefolgsleute (<b>Vasallen</b>). Dafür schworen sie Treue und leisteten Kriegsdienst. Der Herr musste seine Vasallen schützen – beide hatten <b>gegenseitige Pflichten</b>.</p>
<table class="t"><tr><td><b>Stufe</b></td><td><b>Rechte und Pflichten</b></td></tr>${LEHNS.map(([s, r]) => `<tr><td>${s}</td><td>${r}</td></tr>`).join('')}</table>
<p>Auf dem Land herrschte die <b>Grundherrschaft</b>: Ein <b>Grundherr</b> (Adliger oder Kloster) besaß das Land; die Bauern bewirtschafteten es. Die meisten waren <b>Hörige</b> oder <b>Leibeigene</b>: Sie durften ihr Land nicht verlassen, brauchten für die Heirat die Erlaubnis des Herrn und mussten <b>Abgaben</b> (z. B. den Zehnten, Getreide, Eier, Hühner) zahlen und <b>Frondienste</b> leisten (unbezahlte Arbeit auf den Feldern des Herrn). Dafür bot der Herr Schutz und sprach Recht. Grundherrschaft und Lehnswesen bilden gemeinsam die Grundlage des <b>Feudalismus</b>.</p>
<div class="merk">Die Gesellschaft war in <b>Stände</b> gegliedert, in die man hineingeboren wurde: <b>Klerus</b> (beten), <b>Adel</b> (schützen) und <b>Bauern</b> (arbeiten). Man glaubte, diese Ordnung sei von Gott gewollt.</div>
<h3>Leistungen der Bauern</h3>
<p>Die Bauern veränderten die Landschaft: Sie <b>rodeten</b> Wälder, legten Sümpfe trocken und gründeten neue Dörfer. Viele zogen im 12. und 13. Jahrhundert nach Osten und siedelten östlich von Elbe und Saale (<b>Ostsiedlung</b>), oft angeworben von Grundherren; in der Altmark holte man zum Beispiel Siedler aus Flandern und Holland. Neue Techniken steigerten die Ernten: der <b>Räderpflug</b> mit eiserner Pflugschar, das Kummet für Pferde, Wasser- und Windmühlen und die <b>Dreifelderwirtschaft</b>:</p>
<table class="t"><tr><td><b>Feld</b></td><td><b>Jahr 1</b></td><td><b>Jahr 2</b></td><td><b>Jahr 3</b></td></tr><tr><td>A</td><td>Wintergetreide</td><td>Sommergetreide</td><td>Brache</td></tr><tr><td>B</td><td>Sommergetreide</td><td>Brache</td><td>Wintergetreide</td></tr><tr><td>C</td><td>Brache</td><td>Wintergetreide</td><td>Sommergetreide</td></tr></table>
<p>Jedes Jahr wurden zwei Drittel der Fläche bestellt (vorher bei der Zweifelderwirtschaft nur die Hälfte), und der Boden konnte sich in der <b>Brache</b> erholen. <b>Bildquellen</b> wie Monatsbilder in Kalendern oder die Bilder im <b>Sachsenspiegel</b> (dem berühmten Rechtsbuch des <b>Eike von Repgow</b> aus dem heutigen Sachsen-Anhalt, um 1230) zeigen den Alltag auf dem Land: Pflügen, Säen, Ernten, Abgaben.</p>
<h3>Klöster</h3>
<p>In <b>Klöstern</b> lebten Mönche oder Nonnen nach strengen Regeln, zum Beispiel nach der Regel des heiligen Benedikt: „<b>Ora et labora</b>“ – bete und arbeite. Klöster waren <b>religiöse</b> Zentren (Gebet, Gottesdienst), <b>wirtschaftliche</b> Zentren (große Grundherren mit Feldern, Mühlen, Werkstätten, Gärten) und <b>kulturelle</b> Zentren (Schulen, Bibliotheken; Mönche schrieben Bücher von Hand ab, pflegten Kranke und Arme). Die Menschen glaubten fest an Himmel, Hölle und das Jüngste Gericht; Kirche und Glaube prägten das ganze Leben.</p>
<h3>Die mittelalterliche Stadt</h3>
<p>Ab dem 11. und 12. Jahrhundert wurden viele <b>Städte gegründet</b>, oft an Burgen, Bischofssitzen, Flussübergängen oder Kreuzungen von Handelswegen. In Sachsen-Anhalt etwa Magdeburg, Halle (Salz!), Halberstadt, Quedlinburg, Stendal, Salzwedel, Wernigerode. Typische Merkmale:</p>
<table class="t"><tr><td><b>Merkmal</b></td><td><b>Bedeutung</b></td></tr>${STADT.map(([m, b]) => `<tr><td>${m}</td><td>${b}</td></tr>`).join('')}</table>
<p>Städte erhielten vom Stadtherrn besondere Rechte (<b>Stadtrecht</b>):</p>
<table class="t"><tr><td><b>Recht</b></td><td><b>Bedeutung</b></td></tr>${STADTR.map(([r, b]) => `<tr><td>${r}</td><td>${b}</td></tr>`).join('')}</table>
<p>Das <b>Magdeburger Recht</b> war so angesehen, dass Hunderte Städte in Mittel- und Osteuropa es übernahmen – bis nach Polen, Böhmen und in die Ukraine.</p>
<h3>Wirtschaft und Leben in der Stadt</h3>
<p>Die <b>Handwerker</b> eines Berufs schlossen sich in <b>Zünften</b> zusammen. Die Zunft regelte Preise, Qualität, Ausbildung (Lehrling – Geselle – Meister) und half Witwen und Kranken. Fernhändler verbanden sich in der <b>Hanse</b>, einem Bund von bis zu 200 Städten rund um Nord- und Ostsee (Lübeck als „Königin der Hanse“). Auch Magdeburg, Halle, Stendal, Salzwedel, Tangermünde und Quedlinburg gehörten dazu.</p>
<p>Frei und gleich waren in der Stadt nicht alle: Reiche Kaufleute (<b>Patrizier</b>) beherrschten den Rat; Handwerker erkämpften sich später Mitsprache. Frauen durften in manchen Zünften arbeiten, aber kaum mitbestimmen. <b>Juden</b> hatten oft eigene Viertel, mussten Sonderabgaben zahlen und wurden immer wieder verfolgt, besonders bei der <b>Pest</b> (1347–1351), für die man sie fälschlich verantwortlich machte. Arme, Kranke und Bettler lebten am Rand. Trotzdem zog die Stadt viele an: Arbeit, Märkte, Freiheit von der Grundherrschaft.</p>
<p>Spuren des Mittelalters finden sich heute in Sprichwörtern („etwas auf dem Kerbholz haben“, „jemandem den Fehdehandschuh hinwerfen“), in <b>Rolanden</b>, Kirchen, Stadtmauern und in Orts- und Flurnamen (Orte auf -rode erinnern an Rodungen, z. B. Wernigerode).</p>
<div class="fehl"><b>Typische Fehler:</b> Leibeigene waren keine Sklaven: Sie konnten nicht verkauft werden, hatten aber wenig Freiheit; nicht alle Stadtbewohner waren frei und gleich; die Hanse war ein Städtebund, kein Land; bei der Dreifelderwirtschaft liegt jedes Jahr ein Drittel brach.</div>`,
gens: {
1: [
() => { const [s, r] = pick(LEHNS); return CH(`Welche Stufe im Lehnswesen: <b>${r}</b>?`, s, LEHNS.map(x => x[0])); },
() => { const [s, a] = pick(STAND); return CH(`Welche Aufgabe hatte nach mittelalterlicher Vorstellung der Stand <b>${s}</b>?`, a, STAND.map(x => x[1])); },
() => { const [m, b] = pick(STADT); return CH(`Welches Merkmal einer mittelalterlichen Stadt: <b>${b}</b>?`, m, STADT.map(x => x[0])); },
() => { const [r, b] = pick(STADTR); return CH(`Welches Stadtrecht: <b>${b}</b>?`, r, STADTR.map(x => x[0])); },
PW([
  ['Wie heißt das Land, das ein Herr an einen Vasallen verlieh?', ['Lehen'], ''],
  ['Wie heißt unbezahlte Arbeit der Bauern auf den Feldern des Grundherrn?', ['Frondienst', 'Frondienste'], ''],
  ['Wie heißt der Zusammenschluss der Handwerker eines Berufs?', ['Zunft', 'Zünfte'], ''],
  ['Wie heißt der Bund von Handelsstädten an Nord- und Ostsee?', ['Hanse'], ''],
  ['Wie heißt die Regel „bete und arbeite“ auf Latein?', ['ora et labora'], ''],
  ['Wie heißt das Rechtsbuch Eikes von Repgow?', ['Sachsenspiegel'], ''],
  ['Wie heißt ein Feld, das ein Jahr lang nicht bestellt wird, damit sich der Boden erholt?', ['Brache'], ''],
]),
() => CH('Wie viele Jahre musste ein Höriger in der Stadt leben, um frei zu werden?', 'ein Jahr und einen Tag', ['sieben Jahre', 'einen Monat', 'sein ganzes Leben', 'zehn Jahre'], '„Stadtluft macht frei nach Jahr und Tag.“'),
],
2: [
PK([
  ['Warum gaben sich viele freie Bauern freiwillig in die Abhängigkeit eines Grundherrn?', 'Sie suchten Schutz vor Überfällen und wurden vom Kriegsdienst befreit', ['Weil sie dann keine Abgaben zahlen mussten', 'Weil sie so reich wurden', 'Weil der Papst es befahl']],
  ['Warum steigerte die Dreifelderwirtschaft die Ernten?', 'Zwei Drittel statt der Hälfte der Fläche wurden bestellt, und der Fruchtwechsel schonte den Boden', ['Weil man drei Ernten im Jahr hatte', 'Weil man keinen Pflug mehr brauchte', 'Weil es mehr regnete']],
  ['Warum waren Klöster auch wirtschaftliche Zentren?', 'Sie besaßen viel Land, Mühlen und Werkstätten und waren große Grundherren', ['Weil sie Geld druckten', 'Weil Mönche Händler waren', 'Weil sie Steuern bekamen, ohne Land zu haben']],
  ['Warum zog die Stadt viele Menschen vom Land an?', 'Arbeit, Märkte und die Aussicht, nach Jahr und Tag frei von der Grundherrschaft zu sein', ['Weil es dort keine Arbeit gab', 'Weil die Häuser größer waren als auf dem Land', 'Weil es in der Stadt keine Kirchen gab']],
  ['Warum entstanden Städte oft an Flussübergängen und Handelswegen?', 'Dort kamen viele Händler vorbei; Handel brachte Wohlstand', ['Weil man dort leichter Felder anlegen konnte', 'Weil es dort keine Burgen gab', 'Weil dort keine Menschen lebten']],
], 'Denke an Schutz, Abhängigkeit und Freiheit.'),
() => T('Bringe den Ausbildungsweg im Zunfthandwerk in die richtige Reihenfolge.', A.ord(['Lehrling', 'Geselle (Wanderjahre)', 'Meisterstück', 'Meister mit eigener Werkstatt']), 'Lehrling → Geselle (oft auf Wanderschaft) → Meisterstück → Meister.', 'Wer lernt zuerst?'),
() => { const f = pick([30, 60, 90, 120]); return T(`Ein Dorf hat ${f} Hektar Ackerland. Wie viel Hektar werden bei der Dreifelderwirtschaft jedes Jahr bestellt, und wie viel mehr als bei der Zweifelderwirtschaft?`, [A.num(f * 2 / 3, { u: 'ha', l: 'bestellt' }), A.num(f * 2 / 3 - f / 2, { u: 'ha', l: 'mehr als vorher' })], `Dreifelder: 2/3 · ${f} = <b>${f * 2 / 3} ha</b><br>Zweifelder: 1/2 · ${f} = ${f / 2} ha → <b>${f * 2 / 3 - f / 2} ha</b> mehr`, 'Zwei Drittel gegen die Hälfte.'); },
() => { const e = pick([[300, 10], [600, 10], [450, 10]]); return T(`Ein Bauer erntet ${e[0]} Garben Getreide. Den Zehnten muss er an die Kirche abgeben. Wie viele Garben bleiben ihm?`, [A.num(e[0] * 9 / 10, { u: 'Garben' })], `Zehnter = 1/10 = ${e[0] / 10} Garben; es bleiben ${e[0]} − ${e[0] / 10} = <b>${e[0] * 9 / 10} Garben</b> (und davon gehen noch weitere Abgaben ab)`, 'Der Zehnte ist ein Zehntel.'); },
],
3: [
PK([
  ['Ein Monatsbild im Kalender eines Adligen zeigt fröhliche Bauern bei der Ernte vor einer prächtigen Burg. Was ist beim Auswerten zu bedenken?', 'Das Bild entstand für den Adligen und zeigt eine geordnete, idealisierte Welt; die harte Arbeit und die Abgaben stehen nicht im Vordergrund', ['Es zeigt genau, wie glücklich die Bauern waren', 'Es ist eine Darstellung von heute', 'Bilder können keine Quellen sein']],
  ['Ein Grundherr verlangt mehr Frondienste, gerade zur Erntezeit. Welche Folge ist für die Hörigen am schwerwiegendsten?', 'Ihre eigene Ernte bleibt liegen und verdirbt; Hunger droht', ['Sie werden reicher', 'Sie dürfen in die Stadt ziehen', 'Sie werden Ritter']],
  ['Nach der Pest 1347–1351 fehlten überall Arbeitskräfte. Wie veränderte sich die Lage der überlebenden Bauern und Handwerker eher?', 'Sie waren gefragter und konnten oft bessere Bedingungen oder Löhne durchsetzen', ['Ihre Lage wurde immer schlechter, weil es zu viele gab', 'Sie mussten alle ins Kloster', 'Sie verloren alle Rechte']],
  ['Ein Mittelaltermarkt wirbt mit „echtem Mittelalter“, Met und Ritterspielen. Wie beurteilst du das?', 'Es ist eine unterhaltsame, kommerzielle Inszenierung; vieles ist vereinfacht oder erfunden, Armut und Krankheit fehlen', ['Es ist eine genaue Quelle', 'Es ist eine Fälschung und verboten', 'Es zeigt das Leben aller Menschen im Mittelalter']],
], 'Frage, wer etwas für wen gemacht hat, und denke an Folgen.'),
() => { const ev = [[919, 'Heinrich I. wird König'], [1150, 'Beginn vieler Stadtgründungen und der Ostsiedlung'], [1230, 'Sachsenspiegel des Eike von Repgow'], [1347, 'Die Pest erreicht Europa'], [1453, 'Konstantinopel wird erobert']], s = shuffle(ev).slice(0, 4).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse des Mittelalters zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Kleinere Zahl zuerst.'); },
() => { const ps = shuffle([['Patrizier', 'reiche Kaufleute, beherrschen den Rat'], ['Handwerksmeister', 'in Zünften, erkämpfen Mitsprache'], ['Juden', 'eigene Viertel, Sonderabgaben, oft verfolgt'], ['Arme und Bettler', 'ohne Bürgerrecht, am Rand der Stadt']]);
  return T('Ordne jeder Gruppe in der mittelalterlichen Stadt ihre Stellung zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Nicht alle Stadtbewohner waren gleich.'); },
],
} });
}
