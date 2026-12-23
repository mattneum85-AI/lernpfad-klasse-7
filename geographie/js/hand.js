// Geographie – Aufgaben für die Hand: Karten ordnen und zuordnen, Werte auf einer Skala einstellen (Bausteine in gemeinsam/hand.js).
{
const { pick, shuffle, A, HADD, N } = LP;
const T = (q, a, sol, hint) => ({ q, a, sol, hint, fig: '' });
HADD('deutschland', 1, [
  () => T('Ordne die Großlandschaften Deutschlands von Norden nach Süden.', A.ord(['Küste', 'Norddeutsches Tiefland', 'Mittelgebirgsland', 'Alpenvorland', 'Alpen']),
    'Küste → Norddeutsches Tiefland → Mittelgebirgsland → Alpenvorland → Alpen. Das Land steigt von Norden nach Süden an.', 'Im Norden ist das Meer, im Süden die höchsten Berge.'),
  () => { const ps = shuffle([['Sachsen-Anhalt', 'Magdeburg'], ['Sachsen', 'Dresden'], ['Thüringen', 'Erfurt'], ['Niedersachsen', 'Hannover'], ['Brandenburg', 'Potsdam'], ['Bayern', 'München'], ['Hessen', 'Wiesbaden'], ['Schleswig-Holstein', 'Kiel']]).slice(0, 4);
    return T('Ordne jedem Bundesland seine Landeshauptstadt zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Denke an die Tabelle der Bundesländer.'); },
]);
HADD('deutschland', 2, [
  () => T('Die Elbe fließt von der Quelle zur Mündung. Ordne die Städte in Fließrichtung.', A.ord(['Dresden', 'Wittenberg', 'Magdeburg', 'Hamburg', 'Cuxhaven']),
    'Dresden → Lutherstadt Wittenberg → Magdeburg → Hamburg → Cuxhaven (Mündung in die Nordsee).', 'Die Elbe kommt aus Tschechien und mündet in die Nordsee.'),
]);
HADD('europa', 1, [
  () => T('Ordne die Formen der glazialen Serie vom Gletscher aus nach außen.', A.ord(['Grundmoräne', 'Endmoräne', 'Sander', 'Urstromtal']),
    'Unter dem Gletscher die Grundmoräne, an seinem Rand die Endmoräne, davor der Sander, ganz außen das Urstromtal.', 'Was liegt unter dem Eis, was an seinem Rand?'),
]);
HADD('europa', 2, [
  () => T('Ordne die Höhenstufen der Nordalpen von unten nach oben.', A.ord(['Laub- und Mischwald', 'Nadelwald', 'Matten (Almen)', 'Fels und Schutt', 'Schnee und Eis']),
    'Laub- und Mischwald → Nadelwald → Matten → Fels und Schutt → Schnee und Eis.', 'Mit der Höhe wird es kälter.'),
]);
HADD('ordnung', 1, [
  () => { const z = pick([['New York', -5], ['Rio de Janeiro', -3], ['London', 0], ['Moskau', 3], ['Dubai', 4], ['Peking', 8], ['Tokio', 9], ['Los Angeles', -8]]);
    return T(`Stelle auf der Skala ein, wie viele Stunden die Zeitzone von <b>${z[0]}</b> von der Weltzeit UTC abweicht (Westen minus, Osten plus).`, A.nl(-12, 12, z[1], [[-12, '−12'], [0, '0 (UTC)'], [12, '+12']], { big: 3 }),
      `${z[0]}: UTC ${z[1] >= 0 ? '+' : '−'} ${Math.abs(z[1])}.`, 'Je 15° nach Osten eine Stunde mehr.'); },
]);
HADD('ordnung', 2, [
  () => { const b = pick([0, 15, 30, 45, 60, 75, 90]), s = pick(['N', 'S']), v = s === 'N' ? b : -b;
    return T(`Stelle die geographische Breite (ein Strich = 15°) <b>${b === 0 ? '0° (Äquator)' : b + '° ' + s}</b> ein.`, A.nl(-6, 6, v / 15, [[-6, '90° S'], [-2, '30° S'], [0, '0°'], [2, '30° N'], [6, '90° N']]),
      `${b}° ${b ? (s === 'N' ? 'nördlich' : 'südlich') + ' des Äquators' : ''}.`, 'Nördliche Breite nach rechts, südliche nach links.'); },
]);
HADD('tropen', 1, [
  () => T('Ordne die Vegetationszonen vom Äquator bis zum Wendekreis (immer weniger humide Monate).', A.ord(['tropischer Regenwald', 'Feuchtsavanne', 'Trockensavanne', 'Dornsavanne', 'Wüste']),
    'Regenwald (10–12) → Feuchtsavanne (7–9) → Trockensavanne (5–6) → Dornsavanne (2–4) → Wüste.', 'Am Äquator regnet es am längsten.'),
]);
HADD('tropen', 2, [
  () => T('Bringe den Passatkreislauf in die richtige Reihenfolge, beginnend am Äquator.', A.ord(['Luft erhitzt sich und steigt auf', 'Wolken und Zenitalregen', 'Luft strömt in der Höhe zu den Wendekreisen', 'Luft sinkt ab und wird trocken', 'Passat weht am Boden zurück zum Äquator']),
    'Aufsteigen → Regen → Höhenströmung → Absinken (Wüsten) → Passat.', 'Warme Luft steigt, kalte sinkt.'),
]);
HADD('erdgestalt', 1, [
  () => T('Ordne die Schalen der Erde von außen nach innen.', A.ord(['Erdkruste', 'Erdmantel', 'äußerer Kern', 'innerer Kern']),
    'Erdkruste → Erdmantel → äußerer Kern (flüssig) → innerer Kern (fest).', 'Wie bei einem Pfirsich: Haut, Fruchtfleisch, Kern.'),
]);
HADD('erdgestalt', 2, [
  () => { const ps = shuffle([['Granit', 'Magmatit'], ['Sandstein', 'Sedimentgestein'], ['Marmor', 'Metamorphit']]);
    return T('Ordne jedem Gestein seine Gesteinsgruppe zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), 'Granit: Magmatit; Sandstein: Sedimentgestein; Marmor: Metamorphit.', 'Erstarrt, abgelagert oder umgewandelt?'); },
]);
HADD('russland', 1, [
  () => T('Ordne die Vegetationszonen Russlands von Norden nach Süden.', A.ord(['Tundra', 'Taiga', 'Mischwald', 'Steppe']),
    'Tundra → Taiga → Mischwald → Steppe.', 'Im Norden ist es am kältesten.'),
]);
HADD('meer', 1, [
  () => T('Ordne die Teile des Meeresbodens von der Küste zur Mitte des Ozeans.', A.ord(['Schelf', 'Kontinentalabhang', 'Tiefseebecken', 'ozeanischer Rücken']),
    'Schelf (bis 200 m) → Kontinentalabhang → Tiefseebecken → ozeanischer Rücken in der Mitte.', 'An der Küste ist es flach.'),
]);
}
