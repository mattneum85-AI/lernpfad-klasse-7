// Chemie – Wissensabfrage für das Arbeitsblatt („Das brauchst du“).
// Je Modul kurze Fragen nach Begriff, Regel oder Vorgehen, die man für die Aufgaben braucht. [Frage, Antwort]
LP.WISSEN = Object.assign(LP.WISSEN || {}, {
  'fundament': [
    ['Wie berechnest du die Dichte?', 'ρ = m : V, Einheit g/cm³ (oder g/ml).'],
    ['Wann ist ein Stoff flüssig?', 'Zwischen Schmelz- und Siedetemperatur.'],
    ['Wie berechnest du einen Anteil in Prozent?', 'Teil : Ganzes · 100 %.'],
    ['Wie rechnest du mit dem Dreisatz proportional?', 'Erst auf eine Einheit schließen, dann auf die gesuchte Menge.'],
  ],
  'stoffe': [
    ['Was ist der Unterschied zwischen Reinstoff und Stoffgemisch?', 'Reinstoff: feste Eigenschaften (z. B. Siedetemperatur). Gemisch: mehrere Reinstoffe, Eigenschaften hängen vom Mischungsverhältnis ab.'],
    ['Was nutzt jedes Trennverfahren aus?', 'Einen Unterschied in einer Stoffeigenschaft der Bestandteile.'],
    ['Was gibt die Löslichkeit an?', 'Wie viel Gramm eines Stoffes sich höchstens in 100 g Wasser lösen, bei einer bestimmten Temperatur.'],
    ['Was unterscheidet Beobachtung und Deutung?', 'Beobachtung: was man wahrnimmt oder misst. Deutung: die Erklärung dazu.'],
  ],
  'metalle': [
    ['Woraus besteht ein Atom?', 'Kern aus Protonen (+) und Neutronen; Hülle aus Elektronen (−). Protonenzahl = Elektronenzahl.'],
    ['Was verraten Periode und Hauptgruppe im PSE?', 'Periode: Zahl der besetzten Energieniveaus. Hauptgruppe: Zahl der Valenzelektronen.'],
    ['Wie viele Elektronen passen auf das 1. und 2. Energieniveau?', '1. Niveau: 2; 2. Niveau: 8.'],
    ['Woran unterscheidest du edle und unedle Metalle?', 'Unedle reagieren leicht mit Sauerstoff, Wasser oder Säuren; edle kaum.'],
  ],
  'luft': [
    ['Wie setzt sich trockene Luft zusammen?', 'Etwa 78 % Stickstoff, 21 % Sauerstoff, 0,93 % Argon, 0,04 % Kohlenstoffdioxid.'],
    ['Wie weist du Sauerstoff nach?', 'Glimmspanprobe: Der glimmende Span flammt hell auf.'],
    ['Wie gleichst du eine Reaktionsgleichung aus?', 'Nur Koeffizienten vor den Formeln ändern, nie die Indizes; links und rechts gleich viele Atome jeder Art.'],
    ['Wie stellst du eine Oxidformel mit Wertigkeiten auf?', 'Sauerstoff ist zweiwertig; die Wertigkeiten beider Seiten müssen gleich groß sein (kgV bilden).'],
    ['Wie berechnest du die Stoffmenge?', 'n = m : M; umgekehrt m = n · M.'],
  ],
  'wasser': [
    ['Wie weist du Wasserstoff nach?', 'Knallgasprobe: Pfeifen oder Knallen an der Flamme.'],
    ['Was ist der Unterschied zwischen exotherm und endotherm?', 'Exotherm: Energie wird abgegeben (Q<sub>p</sub> &lt; 0). Endotherm: Energie wird aufgenommen (Q<sub>p</sub> &gt; 0).'],
    ['Wie werden aus Atomen Ionen?', 'Metallatome geben Valenzelektronen ab → Kationen (+). Nichtmetallatome nehmen Elektronen auf → Anionen (−).'],
    ['Was braucht eine Lösung, um Strom zu leiten?', 'Frei bewegliche geladene Teilchen (Ionen).'],
  ],
  'saeuren': [
    ['Was entsteht, wenn ein Nichtmetalloxid mit Wasser reagiert?', 'Eine saure Lösung (Säure).'],
    ['Was ist eine Säure nach Arrhenius?', 'Ein Stoff, der in Wasser H⁺-Ionen und Säurerest-Ionen bildet.'],
    ['Woran erkennst du eine saure Lösung?', 'Am Farbumschlag eines Indikators (Universalindikator rot bis orange).'],
    ['Wie verdünnst du eine konzentrierte Säure?', 'Erst das Wasser, dann die Säure: langsam unter Rühren ins Wasser gießen.'],
  ],
  'basen': [
    ['Was entsteht, wenn ein Metalloxid mit Wasser reagiert?', 'Ein Metallhydroxid; seine Lösung ist basisch (Lauge).'],
    ['Wie stellst du die Formel eines Metallhydroxids auf?', 'So viele OH⁻ wie die Ladung des Metall-Ions: Na⁺ → NaOH; Ca²⁺ → Ca(OH)₂.'],
    ['Was ist eine Base nach Arrhenius?', 'Ein Stoff, der in Wasser Hydroxid-Ionen (OH⁻) bildet.'],
    ['Was zeigt der pH-Wert an?', 'pH &lt; 7 sauer; pH = 7 neutral; pH &gt; 7 basisch.'],
  ],
  'neutralisation': [
    ['Was passiert bei der Neutralisation auf Teilchenebene?', 'H⁺ + OH⁻ → H₂O.'],
    ['Wann ist die Lösung genau neutral?', 'Wenn gleich viele H⁺- und OH⁻-Ionen zusammenkommen.'],
    ['Wie stellst du die Formel eines Salzes auf?', 'Ladungen ausgleichen: gleich viele positive wie negative Ladungen; mehratomige Ionen in Klammern.'],
    ['Woraus sind Salze aufgebaut?', 'Aus Metall-Ionen (+) und Säurerest-Ionen (−) in einem Ionengitter.'],
  ],
  'systematik': [
    ['Wie lauten die beiden genetischen Reihen?', 'Metall → Metalloxid → Metallhydroxid; Nichtmetall → Nichtmetalloxid → Säure. Beide zusammen ergeben ein Salz.'],
    ['Wodurch wird eine Reaktion schneller?', 'Mehr und heftigere Zusammenstöße: höhere Temperatur, größere Oberfläche, höhere Konzentration.'],
    ['Wie weist du Chlorid- und Sulfat-Ionen nach?', 'Chlorid: mit Silbernitrat weißer Niederschlag. Sulfat: mit Bariumchlorid weißer Niederschlag.'],
    ['Nenne die drei Merkmale einer chemischen Reaktion.', 'Stoffumwandlung; Energieumwandlung; Umbau von Teilchen.'],
  ],
});
