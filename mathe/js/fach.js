// Fach Mathematik: Einstellungen für die gemeinsame Oberfläche (gemeinsam/app.js)
LP.CFG = {
  key: 'mathe-lernpfad-7.v1',
  title: 'Mathe-Lernpfad Klasse 7',
  lead: 'Gymnasium Sachsen-Anhalt. Erst das Fundament aus Klasse 5 und 6, dann der neue Stoff aus Klasse 7. Wer bei den Grundlagen wackelt, startet bei den Grundschul-Stationen. Jede Station hat Merkwissen und Aufgaben in drei Stufen, dazu eine Profi-Stufe.',
  file: 'Mathe-Lernpfad.html',
  sheet: 'Mathe-Arbeitsblatt',
  defMod: 'brueche',
  sw: '../sw.js', swScope: '../',
  rows: [
    { g: '1-4', t: 'Fundament aus Klasse 1–4 (Grundschule)', crumb: 'Fundament Klasse 1–4', short: 'Fundament 1–4', due: 20 },
    { g: '5/6', t: 'Fundament aus Klasse 5/6', crumb: 'Fundament Klasse 5/6', short: 'Fundament 5/6', due: 60 },
    { g: '7', t: 'Klasse 7', crumb: 'Klasse 7', short: 'Klasse 7', cur: true },
  ],
  lvls: ['Eine Regel direkt anwenden: Brüche kürzen, Winkel berechnen, Prozentwert bestimmen.', 'Mehrere Schritte verbinden, Formeln umstellen, typische Sachaufgaben.', 'Textaufgaben, Begründen, rückwärts rechnen und Themen verknüpfen.'],
};
{
const LPL = {
  '1-4': [['Zahl und Operation: Zahlvorstellung', 'Zahlen bis 1 000 000, Stellenwerte, Nachbarzahlen, Zahlenstrahl, Vergleichen, Runden, gerade und ungerade, Teilbarkeit durch 2, 5, 10, 100, andere Zahlsysteme', 'zahlenraum'], ['Zahl und Operation: Kopfrechnen', 'Einspluseins, Einmaleins mit Kernaufgaben und Umkehraufgaben, Verdoppeln und Halbieren, Rechenstrategien, Punkt vor Strich, Klammern, Division mit Rest, Zahlenmauern, Rechendreiecke', 'einmaleins'], ['Zahl und Operation: Schriftliche Verfahren', 'Addition, Subtraktion, Multiplikation (ein Faktor höchstens zweistellig), Division (einstelliger Divisor oder Zehnerzahl), Überschlag, Probe', 'schriftlich'], ['Größen und Messen', 'Geld, Längen, Massen, Hohlmaße, Zeit; Umrechnen, Schreibweisen mit Komma, ¼ ½ ¾ einer Größe, Zeitpunkt und Zeitspanne, Sachaufgaben', 'groessen-gs'], ['Raum und Form', 'Quadrat, Rechteck, Dreieck, Kreis; Würfel, Quader, Pyramide, Prisma; Netze, Baupläne, Achsensymmetrie, Umfang, Flächeninhalt durch Auslegen, Rauminhalt mit Einheitswürfeln', 'formen'], ['Muster, Strukturen und funktionaler Zusammenhang', 'Zahlenfolgen und Plättchenmuster, Algorithmen, „je mehr – desto mehr“', 'muster-daten'], ['Daten und Zufall', 'Strichliste, Säulendiagramm, Kombinatorik mit Baumdiagramm, sicher – möglich – unmöglich, Chancen vergleichen', 'muster-daten']],
  '5/6': [['Natürliche Zahlen', 'Stellenwerte, römische Zahlen, Runden, schriftliches Rechnen, Rechengesetze, Potenzen, Teilbarkeit, Primfaktoren, ggT und kgV, erste negative Zahlen', 'teilbarkeit'], ['Gleichungen und Ungleichungen', 'Variable, Gleichung, inhaltliches Lösen mit Umkehroperationen, Probe', 'gleichungen-56'], ['Brüche', 'Bruchbegriff, Dezimalbrüche, Erweitern und Kürzen, Anteile, bequeme Prozentsätze', 'brueche'], ['Größen', 'Länge, Masse, Zeit, Fläche, Volumen, Maßstab', 'groessen'], ['Gebrochene Zahlen', 'Rechnen mit Brüchen und Dezimalbrüchen, periodische Dezimalbrüche, Mengen', 'brueche'], ['Geometrische Grundbegriffe und Abbildungen', 'Gerade, Strecke, Strahl, Winkel, Koordinatensystem, Spiegelung, Verschiebung, Drehung', 'winkel'], ['Umfang, Flächeninhalt und Volumen', 'Rechteck, Quadrat, Quader, Würfel, Netz, Schrägbild', 'flaechen'], ['Winkelbeziehungen', 'Neben-, Scheitel-, Stufen- und Wechselwinkel', 'winkel'], ['Dreiecke', 'Dreiecksarten, Innenwinkelsatz, Kongruenzsätze, Konstruktion, Inkreis und Umkreis, Flächeninhalt', 'dreiecke'], ['Vierecke', 'Vierecksarten und Eigenschaften, Winkelsumme, Flächeninhalt', 'dreiecke'], ['Zuordnungen, direkte und indirekte Proportionalität', 'Darstellungsformen, proportional, antiproportional, Dreisatz', 'zuordnungen'], ['Erfassen, Darstellen und Auswerten von Daten', 'Strichliste, Häufigkeitstabelle, Säulen- und Balkendiagramm', 'daten'], ['Kenngrößen von Daten', 'arithmetisches Mittel, Median, Modalwert, Spannweite', 'daten']],
  '7/8': [['Prozentrechnung', 'Grundwert, Prozentwert, Prozentsatz, Rabatt, Skonto, Mehrwertsteuer, Zinsen, Zinseszins, Promille, Kreisdiagramm', 'prozente'], ['Rationale Zahlen und Wurzeln', 'negative Zahlen, Betrag, Rechenregeln, vier Quadranten, Quadrat- und Kubikwurzel, irrationale Zahlen', 'rationale-zahlen'], ['Gleichungen und Ungleichungen', 'Äquivalenzumformungen, Verhältnisgleichungen, Formeln umstellen, Betragsgleichungen', 'gleichungen'], ['Arbeiten mit Variablen', 'Termstruktur, Zusammenfassen, Ausmultiplizieren, Ausklammern, binomische Formeln, einfache Beweise', 'terme'], ['Kreise', 'Umfang, Flächeninhalt, Tangente, Satz des Thales, Peripherie- und Zentriwinkel', 'kreise'], ['Zufällige Ereignisse, Häufigkeiten, Wahrscheinlichkeiten', 'Ergebnismenge, relative Häufigkeit, Laplace-Versuche, Gegenereignis', 'zufall'], ['Mehrstufige Zufallsversuche und Wahrscheinlichkeiten', 'Baumdiagramm, Pfadregeln, Urnenmodell', 'zufall', 'Ausblick'], ['Körperdarstellung', 'Prisma, Pyramide, Zylinder, Kegel: Netz, Schrägbild, Zweitafelbild', 'koerperdarstellung'], ['Körperberechnung', 'Oberfläche und Volumen von Prisma, Zylinder, Pyramide, Kegel und Kugel', ''], ['Ähnlichkeit', 'Maßstab, zentrische Streckung, ähnliche Dreiecke', ''], ['Satzgruppe des Pythagoras', 'Satz des Pythagoras, Höhensatz, Kathetensatz', ''], ['Lineare Funktionen', 'y = mx + n, Anstieg, Nullstelle, Schnittpunkte', '']],
};
const Q = {
  gs: 'https://www.bildung-lsa.de/files/7c5f6ff122fa27b7eb9822ab54ee6396/FLP_GS_Mathe_LT_01082026.pdf',
  gym19: 'https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/Mathematik_FLP_Gym_01_07_2019.pdf',
  gym22: 'https://lisa.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MK/LISA/Unterricht/Lehrplaene/Gym/Anpassung_2022/FLP_Mathe_Gym_010822_swd.pdf',
};
LP.CFG.quellen = [
  { h: 'Lehrpläne Sachsen-Anhalt (verbindlich)', items: [
    ['Fachlehrplan Mathematik Gymnasium, Stand 01.07.2019 (PDF)', Q.gym19, 'Grundlage für die Klassen 5/6 und 7/8 in diesem Lernpfad. Herausgeber: Ministerium für Bildung Sachsen-Anhalt.'],
    ['Fachlehrplan Mathematik Gymnasium, angepasste Fassung vom 01.08.2022 (PDF)', Q.gym22, 'Aktuelle Fassung. Noch nicht Punkt für Punkt mit der Fassung von 2019 verglichen.'],
    ['Fachlehrplan Grundschule Mathematik, Stand 01.08.2026 (PDF)', Q.gs, 'Grundlage für das Fundament Klasse 1–4.'],
  ] },
  { h: 'Zum Abgleich (keine Texte übernommen)', items: [
    ['frustfrei-lernen.de – Mathematik-Übersicht', 'https://www.frustfrei-lernen.de/mathematik/mathematik-uebersicht.html', 'Bundesweit, folgt keinem Lehrplan. Daraus kamen Ideen für eigene Aufgabentypen.'],
    ['frustfrei-lernen.de – Mathe Klasse 5', 'https://www.frustfrei-lernen.de/mathematik/mathematik-5-klasse.html'],
    ['frustfrei-lernen.de – Mathe Klasse 6', 'https://www.frustfrei-lernen.de/mathematik/mathematik-6-klasse.html'],
    ['frustfrei-lernen.de – Mathe Klasse 7', 'https://www.frustfrei-lernen.de/mathematik/mathematik-7-klasse.html'],
  ] },
];
LP.CFG.lp = {
  intro: 'Fachlehrplan Mathematik für das Gymnasium in Sachsen-Anhalt, geordnet nach Kompetenzschwerpunkten.',
  secs: [
    { h: 'Grundschule, Klassen 1–4 – die Basis', p: 'Diese Inhalte stehen im Fachlehrplan der Grundschule, nicht im Gymnasial-Lehrplan. Sie stecken aber in fast jeder Aufgabe ab Klasse 5 – wer hier wackelt, verliert später Zeit.', rows: LPL['1-4'], src: [['Fachlehrplan Grundschule Mathematik (PDF)', Q.gs]] },
    { h: 'Schuljahrgänge 5/6 – das Fundament', rows: LPL['5/6'], src: [['Fachlehrplan Gymnasium 2019 (PDF)', Q.gym19], ['Fassung 2022 (PDF)', Q.gym22]] },
    { h: 'Schuljahrgänge 7/8', p: 'Der Lehrplan beschreibt 7 und 8 als Doppeljahrgang. Welche Themen in Klasse 7 und welche in Klasse 8 drankommen, legt jede Schule in ihrem schulinternen Plan fest – am besten mit dem Stoffverteilungsplan der Lehrkraft abgleichen. Die Themen ohne Modul folgen in der nächsten Ausbaustufe.', rows: LPL['7/8'], src: [['Fachlehrplan Gymnasium 2019 (PDF)', Q.gym19], ['Fassung 2022 (PDF)', Q.gym22]] },
  ],
  notes: '<p class="note">Konstruktionen (Dreiecke, Spiegelbilder, Schrägbilder) übt man am besten auf Papier mit Geodreieck und Zirkel. Einige Aufgaben fragen deshalb nach einer gemessenen Länge oder einem Winkel, die die Seite dann mit Toleranz prüft.</p>',
};
}