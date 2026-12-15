// Chemie – Aufgaben für die Hand: Karten ordnen und zuordnen (Bausteine in gemeinsam/hand.js).
{
const { pick, shuffle, N, A, HADD } = LP;
const T = (q, a, sol, hint) => ({ q, a, sol, hint, fig: '' });
// pH-Werte wie im Merkwissen (Basen & pH); nur Paare mit deutlich verschiedenem pH-Wert
const PH = [['Magensaft', 1.5], ['Essig', 3], ['Kaffee', 5], ['reines Wasser', 7], ['Meerwasser', 8], ['Seifenlauge', 10], ['Kalkwasser', 12], ['Abflussreiniger', 13.5]];
HADD('basen', 1, [
  () => { const ps = shuffle(PH).slice(0, 4).sort((x, y) => x[1] - y[1]);
    return T('Ordne die Lösungen nach ihrem pH-Wert: von sauer über neutral bis basisch.', A.ord(ps.map(p => p[0])),
      ps.map(p => `${p[0]}: pH ${N(p[1])}`).join('; ') + '. Unter 7 sauer, 7 neutral, über 7 basisch.', 'Sauer schmeckt man (Essig), basisch fühlt sich seifig an. Reines Wasser ist neutral.'); },
]);
const EL = [['Natrium', 'Na'], ['Kalium', 'K'], ['Eisen', 'Fe'], ['Kupfer', 'Cu'], ['Silber', 'Ag'], ['Gold', 'Au'], ['Zink', 'Zn'], ['Blei', 'Pb'], ['Calcium', 'Ca'], ['Magnesium', 'Mg'], ['Aluminium', 'Al'], ['Quecksilber', 'Hg']];
HADD('metalle', 1, [
  () => { const ps = shuffle(EL).slice(0, 4);
    return T('Ordne jedem Metall sein Elementsymbol zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }),
      ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '. Manche Symbole kommen aus dem Lateinischen, z. B. Fe von ferrum (Eisen), Cu von cuprum (Kupfer), Ag von argentum (Silber), Au von aurum (Gold).', 'Einige Symbole kommen von lateinischen Namen.'); },
]);
const TR = [['Sand und Wasser', 'Filtrieren'], ['Salzwasser (das Salz gewinnen)', 'Eindampfen'], ['Farbstoffe in Filzstifttinte', 'Chromatografie'], ['Eisenspäne und Sand', 'Magnettrennung'], ['Öl und Wasser', 'Scheidetrichter'], ['Alkohol und Wasser', 'Destillieren']];
HADD('stoffe', 2, [
  () => { const ps = shuffle(TR).slice(0, 4);
    return T('Ordne jedem Gemisch das passende Trennverfahren zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }),
      ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '. Getrennt wird nach einer Eigenschaft, in der sich die Stoffe unterscheiden (Teilchengröße, Löslichkeit, Magnetismus, Dichte, Siedetemperatur).', 'Worin unterscheiden sich die beiden Stoffe: Größe, Dichte, Siedetemperatur, Magnetismus?'); },
]);
HADD('luft', 1, [
  () => T('Ordne die Bestandteile der trockenen Luft nach ihrem Anteil. Der größte Anteil kommt zuerst.', A.ord(['Stickstoff', 'Sauerstoff', 'Argon', 'Kohlenstoffdioxid']),
    'Stickstoff etwa 78 %, Sauerstoff etwa 21 %, Argon 0,93 %, Kohlenstoffdioxid 0,04 % (Volumenanteile).', 'Fast vier Fünftel der Luft sind ein Gas, das nicht brennt und nicht atmet.'),
]);
}
