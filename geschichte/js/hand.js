// Geschichte – Aufgaben für die Hand: Ereignisse auf dem Zeitstrahl einstellen, Karten ordnen und zuordnen (Bausteine in gemeinsam/hand.js).
{
const { pick, shuffle, A, HADD, N } = LP;
const T = (q, a, sol, hint) => ({ q, a, sol, hint, fig: '' });
const Y = y => y < 0 ? `${N(-y)} v. Chr.` : `${y}`;
// Zeitstrahl von a bis b, ein Schritt = st Jahre; Ereignis im Jahr y. Abweichung bis zu einem halben Schritt zählt als richtig.
const ZS = (y, a, b, st, labs) => A.nl(0, (b - a) / st, (y - a) / st, labs.map(l => [(l - a) / st, l === 0 ? 'Chr. Geb.' : Y(l)]), { tol: .5, big: Math.max(1, Math.round((labs[1] - labs[0]) / st)) });
const zsAufg = (ev, a, b, st, labs, txt) => () => { const [y, e] = pick(ev); return T(`Stelle auf dem Zeitstrahl ein, wann dies geschah: <b>${e}</b>. (Ein kleiner Strich = ${N(st)} Jahre${txt ? '; ' + txt : ''}.)`, ZS(y, a, b, st, labs), `<b>${Y(y)}</b>: ${e}.`, 'Suche zuerst die beschrifteten Striche, dann zähle die kleinen Schritte.'); };

HADD('quellen', 1, [
  zsAufg([[-2000, 'ein Jahr 2 000 Jahre vor Christi Geburt'], [-1000, '1 000 v. Chr.'], [500, '500 n. Chr. (Beginn des Mittelalters)'], [1500, '1500 (Beginn der Neuzeit)'], [-500, '500 v. Chr.']], -3000, 2000, 250, [-3000, -2000, -1000, 0, 1000, 2000], 'links von Christi Geburt wird rückwärts gezählt'),
  () => T('Ordne die Epochen zeitlich.', A.ord(['Ur- und Frühgeschichte', 'Antike', 'Mittelalter', 'Neuzeit']), 'Ur- und Frühgeschichte → Antike → Mittelalter (ab etwa 500) → Neuzeit (ab etwa 1500).', 'Die Steinzeit kommt zuerst.'),
]);
HADD('quellen', 2, [
  () => { const ps = shuffle([['Faustkeil', 'Sachquelle'], ['Urkunde', 'Schriftquelle'], ['Höhlenmalerei', 'Bildquelle'], ['Zeitzeugen-Interview', 'mündliche Quelle']]); return T('Ordne jeder Quelle ihre Quellenart zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Gegenstand, Text, Bild oder Erzählung?'); },
]);
HADD('steinzeit', 1, [
  () => T('Ordne die Zeitalter der Frühgeschichte.', A.ord(['Altsteinzeit', 'Jungsteinzeit', 'Bronzezeit', 'Eisenzeit']), 'Altsteinzeit → Jungsteinzeit → Bronzezeit (ab etwa 2200 v. Chr.) → Eisenzeit (ab etwa 800 v. Chr.).', 'Erst Stein, dann Metall.'),
]);
HADD('steinzeit', 2, [
  zsAufg([[-5500, 'Ackerbau erreicht Mitteleuropa'], [-4900, 'Kreisgrabenanlage von Goseck'], [-3300, 'Ötzi stirbt in den Alpen'], [-1600, 'Himmelsscheibe von Nebra'], [-2200, 'Beginn der Bronzezeit in Mitteleuropa']], -6000, 0, 250, [-6000, -4000, -2000, 0]),
]);
HADD('aegypten', 1, [
  () => T('Ordne die Gesellschaft Ägyptens von oben nach unten.', A.ord(['Pharao', 'Wesir und Priester', 'Schreiber', 'Handwerker', 'Bauern']), 'Pharao → Wesir und Priester → Schreiber → Handwerker → Bauern (darunter Sklaven).', 'Wer hatte die meiste Macht?'),
]);
HADD('aegypten', 2, [
  zsAufg([[-3000, 'Vereinigung Ägyptens'], [-2560, 'Bau der Cheops-Pyramide'], [-1330, 'Tutanchamun regiert'], [-30, 'Ägypten wird römische Provinz']], -3500, 0, 125, [-3500, -2500, -1500, -500, 0]),
]);
HADD('antike', 1, [
  () => { const ps = shuffle([['Zeus', 'Jupiter'], ['Poseidon', 'Neptun'], ['Ares', 'Mars'], ['Aphrodite', 'Venus']]); return T('Ordne jedem griechischen Gott seinen römischen Namen zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Planetennamen helfen: Mars, Venus, Jupiter, Neptun.'); },
]);
HADD('antike', 2, [
  zsAufg([[-776, 'erste Olympische Spiele'], [-753, 'Gründung Roms (Sage)'], [-509, 'Rom wird Republik'], [-44, 'Ermordung Caesars'], [9, 'Varusschlacht'], [395, 'Teilung des Römischen Reiches']], -800, 400, 50, [-800, -400, 0, 400]),
]);
HADD('reiche', 1, [
  () => T('Ordne die Ereignisse vom Ende Roms bis zu Otto dem Großen.', A.ord(['Teilung des Römischen Reiches', 'Hedschra Mohammeds', 'Kaiserkrönung Karls des Großen', 'Kaiserkrönung Ottos I.']), '395 Teilung → 622 Hedschra → 800 Karl der Große → 962 Otto I.', '395, 622, 800, 962.'),
]);
HADD('reiche', 2, [
  zsAufg([[919, 'Heinrich I. wird König'], [936, 'Otto I. wird gekrönt'], [955, 'Schlacht auf dem Lechfeld'], [962, 'Kaiserkrönung Ottos I.'], [968, 'Gründung des Erzbistums Magdeburg'], [973, 'Otto I. stirbt']], 910, 980, 5, [910, 930, 950, 970]),
]);
HADD('mittelalter', 1, [
  () => T('Ordne die Lehnspyramide von oben nach unten.', A.ord(['König', 'Kronvasallen', 'Untervasallen', 'Bauern']), 'König → Kronvasallen (Herzöge, Grafen, Bischöfe) → Untervasallen (Ritter) → Bauern.', 'Wer vergibt das Land zuerst?'),
]);
HADD('mittelalter', 2, [
  () => { const ps = shuffle([['Markt', 'Handel an festen Tagen'], ['Rathaus', 'Sitz des Rates'], ['Stadtmauer', 'Schutz'], ['Roland', 'Zeichen für Marktrecht und Gericht']]); return T('Ordne jedem Merkmal der Stadt seine Bedeutung zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Wofür war jedes Gebäude da?'); },
]);
HADD('entdeckung', 1, [
  zsAufg([[1453, 'Osmanen erobern Konstantinopel'], [1488, 'Dias umsegelt die Südspitze Afrikas'], [1492, 'Kolumbus erreicht die Karibik'], [1498, 'Vasco da Gama erreicht Indien'], [1521, 'Fall Tenochtitlans'], [1533, 'Ende des Inkareiches']], 1440, 1540, 5, [1440, 1480, 1520]),
]);
HADD('entdeckung', 2, [
  () => { const ps = shuffle([['Europa → Afrika', 'Waffen und Stoffe'], ['Afrika → Amerika', 'versklavte Menschen'], ['Amerika → Europa', 'Zucker und Silber']]); return T('Dreieckshandel: Ordne jeder Route zu, was transportiert wurde.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Plantagenprodukte gingen nach Europa.'); },
]);
HADD('reformation', 1, [
  zsAufg([[1450, 'Gutenberg entwickelt den Buchdruck (um 1450)'], [1517, '95 Thesen'], [1521, 'Reichstag zu Worms'], [1525, 'Bauernkrieg'], [1546, 'Luther stirbt'], [1555, 'Augsburger Religionsfriede']], 1440, 1560, 5, [1440, 1480, 1520, 1560]),
]);
HADD('reformation', 2, [
  () => T('Bringe Luthers Lebensstationen in die richtige Reihenfolge.', A.ord(['Geburt in Eisleben', 'Schule in Magdeburg', 'Professor in Wittenberg', 'Thesen gegen den Ablass', 'Reichstag in Worms', 'Bibelübersetzung auf der Wartburg']), 'Eisleben (1483) → Magdeburg (1497) → Wittenberg → Thesen (1517) → Worms (1521) → Wartburg (1521/22).', 'Erst Kindheit und Schule, dann Beruf.'),
]);
HADD('absolutismus', 1, [
  () => { const ps = shuffle([['stehendes Heer', 'Macht nach innen und außen'], ['Hofstaat', 'Kontrolle über den Adel'], ['Merkantilismus', 'Geld für den Staat'], ['Herrscherporträt', 'Selbstdarstellung']]); return T('Ordne jedem Mittel des Absolutismus seinen Zweck zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Wozu brauchte der König das jeweils?'); },
]);
HADD('absolutismus', 2, [
  zsAufg([[1643, 'Ludwig XIV. wird König'], [1661, 'Ludwig regiert selbst'], [1682, 'Hof zieht nach Versailles'], [1685, 'Edikt von Potsdam'], [1701, 'Preußen wird Königreich'], [1715, 'Tod Ludwigs XIV.']], 1640, 1720, 5, [1640, 1680, 1720]),
]);
HADD('revolution', 1, [
  () => { const ps = shuffle([['Legislative', 'Gesetze machen'], ['Exekutive', 'Gesetze ausführen'], ['Judikative', 'Recht sprechen']]); return T('Ordne jeder Gewalt ihre Aufgabe zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Lateinisch legis = Gesetz, iudex = Richter.'); },
]);
HADD('revolution', 2, [
  () => T('Bringe die Ereignisse von 1789 in die richtige Reihenfolge.', A.ord(['Generalstände treten zusammen', 'Dritter Stand erklärt sich zur Nationalversammlung', 'Ballhausschwur', 'Sturm auf die Bastille', 'Erklärung der Menschen- und Bürgerrechte']), '5. Mai → 17. Juni → 20. Juni → 14. Juli → 26. August 1789.', 'Mai, Juni, Juni, Juli, August.'),
  zsAufg([[1776, 'Unabhängigkeitserklärung der USA'], [1789, 'Sturm auf die Bastille'], [1791, 'erste Verfassung'], [1792, 'Frankreich wird Republik'], [1793, 'Hinrichtung Ludwigs XVI.'], [1799, 'Napoleon übernimmt die Macht']], 1770, 1800, 1, [1770, 1780, 1790, 1800]),
]);
HADD('nation', 1, [
  zsAufg([[1806, 'Ende des Heiligen Römischen Reiches'], [1813, 'Völkerschlacht bei Leipzig'], [1815, 'Wiener Kongress'], [1832, 'Hambacher Fest'], [1848, 'Paulskirche'], [1871, 'Reichsgründung']], 1800, 1880, 1, [1800, 1820, 1840, 1860, 1880]),
]);
HADD('nation', 2, [
  () => T('Ordne die Einigungskriege und die Reichsgründung.', A.ord(['Krieg gegen Dänemark', 'Krieg gegen Österreich', 'Krieg gegen Frankreich', 'Kaiserproklamation in Versailles']), '1864 → 1866 → 1870/71 → 18. Januar 1871.', 'Bismarcks drei Kriege, dann der Kaiser.'),
]);
HADD('industrie', 1, [
  () => { const ps = shuffle([['Staat', 'Sozialversicherung'], ['Arbeiterbewegung', 'Gewerkschaften und Streiks'], ['Kirchen', 'Hilfe für Arme und Gesellen'], ['Unternehmer', 'Werkswohnungen']]); return T('Ordne jedem Akteur seine Antwort auf die soziale Frage zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Wer hatte welche Mittel?'); },
]);
HADD('industrie', 2, [
  zsAufg([[1769, 'Watts Dampfmaschine'], [1835, 'erste deutsche Eisenbahn'], [1848, 'Kommunistisches Manifest'], [1883, 'Krankenversicherung'], [1889, 'Rentenversicherung']], 1760, 1900, 5, [1760, 1800, 1840, 1880]),
]);
HADD('kaiserreich', 1, [
  () => { const ps = shuffle([['Kaiser', 'ernennt den Kanzler'], ['Reichskanzler', 'leitet die Regierung'], ['Bundesrat', 'vertritt die Fürsten'], ['Reichstag', 'wird gewählt']]); return T('Ordne jedem Verfassungsorgan seine Rolle zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Wer ist gewählt, wer ernannt?'); },
]);
HADD('kaiserreich', 2, [
  zsAufg([[1871, 'Reichsgründung'], [1872, 'Schulaufsichtsgesetz (Kulturkampf)'], [1878, 'Sozialistengesetz'], [1883, 'Krankenversicherung'], [1888, 'Dreikaiserjahr'], [1890, 'Entlassung Bismarcks'], [1896, 'Kyffhäuserdenkmal']], 1870, 1900, 1, [1870, 1880, 1890, 1900]),
]);
HADD('imperialismus', 1, [
  () => T('Ordne die ehemaligen deutschen Kolonien den heutigen Staaten zu.', A.ord(['Namibia', 'Tansania', 'Kamerun', 'Togo'], { lab: ['Deutsch-Südwestafrika', 'Deutsch-Ostafrika', 'Kamerun', 'Togo'] }), 'Deutsch-Südwestafrika: Namibia; Deutsch-Ostafrika: Tansania (mit Ruanda und Burundi); Kamerun: Kamerun; Togo: Togo.', 'Zwei Namen sind geblieben.'),
]);
HADD('imperialismus', 2, [
  zsAufg([[1884, 'erste deutsche Kolonien, Berliner Konferenz'], [1897, 'Besetzung von Kiautschou'], [1900, 'Boxeraufstand'], [1904, 'Krieg gegen Herero und Nama beginnt'], [1905, 'Maji-Maji-Krieg beginnt'], [1919, 'Verlust aller Kolonien']], 1880, 1920, 1, [1880, 1890, 1900, 1910, 1920]),
]);
}
