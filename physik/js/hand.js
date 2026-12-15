// Physik – Aufgaben für die Hand: Karten ordnen und zuordnen, Thermometer einstellen (Bausteine in gemeinsam/hand.js).
{
const { R, pick, shuffle, N, A, HADD } = LP;
const T = (q, a, sol, hint) => ({ q, a, sol, hint, fig: '' });

/* Größen und Einheiten */
const GE6 = [['Länge', 'Meter (m)'], ['Masse', 'Kilogramm (kg)'], ['Zeit', 'Sekunde (s)'], ['Temperatur', 'Grad Celsius (°C)'], ['Volumen', 'Kubikmeter (m³)'], ['Geschwindigkeit', 'Meter pro Sekunde (m/s)']];
HADD('messen', 1, [
  () => { const ps = shuffle(GE6).slice(0, 4);
    return T('Ordne jeder physikalischen Größe ihre Einheit zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }),
      ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Denk an Alltagsbeispiele: Wie misst man eine Strecke, ein Gewicht, eine Dauer?'); },
]);
const GE78 = [['Kraft', 'Newton (N)'], ['Arbeit', 'Joule (J)'], ['Leistung', 'Watt (W)'], ['Druck', 'Pascal (Pa)'], ['Stromstärke', 'Ampere (A)'], ['Spannung', 'Volt (V)'], ['Widerstand', 'Ohm (Ω)'], ['Dichte', 'Gramm pro Kubikzentimeter (g/cm³)']];
HADD('stromkreise', 1, [
  () => { const ps = shuffle(GE78).slice(0, 4);
    return T('Ordne jeder Größe ihre Einheit zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }),
      ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Viele Einheiten sind nach Forschern benannt: Newton, Watt, Volt, Ampere, Ohm.'); },
]);

/* Dichte */
const DI = [['Styropor', 0.02], ['Kork', 0.24], ['Holz (Fichte)', 0.5], ['Eis', 0.92], ['Wasser', 1.0], ['Aluminium', 2.7], ['Eisen', 7.9], ['Blei', 11.3], ['Gold', 19.3]];
HADD('koerper', 1, [
  () => { const ps = shuffle(DI).slice(0, 4).sort((x, y) => x[1] - y[1]);
    return T('Ordne die Stoffe nach ihrer Dichte. Der Stoff mit der kleinsten Dichte kommt zuerst.', A.ord(ps.map(p => p[0])),
      ps.map(p => `${p[0]}: ${N(p[1])} g/cm³`).join('; ') + '. Was leichter als Wasser ist (unter 1 g/cm³), schwimmt.', 'Was schwimmt auf Wasser, was geht unter? Metalle haben eine große Dichte.'); },
]);

/* Temperatur: Thermometer von −20 °C bis 50 °C, ein Strich = 5 °C */
const TL = [[0, '−20'], [2, '−10'], [4, '0'], [6, '10'], [8, '20'], [10, '30'], [12, '40'], [14, '50']];
HADD('waerme6', 1, [
  () => { const tt = pick([-20, -15, -10, -5, 5, 10, 15, 20, 25, 30, 35, 40, 45]);
    return T(`Stelle am Thermometer <b>${N(tt)} °C</b> ein. Ein Strich sind 5 °C.`, A.nl(0, 14, (tt + 20) / 5, TL),
      `${tt < 0 ? `${N(tt)} °C liegt unter dem Gefrierpunkt, also links von der 0.` : `${N(tt)} °C liegt rechts von der 0.`} Von 0 aus sind es ${Math.abs(tt) / 5} Striche.`, 'Suche zuerst die 0. Unter 0 °C ist es kälter als der Gefrierpunkt von Wasser.'); },
]);
HADD('waerme6', 2, [
  () => { const t = R(-4, 10) * 5, K = t + 273;
    return T(`Stelle die Temperatur ein, die <b>${K} K</b> entspricht. Die Skala zeigt °C, ein Strich sind 5 °C.`, A.nl(0, 14, (t + 20) / 5, TL),
      `Celsius = Kelvin − 273: ${K} − 273 = <b>${N(t)} °C</b>.`, '0 °C sind 273 K. Rechne Kelvin minus 273.'); },
]);

/* Viertaktmotor */
HADD('gase', 1, [
  () => T('Bringe die vier Takte des Ottomotors in die richtige Reihenfolge. Beginne mit dem Takt, in dem frisches Gemisch in den Zylinder strömt.', A.ord(['Ansaugen', 'Verdichten', 'Arbeiten', 'Ausstoßen']),
    '1. Ansaugen (Kolben geht nach unten, Gemisch strömt ein), 2. Verdichten (Kolben drückt das Gemisch zusammen), 3. Arbeiten (Zündung, das Gas dehnt sich aus und drückt den Kolben), 4. Ausstoßen (Abgase werden hinausgeschoben).', 'Merkhilfe: Saugen – Pressen – Zünden – Ausstoßen.'),
]);

/* Energieumwandlung */
const EK = [
  ['Wasserkraftwerk', ['Lageenergie des Wassers', 'Bewegungsenergie', 'elektrische Energie']],
  ['Taschenlampe', ['chemische Energie (Batterie)', 'elektrische Energie', 'Licht']],
  ['Fahrrad mit Dynamo', ['chemische Energie (Nahrung)', 'Bewegungsenergie', 'elektrische Energie', 'Licht']],
  ['Pfeil und Bogen', ['Spannenergie', 'Bewegungsenergie']],
  ['Solarzelle am Taschenrechner', ['Licht', 'elektrische Energie']],
  ['Elektroauto', ['chemische Energie (Akku)', 'elektrische Energie', 'Bewegungsenergie']],
];
HADD('kraefte', 2, [
  () => { const e = pick(EK.filter(x => x[1].length >= 3));
    return T(`<b>${e[0]}:</b> Bringe die Energieformen in die Reihenfolge, in der die Energie umgewandelt wird.`, A.ord(e[1]),
      `${e[0]}: ${e[1].join(' → ')}. Bei jeder Umwandlung geht auch ein Teil als thermische Energie (Wärme) an die Umgebung.`, 'Wo steckt die Energie am Anfang? Was soll am Ende herauskommen?'); },
]);
}
