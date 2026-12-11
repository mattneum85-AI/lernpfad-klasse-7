// Biologie – Fundament Schuljahrgänge 5/6: Lebewesen, Wirbeltiere, Pubertät, Samenpflanzen
// Grundlage: Fachlehrplan Biologie Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 5/6
// Gemeinsame Helfer für alle Biologie-Dateien stehen in LP.BIO.
{
const { R, pick, shuffle, N, A, round } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const uniq = a => [...new Set(a)];
// Auswahlaufgabe: richtige Antwort r, falsche w (es werden höchstens 3 gezeigt), Erklärung ex
const CH = (q, r, w, ex, hint, fg) => { const o = shuffle([r, ...shuffle(uniq(w).filter(x => x !== r)).slice(0, 3)]); return T(q, A.ch(o, o.indexOf(r)), `<b>${r}</b>${ex ? '<br>' + ex : ''}`, hint, fg); };
// Fachbegriff eintippen: w = erlaubte Schreibweisen
const WD = (q, w, ex, hint, fg) => T(q, [A.word(w)], `<b>${[].concat(w)[0]}</b>${ex ? '<br>' + ex : ''}`, hint, fg);
const PK = (pool, hint) => () => { const [q, r, w, ex, h] = pick(pool); return CH(q, r, w, ex, h || hint); };
const PW = (pool, hint) => () => { const [q, w, ex, h] = pick(pool); return WD(q, w, ex, h || hint); };
const NUM = (v, o) => A.num(v, o || {});
const ap = (v, u, d = 1, l) => A.num(round(v, d), { u, tol: .51 * 10 ** -d, ...(l ? { l } : {}) });
const oth = (arr, x, k = 3) => shuffle(arr.filter(y => y !== x)).slice(0, k);
LP.BIO = { T, CH, WD, PK, PW, NUM, ap, oth, uniq };
const MODS = LP.MODS;

/* ===================== Lebewesen ===================== */
const KENN = ['Stoffwechsel', 'Bewegung', 'Reizbarkeit', 'Wachstum und Entwicklung', 'Fortpflanzung'];
const KBSP = [
  ['Deine Pupille wird kleiner, wenn du in helles Licht schaust.', 'Reizbarkeit', 'Licht ist der Reiz, die engere Pupille die Reaktion.'],
  ['Eine Katze zuckt zusammen, als hinter ihr eine Tür knallt.', 'Reizbarkeit', 'Sie nimmt einen Reiz (Schall) auf und reagiert.'],
  ['Ein Kaninchen frisst Löwenzahn und scheidet Kot aus.', 'Stoffwechsel', 'Stoffe werden aufgenommen, umgewandelt und abgegeben.'],
  ['Eine Pflanze nimmt Wasser auf und gibt Sauerstoff ab.', 'Stoffwechsel', 'Stoffaufnahme, Umwandlung und Abgabe.'],
  ['Du atmest Sauerstoff ein und Kohlenstoffdioxid aus.', 'Stoffwechsel', 'Auch Atmung gehört zum Stoffwechsel.'],
  ['Aus einer Kaulquappe wird ein Frosch.', 'Wachstum und Entwicklung', 'Das Tier verändert seine Gestalt (Entwicklung).'],
  ['Ein Kind wird jedes Jahr ein paar Zentimeter größer.', 'Wachstum und Entwicklung', 'Größenzunahme ist Wachstum.'],
  ['Aus einer Bohne wächst eine neue Bohnenpflanze.', 'Wachstum und Entwicklung', 'Keimung und Wachstum.'],
  ['Eine Katze bekommt vier Junge.', 'Fortpflanzung', 'Es entstehen Nachkommen.'],
  ['Eine Erdbeerpflanze bildet Ausläufer, an denen neue Pflanzen wachsen.', 'Fortpflanzung', 'Ungeschlechtliche Fortpflanzung.'],
  ['Ein Hecht schwimmt einem Fisch hinterher.', 'Bewegung', 'Ortsbewegung.'],
  ['Ein Regenwurm kriecht durch die Erde.', 'Bewegung', 'Ortsbewegung durch Muskeln.'],
];
const HAUS = [['Hund', 'Wolf'], ['Hausrind', 'Auerochse'], ['Hausschwein', 'Wildschwein'], ['Haushuhn', 'Bankivahuhn'], ['Hauskatze', 'Falbkatze (Afrikanische Wildkatze)'], ['Hausschaf', 'Mufflon'], ['Hauspferd', 'Wildpferd'], ['Hauskaninchen', 'Wildkaninchen']];
const NUTZ = [['Rind', 'Milch, Fleisch und Leder'], ['Huhn', 'Eier und Fleisch'], ['Schaf', 'Wolle, Milch und Fleisch'], ['Honigbiene', 'Honig, Wachs und Bestäubung von Obstblüten'], ['Schwein', 'Fleisch'], ['Ziege', 'Milch und Käse'], ['Gans', 'Fleisch und Daunen (Federn)']];
const WT = ['Wirbeltier', 'wirbelloses Tier'];
const TIERW = [['Regenwurm', 1], ['Hund', 0], ['Schnecke', 1], ['Forelle', 0], ['Maikäfer', 1], ['Frosch', 0], ['Spinne', 1], ['Amsel', 0], ['Krebs', 1], ['Blindschleiche', 0], ['Qualle', 1], ['Fledermaus', 0], ['Tintenfisch', 1], ['Seepferdchen', 0], ['Hummel', 1], ['Delfin', 0]];
const EIER = [['0', 'ökologische Erzeugung (Bio): Auslauf ins Freie, mehr Platz, Bio-Futter'], ['1', 'Freilandhaltung: Auslauf ins Freie'], ['2', 'Bodenhaltung: im Stall, ohne Auslauf'], ['3', 'Käfighaltung (Kleingruppe): in Deutschland nicht mehr erlaubt']];
const SYS = ['Art', 'Gattung', 'Familie', 'Ordnung', 'Klasse', 'Stamm', 'Reich'];
const PAAR = [['Hauskatze', 'Löwe', 'Familie', 'beide gehören zur Familie der Katzen'], ['Hauskatze', 'Hund', 'Ordnung', 'beide gehören zur Ordnung der Raubtiere, aber zu verschiedenen Familien'], ['Hauskatze', 'Pferd', 'Klasse', 'beide sind Säugetiere, aber in verschiedenen Ordnungen'], ['Hauskatze', 'Amsel', 'Stamm', 'beide sind Wirbeltiere, aber in verschiedenen Klassen'], ['Hauskatze', 'Regenwurm', 'Reich', 'beide sind Tiere, aber keine gemeinsame Gruppe darunter'], ['Wolf', 'Hund', 'Art', 'Haushund und Wolf gehören zur selben Art und können gemeinsam Junge bekommen'], ['Löwe', 'Tiger', 'Gattung', 'beide gehören zur Gattung der Großkatzen (Panthera)']];
const LUPE = [['Handlupe', 3, 6], ['Becherlupe', 2, 5], ['Einschlaglupe', 6, 10], ['Stereolupe', 10, 40]];

MODS.push({ id: 'lebewesen', grade: '5/6', short: 'Lebewesen', title: 'Biologie: Lebewesen und ihre Kennzeichen', area: 'Lebende Systeme', ks: 'Biologie als Lehre von den lebenden Systemen erläutern', needs: [],
sum: `
<h3>Biologie – die Lehre vom Leben</h3>
<p>Das Wort Biologie kommt aus dem Griechischen: <i>bios</i> = Leben, <i>logos</i> = Lehre. Biologen untersuchen Lebewesen als <b>lebende Systeme</b>: Jedes Lebewesen besteht aus Teilen (Organen, Zellen), die zusammenarbeiten. Teilgebiete sind zum Beispiel die <b>Botanik</b> (Pflanzen), die <b>Zoologie</b> (Tiere), die <b>Humanbiologie</b> (Mensch), die <b>Mikrobiologie</b> (Bakterien, Pilze) und die <b>Ökologie</b> (Lebewesen und ihre Umwelt).</p>
<h3>Die Kennzeichen des Lebens</h3>
<div class="merk">Ein Lebewesen zeigt <b>alle fünf</b> Kennzeichen: <b>Stoffwechsel</b> (Stoffe aufnehmen, umwandeln, abgeben), <b>Bewegung</b>, <b>Reizbarkeit</b> (Reize aufnehmen und darauf reagieren), <b>Wachstum und Entwicklung</b>, <b>Fortpflanzung</b>.</div>
<table class="t"><tr><td><b>Kennzeichen</b></td><td><b>Beispiel Tier</b></td><td><b>Beispiel Pflanze</b></td></tr>
<tr><td>Stoffwechsel</td><td>Hund frisst, atmet, scheidet aus</td><td>Pflanze nimmt Wasser und Kohlenstoffdioxid auf, gibt Sauerstoff ab</td></tr>
<tr><td>Bewegung</td><td>Vogel fliegt</td><td>Blüte öffnet und schließt sich</td></tr>
<tr><td>Reizbarkeit</td><td>Katze dreht die Ohren zum Geräusch</td><td>Keimling wächst zum Licht</td></tr>
<tr><td>Wachstum und Entwicklung</td><td>Raupe wird zum Schmetterling</td><td>Samen keimt, Pflanze wächst</td></tr>
<tr><td>Fortpflanzung</td><td>Huhn legt Eier</td><td>Löwenzahn bildet Samen</td></tr></table>
<p>Ein Gegenstand kann einzelne Kennzeichen „vortäuschen“: Ein Auto bewegt sich und verbraucht Benzin, ein Kristall wächst, eine Flamme „atmet“ Sauerstoff. Es fehlen aber immer andere Kennzeichen, vor allem die Fortpflanzung. Darum sind sie <b>nicht lebendig</b>.</p>
<h3>Lebewesen ordnen</h3>
<p>Biologen ordnen Lebewesen nach <b>gemeinsamen Baumerkmalen</b>. Je mehr Merkmale zwei Lebewesen gemeinsam haben, desto enger sind sie verwandt. Die großen Gruppen heißen <b>Reiche</b>: Tiere, Pflanzen, Pilze und Bakterien.</p>
<div class="merk">Tiere mit einer <b>Wirbelsäule</b> (Innenskelett aus Knochen) sind <b>Wirbeltiere</b>: Fische, Lurche, Kriechtiere, Vögel, Säugetiere. Alle anderen Tiere sind <b>wirbellose Tiere</b>, z. B. Insekten, Spinnen, Schnecken, Würmer.</div>
<p>Die Ordnungsstufen von klein nach groß: <b>Art → Gattung → Familie → Ordnung → Klasse → Stamm → Reich</b>. Beispiel Hauskatze: Art Hauskatze; Familie Katzen; Ordnung Raubtiere; Klasse Säugetiere; Stamm Wirbeltiere (Chordatiere); Reich Tiere. Tiere einer <b>Art</b> können miteinander fruchtbare Nachkommen bekommen.</p>
<h3>Haus- und Nutztiere</h3>
<p><b>Haustiere</b> hat der Mensch über viele Generationen aus <b>Wildtieren</b> gezüchtet (domestiziert): der Hund aus dem Wolf, das Hausrind aus dem Auerochsen, das Hausschwein aus dem Wildschwein, das Haushuhn aus dem Bankivahuhn. <b>Nutztiere</b> liefern Nahrung und Rohstoffe: Milch, Fleisch, Eier, Wolle, Leder, Honig. Viele Wildformen leben noch, der Auerochse ist ausgestorben.</p>
<h3>Art- und verhaltensgerechte Haltung</h3>
<div class="merk">Ein Tier wird <b>artgerecht</b> gehalten, wenn seine Bedürfnisse erfüllt sind: genug <b>Platz und Bewegung</b>, passendes <b>Futter</b> und Wasser, <b>Artgenossen</b> (bei geselligen Tieren), <b>Rückzugsorte</b>, Beschäftigung, Pflege und Tierarzt.</div>
<ul><li><b>Meerschweinchen, Kaninchen, Wellensittiche</b> leben in Gruppen: nie allein halten, und zwar mit Tieren der <b>eigenen Art</b>.</li>
<li><b>Goldhamster</b> sind Einzelgänger und nachtaktiv: allein halten, tagsüber schlafen lassen.</li>
<li><b>Hunde</b> brauchen täglich Auslauf und Kontakt zu Menschen.</li></ul>
<p>Bei Nutztieren zeigt die <b>Kennzeichnung</b>, wie sie gehalten werden. Die erste Ziffer auf dem Ei: <b>0</b> = Bio, <b>1</b> = Freiland, <b>2</b> = Bodenhaltung, <b>3</b> = Käfig (Kleingruppe). Fleisch trägt oft die „Haltungsform“ mit vier oder fünf Stufen: je höher die Stufe, desto mehr Platz und Auslauf.</p>
<h3>Die Lupe</h3>
<p>Mit der <b>Lupe</b> erkennst du Merkmale, die mit bloßem Auge zu klein sind: Haare auf einem Blatt, Schuppen auf einem Schmetterlingsflügel, die Facetten eines Insektenauges. Es gibt Handlupe, Becherlupe (für kleine lebende Tiere) und Stereolupe (Binokular).</p>
<div class="merk"><b>So benutzt du die Handlupe:</b> Lupe dicht vor das Auge halten, dann das Objekt langsam heranführen, bis es scharf ist. Gutes Licht hilft. Nie mit der Lupe in die Sonne schauen!<br><b>Vergrößerung</b> = Größe im Bild : wirkliche Größe. Eine 5-fache Lupe (5×) lässt ein 2 mm großes Objekt 10 mm groß erscheinen.</div>
<h3>Nachhaltig mit Lebensmitteln umgehen</h3>
<p>Wer <b>regional</b> und <b>saisonal</b> einkauft (Äpfel aus der Region im Herbst statt Erdbeeren im Winter), spart lange Transportwege und beheizte Gewächshäuser. Weniger Fleisch spart Futterflächen, und wer nichts wegwirft, schont Rohstoffe. Das Mindesthaltbarkeitsdatum ist kein Wegwerfdatum: Viele Lebensmittel sind danach noch gut.</p>
<div class="fehl"><b>Typische Fehler:</b> „Pflanzen bewegen sich nicht“ – doch, Blüten und Blätter bewegen sich; ein Kennzeichen reicht, um lebendig zu sein; Wal und Delfin für Fische halten; Meerschweinchen mit einem Kaninchen als „Partner“ halten.</div>`,
gens: {
1: [
() => { const [q, r, ex] = pick(KBSP); return CH(`${q} Welches Kennzeichen des Lebens zeigt sich hier vor allem?`, r, KENN, ex, 'Stoffwechsel, Bewegung, Reizbarkeit, Wachstum und Entwicklung, Fortpflanzung – welches passt?'); },
() => CH('Welches ist <b>kein</b> Kennzeichen des Lebens?', pick(['Farbe', 'Größe', 'Geräusche machen', 'Wärme abgeben']), KENN, 'Die fünf Kennzeichen sind Stoffwechsel, Bewegung, Reizbarkeit, Wachstum und Entwicklung, Fortpflanzung.', 'Zähle die fünf Kennzeichen auf.'),
() => { const [h, w] = pick(HAUS); return CH(`Von welchem Wildtier stammt das Haustier <b>${h}</b> ab?`, w, HAUS.map(x => x[1]), `Der Mensch hat den ${h} über viele Generationen aus dem ${w.split(' (')[0]} gezüchtet.`, 'Überlege, welches Wildtier dem Haustier am ähnlichsten sieht.'); },
() => { const [t, p] = pick(NUTZ); return CH(`Was liefert das Nutztier <b>${t}</b> vor allem?`, p, NUTZ.map(x => x[1])); },
() => { const [t, w] = pick(TIERW); return CH(`Ist ein <b>${t}</b> ein Wirbeltier oder ein wirbelloses Tier?`, WT[w], WT, w ? 'Es hat keine Wirbelsäule.' : 'Es hat eine Wirbelsäule aus Knochen.', 'Hat das Tier eine Wirbelsäule?'); },
() => { const [c, t] = pick(EIER); return CH(`Auf einem Ei steht der Code <b>${c}-DE-1234567</b>. Wie wurde das Huhn gehalten?`, t, EIER.map(x => x[1]), 'Die erste Ziffer verrät die Haltungsform.', '0 Bio, 1 Freiland, 2 Boden, 3 Käfig.'); },
PW([
  ['Wie heißt das Kennzeichen des Lebens, bei dem Stoffe aufgenommen, umgewandelt und abgegeben werden?', ['Stoffwechsel'], ''],
  ['Wie heißt das Kennzeichen des Lebens, bei dem ein Lebewesen auf Licht, Schall oder Berührung reagiert?', ['Reizbarkeit'], ''],
  ['Wie nennt man Tiere mit einer Wirbelsäule?', ['Wirbeltiere', 'Wirbeltier'], ''],
  ['Wie heißt das Teilgebiet der Biologie, das Pflanzen untersucht?', ['Botanik'], ''],
  ['Wie heißt das Teilgebiet der Biologie, das Tiere untersucht?', ['Zoologie'], ''],
  ['Wie heißt das Gerät, mit dem man kleine Dinge bis etwa 10-fach vergrößert betrachtet?', ['Lupe'], ''],
]),
],
2: [
() => { const [n, a, b] = pick(LUPE), v = R(a, b), g = pick([.5, 1, 1.5, 2, 2.5, 3, 4]); return Math.random() < .5
  ? T(`Du betrachtest ein ${N(g)} mm großes Insektenbein mit einer ${n} (Vergrößerung ${v}×). Wie groß erscheint es dir?`, [ap(g * v, 'mm', 1)], `Bildgröße = wirkliche Größe · Vergrößerung = ${N(g)} mm · ${v} = <b>${N(g * v)} mm</b>`, 'Die Vergrößerung sagt, wie viel mal größer das Bild ist.')
  : T(`Unter einer Lupe erscheint ein Samenkorn ${N(g * v)} mm groß. Die Lupe vergrößert ${v}-fach. Wie groß ist das Samenkorn wirklich?`, [ap(g, 'mm', 2)], `wirkliche Größe = Bildgröße : Vergrößerung = ${N(g * v)} mm : ${v} = <b>${N(g)} mm</b>`, 'Rückwärts: durch die Vergrößerung teilen.'); },
PK([
  ['Ist eine Kerzenflamme ein Lebewesen?', 'Nein – sie verbraucht Sauerstoff und „wächst“, pflanzt sich aber nicht fort und hat keinen Stoffwechsel aus Zellen', ['Ja – sie bewegt sich und braucht Sauerstoff', 'Ja – sie wächst und gibt Wärme ab', 'Nein – weil sie nicht grün ist']],
  ['Ist ein trockener Bohnensamen ein Lebewesen?', 'Ja – er ruht nur; mit Wasser und Wärme keimt er und zeigt alle Kennzeichen', ['Nein – er bewegt sich nicht', 'Nein – er frisst nichts', 'Nur wenn er grün ist']],
  ['Ist ein Roboterhund ein Lebewesen?', 'Nein – er bewegt sich und reagiert auf Reize, wächst aber nicht und pflanzt sich nicht fort', ['Ja – er bewegt sich und reagiert auf Reize', 'Ja – er braucht Strom wie wir Nahrung', 'Nein – weil er nicht bellt']],
  ['Ist ein Salzkristall, der in einer Lösung größer wird, ein Lebewesen?', 'Nein – er wächst nur durch Anlagern, hat keinen Stoffwechsel und keine Fortpflanzung', ['Ja – er wächst', 'Ja – er entwickelt sich zu einer neuen Form', 'Nein – weil er durchsichtig ist']],
  ['Ist Hefe (aus der Backstube) ein Lebewesen?', 'Ja – sie ist ein Pilz, wächst, vermehrt sich und hat einen Stoffwechsel', ['Nein – sie ist ein Pulver', 'Nein – sie bewegt sich nicht', 'Nur im Brot']],
], 'Prüfe alle fünf Kennzeichen. Fehlt eines, ist es kein Lebewesen.'),
PK([
  ['Welche Haltung ist für Meerschweinchen artgerecht?', 'mindestens zwei Meerschweinchen in einem großen Gehege mit Häuschen', ['ein Meerschweinchen allein im kleinen Käfig', 'ein Meerschweinchen zusammen mit einem Kaninchen', 'ein Meerschweinchen im Laufrad']],
  ['Welche Haltung ist für einen Goldhamster artgerecht?', 'allein, mit tiefer Einstreu zum Graben, tagsüber in Ruhe schlafen lassen', ['zu zweit im Käfig, damit er nicht einsam ist', 'tagsüber wecken und auf den Arm nehmen', 'ohne Einstreu, damit es sauber bleibt']],
  ['Welche Haltung ist für Wellensittiche artgerecht?', 'mindestens zwei Vögel, täglicher Freiflug, Äste zum Klettern', ['ein Vogel mit Spiegel als Ersatz', 'ein kleiner runder Käfig ohne Freiflug', 'ein Vogel allein im Kinderzimmer']],
  ['Was braucht ein Hund für eine artgerechte Haltung?', 'täglich Auslauf, Kontakt zu Menschen und Beschäftigung', ['nur Futter und einen Zwinger', 'viel Ruhe, Spaziergänge sind unnötig', 'Süßigkeiten als Belohnung']],
], 'Gesellig oder Einzelgänger? Wie viel Platz und Bewegung braucht das Tier?'),
() => { const i = R(0, SYS.length - 2); return CH(`Die Ordnungsstufen von klein nach groß: … ${SYS[i]} → ? … Welche Stufe folgt?`, SYS[i + 1], SYS, `Art → Gattung → Familie → Ordnung → Klasse → Stamm → Reich.`, 'Merksatz: Alle Guten Freunde Opfern Keine Saure Rübe? Erfinde dir einen eigenen!'); },
PK([
  ['Was haben Fledermaus, Delfin und Maus gemeinsam?', 'Sie sind Säugetiere: Fell (oder Haare), lebend gebärend, säugen ihre Jungen', ['Sie sind Vögel', 'Sie sind Fische', 'Sie sind wirbellose Tiere']],
  ['Was haben Spinne, Biene und Krebs gemeinsam?', 'Sie sind wirbellose Tiere mit Außenskelett und gegliederten Beinen', ['Sie sind Insekten', 'Sie haben eine Wirbelsäule', 'Sie atmen alle mit Kiemen']],
  ['Was haben Pinguin, Strauß und Amsel gemeinsam?', 'Sie sind Vögel: Federn, Schnabel, legen Eier mit Kalkschale', ['Sie können alle fliegen', 'Sie sind Säugetiere', 'Sie leben alle im Wasser']],
], 'Achte auf Baumerkmale, nicht auf den Lebensraum.'),
() => { const [x, sh] = pick([['Ein Auto fährt und verbraucht Benzin.', ['Bewegung']], ['Eine Wolke zieht über den Himmel und wird dabei größer.', ['Bewegung']], ['Ein Smartphone reagiert auf Berührung und Sprache.', ['Reizbarkeit']], ['Ein Roboterstaubsauger fährt herum und weicht Hindernissen aus.', ['Bewegung', 'Reizbarkeit']]]);
  return CH(`${x} Welches Kennzeichen des Lebens fehlt auf jeden Fall?`, 'Fortpflanzung', [...sh, 'keines – es ist ein Lebewesen'], `Der Gegenstand zeigt nur ${sh.join(' und ')}. Er bildet keine Nachkommen – darum ist er kein Lebewesen.`, 'Was kann der Gegenstand nicht?'); },
],
3: [
() => { const [a, b, r, ex] = pick(PAAR); return CH(`Auf welcher Ordnungsstufe haben <b>${a}</b> und <b>${b}</b> die <b>kleinste gemeinsame</b> Gruppe?`, r, SYS, ex + '. Je kleiner die gemeinsame Gruppe, desto enger die Verwandtschaft.', 'Geh von der Art aus Stufe für Stufe nach oben, bis beide in derselben Gruppe stehen.'); },
() => { const v1 = pick([3, 4, 5]), v2 = pick([8, 10, 12]), g = pick([1.5, 2, 2.5, 3]);
  return T(`Ein ${N(g)} mm langer Käfer wird erst mit einer ${v1}-fach vergrößernden Becherlupe, dann mit einer ${v2}-fach vergrößernden Stereolupe betrachtet. Wie viele Millimeter erscheint er unter der Stereolupe länger als unter der Becherlupe?`, [ap(g * (v2 - v1), 'mm', 1)], `Becherlupe: ${N(g)} mm · ${v1} = ${N(g * v1)} mm<br>Stereolupe: ${N(g)} mm · ${v2} = ${N(g * v2)} mm<br>Unterschied: <b>${N(g * (v2 - v1))} mm</b>`, 'Rechne beide Bildgrößen aus und ziehe ab.'); },
PK([
  ['Ein Meerschweinchen lebt allein in einem 60 cm langen Käfig und bekommt nur Trockenfutter. Was ist das <b>größte</b> Problem?', 'Es lebt ohne Artgenossen – Meerschweinchen sind Gruppentiere', ['Der Käfig ist zu sauber', 'Trockenfutter ist zu teuer', 'Es schläft zu viel']],
  ['Eine Familie will Kaninchen und Meerschweinchen zusammen halten, „damit keiner allein ist“. Wie bewertest du das?', 'Schlecht: Beide brauchen Partner der eigenen Art, sie verständigen sich unterschiedlich', ['Gut: Beide sind Nagetiere und mögen sich', 'Gut: So spart man ein zweites Gehege', 'Egal: Tiere brauchen keine Gesellschaft']],
  ['Schweine in Stufe 1 der Haltungsform haben wenig Platz und keinen Auslauf. Welche Folge ist typisch?', 'Stress und Verhaltensstörungen, z. B. Schwanzbeißen', ['Sie werden gesünder, weil sie sich weniger bewegen', 'Sie brauchen weniger Futter', 'Sie werden zahmer']],
], 'Bewerte nach den Bedürfnissen des Tieres: Artgenossen, Platz, Beschäftigung, Futter.'),
PK([
  ['Welcher Einkauf ist am nachhaltigsten?', 'Äpfel aus der Region im Herbst', ['Erdbeeren aus Übersee im Dezember', 'Äpfel aus Neuseeland im Oktober', 'einzeln in Plastik verpackte Bananen']],
  ['Ein Joghurt hat das Mindesthaltbarkeitsdatum von gestern. Was ist richtig?', 'Prüfen: sieht, riecht und schmeckt er normal, kann man ihn meist noch essen', ['sofort wegwerfen, er ist giftig', 'nur noch an Tiere verfüttern', 'einfrieren, dann ist er wieder neu']],
  ['Warum spart weniger Fleisch Ackerfläche?', 'Für 1 kg Fleisch muss ein Tier ein Vielfaches an Pflanzenfutter fressen', ['Weil Fleisch schneller verdirbt', 'Weil Tiere keinen Platz brauchen', 'Weil Pflanzen ohne Acker wachsen']],
], 'Denke an Transport, Jahreszeit, Verpackung und Futterflächen.'),
() => { const p = pick([['Kresse-Keimlinge auf der Fensterbank wachsen schräg zum Fenster.', 'Reizbarkeit', 'Licht ist der Reiz, das schräge Wachsen die Reaktion.'], ['Ein Hund läuft zum Napf, wenn er die Futterdose klappern hört.', 'Reizbarkeit', 'Das Geräusch ist der Reiz.'], ['Eine Raupe frisst, verpuppt sich und schlüpft als Schmetterling.', 'Wachstum und Entwicklung', 'Die Gestalt ändert sich vollständig.']]);
  return CH(`${p[0]} Welches Kennzeichen des Lebens zeigt sich – und was ist hier der Reiz oder die Veränderung?`, p[1], KENN, p[2], 'Reiz → Reaktion: Reizbarkeit. Gestalt ändert sich: Entwicklung.'); },
],
} });

/* ===================== Wirbeltiere ===================== */
const KL = ['Fische', 'Lurche', 'Kriechtiere', 'Vögel', 'Säugetiere'];
const KLM = {
  'Fische': { bed: 'Schuppen mit Schleim', at: 'Kiemen', temp: 'wechselwarm', fp: 'Laich (Eier) im Wasser' },
  'Lurche': { bed: 'nackte, feuchte Drüsenhaut', at: 'als Larve Kiemen, später Lunge und Haut', temp: 'wechselwarm', fp: 'Laich im Wasser, Larve mit Verwandlung (Metamorphose)' },
  'Kriechtiere': { bed: 'trockene Hornschuppen', at: 'Lunge', temp: 'wechselwarm', fp: 'Eier mit ledriger oder kalkiger Schale an Land' },
  'Vögel': { bed: 'Federn', at: 'Lunge mit Luftsäcken', temp: 'gleichwarm', fp: 'Eier mit Kalkschale, Brutpflege' },
  'Säugetiere': { bed: 'Haare (Fell)', at: 'Lunge', temp: 'gleichwarm', fp: 'lebend gebärend, Junge werden gesäugt' },
};
const TIERE1 = [['Forelle', 0], ['Hecht', 0], ['Karpfen', 0], ['Laubfrosch', 1], ['Erdkröte', 1], ['Feuersalamander', 1], ['Zauneidechse', 2], ['Kreuzotter', 2], ['Schildkröte', 2], ['Krokodil', 2], ['Amsel', 3], ['Taube', 3], ['Huhn', 3], ['Hund', 4], ['Pferd', 4], ['Igel', 4], ['Maus', 4]];
const TIERE2 = [
  ['Wal', 4, 'Wale atmen mit Lungen, sind gleichwarm und säugen ihre Jungen – trotz Fischgestalt.'], ['Delfin', 4, 'Lunge, gleichwarm, lebend gebärend, säugt.'], ['Fledermaus', 4, 'Fell, säugt ihre Jungen – sie fliegt mit einer Flughaut, nicht mit Federn.'],
  ['Pinguin', 3, 'Federn, Schnabel, Eier mit Kalkschale – nur fliegen kann er nicht.'], ['Strauß', 3, 'Federn und Eier mit Kalkschale: ein Vogel, der nicht fliegt.'],
  ['Blindschleiche', 2, 'Sie hat Hornschuppen und Augenlider: eine beinlose Echse, keine Schlange und kein Wurm.'], ['Seepferdchen', 0, 'Kiemen und Flossen: ein Fisch. Das Männchen trägt die Eier in einer Bruttasche.'],
  ['Molch', 1, 'Feuchte Haut, Larve im Wasser: ein Lurch, auch wenn er wie eine Eidechse aussieht.'], ['Hai', 0, 'Kiemen und Flossen: ein Fisch (Knorpelfisch).'], ['Aal', 0, 'Kiemen, Flossen, Schuppen: ein Fisch, auch wenn er wie eine Schlange aussieht.'],
  ['Schnabeltier', 4, 'Es legt Eier, hat aber Fell und säugt seine Jungen: ein Säugetier.'], ['Seehund', 4, 'Fell, Lunge, säugt: ein Säugetier, das an das Wasser angepasst ist.'],
];
const EI = [['Kalkschale', 'schützt das Ei, lässt Luft durch winzige Poren hinein'], ['Luftkammer', 'Luftvorrat für das Küken vor dem Schlüpfen'], ['Hagelschnüre', 'halten den Dotter in der Mitte, sodass die Keimscheibe oben bleibt'], ['Dotter', 'Nährstoffvorrat für den Embryo'], ['Eiklar', 'Wasservorrat und Stoßdämpfer'], ['Keimscheibe', 'hier entwickelt sich der Embryo']];
const GEBISS = [['Fleischfresser (z. B. Hund)', 'lange Fangzähne und scharfe Reißzähne'], ['Pflanzenfresser (z. B. Rind)', 'breite Backenzähne mit Schmelzfalten zum Zermahlen'], ['Nagetier (z. B. Eichhörnchen)', 'meißelartige Nagezähne, die ein Leben lang nachwachsen'], ['Allesfresser (z. B. Schwein)', 'spitze und stumpfe Zähne gemischt, Backenzähne mit Höckern']];
const ANP = [
  ['Schwimmblase', 'Fisch', 'Schweben in einer bestimmten Wassertiefe (Auftrieb regeln)'], ['Stromlinienform und Schleim', 'Fisch', 'geringer Wasserwiderstand'], ['Kiemen', 'Fisch', 'Sauerstoff aus dem Wasser aufnehmen'], ['Seitenlinienorgan', 'Fisch', 'Wasserbewegungen spüren'],
  ['hohle Röhrenknochen', 'Vogel', 'leichtes Skelett zum Fliegen'], ['Schwungfedern', 'Vogel', 'große Tragfläche beim Flügelschlag'], ['Daunenfedern', 'Vogel', 'Wärmedämmung (Isolation)'], ['Brustbeinkamm', 'Vogel', 'Ansatz für die kräftigen Flugmuskeln'],
  ['Hornschuppen', 'Kriechtier', 'Schutz vor dem Austrocknen an Land'], ['feuchte Haut', 'Lurch', 'zusätzliche Atmung über die Haut'],
  ['Grabschaufeln', 'Maulwurf', 'Graben in der Erde'], ['Flughaut', 'Fledermaus', 'Fliegen'], ['dicke Fettschicht (Speck)', 'Seehund', 'Wärmedämmung im kalten Wasser'], ['Hufe', 'Pferd', 'schnelles Laufen auf festem Boden (Zehenspitzengänger)'],
];
const GANG = [['Sohlengänger', 'Mensch, Bär, Igel', 'die ganze Fußsohle setzt auf'], ['Zehengänger', 'Hund, Katze', 'nur die Zehen setzen auf – leise und schnell'], ['Zehenspitzengänger', 'Pferd, Rind, Reh', 'nur die Zehenspitzen mit Hufen setzen auf – sehr schnell, ausdauernd']];
const FROSCH = ['Laich (Eier im Wasser)', 'Kaulquappe mit äußeren Kiemen', 'Kaulquappe mit inneren Kiemen', 'Hinterbeine wachsen', 'Vorderbeine wachsen, Lunge bildet sich', 'Schwanz wird zurückgebildet', 'Jungfrosch geht an Land'];
const KETTEN = [['Gras', 'Heuschrecke', 'Frosch', 'Storch'], ['Getreide', 'Maus', 'Schlange', 'Bussard'], ['Alge', 'Wasserfloh', 'Kleinfisch', 'Hecht'], ['Löwenzahn', 'Kaninchen', 'Fuchs'], ['Rosenblatt', 'Blattlaus', 'Marienkäfer', 'Amsel'], ['Eichel', 'Eichhörnchen', 'Baummarder'], ['Klee', 'Schnecke', 'Igel', 'Uhu']];

MODS.push({ id: 'wirbeltiere', grade: '5/6', short: 'Wirbeltiere', title: 'Wirbeltiere: Angepasstheit an Lebensweise und Lebensraum', area: 'Wirbeltiere', ks: 'Angepasstheit der Wirbeltiere an Lebensweise und Lebensraum erläutern', needs: ['lebewesen'],
sum: `
<h3>Die fünf Wirbeltierklassen</h3>
<p>Alle Wirbeltiere haben eine <b>Wirbelsäule</b> und ein Innenskelett. Ihr Körper gliedert sich in <b>Kopf, Rumpf und Schwanz</b>, dazu meist zwei Paar Gliedmaßen (Beine, Flügel oder Flossen). An fünf Merkmalen erkennst du die Klasse:</p>
<table class="t"><tr><td><b>Klasse</b></td><td><b>Körperbedeckung</b></td><td><b>Atmung</b></td><td><b>Körpertemperatur</b></td><td><b>Fortpflanzung</b></td></tr>
${KL.map(k => `<tr><td><b>${k}</b></td><td>${KLM[k].bed}</td><td>${KLM[k].at}</td><td>${KLM[k].temp}</td><td>${KLM[k].fp}</td></tr>`).join('')}</table>
<p>Beispiele: Fische (Forelle, Hecht, Hai); Lurche oder Amphibien (Frosch, Kröte, Molch, Salamander); Kriechtiere oder Reptilien (Eidechse, Schlange, Schildkröte, Krokodil); Vögel (Amsel, Huhn, Pinguin); Säugetiere (Hund, Mensch, Wal, Fledermaus).</p>
<h3>Wechselwarm und gleichwarm</h3>
<div class="merk"><b>Wechselwarme</b> Tiere (Fische, Lurche, Kriechtiere) haben ungefähr die Temperatur ihrer Umgebung. Wird es kalt, werden sie langsam und fallen in <b>Kältestarre</b>.<br><b>Gleichwarme</b> Tiere (Vögel, Säugetiere) halten ihre Körpertemperatur fast gleich (Mensch etwa 37 °C, Vögel etwa 40 °C). Dafür brauchen sie <b>viel Nahrung</b> und eine gute <b>Wärmedämmung</b> durch Fell, Federn oder Fett.</div>
<p>Im Diagramm „Körpertemperatur gegen Umgebungstemperatur“ steigt die Linie eines wechselwarmen Tiers mit der Umgebung an; die Linie eines gleichwarmen Tiers bleibt waagerecht.</p>
<h3>Säugetiere: Fortbewegung und Ernährung</h3>
<table class="t"><tr><td><b>Gangart</b></td><td><b>Beispiele</b></td><td><b>Merkmal</b></td></tr>${GANG.map(g => `<tr><td>${g[0]}</td><td>${g[1]}</td><td>${g[2]}</td></tr>`).join('')}</table>
<p>Am <b>Gebiss</b> erkennst du die Ernährung:</p>
<table class="t">${GEBISS.map(g => `<tr><td><b>${g[0]}</b></td><td>${g[1]}</td></tr>`).join('')}</table>
<p>Das Rind ist ein <b>Wiederkäuer</b>: Gras gelangt zuerst in den Pansen, wird wieder hochgewürgt, gründlich gekaut und erst dann verdaut. Säugetiere haben auch Wasser und Luft erobert: Wale und Seehunde haben Flossen und eine dicke Fettschicht, Fledermäuse fliegen mit einer Flughaut und orientieren sich mit Ultraschall (Echoortung).</p>
<h3>Vögel: angepasst an das Fliegen</h3>
<div class="merk"><b>Leichtbau:</b> hohle Röhrenknochen, Luftsäcke, Hornschnabel ohne Zähne.<br><b>Federn:</b> Schwungfedern bilden die Tragfläche, Deckfedern machen den Körper stromlinienförmig, Daunen dämmen die Wärme.<br><b>Kraft:</b> starke Flugmuskeln setzen am Brustbeinkamm an.</div>
<p>Flugarten: Ruderflug (Flügel schlagen), Gleitflug (abwärts ohne Flügelschlag), Segelflug (in warmen Aufwinden kreisen), Rüttelflug (auf der Stelle, z. B. Turmfalke). <b>Nesthocker</b> (Amsel, Meise) schlüpfen nackt und blind und werden im Nest gefüttert; <b>Nestflüchter</b> (Huhn, Ente) schlüpfen mit Daunen und laufen sofort mit.</p>
<h3>Das Hühnerei</h3>
<table class="t">${EI.map(e => `<tr><td><b>${e[0]}</b></td><td>${e[1]}</td></tr>`).join('')}</table>
<p>Ein Ei aus dem Supermarkt ist meist <b>nicht befruchtet</b>: Es entwickelt sich kein Küken. Beim befruchteten Ei entwickelt sich der Embryo an der Keimscheibe; nach 21 Tagen Brutzeit schlüpft das Küken.</p>
<h3>Fische: angepasst an das Leben im Wasser</h3>
<p>Fische haben eine <b>Stromlinienform</b>; Schuppen und Schleim verringern den <b>Wasserwiderstand</b>. Die <b>Schwanzflosse</b> treibt an, Brust- und Bauchflossen steuern und bremsen. Mit der <b>Schwimmblase</b> regelt der Fisch seinen Auftrieb und schwebt in jeder Tiefe. Die <b>Kiemen</b> nehmen den im Wasser gelösten Sauerstoff auf. Das <b>Seitenlinienorgan</b> spürt Wasserbewegungen. Die meisten Fische legen sehr viele Eier (Laich), die im Wasser befruchtet werden.</p>
<h3>Lurche und Kriechtiere</h3>
<p><b>Lurche</b> brauchen Wasser zur Fortpflanzung. Der Frosch entwickelt sich durch <b>Metamorphose</b> (Verwandlung):</p>
<p>${FROSCH.join(' → ')}</p>
<p>Ihre nackte Haut muss feucht bleiben, denn sie atmen auch durch die Haut. Kröten wandern im Frühjahr zu ihrem Laichgewässer; <b>Krötenzäune</b> an Straßen schützen sie.<br><b>Kriechtiere</b> sind ganz an das Land angepasst: Hornschuppen schützen vor dem Austrocknen (sie häuten sich beim Wachsen), die Eier haben eine Schale und werden an Land abgelegt. Als wechselwarme Tiere wärmen sie sich morgens in der Sonne.</p>
<h3>Nahrungsketten</h3>
<div class="merk">Eine <b>Nahrungskette</b> beginnt immer mit einer <b>Pflanze</b> (Erzeuger). Der Pfeil bedeutet „<b>wird gefressen von</b>“: Gras → Heuschrecke → Frosch → Storch.<br>Pflanzenfresser und Fleischfresser sind <b>Verbraucher</b>.</div>
<p>Fällt ein Glied aus, hat das Folgen für alle anderen: Gibt es weniger Frösche, vermehren sich die Heuschrecken stärker, und der Storch findet weniger Nahrung.</p>
<h3>Stammesgeschichte und Verwandtschaft</h3>
<p>Die Wirbeltiere haben sich in Millionen Jahren aus Vorfahren im Wasser entwickelt: Aus <b>Fischen</b> gingen die <b>Lurche</b> hervor (Übergang an Land), aus ihnen die <b>Kriechtiere</b>; aus Kriechtieren entstanden <b>Vögel</b> und <b>Säugetiere</b>. Belege sind Fossilien mit <b>Mischmerkmalen</b>: Der <b>Urvogel Archaeopteryx</b> hatte Federn und Flügel wie ein Vogel, aber auch Zähne, Krallen an den Flügeln und einen langen Knochenschwanz wie ein Kriechtier. Er ist eine Brückenform zwischen Kriechtieren und Vögeln.</p>
<h3>Arbeitsmethoden: Modellexperiment und Sezieren</h3>
<p>Ein <b>Modell</b> ist eine Vereinfachung des Originals. Beim <b>Modellexperiment</b> prüfst du eine Vermutung am Modell, beobachtest, deutest und überträgst das Ergebnis auf das Original. Beispiel Wärmedämmung: Zwei Gläser mit gleich warmem Wasser, eines in Watte oder Wolle gewickelt (Fell-Modell); nach 20 Minuten ist das umwickelte wärmer. Ebenso lassen sich Auftrieb (Schwimmblase als Luftballon) und Wasserwiderstand (Knetfiguren unterschiedlicher Form durch Wasser ziehen) prüfen.<br>Beim <b>Sezieren</b> (z. B. Hühnerei, Fisch vom Markt) gilt: Beobachtungsaufgabe klären, planvoll vorgehen, dokumentieren (Zeichnung, Foto) und respektvoll mit dem Naturobjekt umgehen.</p>
<div class="fehl"><b>Typische Fehler:</b> Wal und Delfin sind keine Fische; die Blindschleiche ist keine Schlange und kein Wurm; der Pfeil in der Nahrungskette zeigt zum Fresser, nicht zum Gefressenen; „wechselwarm“ heißt nicht „immer kalt“ – in der Sonne kann eine Eidechse wärmer sein als du.</div>`,
gens: {
1: [
() => { const [t, k] = pick(TIERE1); return CH(`Zu welcher Wirbeltierklasse gehört dieses Tier: <b>${t}</b>?`, KL[k], KL, `${KL[k]}: ${KLM[KL[k]].bed}; Atmung: ${KLM[KL[k]].at}.`, 'Achte auf Körperbedeckung und Atmung.'); },
() => { const f = pick(['bed', 'at', 'fp']), k = pick({ bed: KL, at: ['Fische', 'Lurche', 'Vögel'], fp: ['Lurche', 'Kriechtiere', 'Vögel', 'Säugetiere'] }[f]), nm = { bed: 'Körperbedeckung', at: 'Atmung', fp: 'Fortpflanzung' }[f]; return CH(`Welche Wirbeltierklasse hat dieses Merkmal (${nm})? <i>${KLM[k][f]}</i>`, k, KL, '', 'Lies die Tabelle der fünf Klassen.'); },
() => { const k = pick(KL); return CH(`Sind <b>${k}</b> wechselwarm oder gleichwarm?`, KLM[k].temp, ['wechselwarm', 'gleichwarm'], KLM[k].temp === 'gleichwarm' ? 'Vögel und Säugetiere halten ihre Körpertemperatur fast gleich.' : 'Fische, Lurche und Kriechtiere haben etwa die Temperatur der Umgebung.', 'Nur Vögel und Säugetiere sind gleichwarm.'); },
() => { const [p, f] = pick(EI); return CH(`Welche Aufgabe hat beim Hühnerei der Teil <b>${p}</b>?`, f, EI.map(x => x[1])); },
() => { const [t, g] = pick(GEBISS); return CH(`Welches Gebiss passt zu einem <b>${t}</b>?`, g, GEBISS.map(x => x[1]), '', 'Zerreißen, zermahlen oder nagen?'); },
PW([
  ['Mit welchen Organen atmen Fische?', ['Kiemen'], 'Sie nehmen den im Wasser gelösten Sauerstoff auf.'],
  ['Wie heißt das Organ, mit dem ein Fisch seinen Auftrieb regelt?', ['Schwimmblase'], ''],
  ['Wie heißt die Verwandlung der Kaulquappe zum Frosch?', ['Metamorphose', 'Verwandlung'], ''],
  ['Welche Körperbedeckung haben nur Vögel?', ['Federn', 'Feder'], ''],
  ['Wie nennt man Jungvögel, die nackt und blind schlüpfen und im Nest gefüttert werden?', ['Nesthocker', 'Nesthocker'], ''],
  ['Wie heißt der Teil des Hühnereis, in dem sich der Embryo entwickelt?', ['Keimscheibe'], ''],
]),
],
2: [
() => { const [t, k, ex] = pick(TIERE2); return CH(`Zu welcher Wirbeltierklasse gehört dieses Tier: <b>${t}</b>?`, KL[k], KL, ex, 'Nicht vom Aussehen oder Lebensraum täuschen lassen – entscheidend sind Atmung, Haut und Fortpflanzung.'); },
() => { const [m, t, f] = pick(ANP); return CH(`Wozu dient beim ${t} das Merkmal <b>${m}</b>?`, f, ANP.map(x => x[2])); },
() => { const k = pick(KETTEN), i = R(1, k.length - 1), fr = KETTEN.filter(x => x !== k), pfl = fr.map(x => x[0]), top = fr.map(x => x[x.length - 1]); return CH(`Nahrungskette: ${k.map((x, j) => j === i ? '?' : x).join(' → ')}. Was gehört an die Stelle des Fragezeichens?`, k[i], i === k.length - 1 ? pfl : pfl.concat(top), `Vollständig: ${k.join(' → ')}`, 'Der Pfeil heißt „wird gefressen von“.'); },
() => { const i = R(0, FROSCH.length - 2); return CH(`Entwicklung des Frosches: Was folgt auf „${FROSCH[i]}“?`, FROSCH[i + 1], FROSCH.filter((_, j) => j !== i), `Reihenfolge: ${FROSCH.join(' → ')}`, 'Erst Hinterbeine, dann Vorderbeine, zuletzt verschwindet der Schwanz.'); },
() => { const [g, b, m] = pick(GANG); return CH(`Zu welcher Gangart gehören ${b}?`, g, GANG.map(x => x[0]), m); },
() => { const tw = pick([[25, 10, 37], [30, 15, 38], [28, 8, 39]]), [u1, u2] = [tw[1], tw[0]], kalt = pick([['Eidechse', 'wechselwarm'], ['Frosch', 'wechselwarm']]), warm = pick([['Maus', 'gleichwarm'], ['Amsel', 'gleichwarm']]);
  const q = `Messwerte: Bei ${u1} °C Umgebung hat die ${kalt[0]} ${u1 + 1} °C und die ${warm[0]} ${tw[2]} °C. Bei ${u2} °C Umgebung hat die ${kalt[0]} ${u2 + 2} °C und die ${warm[0]} ${tw[2]} °C. Welches Tier ist gleichwarm?`;
  return CH(q, warm[0], [kalt[0], 'beide', 'keines von beiden'], `Die Temperatur der ${warm[0]} bleibt gleich, die der ${kalt[0]} folgt der Umgebung.`, 'Wessen Temperatur ändert sich mit der Umgebung?'); },
],
3: [
PK([
  ['Der Urvogel Archaeopteryx hatte Federn, Flügel, Zähne, Krallen an den Flügeln und einen langen Knochenschwanz. Was zeigt das?', 'Er hat Merkmale von Kriechtieren und Vögeln – Vögel stammen von Kriechtieren ab', ['Er war ein fliegendes Säugetier', 'Vögel stammen von Fischen ab', 'Er war ein Lurch, der fliegen konnte']],
  ['Lurche brauchen zur Fortpflanzung Wasser, Kriechtiere nicht. Welches Merkmal macht Kriechtiere unabhängig vom Wasser?', 'Eier mit fester Schale und Hornschuppen gegen Austrocknung', ['Kiemen bei den Jungtieren', 'eine feuchte Haut', 'gleichwarme Körpertemperatur']],
  ['Ein Quastenflosser hatte kräftige, knochige Flossen, mit denen er sich am Grund abstützen konnte. Warum interessiert er Forscher?', 'Er zeigt, wie aus Flossen Beine werden konnten – Übergang vom Wasser an Land', ['Er ist der Vorfahre der Vögel', 'Er ist ein Säugetier', 'Er zeigt, dass Fische Lungen haben müssen']],
], 'Suche nach Mischmerkmalen zwischen zwei Klassen.'),
() => { const t0 = pick([60, 70, 80]), d1 = R(14, 22), d2 = R(5, 10), m = pick(['Watte', 'Wolle', 'Federn']);
  return T(`Modellexperiment zur Wärmedämmung: Zwei gleiche Gläser mit je ${t0} °C warmem Wasser. Glas A ist in ${m} gewickelt, Glas B nicht. Nach 20 Minuten ist A um ${d2} °C abgekühlt, B um ${d1} °C. Wie viel Grad wärmer ist A als B nach 20 Minuten?`, [NUM(d1 - d2, { u: '°C' })], `A: ${t0} − ${d2} = ${t0 - d2} °C; B: ${t0} − ${d1} = ${t0 - d1} °C<br>Unterschied: <b>${d1 - d2} °C</b>. Übertragung auf das Original: Fell, Federn und Fett halten gleichwarme Tiere warm.`, 'Rechne beide Endtemperaturen aus.'); },
() => { const k = pick(KETTEN.filter(x => x.length >= 4)), i = R(1, k.length - 2);
  return CH(`Nahrungskette: ${k.join(' → ')}. Was passiert kurzfristig, wenn viele <b>${k[i]}</b> sterben?`, `Die ${k[i - 1]} vermehrt sich stärker, und ${k[i + 1]} findet weniger Nahrung`, [`Die ${k[i - 1]} wird weniger, und ${k[i + 1]} findet mehr Nahrung`, 'Nichts, weil jedes Glied für sich lebt', `Nur ${k[0]} ist betroffen`], 'Jedes Glied hängt vom vorigen (Nahrung) und vom nächsten (Fressfeind) ab.', 'Wer wird nicht mehr gefressen? Wer hat weniger zu fressen?'); },
PK([
  ['Eine Maus braucht täglich etwa die Hälfte ihres Körpergewichts an Nahrung, eine gleich schwere Eidechse viel weniger. Warum?', 'Die gleichwarme Maus verbraucht viel Energie, um ihre Körpertemperatur zu halten', ['Die Eidechse ist größer', 'Mäuse wachsen schneller', 'Eidechsen haben einen größeren Magen']],
  ['Das Schnabeltier legt Eier. Warum gehört es trotzdem zu den Säugetieren?', 'Es hat Fell, ist gleichwarm und säugt seine Jungen', ['Weil es im Wasser lebt', 'Weil es einen Schnabel hat', 'Weil es Lunge und Kiemen hat']],
  ['Junge Hühner laufen gleich nach dem Schlüpfen mit, junge Amseln nicht. Welcher Vorteil hat der Nestflüchter am Boden?', 'Er kann vor Feinden weglaufen, weil das Nest am Boden ungeschützt ist', ['Er braucht keine Nahrung', 'Er kann früher fliegen', 'Er ist wechselwarm']],
  ['Warum frieren im Winter Frösche nicht im Freien, sondern überwintern im Schlamm am Grund?', 'Als wechselwarme Tiere würden sie erfrieren; am Gewässergrund bleibt es frostfrei', ['Weil sie dort Insekten fangen', 'Weil sie dort ihr Fell wechseln', 'Weil sie gleichwarm sind']],
], 'Verknüpfe Bau, Körpertemperatur und Lebensweise.'),
PK([
  ['Du willst im Modellexperiment zeigen, dass eine Stromlinienform den Wasserwiderstand verringert. Welcher Versuch ist richtig geplant?', 'Gleich schwere Knetfiguren (Kugel, Würfel, Fischform) gleich schnell durch Wasser ziehen und die Kraft messen', ['Eine Fischform durch Wasser und eine Kugel durch Luft ziehen', 'Unterschiedlich schwere Figuren unterschiedlich schnell ziehen', 'Nur die Fischform ziehen und schätzen']],
  ['Beim Sezieren eines Hühnereis: Was gehört zuerst ins Protokoll?', 'die Beobachtungsaufgabe: Welche Teile hat ein Ei und wozu dienen sie?', ['die Auswertung', 'das Wegwerfen der Reste', 'die Fehlerbetrachtung']],
], 'Variablenkontrolle: Nur eine Bedingung ändern, alles andere gleich lassen.'),
],
} });

/* ===================== Pubertät ===================== */
const ORG_F = [['Eierstöcke', 'bilden Eizellen und die weiblichen Geschlechtshormone'], ['Eileiter', 'leiten die Eizelle zur Gebärmutter; hier findet die Befruchtung statt'], ['Gebärmutter', 'hier kann ein Kind heranwachsen; ihre Schleimhaut wird jeden Monat neu aufgebaut'], ['Scheide (Vagina)', 'Verbindung von der Gebärmutter nach außen; Weg für das Menstruationsblut und bei der Geburt'], ['Schamlippen', 'schützen den Eingang der Scheide und die Harnröhre']];
const ORG_M = [['Hoden', 'bilden Spermienzellen und das männliche Geschlechtshormon Testosteron'], ['Nebenhoden', 'speichern die Spermienzellen, die hier reifen'], ['Spermienleiter', 'leiten die Spermienzellen zur Harn-Spermien-Röhre'], ['Prostata und Bläschendrüse', 'geben Flüssigkeit zu den Spermienzellen (es entsteht Sperma)'], ['Penis', 'enthält die Harn-Spermien-Röhre; Schwellkörper machen ihn steif'], ['Hodensack', 'hält die Hoden etwas kühler als den Körper – wichtig für die Spermienbildung']];
const VER = [['Stimmbruch', 'Jungen'], ['Bartwuchs', 'Jungen'], ['erster Samenerguss', 'Jungen'], ['breitere Schultern', 'Jungen'], ['Brustwachstum', 'Mädchen'], ['erste Menstruation', 'Mädchen'], ['breiteres Becken', 'Mädchen'], ['Wachstumsschub', 'beide'], ['Achsel- und Schamhaare', 'beide'], ['mehr Schweiß und oft Pickel', 'beide'], ['Stimmungsschwankungen', 'beide']];
const EIWEG = ['Eierstock', 'Eileiter', 'Gebärmutter', 'Scheide'];
const SPWEG = ['Hoden', 'Nebenhoden', 'Spermienleiter', 'Harn-Spermien-Röhre im Penis'];
const dat = (d, m) => `${d}.${m}.`;
const MON = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const addD = (d, m, k) => { d += k; while (d > MON[m - 1]) { d -= MON[m - 1]; m = m % 12 + 1; } return [d, m]; };

MODS.push({ id: 'pubertaet', grade: '5/6', short: 'Pubertät', title: 'Die Entwicklung des Menschen in der Pubertät', area: 'Mensch', ks: 'Die Entwicklung des Menschen in der Pubertät beschreiben', needs: ['lebewesen'],
sum: `
<h3>Was in der Pubertät passiert</h3>
<p>In der <b>Pubertät</b> wird der Körper geschlechtsreif. Sie beginnt meist zwischen 9 und 14 Jahren, bei Mädchen oft etwas früher als bei Jungen, und dauert einige Jahre. Gesteuert wird sie von <b>Hormonen</b>: Ein Teil des Gehirns gibt das Startsignal, dann bilden Eierstöcke bzw. Hoden die Geschlechtshormone (<b>Östrogen</b> bei Mädchen, <b>Testosteron</b> bei Jungen). Jeder Körper hat dabei sein eigenes Tempo – früher oder später ist beides normal.</p>
<table class="t"><tr><td><b>bei beiden</b></td><td>Wachstumsschub, Achsel- und Schamhaare, mehr Schweiß, oft Pickel, Stimmungsschwankungen, neue Gefühle</td></tr>
<tr><td><b>bei Mädchen</b></td><td>Brüste wachsen, das Becken wird breiter, erste Menstruation (Regelblutung)</td></tr>
<tr><td><b>bei Jungen</b></td><td>Stimmbruch, Bartwuchs, breitere Schultern, mehr Muskeln, erster Samenerguss</td></tr></table>
<h3>Geschlechtsorgane der Frau</h3>
<table class="t">${ORG_F.map(o => `<tr><td><b>${o[0]}</b></td><td>${o[1]}</td></tr>`).join('')}</table>
<p>Äußere Geschlechtsorgane: Die <b>Vulva</b> mit äußeren und inneren Schamlippen und dem Kitzler (Klitoris). Die inneren Geschlechtsorgane liegen geschützt im Becken.</p>
<h3>Geschlechtsorgane des Mannes</h3>
<table class="t">${ORG_M.map(o => `<tr><td><b>${o[0]}</b></td><td>${o[1]}</td></tr>`).join('')}</table>
<p>Ab der Pubertät bildet der Hoden ständig Spermienzellen. Ein <b>Samenerguss</b> kann auch nachts im Schlaf passieren (Pollution) – das ist normal.</p>
<h3>Eireifung und Menstruation</h3>
<div class="merk">In den Eierstöcken liegen von Geburt an viele unreife Eizellen. Ab der Pubertät reift etwa jeden Monat <b>eine Eizelle</b> heran. Beim <b>Eisprung</b> verlässt sie den Eierstock und wandert durch den Eileiter zur Gebärmutter. Inzwischen baut sich die <b>Gebärmutterschleimhaut</b> auf. Wird die Eizelle nicht befruchtet, wird die Schleimhaut abgestoßen und mit etwas Blut ausgeschieden: die <b>Menstruation</b> (Periode, Regelblutung), meist 3 bis 7 Tage.</div>
<p>Der <b>Menstruationszyklus</b> dauert im Mittel 28 Tage, 21 bis 35 Tage sind normal. Gerade in den ersten Jahren ist er oft unregelmäßig. <b>Zyklustag 1</b> ist der erste Tag der Blutung. Der Eisprung liegt etwa <b>14 Tage vor</b> der nächsten Blutung, bei 28 Tagen also um Tag 14.</p>
<p>Im <b>Menstruationskalender</b> markiert man die Tage der Blutung. Die <b>Zykluslänge</b> ist die Zahl der Tage vom ersten Tag einer Blutung bis zum Tag vor der nächsten. Beispiel: Blutung beginnt am 3. März und wieder am 31. März → Zykluslänge 28 Tage.</p>
<h3>Hygiene</h3>
<ul><li>Täglich waschen oder duschen; Achseln und Füße schwitzen mehr – Unterwäsche und Socken täglich wechseln.</li>
<li><b>Mädchen:</b> Binde, Tampon oder Menstruationstasse regelmäßig wechseln (Tampons spätestens nach 4 bis 6 Stunden). Den Intimbereich nur mit Wasser oder milder Waschlotion waschen, immer von vorn nach hinten.</li>
<li><b>Jungen:</b> Beim Waschen die Vorhaut vorsichtig zurückschieben und die Eichel mit Wasser reinigen; sonst sammeln sich Talg und Bakterien.</li>
<li>Gegen Pickel: Gesicht sanft waschen, nicht ausdrücken.</li></ul>
<h3>Sexuelle Selbstbestimmung</h3>
<div class="merk"><b>Mein Körper gehört mir.</b> Niemand darf dich gegen deinen Willen berühren, fotografieren oder zu etwas überreden – auch keine Bekannten. Du darfst <b>Nein</b> sagen und dich wehren. <b>Schlechte Geheimnisse</b> (die ein komisches Gefühl machen) darfst und sollst du weitererzählen. Hol dir Hilfe bei einer Vertrauensperson; anonym und kostenlos hilft die „Nummer gegen Kummer“: <b>116 111</b>.</div>
<p>Bilder in Medien und Werbung sind oft bearbeitet und zeigen kein normales Aussehen. Jeder Körper ist anders – und das ist gut so.</p>
<div class="fehl"><b>Typische Fehler:</b> Zyklustag 1 ist der erste Tag der Blutung, nicht der Tag nach der Blutung; der Eisprung liegt nicht immer genau am Tag 14; Befruchtung findet im Eileiter statt, nicht in der Gebärmutter.</div>`,
gens: {
1: [
() => { const [o, f] = pick(ORG_F); return CH(`Welche Aufgabe hat dieses Organ: <b>${o}</b>?`, f, ORG_F.map(x => x[1]).concat(ORG_M.map(x => x[1]))); },
() => { const [o, f] = pick(ORG_M); return CH(`Welche Aufgabe hat dieses Organ: <b>${o}</b>?`, f, ORG_M.map(x => x[1]).concat(ORG_F.map(x => x[1]))); },
() => { const [v, w] = pick(VER); return CH(`Bei wem tritt in der Pubertät auf: <b>${v}</b>?`, w, ['Mädchen', 'Jungen', 'beide']); },
() => { const o = pick([...ORG_F.map(x => [x[0], 'weiblich']), ...ORG_M.map(x => [x[0], 'männlich'])]); return CH(`Ist das Organ <b>${o[0]}</b> ein weibliches oder männliches Geschlechtsorgan?`, o[1], ['weiblich', 'männlich']); },
PW([
  ['Wie heißt das Organ, in dem bei der Frau die Eizellen reifen?', ['Eierstock', 'Eierstöcke'], ''],
  ['Wie heißt das Organ, in dem beim Mann die Spermienzellen gebildet werden?', ['Hoden'], ''],
  ['Wie nennt man die monatliche Regelblutung mit einem Fachwort?', ['Menstruation', 'Periode'], ''],
  ['Wie heißt das männliche Geschlechtshormon?', ['Testosteron'], ''],
  ['Wie heißt der Vorgang, bei dem die reife Eizelle den Eierstock verlässt?', ['Eisprung'], ''],
  ['Durch welches Organ wandert die Eizelle vom Eierstock zur Gebärmutter?', ['Eileiter'], ''],
]),
() => CH('Welcher Tag ist im Menstruationszyklus der Zyklustag 1?', 'der erste Tag der Blutung', ['der letzte Tag der Blutung', 'der Tag des Eisprungs', 'der erste Tag nach der Blutung'], 'Man zählt ab dem ersten Tag der Blutung.'),
],
2: [
() => { const m = R(1, 11), d = R(1, 20), L0 = R(25, 32), [d2, m2] = addD(d, m, L0); return T(`Im Menstruationskalender: Eine Blutung beginnt am ${dat(d, m)}, die nächste am ${dat(d2, m2)} Wie lang ist dieser Zyklus?`, [NUM(L0, { u: 'Tage' })], `Vom ${dat(d, m)} bis zum ${dat(d2, m2)} sind es ${L0} Tage. Die Zykluslänge ist <b>${L0} Tage</b>.`, 'Zähle die Tage vom ersten Tag der einen bis zum ersten Tag der nächsten Blutung.'); },
() => { const L0 = R(26, 33); return T(`Ein Zyklus dauert ${L0} Tage. Der Eisprung liegt etwa 14 Tage vor der nächsten Blutung. An welchem Zyklustag ungefähr?`, [NUM(L0 - 14, { l: 'Zyklustag' })], `${L0} − 14 = <b>${L0 - 14}</b>. Bei ${L0} Tagen liegt der Eisprung um Tag ${L0 - 14}.`, 'Von der Zykluslänge 14 abziehen.'); },
() => { const i = R(0, 2); return CH(`Weg der Eizelle: ${EIWEG[i]} → ?`, EIWEG[i + 1], EIWEG.filter((_, j) => j !== i + 1).concat(SPWEG.slice(0, 2)), `Eierstock → Eileiter → Gebärmutter → (bei der Menstruation mit der Schleimhaut) Scheide`); },
() => { const i = R(0, 2); return CH(`Weg der Spermienzellen: ${SPWEG[i]} → ?`, SPWEG[i + 1], SPWEG.filter((_, j) => j !== i + 1).concat(EIWEG.slice(1, 3)), `Hoden → Nebenhoden → Spermienleiter → Harn-Spermien-Röhre`); },
PK([
  ['Wie oft sollte man einen Tampon spätestens wechseln?', 'nach 4 bis 6 Stunden', ['einmal am Tag', 'nur abends', 'erst nach der Periode']],
  ['Warum soll man nach dem Sport duschen und frische Wäsche anziehen?', 'Bakterien zersetzen Schweiß – dabei entsteht unangenehmer Geruch', ['Weil Schweiß giftig ist', 'Damit die Muskeln wachsen', 'Weil Wasser Pickel verhindert']],
  ['Wie reinigen Jungen die Eichel richtig?', 'Vorhaut vorsichtig zurückschieben und mit Wasser waschen', ['gar nicht, das ist unnötig', 'mit Desinfektionsmittel', 'nur einmal in der Woche']],
], 'Hygiene verhindert Gerüche und Entzündungen.'),
() => { const L0 = R(26, 32), dm = R(4, 6); return CH(`Ein Zyklus dauert ${L0} Tage, die Blutung ${dm} Tage. Was geschieht ungefähr an Zyklustag ${L0 - 14}?`, 'Eisprung', ['Menstruation', 'Aufbau beginnt erst', 'nichts Besonderes'], `Der Eisprung liegt etwa 14 Tage vor der nächsten Blutung: ${L0} − 14 = ${L0 - 14}.`, 'Rechne von der Zykluslänge 14 Tage zurück.'); },
],
3: [
() => { const m = R(1, 9), d = R(1, 15), a = R(26, 30), b = R(27, 32), c = R(26, 31), [d2, m2] = addD(d, m, a), [d3, m3] = addD(d2, m2, b), [d4, m4] = addD(d3, m3, c), mit = round((a + b + c) / 3, 1);
  return T(`Menstruationskalender: Blutungsbeginn am ${dat(d, m)}, ${dat(d2, m2)}, ${dat(d3, m3)} und ${dat(d4, m4)} Wie lang ist ein Zyklus <b>im Mittel</b>? (auf eine Nachkommastelle)`, [ap(mit, 'Tage', 1)], `Zykluslängen: ${a}; ${b}; ${c} Tage<br>Mittel: (${a} + ${b} + ${c}) : 3 ≈ <b>${N(mit)} Tage</b>`, 'Erst die drei Zykluslängen bestimmen, dann den Mittelwert.'); },
() => { const L0 = R(26, 32), m = R(1, 11), d = R(1, 20), [d2, m2] = addD(d, m, L0 - 14 - 1); return T(`Ein Zyklus ist regelmäßig ${L0} Tage lang. Die letzte Blutung begann am ${dat(d, m)} An welchem Datum ist ungefähr der nächste Eisprung? Gib den Tag an (nur die Zahl).`, [NUM(d2, { l: 'Tag' })], `Eisprung an Zyklustag ${L0} − 14 = ${L0 - 14}.<br>Zyklustag 1 ist der ${dat(d, m)}, Zyklustag ${L0 - 14} ist ${L0 - 15} Tage später: der <b>${dat(d2, m2)}</b>`, 'Achtung: Zyklustag 1 ist schon der erste Tag. Zähle also nur (Zyklustag − 1) Tage weiter.'); },
PK([
  ['Ein Bekannter sagt: „Das bleibt unser Geheimnis, sonst bekommst du Ärger.“ Dabei hast du ein ungutes Gefühl. Was ist richtig?', 'Es ist ein schlechtes Geheimnis – du darfst und sollst es einer Vertrauensperson erzählen', ['Geheimnisse muss man immer für sich behalten', 'Nur erzählen, wenn man einen Beweis hat', 'Abwarten, ob es noch einmal passiert']],
  ['Jemand will im Chat ein Foto von dir in Unterwäsche. Was tust du?', 'Nein sagen, nichts schicken, den Chat speichern und einem Erwachsenen zeigen', ['Ein altes Foto schicken', 'Das Foto schicken, wenn die Person nett ist', 'Nichts sagen und das Gerät ausschalten']],
  ['Auf Social Media sehen alle Körper perfekt aus. Wie bewertest du das?', 'Viele Bilder sind bearbeitet oder ausgewählt – sie zeigen kein normales Aussehen', ['So müssen Körper in der Pubertät aussehen', 'Wer anders aussieht, ist krank', 'Bilder im Internet sind immer echt']],
], 'Dein Gefühl ist wichtig. Du hast das Recht, Nein zu sagen und Hilfe zu holen.'),
PK([
  ['Ein Mädchen (12) hat ihre Periode alle 24 bis 33 Tage. Ist das ein Grund zur Sorge?', 'Nein – in den ersten Jahren ist der Zyklus oft unregelmäßig; 21 bis 35 Tage gelten als normal', ['Ja, ein Zyklus muss genau 28 Tage dauern', 'Ja, sie muss sofort Medikamente nehmen', 'Nein, weil Mädchen keinen Zyklus haben']],
  ['Ein Junge (14) hat noch keinen Stimmbruch, sein Freund schon seit einem Jahr. Was stimmt?', 'Die Pubertät beginnt bei jedem zu einer anderen Zeit – beides ist normal', ['Er ist krank', 'Stimmbruch kommt immer mit 12', 'Er hat die Pubertät übersprungen']],
], 'Denke daran: Jeder Körper hat sein eigenes Tempo.'),
() => CH('Warum wird die Gebärmutterschleimhaut jeden Monat neu aufgebaut?', 'Damit sich eine befruchtete Eizelle einnisten und versorgt werden kann', ['Damit die Eizelle schneller wandert', 'Damit Spermienzellen gebildet werden', 'Damit die Periode länger dauert'], 'Ohne Befruchtung wird sie abgestoßen – das ist die Menstruation.', 'Wozu braucht ein heranwachsendes Kind die Schleimhaut?'),
],
} });

/* ===================== Samenpflanzen ===================== */
const ORGANE = [['Wurzel', 'verankert die Pflanze im Boden und nimmt Wasser und Mineralstoffe auf'], ['Sprossachse (Stängel)', 'trägt Blätter und Blüten und leitet Wasser und Nährstoffe'], ['Laubblatt', 'stellt mit Licht Traubenzucker her (Fotosynthese) und verdunstet Wasser'], ['Blüte', 'dient der Fortpflanzung'], ['Frucht', 'umhüllt die Samen und hilft bei ihrer Verbreitung']];
const BLUETE = [['Kelchblätter', 'schützen die Knospe', 'weder'], ['Kronblätter', 'locken mit Farbe und Duft Insekten an', 'weder'], ['Staubblätter', 'bilden den Pollen (Blütenstaub)', 'männlich'], ['Narbe', 'fängt den Pollen auf', 'weiblich'], ['Griffel', 'trägt die Narbe; durch ihn wächst der Pollenschlauch', 'weiblich'], ['Fruchtknoten', 'enthält die Samenanlagen; wird zur Frucht', 'weiblich']];
const BL_ORD = ['Kelchblätter', 'Kronblätter', 'Staubblätter', 'Fruchtblatt (Stempel)'];
const SPEICH = [['Kartoffel (Knolle)', 'Stärke'], ['Weizen (Korn)', 'Stärke'], ['Mais (Korn)', 'Stärke'], ['Reis (Korn)', 'Stärke'], ['Raps (Samen)', 'Fett (Öl)'], ['Sonnenblume (Kerne)', 'Fett (Öl)'], ['Walnuss', 'Fett (Öl)'], ['Sojabohne', 'Eiweiß (und Fett)'], ['Erbse', 'Eiweiß (und Stärke)'], ['Zuckerrübe', 'Zucker']];
const SPEICH_O = ['Stärke', 'Fett (Öl)', 'Eiweiß (und Fett)', 'Zucker', 'Eiweiß (und Stärke)'];
const VERBR = [['Löwenzahn (Schirmchenflieger)', 'Wind'], ['Ahorn (Propellerflügel)', 'Wind'], ['Kirsche (süßes Fruchtfleisch)', 'Tiere fressen die Frucht'], ['Klette (Widerhaken)', 'Tiere tragen sie im Fell'], ['Springkraut (platzende Kapsel)', 'die Pflanze selbst schleudert sie'], ['Kokosnuss (luftgefüllte Faserhülle)', 'Wasser']];
const UNG = [['Erdbeere', 'Ausläufer'], ['Kartoffel', 'Sprossknollen'], ['Tulpe', 'Zwiebeln'], ['Geranie', 'Stecklinge'], ['Brutblatt', 'Brutknospen am Blattrand']];
const FAM = [
  ['Kreuzblütler', '4 Kelch- und 4 Kronblätter über Kreuz, Früchte als Schoten', 'Raps, Kohl, Radieschen, Hirtentäschel'],
  ['Rosengewächse', '5 Kronblätter, viele Staubblätter', 'Apfel, Kirsche, Erdbeere, Heckenrose'],
  ['Schmetterlingsblütler', 'Blüte mit Fahne, Flügeln und Schiffchen, Früchte als Hülsen', 'Erbse, Bohne, Klee, Lupine'],
  ['Lippenblütler', 'vierkantiger Stängel, Blüte mit Ober- und Unterlippe, duften oft', 'Taubnessel, Minze, Salbei, Thymian'],
  ['Korbblütler', 'viele kleine Einzelblüten in einem Körbchen', 'Löwenzahn, Sonnenblume, Gänseblümchen'],
  ['Süßgräser', 'runder, hohler Halm mit Knoten, unscheinbare Blüten in Ähren', 'Weizen, Roggen, Mais, Wiesengräser'],
];
const PROT = [['Aufgabenstellung', 'Welche Bedingungen braucht ein Bohnensamen zum Keimen?'], ['Vorüberlegung', 'Ich vermute: Er braucht Wasser und Wärme.'], ['Materialien', '4 Schalen, Watte, 20 Bohnensamen, Wasser'], ['Durchführung', 'Je 5 Samen auf trockene bzw. feuchte Watte, warm bzw. im Kühlschrank.'], ['Beobachtung', 'Nach 5 Tagen sind nur die Samen auf feuchter Watte im Warmen gekeimt.'], ['Auswertung', 'Samen brauchen zum Keimen Wasser und Wärme.'], ['Fehlerbetrachtung', 'Ein Samen war vielleicht nicht keimfähig; mehr Samen verwenden.']];
const KEIM = [
  ['feuchte Watte, 20 °C, dunkel', true], ['feuchte Watte, 20 °C, hell', true], ['trockene Watte, 20 °C, hell', false], ['feuchte Watte, 4 °C (Kühlschrank)', false], ['Samen ganz unter abgekochtem Wasser (kein Sauerstoff), 20 °C', false], ['trockene Watte, 4 °C', false],
];

MODS.push({ id: 'samenpflanzen', grade: '5/6', short: 'Samenpflanzen', title: 'Samenpflanzen und ihre Entwicklung', area: 'Pflanzen', ks: 'Samenpflanzen und ihre Entwicklung beschreiben', needs: ['lebewesen'],
sum: `
<h3>Der Grundbauplan der Samenpflanzen</h3>
<table class="t">${ORGANE.map(o => `<tr><td><b>${o[0]}</b></td><td>${o[1]}</td></tr>`).join('')}</table>
<p>Wurzel, Sprossachse und Blätter sind die <b>Grundorgane</b>. Blüten, Früchte und Samen dienen der Fortpflanzung. Manche Organe sind umgebildet: Die Kartoffelknolle ist eine verdickte Sprossachse unter der Erde, die Möhre eine verdickte Wurzel (Speicherorgane).</p>
<h3>Wie eine Pflanze lebt</h3>
<div class="merk"><b>Stoffaufnahme:</b> Wasser und Mineralstoffe über die Wurzel, Kohlenstoffdioxid aus der Luft über die Blätter.<br><b>Stoffumwandlung:</b> In den grünen Blättern entsteht mit Hilfe von Licht Traubenzucker (Fotosynthese). Daraus baut die Pflanze Stärke, Fett und Eiweiß auf.<br><b>Stoffabgabe:</b> Sauerstoff und Wasserdampf gehen über die Blätter in die Luft.</div>
<p>Zum Wachsen braucht eine Pflanze Licht, Wasser, Mineralstoffe, Wärme und Luft.</p>
<h3>Der Blütenbau</h3>
<p>Von außen nach innen: <b>Kelchblätter → Kronblätter → Staubblätter → Fruchtblatt (Stempel)</b>.</p>
<table class="t">${BLUETE.map(b => `<tr><td><b>${b[0]}</b></td><td>${b[1]}</td><td>${b[2] === 'weder' ? '' : b[2]}</td></tr>`).join('')}</table>
<p>Ein Staubblatt besteht aus Staubfaden und Staubbeutel (mit Pollen). Narbe, Griffel und Fruchtknoten bilden zusammen den <b>Stempel</b>. Blüten mit Staub- und Fruchtblättern heißen <b>Zwitterblüten</b>. Ein <b>Legebild</b> entsteht, wenn man die Blütenteile vorsichtig abzupft und von außen nach innen aufklebt.</p>
<h3>Bestäubung und Befruchtung</h3>
<div class="merk"><b>Bestäubung</b> = Pollen gelangt auf die Narbe.<br><b>Befruchtung</b> = Aus dem Pollenkorn wächst ein Pollenschlauch durch den Griffel zur Samenanlage; die Spermazelle verschmilzt mit der Eizelle.<br>Danach wird aus der <b>Samenanlage der Samen</b> und aus dem <b>Fruchtknoten die Frucht</b>.</div>
<table class="t"><tr><td><b>Insektenbestäubung</b></td><td>bunte, duftende Blüten mit Nektar, klebriger Pollen (Kirsche, Löwenzahn, Raps)</td></tr>
<tr><td><b>Windbestäubung</b></td><td>unscheinbare Blüten ohne Duft, sehr viel leichter Pollen, große Narben (Gräser, Hasel, Birke) – Auslöser von Heuschnupfen</td></tr></table>
<p><b>Selbstbestäubung:</b> Pollen derselben Blüte oder Pflanze. <b>Fremdbestäubung:</b> Pollen einer anderen Pflanze derselben Art – das bringt mehr Vielfalt. Ohne Bienen, Hummeln und andere Insekten tragen viele Obstbäume kaum Früchte.</p>
<h3>Früchte und die Verbreitung der Samen</h3>
<table class="t">${VERBR.map(v => `<tr><td>${v[0]}</td><td>${v[1]}</td></tr>`).join('')}</table>
<h3>Samen und Keimung</h3>
<p>Ein eingeweichter <b>Bohnensamen</b> zeigt: außen die <b>Samenschale</b>, innen zwei dicke <b>Keimblätter</b> (Nährstoffvorrat, vor allem Stärke) und den <b>Keimling</b> mit Keimwurzel, Keimstängel und ersten Laubblättern. Bei der Keimung wächst zuerst die Keimwurzel nach unten.</p>
<div class="merk">Zum <b>Keimen</b> brauchen Samen <b>Wasser, Wärme</b> (passende Temperatur) und <b>Sauerstoff</b> (Luft). Licht brauchen die meisten Samen dafür nicht – erst der Keimling braucht Licht zum Wachsen, denn sein Vorrat aus den Keimblättern geht zu Ende.</div>
<p>Im Experiment ändert man immer <b>nur eine Bedingung</b> und lässt alle anderen gleich. Die Schale mit allen Bedingungen heißt <b>Kontrollansatz</b>.</p>
<h3>Ungeschlechtliche Fortpflanzung</h3>
<p>Viele Pflanzen vermehren sich auch <b>ohne Blüten</b>: Erdbeeren durch Ausläufer, Kartoffeln durch Sprossknollen, Tulpen durch Zwiebeln, Geranien durch Stecklinge. Die Nachkommen haben genau dieselben Erbanlagen wie die Mutterpflanze. Bei der <b>geschlechtlichen</b> Fortpflanzung (Blüte, Samen) mischen sich die Erbanlagen von zwei Eltern – die Nachkommen sind verschieden.</p>
<h3>Kulturpflanzen und Speicherstoffe</h3>
<table class="t">${SPEICH.map(s => `<tr><td>${s[0]}</td><td>${s[1]}</td></tr>`).join('')}</table>
<p>Kulturpflanzen liefern Nahrung und <b>nachwachsende Rohstoffe</b>: Rapsöl wird zu Biodiesel, Mais zu Biogas, aus Flachs und Hanf entstehen Fasern, aus Holz Möbel und Papier.</p>
<h3>Nachweis von Stärke und Fett</h3>
<div class="merk"><b>Stärkenachweis:</b> Einige Tropfen <b>Iod-Kaliumiodid-Lösung</b> auf das Lebensmittel; ist Stärke vorhanden, färbt es sich <b>blauviolett bis schwarz</b>. (Die Lösung selbst ist gelbbraun.)<br><b>Fettfleckprobe:</b> Das Lebensmittel auf Papier reiben. Ein <b>durchscheinender Fleck, der nach dem Trocknen bleibt</b>, zeigt Fett. Ein Wasserfleck verschwindet beim Trocknen.</div>
<h3>Das Protokollschema</h3>
<table class="t">${PROT.map(p => `<tr><td><b>${p[0]}</b></td><td>${p[1]}</td></tr>`).join('')}</table>
<h3>Pflanzen bestimmen und ordnen</h3>
<table class="t"><tr><td><b>Familie</b></td><td><b>Merkmale</b></td><td><b>Beispiele</b></td></tr>${FAM.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td><td>${f[2]}</td></tr>`).join('')}</table>
<p>Ein <b>Bestimmungsschlüssel</b> stellt Ja-Nein-Fragen zu Merkmalen („Ist der Stängel vierkantig?“), bis nur noch eine Pflanze übrig bleibt. Auch Apps helfen, ersetzen aber nicht den genauen Blick.</p>
<h3>Landwirtschaft und Nachhaltigkeit</h3>
<p>Pflanzenschutzmittel schützen die Ernte vor Schädlingen und Unkräutern, können aber auch nützliche Insekten wie Bienen schädigen. Große Felder mit nur einer Pflanzenart (Monokulturen) bieten Tieren wenig Lebensraum. Blühstreifen, Hecken und Fruchtwechsel helfen der Artenvielfalt.</p>
<div class="fehl"><b>Typische Fehler:</b> Bestäubung und Befruchtung verwechseln; „Samen brauchen zum Keimen Licht“; die Frucht entsteht aus dem Fruchtknoten, nicht aus der ganzen Blüte; Iod-Lösung zeigt Stärke, nicht Zucker.</div>`,
gens: {
1: [
() => { const [o, f] = pick(ORGANE); return CH(`Welche Aufgabe hat das Pflanzenorgan <b>${o}</b>?`, f, ORGANE.map(x => x[1])); },
() => { const [b, f] = pick(BLUETE); return CH(`Welche Aufgabe hat dieser Blütenteil: <b>${b}</b>?`, f, BLUETE.map(x => x[1])); },
() => { const [p, s] = pick(SPEICH); return CH(`Welchen Speicherstoff enthält vor allem <b>${p}</b>?`, s, SPEICH_O); },
() => { const [p, v] = pick(VERBR); return CH(`Wie werden die Samen oder Früchte von <b>${p}</b> verbreitet?`, v, VERBR.map(x => x[1])); },
() => { const s = pick([['Iod-Kaliumiodid-Lösung auf eine Kartoffelscheibe', 'blauviolett bis schwarz'], ['Iod-Kaliumiodid-Lösung auf ein Stück Gurke (kaum Stärke)', 'bleibt gelbbraun']]); return CH(`Welche Farbe erwartest du? ${s[0]}`, s[1], ['blauviolett bis schwarz', 'bleibt gelbbraun', 'leuchtend grün', 'rot']); },
PW([
  ['Wie heißt der Teil der Blüte, der den Pollen auffängt?', ['Narbe'], ''],
  ['Wie heißt der Vorgang, bei dem Pollen auf die Narbe gelangt?', ['Bestäubung'], ''],
  ['Wie heißen die Blätter eines Samens, die den Nährstoffvorrat enthalten?', ['Keimblätter', 'Keimblatt'], ''],
  ['Wie heißt der männliche Blütenstaub mit Fachwort?', ['Pollen'], ''],
  ['Aus welchem Teil der Blüte entsteht die Frucht?', ['Fruchtknoten'], ''],
  ['Welcher Stoff wird mit Iod-Kaliumiodid-Lösung nachgewiesen?', ['Stärke'], ''],
]),
],
2: [
() => { const [a, ok] = pick(KEIM); return CH(`Keimungsversuch mit Bohnensamen: <b>${a}</b>. Keimen die Samen?`, ok ? 'ja' : 'nein', ['ja', 'nein'], ok ? 'Wasser, Wärme und Sauerstoff sind vorhanden. Licht ist zum Keimen nicht nötig.' : 'Es fehlt mindestens eine Bedingung: Wasser, Wärme oder Sauerstoff.', 'Samen brauchen Wasser, Wärme und Sauerstoff.'); },
() => { const i = R(0, 2); return CH(`Blütenbau von außen nach innen: ${BL_ORD[i]} → ?`, BL_ORD[i + 1], BL_ORD.filter((_, j) => j !== i + 1).concat(['Fruchtknoten', 'Samen']), BL_ORD.join(' → ')); },
() => { const ins = Math.random() < .5; return CH(`Eine Blüte ist ${ins ? 'groß, leuchtend gelb, duftet und enthält Nektar; der Pollen ist klebrig' : 'klein und grünlich, duftet nicht und bildet riesige Mengen leichten Pollen'}. Wie wird sie bestäubt?`, ins ? 'durch Insekten' : 'durch den Wind', ['durch Insekten', 'durch den Wind', 'durch Wasser', 'gar nicht'], ins ? 'Farbe, Duft und Nektar locken Insekten an.' : 'Windblüten brauchen keine Lockmittel, aber viel Pollen.'); },
() => { const [f, m, b] = pick(FAM); return CH(`Zu welcher Pflanzenfamilie gehört eine Pflanze mit diesen Merkmalen? <i>${m}</i>`, f, FAM.map(x => x[0]), `Beispiele: ${b}.`); },
() => { const p = pick([['Kartoffeln', 15, 20], ['Weizenkörner', 60, 70], ['Rapssamen', 40, 45], ['Sonnenblumenkerne', 45, 50]]), pc = R(p[1], p[2]), m = pick([200, 250, 400, 500, 1000]);
  return T(`${p[0]} enthalten etwa ${pc} % ${p[0] === 'Rapssamen' || p[0] === 'Sonnenblumenkerne' ? 'Öl' : 'Stärke'}. Wie viel Gramm sind das in ${m} g?`, [ap(m * pc / 100, 'g', 1)], `${m} g · ${pc} : 100 = <b>${N(m * pc / 100)} g</b>`, 'Prozentwert = Grundwert · Prozentsatz : 100.'); },
() => { const [p, u] = pick(UNG); return CH(`Wie vermehrt sich die <b>${p}</b> ungeschlechtlich?`, u, UNG.map(x => x[1])); },
],
3: [
() => { const pairs = [['A: feuchte Watte, warm, hell', 'B: trockene Watte, warm, hell', 'Wasser'], ['A: feuchte Watte, warm, hell', 'B: feuchte Watte, Kühlschrank, dunkel', null], ['A: feuchte Watte, warm, hell', 'B: feuchte Watte, warm, dunkel', 'Licht'], ['A: feuchte Watte, warm, hell', 'B: feuchte Watte, Kühlschrank, hell', 'Wärme']], [a, b, v] = pick(pairs);
  return CH(`Zwei Ansätze mit Bohnensamen. ${a}; ${b}. Welche Bedingung kann man mit diesem Vergleich prüfen?`, v || 'keine eindeutig – es wurden zwei Bedingungen gleichzeitig geändert', ['Wasser', 'Wärme', 'Licht', 'keine eindeutig – es wurden zwei Bedingungen gleichzeitig geändert'], v ? `Nur ${v === 'Wasser' ? 'die Feuchtigkeit' : v === 'Licht' ? 'das Licht' : 'die Temperatur'} unterscheidet sich.` : 'Temperatur und Licht sind beide verschieden – man weiß nicht, welche Bedingung wirkt.', 'Variablenkontrolle: Es darf sich nur eine Bedingung unterscheiden.'); },
() => { const st = ['Pollen gelangt auf die Narbe (Bestäubung)', 'ein Pollenschlauch wächst durch den Griffel', 'Spermazelle und Eizelle verschmelzen (Befruchtung)', 'aus der Samenanlage wird der Samen', 'aus dem Fruchtknoten wird die Frucht'], i = R(0, 3);
  return CH(`Was geschieht als Nächstes? „${st[i]}“ → ?`, st[i + 1], st.filter((_, j) => j !== i + 1), st.join(' → ')); },
PK([
  ['Ein Samen wird mit Iod-Lösung blauschwarz, auf Papier bleibt kein Fleck. Was enthält er vor allem?', 'Stärke, kaum Fett', ['Fett, keine Stärke', 'Stärke und viel Fett', 'weder Stärke noch Fett']],
  ['Ein Samen bleibt mit Iod-Lösung gelbbraun und hinterlässt auf Papier einen durchscheinenden Fleck, der nicht trocknet. Was enthält er vor allem?', 'Fett, kaum Stärke', ['Stärke, kein Fett', 'nur Wasser', 'Zucker']],
  ['Auf dem Papier entsteht ein Fleck, der nach 10 Minuten verschwunden ist. Was zeigt das?', 'Es war Wasser, kein Fett', ['Es war Fett', 'Es war Stärke', 'Die Probe ist ungültig']],
], 'Iod-Lösung: blauschwarz bei Stärke. Fettfleck: bleibt durchscheinend.'),
() => { const [n, t] = pick(PROT); return CH(`Zu welchem Teil des Protokolls gehört dieser Satz? „${t}“`, n, PROT.map(x => x[0])); },
() => { const k = [['Hat die Blüte 4 Kronblätter über Kreuz?', 'Kreuzblütler'], ['Ist der Stängel vierkantig, die Blüte zweilippig?', 'Lippenblütler'], ['Hat die Blüte Fahne, Flügel und Schiffchen?', 'Schmetterlingsblütler'], ['Sitzen viele kleine Blüten in einem Körbchen?', 'Korbblütler']], p = pick([['Taubnessel', 'Lippenblütler'], ['Raps', 'Kreuzblütler'], ['Rotklee', 'Schmetterlingsblütler'], ['Gänseblümchen', 'Korbblütler']]);
  return CH(`Bestimmungsschlüssel: ${k.map(x => x[0] + ' → ' + x[1]).join('; ')}. Wohin führt der Schlüssel bei der <b>${p[0]}</b>?`, p[1], k.map(x => x[1]), '', 'Überlege, welches Merkmal die Pflanze hat.'); },
PK([
  ['Ein Landwirt spritzt ein Insektengift auf blühenden Raps. Welche Folge ist am wahrscheinlichsten?', 'Bienen und andere Bestäuber werden geschädigt – im nächsten Jahr fehlen sie für Obst und Raps', ['Der Raps blüht länger', 'Es gibt mehr Honig', 'Nur Schädlinge sterben, sonst nichts']],
  ['Warum vermehren Gärtner Erdbeeren lieber über Ausläufer als über Samen?', 'Die Jungpflanzen haben dieselben Eigenschaften wie die gute Mutterpflanze', ['Samen keimen nie', 'Ausläufer brauchen kein Wasser', 'So entstehen mehr verschiedene Sorten']],
  ['Warum blühen auf Wiesen mit vielen Blüten mehr verschiedene Insekten?', 'Viele Insekten sind auf bestimmte Blüten als Nahrung angewiesen', ['Insekten mögen nur Gras', 'Blüten schützen vor Regen', 'Weil dort nicht gemäht wird']],
], 'Denke an die Beziehung zwischen Pflanzen und Insekten und an die Erbanlagen.'),
],
} });
}
