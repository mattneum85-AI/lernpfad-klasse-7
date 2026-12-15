// Biologie – Aufgaben für die Hand: Karten ordnen und zuordnen (Bausteine in gemeinsam/hand.js).
{
const { pick, shuffle, A, HADD } = LP;
const T = (q, a, sol, hint) => ({ q, a, sol, hint, fig: '' });
HADD('zelle', 1, [
  () => T('Ordne die Systemebenen vom Kleinsten zum Größten.', A.ord(['Zelle', 'Gewebe', 'Organ', 'Organsystem', 'Organismus']),
    'Zelle → Gewebe (viele gleichartige Zellen) → Organ (z. B. Herz) → Organsystem (z. B. Blutkreislauf) → Organismus (das ganze Lebewesen).', 'Viele gleiche Zellen bilden ein Gewebe. Mehrere Organe arbeiten in einem Organsystem zusammen.'),
]);
HADD('ernaehrung', 1, [
  () => T('Bringe die Stationen der Verdauung in die Reihenfolge, die die Nahrung durchläuft.', A.ord(['Mund', 'Speiseröhre', 'Magen', 'Dünndarm', 'Dickdarm']),
    'Mund (zerkleinern, Speichel) → Speiseröhre → Magen (Magensaft) → Dünndarm (Nährstoffe gelangen ins Blut) → Dickdarm (Wasser wird entzogen).', 'Der lange Dünndarm kommt vor dem Dickdarm.'),
]);
const NAW = [['Stärke', 'Iod-Kaliumiodid-Lösung'], ['Glucose (Traubenzucker)', 'Glucose-Teststreifen'], ['Eiweiß (Protein)', 'Biuret-Probe'], ['Fett', 'Fettfleckprobe']];
HADD('ernaehrung', 2, [
  () => { const ps = shuffle(NAW);
    return T('Ordne jedem Nährstoff den passenden Nachweis zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }),
      'Stärke: Iod-Kaliumiodid-Lösung färbt blauviolett bis schwarz; Glucose: Testfeld des Teststreifens verfärbt sich; Eiweiß: Biuret-Probe färbt violett; Fett: auf Papier bleibt ein durchscheinender Fleck.', 'Welcher Nachweis funktioniert sogar mit einem Blatt Papier?'); },
]);
HADD('kreislauf', 2, [
  () => T('Das Blut kommt aus dem Körper über die Hohlvene zum Herzen. Bringe die Stationen in die richtige Reihenfolge, beginnend beim rechten Vorhof.', A.ord(['rechter Vorhof', 'rechte Herzkammer', 'Lungenarterie', 'Lunge', 'linker Vorhof', 'linke Herzkammer', 'Aorta']),
    'Rechter Vorhof → rechte Herzkammer → Lungenarterie → Lunge (Blut nimmt Sauerstoff auf) → über die Lungenvene in den linken Vorhof → linke Herzkammer → Aorta → Körper.', 'Rechte Herzhälfte: sauerstoffarmes Blut zur Lunge. Linke Herzhälfte: sauerstoffreiches Blut in den Körper.'),
]);
HADD('wirbellose', 1, [
  () => T('Ordne die Stadien der vollständigen Metamorphose eines Schmetterlings.', A.ord(['Ei', 'Larve (Raupe)', 'Puppe', 'Vollinsekt (Falter)']),
    'Ei → Larve (Raupe) → Puppe → Vollinsekt. Bei der vollständigen Metamorphose gibt es ein Puppenstadium.', 'Bei der vollständigen Metamorphose gibt es eine Puppe.'),
]);
HADD('samenpflanzen', 1, [
  () => T('Bringe die Schritte von der Blüte bis zur neuen Pflanze in die richtige Reihenfolge.', A.ord(['Bestäubung', 'Befruchtung', 'Samen und Frucht entstehen', 'Keimung']),
    'Bestäubung (Pollen gelangt auf die Narbe) → Befruchtung (Pollenschlauch wächst zur Eizelle) → aus dem Fruchtknoten entsteht die Frucht mit Samen → der Samen keimt.', 'Erst muss der Pollen auf die Narbe gelangen.'),
]);
}
