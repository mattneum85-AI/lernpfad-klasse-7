// Fach Biologie: Einstellungen für die gemeinsame Oberfläche (gemeinsam/app.js)
LP.CFG = {
  key: 'biologie-lernpfad-7.v1',
  title: 'Biologie-Lernpfad Klasse 7',
  lead: 'Gymnasium Sachsen-Anhalt. Erst das Fundament aus Klasse 5/6 (Lebewesen, Wirbeltiere, Pubertät, Samenpflanzen), dann der Doppeljahrgang 7/8: Zelle und Mikroskop, Mikroorganismen, Wirbellose, der Mensch und der Stoffwechsel der Pflanzen. Jede Station hat Merkwissen mit Bildern, Aufgaben in drei Stufen plus Profi-Stufe und Versuche zum Selbermachen.',
  file: 'Biologie-Lernpfad.html',
  sheet: 'Biologie-Arbeitsblatt',
  defMod: 'zelle',
  sw: '../sw.js', swScope: '../',
  rows: [
    { g: '5/6', t: 'Fundament Klasse 5/6', crumb: 'Fundament 5/6', short: 'Fundament 5/6', due: 60 },
    { g: '7/8', t: 'Klasse 7/8', crumb: 'Klasse 7/8', short: 'Klasse 7/8', cur: true },
  ],
  lvls: ['Fachbegriffe kennen, Merkmale zuordnen, Bilder und Tabellen lesen, einfache Größen ablesen.', 'Zusammenhänge erklären (Bau und Funktion), Abläufe ordnen, Versuche deuten, mit Vergrößerung, Energie und Zeit rechnen.', 'Mehrere Schritte verknüpfen, Versuche planen und Fehler finden, Daten auswerten, Alltag und Umwelt begründet bewerten.'],
};
{
const LPL = {
  '5/6': [
    ['Biologie als Lehre von den lebenden Systemen erläutern', 'Biologie als Wissenschaft, Kennzeichen des Lebens (Stoffwechsel, Bewegung, Reizbarkeit, Wachstum und Entwicklung, Fortpflanzung), Lebewesen ordnen, Haus- und Nutztiere, art- und verhaltensgerechte Haltung, Lupe', 'lebewesen'],
    ['Angepasstheit der Wirbeltiere an Lebensweise und Lebensraum erläutern', 'Merkmale der fünf Wirbeltierklassen (Körpergliederung, -bedeckung, Atmung, Körpertemperatur, Fortpflanzung), Angepasstheit von Säugetieren, Vögeln, Fischen, Lurchen und Kriechtieren, Nahrungsketten, Fortpflanzung und Entwicklung, Stammesgeschichte, Modellexperiment, Sezieren (Hühnerei), Diagramme', 'wirbeltiere'],
    ['Die Entwicklung des Menschen in der Pubertät beschreiben', 'Geschlechtsorgane, Hygiene, Eireifung, Menstruation und Menstruationszyklus, Veränderungen in der Pubertät, sexuelle Selbstbestimmung', 'pubertaet'],
    ['Samenpflanzen und ihre Entwicklung beschreiben', 'Pflanzenorgane, Stoffaufnahme und -abgabe, Keimungs- und Wachstumsbedingungen, ungeschlechtliche und geschlechtliche Fortpflanzung, Blütenbau und Bestäubung, Kulturpflanzen und Speicherstoffe, Stärkenachweis und Fettfleckprobe, Protokollschema, Pflanzen bestimmen', 'samenpflanzen'],
  ],
  '7/8': [
    ['Zelluläre Strukturen von Organismen und zelluläre Prozesse beobachten und darstellen', 'Lichtmikroskop, Frisch- und Dauerpräparate, Kernfärbung, mikroskopische Zeichnung, Pflanzen- und Tierzelle mit Zellorganellen, autotroph und heterotroph, Einzeller (Heuaufguss), Zellteilung, Zelldifferenzierung, vom Einzeller zum Vielzeller', 'zelle'],
    ['Mikroorganismen und ihre Bedeutung für den Menschen darstellen', 'Bakterien- und Hefezelle, Vermehrung, Ernährungsweisen, Zersetzung und Humus, Biotechnologie, alkoholische Gärung (Wortgleichung, Bedingungen), Konservierung, Krankheitserreger, Hygiene, Antibiotika und Resistenz, Abfall und Kompost', 'mikroorganismen'],
    ['Angepasstheit von wirbellosen Tieren an Lebensweise und Lebensraum erläutern', 'Ringelwürmer, Insekten, Spinnen, Krebstiere, Weichtiere, Angepasstheit der Insekten (Fortbewegung, Mundwerkzeuge), vollständige und unvollständige Metamorphose, Honigbiene, Population und Massenvermehrung, Schädlingsbekämpfung, Nahrungsbeziehungen, Neozoen, Naturschutz', 'wirbellose'],
    ['System und Systemebenen am Beispiel des Menschen (Teil Ernährung und Verdauung)', 'Zelle, Gewebe, Organ, Organsystem, Organismus; Zusammensetzung der Nahrung, ausgewogene Ernährung, Nährstoffnachweise (Stärke, Glucose, Protein), Verdauungssystem, Enzyme', 'ernaehrung'],
    ['System und Systemebenen am Beispiel des Menschen (Teil Atmung, Blut, Kreislauf)', 'Atmungssystem und Gasaustausch, Herz und Kreislauf, Blut, Stofftransport und Ausscheidung, Zellatmung (Wort- und Bruttogleichung), Atemfrequenz, Puls und Blutdruck, Rauchen', 'kreislauf'],
    ['System und Systemebenen am Beispiel des Menschen (Teil Immunbiologie)', 'Infektionskrankheiten, Verlauf, Abwehrsystem, Hygiene, Immunisierung, Antibiotika, sexuell übertragbare Infektionen', 'immunbiologie'],
    ['System und Systemebenen am Beispiel des Menschen (Teil Individualentwicklung)', 'Hormone als Botenstoffe, hormonelle Steuerung des Menstruationszyklus, Befruchtung, Schwangerschaft und Schutz des Ungeborenen, Geburt, Lebensabschnitte, Schwangerschaftsverhütung', 'entwicklung'],
    ['System und Systemebenen am Beispiel von Samenpflanzen unter Einbeziehung der Umwelt erklären', 'Gewebe und Organe (Wurzel, Sprossachse, Laubblatt), Assimilation und Dissimilation, Diffusion und Osmose, Wasserhaushalt, Fotosynthese (Wort- und Bruttogleichung, Einflussfaktoren), historische Experimente, Düngung (Nitrate, Phosphate), Bedeutung der Pflanzen', 'pflanzen'],
  ],
};
const QB = 'https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/FLP_Biologie_Gym_01082022_swd.pdf';
LP.CFG.quellen = [
  { h: 'Lehrplan Sachsen-Anhalt (verbindlich)', items: [
    ['Fachlehrplan Biologie Gymnasium, Stand 01.08.2022 (PDF)', QB, 'Grundlage für die Schuljahrgänge 5/6 (Fundament) und 7/8 mit ihren Kompetenzschwerpunkten, verbindlichen Schülerexperimenten und mikroskopischen Arbeiten. Herausgeber: Ministerium für Bildung Sachsen-Anhalt.'],
  ] },
  { h: 'Zum Abgleich (keine Texte übernommen)', items: [
    ['Schulbuch: Biosphäre Sekundarstufe I, 7./8. Schuljahr, Gymnasium Sachsen-Anhalt (Cornelsen, ISBN 978-3-06-011705-5)', 'https://www.cornelsen.de/produkte/9783060117055', 'Abgeglichen wurden nur die sieben Kapitelüberschriften. Die drei Mensch-Kapitel (Stoff- und Energiewechsel, Immunbiologie, Individualentwicklung) sind hier eigene Module; Stoff- und Energiewechsel ist in Ernährung und Kreislauf geteilt.'],
    ['frustfrei-lernen.de – Biologie-Übersicht', 'https://www.frustfrei-lernen.de/biologie/biologie-uebersicht.html', 'Bundesweit, folgt keinem Lehrplan. Grundlagen wie Zelle, Mikroskop, Fotosynthese, Verdauung und Blutkreislauf decken sich mit dem Lehrplan.'],
  ] },
];
LP.CFG.lp = { intro: 'Fachlehrplan Biologie für das Gymnasium in Sachsen-Anhalt (Stand 01.08.2022), geordnet nach Kompetenzschwerpunkten.',
  secs: [
    { h: 'Fundament: Schuljahrgänge 5/6', p: 'Biologie beginnt am Gymnasium in Klasse 5. Die vier Schwerpunkte aus 5/6 sind das Fundament für 7/8 und werden beim Üben laufend wiederholt.', rows: LPL['5/6'], src: [['Fachlehrplan Biologie Gymnasium 2022 (PDF)', QB]] },
    { h: 'Schuljahrgänge 7/8', p: 'Der Lehrplan beschreibt 7 und 8 als Doppeljahrgang mit fünf Kompetenzschwerpunkten. Der Schwerpunkt „Mensch“ ist hier wie im Schulbuch in mehrere Module geteilt. Welche Themen in Klasse 7 drankommen, legt die Schule fest. Am besten mit dem Stoffverteilungsplan der Lehrkraft abgleichen und im jeweiligen Modul „Im Unterricht schon behandelt“ anhaken.', rows: LPL['7/8'], src: [['Fachlehrplan Biologie Gymnasium 2022 (PDF)', QB]] },
  ],
  notes: '<p class="note">Verbindliche Schülerexperimente und mikroskopische Arbeiten laut Lehrplan. <b>5/6:</b> Modellexperimente zu Wärmeisolation, Auftrieb und Wasserwiderstand; reales und simuliertes Sezieren eines Naturobjekts (z. B. Hühnerei); Bedingungen für Keimung und Wachstum; Nachweis der Speicherstoffe Stärke und Fett; Sezieren von Pflanzenorganen. <b>7/8:</b> Pflanzen- und Tierzellen sowie Einzeller mikroskopieren; Frischpräparate mit Kernfärbung; Einzeller im Heuaufguss; Einfluss der Temperatur auf die alkoholische Gärung; Langzeituntersuchung zum biologischen Abbau; Verhalten wirbelloser Tiere; Baumerkmale von Insekten mikroskopieren; Gewebe des Menschen mikroskopieren; Nachweis von Stärke, Glucose und Protein in Lebensmitteln; Atemfrequenz, Blutdruck und Puls; Wasseraufnahme und -transport in der Pflanze; Pflanzengewebe mikroskopieren. Viele lassen sich zu Hause nachspielen, siehe „Zum Anfassen“ in jedem Modul. Die Themen zu Pubertät und Sexualität sind sachlich und altersgerecht aufbereitet.</p>',
};
}
