// Fach Physik: Einstellungen für die gemeinsame Oberfläche (gemeinsam/app.js)
LP.CFG = {
  key: 'physik-lernpfad-7.v1',
  title: 'Physik-Lernpfad Klasse 7',
  lead: 'Gymnasium Sachsen-Anhalt. Physik beginnt in Klasse 6 – das ist das Fundament. Danach folgt der Stoff aus dem Doppeljahrgang 7/8. Jede Station hat Merkwissen, Aufgaben in drei Stufen plus Profi-Stufe und Versuche zum Selbermachen.',
  file: 'Physik-Lernpfad.html',
  sheet: 'Physik-Arbeitsblatt',
  defMod: 'koerper',
  sw: '../sw.js', swScope: '../',
  rows: [
    { g: '6', t: 'Fundament aus Klasse 6', crumb: 'Fundament Klasse 6', short: 'Fundament 6', due: 60 },
    { g: '7/8', t: 'Klasse 7/8', crumb: 'Klasse 7/8', short: 'Klasse 7/8', cur: true },
  ],
  lvls: ['Eine Formel oder Regel direkt anwenden: Dichte berechnen, Einheit umrechnen, Reflexionswinkel angeben.', 'Formeln umstellen, Einheiten erst umrechnen, Diagramme ablesen, mehrere Schritte verbinden.', 'Sachaufgaben aus Alltag und Technik, Energiebilanzen, Begründen und Themen verknüpfen.'],
};
{
const LPL = {
  '6': [
    ['Die Naturwissenschaft Physik', 'Teilgebiete, physikalische Größen (Länge, Zeit, Volumen, Masse, Temperatur), Beobachten, Messen, Mittelwert, Variablenkontrolle', 'messen'],
    ['Strahlenoptik', 'Lichtquellen, Lichtstrahl, Schatten und Finsternisse, Reflexionsgesetz, Brechung und Totalreflexion (qualitativ), Sammellinse und Bilder, Lochkamera', 'optik'],
    ['Eigenschaften und Bewegung von Körpern und Teilchen', 'Körper und Stoffe, Teilchenmodell, Aggregatzustände, Masse, Volumen, Dichte, Geschwindigkeit, Durchschnittsgeschwindigkeit, s-t-Diagramm', 'koerper'],
    ['Temperatur und Wärme', 'Celsius, Kelvin, Fahrenheit, Thermometer, Wärmeleitung, -strömung, -strahlung, Ausdehnung, Aggregatzustandsänderungen, Anomalie des Wassers', 'waerme6'],
    ['Magnetismus', 'magnetische Stoffe, Nord- und Südpol, Magnetfeld und Feldlinien, Erdmagnetfeld, Kompass', 'magnetismus'],
  ],
  '7/8': [
    ['Kräfte und ihre Wirkungen', 'Kraft als Pfeil, Gewichtskraft und Ortsfaktor, Kräfte addieren, Hooke\'sches Gesetz, Hebelgesetz mit ein- und zweiseitigem Hebel, feste und lose Rolle, Flaschenzug, schiefe Ebene mit Kräftezerlegung, Goldene Regel, Reibung (Vorgriff auf Klasse 9, ohne Formel), Arbeit, mechanische Energie, Energieerhaltung, Wirkungsgrad', 'kraefte'],
    ['Elektrischer Strom und seine Wirkungen', 'Ladung und Ladungstrennung, elektrisches Feld, Plattenkondensator, Stromkreis, Stromstärke und Spannung messen, Wirkungen des Stroms, Sicherheit', 'strom'],
    ['Wärme und Aggregatzustände', 'Wärme als Energie, spezifische Wärmekapazität, Grundgleichung der Wärmelehre, Mischungen, Schmelzen und Verdampfen, Sonnenkollektor, Treibhaus', 'waerme78'],
    ['Druck und Auftrieb', 'Druck und Auflagedruck, Hydraulik, Schweredruck, Archimedisches Gesetz, Sinken, Schweben, Schwimmen, Ballon, dynamischer Auftrieb', 'druck'],
    ['Verhalten von Gasen und technische Anwendungen', 'Druck, Volumen, Temperatur, Gasgesetze, 1. Hauptsatz, Verbrennungsmotor, Kühlschrank und Wärmepumpe', 'gase'],
    ['Stromkreise und Elektromagnetismus', 'Ohm\'sches Gesetz, Widerstandsgesetz, Reihen- und Parallelschaltung, Potenziometer, elektrische Arbeit und Leistung, Elektromagnet, Elektromotor', 'stromkreise'],
  ],
};
const QP = 'https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/FLP_Physik_Gym_01082022_swd.pdf';
LP.CFG.quellen = [
  { h: 'Lehrplan Sachsen-Anhalt (verbindlich)', items: [
    ['Fachlehrplan Physik Gymnasium, Stand 01.08.2022 (PDF)', QP, 'Grundlage für Klasse 6 und den Doppeljahrgang 7/8, inklusive der verbindlichen Schülerexperimente. Herausgeber: Ministerium für Bildung Sachsen-Anhalt.'],
  ] },
  { h: 'Zum Abgleich (keine Texte übernommen)', items: [
    ['frustfrei-lernen.de – Physik-Übersicht', 'https://www.frustfrei-lernen.de/physik/physik-uebersicht.html', 'Bundesweit, folgt keinem Lehrplan. Themen passen, Reihenfolge weicht ab.'],
    ['frustfrei-lernen.de – Physik Klasse 6', 'https://www.frustfrei-lernen.de/physik/physik-klasse-6.html'],
    ['frustfrei-lernen.de – Physik Klasse 7', 'https://www.frustfrei-lernen.de/physik/physik-klasse-7.html'],
    ['frustfrei-lernen.de – Physik Klasse 8', 'https://www.frustfrei-lernen.de/physik/physik-klasse-8.html'],
  ] },
];
LP.CFG.lp = {  intro: 'Fachlehrplan Physik für das Gymnasium in Sachsen-Anhalt (Stand 01.08.2022), geordnet nach Kompetenzschwerpunkten.',
  secs: [
    { h: 'Schuljahrgang 6 – das Fundament', p: 'Physik beginnt am Gymnasium in Sachsen-Anhalt in Klasse 6. Dieser Stoff wird in Klasse 7 und 8 überall gebraucht.', rows: LPL['6'], src: [['Fachlehrplan Physik Gymnasium 2022 (PDF)', QP]] },
    { h: 'Schuljahrgänge 7/8', p: 'Der Lehrplan beschreibt 7 und 8 als Doppeljahrgang. Welche Themen in Klasse 7 drankommen, legt jede Schule selbst fest – am besten mit dem Stoffverteilungsplan der Lehrkraft abgleichen und im jeweiligen Modul „Im Unterricht schon behandelt“ anhaken.', rows: LPL['7/8'], src: [['Fachlehrplan Physik Gymnasium 2022 (PDF)', QP]] },
  ],
  notes: '<p class="note">Der Lehrplan schreibt Schülerexperimente vor, zum Beispiel zum Reflexionsgesetz, zur Dichte, zur Geschwindigkeit, zum Hooke\'schen Gesetz, zum Mischungsexperiment und zu Reihen- und Parallelschaltungen. Viele davon lassen sich zu Hause nachmachen – siehe „Versuch zum Selbermachen“ in jedem Modul. Für Rechnungen gilt der Ortsfaktor g = 9,81 N/kg.</p>',
};
}
