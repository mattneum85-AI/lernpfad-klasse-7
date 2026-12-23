// Geographie – Schuljahrgänge 7/8, Teil 1: Räumliche Ordnungssysteme, Orient, Tropen/subsaharisches Afrika
// Kompetenzschwerpunkt „Unterschiedliche Natur- und Lebensräume analysieren und erläutern“ (Fachlehrplan 2022)
{
const { R, pick, shuffle, N, A, round } = LP;
const { T, CH, WD, PK, PW, ap, oth, uniq, KLIMA, MON, kd, ktab, kmit, ksum, arid, nArid } = LP.GEO;
const MODS = LP.MODS;

/* ===================== Räumliche Ordnungssysteme ===================== */
const ORTE = [['Magdeburg', 52, 'N', 12, 'O'], ['Berlin', 53, 'N', 13, 'O'], ['London', 52, 'N', 0, ''], ['Kairo', 30, 'N', 31, 'O'], ['New York', 41, 'N', 74, 'W'], ['Rio de Janeiro', 23, 'S', 43, 'W'], ['Sydney', 34, 'S', 151, 'O'], ['Tokio', 36, 'N', 140, 'O'], ['Kapstadt', 34, 'S', 18, 'O'], ['Moskau', 56, 'N', 38, 'O'], ['Quito', 0, '', 79, 'W'], ['Mumbai', 19, 'N', 73, 'O']];
const ostr = ([n, b, bh, l, lh]) => `${b}° ${bh}`.trim() + ', ' + `${l}° ${lh}`.trim();
const ZONEN = [['Tropen', 'zwischen den Wendekreisen; ganzjährig heiß, Tageszeitenklima'], ['Subtropen', 'um die Wendekreise; heiße Sommer, milde Winter, oft trocken'], ['gemäßigte Zone', 'Mittelbreiten; deutliche Jahreszeiten'], ['kalte Zone', 'um die Polarkreise und Pole; lange, sehr kalte Winter']];
const VEG = [['tropischer Regenwald', 'Tropen, 10 bis 12 feuchte Monate'], ['Savanne', 'Tropen mit Regen- und Trockenzeit'], ['Wüste', 'Subtropen um die Wendekreise, fast kein Regen'], ['Hartlaubvegetation', 'Subtropen mit Winterregen (Mittelmeer)'], ['Laub- und Mischwald', 'gemäßigte Zone, Regen das ganze Jahr'], ['Steppe', 'gemäßigte Zone im Landesinneren, trockene Sommer'], ['Taiga (Nadelwald)', 'kalte gemäßigte Zone, lange Winter'], ['Tundra', 'kalte Zone, Dauerfrostboden, nur kurzer Sommer']];
const KULT = [['Orient', 'Islam, arabische Sprache und Schrift, Wüsten und Oasen'], ['Subsaharisches Afrika', 'südlich der Sahara; viele Völker und Sprachen, Christentum und Naturreligionen'], ['Lateinamerika', 'Spanisch und Portugiesisch, katholisches Christentum, frühere Kolonien'], ['Angloamerika', 'USA und Kanada; Englisch, Einwanderungsland, Hochtechnologie'], ['Südasien', 'Indien und Nachbarn; Hinduismus, viele Sprachen, Monsun'], ['Ostasien', 'China, Japan, Korea; chinesische Schriftzeichen, Konfuzianismus, Buddhismus'], ['Europa', 'christlich geprägt, viele Staaten und Sprachen auf engem Raum']];
const GEOF = ['Relief', 'Klima', 'Boden', 'Wasser', 'Vegetation', 'Gestein'];
const HUMF = ['Bevölkerung', 'Siedlung', 'Wirtschaft', 'Verkehr'];
const STAT = ['Magdeburg', 'Rom', 'Kairo', 'Manaus', 'Niamey', 'Moskau', 'Jakutsk', 'Mumbai', 'Utqiagvik', 'Riad', 'Kano', 'Brest', 'Murmansk'];

MODS.push({ id: 'ordnung', grade: '7/8', short: 'Ordnungssysteme', title: 'Räumliche Ordnungssysteme – Orientierung auf der Erde', area: 'Erde', ks: 'Unterschiedliche Natur- und Lebensräume analysieren und erläutern', needs: ['erde', 'europa'],
sum: `
<h3>Das Gradnetz der Erde</h3>
<p>Um jeden Ort genau anzugeben, ist die Erde mit einem gedachten <b>Gradnetz</b> überzogen:</p>
<ul><li><b>Breitenkreise</b> laufen parallel zum Äquator. Der Äquator hat 0°, die Pole 90°. Man zählt bis 90° <b>nördlicher Breite (N)</b> und bis 90° <b>südlicher Breite (S)</b>.</li>
<li><b>Längenhalbkreise (Meridiane)</b> verlaufen von Pol zu Pol. Der <b>Nullmeridian</b> geht durch Greenwich bei London. Man zählt bis 180° <b>östlicher Länge (O)</b> und bis 180° <b>westlicher Länge (W)</b>.</li></ul>
<div class="merk">Eine Ortsangabe nennt immer zuerst die <b>Breite</b>, dann die <b>Länge</b>: Magdeburg liegt bei etwa <b>52° N, 12° O</b>. Merkhilfe: Breitenkreise sind „breit“ wie Gürtel um die Erde, Längenhalbkreise „lang“ von Pol zu Pol.</div>
<p>Ein Breitengrad entspricht in Nord-Süd-Richtung etwa <b>111 km</b>. Digitale Globen und Kartendienste zeigen die Koordinaten jedes angeklickten Punktes an.</p>
<h3>Beleuchtungszonen</h3>
<p>Weil die Erdachse um 23,5° geneigt ist, steht die Sonne nur zwischen den <b>Wendekreisen</b> (23,5° N und 23,5° S) irgendwann im Jahr mittags senkrecht im <b>Zenit</b>: am 21. Juni über dem nördlichen Wendekreis, am 21. Dezember über dem südlichen, im März und September über dem Äquator. Jenseits der <b>Polarkreise</b> (66,5° N und S) gibt es <b>Polartag</b> (die Sonne geht nicht unter) und <b>Polarnacht</b> (sie geht nicht auf).</p>
<table class="t"><tr><td><b>Beleuchtungszone</b></td><td><b>Lage</b></td><td><b>Merkmal</b></td></tr>
<tr><td>Tropen</td><td>zwischen den Wendekreisen</td><td>Sonne steht zweimal im Jahr im Zenit, Tag und Nacht fast gleich lang</td></tr>
<tr><td>Mittelbreiten</td><td>zwischen Wende- und Polarkreis</td><td>Jahreszeiten, Tageslänge schwankt</td></tr>
<tr><td>Polarzonen</td><td>jenseits der Polarkreise</td><td>Polartag und Polarnacht</td></tr></table>
<p>Am Tag der Tagundnachtgleiche (21. März, 23. September) gilt für die Höhe der Mittagssonne: <b>Mittagshöhe = 90° − geographische Breite</b>. In Magdeburg (52° N) steht die Sonne dann mittags 38° hoch.</p>
<h3>Zeitzonen</h3>
<div class="merk">Die Erde dreht sich in 24 Stunden um 360°, also in einer Stunde um <b>15°</b>. Darum ist die Erde in <b>24 Zeitzonen</b> geteilt. Je weiter ein Ort im <b>Osten</b> liegt, desto <b>später</b> ist es dort (die Sonne geht früher auf); im Westen ist es früher.</div>
<p>Bezugspunkt ist die Weltzeit <b>UTC</b> am Nullmeridian. Deutschland hat die <b>Mitteleuropäische Zeit (MEZ = UTC + 1)</b>, im Sommer die Sommerzeit (MESZ = UTC + 2). Viele Zeitzonengrenzen folgen Landesgrenzen. Am 180. Längengrad liegt ungefähr die <b>Datumsgrenze</b>: Wer sie nach Westen überquert, springt einen Tag vor.</p>
<div class="bsp">Beispiel: In Berlin (UTC + 1) ist es 12 Uhr. In New York (UTC − 5) ist es 6 Stunden früher, also 6 Uhr. In Tokio (UTC + 9) ist es 8 Stunden später, also 20 Uhr.</div>
<h3>Klima- und Vegetationszonen der Erde</h3>
<p>Weil die Sonne unterschiedlich steil einstrahlt, bilden sich vom Äquator zu den Polen <b>Klimazonen</b>. Ihnen entsprechen <b>Vegetationszonen</b>:</p>
<table class="t"><tr><td><b>Klimazone</b></td><td><b>Merkmal</b></td></tr>${ZONEN.map(([z, m]) => `<tr><td>${z}</td><td>${m}</td></tr>`).join('')}</table>
<table class="t"><tr><td><b>Vegetationszone</b></td><td><b>wo?</b></td></tr>${VEG.map(([z, m]) => `<tr><td>${z}</td><td>${m}</td></tr>`).join('')}</table>
<h3>Klimadiagramme auswerten</h3>
<p>Im Klimadiagramm entsprechen <b>10 °C</b> auf der Temperaturachse <b>20 mm</b> auf der Niederschlagsachse. Dadurch sieht man sofort:</p>
<div class="merk">Liegt die Niederschlagssäule <b>über</b> der Temperaturkurve (Niederschlag größer als doppelte Temperatur), ist der Monat <b>humid</b> (feucht). Liegt sie <b>darunter</b>, ist der Monat <b>arid</b> (trocken) – es verdunstet mehr Wasser, als fällt.</div>
<p><b>Jahresmitteltemperatur</b> = Summe der 12 Monatstemperaturen : 12. <b>Jahresniederschlag</b> = Summe der 12 Monatswerte. <b>Temperaturschwankung</b> (Jahresamplitude) = wärmster minus kältester Monat. Mit diesen Werten und der Lage im Gradnetz ordnet man eine Station einer Klima- und Vegetationszone zu.</p>
<h3>Kulturräume</h3>
<p>Man kann die Erde auch nach <b>Kultur</b> gliedern: Gebiete mit ähnlicher Religion, Sprache, Geschichte, Lebens- und Wirtschaftsweise bilden <b>Kulturräume</b> (Kulturerdteile).</p>
<table class="t"><tr><td><b>Kulturraum</b></td><td><b>Merkmale</b></td></tr>${KULT.map(([k, m]) => `<tr><td>${k}</td><td>${m}</td></tr>`).join('')}</table>
<p>Auch in unserer Heimat gibt es kulturelle Vielfalt: Menschen verschiedener Herkunft, Religionen, Feste und Speisen. Unterschiedliche Lebensweisen zu kennen hilft, sie zu respektieren.</p>
<h3>Geofaktoren</h3>
<p>Ein Raum wird von <b>Geofaktoren</b> geprägt: natürlichen (Relief, Klima, Boden, Wasser, Vegetation, Gestein) und menschlichen (Bevölkerung, Siedlung, Wirtschaft, Verkehr). Sie hängen zusammen: Das Klima bestimmt die Vegetation, die Vegetation den Boden, Boden und Klima die Landwirtschaft. Eine <b>Kausalkette</b> zeigt solche Ursache-Folge-Beziehungen mit Pfeilen.</p>
<div class="fehl"><b>Typische Fehler:</b> Länge und Breite vertauschen (zuerst die Breite!); Zeitverschiebung in die falsche Richtung rechnen (im Osten ist es später); „arid“ heißt trocken, „humid“ feucht; die Jahresmitteltemperatur ist nicht der wärmste Monat.</div>`,
gens: {
1: [
() => { const o = pick(ORTE); return CH(`Welche Koordinaten hat <b>${o[0]}</b> ungefähr?`, ostr(o), ORTE.filter(x => x !== o).map(ostr), 'Zuerst die Breite (N/S), dann die Länge (O/W).'); },
() => { const r = pick([['Äquator', '0° Breite'], ['Nullmeridian', '0° Länge, durch Greenwich'], ['nördlicher Wendekreis', '23,5° N'], ['südlicher Polarkreis', '66,5° S'], ['Nordpol', '90° N'], ['nördlicher Polarkreis', '66,5° N'], ['südlicher Wendekreis', '23,5° S']]);
  return CH(`Wo liegt der <b>${r[0]}</b>?`, r[1], ['0° Breite', '0° Länge, durch Greenwich', '23,5° N', '23,5° S', '66,5° N', '66,5° S', '90° N', '180° Länge']); },
() => { const [z, m] = pick(ZONEN); return CH(`Welche Klimazone ist gemeint: <b>${m}</b>?`, z, ZONEN.map(x => x[0])); },
() => { const [k, m] = pick(KULT); return CH(`Welcher Kulturraum passt zu: <b>${m}</b>?`, k, KULT.map(x => x[0])); },
PW([
  ['Wie heißen die Linien, die parallel zum Äquator um die Erde laufen?', ['Breitenkreise', 'Breitenkreis'], ''],
  ['Wie heißt der Längenhalbkreis mit 0°, der durch Greenwich verläuft?', ['Nullmeridian'], ''],
  ['Wie nennt man einen Monat, in dem mehr Niederschlag fällt als verdunsten kann?', ['humid', 'feucht'], ''],
  ['Wie nennt man einen Monat, in dem mehr Wasser verdunsten könnte, als fällt?', ['arid', 'trocken'], ''],
  ['Wie heißen die Breitenkreise bei 23,5° N und 23,5° S?', ['Wendekreise', 'Wendekreis'], ''],
  ['Wie heißt der Punkt senkrecht über einem Beobachter, an dem die Sonne mittags in den Tropen stehen kann?', ['Zenit'], ''],
  ['Wie heißen natürliche und menschliche Faktoren, die einen Raum prägen?', ['Geofaktoren', 'Geofaktor'], ''],
]),
() => { const k = pick(['dreht sich in einer Stunde um', 'Zeitzonen gibt es auf der Erde']), r = k[0] === 'd' ? '15°' : '24'; return CH(k[0] === 'd' ? 'Um wie viel Grad dreht sich die Erde in einer Stunde?' : 'Wie viele Zeitzonen gibt es auf der Erde (ohne Sonderzonen)?', r, k[0] === 'd' ? ['1°', '10°', '30°', '24°'] : ['12', '36', '360', '15'], '360° : 24 h = 15° pro Stunde.'); },
],
2: [
() => { const z = pick([['New York', -5], ['Tokio', 9], ['Moskau', 3], ['Peking', 8], ['Rio de Janeiro', -3], ['Los Angeles', -8], ['Dubai', 4], ['London', 0], ['Neu-Delhi', 5.5], ['Sydney', 10]]), h = pick([8, 10, 12, 14, 16, 18]), t = ((h + z[1] - 1) % 24 + 24) % 24;
  const fmt = x => Number.isInteger(x) ? x + ' Uhr' : Math.floor(x) + ':30 Uhr';
  return T(`In Magdeburg (MEZ = UTC + 1, keine Sommerzeit) ist es <b>${h} Uhr</b>. Wie spät ist es in <b>${z[0]}</b> (UTC ${z[1] >= 0 ? '+' : '−'} ${N(Math.abs(z[1]))})? Gib die Uhrzeit in Stunden an${Number.isInteger(z[1]) ? '' : ' (halbe Stunde als ,5)'}.`, [A.num(t, { u: 'Uhr' })], `Unterschied zu Magdeburg: ${N(z[1])} − 1 = ${N(z[1] - 1)} Stunden<br>${h} ${z[1] - 1 >= 0 ? '+' : '−'} ${N(Math.abs(z[1] - 1))} = <b>${fmt(t)}</b>`, 'Erst den Unterschied zu UTC + 1 bestimmen. Osten: später, Westen: früher.'); },
() => { const l = pick([15, 30, 45, 60, 75, 90, 105, 120, 135]), w = pick([true, false]);
  return T(`Ein Ort liegt bei <b>${l}° ${w ? 'westlicher' : 'östlicher'} Länge</b>. Um wie viele Stunden weicht seine Sonnenzeit von der am Nullmeridian ab – und ist es dort früher oder später?`, [A.num(l / 15, { u: 'h' })], `${l}° : 15° = <b>${l / 15} Stunden</b>, und zwar ${w ? 'früher (Westen)' : 'später (Osten)'}.`, '15° entsprechen einer Stunde.'); },
() => { const st = pick(STAT), k = KLIMA[st], m = kmit(k);
  return T(`Berechne die <b>Jahresmitteltemperatur</b> von ${st} (auf eine Stelle nach dem Komma).${ktab(st)}`, [A.num(m, { u: '°C', tol: .051 })], `Summe: ${k.t.map(N).join(' + ')} = ${N(ksum(k.t))}<br>${N(ksum(k.t))} : 12 ≈ <b>${N(m)} °C</b>`, 'Alle 12 Werte addieren (Minusgrade abziehen), dann durch 12 teilen.'); },
() => { const st = pick(['Rom', 'Kairo', 'Niamey', 'Kano', 'Mumbai', 'Manaus', 'Magdeburg', 'Riad']), k = KLIMA[st], a = nArid(k);
  return T(`Klimadiagramm ${st}: Wie viele Monate sind <b>arid</b> (Niederschlagssäule unter der Temperaturkurve)?${ktab(st)}`, [A.num(a, { tol: 0 })], `Ein Monat ist arid, wenn der Niederschlag kleiner ist als das Doppelte der Temperatur.<br>Aride Monate: ${MON.filter((_, i) => arid(k)[i]).join(', ') || 'keine'} → <b>${a}</b>`, 'Für jeden Monat prüfen: Ist N kleiner als 2 · T?', kd(st)); },
() => { const p = pick([[52, 'Magdeburg'], [0, 'Quito (Äquator)'], [30, 'Kairo'], [60, 'Oslo'], [41, 'Rom'], [23.5, 'Assuan (am Wendekreis)']]), h = 90 - p[0];
  return T(`Wie hoch steht die Sonne am 21. März mittags in <b>${p[1]}</b> (${N(p[0])}° N)?`, [A.num(h, { u: '°' })], `Mittagshöhe = 90° − ${N(p[0])}° = <b>${N(h)}°</b>`, 'Zur Tagundnachtgleiche gilt: Mittagshöhe = 90° − Breite.'); },
PK([
  ['Warum gibt es nördlich des Polarkreises im Sommer die Mitternachtssonne?', 'Die Nordhalbkugel ist der Sonne zugeneigt; das Polargebiet dreht sich den ganzen Tag im Licht', ['Weil die Sonne dort heller ist', 'Weil sich die Erde im Sommer nicht dreht', 'Weil dort der Mond die Sonne spiegelt']],
  ['Warum steht die Sonne in Deutschland nie im Zenit?', 'Deutschland liegt nördlich des nördlichen Wendekreises', ['Weil in Deutschland oft Wolken sind', 'Weil Deutschland westlich von Greenwich liegt', 'Weil die Erde sich zu schnell dreht']],
  ['Warum folgen Zeitzonengrenzen oft Landesgrenzen statt genau den Längengraden?', 'Damit in einem Land oder Bundesstaat dieselbe Uhrzeit gilt', ['Weil Längengrade nicht gerade sind', 'Weil die Sonne über Grenzen springt', 'Weil Länder eigene Sonnen haben']],
], 'Denke an die schräge Erdachse und die Erddrehung.'),
],
3: [
() => { const st = pick(['Manaus', 'Kairo', 'Rom', 'Jakutsk', 'Niamey', 'Magdeburg', 'Utqiagvik', 'Mumbai']), k = KLIMA[st];
  return CH('Ordne die Station einer <b>Vegetationszone</b> zu.', k.veg, ['tropischer Regenwald', 'Wüste', 'Hartlaubvegetation', 'Taiga (Nadelwald)', 'Laub- und Mischwald', 'Tundra und Kältewüste', 'Dornsavanne', 'Monsunwald'].filter(v => v !== k.veg), `Es ist ${st} (${k.land}), ${k.zone}. ${nArid(k)} aride Monate, Jahresmittel ${N(kmit(k))} °C, ${ksum(k.n)} mm.`, 'Wie warm ist es, wie viele Monate sind feucht?', kd(st, { anon: 'Z' })); },
() => { const z = pick([['Tokio', 9, 'New York', -5], ['Berlin', 1, 'Los Angeles', -8], ['Sydney', 10, 'London', 0], ['Moskau', 3, 'Rio de Janeiro', -3]]), ab = R(8, 20), dur = R(9, 14), an = ((ab + dur + z[3] - z[1]) % 24 + 24) % 24;
  return T(`Ein Flugzeug startet um <b>${ab} Uhr</b> Ortszeit in ${z[0]} (UTC ${z[1] >= 0 ? '+' : '−'} ${Math.abs(z[1])}) und fliegt <b>${dur} Stunden</b> nach ${z[2]} (UTC ${z[3] >= 0 ? '+' : '−'} ${Math.abs(z[3])}). Um wie viel Uhr Ortszeit landet es?`, [A.num(an, { u: 'Uhr' })], `Ankunft in ${z[0]}-Zeit: ${ab} + ${dur} = ${ab + dur} Uhr<br>Zeitunterschied: ${z[3]} − ${z[1]} = ${z[3] - z[1]} h<br>${ab + dur} ${z[3] - z[1] >= 0 ? '+' : '−'} ${Math.abs(z[3] - z[1])} = <b>${an} Uhr</b> (über 24 hinaus: 24 abziehen; unter 0: 24 addieren)`, 'Erst die Flugzeit addieren, dann in die Zeitzone des Zielortes umrechnen.'); },
() => { const [a, b] = shuffle(['Mumbai', 'Kairo', 'Manaus', 'Jakutsk']).slice(0, 2), ka = KLIMA[a], kb = KLIMA[b], ja = Math.max(...ka.t) - Math.min(...ka.t), jb = Math.max(...kb.t) - Math.min(...kb.t);
  return CH(`Vergleiche ${a} und ${b}: Welche Station hat die <b>größere Temperaturschwankung</b> im Jahr?`, ja > jb ? a : b, [a, b, 'beide gleich'], `${a}: ${N(ja)} °C, ${b}: ${N(jb)} °C. In den Tropen ist die Schwankung klein (Tageszeitenklima), im Inneren großer Kontinente sehr groß.`, 'Wärmster minus kältester Monat.', kd(a) + kd(b)); },
PK([
  ['Erstelle eine Kausalkette: Regenwald wird gerodet → … Was folgt als Nächstes?', 'Der ungeschützte Boden wird vom Starkregen abgespült (Bodenerosion)', ['Es wächst sofort neuer Regenwald', 'Der Boden wird fruchtbarer', 'Es regnet weniger am selben Tag']],
  ['Kausalkette: Viele Ziegen weiden in der Dornsavanne → Pflanzen werden abgefressen → … Was folgt?', 'Der Boden liegt frei, Wind trägt ihn ab; die Wüste breitet sich aus (Desertifikation)', ['Es wachsen mehr Bäume', 'Der Grundwasserspiegel steigt', 'Die Ziegen werden immer dicker']],
  ['Welche Kette ist richtig?', 'Klima → Vegetation → Boden → Landwirtschaft', ['Landwirtschaft → Klima → Gestein → Relief', 'Boden → Klima → Sonne', 'Vegetation → Erdrotation → Klima']],
], 'Ursache → Folge → Folge der Folge.'),
() => { const o = pick(ORTE.filter(x => x[1] > 0)), d = o[1] * 111;
  return T(`Wie weit ist <b>${o[0]}</b> (${o[1]}° ${o[2]}) ungefähr vom Äquator entfernt? Ein Breitengrad entspricht etwa 111 km.`, [A.num(d, { u: 'km', tol: 120 })], `${o[1]} · 111 km ≈ <b>${N(d)} km</b>`, 'Breite mal 111 km.'); },
],
} });

/* ===================== Trocken- und Konfliktraum Orient ===================== */
const WUE = [['Sandwüste (Erg)', 'Dünenmeere aus Sand'], ['Kieswüste (Serir)', 'weite Ebenen aus Kies und Geröll'], ['Felswüste (Hamada)', 'kahle Felsflächen und Gesteinsschutt'], ['Salzwüste', 'Salzkrusten ausgetrockneter Seen']];
const OASE = [['Grundwasseroase', 'Brunnen erreichen das Grundwasser'], ['Flussoase', 'ein Fluss aus feuchteren Gebieten durchquert die Wüste, z. B. der Nil'], ['Quelloase', 'Wasser tritt an einer Quelle von selbst an die Oberfläche'], ['Foggara-Oase', 'unterirdische Stollen leiten Grundwasser vom Gebirgsrand zur Oase']];
const ASS = [['Strom aus Wasserkraft', 1], ['ganzjährige Bewässerung, mehrere Ernten im Jahr', 1], ['Schutz vor verheerenden Nilhochwassern', 1], ['mehr Ackerland durch Bewässerung', 1], ['kein fruchtbarer Nilschlamm mehr, teurer Kunstdünger nötig', 0], ['Versalzung der Böden durch Bewässerung', 0], ['das Nildelta wird vom Meer abgetragen', 0], ['große Verdunstungsverluste im Nassersee', 0], ['Umsiedlung der Nubier', 0]];
const ORL = ['Saudi-Arabien', 'Irak', 'Iran', 'Kuwait', 'Vereinigte Arabische Emirate', 'Katar'];

MODS.push({ id: 'orient', grade: '7/8', short: 'Orient', title: 'Trocken- und Konfliktraum Orient', area: 'Orient', ks: 'Unterschiedliche Natur- und Lebensräume analysieren und erläutern', needs: ['ordnung'],
sum: `
<h3>Der Orient im Überblick</h3>
<p>Der <b>Orient</b> reicht von Marokko in Nordafrika über die Arabische Halbinsel bis nach Iran und Afghanistan. Er wird durch den <b>Islam</b>, die arabische (in Iran persische, in der Türkei türkische) Sprache und eine lange Stadtkultur geprägt. Der größte Teil ist <b>Trockenraum</b>: Hier liegen die Sahara, die größte Trockenwüste der Erde, und die Wüsten Arabiens. Gleichzeitig lagern hier die größten Erdölvorräte der Welt.</p>
<h3>Wüsten: Entstehung und Formen</h3>
<p>Die meisten Wüsten liegen an den <b>Wendekreisen</b>: Dort sinkt Luft ab, erwärmt sich und wird trockener, Wolken lösen sich auf (<b>Wendekreiswüsten</b>, z. B. Sahara). Andere Wüsten entstehen fern vom Meer (<b>Binnenwüsten</b>), im Regenschatten von Gebirgen oder an Küsten mit kalter Meeresströmung (<b>Küstenwüsten</b>).</p>
<table class="t"><tr><td><b>Wüstenart</b></td><td><b>Aussehen</b></td></tr>${WUE.map(([w, a]) => `<tr><td>${w}</td><td>${a}</td></tr>`).join('')}</table>
<p>Nur etwa ein Fünftel der Sahara ist Sandwüste. Am Tag wird es über 40 °C heiß, nachts kann es frieren. Diese großen Temperaturunterschiede lassen Gestein zerspringen (<b>Temperaturverwitterung</b>). Selten fällt Starkregen; dann füllen sich ausgetrocknete Flusstäler, die <b>Wadis</b>, für kurze Zeit.</p>
<div class="merk"><b>arid</b> = trocken (Verdunstung größer als Niederschlag), <b>humid</b> = feucht. In einer Wüste sind alle oder fast alle Monate arid.</div>
<h3>Leben und Wirtschaften in Trockenräumen</h3>
<p>Eine <b>Oase</b> ist eine Insel des Lebens in der Wüste, möglich durch Wasser:</p>
<table class="t"><tr><td><b>Oasentyp</b></td><td><b>Wasserquelle</b></td></tr>${OASE.map(([o, w]) => `<tr><td>${o}</td><td>${w}</td></tr>`).join('')}</table>
<p>In Oasen wird im <b>Stockwerkanbau</b> gewirtschaftet: oben Dattelpalmen, darunter Obstbäume (Feigen, Granatäpfel), am Boden Gemüse und Getreide – die Palmen spenden Schatten und mindern die Verdunstung. Früher zogen <b>Nomaden</b> (z. B. Beduinen, Tuareg) mit ihren Herden von Weide zu Weide; heute sind viele sesshaft geworden.</p>
<p><b>Bewässerung</b>: Furchenbewässerung (einfach, aber viel Verdunstung), Tropfbewässerung (Wasser direkt an die Wurzel, sparsam), Kreisberegnung mit <b>fossilem Grundwasser</b>, das sich vor Jahrtausenden gebildet hat und nicht nachfließt (z. B. in Saudi-Arabien und Libyen). Gefahr: Wird zu viel bewässert und schlecht entwässert, steigen Salze im Boden auf – <b>Versalzung</b> macht Felder unfruchtbar.</p>
<h3>Wirtschafts- und Machtfaktor Wasser</h3>
<p>Wasser ist im Orient knapp und wird zum <b>Machtfaktor</b>: Wer am Oberlauf eines Flusses sitzt, kann den Nachbarn am Unterlauf das Wasser abgraben. Beispiele: Am <b>Nil</b> baut Äthiopien einen riesigen Staudamm, Ägypten fürchtet um sein Wasser. An <b>Euphrat und Tigris</b> stauen türkische Dämme Wasser, das Syrien und Irak fehlt. Auch am Jordan gibt es Streit. Lösungen: Verträge über Wassermengen, sparsame Bewässerung, Wiederverwendung von Abwasser und <b>Meerwasserentsalzung</b> (braucht viel Energie).</p>
<h3>Wirtschafts- und Machtfaktor Erdöl und Erdgas</h3>
<p>Erdöl entstand vor Millionen Jahren aus abgestorbenem Plankton, das am Meeresgrund unter Luftabschluss von Schlamm bedeckt und durch Druck und Wärme umgewandelt wurde. Rund um den <b>Persischen Golf</b> liegen fast die Hälfte der bekannten Erdölreserven der Welt (Saudi-Arabien, Iran, Irak, Kuwait, Vereinigte Arabische Emirate, Katar). Die Länder schlossen sich 1960 zur <b>OPEC</b> zusammen, um gemeinsam Fördermengen und Preise zu beeinflussen. Öl wird über <b>Pipelines</b> und mit <b>Tankern</b> transportiert, viele durch die enge Straße von Hormus.</p>
<p>Öl brachte Reichtum: moderne Städte, Straßen, Flughäfen. Weil die Vorräte endlich sind und die Welt auf erneuerbare Energien umsteigt, versuchen Staaten wie die <b>Vereinigten Arabischen Emirate</b> (Dubai) ihre Wirtschaft zu verbreitern (<b>Diversifizierung</b>): Handel, Tourismus, Finanzen, Solarstrom. Wer viel Öl hat, hat politischen Einfluss – Streit um Öl hat auch zu Kriegen beigetragen.</p>
<h3>Ägypten – eine Raumanalyse</h3>
<p>Ägypten ist ein Wüstenland, aber rund 110 Millionen Menschen leben dort – fast alle im schmalen <b>Niltal</b> und im <b>Nildelta</b>, auf nur etwa 5 % der Landesfläche. Der Nil ist ein <b>Fremdlingsfluss</b>: Er bekommt sein Wasser aus regenreichen Gebieten Ostafrikas und durchfließt die Wüste, ohne Zuflüsse. Früher überschwemmte er jedes Jahr das Tal und brachte fruchtbaren Schlamm.</p>
<p>1971 wurde der <b>Assuan-Hochdamm</b> fertig, dahinter liegt der Nassersee:</p>
<table class="t"><tr><td><b>Vorteile</b></td><td><b>Nachteile</b></td></tr>${[0, 1, 2, 3, 4].map(i => `<tr><td>${ASS.filter(x => x[1])[i] ? ASS.filter(x => x[1])[i][0] : ''}</td><td>${ASS.filter(x => !x[1])[i] ? ASS.filter(x => !x[1])[i][0] : ''}</td></tr>`).join('')}</table>
<p>Weitere Merkmale: die Megastadt <b>Kairo</b>, der <b>Suezkanal</b> (seit 1869, kürzester Seeweg zwischen Europa und Asien, wichtige Einnahmequelle), Tourismus zu Pyramiden und ans Rote Meer, ein schnelles Bevölkerungswachstum. Auf <b>Satellitenbildern</b> erkennt man das grüne Band des Niltals und das Delta scharf abgegrenzt von der gelbbraunen Wüste.</p>
<h3>Desertifikation</h3>
<p><b>Desertifikation</b> heißt: Wüstenähnliche Verhältnisse breiten sich durch den Menschen aus – durch Überweidung, Abholzen für Brennholz, zu intensiven Ackerbau und falsche Bewässerung, verstärkt durch Dürren. Gegenmaßnahmen: Bäume pflanzen, Steinwälle gegen Abfluss, weniger Tiere, sparsame Bewässerung.</p>
<div class="fehl"><b>Typische Fehler:</b> Wüsten sind nicht überall Sand – die meisten sind Kies- und Felswüsten; Wüsten sind nachts nicht heiß; Versalzung entsteht durch Bewässerung, nicht durch Meerwasser; der Assuan-Damm hat nicht nur Vorteile.</div>`,
gens: {
1: [
() => { const [w, a] = pick(WUE); return CH(`Welche Wüstenart ist gemeint: <b>${a}</b>?`, w, WUE.map(x => x[0])); },
() => { const [o, w] = pick(OASE); return CH(`Welcher Oasentyp: <b>${w}</b>?`, o, OASE.map(x => x[0])); },
() => { const r = pick(ORL); return CH('Welches Land liegt am Persischen Golf und fördert viel Erdöl?', r, ['Marokko', 'Ägypten', 'Tunesien', 'Jordanien', 'Libanon'], 'Rund um den Persischen Golf liegen fast die Hälfte der bekannten Erdölreserven.'); },
PW([
  ['Wie heißt ein Fluss, der aus einem feuchten Gebiet kommt und eine Wüste durchfließt, ohne Zuflüsse?', ['Fremdlingsfluss'], 'Zum Beispiel der Nil.'],
  ['Wie heißt eine bewohnte, grüne Stelle mit Wasser in der Wüste?', ['Oase'], ''],
  ['Wie heißt ein meist ausgetrocknetes Flusstal in der Wüste?', ['Wadi'], ''],
  ['Wie heißt die Ausbreitung wüstenähnlicher Verhältnisse durch den Menschen?', ['Desertifikation'], ''],
  ['Wie heißt der Zusammenschluss Erdöl exportierender Länder von 1960?', ['OPEC'], ''],
  ['Wie heißt der Kanal in Ägypten, der Mittelmeer und Rotes Meer verbindet?', ['Suezkanal', 'Sueskanal'], ''],
  ['Wie heißen Menschen, die mit ihren Herden von Weide zu Weide ziehen?', ['Nomaden', 'Nomade'], ''],
]),
() => { const [v, p] = pick(ASS); return CH(`Assuan-Hochdamm: Ist „<b>${v}</b>“ ein Vorteil oder ein Nachteil?`, p ? 'Vorteil' : 'Nachteil', ['Vorteil', 'Nachteil']); },
],
2: [
PK([
  ['Warum liegen viele große Wüsten an den Wendekreisen?', 'Dort sinkt Luft ab, erwärmt sich und wird trockener; Wolken lösen sich auf', ['Dort ist die Sonne am weitesten weg', 'Dort gibt es keine Flüsse', 'Dort weht nie Wind']],
  ['Warum schwanken die Temperaturen in der Wüste zwischen Tag und Nacht so stark?', 'Ohne Wolken und Wasserdampf strahlt der Boden nachts die Wärme ungehindert ab', ['Weil der Sand nachts nass wird', 'Weil der Mond kalt ist', 'Weil nachts Wind vom Meer kommt']],
  ['Warum wird in Oasen im Stockwerkanbau gewirtschaftet?', 'Die Dattelpalmen spenden Schatten, das mindert Verdunstung; der knappe Platz wird mehrfach genutzt', ['Weil Palmen sonst umfallen', 'Weil Gemüse Licht nicht verträgt', 'Damit Kamele nicht an die Früchte kommen']],
  ['Warum ist Tropfbewässerung besser als Furchenbewässerung?', 'Das Wasser kommt direkt an die Wurzeln; es verdunstet und versickert weniger, und es versalzt weniger', ['Weil sie schneller viel Wasser bringt', 'Weil sie ohne Rohre auskommt', 'Weil sie die Felder überflutet']],
  ['Warum ist fossiles Grundwasser in Saudi-Arabien kein dauerhafter Vorrat?', 'Es bildete sich vor Jahrtausenden in feuchteren Zeiten und fließt heute kaum nach', ['Weil es verschmutzt ist', 'Weil es salzig ist', 'Weil es im Winter gefriert']],
], 'Denke an Sonne, Luft und Wasser.'),
() => { const st = pick(['Kairo', 'Riad']), k = KLIMA[st], s = ksum(k.n);
  return T(`Berechne den Jahresniederschlag von ${st}. Wie viele Monate sind arid?${ktab(st)}`, [A.num(s, { u: 'mm', l: 'Jahresniederschlag' }), A.num(nArid(k), { l: 'aride Monate' })], `Summe: <b>${s} mm</b>; arid sind <b>${nArid(k)}</b> Monate – eine Wüste.`, 'Arid: Niederschlag kleiner als 2 · Temperatur.', kd(st)); },
() => { const [v, p] = pick(ASS.filter(x => !x[1])), ex = { 'kein fruchtbarer Nilschlamm mehr, teurer Kunstdünger nötig': 'Der Schlamm bleibt im Nassersee hängen.', 'Versalzung der Böden durch Bewässerung': 'Ohne Überschwemmung werden Salze nicht mehr ausgespült.', 'das Nildelta wird vom Meer abgetragen': 'Es fehlt der Schlamm, der das Delta früher aufbaute.', 'große Verdunstungsverluste im Nassersee': 'Der flache, riesige See liegt in der heißen Wüste.', 'Umsiedlung der Nubier': 'Ihre Dörfer gingen im Stausee unter.' }[v];
  return CH(`Warum ist „${v}“ eine Folge des Assuan-Hochdamms?`, ex, Object.values({ a: 'Der Schlamm bleibt im Nassersee hängen.', b: 'Ohne Überschwemmung werden Salze nicht mehr ausgespült.', c: 'Es fehlt der Schlamm, der das Delta früher aufbaute.', d: 'Der flache, riesige See liegt in der heißen Wüste.', e: 'Ihre Dörfer gingen im Stausee unter.' })); },
() => { const e = R(80, 120), f = R(4, 6); return T(`In Ägypten leben etwa <b>${e} Millionen</b> Menschen. Rund <b>95 %</b> davon wohnen im Niltal und Delta, die nur etwa <b>${f} %</b> der Landesfläche von 1 000 000 km² ausmachen. Wie viele Menschen leben dort je km² (gerundet)?`, [A.num(Math.round(e * 950000 / (f * 10000)), { u: 'EW/km²', tol: 2 })], `Menschen: 0,95 · ${e} Mio. = ${N(e * .95)} Mio.<br>Fläche: ${f} % von 1 000 000 km² = ${N(f * 10000)} km²<br>${N(e * 950000)} : ${N(f * 10000)} ≈ <b>${N(Math.round(e * 950000 / (f * 10000)))} EW/km²</b>`, 'Erst Einwohner und Fläche des Niltals ausrechnen, dann teilen.'); },
PK([
  ['Warum ist Wasser am Nil ein Machtfaktor?', 'Wer am Oberlauf staut (z. B. Äthiopien), bestimmt, wie viel Wasser am Unterlauf (Ägypten) ankommt', ['Weil der Nil sehr salzig ist', 'Weil der Nil nach Süden fließt', 'Weil Wasser teurer als Öl ist']],
  ['Warum versuchen die Vereinigten Arabischen Emirate, ihre Wirtschaft zu verbreitern?', 'Erdöl ist endlich und wird künftig weniger gebraucht; Tourismus, Handel und Finanzen sollen es ersetzen', ['Weil sie kein Öl haben', 'Weil Tourismus verboten ist', 'Weil sie zu wenig Sonne haben']],
  ['Warum ist Meerwasserentsalzung keine einfache Lösung?', 'Sie braucht viel Energie, ist teuer, und die salzige Restlauge belastet das Meer', ['Weil Meerwasser süß ist', 'Weil es zu wenig Meer gibt', 'Weil sie verboten ist']],
], 'Wer hat das Wasser oder Öl, wer braucht es?'),
],
3: [
() => { const fl = pick([15, 20, 25, 30]), vd = pick([2, 2.5, 3]), j = R(1, 3) * 10; return T(`Der Nassersee hat eine Fläche von etwa <b>${N(fl * 200)} km²</b>. Im Jahr verdunsten dort etwa <b>${N(vd)} m</b> Wasserhöhe. Wie viele Milliarden m³ Wasser gehen jährlich verloren? (1 km² = 1 000 000 m²)`, [A.num(round(fl * 200 * vd / 1000, 1), { u: 'Mrd. m³', tol: .06 })], `${N(fl * 200)} km² = ${N(fl * 200 * 1e6)} m²<br>${N(fl * 200 * 1e6)} m² · ${N(vd)} m = ${N(fl * 200 * vd * 1e6)} m³ = <b>${N(round(fl * 200 * vd / 1000, 1))} Mrd. m³</b>`, 'Volumen = Fläche · Höhe. Einheiten beachten.'); },
PK([
  ['Ein Bauer in einer Flussoase bewässert seine Felder jahrelang reichlich, ohne Entwässerungsgräben. Was passiert?', 'Der Grundwasserspiegel steigt, Wasser verdunstet an der Oberfläche, Salze reichern sich an – der Boden versalzt', ['Der Boden wird immer fruchtbarer', 'Das Wasser wird süßer', 'Die Wüste wird zu Regenwald']],
  ['Saudi-Arabien baute in der Wüste Weizen mit Kreisberegnung an und stoppte das später. Warum?', 'Das fossile Grundwasser wurde zu schnell verbraucht; Weizen zu importieren ist günstiger und schont das Wasser', ['Weil der Weizen zu süß war', 'Weil es zu viel regnete', 'Weil die Kreise zu groß waren']],
  ['Ägypten importiert heute viel Getreide, obwohl das Niltal fruchtbar ist. Warum?', 'Die Bevölkerung wächst schnell, die nutzbare Fläche ist begrenzt und wird zum Teil bebaut', ['Weil Ägypter kein Getreide mögen', 'Weil der Nil kein Wasser mehr führt', 'Weil Getreide in Ägypten verboten ist']],
  ['Welches Argument spricht am stärksten für einen Wasservertrag zwischen Äthiopien und Ägypten?', 'Beide brauchen den Nil; ein Vertrag regelt die Füllung des Staudamms und schützt vor Konflikten', ['Äthiopien braucht kein Wasser', 'Ägypten kann den Damm abreißen', 'Verträge sind unnötig, weil es genug Wasser gibt']],
], 'Folgen über mehrere Schritte durchdenken.'),
() => { const r = pick([['Kairo', 'Niltal mit Delta: grünes Band in gelbbrauner Wüste'], ['Dubai', 'künstliche Inseln in Palmenform vor einer Küstenstadt'], ['Saudi-Arabien', 'grüne Kreise mitten in der Sandwüste']]);
  return CH(`Ein Satellitenbild zeigt <b>${r[1]}</b>. Was ist dargestellt?`, r[0] === 'Kairo' ? 'Bewässerungsland am Nil, umgeben von Wüste' : r[0] === 'Dubai' ? 'Landgewinnung für Tourismus und Wohnen am Persischen Golf' : 'Felder mit Kreisberegnung aus Grundwasser', ['Bewässerungsland am Nil, umgeben von Wüste', 'Landgewinnung für Tourismus und Wohnen am Persischen Golf', 'Felder mit Kreisberegnung aus Grundwasser', 'Regenwald am Äquator'], 'Satellitenbilder lesen: Farben deuten (Grün = Pflanzen, Gelbbraun = Wüste, Blau = Wasser), Formen erkennen, Lage bestimmen.'); },
() => CH('Ordne diese Station zu.', 'Wüste der Subtropen, z. B. Sahara', ['tropischer Regenwald', 'Mittelmeerklima', 'Monsunklima'], 'Es ist Kairo: das ganze Jahr arid, heiße Sommer, milde Winter.', 'Wie viele Monate sind feucht?', kd('Kairo', { anon: 'K' })),
],
} });

/* ===================== Tropen / subsaharisches Afrika ===================== */
const SAV = [['tropischer Regenwald', '10–12'], ['Feuchtsavanne', '7–9'], ['Trockensavanne', '5–6'], ['Dornsavanne', '2–4'], ['Wüste', '0–1']];
const savOf = h => h >= 10 ? 0 : h >= 7 ? 1 : h >= 5 ? 2 : h >= 2 ? 3 : 4;
const STW = [['Urwaldriesen', 'bis 60 m, ragen über das Kronendach hinaus'], ['Kronendach', 'geschlossenes Blätterdach in etwa 30 bis 40 m Höhe'], ['Baumschicht unter dem Kronendach', 'junge Bäume und Palmen, wenig Licht'], ['Strauch- und Krautschicht', 'am dunklen Boden, nur 1 bis 2 % des Lichts']];
const EL = [['niedriges Einkommen je Einwohner', 1], ['hoher Anteil der Arbeitskräfte in der Landwirtschaft', 1], ['hohes Bevölkerungswachstum', 1], ['hohe Kindersterblichkeit', 1], ['viele Menschen können nicht lesen und schreiben', 1], ['geringe Lebenserwartung', 1], ['hoher Anteil der Industrie und Dienstleistungen', 0], ['sehr gute Gesundheitsversorgung für alle', 0], ['hohes Einkommen je Einwohner', 0]];
const MONO = [['Côte d’Ivoire (Elfenbeinküste)', 'Kakao'], ['Sambia', 'Kupfer'], ['Nigeria', 'Erdöl'], ['Äthiopien', 'Kaffee'], ['Botswana', 'Diamanten']];
const AFR = [['Kilimandscharo', 'höchster Berg Afrikas (5 895 m), ein Vulkan in Tansania'], ['Kongo', 'wasserreichster Fluss Afrikas, durchfließt den Regenwald'], ['Viktoriasee', 'größter See Afrikas'], ['Ostafrikanischer Grabenbruch', 'Bruchzone, in der Afrika auseinanderreißt, mit Seen und Vulkanen'], ['Sahel', 'Übergangszone zwischen Sahara und Savanne, von Dürren bedroht'], ['Niger', 'großer Fluss in Westafrika, macht einen Bogen durch den Sahel']];

MODS.push({ id: 'tropen', grade: '7/8', short: 'Tropen/Afrika', title: 'Tropen und subsaharisches Afrika', area: 'Afrika', ks: 'Unterschiedliche Natur- und Lebensräume analysieren und erläutern', needs: ['ordnung'],
sum: `
<h3>Räumlicher Überblick</h3>
<p>Afrika südlich der Sahara (<b>subsaharisches Afrika</b>) liegt größtenteils in den <b>Tropen</b>. Das Relief besteht aus großen Becken (z. B. Kongobecken) und Schwellen. Im Osten zieht sich der <b>Ostafrikanische Grabenbruch</b> durch den Kontinent – hier reißt die Erdkruste auseinander, es gibt Vulkane wie den <b>Kilimandscharo</b> (5 895 m) und große Seen wie den <b>Viktoriasee</b>. Wichtige Flüsse sind Kongo, Niger, Nil und Sambesi (mit den Victoriafällen). Afrika hat über 50 Staaten und sehr viele Völker und Sprachen; die meisten Grenzen zogen Kolonialmächte.</p>
<h3>Klima der Tropen</h3>
<p>In den Tropen ist es das ganze Jahr warm (Monatsmittel über 18 °C). Die Temperatur schwankt im Laufe eines Tages stärker als im Laufe des Jahres: <b>Tageszeitenklima</b>. Entscheidend für das Leben ist der <b>Niederschlag</b>.</p>
<div class="merk"><b>Passatkreislauf:</b> Wo die Sonne im Zenit steht, erhitzt sich die Luft stark und <b>steigt auf</b> (Tiefdruck, <b>innertropische Konvergenzzone</b>). Beim Aufsteigen kühlt sie ab, es bilden sich Gewitterwolken: <b>Zenitalregen</b>. In der Höhe strömt die Luft zu den Wendekreisen, <b>sinkt ab</b>, wird trocken (Hochdruck, Wüsten) und strömt am Boden als <b>Passat</b> zum Äquator zurück.</div>
<p>Die Zone der Zenitalregen <b>wandert mit dem Sonnenstand</b> nach Norden und Süden. Am Äquator regnet es darum fast immer (zwei Regenzeiten), zu den Wendekreisen hin wird die Regenzeit immer kürzer: <b>wechselfeuchte Tropen</b>.</p>
<h3>Wechselfeuchte Tropen: die Savannen</h3>
<table class="t"><tr><td><b>Vegetationszone</b></td><td><b>humide Monate (ungefähr)</b></td></tr>${SAV.map(([z, m]) => `<tr><td>${z}</td><td>${m}</td></tr>`).join('')}</table>
<p>In der <b>Feuchtsavanne</b> wachsen hohes Gras und Wälder an Flüssen, in der <b>Trockensavanne</b> Gras und vereinzelt Bäume wie der Affenbrotbaum, in der <b>Dornsavanne</b> niedrige Gräser und Dornsträucher. Bauern bauen in der Regenzeit Hirse, Mais, Erdnüsse und Baumwolle an; im trockenen Norden leben Hirtennomaden. Im <b>Sahel</b> am Südrand der Sahara bedrohen Dürren und <b>Desertifikation</b> (Überweidung, Brennholzeinschlag, Brunnen ziehen zu viele Tiere an) die Menschen. Gegenmaßnahmen: Bäume pflanzen, Steinreihen gegen Abfluss („Zaï“-Pflanzlöcher), angepasste Herdengrößen.</p>
<h3>Immerfeuchte Tropen: der Regenwald</h3>
<p>Der <b>tropische Regenwald</b> wächst bei 10 bis 12 humiden Monaten (Amazonien, Kongobecken, Südostasien). Er ist der artenreichste Lebensraum der Erde und im <b>Stockwerkbau</b> gegliedert:</p>
<table class="t"><tr><td><b>Stockwerk</b></td><td><b>Merkmal</b></td></tr>${STW.map(([s, m]) => `<tr><td>${s}</td><td>${m}</td></tr>`).join('')}</table>
<div class="merk"><b>Kurzgeschlossener Nährstoffkreislauf:</b> Der Boden ist alt, tief verwittert und <b>nährstoffarm</b>. Fast alle Nährstoffe stecken in den Pflanzen. Abgestorbene Blätter werden bei Hitze und Feuchtigkeit schnell zersetzt, und die Nährstoffe werden über Pilze an den Wurzeln sofort wieder aufgenommen. Wird der Wald gerodet, spült der Regen die wenigen Nährstoffe weg.</div>
<p>Nutzung: Traditionell betreiben Kleinbauern <b>Wanderfeldbau</b> mit <b>Brandrodung</b>: Ein Stück Wald wird abgebrannt, die Asche düngt den Boden für zwei bis drei Jahre, dann zieht man weiter, und der Wald wächst über viele Jahre nach. Das ist nur bei wenigen Menschen nachhaltig. Heute zerstören vor allem Holzeinschlag, Rinderweiden, Soja- und Palmölplantagen, Bergbau und Straßenbau große Flächen. Folgen: Bodenerosion, Verlust von Arten, Freisetzung von Kohlenstoffdioxid (Klimawandel), weniger Niederschlag. Schutz: Schutzgebiete, Rechte für indigene Völker, zertifiziertes Holz, Agroforstwirtschaft, weniger Palmöl und Fleisch im Konsum.</p>
<h3>Entwicklungsländer</h3>
<p>Viele Länder des subsaharischen Afrikas gelten als <b>Entwicklungsländer</b>. Typische Merkmale:</p>
<ul><li>niedriges Einkommen je Einwohner, viele Menschen leben in Armut</li><li>hoher Anteil der Beschäftigten in der Landwirtschaft, oft <b>Subsistenzwirtschaft</b> (man baut für den eigenen Bedarf an)</li><li>hohes Bevölkerungswachstum, hohe Kindersterblichkeit, geringere Lebenserwartung</li><li>Mängel bei Bildung, Gesundheit, Wasser- und Stromversorgung</li></ul>
<p>Viele Länder exportieren vor allem einen Rohstoff oder ein Agrarprodukt: <b>Monowirtschaft</b> (z. B. Kakao aus Côte d’Ivoire, Kupfer aus Sambia, Erdöl aus Nigeria). Fällt der Weltmarktpreis, fehlt dem ganzen Land Geld. Oft wird der Rohstoff im Ausland verarbeitet, und der Gewinn entsteht dort.</p>
<p><b>Entwicklungszusammenarbeit</b> soll Hilfe zur Selbsthilfe sein: Brunnen und Schulen gemeinsam mit den Menschen vor Ort, Kleinkredite, faire Preise (<b>Fairer Handel</b>), Weiterverarbeitung im eigenen Land. Statistiken (Einkommen, Lebenserwartung, Schulbesuch) und Karikaturen helfen, Armut und Hunger zu verstehen – dabei immer fragen: Wer hat sie gemacht, was soll gezeigt werden?</p>
<div class="fehl"><b>Typische Fehler:</b> Afrika ist kein Land, sondern ein Kontinent mit über 50 Staaten; Regenwaldboden ist nicht fruchtbar; in der Savanne regnet es nicht das ganze Jahr; Monowirtschaft heißt nicht „ein Feld“, sondern Abhängigkeit von einem Exportprodukt.</div>`,
gens: {
1: [
() => { const [z, m] = pick(SAV); return CH(`Welche Vegetationszone hat etwa <b>${m}</b> humide Monate?`, z, SAV.map(x => x[0])); },
() => { const [s, m] = pick(STW); return CH(`Welches Stockwerk des Regenwalds: <b>${m}</b>?`, s, STW.map(x => x[0])); },
() => { const [v, p] = pick(EL); return CH(`Ist „<b>${v}</b>“ ein typisches Merkmal eines Entwicklungslandes?`, p ? 'ja' : 'nein', ['ja', 'nein']); },
() => { const [a, b] = pick(AFR); return CH(`Was ist gemeint: <b>${b}</b>?`, a, AFR.map(x => x[0])); },
PW([
  ['Wie heißen die beständigen Winde, die von den Wendekreisen zum Äquator wehen?', ['Passat', 'Passate'], ''],
  ['Wie heißt der Regen, der fällt, wenn die Sonne im Zenit steht und Luft stark aufsteigt?', ['Zenitalregen'], ''],
  ['Wie heißt eine Wirtschaftsweise, bei der man nur für den eigenen Bedarf anbaut?', ['Subsistenzwirtschaft'], ''],
  ['Wie heißt die Abhängigkeit eines Landes von einem einzigen Exportprodukt?', ['Monowirtschaft'], ''],
  ['Wie heißt das Abbrennen von Wald, um Ackerland zu gewinnen?', ['Brandrodung'], ''],
  ['Wie heißt der höchste Berg Afrikas?', ['Kilimandscharo', 'Kilimanjaro'], ''],
]),
() => { const [l, p] = pick(MONO); return CH(`Von welchem Exportprodukt ist <b>${l}</b> besonders abhängig?`, p, MONO.map(x => x[1])); },
],
2: [
() => { const st = pick(['Manaus', 'Kano', 'Niamey']), k = KLIMA[st], h = 12 - nArid(k), z = SAV[savOf(h)][0];
  return CH(`Bestimme die humiden Monate und ordne die Station einer Vegetationszone zu.`, z, SAV.map(x => x[0]), `${h} humide Monate → ${z}. Es ist ${st}.`, 'Humid: Niederschlagssäule über der Temperaturkurve.', kd(st, { anon: 'T' })); },
PK([
  ['Warum regnet es am Äquator fast jeden Nachmittag?', 'Die Sonne steht hoch, die feuchte Luft erhitzt sich, steigt auf, kühlt ab und bildet Gewitterwolken', ['Weil dort der Passat Regen vom Meer bringt', 'Weil dort die Luft absinkt', 'Weil dort Berge sind']],
  ['Warum gibt es in der Savanne Regen- und Trockenzeiten?', 'Die Zone der Zenitalregen wandert mit dem Sonnenstand; nur wenn sie über der Savanne steht, regnet es', ['Weil der Monsun nur im Winter weht', 'Weil die Savanne im Gebirge liegt', 'Weil es dort Jahreszeiten wie bei uns gibt']],
  ['Warum ist der Regenwaldboden trotz üppiger Pflanzen nährstoffarm?', 'Die Nährstoffe stecken in den Pflanzen und werden sofort wieder aufgenommen; der alte Boden ist ausgewaschen', ['Weil dort kein Laub fällt', 'Weil es zu kalt ist', 'Weil Tiere den Boden fressen']],
  ['Warum war Wanderfeldbau früher nachhaltig?', 'Wenige Menschen nutzten kleine Flächen kurz, und der Wald hatte viele Jahre Zeit nachzuwachsen', ['Weil man Kunstdünger verwendete', 'Weil der Boden immer fruchtbar blieb', 'Weil keine Bäume gefällt wurden']],
], 'Denke an Sonnenstand, Passatkreislauf und Nährstoffkreislauf.'),
() => { const h = R(0, 12); return CH(`Eine Station in den Tropen hat <b>${h}</b> humide Monate. Welche Vegetation ist zu erwarten?`, SAV[savOf(h)][0], SAV.map(x => x[0]), 'Regenwald 10–12, Feuchtsavanne 7–9, Trockensavanne 5–6, Dornsavanne 2–4, Wüste 0–1 (ungefähr).'); },
() => { const p = pick([['Kakao', 2.5, 3.5], ['Kupfer', 8, 10], ['Kaffee', 3, 5]]), m = R(1, 4) * 100000, a = pick([.6, .7, .8]), d = round(m * p[1] * (1 - a), 0);
  return T(`Ein Land exportiert jährlich ${N(m)} t ${p[0]}. Der Preis fällt um ${N(Math.round((1 - a) * 100))} % von ${N(p[1])} Tausend € auf ${N(round(p[1] * a, 2))} Tausend € je Tonne. Wie viele Millionen € Einnahmen fehlen dem Land?`, [A.num(round(m * p[1] * (1 - a) / 1000, 1), { u: 'Mio. €', tol: .06 })], `Vorher: ${N(m)} · ${N(p[1])} = ${N(m * p[1])} Tausend €<br>Nachher: ${N(m)} · ${N(round(p[1] * a, 2))} = ${N(round(m * p[1] * a, 1))} Tausend €<br>Verlust: ${N(d)} Tausend € = <b>${N(round(d / 1000, 1))} Mio. €</b>`, 'Einnahmen = Menge · Preis. Vorher minus nachher.'); },
() => { const r = pick([['Aufstieg der Luft am Äquator', 'Zenitalregen'], ['Absinken der Luft an den Wendekreisen', 'Trockenheit, Wüsten'], ['bodennaher Rückstrom zum Äquator', 'Passat']]);
  return CH(`Passatkreislauf: Wozu führt das <b>${r[0]}</b>?`, r[1], ['Zenitalregen', 'Trockenheit, Wüsten', 'Passat', 'Monsunregen', 'Schneefall']); },
],
3: [
PK([
  ['In Indonesien wird Regenwald für Palmölplantagen gerodet. Welche Folge ist global am bedeutsamsten?', 'Kohlenstoff aus Wald und Torfboden wird als CO₂ frei und verstärkt den Klimawandel; Arten wie der Orang-Utan verlieren ihren Lebensraum', ['Palmöl wird teurer', 'Es regnet mehr', 'Der Boden wird fruchtbarer']],
  ['Ein Brunnen wird in der Dornsavanne gebohrt. Warum kann das die Desertifikation verstärken?', 'Viele Herden sammeln sich am Brunnen; rundherum wird die Vegetation abgefressen und zertrampelt', ['Weil Brunnenwasser giftig ist', 'Weil der Brunnen Regen verhindert', 'Weil Brunnen Sand fördern']],
  ['Côte d’Ivoire exportiert Kakaobohnen, die Schokolade wird in Europa hergestellt. Was ist das Problem?', 'Der größte Gewinn entsteht bei der Verarbeitung im Ausland; das Land bleibt vom Rohstoffpreis abhängig', ['Kakao wächst in Europa besser', 'Schokolade ist ungesund', 'Kakaobauern verdienen zu viel']],
  ['Welches Entwicklungsprojekt ist am ehesten „Hilfe zur Selbsthilfe“?', 'Dorfbewohner lernen, Brunnen selbst zu warten, und gründen eine Kooperative für Saatgut', ['Lebensmittel werden jedes Jahr kostenlos geschickt', 'Ein ausländisches Unternehmen baut eine Fabrik ohne einheimische Arbeitskräfte', 'Altkleider werden in großen Mengen verkauft']],
], 'Bewerte Folgen für Menschen, Umwelt und Wirtschaft.'),
() => { const [a, b] = shuffle(['Manaus', 'Kano', 'Niamey']).slice(0, 2), ha = 12 - nArid(KLIMA[a]), hb = 12 - nArid(KLIMA[b]);
  return CH(`Vergleiche die beiden Stationen: Welche liegt näher am Äquator?`, ha > hb ? `Station 1 (${a})` : `Station 2 (${b})`, [`Station 1 (${a})`, `Station 2 (${b})`], `Je näher am Äquator, desto länger die Regenzeit. ${a}: ${ha} humide Monate, ${b}: ${hb}.`, 'Wo regnet es länger?', kd(a, { anon: '1' }) + kd(b, { anon: '2' })); },
() => { const g = R(20, 35) / 10, j = pick([10, 20, 25, 30]), f = Math.pow(1 + g / 100, j);
  return T(`Ein Land hat 20 Millionen Einwohner und ein Bevölkerungswachstum von ${N(g)} % pro Jahr. Wie viele Millionen Einwohner hat es nach ${j} Jahren, wenn das so bleibt? (eine Stelle nach dem Komma)`, [A.num(round(20 * f, 1), { u: 'Mio.', tol: .15 })], `20 · ${N(1 + g / 100)}<sup>${j}</sup> ≈ <b>${N(round(20 * f, 1))} Mio.</b>`, 'Jedes Jahr mit 1 + Wachstum (als Dezimalzahl) multiplizieren.'); },
() => { const st = pick(['Manaus', 'Kano', 'Niamey']), k = KLIMA[st], m = kmit(k), am = Math.max(...k.t) - Math.min(...k.t);
  return T(`Werte das Klimadiagramm von ${st} aus: Jahresmitteltemperatur (eine Stelle nach dem Komma) und Temperaturschwankung.${ktab(st)}`, [A.num(m, { u: '°C', tol: .051, l: 'Jahresmittel' }), A.num(am, { u: '°C', l: 'Schwankung' })], `Jahresmittel: ${N(ksum(k.t))} : 12 ≈ <b>${N(m)} °C</b><br>Schwankung: ${Math.max(...k.t)} − ${Math.min(...k.t)} = <b>${am} °C</b> – typisch für die Tropen: kleine Jahresschwankung.`, 'Summe durch 12; wärmster minus kältester Monat.'); },
],
} });
}
