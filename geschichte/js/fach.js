// Fach Geschichte: Einstellungen für die gemeinsame Oberfläche (gemeinsam/app.js)
LP.CFG = {
  key: 'geschichte-lernpfad-7.v1',
  title: 'Geschichte-Lernpfad Klasse 7',
  lead: 'Gymnasium Sachsen-Anhalt. Erst das Fundament aus Klasse 5/6 (Quellen und Zeitrechnung, Frühgeschichte, Ägypten, Athen und Rom, frühes Mittelalter mit Otto dem Großen, Leben auf dem Land und in der Stadt), dann der Doppeljahrgang 7/8: Entdeckungen, Reformation, Absolutismus und Französische Revolution (Klasse 7), danach Freiheit und Einheit, Industrialisierung, Kaiserreich und Imperialismus (Klasse 8). Jede Station hat Merkwissen mit Skizzen, Aufgaben in drei Stufen plus Profi-Stufe, Zeitstrahl-Aufgaben und Ideen zum Basteln, Nachspielen und Erkunden.',
  file: 'Geschichte-Lernpfad.html',
  sheet: 'Geschichte-Arbeitsblatt',
  defMod: 'entdeckung',
  sw: '../sw.js', swScope: '../',
  rows: [
    { g: '5/6', t: 'Fundament Klasse 5/6', crumb: 'Fundament 5/6', short: 'Fundament 5/6', due: 60 },
    { g: '7/8', t: 'Klasse 7/8', crumb: 'Klasse 7/8', short: 'Klasse 7/8', cur: true },
  ],
  lvls: ['Fachbegriffe, Personen und Jahreszahlen kennen; Quellenarten unterscheiden; Ereignisse zeitlich einordnen.', 'Ursachen und Folgen erklären, Ereignisse auf dem Zeitstrahl ordnen, mit Jahreszahlen und einfachen Statistiken rechnen, Quellen und Darstellungen auswerten.', 'Quellen kritisch prüfen (Verfasser, Absicht, Perspektive), Darstellungen und Begriffe beurteilen, begründete Urteile über Personen und Ereignisse fällen.'],
};
{
const LPL = {
  '5/6': [
    ['Erstes Fachpraktikum: Gegenständliche Quellen aus der Lebenswelt der Schülerinnen und Schüler untersuchen', 'gegenständliche Quellen untersuchen, Quelle und Darstellung unterscheiden, Zeitrechnung und Zeitstrahl, Arbeit von Archäologen und Museen', 'quellen'],
    ['Das Leben von Menschen in der Frühgeschichte – zeitliche Verläufe darstellen', 'zeitliche Reihung der Frühgeschichte, Ausbreitung des modernen Menschen, Altsteinzeit (Werkzeuge, Höhlenmalerei), Jungsteinzeit (neolithische Revolution), Metallzeit (Handelswege), Himmelsscheibe von Nebra', 'steinzeit'],
    ['Das Leben in der ägyptischen Hochkultur – einfache Darstellungen schreiben', 'Flusstalkultur am Nil; Merkmale einer Hochkultur: Vorratswirtschaft und Arbeitsteilung, soziale Schichtung, Schrift und Verwaltung, Religion und Gesetz, technischer Fortschritt, Totenkult; Pyramidenbau; schriftliche Quellen', 'aegypten'],
    ['Zusammenleben in der Polis Athen und im Römischen Weltreich untersuchen', 'griechische Kolonisation, Götter und Mythen, Alltag (Olympische Spiele, Theater, Philosophie), attische Demokratie und ihre Grenzen (Frauen, Sklaven, Metöken), Römisches Weltreich, Römer und Germanen (Varusschlacht, Limes), Antike in unserem Leben', 'antike'],
    ['Die Dreiteilung der Mittelmeerwelt nach dem Römischen Weltreich beschreiben', 'Reichsteilung 395, Byzantinisches Reich und Konstantinopel, Mohammed und die Hedschra 622, islamische Kultur, Untergang Westroms, Frankenreich unter Chlodwig und Karl dem Großen', 'reiche'],
    ['Werte und Normen der Machtausübung im Mittelalter erklären', 'Ottonen, Gottesgnadentum, Salbung und Krönung, Herrschaftszeichen, Christianisierung, Abwehr der Ungarn, Burgen und Pfalzen, Reisekönigtum, Otto der Große und Magdeburg', 'reiche'],
    ['Abhängigkeiten in der Grundherrschaft und im Lehnswesen untersuchen', 'Lehnswesen und Feudalismus, Grundherrschaft, Hörige und Leibeigene, Abgaben und Frondienste, Dreifelderwirtschaft, Rodung und Ostsiedlung, Klöster, Bildquellen wie der Sachsenspiegel', 'mittelalter'],
    ['Die Anziehungskraft urbanen Lebens in mittelalterlichen Städten erklären', 'Stadtgründungen, Stadtbild (Mauer, Markt, Rathaus, Kirchen), Stadtrecht (Markt-, Zoll-, Münzrecht), Zünfte, Hanse, Freiheit und Ungleichheit in der Stadt (Patrizier, Juden, Frauen, Arme), Roland, Spuren in Sprichwörtern', 'mittelalter'],
    ['Zweites Fachpraktikum: Mittelalterliche Geschichte Sachsen-Anhalts anschaulich darstellen', 'mittelalterliche Lebensorte und Ereignisse in Sachsen-Anhalt (im Lernpfad: Magdeburg, Quedlinburg, Memleben, Hansestädte, Roland; Ideen unter „Zum Anfassen“)', 'mittelalter'],
  ],
  '7/8': [
    ['Die europäische Entdeckung der Welt – Darstellungen sinnbildend schreiben', 'Ursachen der Entdeckungsfahrten, Seefahrer, altamerikanische Hochkulturen (Azteken, Inka), Eroberung und Zerstörung, transatlantischer Handel und Sklavenhandel, Austausch von Pflanzen und Tieren, Verlaufsformen der Begegnung, Begriffe „Entdeckung“ und „Invasion“', 'entdeckung'],
    ['Das Handeln unterschiedlicher Akteure in der Reformation analysieren', 'Volksfrömmigkeit und Ablass, Luthers Kerngedanken, Buchdruck, Flugschriften und Spottbilder, Fürsten und Bauern, Konfessionalisierung, Augsburger Religionsfriede, Reformationsgedenken in Sachsen-Anhalt', 'reformation'],
    ['Herrschaftspraxis und -präsentation in der absoluten Monarchie beurteilen', 'Machtsicherung (Entmachtung der Eliten, stehendes Heer, Beamte, Peuplierung), dynastisches Denken, Barockschloss, Hofstaat und Zeremoniell, Herrscherporträt, Merkantilismus und Manufaktur', 'absolutismus'],
    ['Den Bruch mit der Ständegesellschaft in der Französischen Revolution erklären', 'Aufklärung, Gewaltenteilung, Ständegesellschaft, Generalstände, Ballhausschwur, Nationalversammlung, Menschen- und Bürgerrechte, Verfassung, Rechtsgleichheit, Trennung von Staat und Kirche, Jakobinerherrschaft', 'revolution'],
    ['Drittes Fachpraktikum: Mit Geschichte für Sachsen-Anhalt werben', 'laut Lehrplan im 7. Schuljahrgang, verbunden mit einem der Schwerpunkte davor (z. B. Wirken von Reformatoren); im Lernpfad aufgegriffen bei Reformationsgedenken, „Ottostadt“ und Werbung mit Geschichte', 'reformation'],
    ['Die Anziehungskraft der Ideen von Freiheit und nationaler Einheit bewerten', 'Napoleon und Franzosenhass, Anfänge der Nationalbewegung, Lieder und Symbole („Lied der Deutschen“), Revolution 1848/49 und Paulskirche, Einigungskriege, kleindeutscher Nationalstaat 1871', 'nation'],
    ['Das Entstehen der deutschen Industriegesellschaft erklären', 'Merkmale der Industrialisierung, Lebensumfeld der Arbeiter, Kinderarbeit, soziale Frage und Lösungsversuche von Staat, Arbeiterbewegung, Kirchen und Unternehmern, Aus- und Binnenwanderung, Folgen (Urbanisierung, Umwelt, Freizeit)', 'industrie'],
    ['Die Ausprägung der deutschen Nation im Nationalstaat beurteilen', 'Verfassung des Kaiserreichs, Historienbilder und Nationaldenkmäler (Kyffhäuser), Kulturkampf, Sozialistengesetz, „Erbfeindschaft“, Minderheiten, Zivilehe und Schulaufsicht, Sozialversicherung', 'kaiserreich'],
    ['Nationale Interessen und internationale Interessenkonflikte im Imperialismus und Kolonialismus bewerten', 'Deutsches Reich als Kolonialmacht, Motive, Rassismus und Sozialdarwinismus, Missionierung und Ausbeutung, Widerstand (Herero und Nama, Boxeraufstand), Umgang mit der kolonialen Vergangenheit heute', 'imperialismus'],
    ['Viertes Fachpraktikum: Spuren des 19. Jahrhunderts in der Gegenwart in einer digitalen Ausstellung darstellen', 'laut Lehrplan im 8. Schuljahrgang; im Lernpfad aufgegriffen bei Denkmälern, Industriespuren und Straßennamen', 'kaiserreich'],
  ],
};
const QG = 'https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/FLP_Geschichte_Gym_01082022_swd.pdf';
LP.CFG.quellen = [
  { h: 'Lehrplan Sachsen-Anhalt (verbindlich)', items: [
    ['Fachlehrplan Geschichte Gymnasium, Stand 01.08.2022 (PDF)', QG, 'Grundlage für die Schuljahrgänge 5/6 (Fundament) und 7/8 mit ihren Kompetenzschwerpunkten, grundlegenden Wissensbeständen und Fachpraktika. Herausgeber: Ministerium für Bildung Sachsen-Anhalt.'],
  ] },
  { h: 'Schulbuch (noch nicht abgeglichen)', items: [
    ['Schulbuch: Forum Geschichte 7, Gymnasium Sachsen-Anhalt (Cornelsen, ISBN 978-3-464-64343-3)', 'https://www.cornelsen.de/', 'Das Inhaltsverzeichnis war online nicht als Text zu finden. Die Module folgen deshalb den Kompetenzschwerpunkten des Lehrplans; ein Abgleich der Kapitelüberschriften steht noch aus.'],
  ] },
];
LP.CFG.lp = { intro: 'Fachlehrplan Geschichte für das Gymnasium in Sachsen-Anhalt (Stand 01.08.2022), geordnet nach Kompetenzschwerpunkten.',
  secs: [
    { h: 'Fundament: Schuljahrgänge 5/6', p: 'Geschichte beginnt am Gymnasium in Klasse 5. Die Schwerpunkte aus 5/6 sind das Fundament für 7/8 und werden beim Üben laufend wiederholt. Die beiden Schwerpunkte zum frühen Mittelalter sind im Modul „Frühes Mittelalter“ zusammengefasst, die beiden zu Grundherrschaft und Stadt im Modul „Land und Stadt“.', rows: LPL['5/6'], src: [['Fachlehrplan Geschichte Gymnasium 2022 (PDF)', QG]] },
    { h: 'Schuljahrgänge 7/8', p: 'Der Lehrplan beschreibt 7 und 8 als Doppeljahrgang. Aus den Fachpraktika ergibt sich die Aufteilung: Entdeckungen, Reformation, Absolutismus und Französische Revolution gehören zum 7. Schuljahrgang (drittes Fachpraktikum), Freiheit und Einheit, Industrialisierung, Kaiserreich und Imperialismus zum 8. (viertes Fachpraktikum). Welche Themen gerade drankommen, legt die Schule fest – im Modul „Im Unterricht schon behandelt“ anhaken.', rows: LPL['7/8'], src: [['Fachlehrplan Geschichte Gymnasium 2022 (PDF)', QG]] },
  ],
  notes: '<p class="note">Der Lehrplan verlangt viele Arbeitsweisen: Sach-, Schrift- und Bildquellen untersuchen, Karikaturen und Spottbilder deuten, Herrscherbilder und Historienbilder analysieren, Geschichtskarten und Statistiken auswerten, Zeitleisten anlegen, Darstellungen schreiben und Urteile begründen. Der Lernpfad übt Wissen, zeitliche Orientierung und Quellenkritik; die Arbeit mit den Abbildungen im Schulbuch ersetzt er nicht. Unter „Zum Anfassen“ gibt es in jedem Modul Ideen zum Basteln, Nachspielen und Erkunden.</p>',
};
}
