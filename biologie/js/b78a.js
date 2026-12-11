// Biologie – Schuljahrgänge 7/8, Teil 1: Zelle und Mikroskop, Mikroorganismen, Wirbellose
// Grundlage: Fachlehrplan Biologie Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 1–3 des Doppeljahrgangs 7/8
{
const { R, pick, shuffle, N, A, round } = LP;
const { T, CH, WD, PK, PW, NUM, ap } = LP.BIO;
const MODS = LP.MODS;

/* ===================== Zelle und Mikroskop ===================== */
const MIK = [['Okular', 'Linse, durch die man schaut; vergrößert meist 10-fach'], ['Objektiv', 'Linse dicht über dem Präparat; am Revolver gibt es mehrere Vergrößerungen'], ['Revolver', 'drehbare Scheibe, an der die Objektive sitzen'], ['Objekttisch', 'Auflage für den Objektträger, mit Klemmen'], ['Blende', 'regelt, wie viel Licht durch das Präparat fällt (Helligkeit und Kontrast)'], ['Beleuchtung', 'Lichtquelle unter dem Objekttisch'], ['Grobtrieb', 'großes Rad zum groben Scharfstellen'], ['Feintrieb', 'kleines Rad zum genauen Scharfstellen'], ['Tubus', 'Rohr zwischen Okular und Objektiven']];
const ORG = [
  ['Zellkern', 'enthält die Erbinformation und steuert die Zelle', 'beide'], ['Zellmembran', 'grenzt die Zelle ab und regelt, welche Stoffe hinein- und hinausgelangen', 'beide'], ['Zellplasma', 'flüssiger Zellinhalt, in dem viele Stoffwechselvorgänge ablaufen', 'beide'], ['Mitochondrien', 'Zellatmung: hier wird Energie für die Zelle bereitgestellt', 'beide'],
  ['Zellwand', 'feste Hülle aus Cellulose; gibt der Zelle Form und Halt', 'nur Pflanzenzelle'], ['Vakuole', 'großer Speicherraum mit Zellsaft; hält die Zelle prall', 'nur Pflanzenzelle'], ['Chloroplasten', 'grüne Organellen; hier läuft die Fotosynthese ab', 'nur Pflanzenzelle'],
];
const ORT = ['beide', 'nur Pflanzenzelle', 'nur Tierzelle'];
const ERN = [['Moospflanze', 'autotroph'], ['Grünalge', 'autotroph'], ['Kartoffelpflanze', 'autotroph'], ['Pantoffeltierchen', 'heterotroph'], ['Amöbe', 'heterotroph'], ['Hefepilz', 'heterotroph'], ['Mensch', 'heterotroph'], ['Regenwurm', 'heterotroph'], ['Champignon', 'heterotroph']];
const EZ = [['Pantoffeltierchen', 'bewegt sich mit vielen Wimpern; eine pulsierende Vakuole pumpt überschüssiges Wasser hinaus'], ['Amöbe', 'ändert ständig ihre Form; bildet Scheinfüßchen und umfließt ihre Nahrung'], ['Augentierchen (Euglena)', 'hat eine Geißel, einen roten Augenfleck und Chloroplasten – kann Fotosynthese betreiben'], ['Kieselalge', 'hat eine Schale aus Glas (Kieselsäure) und betreibt Fotosynthese']];
const EBN = [['Nervenzelle', 'Zelle'], ['Muskelzelle', 'Zelle'], ['rote Blutzelle', 'Zelle'], ['Muskelgewebe', 'Gewebe'], ['Knochengewebe', 'Gewebe'], ['Blut', 'Gewebe'], ['Herz', 'Organ'], ['Magen', 'Organ'], ['Lunge', 'Organ'], ['Laubblatt', 'Organ'], ['Verdauungssystem', 'Organsystem'], ['Herz-Kreislauf-System', 'Organsystem'], ['Atmungssystem', 'Organsystem'], ['Mensch', 'Organismus'], ['Sonnenblume', 'Organismus']];
const EB = ['Zelle', 'Gewebe', 'Organ', 'Organsystem', 'Organismus'];
const MSCHR = ['kleinstes Objektiv einstellen', 'Präparat auf den Objekttisch legen und festklemmen', 'Licht einschalten und Blende einstellen', 'von der Seite schauen: Objekttisch mit dem Grobtrieb dicht an das Objektiv bringen', 'durch das Okular schauen und mit dem Grobtrieb langsam scharfstellen', 'mit dem Feintrieb nachschärfen', 'stärkeres Objektiv einschwenken, nur noch mit dem Feintrieb schärfen'];

MODS.push({ id: 'zelle', grade: '7/8', short: 'Zelle & Mikroskop', title: 'Die Zelle – Baueinheit des Lebens', area: 'Zelle', ks: 'Zelluläre Strukturen von Organismen und zelluläre Prozesse beobachten und darstellen', needs: ['lebewesen', 'samenpflanzen'],
sum: `
<h3>Das Lichtmikroskop</h3>
<p>Zellen sind meist nur 10 bis 100 <b>Mikrometer</b> (µm) groß: 1 mm = 1 000 µm. Mit bloßem Auge sieht man sie nicht, mit dem <b>Lichtmikroskop</b> schon.</p>
<table class="t">${MIK.map(m => `<tr><td><b>${m[0]}</b></td><td>${m[1]}</td></tr>`).join('')}</table>
<div class="merk"><b>Gesamtvergrößerung = Okularvergrößerung · Objektivvergrößerung</b><br>Beispiel: Okular 10×, Objektiv 40× → 10 · 40 = 400-fache Vergrößerung.<br><b>Wirkliche Größe = Größe im Bild : Gesamtvergrößerung.</b></div>
<p>Je stärker die Vergrößerung, desto <b>kleiner der sichtbare Ausschnitt</b> (Gesichtsfeld) und desto dunkler das Bild. Das Bild steht auf dem Kopf und ist seitenverkehrt: Schiebst du das Präparat nach links, wandert das Bild nach rechts.</p>
<h3>Richtig mikroskopieren</h3>
<ol>${MSCHR.map(s => `<li>${s}</li>`).join('')}</ol>
<p>Nie mit dem Grobtrieb das Objektiv auf das Präparat drehen – das Deckglas kann brechen. Das Mikroskop am Stativ und unter dem Fuß tragen.</p>
<h3>Präparate herstellen</h3>
<p><b>Frischpräparat</b> (z. B. Zwiebelhaut): Einen Tropfen Wasser auf den Objektträger geben, ein Stück der dünnen Haut von der Innenseite einer Zwiebelschuppe hineinlegen, das <b>Deckgläschen schräg</b> ansetzen und langsam absenken – so entstehen keine Luftblasen.<br><b>Kernfärbung:</b> Ein Tropfen Färbelösung (z. B. Methylenblau oder Iod-Kaliumiodid-Lösung) wird an einen Rand des Deckglases gegeben und mit Filterpapier am anderen Rand durchgesaugt. Der Zellkern wird dunkler und gut sichtbar.<br><b>Mundschleimhaut:</b> Mit einem sauberen Holzspatel vorsichtig über die Wangeninnenseite streichen, in den Wassertropfen tupfen, färben.<br><b>Dauerpräparate</b> sind gefärbt und eingebettet; sie halten jahrelang.</p>
<h3>Die mikroskopische Zeichnung</h3>
<div class="merk">Mit spitzem <b>Bleistift</b>, <b>groß</b> und mit klaren, durchgehenden Linien zeichnen, nicht schattieren. Nur zeichnen, was man <b>wirklich sieht</b>, meist wenige Zellen. Beschriftung mit geraden Linien am Rand, dazu <b>Überschrift</b> (Objekt), <b>Vergrößerung</b> und Datum.</div>
<h3>Pflanzenzelle und Tierzelle</h3>
<table class="t"><tr><td><b>Bestandteil</b></td><td><b>Aufgabe</b></td><td><b>Vorkommen</b></td></tr>${ORG.map(o => `<tr><td><b>${o[0]}</b></td><td>${o[1]}</td><td>${o[2]}</td></tr>`).join('')}</table>
<p>Zellkern, Mitochondrien und Chloroplasten heißen <b>Zellorganellen</b> („Organe der Zelle“). Tierzellen haben keine feste Zellwand und sind darum oft rund oder unregelmäßig; Pflanzenzellen sind durch die Zellwand eckig. Wurzelzellen haben keine Chloroplasten – sie bekommen kein Licht.</p>
<h3>Ernährungsweisen: autotroph und heterotroph</h3>
<div class="merk"><b>Autotroph</b> („selbst ernährend“) leben Organismen mit Chloroplasten: Sie bauen mit Lichtenergie aus Wasser und Kohlenstoffdioxid Traubenzucker auf (Pflanzen, Algen).<br><b>Heterotroph</b> („fremd ernährend“) leben Organismen ohne Chloroplasten: Sie nehmen energiereiche Stoffe von anderen Lebewesen auf (Tiere, Pilze, die meisten Bakterien).</div>
<p>Das Augentierchen (Euglena) kann beides: Im Licht betreibt es Fotosynthese, im Dunkeln nimmt es Nährstoffe auf.</p>
<h3>Einzeller</h3>
<table class="t">${EZ.map(e => `<tr><td><b>${e[0]}</b></td><td>${e[1]}</td></tr>`).join('')}</table>
<p>In einem <b>Heuaufguss</b> (Heu mit Teichwasser, einige Tage warm stehen lassen) vermehren sich Einzeller massenhaft. Bei einem Einzeller erledigt <b>eine einzige Zelle</b> alle Lebensaufgaben: Bewegung, Ernährung, Ausscheidung, Reizbarkeit, Fortpflanzung (durch Teilung). Einzeller bilden als Plankton die Nahrungsgrundlage in Gewässern, Algen liefern viel Sauerstoff; einige Einzeller sind Krankheitserreger (z. B. der Malaria-Erreger).</p>
<h3>Zellteilung</h3>
<div class="merk">Bei der <b>Zellteilung</b> wird zuerst die Erbinformation im Zellkern verdoppelt und dann gleichmäßig verteilt. Aus einer Zelle entstehen <b>zwei Tochterzellen mit gleicher Erbinformation</b>. Die Tochterzellen wachsen und können sich erneut teilen.</div>
<ul><li><b>Wachstum:</b> Ein Vielzeller wächst durch Zellteilung und Zellwachstum (Pflanzen auch durch Zellstreckung). Aus einer befruchteten Eizelle entstehen beim Menschen Billionen Zellen.</li>
<li><b>Ungeschlechtliche Fortpflanzung:</b> Einzeller teilen sich einfach in zwei; die Nachkommen sind erbgleich.</li>
<li><b>Geschlechtliche Fortpflanzung:</b> Durch eine besondere Teilung entstehen <b>Keimzellen</b> (Eizellen, Spermienzellen) mit halber Erbinformation. Bei der Befruchtung verschmelzen sie – die Nachkommen tragen Erbanlagen beider Eltern.</li></ul>
<h3>Vom Einzeller zum Vielzeller</h3>
<p>In der Entwicklung des Lebens entstanden aus Einzellern zuerst <b>Zellkolonien</b> aus gleichartigen Zellen (z. B. Gonium mit 16 Zellen). Bei der Kugelalge <b>Volvox</b> mit tausenden Zellen gibt es schon <b>Arbeitsteilung</b>: Die meisten Zellen bewegen und ernähren die Kugel, nur wenige sorgen für die Fortpflanzung. Bei <b>Vielzellern</b> sind die Zellen spezialisiert (<b>Zelldifferenzierung</b>) und können allein nicht überleben.</p>
<h3>Systemebenen: Zelle, Gewebe, Organ</h3>
<div class="merk"><b>Zelle → Gewebe → Organ → Organsystem → Organismus</b><br>Gleichartige Zellen bilden ein <b>Gewebe</b> (Muskelgewebe). Mehrere Gewebe bilden ein <b>Organ</b> (Herz). Organe arbeiten in einem <b>Organsystem</b> zusammen (Herz-Kreislauf-System). Alle Organsysteme zusammen bilden den <b>Organismus</b>.</div>
<p>Spezialisierte Zellen sehen ihrer Aufgabe entsprechend aus: Nervenzellen haben lange Fortsätze, rote Blutzellen haben keinen Kern und viel Platz für Sauerstoff, Wurzelhaarzellen haben einen langen Ausläufer zur Wasseraufnahme.</p>
<h3>Möglichkeiten und Grenzen des Mikroskops</h3>
<p>Ein Lichtmikroskop vergrößert höchstens etwa 1 000- bis 1 500-fach; noch feinere Strukturen (Viren, der Innenbau der Mitochondrien) zeigt erst das <b>Elektronenmikroskop</b>. Lebende Zellen lassen sich auch außerhalb des Körpers in <b>Zellkulturen</b> züchten – damit testet man z. B. Medikamente, ohne Tierversuche.</p>
<div class="fehl"><b>Typische Fehler:</b> Vergrößerungen addieren statt multiplizieren; „Tierzellen haben eine Zellwand“; Zellwand und Zellmembran verwechseln; Luftblasen für Zellen halten; beim Zeichnen schattieren und die Vergrößerung vergessen.</div>`,
gens: {
1: [
() => { const [t, f] = pick(MIK); return CH(`Welche Aufgabe hat beim Mikroskop: <b>${t}</b>?`, f, MIK.map(x => x[1])); },
() => { const [o, f] = pick(ORG); return CH(`Welche Aufgabe hat dieser Zellbestandteil: <b>${o}</b>?`, f, ORG.map(x => x[1])); },
() => { const [o, , w] = pick(ORG); return CH(`Wo kommt dieser Zellbestandteil vor: <b>${o}</b>?`, w, ORT, w === 'beide' ? 'Ihn haben Pflanzen- und Tierzellen.' : 'Ihn haben nur Pflanzenzellen.', 'Zellwand, Vakuole und Chloroplasten gibt es nur bei Pflanzen.'); },
() => { const ok = pick([10, 10, 10, 15]), ob = pick([4, 10, 40, 100]); return T(`Ein Mikroskop hat ein ${ok}-fach vergrößerndes Okular und das ${ob}-fach vergrößernde Objektiv ist eingeschwenkt. Wie groß ist die Gesamtvergrößerung?`, [NUM(ok * ob, { u: '-fach' })], `${ok} · ${ob} = <b>${ok * ob}-fach</b>`, 'Okular mal Objektiv.'); },
() => { const [o, e] = pick(ERN); return CH(`Wie ernährt sich dieses Lebewesen: <b>${o}</b>?`, e, ['autotroph', 'heterotroph'], e === 'autotroph' ? 'Es hat Chloroplasten und baut mit Licht Traubenzucker auf.' : 'Es hat keine Chloroplasten und nimmt energiereiche Stoffe auf.', 'Hat es Chloroplasten?'); },
PW([
  ['Wie heißen die grünen Zellorganellen, in denen die Fotosynthese abläuft?', ['Chloroplasten', 'Chloroplast'], ''],
  ['Wie heißt die feste Hülle der Pflanzenzelle aus Cellulose?', ['Zellwand'], ''],
  ['Welche Organellen stellen durch Zellatmung Energie bereit?', ['Mitochondrien', 'Mitochondrium'], ''],
  ['In welchem Zellbestandteil liegt die Erbinformation?', ['Zellkern', 'Kern'], ''],
  ['Wie heißt die Einheit für tausendstel Millimeter?', ['Mikrometer', 'µm'], ''],
  ['Wie nennt man ein Präparat, das man selbst frisch herstellt, z. B. aus Zwiebelhaut?', ['Frischpräparat'], ''],
]),
],
2: [
() => { const v = pick([100, 400, 1000]), real = pick(v === 1000 ? [2, 3, 5, 8] : v === 400 ? [10, 20, 25, 40, 50] : [40, 60, 80, 100, 150]), bild = real * v / 1000;
  return T(`Unter dem Mikroskop (${v}-fach) erscheint eine Zelle im Bild ${N(bild)} mm lang. Wie lang ist sie wirklich (in µm)?`, [NUM(real, { u: 'µm' })], `wirkliche Länge = ${N(bild)} mm : ${v} = ${N(bild / v, 4)} mm = <b>${real} µm</b> (1 mm = 1 000 µm)`, 'Teile durch die Vergrößerung und rechne dann in µm um.'); },
() => { const i = R(0, MSCHR.length - 2); return CH(`Mikroskopieren Schritt für Schritt: „${MSCHR[i]}“. Was kommt als Nächstes?`, MSCHR[i + 1], MSCHR.filter((_, j) => j !== i + 1), '', 'Erst grob, dann fein; erst schwach, dann stark vergrößern.'); },
() => { const [e, b] = pick(EZ); return CH(`Welcher Einzeller ist das? <i>${b}</i>`, e, EZ.map(x => x[0])); },
() => { const [x, e] = pick(EBN); return CH(`Zu welcher Systemebene gehört: <b>${x}</b>?`, e, EB, 'Zelle → Gewebe → Organ → Organsystem → Organismus.', 'Ist es eine einzelne Zelle, viele gleiche Zellen, ein Organ aus mehreren Geweben …?'); },
PK([
  ['Im Präparat siehst du kreisrunde, dunkel umrandete Gebilde ohne Inhalt. Was ist das wahrscheinlich?', 'Luftblasen – das Deckglas wurde zu schnell aufgelegt', ['Zellkerne', 'Chloroplasten', 'Tierzellen']],
  ['Die Zellen der Zwiebelhaut sind farblos, der Kern ist kaum zu sehen. Was hilft?', 'eine Kernfärbung, z. B. mit Methylenblau oder Iod-Kaliumiodid-Lösung', ['stärker vergrößern', 'die Blende ganz schließen', 'mehr Wasser zugeben']],
  ['Bei 400-facher Vergrößerung ist das Bild zu dunkel. Was tust du?', 'die Blende weiter öffnen oder das Licht heller stellen', ['den Grobtrieb drehen', 'das Okular abnehmen', 'ein kleineres Objektiv nehmen und so lassen']],
  ['Warum findest du im Zwiebelhäutchen keine Chloroplasten?', 'Die Zwiebel wächst im Dunkeln in der Erde – dort gibt es keine Fotosynthese', ['Zwiebelzellen sind Tierzellen', 'Chloroplasten sind zu klein für das Lichtmikroskop', 'Die Färbung zerstört sie']],
], 'Denke an das, was du beim Mikroskopieren selbst siehst.'),
() => { const n = R(3, 7); return T(`Ein Pantoffeltierchen teilt sich unter guten Bedingungen einmal am Tag; alle Nachkommen teilen sich ebenso. Wie viele Pantoffeltierchen sind es nach ${n} Tagen?`, [NUM(2 ** n)], `Jeden Tag verdoppelt sich die Zahl: ${[...Array(n + 1).keys()].map(k => 2 ** k).join(' → ')}. Nach ${n} Tagen: <b>${2 ** n}</b>`, 'Bei jeder Teilung verdoppelt sich die Anzahl.'); },
],
3: [
() => { const d = pick([1.6, 1.8, 2]), v1 = 100, v2 = pick([400, 200]), z = pick([40, 50, 80]);
  return T(`Bei ${v1}-facher Vergrößerung ist das Gesichtsfeld ${N(d)} mm breit. Wie breit ist es bei ${v2}-facher Vergrößerung, und wie viele ${z} µm lange Zellen passen dann nebeneinander hinein?`, [ap(d * v1 / v2, 'mm', 2, 'Breite'), NUM(Math.floor(d * v1 / v2 * 1000 / z), { l: 'Zellen' })], `Die Vergrößerung wird ${v2 / v1}-mal so groß, das Gesichtsfeld ${v2 / v1}-mal so klein: ${N(d)} mm : ${v2 / v1} = <b>${N(d * v1 / v2)} mm</b> = ${N(d * v1 / v2 * 1000)} µm.<br>${N(d * v1 / v2 * 1000)} µm : ${z} µm ≈ <b>${Math.floor(d * v1 / v2 * 1000 / z)} Zellen</b> (abgerundet)`, 'Doppelte Vergrößerung = halbe Breite des Ausschnitts.'); },
PK([
  ['Ein Schüler hat die Zwiebelhaut gezeichnet: mit Buntstiften, schattiert, ohne Vergrößerung, mit 50 Zellen. Was ist der <b>wichtigste</b> Verbesserungsvorschlag?', 'Mit Bleistift wenige Zellen groß und klar zeichnen, nicht schattieren, Vergrößerung angeben', ['Noch mehr Zellen zeichnen', 'Die Zellen bunter anmalen', 'Die Beschriftung weglassen']],
  ['Das Bild einer Zelle liegt links unten im Gesichtsfeld. In welche Richtung musst du den Objektträger schieben, um sie in die Mitte zu holen?', 'nach links unten', ['nach rechts oben', 'nach links oben', 'nach rechts unten']],
  ['Ein Mitochondrium ist etwa 1 µm groß, ein Virus etwa 0,1 µm. Warum sieht man das Virus mit dem Lichtmikroskop nicht?', 'Es ist kleiner als die Auflösungsgrenze des Lichtmikroskops (etwa 0,2 µm)', ['Es ist durchsichtig', 'Das Okular ist zu schwach', 'Viren leben nicht im Präparat']],
], 'Das Mikroskopbild steht auf dem Kopf und ist seitenverkehrt.'),
PK([
  ['Bei Volvox sterben die Körperzellen, wenn man sie aus der Kugel löst. Bei Gonium leben einzelne Zellen weiter. Was zeigt das?', 'Volvox-Zellen sind spezialisiert (Arbeitsteilung), Gonium-Zellen nicht', ['Gonium ist ein Vielzeller', 'Volvox-Zellen haben keinen Zellkern', 'Gonium betreibt keine Fotosynthese']],
  ['Ein Pantoffeltierchen kommt in Salzwasser. Seine pulsierende Vakuole pumpt kaum noch. Warum?', 'In Salzwasser strömt kaum Wasser in die Zelle – es muss nichts hinausgepumpt werden', ['Die Vakuole ist zerstört', 'Salzwasser enthält mehr Sauerstoff', 'Es ist im Salzwasser autotroph']],
  ['Welche Aussage über eine rote Blutzelle des Menschen ist richtig?', 'Sie hat keinen Zellkern – so bleibt mehr Platz für den Sauerstofftransport', ['Sie hat Chloroplasten', 'Sie hat eine Zellwand', 'Sie kann sich teilen']],
], 'Verknüpfe den Bau der Zelle mit ihrer Aufgabe.'),
() => { const n = R(8, 12); return T(`Aus einer befruchteten Eizelle entstehen durch Zellteilungen immer mehr Zellen. Wie viele Zellen sind es nach ${n} Teilungsrunden, wenn sich jedes Mal alle Zellen teilen?`, [NUM(2 ** n)], `Nach jeder Runde doppelt so viele: 2, 4, 8, … nach ${n} Runden 2 · 2 · … · 2 (${n}-mal) = <b>${N(2 ** n)}</b>`, 'Verdopple so oft, wie Runden angegeben sind.'); },
PK([
  ['Eine Zelle hat Zellwand, Zellkern, Mitochondrien, aber keine Chloroplasten. Woher kann sie stammen?', 'aus einer Wurzel oder Zwiebel – Pflanzenzellen ohne Licht', ['aus der Mundschleimhaut', 'aus einem Laubblatt', 'aus einem Pantoffeltierchen']],
  ['Eine Zelle hat Zellmembran, Zellkern, Mitochondrien, keine Zellwand und keine Chloroplasten. Was ist sie?', 'eine Tierzelle (oder ein tierischer Einzeller)', ['eine Blattzelle', 'eine Zwiebelzelle', 'eine Alge']],
], 'Zellwand → Pflanze. Chloroplasten → grüner, belichteter Pflanzenteil.'),
],
} });

/* ===================== Mikroorganismen ===================== */
const BFORM = [['Kokken', 'kugelförmig'], ['Stäbchen (Bazillen)', 'stäbchenförmig'], ['Spirillen', 'schraubenförmig']];
const BH = [['einen echten Zellkern', 'nur Hefezelle'], ['eine Zellwand', 'beide'], ['eine Zellmembran', 'beide'], ['Mitochondrien', 'nur Hefezelle'], ['frei im Zellplasma liegende Erbsubstanz', 'nur Bakterium'], ['manchmal eine Geißel zur Fortbewegung', 'nur Bakterium'], ['Vermehrung durch Sprossung', 'nur Hefezelle'], ['Vermehrung durch Zweiteilung', 'nur Bakterium']];
const LEB = [['Joghurt', 'Milchsäurebakterien'], ['Sauerkraut', 'Milchsäurebakterien'], ['Brot (Hefeteig)', 'Hefepilze'], ['Bier', 'Hefepilze'], ['Wein', 'Hefepilze'], ['Essig', 'Essigsäurebakterien'], ['Käse', 'Milchsäurebakterien (und oft Schimmelpilze)'], ['Sauerteigbrot', 'Milchsäurebakterien und Hefen']];
const LEB_O = ['Milchsäurebakterien', 'Hefepilze', 'Essigsäurebakterien', 'Milchsäurebakterien (und oft Schimmelpilze)', 'Milchsäurebakterien und Hefen'];
const KONS = [['Kühlen und Gefrieren', 'Kälte verlangsamt oder stoppt die Vermehrung'], ['Erhitzen (Pasteurisieren, Einkochen)', 'Hitze tötet die meisten Mikroorganismen ab'], ['Trocknen (Dörren)', 'ohne Wasser können sich Mikroorganismen nicht vermehren'], ['Einsalzen und Einzuckern', 'Salz und Zucker entziehen den Mikroorganismen Wasser'], ['Säuern (Essig, Milchsäure)', 'im sauren Milieu wachsen die meisten Fäulniserreger nicht'], ['Vakuumverpacken', 'ohne Sauerstoff wachsen viele Mikroorganismen nicht']];
const ABB = [['Bananenschale', 'ja, in Wochen'], ['Papiertaschentuch', 'ja, in Wochen'], ['Laubblatt', 'ja, in Monaten'], ['Plastiktüte', 'kaum, über Jahrhunderte'], ['Glasscherbe', 'nein'], ['Alu-Folie', 'kaum, über Jahrhunderte'], ['Apfelrest', 'ja, in Wochen']];
const ABB_O = ['ja, in Wochen', 'ja, in Monaten', 'kaum, über Jahrhunderte', 'nein'];
const MUELL = [['Kartoffelschalen', 'Biotonne'], ['Joghurtbecher', 'Gelbe Tonne (Wertstoffe)'], ['Zeitung', 'Papiertonne'], ['leere Marmeladengläser', 'Glascontainer'], ['benutzte Windel', 'Restmüll'], ['Eierschalen', 'Biotonne'], ['Getränkekarton', 'Gelbe Tonne (Wertstoffe)'], ['Pizzakarton (sauber)', 'Papiertonne']];
const MUELL_O = ['Biotonne', 'Gelbe Tonne (Wertstoffe)', 'Papiertonne', 'Glascontainer', 'Restmüll'];
const PHASE = ['Anlaufphase', 'exponentielle Phase', 'stationäre Phase', 'Absterbephase'];
const PHASE_B = ['Die Bakterien passen sich an, es gibt kaum Teilungen', 'Die Anzahl verdoppelt sich in gleichen Zeitabständen', 'Teilung und Absterben halten sich die Waage – Nährstoffe werden knapp', 'Es sterben mehr Bakterien, als neue entstehen'];

MODS.push({ id: 'mikroorganismen', grade: '7/8', short: 'Mikroorganismen', title: 'Mikroorganismen und ihre Bedeutung', area: 'Mikroorganismen', ks: 'Mikroorganismen und ihre Bedeutung für den Menschen darstellen', needs: ['zelle'],
sum: `
<h3>Bakterien: Bau und Formen</h3>
<p>Bakterien sind <b>Einzeller ohne Zellkern</b>, meist nur 1 bis 5 µm groß. Ihre <b>Erbsubstanz</b> liegt frei im Zellplasma (oft als ringförmiges „Kernäquivalent“, dazu kleine Ringe, die Plasmide). Außen schützen Zellmembran und <b>Zellwand</b>, manchmal eine Schleimkapsel. Manche bewegen sich mit einer <b>Geißel</b>.</p>
<table class="t">${BFORM.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td></tr>`).join('')}</table>
<p>Bakterien leben fast überall: im Boden, im Wasser, auf der Haut und im Darm. Ein Gramm Gartenerde enthält Milliarden Bakterien. Manche überdauern ungünstige Zeiten als widerstandsfähige <b>Sporen</b>.</p>
<h3>Vermehrung von Bakterien</h3>
<div class="merk">Bakterien vermehren sich durch <b>Zweiteilung</b>: Die Erbsubstanz wird verdoppelt, die Zelle schnürt sich in zwei gleiche Tochterzellen. Unter günstigen Bedingungen (Wärme, Feuchtigkeit, Nährstoffe) teilen sie sich etwa alle <b>20 bis 30 Minuten</b>. Die Anzahl <b>verdoppelt</b> sich in jedem Zeitschritt: 1 → 2 → 4 → 8 → 16 … Nach 10 Teilungen sind es schon 1 024.</div>
<p>In einer Kultur mit begrenzter Nahrung zeigt die <b>Wachstumskurve</b> vier Phasen:</p>
<table class="t">${PHASE.map((p, i) => `<tr><td><b>${p}</b></td><td>${PHASE_B[i]}</td></tr>`).join('')}</table>
<h3>Ernährungsweisen der Bakterien</h3>
<p>Die meisten Bakterien ernähren sich <b>heterotroph</b>: als <b>Zersetzer</b> von toten Lebewesen oder als Parasiten in anderen Lebewesen. Einige (z. B. Cyanobakterien, früher „Blaualgen“) betreiben Fotosynthese und leben <b>autotroph</b>. Manche Bakterien brauchen Sauerstoff (aerob), andere leben ohne Sauerstoff (anaerob).</p>
<h3>Hefepilze</h3>
<p>Hefen sind einzellige <b>Pilze</b>. Anders als Bakterien haben sie einen <b>echten Zellkern</b>, Mitochondrien und eine Vakuole; sie sind etwa 5 bis 10 µm groß. Chloroplasten fehlen: Hefen leben heterotroph von Zucker. Sie vermehren sich durch <b>Sprossung</b>: An der Mutterzelle wächst eine Tochterzelle wie eine Knospe heran und löst sich ab.</p>
<table class="t"><tr><td><b>Merkmal</b></td><td><b>Bakterium</b></td><td><b>Hefezelle</b></td></tr><tr><td>Zellkern</td><td>nein, Erbsubstanz frei im Plasma</td><td>ja</td></tr><tr><td>Mitochondrien</td><td>nein</td><td>ja</td></tr><tr><td>Zellwand</td><td>ja</td><td>ja</td></tr><tr><td>Größe</td><td>1–5 µm</td><td>5–10 µm</td></tr><tr><td>Vermehrung</td><td>Zweiteilung</td><td>Sprossung</td></tr></table>
<h3>Zersetzer in der Natur</h3>
<p>Bakterien und Pilze sind die <b>Müllabfuhr der Natur</b>: Sie bauen totes Laub, Kot und abgestorbene Tiere ab. Dabei entstehen Wasser, Kohlenstoffdioxid und <b>Mineralstoffe</b>, die Pflanzen wieder aufnehmen. Ein Teil wird zu dunklem, fruchtbarem <b>Humus</b>. Auf dem Kompost läuft genau das ab.</p>
<h3>Biotechnologie: Mikroorganismen machen Lebensmittel</h3>
<table class="t">${LEB.map(l => `<tr><td>${l[0]}</td><td>${l[1]}</td></tr>`).join('')}</table>
<p><b>Milchsäurebakterien</b> wandeln Milchzucker in Milchsäure um: Die Milch wird dick und sauer, und die Säure macht Joghurt oder Sauerkraut haltbar. Heute stellen Bakterien auch Medikamente wie Insulin her.</p>
<h3>Die alkoholische Gärung</h3>
<div class="merk"><b>Glucose → Ethanol + Kohlenstoffdioxid</b> (+ Energie)<br>Hefen bauen Zucker <b>ohne Sauerstoff</b> (anaerob) ab. Bedingungen: Zucker, Wasser, passende <b>Temperatur</b> (am besten etwa 30 bis 35 °C) und kein Sauerstoff. Über etwa 45 °C sterben die Hefen ab.</div>
<p>Das Kohlenstoffdioxid lockert den Brotteig und lässt einen Luftballon auf der Gärflasche wachsen; man weist es mit <b>Kalkwasser</b> nach (Trübung). Der Alkohol (Ethanol) verdampft beim Backen. Mit Sauerstoff atmen Hefen und vermehren sich stärker, bilden dann aber kaum Alkohol.</p>
<h3>Lebensmittel haltbar machen</h3>
<div class="merk">Alle Verfahren zur <b>Konservierung</b> nehmen den Mikroorganismen eine Lebensbedingung: Wärme, Wasser, Sauerstoff oder ein passendes Milieu.</div>
<table class="t">${KONS.map(k => `<tr><td><b>${k[0]}</b></td><td>${k[1]}</td></tr>`).join('')}</table>
<h3>Bakterien als Krankheitserreger</h3>
<p>Wenige Bakterien machen krank, z. B. Salmonellen (Durchfall), Streptokokken (Scharlach, Mandelentzündung) oder Borrelien (Borreliose durch Zeckenbiss). Sie vermehren sich im Körper und bilden oft Giftstoffe. Schutz durch <b>Hygiene</b>: Hände 20 bis 30 Sekunden mit Seife waschen, Fleisch durchgaren, die Kühlkette einhalten, rohes Geflügel und Salat nicht auf demselben Brett schneiden.</p>
<div class="merk"><b>Antibiotika</b> (das erste war Penicillin aus einem Schimmelpilz, 1928) töten Bakterien oder hemmen ihr Wachstum. Gegen <b>Viren</b> (Erkältung, Grippe) wirken sie <b>nicht</b>.<br><b>Resistenz:</b> Überleben einzelne widerstandsfähige Bakterien eine Behandlung, vermehren sie sich – das Antibiotikum wirkt dann nicht mehr. Ursachen: zu häufiger Einsatz (auch in der Tierhaltung) und zu frühes Absetzen.</div>
<h3>Abfall: abbauen, trennen, vermeiden</h3>
<p>Was aus Pflanzen oder Tieren stammt, bauen Mikroorganismen ab (<b>biologisch abbaubar</b>). Kunststoffe, Glas und Metalle bleiben Jahrzehnte bis Jahrhunderte liegen. Darum: Abfall <b>vermeiden</b> (Mehrweg), <b>trennen</b> (Bio, Papier, Wertstoffe, Glas, Rest) und Bioabfall kompostieren.</p>
<div class="fehl"><b>Typische Fehler:</b> „Bakterien haben einen Zellkern“; Antibiotika gegen eine Erkältung nehmen; Hefe für ein Bakterium halten; die Verdopplung wie Addieren rechnen (nach 3 Teilungen sind es 8, nicht 6).</div>`,
gens: {
1: [
() => { const [f, b] = pick(BFORM); return CH(`Wie heißen Bakterien, die ${b} sind?`, f, BFORM.map(x => x[0])); },
() => { const [m, w] = pick(BH); return CH(`Wer hat ${m}: das Bakterium, die Hefezelle oder beide?`, w, ['nur Bakterium', 'nur Hefezelle', 'beide'], '', 'Hefen sind Pilze mit echtem Zellkern.'); },
() => { const [l, o] = pick(LEB); return CH(`Welche Mikroorganismen braucht man zur Herstellung von <b>${l}</b>?`, o, LEB_O); },
() => { const [k, p] = pick(KONS); return CH(`Wie wirkt dieses Konservierungsverfahren: <b>${k}</b>?`, p, KONS.map(x => x[1])); },
() => { const [m, t] = pick(MUELL); return CH(`Wohin gehört dieser Abfall: <b>${m}</b>?`, t, MUELL_O); },
PW([
  ['Wie heißt der Vorgang, bei dem Hefen Zucker ohne Sauerstoff zu Alkohol abbauen?', ['Gärung', 'alkoholische Gärung'], ''],
  ['Wie heißen Medikamente, die Bakterien abtöten?', ['Antibiotika', 'Antibiotikum'], ''],
  ['Wie vermehren sich Bakterien?', ['Zweiteilung', 'Teilung'], ''],
  ['Wie vermehren sich Hefezellen?', ['Sprossung', 'Knospung'], ''],
  ['Welches Gas entsteht bei der alkoholischen Gärung?', ['Kohlenstoffdioxid', 'CO2', 'Kohlendioxid'], ''],
  ['Wie heißt die fruchtbare dunkle Bodenschicht, die beim Zersetzen entsteht?', ['Humus'], ''],
]),
],
2: [
() => { const g = pick([20, 30]), k = R(3, 6), n0 = pick([1, 10, 100]); return T(`Ein Bakterium teilt sich alle ${g} Minuten. Zu Beginn sind ${n0} Bakterien vorhanden. Wie viele sind es nach ${k * g} Minuten?`, [NUM(n0 * 2 ** k)], `${k * g} min : ${g} min = ${k} Teilungen → ${n0} · ${'2 · '.repeat(k).slice(0, -3)} = <b>${N(n0 * 2 ** k)}</b>`, 'Erst die Zahl der Teilungen bestimmen, dann so oft verdoppeln.'); },
() => { const ts = [10, 20, 30, 40, 60], h = [2, 6, 11, 9, 0]; const i = 2; return CH(`Gärversuch: Gleich viel Hefe, Zucker und Wasser in fünf Flaschen mit Luftballon. Ballonumfang nach 1 Stunde: ${ts.map((t, j) => `${t} °C: ${h[j]} cm`).join('; ')}. Bei welcher Temperatur gärt die Hefe am besten?`, `${ts[i]} °C`, ts.filter((_, j) => j !== i).map(t => `${t} °C`), `Bei ${ts[i]} °C entsteht am meisten Kohlenstoffdioxid. Bei 60 °C sind die Hefen abgestorben.`, 'Wo entsteht am meisten Gas?'); },
() => CH('Wie lautet die Wortgleichung der alkoholischen Gärung?', 'Glucose → Ethanol + Kohlenstoffdioxid', ['Glucose + Sauerstoff → Ethanol + Wasser', 'Ethanol + Kohlenstoffdioxid → Glucose', 'Glucose → Milchsäure', 'Glucose → Ethanol + Sauerstoff'], 'Ohne Sauerstoff entstehen Alkohol (Ethanol) und Kohlenstoffdioxid.'),
PK([
  ['Ein Kind hat eine Erkältung durch Viren und verlangt ein Antibiotikum. Was ist richtig?', 'Antibiotika wirken nicht gegen Viren – sie helfen hier nicht und fördern Resistenzen', ['Antibiotika helfen gegen jede Krankheit', 'Ein halbes Antibiotikum reicht', 'Man sollte es vorsorglich nehmen']],
  ['Der Arzt verordnet ein Antibiotikum für 7 Tage. Nach 3 Tagen geht es dir besser. Was tust du?', 'die Packung wie verordnet zu Ende nehmen', ['sofort aufhören', 'den Rest für später aufheben', 'die Menge verdoppeln, damit es schneller geht']],
  ['Warum soll man rohes Hähnchen und Salat nicht auf demselben Brett schneiden?', 'Krankheitserreger wie Salmonellen gelangen sonst auf den Salat, der nicht erhitzt wird', ['Der Salat wird sonst sauer', 'Das Brett geht kaputt', 'Das Hähnchen wird zäh']],
], 'Bakterien gegen Viren: Antibiotika wirken nur gegen Bakterien.'),
() => { const i = R(0, 3); return CH(`Welche Phase der Bakterien-Wachstumskurve wird beschrieben? <i>${PHASE_B[i]}</i>`, PHASE[i], PHASE); },
() => { const [m, a] = pick(ABB); return CH(`Wird dieser Gegenstand im Boden von Mikroorganismen abgebaut: <b>${m}</b>?`, a, ABB_O); },
],
3: [
() => { const g = pick([20, 30]), z = pick([1000, 2000, 5000, 10000]), k = Math.ceil(Math.log2(z)); return T(`Ein einzelnes Bakterium gelangt in Milch und teilt sich alle ${g} Minuten. Nach wie vielen Minuten sind es zum ersten Mal mehr als ${N(z)} Bakterien?`, [NUM(k * g, { u: 'min' })], `Verdoppeln: ${[...Array(k + 1).keys()].map(j => N(2 ** j)).join(' → ')}.<br>Nach ${k} Teilungen sind es ${N(2 ** k)} > ${N(z)} (nach ${k - 1} erst ${N(2 ** (k - 1))}).<br>${k} · ${g} min = <b>${k * g} min</b>`, 'Verdopple so lange, bis du die Zahl überschreitest, und zähle die Teilungen.'); },
() => { const gw = 20, gk = pick([120, 180, 240]), t = 6 * 60; return T(`Bei 37 °C teilen sich Bakterien alle ${gw} Minuten, im Kühlschrank nur alle ${gk} Minuten. Wie viele Bakterien entstehen in 6 Stunden aus einem einzigen Bakterium a) bei 37 °C, b) im Kühlschrank?`, [NUM(2 ** (t / gw), { l: 'a) 37 °C' }), NUM(2 ** (t / gk), { l: 'b) Kühlschrank' })], `a) 360 : ${gw} = ${t / gw} Teilungen → 2 hoch ${t / gw} = <b>${N(2 ** (t / gw))}</b><br>b) 360 : ${gk} = ${t / gk} Teilungen → <b>${N(2 ** (t / gk))}</b><br>Kühlen bremst die Vermehrung gewaltig.`, 'Teilungen = Zeit : Teilungszeit; dann so oft verdoppeln.'); },
PK([
  ['Du willst prüfen, ob Hefe zum Gären Zucker braucht. Welcher Versuchsaufbau ist richtig?', 'Zwei Flaschen mit gleich viel Hefe, Wasser und gleicher Temperatur – eine mit, eine ohne Zucker', ['Eine Flasche mit Zucker bei 30 °C, eine ohne Zucker bei 10 °C', 'Nur eine Flasche mit Zucker beobachten', 'Zwei Flaschen mit Zucker, eine mit mehr Hefe']],
  ['Im Gärversuch wird das Gas in Kalkwasser geleitet, es wird trüb. Was zeigt das?', 'Es entsteht Kohlenstoffdioxid', ['Es entsteht Sauerstoff', 'Es entsteht Alkohol', 'Die Hefe ist abgestorben']],
  ['Eine Flasche mit Hefe und Zucker wird ohne Ballon offen stehen gelassen. Die Hefe vermehrt sich stark, es entsteht aber kaum Alkohol. Warum?', 'Mit Sauerstoff atmen Hefen, statt zu gären', ['Ohne Ballon kann keine Gärung stattfinden', 'Der Zucker verdunstet', 'Hefen brauchen zum Gären Licht']],
], 'Variablenkontrolle: nur eine Bedingung ändern.'),
PK([
  ['In einem Stall wird jedem Tier vorsorglich ein Antibiotikum ins Futter gemischt. Welche Folge ist am gefährlichsten?', 'Resistente Bakterien vermehren sich und können auch Menschen anstecken – Antibiotika wirken dann nicht mehr', ['Die Tiere werden zu schnell gesund', 'Das Fleisch schmeckt anders', 'Es gibt weniger Futter']],
  ['Von 1 Million Bakterien überleben 10 eine Antibiotika-Behandlung, weil sie zufällig widerstandsfähig sind. Was passiert, wenn man die Behandlung zu früh abbricht?', 'Die 10 vermehren sich – bald gibt es viele resistente Bakterien', ['Die 10 sterben von selbst', 'Die Bakterien werden zu Viren', 'Das Antibiotikum wirkt beim nächsten Mal stärker']],
], 'Resistenz entsteht durch Auslese: Die Widerstandsfähigen bleiben übrig.'),
() => { const w = R(4, 8); return CH(`Langzeitversuch: Je ein Stück Apfel, Papier, Plastikfolie und Laub werden in feuchter Gartenerde vergraben. Nach ${w} Wochen wird nachgesehen. Welches Ergebnis erwartest du?`, 'Apfel fast verschwunden, Papier und Laub angegriffen, Plastik unverändert', ['Alles ist gleich stark abgebaut', 'Plastik ist zuerst verschwunden', 'Nichts hat sich verändert, weil es dunkel war'], 'Mikroorganismen bauen Stoffe aus Lebewesen ab, Kunststoff kaum. Weiche, feuchte Stoffe gehen am schnellsten.', 'Was können Bakterien und Pilze als Nahrung nutzen?'); },
() => CH('Warum verdirbt Marmelade trotz offenen Glases kaum, Erdbeeren aber in zwei Tagen?', 'Der viele Zucker entzieht den Mikroorganismen Wasser', ['Marmelade ist zu kalt', 'In Marmelade ist kein Sauerstoff', 'Erdbeeren enthalten Antibiotika'], 'Einzuckern konserviert wie Einsalzen durch Wasserentzug.', 'Was brauchen Mikroorganismen zum Leben?'),
],
} });

/* ===================== Wirbellose Tiere ===================== */
const GR = ['Ringelwürmer', 'Insekten', 'Spinnentiere', 'Krebstiere', 'Weichtiere'];
const GRM = {
  'Ringelwürmer': ['viele gleiche Körperringe (Segmente), Borsten, Hautatmung, kein Skelett', 'Regenwurm, Blutegel'],
  'Insekten': ['3 Körperabschnitte (Kopf, Brust, Hinterleib), 6 Beine, 1 Paar Fühler, meist 2 Paar Flügel, Tracheen', 'Biene, Käfer, Schmetterling, Fliege'],
  'Spinnentiere': ['2 Körperabschnitte (Kopfbrust, Hinterleib), 8 Beine, keine Fühler, Kieferklauen, Spinnwarzen', 'Kreuzspinne, Weberknecht, Zecke, Milbe'],
  'Krebstiere': ['Kopfbrust mit Panzer aus Chitin und Kalk, 2 Paar Fühler, viele Beine, Kiemen', 'Flusskrebs, Garnele, Assel, Wasserfloh'],
  'Weichtiere': ['weicher, ungegliederter Körper mit Kopf, Fuß, Eingeweidesack und Mantel, oft eine Kalkschale', 'Weinbergschnecke, Nacktschnecke, Muschel, Tintenfisch'],
};
const WT1 = [['Regenwurm', 0], ['Maikäfer', 1], ['Honigbiene', 1], ['Stubenfliege', 1], ['Kreuzspinne', 2], ['Flusskrebs', 3], ['Weinbergschnecke', 4], ['Miesmuschel', 4], ['Tagpfauenauge', 1], ['Blutegel', 0]];
const WT2 = [['Zecke', 2, '8 Beine, keine Fühler: ein Spinnentier (Milbe), kein Insekt.'], ['Kellerassel', 3, 'Sie atmet mit Kiemen und hat 14 Beine: ein Landkrebs.'], ['Weberknecht', 2, '8 lange Beine: ein Spinnentier, auch wenn er keine Netze baut.'], ['Tintenfisch', 4, 'Ein Weichtier: Die Schale ist zurückgebildet, aus dem Fuß wurden Arme.'], ['Wasserfloh', 3, 'Ein winziger Krebs mit zwei Paar Fühlern.'], ['Nacktschnecke', 4, 'Ein Weichtier ohne Gehäuse.'], ['Libelle', 1, '6 Beine, 2 Paar Flügel: ein Insekt.'], ['Hummel', 1, 'Ein Insekt aus der Verwandtschaft der Bienen.']];
const MUND = [['beißend-kauend', 'Maikäfer, Heuschrecke'], ['leckend-saugend', 'Honigbiene, Stubenfliege'], ['stechend-saugend', 'Stechmücke, Blattlaus'], ['saugend (Saugrüssel)', 'Schmetterling']];
const BEIN = [['Laufbein', 'Laufkäfer', 'schnelles Laufen'], ['Sprungbein', 'Heuschrecke', 'weite Sprünge'], ['Grabbein', 'Maulwurfsgrille', 'Graben in der Erde'], ['Schwimmbein', 'Gelbrandkäfer', 'Rudern im Wasser'], ['Sammelbein', 'Honigbiene', 'Pollen sammeln (Körbchen mit „Pollenhöschen“)'], ['Fangbein', 'Gottesanbeterin', 'Beute packen']];
const META = [['Tagpfauenauge (Schmetterling)', 'vollständig'], ['Maikäfer', 'vollständig'], ['Honigbiene', 'vollständig'], ['Stubenfliege', 'vollständig'], ['Stechmücke', 'vollständig'], ['Heuschrecke', 'unvollständig'], ['Libelle', 'unvollständig'], ['Feuerwanze', 'unvollständig'], ['Blattlaus', 'unvollständig']];
const BIENE = [['Königin', 'legt die Eier – bis zu 2 000 am Tag'], ['Arbeiterin', 'putzt, füttert die Larven, baut Waben, bewacht und sammelt Nektar und Pollen'], ['Drohne', 'männliche Biene; paart sich mit der Königin']];
const BEK = [['Kartoffelkäfer absammeln', 'mechanisch'], ['Netz über das Gemüsebeet spannen', 'mechanisch'], ['Leimring um den Obstbaum', 'mechanisch'], ['Insektizid spritzen', 'chemisch'], ['Schneckenkorn streuen', 'chemisch'], ['Marienkäfer gegen Blattläuse aussetzen', 'biologisch'], ['Nistkästen für Meisen aufhängen', 'biologisch'], ['Schlupfwespen im Gewächshaus einsetzen', 'biologisch']];
const NEO = [['Asiatischer Marienkäfer', 'verdrängt den heimischen Siebenpunkt-Marienkäfer'], ['Spanische Wegschnecke', 'frisst Gärten kahl, hat kaum Fressfeinde'], ['Signalkrebs', 'überträgt die Krebspest auf heimische Flusskrebse'], ['Asiatische Tigermücke', 'kann Krankheitserreger übertragen'], ['Kartoffelkäfer', 'kam im 19. Jahrhundert aus Nordamerika und frisst Kartoffelpflanzen']];

MODS.push({ id: 'wirbellose', grade: '7/8', short: 'Wirbellose', title: 'Wirbellose Tiere in ihren Lebensräumen', area: 'Wirbellose', ks: 'Angepasstheit von wirbellosen Tieren an Lebensweise und Lebensraum erläutern', needs: ['wirbeltiere'],
sum: `
<h3>Vielfalt der Wirbellosen</h3>
<p>Mehr als 95 von 100 Tierarten haben <b>keine Wirbelsäule</b>. Allein die Insekten stellen über eine Million bekannte Arten. Diese riesige Vielfalt (<b>Biodiversität</b>) ist eine Folge der Anpassung an ganz verschiedene Lebensweisen und Lebensräume.</p>
<table class="t"><tr><td><b>Gruppe</b></td><td><b>Kennzeichen</b></td><td><b>Beispiele</b></td></tr>${GR.map(g => `<tr><td><b>${g}</b></td><td>${GRM[g][0]}</td><td>${GRM[g][1]}</td></tr>`).join('')}</table>
<p>Insekten, Spinnentiere und Krebstiere haben gegliederte Beine und ein <b>Außenskelett aus Chitin</b> – sie gehören zu den Gliederfüßern. Weil das Außenskelett nicht mitwächst, müssen sie sich <b>häuten</b>.</p>
<h3>Der Regenwurm</h3>
<p>Der Regenwurm besteht aus über 100 gleichen <b>Segmenten</b>. Er bewegt sich mit dem <b>Hautmuskelschlauch</b>: Ringmuskeln machen ihn lang und dünn, Längsmuskeln kurz und dick; kleine <b>Borsten</b> verhaken sich im Boden. Er atmet durch die feuchte Haut – darum kommt er bei Regen an die Oberfläche, wenn seine Gänge voll Wasser laufen. Regenwürmer fressen Laub und Erde, lockern und durchlüften den Boden und machen ihn fruchtbar.</p>
<h3>Insekten: Bau und Angepasstheit</h3>
<div class="merk"><b>Insekten</b>: 3 Abschnitte (<b>Kopf, Brust, Hinterleib</b>), <b>6 Beine</b> an der Brust, 1 Paar Fühler, meist 2 Paar Flügel, Facettenaugen aus vielen Einzelaugen. Sie atmen durch <b>Tracheen</b>: feine Luftröhrchen, die durch Öffnungen am Hinterleib (Stigmen) Luft in den ganzen Körper leiten.</div>
<p>Die <b>Mundwerkzeuge</b> passen zur Nahrung:</p>
<table class="t">${MUND.map(m => `<tr><td><b>${m[0]}</b></td><td>${m[1]}</td></tr>`).join('')}</table>
<p>Auch die <b>Beine</b> sind umgebaut:</p>
<table class="t">${BEIN.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td><td>${b[2]}</td></tr>`).join('')}</table>
<h3>Spinnen, Krebse und Weichtiere</h3>
<p><b>Spinnen</b> haben 8 Beine und keine Fühler. Mit giftigen <b>Kieferklauen</b> lähmen sie ihre Beute; aus den <b>Spinnwarzen</b> kommen die Fäden für Netze. <b>Krebse</b> atmen meist mit Kiemen; die Kellerassel ist ein Krebs, der an Land lebt und darum feuchte Orte braucht. <b>Schnecken</b> kriechen auf einem Schleimband ihres muskulösen <b>Fußes</b> und raspeln Pflanzen mit der <b>Raspelzunge</b>; Muscheln filtern Nahrung aus dem Wasser.</p>
<h3>Metamorphose der Insekten</h3>
<div class="merk"><b>Vollständige Metamorphose:</b> Ei → Larve → <b>Puppe</b> → Vollinsekt. Die Larve sieht ganz anders aus (Raupe, Made, Engerling). Beispiele: Schmetterling, Käfer, Biene, Fliege, Mücke.<br><b>Unvollständige Metamorphose:</b> Ei → Larve → Vollinsekt, <b>ohne Puppe</b>. Die Larven ähneln den Erwachsenen und werden mit jeder Häutung größer. Beispiele: Heuschrecke, Libelle, Wanze, Blattlaus.</div>
<h3>Die Honigbiene</h3>
<table class="t">${BIENE.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td></tr>`).join('')}</table>
<p>Ein Bienenvolk hat im Sommer bis zu 50 000 Tiere. Eine Arbeiterin übernimmt je nach Alter verschiedene Aufgaben – erst Putzen und Füttern, zuletzt Sammeln. Mit Tänzen zeigen Sammlerinnen, wo es Nahrung gibt: Der <b>Rundtanz</b> meldet eine Futterquelle in der Nähe, der <b>Schwänzeltanz</b> eine weiter entfernte – seine Richtung zeigt den Winkel zur Sonne, sein Tempo die Entfernung.</p>
<p>Bienen liefern Honig und Wachs – vor allem aber <b>bestäuben</b> sie Obstbäume, Raps und viele Wildpflanzen. Auch Wildbienen, Hummeln, Schwebfliegen und Schmetterlinge sind wichtige Bestäuber.</p>
<h3>Populationen und Massenvermehrung</h3>
<p>Alle Tiere einer Art, die in einem Gebiet leben, bilden eine <b>Population</b>. Wie stark sie wächst, hängt von den Lebensbedingungen ab: Nahrung, Temperatur, Feinde, Krankheiten. Insekten legen oft hunderte Eier. Sind die Bedingungen günstig, kommt es zur <b>Massenvermehrung</b>: Borkenkäfer befallen nach heißen, trockenen Sommern geschwächte Fichten in Monokulturen; Eichenprozessionsspinner fressen Eichen kahl.</p>
<h3>Schädlingsbekämpfung</h3>
<table class="t"><tr><td><b>mechanisch</b></td><td>absammeln, Netze, Leimringe – schonend, aber aufwendig</td></tr>
<tr><td><b>chemisch</b></td><td>Insektizide – wirken schnell, treffen aber auch Nützlinge wie Bienen; Rückstände; Schädlinge werden resistent</td></tr>
<tr><td><b>biologisch</b></td><td>natürliche Feinde nutzen: Marienkäfer und ihre Larven fressen Blattläuse, Schlupfwespen, Meisen – umweltschonend, wirkt langsamer</td></tr></table>
<h3>Nahrungsbeziehungen</h3>
<p>Wirbellose sind wichtige Glieder in Nahrungsketten: Rosenblatt → Blattlaus → Marienkäfer → Meise → Sperber. Weil fast jedes Tier mehrere Nahrungsquellen und Feinde hat, verknüpfen sich die Ketten zu einem <b>Nahrungsnetz</b>. Regenwürmer, Asseln und Springschwänze zersetzen totes Material.</p>
<h3>Neozoen und Naturschutz</h3>
<p><b>Neozoen</b> sind Tierarten, die durch den Menschen in neue Gebiete gelangt sind und sich dort ausbreiten:</p>
<table class="t">${NEO.map(n => `<tr><td><b>${n[0]}</b></td><td>${n[1]}</td></tr>`).join('')}</table>
<p>Die Zahl der Insekten ist in Deutschland stark zurückgegangen. Gründe: Verlust von Wiesen und Hecken, Pflanzenschutzmittel, Lichtverschmutzung. Helfen können Blühflächen, Totholz, wilde Ecken im Garten, weniger Licht in der Nacht und Insektenhotels.</p>
<h3>Verhalten untersuchen: der Wahlversuch</h3>
<p>Im <b>Wahlversuch</b> haben Tiere die Wahl zwischen zwei Bedingungen, z. B. Kellerasseln in einer Schale, halb feucht und halb trocken (alles andere gleich). Nach einigen Minuten zählt man, wie viele Tiere sich auf jeder Seite aufhalten. Ergebnis: Asseln bevorzugen <b>feuchte, dunkle</b> Orte – als Kiemenatmer würden sie sonst austrocknen. Danach setzt man die Tiere wieder an ihren Fundort zurück.</p>
<div class="fehl"><b>Typische Fehler:</b> Spinnen für Insekten halten (8 statt 6 Beine); die Assel für ein Insekt halten; vollständige und unvollständige Metamorphose verwechseln (entscheidend ist die Puppe); die Drohne für eine Arbeiterin halten.</div>`,
gens: {
1: [
() => { const [t, g] = pick(WT1); return CH(`Zu welcher Gruppe gehört dieses Tier: <b>${t}</b>?`, GR[g], GR, `Kennzeichen: ${GRM[GR[g]][0]}.`); },
() => { const g = pick(GR); return CH(`Welche Gruppe der Wirbellosen hat diese Kennzeichen? <i>${GRM[g][0]}</i>`, g, GR); },
() => { const [m, b] = pick(MUND); return CH(`Welche Mundwerkzeuge haben ${b}?`, m, MUND.map(x => x[0])); },
() => { const [r, a] = pick(BIENE); return CH(`Welche Aufgabe hat im Bienenvolk: die <b>${r}</b>?`, a, BIENE.map(x => x[1])); },
() => { const g = pick([['Insekt', 6], ['Spinne', 8], ['Flusskrebs', 10]]); return T(`Wie viele Beine hat ein(e) ${g[0]}?`, [NUM(g[1], { u: 'Beine' })], `<b>${g[1]}</b> Beine`, 'Insekt 6, Spinne 8, Zehnfußkrebs 10.'); },
PW([
  ['Wie heißen die feinen Luftröhrchen, mit denen Insekten atmen?', ['Tracheen', 'Trachee'], ''],
  ['Aus welchem Stoff besteht das Außenskelett der Insekten?', ['Chitin'], ''],
  ['Wie heißt das Ruhestadium zwischen Larve und Vollinsekt bei der vollständigen Metamorphose?', ['Puppe'], ''],
  ['Wie heißen die männlichen Bienen?', ['Drohnen', 'Drohne'], ''],
  ['Wie heißen die Körperringe des Regenwurms mit Fachwort?', ['Segmente', 'Segment'], ''],
  ['Wie heißen Tierarten, die durch den Menschen in ein neues Gebiet gelangt sind?', ['Neozoen', 'Neozoon'], ''],
]),
],
2: [
() => { const [t, g, ex] = pick(WT2); return CH(`Zu welcher Gruppe gehört dieses Tier: <b>${t}</b>?`, GR[g], GR, ex, 'Zähle Beine und Körperabschnitte; achte auf Fühler und Atmung.'); },
() => { const [t, m] = pick(META); return CH(`Welche Metamorphose hat dieses Insekt: <b>${t}</b>?`, m, ['vollständig', 'unvollständig'], m === 'vollständig' ? 'Mit Puppenstadium: Ei → Larve → Puppe → Vollinsekt.' : 'Ohne Puppe: Die Larven ähneln den Erwachsenen.', 'Gibt es eine Puppe?'); },
() => { const [b, t, f] = pick(BEIN); return CH(`Die ${t} hat ein <b>${b}</b>. Wozu dient es?`, f, BEIN.map(x => x[2])); },
() => { const [m, a] = pick(BEK); return CH(`Welche Art der Schädlingsbekämpfung ist das: <b>${m}</b>?`, a, ['mechanisch', 'chemisch', 'biologisch']); },
() => { const [n, f] = pick(NEO); return CH(`Welches Problem verursacht dieses Neozoon: <b>${n}</b>?`, f, NEO.map(x => x[1])); },
() => { const d = pick([['3 Körperabschnitte, 6 Beine, 2 Paar Flügel', 'Insekten'], ['2 Körperabschnitte, 8 Beine, keine Fühler', 'Spinnentiere'], ['Panzer, 2 Paar Fühler, 10 Beine, Kiemen', 'Krebstiere'], ['weicher Körper, Kriechfuß, Gehäuse aus Kalk', 'Weichtiere'], ['lang gestreckt, viele Ringe, Borsten', 'Ringelwürmer']]);
  return CH(`Du findest ein unbekanntes Tier: <i>${d[0]}</i>. Zu welcher Gruppe gehört es?`, d[1], GR); },
],
3: [
() => { const n = pick([10, 20]), a = R(Math.round(n * .6), n - 1); return T(`Wahlversuch mit ${n} Kellerasseln: Nach 10 Minuten sitzen ${a} auf der feuchten Hälfte der Schale, der Rest auf der trockenen. Wie viel Prozent haben die feuchte Seite gewählt?`, [ap(a / n * 100, '%', 0)], `${a} : ${n} = ${N(a / n)} = <b>${N(a / n * 100)} %</b>. Asseln atmen mit Kiemen und brauchen Feuchtigkeit.`, 'Anteil = Teil : Ganzes, dann mal 100 %.'); },
() => { const e = pick([100, 200, 300]), f = pick([.5]), gen = 2; return T(`Ein Weibchen eines Schadinsekts legt ${e} Eier. Die Hälfte der Nachkommen sind Weibchen, und alle überleben. Wie viele Nachkommen gibt es in der 2. Generation (Enkel), wenn jedes Weibchen wieder ${e} Eier legt?`, [NUM(e * e * f)], `1. Generation: ${e} Tiere, davon ${e * f} Weibchen.<br>2. Generation: ${e * f} · ${e} = <b>${N(e * e * f)}</b>. In der Natur sterben die meisten – ohne Feinde und Krankheiten käme es zur Massenvermehrung.`, 'Erst die Weibchen der 1. Generation zählen, dann mal die Eierzahl.'); },
PK([
  ['Ein Obstbauer spritzt gegen Blattläuse ein Insektengift. Im nächsten Jahr sind die Blattläuse noch zahlreicher. Welche Erklärung ist am wahrscheinlichsten?', 'Das Gift hat auch die Marienkäfer getötet – die natürlichen Feinde fehlen jetzt', ['Blattläuse mögen das Gift', 'Das Gift war zu schwach', 'Marienkäfer fressen keine Blattläuse']],
  ['Warum kommt es nach heißen, trockenen Sommern in Fichtenwäldern oft zur Massenvermehrung des Borkenkäfers?', 'Geschwächte Fichten können sich nicht wehren, und Wärme beschleunigt die Entwicklung der Käfer', ['Borkenkäfer mögen Regen', 'Im Sommer gibt es mehr Vögel', 'Fichten wachsen bei Hitze schneller']],
  ['Der Asiatische Marienkäfer frisst mehr Blattläuse als der heimische und vermehrt sich schneller. Warum ist er trotzdem ein Problem?', 'Er verdrängt den heimischen Marienkäfer und frisst auch dessen Larven – die Artenvielfalt sinkt', ['Er frisst zu wenige Blattläuse', 'Er ist giftig für Pflanzen', 'Er kann nicht fliegen']],
], 'Bedenke Nahrungsbeziehungen und Folgen für andere Arten.'),
PK([
  ['Die Larve der Libelle lebt im Wasser, atmet mit Kiemen und sieht dem erwachsenen Tier ähnlich; es gibt keine Puppe. Welche Metamorphose ist das?', 'unvollständige Metamorphose', ['vollständige Metamorphose', 'gar keine Metamorphose', 'Metamorphose wie beim Frosch']],
  ['Raupe und Schmetterling fressen verschiedene Nahrung (Blätter bzw. Nektar). Welchen Vorteil hat die vollständige Metamorphose?', 'Larven und Erwachsene machen sich keine Nahrung streitig', ['Die Tiere werden größer', 'Die Puppe kann fliegen', 'Raupen brauchen keine Nahrung']],
], 'Vergleiche Larve und Vollinsekt.'),
() => { const w = pick([90, 60, 30]); return CH(`Eine Biene tanzt einen Schwänzeltanz. Der gerade Schwänzellauf zeigt auf der senkrechten Wabe ${w}° rechts von „oben“. Wo liegt die Futterquelle?`, `${w}° rechts von der Richtung zur Sonne`, [`${w}° links von der Richtung zur Sonne`, 'direkt neben dem Stock', `${w} Meter vom Stock entfernt`], '„Oben“ auf der Wabe steht für die Richtung zur Sonne.', 'Übersetze „oben“ in „Richtung Sonne“.'); },
() => CH('Warum ist eine Spinne kein Insekt, obwohl beide Gliederfüßer sind?', 'Sie hat 8 Beine, 2 Körperabschnitte und keine Fühler', ['Sie hat kein Außenskelett', 'Sie hat eine Wirbelsäule', 'Sie kann nicht laufen'], 'Insekten: 6 Beine, 3 Abschnitte, Fühler.'),
],
} });
}
