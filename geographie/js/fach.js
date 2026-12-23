// Fach Geographie: Einstellungen für die gemeinsame Oberfläche (gemeinsam/app.js)
LP.CFG = {
  key: 'geographie-lernpfad-7.v1',
  title: 'Geographie-Lernpfad Klasse 7',
  lead: 'Gymnasium Sachsen-Anhalt. Erst das Fundament aus Klasse 5/6 (die Erde als Planet, Deutschland, Europa), dann der Doppeljahrgang 7/8: Gradnetz, Zeitzonen und Klimazonen, der Orient, die Tropen Afrikas, Plattentektonik und Gesteine, Asien mit China und Indien, Russland, Weltmeer und Polargebiete. Jede Station hat Merkwissen mit Skizzen und Klimadiagrammen, Aufgaben in drei Stufen plus Profi-Stufe und Modelle zum Selberbauen.',
  file: 'Geographie-Lernpfad.html',
  sheet: 'Geographie-Arbeitsblatt',
  defMod: 'ordnung',
  sw: '../sw.js', swScope: '../',
  rows: [
    { g: '5/6', t: 'Fundament Klasse 5/6', crumb: 'Fundament 5/6', short: 'Fundament 5/6', due: 60 },
    { g: '7/8', t: 'Klasse 7/8', crumb: 'Klasse 7/8', short: 'Klasse 7/8', cur: true },
  ],
  lvls: ['Fachbegriffe und Orientierungswissen: Länder, Hauptstädte, Gebirge, Flüsse, Zonen; Klimadiagramme und Karten ablesen.', 'Zusammenhänge erklären (Passat, Monsun, Plattentektonik), mit Maßstab, Zeitzonen und Bevölkerungsdichte rechnen, Klimadiagramme auswerten.', 'Räume vergleichen und zuordnen, Ursache-Folge-Ketten bilden, Nutzungen unter dem Aspekt der Nachhaltigkeit bewerten.'],
};
{
const LPL = {
  '5/6': [
    ['Die Erde als Planet und Lebensraum beschreiben', 'planetare Merkmale der Erde, Gestalt und Bewegungen (Erdrotation, Jahreszeiten), Kontinente und Ozeane, bedeutende Gebirge und Tiefländer, Atlas (Inhaltsverzeichnis, Register), digitale Karten, Entdeckungsreisen, Lebensräume der Menschen; Fachbegriffe Atlas, Nordpol, Südpol, Äquator, Erdrotation, Kontinent, Ozean', 'erde'],
    ['Ein Land themenorientiert beschreiben (Deutschland)', 'Orientierung in Deutschland, Küsten- und Mittelgebirgslandschaft und Tourismus, Profilskizzen, nachhaltige Landwirtschaft, ländliche Siedlungen, Verdichtungsraum, Stadtfunktionen und Hauptstadt Berlin, Flüsse, Bruchschollengebirge, Wetterextreme, Potenziale Sachsen-Anhalts; Fachbegriffe Tiefland, Gezeiten, Küstenschutz, Trichtermündung, Mittelgebirge, Bruchschollengebirge, Durchbruchstal, Tourismus, Landwirtschaft, Schwarzerde, Industrie, Bevölkerungsdichte', 'deutschland'],
    ['Einen Kontinent themenorientiert analysieren (Europa)', 'Orientierung in Europa, Klimadiagramme, glazial geprägte Landschaften (auch Sachsen-Anhalt), Alpen als Hochgebirge, Verdichtungsräume und Metropolen, subtropische Zone, Zusammenarbeit in Europa, Analyse eines Landes; Fachbegriffe Klimazonen, Vegetationszonen, Deltamündung, Pleistozän, Polarkreis, Fjord, glaziale Serie, Hochgebirge, Faltengebirge, Standortfaktor, Metropole, Vulkan', 'europa'],
  ],
  '7/8': [
    ['Unterschiedliche Natur- und Lebensräume analysieren und erläutern (Teil Ordnungssysteme)', 'räumliche Ordnungssysteme: Beleuchtungs-, Klima- und Vegetationszonen, Zeitzonen, Kulturräume; Gradnetz; Klimadiagramme auswerten; Geofaktoren und Kausalketten; Fachbegriffe Wendekreis, Gradnetz, Zeitzone, Geofaktor, arid/humid', 'ordnung'],
    ['Unterschiedliche Natur- und Lebensräume analysieren und erläutern (Teil Orient)', 'Trocken- und Konfliktraum Orient: Wüsten, Oasen, Bewässerung, Wasser und Erdöl/Erdgas als Wirtschafts- und Machtfaktoren, problemorientierte Raumanalyse Ägypten, Satellitenbilder; Fachbegriffe Oase, arid/humid, Desertifikation', 'orient'],
    ['Unterschiedliche Natur- und Lebensräume analysieren und erläutern (Teil Tropen)', 'Tropen/subsaharisches Afrika: Passatkreislauf, wechselfeuchte und immerfeuchte Tropen, Eingriffe in den Naturhaushalt, Entwicklungsländer, Statistiken und Karikaturen, Entwicklungszusammenarbeit; Fachbegriffe Passat, Desertifikation, Monowirtschaft, Subsistenzwirtschaft, Entwicklungsland', 'tropen'],
    ['Veränderungen der Gestalt der Erde analysieren und erläutern', 'Schalenbau, Plattentektonik und Plattengrenzen, Vulkane, Erdbeben, Tsunami, Schutzmaßnahmen und Warnsysteme, Gefährdung Deutschlands, exogene Kräfte und Verwitterung, Gesteinsgruppen und ihre Verwendung; Fachbegriffe Plattentektonik, endogen/exogen, Tiefseegraben, ozeanischer Rücken, Erdbeben, Tsunami, Verwitterung', 'erdgestalt'],
    ['Strukturen und Prozesse in Wirtschaftsräumen analysieren und erläutern', 'Ost-, Südost- und Südasien (Naturraum, Bevölkerung, Wirtschaft, Entwicklungsstand), China und Indien als aufstrebende Wirtschaftsräume, Niedriglohnländer und Konsum, Gefahrenpotenzial, Globalisierung; Fachbegriffe Monsun, Wirbelsturm, Aufschüttungsebene, Schwellenland, Industrieland, Globalisierung, Verstädterung', 'asien'],
    ['Raumnutzung unter dem Aspekt der Nachhaltigkeit analysieren und erläutern (Teil Russland)', 'Russland – Erschließung und Nutzung des Raumes, Ressourcennutzung in der subpolaren und gemäßigten Zone, Mentalmap, Klimadiagramme vergleichen, Leitbild Nachhaltigkeit; Fachbegriffe Nachhaltigkeit, Ressource, Infrastruktur, Dauerfrostboden, Ökumene/Anökumene', 'russland'],
    ['Raumnutzung unter dem Aspekt der Nachhaltigkeit analysieren und erläutern (Teil Weltmeer und Polargebiete)', 'Weltmeer als Zukunftsraum (Gliederung, Nutzung, Verkehr, Gefährdung und Schutz), Polargebiete als sensible Räume in Gefahr; Fachbegriffe Meeresströmung, Welthandel, Nachhaltigkeit, Ressource', 'meer'],
  ],
};
const QG = 'https://lisa.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MK/LISA/Unterricht/Lehrplaene/Gym/Anpassung_2022/FLP_Geo_Gym_010822_swd.pdf';
LP.CFG.quellen = [
  { h: 'Lehrplan Sachsen-Anhalt (verbindlich)', items: [
    ['Fachlehrplan Geographie Gymnasium, Stand 01.08.2022 (PDF)', QG, 'Grundlage für die Schuljahrgänge 5/6 (Fundament) und 7/8 mit ihren Kompetenzschwerpunkten, Wissensbeständen und Fachbegriffen. Herausgeber: Ministerium für Bildung Sachsen-Anhalt, Lizenz CC BY-SA 3.0.'],
  ] },
  { h: 'Zum Abgleich (keine Texte übernommen)', items: [
    ['Schulbuch: Diercke Geographie 7/8, Gymnasium Sachsen-Anhalt (Westermann, ISBN 978-3-14-140014-4)', 'https://www.westermann.de/artikel/978-3-14-140014-4', 'Abgeglichen wurden die Kapitelüberschriften des Inhaltsverzeichnisses. Jedes der acht Kapitel hat ein Modul (die Kapitel Ost-/Süd-/Südostasien und China/Indien sind zusammengefasst). Dazu gehört das Arbeitsheft Diercke Geographie 7.'],
  ] },
];
LP.CFG.lp = { intro: 'Fachlehrplan Geographie für das Gymnasium in Sachsen-Anhalt (Stand 01.08.2022), geordnet nach Kompetenzschwerpunkten.',
  secs: [
    { h: 'Fundament: Schuljahrgänge 5/6', p: 'Geographie beginnt am Gymnasium in Klasse 5. Die drei Schwerpunkte aus 5/6 (Erde, Deutschland, Europa) sind das Fundament für 7/8 und werden beim Üben laufend wiederholt.', rows: LPL['5/6'], src: [['Fachlehrplan Geographie Gymnasium 2022 (PDF)', QG]] },
    { h: 'Schuljahrgänge 7/8', p: 'Der Lehrplan beschreibt 7 und 8 als Doppeljahrgang mit vier Kompetenzschwerpunkten; räumliche Schwerpunkte sind Orient, Tropen/subsaharisches Afrika, Ost-, Süd- und Südostasien, Russland, Weltmeer und Polargebiete. Im Lernpfad hat jedes Kapitel des Schulbuchs ein eigenes Modul. Welche Themen in Klasse 7 drankommen, legt die Schule fest – im Modul „Im Unterricht schon behandelt“ anhaken.', rows: LPL['7/8'], src: [['Fachlehrplan Geographie Gymnasium 2022 (PDF)', QG]] },
  ],
  notes: '<p class="note">Der Lehrplan verlangt viele Arbeitsweisen: Atlas und digitale Karten nutzen, Klimadiagramme, Profil- und Kartenskizzen, Satellitenbilder, Statistiken und Karikaturen auswerten, Mentalmaps zeichnen, Kausalketten anfertigen, Gesteine untersuchen und Ergebnisse präsentieren. Der Lernpfad übt das Wissen und die Auswertung; Karten und Atlasarbeit übt man am besten mit dem Diercke-Atlas. Unter „Zum Anfassen“ gibt es in jedem Modul Modelle und Versuche zum Selbermachen.</p>',
};
}
// Wo steht das Thema im Schulbuch? (nur Kapitelüberschriften aus dem Inhaltsverzeichnis von Diercke Geographie 7/8)
{
const BUCH = {
  ordnung: 'Diercke Geographie 7/8, Kapitel 1: Räumliche Ordnungssysteme – Orientierung auf der Erde (Räumliche Orientierung, Naturräume der Erde, Kulturräume der Erde)',
  orient: 'Diercke Geographie 7/8, Kapitel 2: Trocken- und Konfliktraum Orient (mit Wasser, Erdöl/Erdgas und Ägypten)',
  tropen: 'Diercke Geographie 7/8, Kapitel 3: Tropen/subsaharisches Afrika',
  erdgestalt: 'Diercke Geographie 7/8, Kapitel 4: Endogene Prozesse und exogene Kräfte',
  asien: 'Diercke Geographie 7/8, Kapitel 5: Raumausstattung von Ost-, Südost- und Südasien und Kapitel 6: China und Indien – aufstrebende Wirtschaftsräume',
  russland: 'Diercke Geographie 7/8, Kapitel 7: Russland – Erschließung und Nutzung des Raumes',
  meer: 'Diercke Geographie 7/8, Kapitel 8: Weltmeer und Polargebiete',
};
for (const m of LP.MODS) if (BUCH[m.id]) m.book = BUCH[m.id];
}
