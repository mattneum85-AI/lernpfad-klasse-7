// Geschichte – Schuljahrgänge 7/8, zweiter Teil (laut Lehrplan eher Klasse 8): Freiheit und Einheit, Industrialisierung, Kaiserreich, Imperialismus
// Grundlage: Fachlehrplan Geschichte Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 7/8
{
const { pick, shuffle, N, A } = LP;
const { T, CH, PK, PW, tlSol } = LP.GES;
const MODS = LP.MODS;

/* ===================== Freiheit und Einheit ===================== */
const NAT = [[1806, 'Ende des Heiligen Römischen Reiches; Preußen wird von Napoleon geschlagen'], [1813, 'Völkerschlacht bei Leipzig: Napoleon wird besiegt'], [1815, 'Wiener Kongress; Gründung des Deutschen Bundes'], [1817, 'Wartburgfest der Studenten'], [1832, 'Hambacher Fest'], [1841, 'Hoffmann von Fallersleben dichtet das „Lied der Deutschen“'], [1848, 'Märzrevolution; Nationalversammlung in der Frankfurter Paulskirche'], [1849, 'Die Paulskirchenverfassung scheitert'], [1864, 'Deutsch-Dänischer Krieg'], [1866, 'Deutscher Krieg: Preußen besiegt Österreich'], [1871, 'Gründung des Deutschen Kaiserreichs in Versailles']];
const NAPO = [['Code civil', 'Gesetzbuch mit Rechtsgleichheit, Schutz des Eigentums und Zivilehe'], ['Rheinbund', 'Bund deutscher Staaten unter französischem Schutz'], ['Königreich Westphalen', 'von Napoleon geschaffener Staat mit Hauptstadt Kassel, zu dem auch Magdeburg gehörte'], ['Kontinentalsperre', 'Handelsverbot mit Großbritannien'], ['Einquartierungen und Abgaben', 'Soldaten wohnten bei den Bürgern; hohe Kriegssteuern']];
const BEG = [['Nation', 'große Gruppe von Menschen, die sich durch Sprache, Kultur und Geschichte verbunden fühlt'], ['Nationalstaat', 'Staat, in dem (überwiegend) die Angehörigen einer Nation leben'], ['Liberalismus', 'Bewegung für Freiheitsrechte, Verfassung und Mitbestimmung des Bürgertums'], ['kleindeutsche Lösung', 'Nationalstaat ohne Österreich, unter preußischer Führung'], ['großdeutsche Lösung', 'Nationalstaat mit den deutschsprachigen Teilen Österreichs'], ['Restauration', 'Wiederherstellung der alten Ordnung der Fürsten nach 1815']];
const SYM = [['Schwarz-Rot-Gold', 'Farben der Nationalbewegung (nach den Uniformen des Lützower Freikorps), heute Bundesflagge'], ['„Lied der Deutschen“', 'Hoffmann von Fallersleben, 1841; die dritte Strophe ist heute Nationalhymne'], ['Hermannsdenkmal', 'Arminius als Symbol des Kampfes gegen fremde Herrschaft'], ['Paulskirche', 'Sitz der ersten deutschen Nationalversammlung 1848/49']];

MODS.push({ id: 'nation', grade: '7/8', short: 'Freiheit und Einheit', title: 'Freiheit und Einheit: der Weg zum deutschen Nationalstaat', area: 'Revolutionen', ks: 'Konflikte um Freiheit und Einheit im 19. Jahrhundert analysieren', needs: ['revolution'],
sum: `
<h3>Napoleon und Deutschland</h3>
<p><b>Napoleon Bonaparte</b> krönte sich 1804 zum Kaiser der Franzosen und eroberte große Teile Europas. 1806 löste sich das jahrhundertealte <b>Heilige Römische Reich Deutscher Nation</b> auf, Preußen wurde bei Jena und Auerstedt geschlagen. Napoleon brachte den Deutschen Gutes und Schlechtes:</p>
<table class="t"><tr><td><b>Stichwort</b></td><td><b>Bedeutung</b></td></tr>${NAPO.map(([s, b]) => `<tr><td>${s}</td><td>${b}</td></tr>`).join('')}</table>
<p>Die französische Herrschaft weckte bei vielen <b>Franzosenhass</b> und den Wunsch nach einem eigenen, geeinten Deutschland. In den <b>Befreiungskriegen</b> wurde Napoleon 1813 in der <b>Völkerschlacht bei Leipzig</b> besiegt.</p>
<h3>Die Nationalbewegung</h3>
<p>Auf dem <b>Wiener Kongress</b> 1815 ordneten die Fürsten Europa neu. Statt eines Nationalstaats entstand der <b>Deutsche Bund</b>, ein loser Bund von 39 (später 41) Staaten. Die Fürsten wollten die alte Ordnung wiederherstellen (<b>Restauration</b>) und unterdrückten Forderungen nach Freiheit mit Zensur und Verfolgung.</p>
<table class="t"><tr><td><b>Begriff</b></td><td><b>Bedeutung</b></td></tr>${BEG.map(([b, d]) => `<tr><td>${b}</td><td>${d}</td></tr>`).join('')}</table>
<p>Studenten, Professoren und Bürger forderten trotzdem <b>Einheit und Freiheit</b>: auf dem <b>Wartburgfest</b> (1817) und dem <b>Hambacher Fest</b> (1832). Lieder, Turnvereine und Symbole stärkten das Gemeinschaftsgefühl:</p>
<table class="t"><tr><td><b>Symbol</b></td><td><b>Bedeutung</b></td></tr>${SYM.map(([s, b]) => `<tr><td>${s}</td><td>${b}</td></tr>`).join('')}</table>
<p>Das <b>„Lied der Deutschen“</b> schrieb August Heinrich Hoffmann von Fallersleben 1841 auf Helgoland. Die erste Strophe („Deutschland, Deutschland über alles“) meinte damals: Die Einheit Deutschlands soll wichtiger sein als die vielen Kleinstaaten. Weil die Nationalsozialisten sie später für Überheblichkeit und Eroberung missbrauchten, wird heute nur die <b>dritte Strophe</b> („Einigkeit und Recht und Freiheit“) als Nationalhymne gesungen.</p>
<h3>Die Revolution von 1848/49</h3>
<p>Im <b>März 1848</b> kam es in vielen deutschen Staaten zu Aufständen (<b>Märzrevolution</b>). Die Fürsten gaben zunächst nach. In der <b>Frankfurter Paulskirche</b> trat im Mai 1848 die erste frei gewählte gesamtdeutsche <b>Nationalversammlung</b> zusammen. Sie stritt über die großdeutsche oder kleindeutsche Lösung und beschloss 1849 eine Verfassung mit <b>Grundrechten</b> und einem Kaiser an der Spitze. Doch der preußische König <b>Friedrich Wilhelm IV.</b> lehnte die Kaiserkrone ab („aus der Gosse“ – er wollte keine Krone vom Volk). Die Revolution scheiterte; die letzten Aufständischen wurden 1849 in Baden niedergeschlagen, viele wanderten aus. Die Grundrechte von 1849 wurden aber zum Vorbild für spätere Verfassungen.</p>
<div class="merk">Ab 1862 betrieb der preußische Ministerpräsident <b>Otto von Bismarck</b> die Einigung „von oben“ – nicht durch Reden und Mehrheitsbeschlüsse, sondern „durch <b>Eisen und Blut</b>“. In drei <b>Einigungskriegen</b> (gegen Dänemark 1864, gegen Österreich 1866, gegen Frankreich 1870/71) setzte Preußen die <b>kleindeutsche Lösung</b> durch. Am <b>18. Januar 1871</b> wurde der preußische König <b>Wilhelm I.</b> im Spiegelsaal von <b>Versailles</b> zum Deutschen Kaiser ausgerufen.</div>
<p>Der neue Nationalstaat war ein Bund der Fürsten, kein Werk der Revolution. Ein Teil der alten Ziele war erreicht (Einheit), die Freiheit nur zum Teil: Es gab einen gewählten <b>Reichstag</b>, aber der Kaiser ernannte den Reichskanzler, und der Reichstag konnte ihn nicht absetzen.</p>
<div class="fehl"><b>Typische Fehler:</b> Die Paulskirchenversammlung gründete keinen Staat – ihre Verfassung trat nie in Kraft; das Kaiserreich wurde nicht in Berlin, sondern in Versailles ausgerufen; der Deutsche Bund war kein Nationalstaat, sondern ein loser Staatenbund.</div>`,
gens: {
1: [
() => { const [j, e] = pick(NAT); return CH(`Wann geschah: <b>${e}</b>?`, String(j), NAT.map(x => String(x[0]))); },
() => { const [s, b] = pick(NAPO); return CH(`Welches Stichwort zur Napoleonzeit passt: <b>${b}</b>?`, s, NAPO.map(x => x[0])); },
() => { const [b, d] = pick(BEG); return CH(`Welcher Begriff ist gemeint: <b>${d}</b>?`, b, BEG.map(x => x[0])); },
() => { const [s, b] = pick(SYM); return CH(`Welches Symbol ist gemeint: <b>${b}</b>?`, s, SYM.map(x => x[0])); },
PW([
  ['In welcher Frankfurter Kirche tagte 1848/49 die Nationalversammlung?', ['Paulskirche'], ''],
  ['Welcher preußische Ministerpräsident einigte Deutschland „von oben“?', ['Bismarck', 'Otto von Bismarck'], ''],
  ['Wer dichtete 1841 das „Lied der Deutschen“ (Nachname genügt)?', ['Hoffmann von Fallersleben', 'Fallersleben'], ''],
  ['In welchem Schloss wurde 1871 der Deutsche Kaiser ausgerufen?', ['Versailles'], ''],
  ['Wie heißt die Schlacht von 1813, in der Napoleon besiegt wurde?', ['Völkerschlacht', 'Voelkerschlacht', 'Völkerschlacht bei Leipzig'], ''],
  ['Welche Farben trug die Nationalbewegung? (mit Bindestrichen)', ['Schwarz-Rot-Gold', 'schwarz-rot-gold'], ''],
]),
() => CH('Welche Strophe des „Lieds der Deutschen“ ist heute Nationalhymne?', 'die dritte („Einigkeit und Recht und Freiheit“)', ['die erste („Deutschland, Deutschland über alles“)', 'die zweite („Deutsche Frauen, deutsche Treue“)', 'alle drei Strophen']),
],
2: [
PK([
  ['Warum stärkte die Herrschaft Napoleons den Wunsch nach einem deutschen Nationalstaat?', 'Die Fremdherrschaft mit Abgaben und Soldaten weckte Widerstand und ein Gefühl der Zusammengehörigkeit der Deutschen', ['Weil Napoleon einen deutschen Staat gründete', 'Weil die Deutschen Französisch lernen mussten', 'Weil es vorher schon einen deutschen Nationalstaat gab']],
  ['Warum scheiterte die Revolution von 1848/49?', 'Die Nationalversammlung hatte keine eigene Macht; der preußische König lehnte die Kaiserkrone ab, und die Fürsten schlugen die Aufstände nieder', ['Weil niemand eine Verfassung wollte', 'Weil Frankreich Deutschland besetzte', 'Weil die Abgeordneten zu jung waren']],
  ['Warum lehnte Friedrich Wilhelm IV. die Kaiserkrone ab?', 'Er wollte keine Krone vom Volk annehmen – er fühlte sich nur von Gott und den Fürsten legitimiert', ['Weil sie zu schwer war', 'Weil er Österreicher war', 'Weil er schon Kaiser war']],
  ['Warum heißt die Lösung von 1871 „kleindeutsch“?', 'Österreich mit seinen deutschsprachigen Gebieten gehörte nicht dazu', ['Weil das Reich sehr klein war', 'Weil nur Kinder abstimmen durften', 'Weil nur Preußen dazugehörte']],
  ['Warum wurde der Kaiser 1871 gerade in Versailles ausgerufen?', 'Nach dem Sieg über Frankreich wollte man die Überlegenheit zeigen – eine Demütigung für Frankreich', ['Weil Berlin zu klein war', 'Weil Frankreich es angeboten hatte', 'Weil Wilhelm dort wohnte']],
], 'Denke an Fremdherrschaft, Fürsten und Volk.'),
() => { const s = shuffle(NAT).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse auf dem Weg zum Nationalstaat in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), '1806 bis 1871.'); },
() => T('Ordne die drei Einigungskriege zeitlich.', A.ord(['Krieg gegen Dänemark', 'Krieg gegen Österreich', 'Krieg gegen Frankreich']), 'Dänemark (1864) → Österreich (1866) → Frankreich (1870/71).', '1864, 1866, 1870/71.'),
PK([
  ['Auf dem Hambacher Fest 1832 wehten schwarz-rot-goldene Fahnen. Was forderten die Teilnehmer?', 'Einheit Deutschlands, Freiheitsrechte wie Presse- und Meinungsfreiheit und Volkssouveränität', ['die Rückkehr Napoleons', 'mehr Macht für die Fürsten', 'die Auflösung Deutschlands']],
  ['Was bedeutet Bismarcks Satz, die großen Fragen würden „durch Eisen und Blut“ entschieden?', 'Durch Krieg und militärische Macht, nicht durch Reden und Mehrheitsbeschlüsse', ['durch Eisenbahnbau', 'durch Volksabstimmungen', 'durch Heiraten der Fürsten']],
]),
],
3: [
PK([
  ['Ein Gemälde von Anton von Werner zeigt die Kaiserproklamation 1871: Bismarck in weißer Uniform in der Mitte, Fürsten und Offiziere jubeln, keine Bürger. Was sagt das über das neue Reich?', 'Das Reich wurde von Fürsten und Militär gegründet, nicht vom Volk; das Bild verherrlicht diese Gründung', ['Das Volk hatte die Gründung beschlossen', 'Das Bild ist ein Foto', 'Bismarck war Kaiser']],
  ['Die erste Strophe des „Lieds der Deutschen“ wird heute nicht mehr gesungen. Warum ist es trotzdem falsch, zu sagen, Hoffmann von Fallersleben habe Eroberungen gewollt?', 'Er meinte 1841 die Einheit Deutschlands über den Kleinstaaten; erst später wurde der Text für Überheblichkeit und Eroberung missbraucht', ['Weil er das Lied nie geschrieben hat', 'Weil er Franzose war', 'Weil es keine erste Strophe gibt']],
  ['Die Revolution von 1848/49 scheiterte. Welches Argument spricht dafür, dass sie trotzdem wichtig war?', 'Ihre Grundrechte wurden Vorbild für die Weimarer Verfassung und das Grundgesetz; Schwarz-Rot-Gold wurde Symbol der Demokratie', ['Sie brachte sofort einen Nationalstaat', 'Sie machte den König mächtiger', 'Sie hatte keine Folgen']],
  ['War die Reichsgründung 1871 die Erfüllung der Ziele von 1848?', 'Nur zum Teil: Die Einheit wurde erreicht, aber nicht durch das Volk, und die Freiheit blieb eingeschränkt', ['Ja, ganz: Freiheit und Einheit durch das Volk', 'Nein, Deutschland blieb geteilt', 'Ja, Österreich gehörte dazu']],
], 'Darstellungen und Urteile begründet prüfen.'),
() => { const ev = [[1789, 'Sturm auf die Bastille'], [1806, 'Ende des Heiligen Römischen Reiches'], [1815, 'Wiener Kongress'], [1832, 'Hambacher Fest'], [1848, 'Paulskirche'], [1866, 'Preußen besiegt Österreich'], [1871, 'Reichsgründung']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Von der Französischen Revolution bis zur Reichsgründung.'); },
() => { const v = pick([[962, 1806, 'das Heilige Römische Reich (von der Kaiserkrönung Ottos I. 962 bis 1806)'], [1815, 1866, 'der Deutsche Bund (1815 bis 1866)'], [1871, 1918, 'das Deutsche Kaiserreich (1871 bis 1918)']]); return T(`Wie viele Jahre bestand ${v[2]}?`, [A.num(v[1] - v[0], { u: 'Jahre' })], `${v[1]} − ${v[0]} = <b>${v[1] - v[0]} Jahre</b>`, 'Ende minus Anfang.'); },
],
} });

/* ===================== Industrialisierung ===================== */
const IND = [['Dampfmaschine', 'treibt Maschinen, Pumpen, Lokomotiven und Schiffe an; verbessert von James Watt (1769)'], ['Fabrik', 'Großbetrieb mit Maschinen und vielen Arbeitern, die nach Takt der Maschinen arbeiten'], ['Eisenbahn', 'transportiert Kohle, Waren und Menschen schnell und billig; in Deutschland ab 1835 (Nürnberg–Fürth)'], ['mechanischer Webstuhl', 'ersetzt das Weben von Hand; viele Handweber verlieren ihre Arbeit'], ['Kohle und Stahl', 'wichtigste Rohstoffe: Kohle als Energie, Stahl für Schienen und Maschinen']];
const SOZ = [['Staat', 'Sozialversicherung unter Bismarck: Krankenversicherung (1883), Unfallversicherung (1884), Rentenversicherung (1889)'], ['Arbeiterbewegung', 'Gewerkschaften und die Sozialdemokratie (SPD) kämpfen für höhere Löhne, kürzere Arbeitszeit und Mitbestimmung'], ['Kirchen', 'Hilfe für Arme, Kranke und Waisen, z. B. Adolph Kolping (Gesellenvereine) und Johann Hinrich Wichern (Innere Mission)'], ['Unternehmer', 'manche bauten Werkswohnungen, Betriebskrankenkassen und Schulen, z. B. Alfred Krupp oder Ernst Abbe (Zeiss in Jena)']];
const FOLG = [['Urbanisierung', 'Städte wachsen stark, weil Menschen vom Land in die Industriestädte ziehen'], ['Binnenwanderung', 'Umzug innerhalb Deutschlands, z. B. aus Ostpreußen ins Ruhrgebiet'], ['Auswanderung', 'Millionen Deutsche wandern aus, vor allem nach Amerika'], ['Umweltverschmutzung', 'Ruß, Abgase und Abwässer verschmutzen Luft, Flüsse und Böden'], ['Freizeit', 'feste Arbeitszeiten schaffen „freie Zeit“ – Vereine, Sport, Ausflüge entstehen']];
const MDI = [[1769, 'James Watt lässt seine verbesserte Dampfmaschine patentieren'], [1835, 'erste deutsche Eisenbahn von Nürnberg nach Fürth'], [1839, 'Eisenbahn Leipzig–Dresden, erste deutsche Fernbahn'], [1840, 'Bahnstrecke Magdeburg–Leipzig über Köthen und Halle wird fertig'], [1848, 'Marx und Engels veröffentlichen das „Kommunistische Manifest“'], [1863, 'Gründung des Allgemeinen Deutschen Arbeitervereins durch Ferdinand Lassalle'], [1883, 'Krankenversicherung für Arbeiter'], [1889, 'Alters- und Invalidenversicherung']];

MODS.push({ id: 'industrie', grade: '7/8', short: 'Industrialisierung', title: 'Die Industrialisierung und die soziale Frage', area: '19. Jahrhundert', ks: 'Die Industriegesellschaft und ihre Folgen untersuchen', needs: ['nation'],
sum: `
<h3>Was ist Industrialisierung?</h3>
<p>Ab etwa 1760 in England und ab etwa 1835 in Deutschland veränderte sich die Arbeit grundlegend: Statt mit Hand- und Muskelkraft wurde mit <b>Maschinen</b> produziert. Diese tiefgreifende Veränderung heißt <b>Industrialisierung</b> (oft auch „Industrielle Revolution“).</p>
<table class="t"><tr><td><b>Merkmal</b></td><td><b>Bedeutung</b></td></tr>${IND.map(([m, b]) => `<tr><td>${m}</td><td>${b}</td></tr>`).join('')}</table>
<p>In Deutschland war die <b>Eisenbahn</b> der Motor: Sie brauchte Kohle, Eisen und Stahl und brachte die Waren zu den Kunden. In der Region entstanden wichtige Industrien: Maschinenbau in Magdeburg (z. B. die Werke von <b>Hermann Gruson</b> und das Krupp-Gruson-Werk in Buckau), Braunkohle um Halle, Bitterfeld und Zeitz, Chemie in Bitterfeld und Leuna, Zuckerfabriken in der Magdeburger Börde, Kalibergbau in Staßfurt.</p>
<h3>Leben und Arbeiten der Industriearbeiter</h3>
<p>Viele Menschen zogen vom Land in die Städte, um in Fabriken zu arbeiten. Ihre Lage war hart:</p>
<ul><li><b>Arbeitszeit</b> 12 bis 16 Stunden am Tag, sechs Tage in der Woche, ohne Urlaub</li><li><b>niedrige Löhne</b> – oft mussten Frau und Kinder mitarbeiten</li><li>keine Absicherung bei <b>Krankheit, Unfall, Alter</b> oder Arbeitslosigkeit</li><li>enge, feuchte <b>Mietskasernen</b> und Hinterhöfe, oft schliefen fremde „Schlafgänger“ gegen Geld in den Betten mit</li><li>Lärm, Staub, gefährliche Maschinen, harte Fabrikordnungen mit Strafen</li></ul>
<div class="merk"><b>Kinderarbeit</b> war weit verbreitet: Kinder arbeiteten in Fabriken, Bergwerken und Heimarbeit, oft schon mit sechs Jahren und zehn Stunden am Tag. Preußen verbot 1839 die Fabrikarbeit von Kindern unter neun Jahren – auch, weil die Rekruten fürs Heer zu schwach waren. Die Not der Arbeiter, die Kinderarbeit und die Frage, wie man sie überwinden kann, nennt man die <b>soziale Frage</b>.</div>
<h3>Lösungsversuche für die soziale Frage</h3>
<table class="t"><tr><td><b>Wer?</b></td><td><b>Lösung</b></td></tr>${SOZ.map(([w, l]) => `<tr><td>${w}</td><td>${l}</td></tr>`).join('')}</table>
<p><b>Karl Marx</b> und <b>Friedrich Engels</b> forderten im „Kommunistischen Manifest“ (1848) noch radikaler, die Arbeiter (Proletariat) sollten die Fabrikbesitzer (Bourgeoisie) stürzen und das Privateigentum an Fabriken abschaffen. Die Arbeiter gründeten <b>Gewerkschaften</b> und Arbeiterparteien, aus denen 1875 die Vorläuferin der <b>SPD</b> entstand. Mit <b>Streiks</b> setzten sie Verbesserungen durch.</p>
<h3>Folgen der Industrialisierung</h3>
<table class="t"><tr><td><b>Folge</b></td><td><b>Bedeutung</b></td></tr>${FOLG.map(([f, b]) => `<tr><td>${f}</td><td>${b}</td></tr>`).join('')}</table>
<p>Magdeburg wuchs zum Beispiel von etwa 50 000 Einwohnern (1850) auf fast 230 000 (1900) – auch durch Eingemeindungen. Insgesamt brachte die Industrialisierung auf lange Sicht mehr Wohlstand, bessere Medizin und Bildung; zuerst aber große Not für viele.</p>
<h3>Statistiken und Diagramme auswerten</h3>
<p>So gehst du vor: 1. Thema, Ort, Zeitraum und Einheit lesen (Tausend? Prozent?). 2. Höchst- und Tiefstwerte und die Entwicklung beschreiben (steigt, fällt, bleibt gleich). 3. Ursachen erklären, mit deinem Wissen verbinden. 4. Fragen: Wer hat die Zahlen erhoben? Was fehlt?</p>
<div class="fehl"><b>Typische Fehler:</b> Die Sozialversicherung schuf Bismarck nicht aus reiner Nächstenliebe, sondern auch, um die Arbeiter von der Sozialdemokratie fernzuhalten; Manufaktur (ohne Maschinen) und Fabrik (mit Maschinen) nicht verwechseln; die Industrialisierung begann in England, nicht in Deutschland.</div>`,
gens: {
1: [
() => { const [m, b] = pick(IND); return CH(`Welches Merkmal der Industrialisierung: <b>${b}</b>?`, m, IND.map(x => x[0])); },
() => { const [w, l] = pick(SOZ); return CH(`Wer bot diese Lösung für die soziale Frage an: <b>${l}</b>?`, w, SOZ.map(x => x[0])); },
() => { const [f, b] = pick(FOLG); return CH(`Welche Folge der Industrialisierung ist gemeint: <b>${b}</b>?`, f, FOLG.map(x => x[0])); },
() => { const [j, e] = pick(MDI); return CH(`Wann geschah: <b>${e}</b>?`, String(j), MDI.map(x => String(x[0]))); },
PW([
  ['Wie heißt die Not der Industriearbeiter und die Frage nach ihrer Lösung?', ['soziale Frage', 'Soziale Frage'], ''],
  ['Wer verbesserte die Dampfmaschine 1769 entscheidend (Nachname)?', ['Watt', 'James Watt'], ''],
  ['Wie heißt der Zusammenschluss von Arbeitern, um bessere Löhne durchzusetzen?', ['Gewerkschaft', 'Gewerkschaften'], ''],
  ['Wie heißt das Wachstum der Städte durch Zuzug vom Land?', ['Urbanisierung', 'Verstädterung'], ''],
  ['Wie heißt das gemeinsame Niederlegen der Arbeit, um Forderungen durchzusetzen?', ['Streik'], ''],
  ['Zwischen welchen zwei Städten fuhr 1835 die erste deutsche Eisenbahn? Nenne die Startstadt.', ['Nürnberg', 'Nuernberg'], 'Nürnberg–Fürth'],
]),
() => CH('In welchem Land begann die Industrialisierung?', 'England', ['Deutschland', 'Frankreich', 'Russland', 'USA']),
],
2: [
PK([
  ['Warum war die Eisenbahn der Motor der Industrialisierung in Deutschland?', 'Sie brauchte selbst viel Kohle, Eisen und Stahl und transportierte Rohstoffe und Waren schnell und billig', ['Weil sie mit Pferden betrieben wurde', 'Weil sie nur Personen beförderte', 'Weil der Kaiser sie liebte']],
  ['Warum mussten in Arbeiterfamilien oft auch Frauen und Kinder arbeiten?', 'Der Lohn des Vaters reichte nicht zum Leben', ['Weil Kinder es wollten', 'Weil Schulen verboten waren', 'Weil Frauen besser bezahlt wurden']],
  ['Warum führte Bismarck die Sozialversicherung ein?', 'Er wollte die Not lindern, aber auch die Arbeiter an den Staat binden und der Sozialdemokratie das Wasser abgraben', ['Weil die SPD regierte', 'Weil die Arbeiter reich waren', 'Weil die Kirche es verbot']],
  ['Warum wuchsen die Städte während der Industrialisierung so stark?', 'Menschen zogen vom Land in die Städte, weil dort Fabriken Arbeit boten', ['Weil auf dem Land Krieg herrschte', 'Weil Städte Steuern abschafften', 'Weil Bauern zu viel verdienten']],
  ['Warum verloren viele Handweber ihre Arbeit?', 'Mechanische Webstühle produzierten Stoffe schneller und billiger', ['Weil niemand mehr Kleidung trug', 'Weil Weben verboten wurde', 'Weil sie in die Kolonien zogen']],
], 'Denke an Maschinen, Lohn und Stadt.'),
() => { const s = shuffle(MDI).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse der Industrialisierung in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Zwischen 1769 und 1889.'); },
() => { const v = pick([[50, 230], [52, 229]]); return T(`Magdeburg hatte 1850 etwa ${v[0]} 000 Einwohner, 1900 etwa ${v[1]} 000. Wie viel Mal so viele Einwohner waren es 1900? (eine Nachkommastelle)`, [A.num(Math.round(v[1] / v[0] * 10) / 10, { tol: .1 })], `${v[1]} 000 : ${v[0]} 000 ≈ <b>${N(Math.round(v[1] / v[0] * 10) / 10)}</b> – mehr als viermal so viele`, 'Neuer Wert durch alten Wert.'); },
() => { const h = pick([14, 13, 12]), l = 10; return T(`Ein Fabrikarbeiter arbeitete um 1870 ${h} Stunden am Tag an 6 Tagen. Heute sind es oft 8 Stunden an 5 Tagen. Wie viele Stunden pro Woche arbeitete er mehr?`, [A.num(h * 6 - 40, { u: 'h' })], `${h} · 6 = ${h * 6} h; 8 · 5 = 40 h; Unterschied <b>${h * 6 - 40} h</b>`, 'Erst beide Wochenstunden ausrechnen.'); },
],
3: [
PK([
  ['Eine Fabrikordnung von 1846 bestraft fünf Minuten Verspätung mit dem Lohn einer Stunde. Was zeigt diese Quelle?', 'Die Arbeiter waren der strengen Disziplin der Fabrik unterworfen; der Unternehmer setzte die Regeln allein', ['Die Arbeiter waren immer pünktlich', 'Die Fabrik gehörte den Arbeitern', 'Verspätungen wurden belohnt']],
  ['Ein Unternehmer baute Werkswohnungen und eine Betriebskrankenkasse, verbot aber die Mitgliedschaft in Gewerkschaften. Wie beurteilst du das?', 'Er half den Arbeitern, machte sie aber auch abhängig und verhinderte, dass sie sich selbst organisierten', ['Rein selbstlos und ohne Nachteile', 'Er wollte die Gewerkschaften stärken', 'Werkswohnungen waren verboten']],
  ['Ein Diagramm zeigt: Die Zahl der Auswanderer aus Deutschland erreichte 1881 mit über 200 000 einen Höhepunkt. Welche Erklärung passt am besten?', 'Not, Arbeitslosigkeit und Hoffnung auf Land und Arbeit in Amerika', ['Ein Gesetz befahl die Auswanderung', 'In Amerika gab es keine Arbeit', 'Deutschland war überbevölkert mit reichen Menschen']],
  ['Marx forderte den Umsturz, Bismarck die Sozialversicherung, Kolping Gesellenvereine. Was unterscheidet Marx’ Lösung am deutlichsten?', 'Marx wollte die ganze Gesellschaftsordnung umstürzen; die anderen wollten die Not innerhalb der bestehenden Ordnung lindern', ['Marx wollte nur Kirchen bauen', 'Bismarck wollte die Fabriken enteignen', 'Kolping wollte den Kaiser stürzen']],
], 'Interessen der Beteiligten bedenken.'),
() => { const ps = shuffle(SOZ.map(([w, l]) => [w, l.split(':')[0].split(',')[0]])); return T('Ordne jedem Akteur seinen Lösungsweg für die soziale Frage zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Staat – Arbeiter – Kirche – Unternehmer.'); },
() => { const k = pick([[8, 12], [9, 10], [10, 11]]); return T(`Ein Kind arbeitete 1830 mit ${k[0]} Jahren ${k[1]} Stunden am Tag an 6 Tagen in einer Spinnerei. Wie viele Stunden sind das in einem Jahr mit 50 Arbeitswochen?`, [A.num(k[1] * 6 * 50, { u: 'h' })], `${k[1]} · 6 · 50 = <b>${N(k[1] * 6 * 50)} h</b> – mehr als ein heutiger Erwachsener mit Vollzeitstelle (etwa 1 700 h)`, 'Stunden pro Tag mal Tage mal Wochen.'); },
],
} });

/* ===================== Das Kaiserreich: Nation im Nationalstaat ===================== */
const KR = [[1871, 'Reichsgründung; Wilhelm I. wird Kaiser, Bismarck Reichskanzler'], [1872, 'Beginn des Kulturkampfs gegen die katholische Kirche (Schulaufsichtsgesetz)'], [1875, 'Zivilehe wird im ganzen Reich Pflicht'], [1878, 'Sozialistengesetz gegen die Sozialdemokratie'], [1883, 'Krankenversicherung'], [1888, 'Wilhelm II. wird Kaiser („Dreikaiserjahr“)'], [1890, 'Entlassung Bismarcks; Sozialistengesetz läuft aus'], [1896, 'Einweihung des Kyffhäuserdenkmals']];
const VERF = [['Kaiser', 'König von Preußen; ernennt und entlässt den Reichskanzler, Oberbefehl über das Heer, entscheidet über Krieg und Frieden'], ['Reichskanzler', 'leitet die Regierung; nur dem Kaiser verantwortlich, nicht dem Reichstag'], ['Bundesrat', 'Vertreter der Fürsten und freien Städte; Preußen hat die meisten Stimmen'], ['Reichstag', 'von Männern ab 25 Jahren gewählt; beschließt Gesetze und den Haushalt mit']];
const FEIND = [['Katholiken', 'Kulturkampf: Bismarck sah in der Bindung an den Papst eine Gefahr; Klöster und Orden wurden verboten, Priester verhaftet'], ['Sozialdemokraten', 'Sozialistengesetz 1878–1890: Parteiversammlungen, Zeitungen und Vereine verboten'], ['Polen', 'In den preußischen Ostprovinzen sollte nur noch Deutsch in Schule und Verwaltung gesprochen werden'], ['Juden', 'Rechtlich gleichgestellt (seit 1871), aber durch wachsenden Antisemitismus angefeindet'], ['Frankreich', 'als angeblicher „Erbfeind“ dargestellt; Elsass-Lothringen war 1871 annektiert worden']];
const DENK = [['Kyffhäuserdenkmal', 'Kaiser Wilhelm I. und der schlafende Barbarossa: das neue Reich als Erfüllung der mittelalterlichen Kaisersage'], ['Hermannsdenkmal', 'Arminius gegen die Römer – Symbol gegen den „Erbfeind“ Frankreich'], ['Niederwalddenkmal', 'Germania über dem Rhein, Erinnerung an den Sieg über Frankreich 1871'], ['Völkerschlachtdenkmal', 'Leipzig, 1913 zur Hundertjahrfeier des Sieges über Napoleon']];

MODS.push({ id: 'kaiserreich', grade: '7/8', short: 'Kaiserreich', title: 'Das Kaiserreich: Wer gehörte zur Nation?', area: '19. Jahrhundert', ks: 'Die Nation im Nationalstaat zwischen Zugehörigkeit und Ausgrenzung beurteilen', needs: ['nation', 'industrie'],
sum: `
<h3>Die Verfassung des Kaiserreichs</h3>
<p>Das Deutsche Kaiserreich (1871–1918) war ein <b>Bundesstaat</b> aus 25 Staaten unter Führung Preußens. Es war eine <b>konstitutionelle Monarchie</b>: Es gab eine Verfassung und ein gewähltes Parlament, aber die Macht lag vor allem bei Kaiser und Kanzler.</p>
<table class="t"><tr><td><b>Organ</b></td><td><b>Aufgabe und Macht</b></td></tr>${VERF.map(([o, a]) => `<tr><td>${o}</td><td>${a}</td></tr>`).join('')}</table>
<p>Frauen durften nicht wählen. In Preußen galt außerdem das <b>Dreiklassenwahlrecht</b>: Wer viele Steuern zahlte, hatte viel mehr Stimmgewicht. Das <b>Militär</b> genoss höchstes Ansehen; Uniformen und Orden bestimmten das Leben.</p>
<h3>Einheit stiften: Denkmäler, Bilder, Feste</h3>
<p>Der neue Staat musste erst ein Gemeinschaftsgefühl schaffen. Dazu dienten <b>Nationaldenkmäler</b>, <b>Historienbilder</b> und Feiertage wie der <b>Sedantag</b> (Erinnerung an den Sieg über Frankreich 1870).</p>
<table class="t"><tr><td><b>Denkmal</b></td><td><b>Botschaft</b></td></tr>${DENK.map(([d, b]) => `<tr><td>${d}</td><td>${b}</td></tr>`).join('')}</table>
<p>Das <b>Kyffhäuserdenkmal</b> steht auf dem Kyffhäuser an der Grenze von Thüringen und Sachsen-Anhalt. Nach der Sage schläft dort Kaiser Friedrich I. <b>Barbarossa</b>, bis das Reich ihn braucht. Das Denkmal zeigt über ihm Wilhelm I. zu Pferd – „Barbablanca“ als Erfüller der Sage. <b>Historienbilder</b> stellten Ereignisse wie die Kaiserproklamation feierlich und heldenhaft dar; sie zeigen eher, wie sich das Reich sehen wollte, als was wirklich geschah.</p>
<h3>Zugehörigkeit und Ausgrenzung</h3>
<div class="merk">Bismarck und viele Zeitgenossen sahen bestimmte Gruppen als „<b>Reichsfeinde</b>“, weil sie angeblich nicht treu zum Kaiserreich standen. Wer zur Nation gehören sollte, wurde so auch durch <b>Ausgrenzung</b> bestimmt.</div>
<table class="t"><tr><td><b>Gruppe</b></td><td><b>Was geschah?</b></td></tr>${FEIND.map(([g, w]) => `<tr><td>${g}</td><td>${w}</td></tr>`).join('')}</table>
<p>Im <b>Kulturkampf</b> setzte der Staat Gesetze durch, die auch heute noch wirken: Die <b>Schulaufsicht</b> ging von der Kirche an den Staat über (1872), und die <b>Zivilehe</b> vor dem Standesamt wurde Pflicht (1875). Der Kulturkampf erreichte sein Ziel aber nicht: Die katholische Zentrumspartei wurde sogar stärker. Auch das <b>Sozialistengesetz</b> scheiterte – die SPD gewann trotz Verbot immer mehr Stimmen und wurde 1912 stärkste Partei im Reichstag. Bismarck versuchte die Arbeiter deshalb mit „Zuckerbrot und Peitsche“ zu gewinnen: Verbote (Peitsche) und <b>Sozialversicherung</b> (Zuckerbrot).</p>
<h3>Wilhelm II.</h3>
<p>1888 starben zwei Kaiser kurz nacheinander (<b>Dreikaiserjahr</b>); <b>Wilhelm II.</b> wurde mit 29 Jahren Kaiser. 1890 entließ er Bismarck. Er wollte selbst regieren und Deutschland zur Weltmacht machen („einen <b>Platz an der Sonne</b>“) – mit Flottenbau und Kolonien. Das verschärfte die Spannungen mit Großbritannien und Frankreich.</p>
<div class="fehl"><b>Typische Fehler:</b> Das Kaiserreich war keine Demokratie: Der Reichstag konnte den Kanzler nicht absetzen; Kulturkampf und Sozialistengesetz waren keine Erfolge; „Erbfeind“ ist ein Kampfbegriff der Zeit, keine Tatsache.</div>`,
gens: {
1: [
() => { const [o, a] = pick(VERF); return CH(`Welches Organ des Kaiserreichs ist gemeint: <b>${a}</b>?`, o, VERF.map(x => x[0])); },
() => { const [g, w] = pick(FEIND); return CH(`Welche Gruppe ist gemeint: <b>${w}</b>?`, g, FEIND.map(x => x[0])); },
() => { const [d, b] = pick(DENK); return CH(`Welches Denkmal ist gemeint: <b>${b}</b>?`, d, DENK.map(x => x[0])); },
() => { const [j, e] = pick(KR); return CH(`Wann geschah: <b>${e}</b>?`, String(j), KR.map(x => String(x[0]))); },
PW([
  ['Wie heißt der Konflikt Bismarcks mit der katholischen Kirche?', ['Kulturkampf'], ''],
  ['Wie heißt das Gesetz von 1878 gegen die Sozialdemokratie?', ['Sozialistengesetz'], ''],
  ['Wie heißt die Ehe, die vor dem Standesamt geschlossen wird?', ['Zivilehe'], ''],
  ['Welcher Kaiser entließ 1890 Bismarck?', ['Wilhelm II.', 'Wilhelm II', 'Wilhelm der Zweite'], ''],
  ['Welcher Kaiser schläft nach der Sage im Kyffhäuser?', ['Barbarossa', 'Friedrich Barbarossa', 'Friedrich I.'], ''],
  ['Wie nennt man ein Gemälde, das ein historisches Ereignis feierlich darstellt?', ['Historienbild', 'Historiengemälde'], ''],
]),
() => CH('Wer durfte im Kaiserreich den Reichstag wählen?', 'Männer ab 25 Jahren', ['alle Erwachsenen', 'nur Adlige', 'Frauen und Männer ab 21', 'nur Preußen']),
],
2: [
PK([
  ['Warum war das Kaiserreich keine Demokratie im heutigen Sinn?', 'Der Kanzler war nur dem Kaiser verantwortlich, Frauen durften nicht wählen, und der Reichstag konnte die Regierung nicht absetzen', ['Weil es gar keine Wahlen gab', 'Weil es keine Verfassung gab', 'Weil der Reichstag den Kaiser wählte']],
  ['Warum bekämpfte Bismarck die Sozialdemokraten?', 'Er fürchtete, sie wollten die Monarchie und die Gesellschaftsordnung umstürzen', ['Weil sie katholisch waren', 'Weil sie Frankreich unterstützten', 'Weil sie das Militär stärken wollten']],
  ['Warum wurden im Kaiserreich so viele Nationaldenkmäler gebaut?', 'Sie sollten ein gemeinsames Nationalgefühl schaffen und das Kaiserreich als Höhepunkt der deutschen Geschichte zeigen', ['Weil Steine billig waren', 'Weil die Kirchen es verlangten', 'Um Touristen aus Frankreich anzulocken']],
  ['Warum scheiterte das Sozialistengesetz?', 'Die SPD gewann trotz Verbot immer mehr Wähler; die Verfolgung stärkte den Zusammenhalt der Arbeiter', ['Weil es nie beschlossen wurde', 'Weil die SPD sich auflöste', 'Weil Bismarck selbst SPD-Mitglied wurde']],
  ['Was bedeutet die Politik von „Zuckerbrot und Peitsche“?', 'Verbote gegen die Sozialdemokratie und gleichzeitig Sozialversicherung, um die Arbeiter für den Staat zu gewinnen', ['Zucker wurde billiger, Peitschen verboten', 'Soldaten bekamen Zucker', 'Bauern mussten Zucker abgeben']],
], 'Denke an Macht, Ausgrenzung und Gemeinschaftsgefühl.'),
() => { const s = shuffle(KR).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse des Kaiserreichs in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Zwischen 1871 und 1896.'); },
() => { const v = pick([[1878, 1890, 'das Sozialistengesetz'], [1871, 1918, 'das Kaiserreich'], [1871, 1890, 'Bismarck als Reichskanzler']]); return T(`Wie viele Jahre bestand bzw. regierte ${v[2]} (${v[0]} bis ${v[1]})?`, [A.num(v[1] - v[0], { u: 'Jahre' })], `${v[1]} − ${v[0]} = <b>${v[1] - v[0]} Jahre</b>`, 'Ende minus Anfang.'); },
() => { const p = pick([[9.1, 1877], [19.7, 1890], [34.8, 1912]]); return CH(`Die SPD erhielt bei der Reichstagswahl ${p[1]} etwa ${N(p[0])} % der Stimmen. Was zeigt die Entwicklung von 9,1 % (1877) über 19,7 % (1890) bis 34,8 % (1912)?`, 'Die Unterstützung wuchs trotz Verbot stark; die Verfolgung hatte ihr Ziel verfehlt', ['Die SPD verlor ständig Wähler', 'Die SPD war immer gleich stark', 'Die SPD wurde 1912 verboten'], '', 'Wie entwickeln sich die Zahlen?'); },
],
3: [
PK([
  ['Das Kyffhäuserdenkmal zeigt den schlafenden Barbarossa unter dem reitenden Wilhelm I. Welche Deutung soll der Betrachter übernehmen?', 'Das Kaiserreich von 1871 erfülle die alte Sage und setze das mittelalterliche Kaisertum fort – eine Legitimation durch Geschichte', ['Barbarossa habe das Denkmal gebaut', 'Wilhelm I. sei im Mittelalter geboren', 'Das Denkmal kritisiere den Kaiser']],
  ['Eine Zeitung von 1875 nennt Katholiken „Reichsfeinde“. Wie beurteilst du diese Bezeichnung?', 'Sie grenzt einen großen Teil der eigenen Bevölkerung wegen ihres Glaubens aus und ist ein politischer Kampfbegriff', ['Sie ist eine neutrale Beschreibung', 'Katholiken waren wirklich Feinde des Reiches', 'Sie wurde von Katholiken selbst erfunden']],
  ['Die Zivilehe und die staatliche Schulaufsicht stammen aus dem Kulturkampf. Warum sind sie trotzdem bis heute geblieben?', 'Sie trennen Staat und Kirche und gelten für alle Bürger gleich, unabhängig vom Glauben', ['Weil die Kirche sie einführte', 'Weil man sie vergessen hat', 'Weil sie nur für Katholiken gelten']],
  ['Polnischsprachige Kinder in Posen wurden geschlagen, weil sie im Religionsunterricht Polnisch sprachen (Schulstreik 1906). Was zeigt dieser Fall?', 'Die Germanisierungspolitik grenzte Minderheiten aus und rief Widerstand hervor', ['Alle Polen wollten Deutsch lernen', 'Der Unterricht war freiwillig', 'Es gab im Kaiserreich keine Minderheiten']],
], 'Wer gehört dazu – und wer wird ausgegrenzt?'),
() => { const ev = [[1848, 'Paulskirche'], [1871, 'Reichsgründung'], [1878, 'Sozialistengesetz'], [1883, 'Krankenversicherung'], [1890, 'Entlassung Bismarcks'], [1896, 'Kyffhäuserdenkmal'], [1912, 'SPD wird stärkste Partei']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Von 1848 bis 1912.'); },
() => { const ps = shuffle([['Kaiser', 'ernennt und entlässt den Reichskanzler'], ['Reichskanzler', 'leitet die Regierung'], ['Bundesrat', 'vertritt die Fürsten und freien Städte'], ['Reichstag', 'wird gewählt und beschließt Gesetze mit']]); return T('Ordne jedem Organ der Reichsverfassung seine wichtigste Rolle zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Wer ernennt, wer regiert, wer vertritt die Fürsten, wer wird gewählt?'); },
],
} });

/* ===================== Imperialismus und Kolonialismus ===================== */
const KOL = [['Deutsch-Südwestafrika', 'heute Namibia'], ['Deutsch-Ostafrika', 'heute Tansania, Ruanda, Burundi'], ['Kamerun', 'heute Kamerun und Teile der Nachbarländer'], ['Togo', 'heute Togo und Teil Ghanas'], ['Kiautschou', 'Pachtgebiet in China mit der Stadt Tsingtau'], ['Deutsch-Neuguinea', 'heute Teil von Papua-Neuguinea und Inseln im Pazifik']];
const MOT = [['wirtschaftlich', 'billige Rohstoffe (Baumwolle, Kautschuk, Kupfer) und neue Absatzmärkte für Industriewaren'], ['machtpolitisch', 'Ansehen und Stärke als Weltmacht; Stützpunkte für die Flotte'], ['religiös', 'Missionierung: das Christentum verbreiten'], ['ideologisch', 'rassistische Überlegenheitsvorstellungen und die Behauptung, man bringe „Zivilisation“'], ['bevölkerungspolitisch', 'Siedlungsland für Auswanderer']];
const IMP = [[1884, 'Erste deutsche „Schutzgebiete“ in Afrika (u. a. Südwestafrika, Togo, Kamerun)'], [1884, 'Berliner Konferenz zur Aufteilung Afrikas beginnt (bis 1885)'], [1897, 'Besetzung von Kiautschou in China'], [1900, 'Boxeraufstand in China wird niedergeschlagen'], [1904, 'Krieg gegen Herero und Nama in Deutsch-Südwestafrika (bis 1908)'], [1905, 'Maji-Maji-Krieg in Deutsch-Ostafrika (bis 1907)'], [1919, 'Deutschland verliert alle Kolonien (Versailler Vertrag)'], [2021, 'Deutschland erkennt den Völkermord an Herero und Nama politisch an']];
const BEGI = [['Imperialismus', 'Streben von Großmächten, ihre Herrschaft über andere Länder und Völker auszudehnen (etwa 1880–1914)'], ['Kolonie', 'von einem fremden Staat beherrschtes und ausgebeutetes Gebiet'], ['Rassismus', 'Einteilung von Menschen in angeblich höher- und minderwertige „Rassen“ – wissenschaftlich falsch und menschenverachtend'], ['Sozialdarwinismus', 'Übertragung des „Kampfs ums Dasein“ aus der Biologie auf Völker; diente zur Rechtfertigung von Gewalt'], ['Mission', 'Verbreitung des christlichen Glaubens, oft verbunden mit Schulen und Krankenstationen, aber auch mit Unterdrückung einheimischer Kultur'], ['Völkermord', 'Verbrechen mit der Absicht, eine Gruppe ganz oder teilweise zu vernichten']];

MODS.push({ id: 'imperialismus', grade: '7/8', short: 'Imperialismus', title: 'Imperialismus und Kolonialismus', area: '19. Jahrhundert', ks: 'Imperialismus und Kolonialismus in ihren Wirkungen beurteilen', needs: ['kaiserreich', 'entdeckung'],
sum: `
<h3>Das Zeitalter des Imperialismus</h3>
<p>Zwischen etwa 1880 und 1914 teilten die europäischen Großmächte, die USA und Japan große Teile der Welt unter sich auf. Um 1914 beherrschten europäische Staaten etwa 85 % der Landfläche der Erde. Am Ende war Afrika bis auf Äthiopien und Liberia vollständig unter Kolonialherrschaft. Auf der <b>Berliner Konferenz</b> 1884/85 legten die Großmächte Regeln für die Aufteilung Afrikas fest – ohne einen einzigen Vertreter aus Afrika. Viele heutige Grenzen in Afrika wurden damals mit dem Lineal gezogen, quer durch Siedlungsgebiete von Völkern.</p>
<table class="t"><tr><td><b>Begriff</b></td><td><b>Bedeutung</b></td></tr>${BEGI.map(([b, d]) => `<tr><td>${b}</td><td>${d}</td></tr>`).join('')}</table>
<h3>Warum Kolonien?</h3>
<table class="t"><tr><td><b>Motiv</b></td><td><b>Inhalt</b></td></tr>${MOT.map(([m, i]) => `<tr><td>${m}</td><td>${i}</td></tr>`).join('')}</table>
<h3>Das Deutsche Reich als Kolonialmacht</h3>
<p>Bismarck war zunächst zurückhaltend, doch 1884 stellte das Reich die Erwerbungen von Kaufleuten unter seinen „Schutz“. Deutschland besaß bald das viertgrößte Kolonialreich:</p>
<table class="t"><tr><td><b>Kolonie</b></td><td><b>heute</b></td></tr>${KOL.map(([k, h]) => `<tr><td>${k}</td><td>${h}</td></tr>`).join('')}</table>
<p>Die Kolonien brachten dem Reich kaum Gewinn, aber großes Leid für die Menschen dort: Landraub, Zwangsarbeit, Prügelstrafen, Unterdrückung der eigenen Kultur und Sprache. Kolonialherren betrachteten die Einheimischen als „Untertanen“ ohne Rechte. Die Ideologien des <b>Rassismus</b> und <b>Sozialdarwinismus</b> sollten das rechtfertigen.</p>
<h3>Widerstand und Gewalt</h3>
<div class="merk">In <b>Deutsch-Südwestafrika</b> erhoben sich 1904 die <b>Herero</b>, später die <b>Nama</b> gegen Landraub und Willkür. General <b>Lothar von Trotha</b> befahl, die Herero zu vernichten. Die deutschen Truppen trieben sie in die wasserlose Omaheke-Wüste und riegelten sie ab; Überlebende kamen in Konzentrationslager. Bis 1908 starben schätzungsweise bis zu 80 % der Herero und etwa die Hälfte der Nama. Dies war der <b>erste Völkermord des 20. Jahrhunderts</b>.</div>
<p>In <b>Deutsch-Ostafrika</b> wurde der <b>Maji-Maji-Krieg</b> (1905–1907) mit einer Politik der verbrannten Erde beendet; Zehntausende starben, viele durch die anschließende Hungersnot. In <b>China</b> wehrte sich die Bewegung der „<b>Boxer</b>“ 1900 gegen Ausländer und Missionare; ein Heer aus acht Staaten schlug den Aufstand blutig nieder. Kaiser Wilhelm II. verabschiedete die deutschen Soldaten mit der „<b>Hunnenrede</b>“: „Pardon wird nicht gegeben!“</p>
<h3>Der Umgang mit der kolonialen Vergangenheit heute</h3>
<p>1919 verlor Deutschland alle Kolonien. Lange wurde das Thema kaum beachtet. Erst <b>2021</b> erkannte die Bundesregierung den Völkermord an Herero und Nama politisch an und sagte Hilfen für Namibia zu; viele Nachfahren kritisieren, sie seien an den Verhandlungen nicht ausreichend beteiligt worden. Museen geben <b>geraubte Kulturgüter</b> zurück, etwa die Benin-Bronzen an Nigeria (ab 2022) und menschliche Gebeine an Namibia. In vielen Städten wird über <b>Straßennamen</b> gestritten, die Kolonialherren ehren; manche wurden umbenannt.</p>
<h3>Mit Quellen zum Kolonialismus arbeiten</h3>
<p>Die meisten Quellen stammen von den Kolonialherren: Berichte, Fotos, Werbeplakate. Sie zeigen deren Sicht – oft abwertend und verzerrend. Darum ist es wichtig, auch nach Quellen und Erinnerungen der Betroffenen zu fragen und abwertende Begriffe von damals nicht einfach zu übernehmen.</p>
<div class="fehl"><b>Typische Fehler:</b> Die deutschen Kolonien waren keine „Schutzgebiete“, die jemanden schützten – das war ein beschönigender Begriff; Kolonialismus brachte keine „Zivilisation“, sondern Unterdrückung; die Kolonialzeit ist für viele Menschen in Namibia, Tansania oder Kamerun bis heute ein lebendiges Thema.</div>`,
gens: {
1: [
() => { const [k, h] = pick(KOL); return CH(`Welches Land oder Gebiet ist die ehemalige deutsche Kolonie <b>${k}</b> heute?`, h, KOL.map(x => x[1])); },
() => { const [m, i] = pick(MOT); return CH(`Welches Motiv für Kolonien ist gemeint: <b>${i}</b>?`, m, MOT.map(x => x[0])); },
() => { const [b, d] = pick(BEGI); return CH(`Welcher Begriff ist gemeint: <b>${d}</b>?`, b, BEGI.map(x => x[0])); },
() => { const e = pick(IMP.filter(x => x[0] !== 1884)); return CH(`Wann geschah: <b>${e[1]}</b>?`, String(e[0]), [...new Set(IMP.map(x => String(x[0])))]); },
PW([
  ['Welche zwei Völker erhoben sich 1904 in Deutsch-Südwestafrika? Nenne das erste.', ['Herero'], 'Herero und Nama'],
  ['Wie heißt Deutsch-Südwestafrika heute?', ['Namibia'], ''],
  ['Wie hieß der Aufstand in China im Jahr 1900?', ['Boxeraufstand', 'Boxer-Aufstand'], ''],
  ['Wie heißt das Streben von Großmächten nach Herrschaft über andere Länder (1880–1914)?', ['Imperialismus'], ''],
  ['In welcher Stadt fand 1884/85 die Konferenz zur Aufteilung Afrikas statt?', ['Berlin'], ''],
]),
() => CH('Wie viele Vertreter aus Afrika nahmen an der Berliner Konferenz 1884/85 teil?', 'keiner', ['einer pro Land', 'die Hälfte der Teilnehmer', 'alle afrikanischen Könige']),
],
2: [
PK([
  ['Warum erhoben sich die Herero 1904 gegen die deutsche Kolonialherrschaft?', 'Landraub, Verlust ihrer Rinderherden, Willkür und Misshandlungen durch Siedler und Händler', ['Weil sie Deutschland erobern wollten', 'Weil sie zu viel Land hatten', 'Weil sie von Frankreich bezahlt wurden']],
  ['Warum gilt das Vorgehen gegen Herero und Nama als Völkermord?', 'Der Befehl zielte darauf, das Volk zu vernichten; Menschen wurden in die Wüste getrieben und in Lagern zu Tode gebracht', ['Weil es ein normaler Krieg war', 'Weil nur Soldaten starben', 'Weil es weit weg passierte']],
  ['Warum wurden viele Grenzen in Afrika „mit dem Lineal“ gezogen?', 'Die Kolonialmächte teilten das Land in Europa auf der Karte auf, ohne Rücksicht auf Völker, Sprachen und Landschaften', ['Weil Afrika flach ist', 'Weil die Afrikaner es so wollten', 'Weil es keine Flüsse gab']],
  ['Warum ist der Begriff „Schutzgebiet“ irreführend?', 'Er beschönigt, dass die Gebiete erobert, beherrscht und ausgebeutet wurden', ['Weil die Gebiete wirklich geschützt wurden', 'Weil es ein afrikanisches Wort ist', 'Weil es Naturschutzgebiete waren']],
  ['Wozu dienten Rassismus und Sozialdarwinismus im Imperialismus?', 'Sie sollten Herrschaft, Ausbeutung und Gewalt als angeblich natürlich und gerechtfertigt darstellen', ['Sie sollten die Kolonien befreien', 'Sie waren wissenschaftlich bewiesen', 'Sie dienten dem Naturschutz']],
], 'Denke an Landraub, Ideologie und Begriffe.'),
() => { const s = shuffle(IMP.filter((x, i) => i !== 1)).slice(0, 4).sort((a, b) => a[0] - b[0]); return T('Bringe die Ereignisse in die richtige Reihenfolge.', A.ord(s.map(e => e[1])), tlSol(s), 'Von 1884 bis heute.'); },
() => { const v = pick([[80000, 15000], [80000, 16000]]); return T(`Vor dem Krieg lebten etwa ${N(v[0])} Herero in Deutsch-Südwestafrika, 1911 zählte man noch etwa ${N(v[1])}. Wie viel Prozent der Herero kamen ums Leben oder flohen? (ganze Zahl)`, [A.num(Math.round((1 - v[1] / v[0]) * 100), { u: '%', tol: 1 })], `${N(v[1])} : ${N(v[0])} = ${N(v[1] / v[0])}; 100 % − ${N(v[1] / v[0] * 100)} % = <b>etwa ${Math.round((1 - v[1] / v[0]) * 100)} %</b>`, 'Erst den Anteil der Überlebenden, dann von 100 % abziehen.'); },
() => T('Ordne die ehemaligen deutschen Kolonien den heutigen Staaten zu.', A.ord(['Namibia', 'Tansania', 'Kamerun', 'Togo'], { lab: ['Deutsch-Südwestafrika', 'Deutsch-Ostafrika', 'Kamerun', 'Togo'] }), 'Deutsch-Südwestafrika: Namibia; Deutsch-Ostafrika: Tansania (mit Ruanda und Burundi); Kamerun: Kamerun; Togo: Togo.', 'Zwei Namen sind gleich geblieben.'),
],
3: [
PK([
  ['Ein Werbeplakat von 1900 zeigt lachende Afrikaner, die deutschen Kakao servieren. Wie wertest du es aus?', 'Es zeigt die rassistische Sicht der Kolonialherren und verharmlost Ausbeutung und Zwangsarbeit, um Waren zu verkaufen', ['Es zeigt das echte, glückliche Leben in den Kolonien', 'Es wurde von Afrikanern selbst gemacht', 'Es ist neutral und ohne Absicht']],
  ['Eine Stadt diskutiert, ob eine Straße, die nach einem Kolonialoffizier benannt ist, umbenannt werden soll. Welches Argument ist am besten begründet?', 'Ein Straßenname ehrt eine Person; wer an Kolonialverbrechen beteiligt war, sollte nicht geehrt werden – eine Infotafel kann zusätzlich erinnern', ['Alte Namen dürfen nie geändert werden', 'Umbenennen ist teuer, das ist das wichtigste Argument', 'Die Kolonialzeit hat mit uns nichts zu tun']],
  ['Viele Nachfahren der Herero und Nama kritisieren die Anerkennung von 2021. Warum?', 'Sie wurden nicht ausreichend an den Verhandlungen beteiligt und halten die Hilfen nicht für eine echte Wiedergutmachung', ['Weil sie die Anerkennung nicht wollten', 'Weil Deutschland zu viel gezahlt hat', 'Weil es den Völkermord nicht gab']],
  ['Die Quellen zum Krieg 1904 stammen überwiegend aus deutschen Militärberichten. Welches Problem entsteht?', 'Die Sicht der Herero und Nama fehlt weitgehend; man muss mündliche Überlieferung und andere Quellen heranziehen', ['Militärberichte sind immer vollständig', 'Es gibt kein Problem', 'Die Herero haben keine Geschichte']],
], 'Perspektiven der Betroffenen einbeziehen.'),
() => { const ev = [[1492, 'Kolumbus erreicht Amerika'], [1521, 'Eroberung Tenochtitlans'], [1884, 'erste deutsche Kolonien'], [1900, 'Boxeraufstand'], [1904, 'Krieg gegen Herero und Nama'], [1919, 'Verlust der Kolonien'], [2021, 'politische Anerkennung des Völkermords']], s = shuffle(ev).slice(0, 5).sort((a, b) => a[0] - b[0]);
  return T('Ordne die Ereignisse zur Geschichte von Eroberung und Kolonialismus zeitlich.', A.ord(s.map(e => e[1])), tlSol(s), 'Von der Frühen Neuzeit bis heute.'); },
() => { const ps = shuffle(MOT.slice(0, 4).map(([m, i]) => [m, i.split(':')[0].split(';')[0]])); return T('Ordne jedem Motiv des Imperialismus ein Beispiel zu.', A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), ps.map(p => `${p[0]}: ${p[1]}`).join('; ') + '.', 'Geld, Macht, Glaube, Weltbild.'); },
],
} });
}
