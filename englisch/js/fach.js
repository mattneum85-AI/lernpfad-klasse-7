// Fach Englisch: Einstellungen für die gemeinsame Oberfläche (gemeinsam/app.js)
LP.CFG = {
  key: 'englisch-lernpfad-7.v1',
  title: 'Englisch-Lernpfad Klasse 7',
  lead: 'Gymnasium Sachsen-Anhalt. Erst das Fundament aus Klasse 5/6 (Zeiten, Nomen und Pronomen, Modalverben), dann der Doppeljahrgang 7/8: neue Zeitformen, Passiv, if-Sätze, Relativsätze, Reflexivpronomen, indirekte Rede, question tags, Gerundium, Landeskunde Großbritannien und Irland und Redemittel. Merkwissen auf Deutsch mit englischen Beispielen; Antworten werden getippt, Kurz- und Langformen (don’t = do not) gelten beide. Nach dem Lösen kann man sich den Satz vorlesen lassen.',
  file: 'Englisch-Lernpfad.html',
  sheet: 'Englisch-Arbeitsblatt',
  defMod: 'perfekt',
  sw: '../sw.js', swScope: '../',
  rows: [
    { g: '5/6', t: 'Fundament Klasse 5/6', crumb: 'Fundament 5/6', short: 'Fundament 5/6', due: 60 },
    { g: '7/8', t: 'Klasse 7/8', crumb: 'Klasse 7/8', short: 'Klasse 7/8', cur: true },
  ],
  lvl4: 'Für Profis: gemischte Zeiten im Zusammenhang, Fehler finden und verbessern, freie Übersetzungen und Sonderfälle. Zählt nicht für die Sterne, ist ein Extra.',
  lvls: ['Formen kennen und bilden, Signalwörter erkennen, die richtige Form auswählen.', 'Formen in Sätzen einsetzen, Zeiten und Strukturen unterscheiden, kurze Sätze umformen.', 'Mehrere Lücken im Zusammenhang, Sätze frei übersetzen, Fehler begründen, Sprachmittlung.'],
};
{
const LPL = {
  '5/6': [
    ['Über Gegenwärtiges berichten', 'simple present und present progressive, Verneinung und Fragen mit do/does, Kurzantworten, Satzstellung, Signalwörter', 'present'],
    ['Über Vergangenes berichten', 'simple past (regelmäßig und unregelmäßig), present perfect, since und for, Unterschied simple past und present perfect', 'past'],
    ['Über Zukünftiges berichten, Bedingungen ausdrücken', 'going to-future, will-future, conditional I', 'future'],
    ['Personen und Dinge benennen und beschreiben', 'Plural (auch unregelmäßig), Artikel, Personal- und Possessivpronomen, s-Genitiv, some/any, much/many, Präpositionen der Zeit', 'nomen'],
    ['Fähigkeiten, Erlaubnis, Verbote und Notwendigkeit ausdrücken', 'Modalverben can, must, mustn’t, needn’t, may, should und ihre Ersatzformen', 'modal'],
  ],
  '7/8': [
    ['Handlungen, die bis in die Gegenwart reichen, darstellen', 'present perfect progressive, Unterschied zum present perfect simple, since/for, Zustandsverben', 'perfekt'],
    ['Geschehnisse in ihrer zeitlichen Abfolge darstellen (Vor-, Gleich- und Nachzeitigkeit)', 'past progressive, past perfect, when/while/after/before', 'vergangenheit'],
    ['Personen, Dinge und Tätigkeiten vergleichen und genauer beschreiben', 'Steigerung der Adjektive (regelmäßig und unregelmäßig), Vergleiche mit than und as … as, Adverbien der Art und Weise und ihre Steigerung', 'adjektive'],
    ['Handlungsperspektiven verstehen und wechseln', 'active und passive voice im simple present, simple past, present perfect, will-future und mit Modalverben; by-agent', 'passiv'],
    ['Bedingungen und hypothetische Situationen ausdrücken', 'conditional I und II, If I were you …', 'conditional'],
    ['Personen und Dinge näher bestimmen', 'notwendige Relativsätze (defining relative clauses) mit who, which, that, whose; contact clauses; „, which“ als Zusatz zum ganzen Satz', 'relativ'],
    ['Personen und Sachverhalte genauer bestimmen', 'Reflexivpronomen (myself … themselves), each other; deutsche sich-Verben ohne Pronomen im Englischen', 'reflexiv'],
    ['Aussagen, Fragen und Aufforderungen wiedergeben', 'direkte und indirekte Rede: backshift, Pronomen, Orts- und Zeitangaben, indirekte Fragen, Aufforderungen', 'indirekt'],
    ['Im Gespräch Zustimmung erfragen', 'question tags, Sonderfälle (aren’t I, shall we, will you)', 'tags'],
    ['Vorlieben, Abneigungen und Absichten ausdrücken', 'Gerundium nach Verben, Adjektiven und Präpositionen; to-Infinitiv', 'gerund'],
    ['Interkulturelle Kompetenz: soziokulturelles Orientierungswissen', 'Großbritannien und Irland: Landesteile, Hauptstädte, Symbole, Sprachen, Wales und Irland; britisches und amerikanisches Englisch', 'uk'],
    ['Sprechen, Schreiben und Sprachmittlung', 'Meinungen äußern und begründen, zustimmen und widersprechen, nachfragen, Alltagssituationen (Weg, Einkauf, Café), E-Mails und Briefe, Sinn sinngemäß übertragen', 'redemittel'],
  ],
};
const QE = 'https://lisa.sachsen-anhalt.de/fileadmin/Bibliothek/Politik_und_Verwaltung/MK/LISA/Unterricht/Lehrplaene/Gym/Anpassung_2022/FLP_Englisch_Gym_010822_swd.pdf';
LP.CFG.quellen = [
  { h: 'Lehrplan Sachsen-Anhalt (verbindlich)', items: [
    ['Fachlehrplan Englisch Gymnasium, Stand 01.08.2022 (PDF, Lizenz CC BY-SA 3.0)', QE, 'Grundlage für die Schuljahrgänge 5/6 (Fundament) und 7/8: sprachliche Mittel (Grammatik), Kompetenzbereiche und interkulturelle Inhalte. Herausgeber: Ministerium für Bildung Sachsen-Anhalt, LISA.'],
  ] },
  { h: 'Zum Abgleich (keine Texte übernommen)', items: [
    ['Schulbuch: Green Line 3, Klasse 7 (Klett, ISBN 978-3-12-864031-0)', 'https://www.klett.de/produkt/isbn/978-3-12-864031-0', 'Abgeglichen wurden das Inhaltsverzeichnis (Units 1 bis 4) und die Grammatikthemen der Units 1 und 2. Jedes Modul nennt oben, in welcher Unit das Thema im Buch steht. Nach dem Abgleich neu: das Modul Reflexivpronomen und each other (Unit 2) und „, which“ zum ganzen Satz bei den Relativsätzen (Unit 1); 13 fehlende unregelmäßige Verben aus dem Verbverzeichnis kamen in den Vokabeltrainer. Texte und Wörter aus dem Buch werden nicht veröffentlicht; die Wortlisten im Vokabeltrainer sind selbst zusammengestellt.'],
  ] },
];
LP.CFG.lp = { intro: 'Fachlehrplan Englisch für das Gymnasium in Sachsen-Anhalt (Stand 01.08.2022). Die Tabelle ordnet die sprachlichen Mittel (Grammatik) und die interkulturellen Inhalte den Modulen zu.',
  secs: [
    { h: 'Fundament: Schuljahrgänge 5/6', p: 'Englisch beginnt in der Grundschule; am Gymnasium werden in 5/6 die Grundzeiten und Grundstrukturen gesichert. Sie sind das Fundament für 7/8 und werden beim Üben laufend wiederholt. Zielniveau am Ende von Klasse 6: A2.', rows: LPL['5/6'], src: [['Fachlehrplan Englisch Gymnasium 2022 (PDF)', QE]] },
    { h: 'Schuljahrgänge 7/8', p: 'Der Lehrplan beschreibt 7 und 8 als Doppeljahrgang; Zielniveau am Ende von Klasse 8: A2+, in Teilen B1. In welcher Reihenfolge die Grammatik drankommt, folgt dem Schulbuch (Green Line 3 und 4). Am besten mit dem Stoffverteilungsplan der Lehrkraft abgleichen und im jeweiligen Modul „Im Unterricht schon behandelt“ anhaken.', rows: LPL['7/8'], src: [['Fachlehrplan Englisch Gymnasium 2022 (PDF)', QE]] },
  ],
  notes: '<p class="note">Der Lehrplan nennt für 7/8 außerdem Hör- und Leseverstehen, Sprechen, Schreiben (E-Mail, Blog, Tagebuch, Bericht, Beschreibung, Zusammenfassung), Sprachmittlung sowie Text- und Medienkompetenz. Diese übt man am besten mit echten Texten, Gesprächen und dem Schulbuch; der Lernpfad deckt die sprachlichen Mittel, Redemittel und Landeskunde ab. Wortschatz übt der Vokabeltrainer (Menüpunkt „Vokabeln“) mit eigenen Grundwortlisten von Klasse 3/4 bis 7; Wörter aus dem Schulbuch kann man dort selbst einfügen, sie bleiben im Browser.</p>',
};
}
// Wo steht das Thema im Schulbuch? (nur Überschriften aus dem Inhaltsverzeichnis von Green Line 3)
{
const GL = {
  modal: 'Green Line 3, Unit 1, Station 1: modals and their substitute forms (be able to, be allowed to, have to)',
  past: 'Green Line 3, Unit 1, Station 2: Wiederholung present perfect und simple past',
  relativ: 'Green Line 3, Unit 1, Station 3: defining relative clauses, contact clauses, „, which“ zum ganzen Satz',
  future: 'Green Line 3, Unit 2, Station 1: Wiederholung conditional sentences type 1',
  conditional: 'Green Line 3, Unit 2, Station 1 und 2: conditional sentences type 1 und 2',
  reflexiv: 'Green Line 3, Unit 2, Station 3: reflexive pronouns, each other',
  passiv: 'Green Line 3, Unit 3, Station 1: passive forms',
  vergangenheit: 'Green Line 3, Unit 3, Station 2: past progressive',
  adjektive: 'Green Line 3, Unit 3, Station 3: adjectives after certain verbs; Unit 4, Station 1: adverbs of manner, Vergleiche mit Adverbien',
  uk: 'Green Line 3: Across cultures 1 (The British Isles), Unit 2 (Wales), Unit 3 (Irland), Unit 4 (Faces of Britain)',
  redemittel: 'Green Line 3: Meinungen äußern und kommentieren (Unit 2), Blogeintrag, Mediation in jeder Unit',
};
for (const m of LP.MODS) if (GL[m.id]) m.book = GL[m.id];
}
