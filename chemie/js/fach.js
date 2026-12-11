// Fach Chemie: Einstellungen für die gemeinsame Oberfläche (gemeinsam/app.js)
LP.CFG = {
  key: 'chemie-lernpfad-7.v1',
  title: 'Chemie-Lernpfad Klasse 7',
  lead: 'Gymnasium Sachsen-Anhalt. Chemie beginnt in Klasse 7 – ganz vorne steht das Rüstzeug aus Physik und Mathe. Danach folgen die acht Themen des Doppeljahrgangs 7/8. Jede Station hat Merkwissen mit Bildern, Aufgaben in drei Stufen plus Profi-Stufe und Versuche zum Selbermachen.',
  file: 'Chemie-Lernpfad.html',
  sheet: 'Chemie-Arbeitsblatt',
  defMod: 'stoffe',
  sw: '../sw.js', swScope: '../',
  rows: [
    { g: 'F', t: 'Rüstzeug aus Physik (Klasse 6) und Mathe', crumb: 'Rüstzeug', short: 'Rüstzeug', due: 60 },
    { g: '7/8', t: 'Klasse 7/8', crumb: 'Klasse 7/8', short: 'Klasse 7/8', cur: true },
  ],
  lvls: ['Fachbegriffe, Symbole und Formeln erkennen, Nachweise und Indikatorfarben zuordnen, einfache Größen ablesen.', 'Formeln aufstellen, Gleichungen ausgleichen, Ionen und Teilchen zählen, molare Masse berechnen, Versuche deuten.', 'Mit dem Teilchenmodell erklären, Stoffmengen und Massen berechnen, Versuche planen, Alltag und Umwelt bewerten.'],
};
{
const LPL = {
  'F': [
    ['Rüstzeug (kein eigener Lehrplanabschnitt)', 'Einheiten, Dichte, Schmelz- und Siedetemperatur, Dreisatz, Prozent, Zehnerpotenzen, Erhitzungskurve – Vorwissen aus Physik Klasse 6 und Mathematik', 'fundament'],
  ],
  '7/8': [
    ['Chemie als Naturwissenschaft beschreiben', 'Bedeutung und Arbeitsweise der Chemie, Sicherheit und Gefahrenpiktogramme, Laborgeräte, Gasbrenner, Stoffeigenschaften, Reinstoffe und Gemische, Trennverfahren, Chromatografie, Teilchenmodell und Aggregatzustände, Protokoll', 'stoffe'],
    ['Stoffklasse der Metalle untersuchen', 'Eigenschaften und Verwendung, edle und unedle Metalle, Legierungen, Elemente und Symbole, Atombau und Atommodelle, Energieniveaus, Periodensystem, Metallbindung und Metallgitter, Struktur und Eigenschaften, Lithium', 'metalle'],
    ['Bestandteile der Luft charakterisieren', 'Zusammensetzung der Luft, Sauerstoff, Stickstoff, Kohlenstoffdioxid, Nachweise, Nichtmetalle, Moleküle und Formeln, chemische Reaktion, Oxidation und Verbrennung, Brandschutz, Oxidformeln, Reaktionsgleichungen, Erhaltung der Masse, m, n und M, Luftschadstoffe', 'luft'],
    ['Wasser als besonderes Oxid analysieren', 'Eigenschaften und Nachweis von Wasser, Zerlegen und Bilden, Wasserstoff und Knallgasprobe, Stoff- und Teilchenebene, polare und unpolare Atombindung, Dipol, exotherm und endotherm (Q<sub>p</sub>), Ionen und Ionenbildung, Lösen von Kochsalz, Löslichkeitsregel, Wasser als Ressource', 'wasser'],
    ['Reaktion von Nichtmetalloxiden mit Wasser untersuchen', 'saure Lösungen aus Nichtmetalloxiden, Säuren nach Arrhenius, Dissoziation, Säurerest-Ionen, Indikatoren, Säuren im Alltag, Schwefelsäure, saurer Regen', 'saeuren'],
    ['Reaktion von Metalloxiden mit Wasser untersuchen', 'Metallhydroxide und basische Lösungen, Basen nach Arrhenius, Dissoziation, Hydroxid-Ionen, Laugen im Alltag, pH-Wert-Skala', 'basen'],
    ['Neutralisation als eine Salzbildungsreaktion erläutern', 'Neutralisation, neutrale Lösung, Salze nach Arrhenius, Salzformeln und -namen, Ionenbindung, Ionengitter, Struktur und Eigenschaften der Salze, Anwendungen', 'neutralisation'],
    ['Säuren, Basen und Salze vergleichen und systematisieren', 'weitere Salzbildungen (Metall, Metalloxid, Fällung), unedle Metalle mit Wasser, genetische Reihen, Calciumcarbonat und Kalkkreislauf, Nachweise von Chlorid-, Sulfat- und Carbonat-Ionen, Ionenschreibweise, Reaktionsgeschwindigkeit, Merkmale chemischer Reaktionen, Salz in Sachsen-Anhalt', 'systematik'],
  ],
};
const QC = 'https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/FLP_Chemie_Gym_01082022_swd.pdf';
LP.CFG.quellen = [
  { h: 'Lehrplan Sachsen-Anhalt (verbindlich)', items: [
    ['Fachlehrplan Chemie Gymnasium, Stand 01.08.2022 (PDF)', QC, 'Grundlage für den Doppeljahrgang 7/8 mit seinen acht Kompetenzschwerpunkten und den verbindlichen Schülerexperimenten. Herausgeber: Ministerium für Bildung Sachsen-Anhalt.'],
    ['Ergänzende fachspezifische Hinweise Chemie 2025 (PDF)', 'https://www.bildung-lsa.de/files/4c5b6a56e524f226b482155fa029bd4f/Erg_nzende_fachspezifische_Hinweise_2025_Chemie.pdf', 'Hinweise des Landes zum Umgang mit dem Fachlehrplan.'],
  ] },
  { h: 'Zum Abgleich (keine Texte übernommen)', items: [
    ['frustfrei-lernen.de – Chemie-Übersicht', 'https://www.frustfrei-lernen.de/chemie/chemie-uebersicht.html', 'Bundesweit, folgt keinem Lehrplan und ist nicht nach Klassen sortiert. Grundlagen wie Atombau, Periodensystem, Trennverfahren, Luft und Energie decken sich mit dem Lehrplan.'],
  ] },
];
LP.CFG.lp = { intro: 'Fachlehrplan Chemie für das Gymnasium in Sachsen-Anhalt (Stand 01.08.2022), geordnet nach Kompetenzschwerpunkten.',
  secs: [
    { h: 'Rüstzeug', p: 'Chemie beginnt am Gymnasium in Sachsen-Anhalt in Klasse 7. Gebraucht wird Vorwissen aus Physik (Klasse 6: Dichte, Temperatur, Teilchenmodell) und Mathematik (Dreisatz, Prozent, Diagramme).', rows: LPL['F'], src: [['Fachlehrplan Chemie Gymnasium 2022 (PDF)', QC]] },
    { h: 'Schuljahrgänge 7/8', p: 'Der Lehrplan beschreibt 7 und 8 als Doppeljahrgang. Welche Themen in Klasse 7 drankommen, legt jede Schule selbst fest – meist Stoffe, Metalle, Luft und Wasser zuerst, Säuren, Basen und Salze danach. Am besten mit dem Stoffverteilungsplan der Lehrkraft abgleichen und im jeweiligen Modul „Im Unterricht schon behandelt“ anhaken.', rows: LPL['7/8'], src: [['Fachlehrplan Chemie Gymnasium 2022 (PDF)', QC]] },
  ],
  notes: '<p class="note">Verbindliche Schülerexperimente laut Lehrplan: Erhitzen von Wasser mit dem Gasbrenner, Chromatografie, Untersuchen von Metalleigenschaften, Herstellen und Nachweisen von Sauerstoff, Herstellen von Magnesiumoxid, Herstellen von Wasserstoff mit Knallgasprobe, Leitfähigkeit von Wasser, Kochsalz und Kochsalz-Lösung, schweflige Säure oder Kohlensäure herstellen, saure und basische Lösungen nachweisen, Magnesiumhydroxid-Lösung herstellen, Salz-Lösungen durch Neutralisation herstellen, unedle Metalle und Metalloxide mit verdünnten Säuren, unedle Metalle mit Wasser, Einfluss von Zerteilungsgrad und Temperatur, Nachweise von Chlorid-, Sulfat- und Carbonat-Ionen. Viele lassen sich mit Haushaltsmitteln nachspielen – siehe „Versuch zum Selbermachen“ in jedem Modul. Formeln und Atommassen stehen auch in der Formelsammlung des IQB.</p>',
};
}
