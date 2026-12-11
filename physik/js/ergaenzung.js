// Physik – Ergänzungen nach dem Abgleich mit dem Fachlehrplan (Stand 01.08.2022)
// Fügt fehlende Inhalte ins Merkwissen ein und hängt passende Aufgaben an die Module an.
{
const { R, pick, shuffle, N, A, round, PF } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const ap = (v, u, d = 1, l) => A.num(round(v, d), { u, tol: .51 * 10 ** -d, ...(l ? { l } : {}) });
const CH = (right, wrong) => { const o = shuffle([right, ...wrong]); return A.ch(o, o.indexOf(right)); };
const KAT = (right, all) => A.ch(all, all.indexOf(right));
const g = 9.81;
const mod = id => LP.MODS.find(m => m.id === id);
// Text an das Ende eines Abschnitts anhängen
const dazu = (id, h, html) => {
  const m = mod(id), k = `<h3>${h}</h3>`, i = m ? m.sum.indexOf(k) : -1;
  if (i < 0) { console.error('Ergänzung: Abschnitt fehlt', id, h); return; }
  let e = m.sum.indexOf('<h3>', i + k.length); if (e < 0) e = m.sum.indexOf('<div class="fehl">'); if (e < 0) e = m.sum.length;
  m.sum = m.sum.slice(0, e) + html + '\n' + m.sum.slice(e);
};
// neuen Abschnitt vor einem anderen Abschnitt einfügen
const neu = (id, vor, html) => {
  const m = mod(id), e = m ? m.sum.indexOf(`<h3>${vor}</h3>`) : -1;
  if (e < 0) { console.error('Ergänzung: Abschnitt fehlt', id, vor); return; }
  m.sum = m.sum.slice(0, e) + html + '\n' + m.sum.slice(e);
};
const auf = (id, add) => { const m = mod(id); if (m) for (const l of [1, 2, 3]) m.gens[l].push(...(add[l] || [])); };

/* ===================== Klasse 6 ===================== */

/* ---- Größen und Messen ---- */
const MGER = [['die Dicke einer Münze', 'Messschieber'], ['die Länge eines Fußballfeldes', 'Maßband'], ['die Länge eines Bleistifts', 'Lineal'], ['die Zeit für einen 50-m-Lauf', 'Stoppuhr'], ['die Masse eines Briefs', 'Briefwaage']];
const PLAUS = [['Ein Schüler gibt die Länge seines Klassenzimmers mit 85 m an.', 0, 'Klassenzimmer sind etwa 8 bis 10 m lang – vermutlich ein Komma- oder Einheitenfehler.'], ['Ein Apfel hat eine Masse von 150 g.', 1, 'Ein mittelgroßer Apfel wiegt etwa 100 bis 200 g.'], ['Ein Schulbus fährt in der Stadt mit 300 km/h.', 0, 'Das ist so schnell wie ein ICE – in der Stadt sind 50 km/h erlaubt.'], ['Ein Kind läuft 100 m in 15 s.', 1, 'Das ist ein realistischer Wert für Schülerinnen und Schüler.'], ['Eine volle 1,5-l-Wasserflasche hat eine Masse von 15 kg.', 0, '1,5 l Wasser haben etwa 1,5 kg – vermutlich ein Kommafehler.'], ['Ein Blatt Papier ist 0,1 mm dick.', 1, 'Ein Stapel aus 500 Blatt ist etwa 5 cm hoch, also 0,1 mm pro Blatt.']];
auf('messen', {
  1: [() => { const [w, r] = pick(MGER); return T(`Mit welchem Messgerät misst man ${w} am besten?`, KAT(r, MGER.map(x => x[1])), `Für ${w} eignet sich <b>${r === 'Maßband' ? 'ein Maßband' : r === 'Lineal' ? 'ein Lineal' : r === 'Messschieber' ? 'ein Messschieber' : 'eine ' + r}</b>.`, 'Das Messgerät muss zur Größe und zur nötigen Genauigkeit passen.'); }],
  2: [() => { const [s, ok, w] = pick(PLAUS); return T(`Ist dieser Messwert plausibel? ${s}`, KAT(ok ? 'plausibel' : 'nicht plausibel', ['plausibel', 'nicht plausibel']), `<b>${ok ? 'Plausibel' : 'Nicht plausibel'}.</b> ${w}`, 'Vergleiche mit Dingen, die du aus dem Alltag kennst.'); }],
});

/* ---- Strahlenoptik ---- */
dazu('optik', 'Licht breitet sich geradlinig aus', `<p><b>Natürliche Lichtquellen</b> gibt es ohne den Menschen (Sonne, Blitz, Glühwürmchen), <b>künstliche</b> hat der Mensch geschaffen (Lampe, Kerze, Bildschirm). <b>Im Straßenverkehr:</b> Helle Kleidung und Reflektoren werfen viel Scheinwerferlicht zurück. Ein Autofahrer sieht eine dunkel gekleidete Person nachts erst aus etwa 25 m, mit Reflektoren schon aus über 100 m.</p>`);
dazu('optik', 'Reflexion', `<p><b>Ebener Spiegel:</b> Das Spiegelbild ist gleich groß, aufrecht und vorn-hinten vertauscht. Es scheint genauso weit hinter dem Spiegel zu stehen wie der Gegenstand davor. Man kann es nicht auf einem Schirm auffangen: Es ist ein <b>virtuelles Bild</b>.</p>
<p><b>Hohlspiegel</b> (nach innen gewölbt) sammeln paralleles Licht im Brennpunkt. Umgekehrt wird Licht einer Lampe im Brennpunkt parallel zurückgeworfen (Scheinwerfer, Taschenlampe). Nah vor dem Hohlspiegel sieht man sich vergrößert (Kosmetikspiegel). <b>Wölbspiegel</b> (nach außen gewölbt) zeigen einen großen Ausschnitt verkleinert (Verkehrsspiegel an Ausfahrten).</p>`);
const LQ = [['die Sonne', 'natürliche Lichtquelle'], ['ein Glühwürmchen', 'natürliche Lichtquelle'], ['ein Blitz', 'natürliche Lichtquelle'], ['eine Taschenlampe', 'künstliche Lichtquelle'], ['eine Kerze', 'künstliche Lichtquelle'], ['ein Handy-Bildschirm', 'künstliche Lichtquelle'], ['der Mond', 'beleuchteter Körper'], ['ein Fahrradreflektor', 'beleuchteter Körper'], ['eine weiße Hauswand', 'beleuchteter Körper']];
const LQK = ['natürliche Lichtquelle', 'künstliche Lichtquelle', 'beleuchteter Körper'];
auf('optik', {
  1: [
    () => { const [x, r] = pick(LQ); return T(`Ordne zu: Was ist ${x}?`, KAT(r, LQK), `${x[0].toUpperCase() + x.slice(1)} ist ${r === 'beleuchteter Körper' ? 'ein' : 'eine'} <b>${r}</b>.`, 'Leuchtet es selbst? Hat der Mensch es gemacht?'); },
    () => { const d = R(5, 40) / 10; return T(`Du stehst ${N(d)} m vor einem ebenen Spiegel. Wie weit ist dein Spiegelbild von dir entfernt?`, [ap(2 * d, 'm', 1)], `Das Spiegelbild scheint genauso weit hinter dem Spiegel zu stehen wie du davor: ${N(d)} m + ${N(d)} m = <b>${N(2 * d)} m</b>.`, 'Abstand vor dem Spiegel = Abstand des Bildes hinter dem Spiegel.'); },
  ],
  2: [
    () => T('Zwei Lampen beleuchten einen Ball. Wie heißt der Bereich hinter dem Ball, in den nur eine der beiden Lampen Licht schickt?', CH('Halbschatten', ['Kernschatten', 'Schlagschatten', 'Lichtkegel']), 'Kommt von einer Lampe noch Licht an, ist es <b>Halbschatten</b>. Kommt von keiner Lampe Licht an, ist es Kernschatten.', 'Wie viele Lampen leuchten in diesen Bereich?'),
    () => T('In einem Scheinwerfer sitzt die Lampe vor einem Hohlspiegel. Wo genau muss sie sitzen, damit ein paralleles Lichtbündel herauskommt?', CH('im Brennpunkt des Hohlspiegels', ['direkt auf der Spiegelfläche', 'möglichst weit vor dem Spiegel', 'hinter dem Spiegel']), 'Licht aus dem <b>Brennpunkt</b> wird vom Hohlspiegel parallel zurückgeworfen – umgekehrt wie bei parallelem Licht, das im Brennpunkt gesammelt wird.', 'Denke an den Weg des Lichts rückwärts.'),
    () => T('Nachts fährt ein Auto mit Abblendlicht. Wen erkennt der Fahrer am frühesten?', CH('ein Kind mit Reflektorweste', ['ein Kind in heller Kleidung', 'ein Kind in dunkler Kleidung', 'alle gleich früh']), 'Reflektoren werfen das Scheinwerferlicht gezielt zurück: über 100 m statt etwa 25 m bei dunkler Kleidung. Helle Kleidung liegt dazwischen. Darum: <b>Reflektoren tragen</b>.', 'Was wirft am meisten Licht zurück?'),
    () => T('An einer unübersichtlichen Ausfahrt hängt ein nach außen gewölbter Spiegel. Warum nimmt man keinen ebenen Spiegel?', CH('Der Wölbspiegel zeigt einen viel größeren Ausschnitt der Straße.', ['Der Wölbspiegel vergrößert die Autos.', 'Der Wölbspiegel ist billiger.', 'Der Wölbspiegel leuchtet selbst.']), 'Ein <b>Wölbspiegel</b> zeigt verkleinerte Bilder, dafür aber einen großen Ausschnitt – man überblickt die ganze Straße.', 'Was ist an der Ausfahrt wichtig?'),
  ],
  3: [
    () => { const H = R(120, 190); return T(`Wie hoch muss ein Wandspiegel mindestens sein, damit sich eine ${N(H / 100)} m große Person darin ganz sehen kann? (zwei Nachkommastellen)`, [ap(H / 200, 'm', 2)], `Licht von den Füßen trifft den Spiegel auf halber Höhe zwischen Füßen und Augen, Licht vom Scheitel auf halber Höhe zwischen Scheitel und Augen (Reflexionsgesetz). Der Spiegel muss deshalb nur <b>halb so hoch</b> sein wie die Person: ${N(H / 100)} m : 2 = <b>${N(round(H / 200, 2))} m</b> – egal, wie weit sie entfernt steht.`, 'Zeichne die Lichtwege von Kopf und Füßen zum Auge.'); },
    () => T('Ein schwarzes und ein weißes T-Shirt liegen in der Sonne. Welches wird wärmer, und warum?', CH('Das schwarze, weil es fast das ganze Licht absorbiert und in Wärme umwandelt.', ['Das weiße, weil es das Licht zurückwirft.', 'Beide gleich, weil dieselbe Sonne scheint.', 'Das schwarze, weil schwarze Farbe selbst Wärme erzeugt.']), 'Dunkle Flächen <b>absorbieren</b> viel Licht und werden warm. Helle Flächen reflektieren das meiste Licht.', 'Was passiert mit dem Licht, das nicht zurückgeworfen wird?'),
  ],
});

/* ---- Körper, Dichte und Bewegung ---- */
dazu('koerper', 'Körper, Stoffe, Teilchen', `<p><b>Reinstoffe</b> bestehen aus nur einem Stoff (destilliertes Wasser, Eisen, Zucker), <b>Stoffgemische</b> aus mehreren (Luft, Salzwasser, Milch, Granit). Typische <b>Stoffeigenschaften</b> sind Farbe, Geruch, Dichte, Härte, Schmelz- und Siedetemperatur, elektrische Leitfähigkeit, Wärmeleitfähigkeit und Magnetisierbarkeit. Daran erkennt man Stoffe.</p>`);
dazu('koerper', 'Bewegung und Geschwindigkeit', `<table class="t"><tr><td><b>Bewegungsformen</b></td><td>geradlinig (Aufzug), kreisförmig (Karussell), Schwingung (Schaukel), krummlinig (geworfener Ball)</td></tr><tr><td><b>Bewegungsarten</b></td><td>gleichförmig (gleich schnell) oder ungleichförmig (schneller oder langsamer werdend)</td></tr><tr><td><b>Momentangeschwindigkeit</b></td><td>die Geschwindigkeit in einem bestimmten Augenblick – sie zeigt der Tacho</td></tr></table>
<p><b>Im Straßenverkehr:</b> Bis der Fahrer reagiert (etwa 1 s), fährt das Auto ungebremst weiter. Bei 50 km/h sind das schon fast 14 m – deshalb nie plötzlich auf die Straße laufen.</p>`);
const STOFF = [['destilliertes Wasser', 'Reinstoff'], ['Eisen', 'Reinstoff'], ['Zucker', 'Reinstoff'], ['Gold', 'Reinstoff'], ['Luft', 'Stoffgemisch'], ['Salzwasser', 'Stoffgemisch'], ['Milch', 'Stoffgemisch'], ['Granit', 'Stoffgemisch'], ['Apfelsaft', 'Stoffgemisch']];
const BFORM = [['eine Schaukel', 'Schwingung'], ['ein Karussell', 'Kreisbewegung'], ['ein Aufzug', 'geradlinige Bewegung'], ['das Pendel einer Standuhr', 'Schwingung'], ['die Spitze eines Uhrzeigers', 'Kreisbewegung'], ['ein Zug auf gerader Strecke', 'geradlinige Bewegung'], ['eine Gondel im Riesenrad', 'Kreisbewegung']];
auf('koerper', {
  1: [
    () => { const [s, r] = pick(STOFF); return T(`Ist ${s} ein Reinstoff oder ein Stoffgemisch?`, KAT(r, ['Reinstoff', 'Stoffgemisch']), `${s[0].toUpperCase() + s.slice(1)} ist ein <b>${r}</b>.`, 'Besteht es aus einem einzigen Stoff oder aus mehreren?'); },
    () => { const [s, r] = pick(BFORM); return T(`Welche Bewegungsform führt ${s} aus?`, KAT(r, ['geradlinige Bewegung', 'Kreisbewegung', 'Schwingung']), `${s[0].toUpperCase() + s.slice(1)}: <b>${r}</b>.`, 'Geradeaus, im Kreis oder hin und her?'); },
  ],
  2: [
    () => T('In einer Kiste liegen Eisennägel und Aluminiumnägel durcheinander. Wie sortierst du sie am schnellsten?', CH('mit einem Magneten', ['mit einer Waage', 'mit einem Thermometer', 'mit einem Messzylinder']), 'Eisen ist magnetisch, Aluminium nicht: Die Stoffeigenschaft <b>Magnetisierbarkeit</b> trennt sie sofort.', 'Welche Stoffeigenschaft unterscheidet die beiden Metalle?'),
    () => T('Du sitzt in einem fahrenden Zug. Bewegst du dich?', CH('Gegenüber dem Bahnsteig ja, gegenüber deinem Sitz nein.', ['Nein, du sitzt ja still.', 'Ja, gegenüber allem.', 'Nur wenn du aufstehst.']), 'Ob sich etwas bewegt, hängt vom <b>Bezugspunkt</b> ab: Gegenüber dem Bahnsteig fährst du mit, gegenüber deinem Sitz ruhst du.', 'Bewegung ist immer Ortsveränderung gegenüber einem Bezugspunkt.'),
    () => { const t = pick([1, 1.5, 2, 2.5]), v = R(6, 12) * 10, s = v * t, vm = v + R(3, 6) * 10; return T(`Ein Auto fährt ${N(s)} km in ${N(t)} h. Unterwegs zeigt der Tacho kurz ${vm} km/h an. Wie groß ist die Durchschnittsgeschwindigkeit?`, [ap(v, 'km/h', 0)], `Durchschnitt: v = s : t = ${N(s)} km : ${N(t)} h = <b>${v} km/h</b>. Die ${vm} km/h waren nur die Momentangeschwindigkeit in einem Augenblick.`, 'Gesamtweg durch Gesamtzeit – der Tachowert spielt keine Rolle.'); },
  ],
  3: [
    () => { const v = pick([30, 50, 70, 100, 130]), tr = pick([1, 1.5, 2]); return T(`Ein Auto fährt mit ${v} km/h. Der Fahrer schaut aufs Handy und reagiert erst nach ${N(tr)} s. Wie weit fährt das Auto in dieser Zeit ungebremst weiter? (eine Nachkommastelle)`, [ap(v / 3.6 * tr, 'm', 1)], `${v} km/h = ${N(round(v / 3.6, 2))} m/s. s = v · t = ${N(round(v / 3.6, 2))} m/s · ${N(tr)} s ≈ <b>${N(round(v / 3.6 * tr, 1))} m</b>. Erst danach beginnt das Bremsen.`, 'Rechne km/h in m/s um (durch 3,6).'); },
    () => { const v = pick([30, 50, 70, 100]); return T(`Die Fahrschul-Faustformel lautet: Reaktionsweg = (v : 10) · 3, Bremsweg = (v : 10) · (v : 10), jeweils in Metern, v in km/h. Wie lang ist der Anhalteweg bei ${v} km/h?`, [ap(v / 10 * 3 + (v / 10) ** 2, 'm', 0)], `Reaktionsweg: ${v / 10} · 3 = ${v / 10 * 3} m. Bremsweg: ${v / 10} · ${v / 10} = ${(v / 10) ** 2} m. Anhalteweg: <b>${v / 10 * 3 + (v / 10) ** 2} m</b>. Bei doppelter Geschwindigkeit wird der Bremsweg viermal so lang!`, 'Anhalteweg = Reaktionsweg + Bremsweg.'); },
  ],
});

/* ---- Temperatur und Wärme ---- */
dazu('waerme6', 'Temperatur', `<p><b>Flüssigkeitsthermometer:</b> Ein Vorratsgefäß mit Flüssigkeit (gefärbter Alkohol), ein dünnes Steigrohr und eine Skala. Beim Erwärmen dehnt sich die Flüssigkeit aus; weil das Rohr so dünn ist, steigt sie dabei deutlich sichtbar. Die Skala legt man mit zwei <b>Fixpunkten</b> fest: Eiswasser (0 °C) und siedendes Wasser (100 °C).</p>`);
dazu('waerme6', 'Wärmeübertragung', `<p><b>Wärmequellen:</b> natürliche – Sonne, Erdinneres (Vulkane, heiße Quellen), Lebewesen; technische – Heizung, Herd, Ofen, Motor. <b>Gute Wärmeleiter</b> sind Metalle, <b>schlechte</b> (Dämmstoffe) sind Luft, Wolle, Styropor und Holz. Kleidung und Hauswände halten warm, weil sie Luft einschließen.</p>`);
const WQ = [['die Sonne', 'natürliche Wärmequelle'], ['ein Vulkan', 'natürliche Wärmequelle'], ['eine heiße Quelle', 'natürliche Wärmequelle'], ['ein Mensch (Körperwärme)', 'natürliche Wärmequelle'], ['eine Heizung', 'technische Wärmequelle'], ['ein Elektroherd', 'technische Wärmequelle'], ['ein laufender Automotor', 'technische Wärmequelle'], ['ein Föhn', 'technische Wärmequelle']];
auf('waerme6', {
  1: [
    () => { const [x, r] = pick(WQ); return T(`Ist ${x} eine natürliche oder eine technische Wärmequelle?`, KAT(r, ['natürliche Wärmequelle', 'technische Wärmequelle']), `${x[0].toUpperCase() + x.slice(1)}: <b>${r}</b>.`, 'Gibt es sie auch ohne den Menschen?'); },
    () => T('Warum ist das Steigrohr eines Thermometers so dünn?', CH('Schon eine kleine Ausdehnung der Flüssigkeit lässt sie im dünnen Rohr deutlich steigen.', ['Damit die Flüssigkeit nicht ausläuft.', 'Damit das Thermometer leichter ist.', 'Damit die Flüssigkeit schneller kocht.']), 'Die Flüssigkeit dehnt sich nur wenig aus. Im <b>dünnen Rohr</b> wird daraus ein gut sichtbarer Anstieg – das Thermometer wird genauer.', 'Wie viel steigt die gleiche Menge in einem dicken und in einem dünnen Rohr?'),
  ],
  2: [
    () => { const all = ['Kupfer', 'Holz', 'Styropor', 'Luft']; return T('Welcher Stoff leitet Wärme am besten?', CH('Kupfer', all.slice(1)), '<b>Kupfer</b> ist ein Metall und leitet Wärme sehr gut (Topfboden). Holz, Styropor und Luft sind schlechte Wärmeleiter – gute Dämmstoffe.', 'Woraus sind gute Topfböden?'); },
    () => T('Warum hält ein dicker Wollpullover warm?', CH('Zwischen den Fasern ist viel Luft eingeschlossen, und Luft leitet Wärme schlecht.', ['Wolle erzeugt selbst Wärme.', 'Wolle lässt die Kälte nicht hinein.', 'Wolle ist schwer und drückt die Wärme an den Körper.']), 'Der Pullover erzeugt keine Wärme. Die eingeschlossene <b>Luft dämmt</b>: Die Körperwärme fließt nur langsam nach außen.', 'Woher kommt die Wärme, und was hält sie fest?'),
  ],
  3: [
    () => { const Tc = R(5, 90), x = round(2 + Tc / 5, 1); return T(`Ein Thermometer hat noch keine Skala. In Eiswasser steht die Flüssigkeit 2 cm hoch, in siedendem Wasser 22 cm hoch. Jetzt steht sie bei ${N(x)} cm. Welche Temperatur ist das?`, [ap(Tc, '°C', 0)], `Zwischen 0 °C und 100 °C liegen 20 cm, also 1 cm für 5 °C. Über dem Eispunkt: ${N(x)} cm − 2 cm = ${N(round(x - 2, 1))} cm → ${N(round(x - 2, 1))} · 5 °C = <b>${Tc} °C</b>.`, 'Teile den Abstand zwischen den beiden Fixpunkten in 100 gleiche Teile.'); },
  ],
});

/* ---- Magnetismus ---- */
dazu('magnetismus', 'Magnete und magnetische Stoffe', `<p><b>Dauermagnete im Alltag:</b> Kühlschrankmagnet, Magnetverschluss an Taschen, Lautsprecher und Kopfhörer, Elektromotoren, Kompass. <b>Unerwünschte Wirkungen:</b> Starke Magnete können Magnetstreifen von Karten, mechanische Uhren und Herzschrittmacher stören.</p>`);
auf('magnetismus', {
  1: [() => T('In welchem dieser Dinge steckt ein Dauermagnet?', CH(pick(['Lautsprecher', 'Kompass', 'Magnetverschluss einer Tasche', 'Kopfhörer']), ['Glühlampe', 'Holzlineal', 'Glasflasche']), 'Lautsprecher, Kopfhörer, Kompass und Magnetverschlüsse enthalten <b>Dauermagnete</b>.', 'Wo wird etwas angezogen oder bewegt?')],
  2: [() => T('Was solltest du nicht direkt neben einen sehr starken Magneten legen?', CH('eine Bankkarte mit Magnetstreifen', ['ein Holzlineal', 'eine Glasmurmel', 'eine Plastikdose']), 'Starke Magnete können die Daten auf einem <b>Magnetstreifen</b> löschen. Holz, Glas und Kunststoff stört das nicht.', 'Was speichert Informationen magnetisch?')],
});

/* ===================== Klasse 7/8 ===================== */

/* ---- Elektrischer Strom ---- */
dazu('strom', 'Ladung', `<p><b>Elektrisches und magnetisches Feld im Vergleich:</b> Beide wirken ohne Berührung und lassen sich mit Feldlinien darstellen. Das elektrische Feld wirkt auf geladene Körper, das magnetische nur auf Magnete und auf Eisen, Nickel und Cobalt. Elektrische Feldlinien beginnen an + und enden an −; magnetische laufen außen vom Nord- zum Südpol und sind geschlossen.</p>`);
dazu('strom', 'Stromkreis, Stromstärke, Spannung', `<p><b>Spannungsquellen:</b> Batterie und Akku (aus chemischer Energie), Solarzelle (aus Licht), Generator und Fahrraddynamo (aus Bewegung), Netzgerät und Steckdose. Im Stromkreis wird Energie umgewandelt: Die Quelle liefert elektrische Energie, die Lampe gibt sie als Licht und Wärme ab. Bei einem <b>Kurzschluss</b> wird der Strom sehr groß – die <b>Sicherung</b> unterbricht dann den Stromkreis, bevor die Leitungen zu heiß werden.</p>`);
const SYM = {
  'Batterie': `<line x1="10" y1="30" x2="52" y2="30"/><line x1="68" y1="30" x2="110" y2="30"/><line x1="52" y1="12" x2="52" y2="48"/><line x1="68" y1="21" x2="68" y2="39" style="stroke-width:6"/>`,
  'Lampe': `<line x1="10" y1="30" x2="44" y2="30"/><line x1="76" y1="30" x2="110" y2="30"/><circle cx="60" cy="30" r="16" style="fill:none;stroke:currentColor;stroke-width:2.2"/><line x1="49" y1="19" x2="71" y2="41"/><line x1="49" y1="41" x2="71" y2="19"/>`,
  'Schalter': `<line x1="10" y1="30" x2="42" y2="30"/><line x1="78" y1="30" x2="110" y2="30"/><circle cx="42" cy="30" r="3" style="fill:currentColor"/><circle cx="78" cy="30" r="3" style="fill:currentColor"/><line x1="42" y1="30" x2="76" y2="14"/>`,
  'Widerstand': `<line x1="10" y1="30" x2="38" y2="30"/><line x1="82" y1="30" x2="110" y2="30"/><rect x="38" y="21" width="44" height="18" style="fill:none;stroke:currentColor;stroke-width:2.2"/>`,
  'Amperemeter': `<line x1="10" y1="30" x2="44" y2="30"/><line x1="76" y1="30" x2="110" y2="30"/><circle cx="60" cy="30" r="16" style="fill:none;stroke:currentColor;stroke-width:2.2"/><text x="60" y="36" text-anchor="middle">A</text>`,
  'Voltmeter': `<line x1="10" y1="30" x2="44" y2="30"/><line x1="76" y1="30" x2="110" y2="30"/><circle cx="60" cy="30" r="16" style="fill:none;stroke:currentColor;stroke-width:2.2"/><text x="60" y="36" text-anchor="middle">V</text>`,
  'Elektromotor': `<line x1="10" y1="30" x2="44" y2="30"/><line x1="76" y1="30" x2="110" y2="30"/><circle cx="60" cy="30" r="16" style="fill:none;stroke:currentColor;stroke-width:2.2"/><text x="60" y="36" text-anchor="middle">M</text>`,
};
const SYMN = Object.keys(SYM);
const QUELLE = [['eine Solarzelle', 'Licht'], ['eine Batterie', 'chemische Energie'], ['ein Akku', 'chemische Energie'], ['ein Fahrraddynamo', 'Bewegungsenergie'], ['der Generator eines Windrads', 'Bewegungsenergie']];
const UMW = [['eine Glühlampe', 'elektrische Energie → Licht und Wärme'], ['ein Elektromotor', 'elektrische Energie → Bewegungsenergie'], ['ein Akku beim Laden', 'elektrische Energie → chemische Energie'], ['ein Wasserkocher', 'elektrische Energie → Wärme']];
const FELD = [['Es zieht kleine Papierschnipsel an.', 'nur das elektrische Feld'], ['Es zieht Eisennägel an.', 'nur das magnetische Feld'], ['Man kann es mit Feldlinien darstellen.', 'beide Felder'], ['Es wirkt ohne Berührung.', 'beide Felder'], ['Seine Feldlinien beginnen an + und enden an −.', 'nur das elektrische Feld'], ['Seine Feldlinien laufen außen vom Nordpol zum Südpol.', 'nur das magnetische Feld']];
auf('strom', {
  1: [
    () => { const n = pick(SYMN), wr = shuffle(SYMN.filter(x => x !== n)).slice(0, 3); return T('Welches Bauteil gehört zu diesem Schaltzeichen?', CH(n, wr), `Das ist das Schaltzeichen für ${n === 'Batterie' ? 'eine <b>Batterie</b> (langer Strich = Pluspol)' : n === 'Lampe' ? 'eine <b>Lampe</b>' : n === 'Schalter' ? 'einen <b>Schalter</b> (hier geöffnet)' : n === 'Widerstand' ? 'einen <b>Widerstand</b>' : n === 'Elektromotor' ? 'einen <b>Elektromotor</b>' : 'ein <b>' + n + '</b>'}.`, 'Schau dir die Form genau an: Kreis, Kasten oder Striche?', PF.svg(`<g transform="translate(100,15)">${SYM[n]}</g>`, 320, 90)); },
    () => { const [q, r] = pick(QUELLE); return T(`Aus welcher Energieform gewinnt ${q} elektrische Energie?`, KAT(r, ['Licht', 'chemische Energie', 'Bewegungsenergie', 'Wärme']), `${q[0].toUpperCase() + q.slice(1)} wandelt <b>${r}</b> in elektrische Energie um.`, 'Was braucht die Quelle, damit sie Strom liefert?'); },
  ],
  2: [
    () => { const [x, r] = pick(UMW); return T(`Welche Energieumwandlung findet in ${x.replace(/^eine /, 'einer ').replace(/^ein /, 'einem ')} statt?`, KAT(r, UMW.map(u => u[1])), `${x[0].toUpperCase() + x.slice(1)}: <b>${r}</b>.`, 'Was kommt beim Gerät heraus?'); },
    () => { const [s, r] = pick(FELD); return T(`Gilt diese Aussage für das elektrische Feld, das magnetische Feld oder beide? „${s}“`, KAT(r, ['nur das elektrische Feld', 'nur das magnetische Feld', 'beide Felder']), `<b>${r[0].toUpperCase() + r.slice(1)}.</b> Beide Felder wirken ohne Berührung und haben Feldlinien. Das elektrische wirkt auf Ladungen, das magnetische auf Magnete und Eisen.`, 'Worauf wirkt welches Feld?'); },
  ],
  3: [
    () => T('In einer Steckdosenleiste entsteht ein Kurzschluss. Was passiert, und wozu gibt es die Sicherung?', CH('Die Stromstärke wird sehr groß; die Sicherung unterbricht den Stromkreis, bevor die Leitungen überhitzen.', ['Die Stromstärke wird null; die Sicherung schaltet den Strom wieder ein.', 'Die Spannung steigt auf 1 000 V; die Sicherung senkt sie.', 'Nichts passiert, weil Kurzschlüsse harmlos sind.']), 'Bei einem <b>Kurzschluss</b> fehlt der Widerstand des Geräts, der Strom wird riesig und die Leitungen werden heiß – Brandgefahr. Die <b>Sicherung</b> schaltet sofort ab.', 'Was passiert mit der Stromstärke, wenn fast kein Widerstand im Stromkreis ist?'),
  ],
});

/* ---- Wärme und Aggregatzustände ---- */
dazu('waerme78', 'Wärme ist Energie', `<table class="t"><tr><td><b>offenes System</b></td><td>tauscht Stoff und Energie mit der Umgebung aus (offener Kochtopf, Mensch)</td></tr><tr><td><b>geschlossenes System</b></td><td>tauscht nur Energie aus, kein Stoff (verschlossene Wärmflasche)</td></tr><tr><td><b>abgeschlossenes System</b></td><td>tauscht weder Stoff noch Energie aus (ideale Thermoskanne)</td></tr></table>
<p>Der Wärmestrom ist umso größer, je größer der Temperaturunterschied ist, und umso kleiner, je besser die <b>Dämmung</b> ist (Hauswand mit Dämmplatten, Fenster mit drei Scheiben).</p>`);
dazu('waerme78', 'Aggregatzustände ändern', `<p><b>Wetter:</b> Tau entsteht, wenn Wasserdampf nachts an kalten Gräsern kondensiert; Reif, wenn er bei Frost direkt zu Eis resublimiert. <b>Hagel</b> entsteht in Gewitterwolken: Aufwinde reißen Tropfen immer wieder in große Höhen, wo sie gefrieren und Schicht um Schicht wachsen, bis sie zu schwer sind.</p>`);
const SYS = [['ein offener Kochtopf mit Wasser auf dem Herd', 'offenes System', 'Wasserdampf (Stoff) und Wärme (Energie) gehen nach außen.'], ['eine verschlossene Wärmflasche', 'geschlossenes System', 'Kein Wasser kommt heraus, aber Wärme wird abgegeben.'], ['eine ideale Thermoskanne mit Deckel', 'abgeschlossenes System', 'Weder Stoff noch Energie wird ausgetauscht – das ist ein Idealfall.'], ['ein Mensch', 'offenes System', 'Er atmet, isst, trinkt und gibt Wärme ab.'], ['ein zugeschraubtes Marmeladenglas im Kühlschrank', 'geschlossenes System', 'Kein Stoff kommt heraus, aber Wärme wird abgegeben.']];
const WET = [['Nebel', 'Feuchte Luft kühlt ab, und Wasserdampf kondensiert zu winzigen Tröpfchen in der Luft.'], ['Tau', 'Wasserdampf kondensiert nachts an kalten Gräsern zu Tropfen.'], ['Reif', 'Wasserdampf resublimiert bei Frost direkt zu Eiskristallen.'], ['Hagel', 'Aufwinde reißen Tropfen in der Gewitterwolke immer wieder hoch, wo sie gefrieren und Schicht um Schicht wachsen.']];
auf('waerme78', {
  1: [() => { const [x, r, w] = pick(SYS); return T(`Was für ein thermodynamisches System ist ${x}?`, KAT(r, ['offenes System', 'geschlossenes System', 'abgeschlossenes System']), `<b>${r[0].toUpperCase() + r.slice(1)}</b>: ${w}`, 'Kann Stoff hinein oder heraus? Kann Energie hinein oder heraus?'); }],
  2: [
    () => { const [n, r] = pick(WET); return T(`Wie entsteht ${n}?`, KAT(r, WET.map(w => w[1])), `<b>${n}:</b> ${r}`, 'Welche Zustandsänderung steckt dahinter?'); },
    () => T('Neue Fenster haben drei Glasscheiben mit Gas dazwischen. Warum?', CH('Die Gasschichten leiten Wärme schlecht und hemmen den Wärmestrom nach draußen.', ['Damit mehr Sonnenlicht hereinkommt.', 'Damit die Fenster stabiler gegen Einbruch sind.', 'Damit das Gas im Winter heizt.']), 'Gase sind schlechte Wärmeleiter: Sie <b>dämmen</b>. Der Wärmestrom von innen nach außen wird kleiner – man spart Heizenergie.', 'Wodurch wird ein Wärmestrom gehemmt?'),
  ],
  3: [() => { const ti = 20, ta1 = R(5, 12), ta2 = -R(2, 12), P1 = R(15, 40) / 10, P2 = P1 * (ti - ta2) / (ti - ta1); return T(`Ein Haus verliert bei ${ti} °C innen und ${ta1} °C außen ${N(P1)} kW Wärme. Wie groß ist der Wärmestrom bei ${N(ta2)} °C außen, wenn innen weiter ${ti} °C sind? (Der Wärmestrom ist proportional zum Temperaturunterschied; eine Nachkommastelle)`, [ap(P2, 'kW', 1)], `Temperaturunterschied vorher: ${ti - ta1} K, nachher: ${ti - ta2} K. Wärmestrom: ${N(P1)} kW · ${ti - ta2} : ${ti - ta1} ≈ <b>${N(round(P2, 1))} kW</b>. Je kälter es draußen ist, desto mehr muss man heizen.`, 'Antrieb des Wärmestroms ist der Temperaturunterschied.'); }],
});

/* ---- Druck und Auftrieb ---- */
dazu('druck', 'Druck in Flüssigkeiten und Gasen', `<p><b>Luftdruck</b> ist der Schweredruck der Luft über uns. Man misst ihn mit dem <b>Barometer</b>. Er nimmt mit der Höhe ab: in Bodennähe um etwa 1 hPa pro 8 m. Auf der Zugspitze (2 962 m) sind es nur noch rund 700 hPa.</p>`);
auf('druck', {
  1: [() => { const h = R(2, 40) * 8; return T(`In Bodennähe sinkt der Luftdruck um etwa 1 hPa pro 8 m Höhe. Um wie viel hPa sinkt er, wenn du ${h} m höher steigst?`, [ap(h / 8, 'hPa', 0)], `${h} m : 8 m = <b>${h / 8} hPa</b> weniger.`, 'Wie oft passen 8 m in die Höhe?'); }],
  2: [
    () => T('Wie entsteht der Auftrieb an der Tragfläche eines Flugzeugs?', CH('Die schräg angeströmte, gewölbte Tragfläche lenkt Luft nach unten; oben ist der Luftdruck kleiner als unten.', ['Das Flugzeug ist leichter als Luft.', 'Die Triebwerke drücken das Flugzeug nach oben.', 'Im Flugzeug ist Helium wie in einem Ballon.']), 'Das ist <b>dynamischer Auftrieb</b>: Er entsteht nur in strömender Luft. Ohne Geschwindigkeit fliegt kein Flugzeug – genauso drehen sich Windräder.', 'Ein Flugzeug muss schnell sein, um abzuheben. Warum?'),
    () => T('Beim schnellen Hochfahren in einem Aufzug oder beim Start eines Flugzeugs „knacken“ die Ohren. Warum?', CH('Außen sinkt der Luftdruck, im Mittelohr ist er noch höher – das Trommelfell wölbt sich nach außen.', ['Die Luft wird wärmer.', 'Der Schall wird lauter.', 'Die Schwerkraft wird größer.']), 'Mit der Höhe <b>sinkt der Luftdruck</b>. Bis sich der Druck im Mittelohr angeglichen hat (Schlucken, Gähnen), drückt die Luft innen stärker aufs Trommelfell.', 'Wie ändert sich der Luftdruck mit der Höhe?'),
  ],
  3: [() => { const Acm = R(5, 40); return T(`Ein Saugnapf (Fläche ${Acm} cm²) klebt an einer Fliese, unter ihm ist fast keine Luft mehr. Mit welcher Kraft drückt der äußere Luftdruck (1 013 hPa) ihn an? (ganze Newton)`, [ap(101300 * Acm / 10000, 'N', 0)], `p = 1 013 hPa = 101 300 Pa, A = ${Acm} cm² = ${N(Acm / 10000, 4)} m². F = p · A = 101 300 Pa · ${N(Acm / 10000, 4)} m² ≈ <b>${N(round(101300 * Acm / 10000, 0))} N</b> – so viel wie die Gewichtskraft von etwa ${N(round(101300 * Acm / 10000 / g, 0))} kg.`, 'F = p · A; rechne in Pa und m².'); }],
});

/* ---- Gase ---- */
dazu('gase', 'Erster Hauptsatz', `<p><b>Volumenarbeit:</b> Dehnt sich ein Gas bei gleichbleibendem Druck p um ΔV aus, verrichtet es die Arbeit <b>W = p · ΔV</b> (Pa · m³ = J). Wird es zusammengedrückt, wird an ihm diese Arbeit verrichtet.</p>`);
dazu('gase', 'Technik', `<p><b>Dieselmotor:</b> Er verdichtet nur Luft, und zwar so stark, dass sie sehr heiß wird. Der eingespritzte Diesel entzündet sich darin von selbst – eine Zündkerze braucht er nicht. Verbrennungsmotoren stoßen Kohlenstoffdioxid (Treibhausgas), Stickoxide und Feinstaub aus. Ein <b>Energieflussdiagramm</b> zeigt, wohin die Energie geht: Der größte Teil wird Wärme im Abgas und im Kühlwasser.</p>`);
auf('gase', {
  1: [() => T('Wodurch entzündet sich der Kraftstoff in einem Dieselmotor?', CH('Die Luft wird so stark verdichtet, dass sie heißer als die Zündtemperatur des Diesels wird.', ['durch eine Zündkerze', 'durch einen Funken am Auspuff', 'durch Sonnenlicht']), 'Starkes Verdichten erwärmt die Luft (1. Hauptsatz). Der eingespritzte Diesel <b>zündet von selbst</b>. Der Ottomotor braucht dagegen eine Zündkerze.', 'Was passiert mit der Temperatur, wenn man ein Gas stark zusammendrückt?')],
  2: [
    () => { const p = pick([1, 1.5, 2, 3]), dV = R(1, 20); return T(`Ein Gas dehnt sich bei einem gleichbleibenden Druck von ${N(p)} bar um ${dV} Liter aus. Wie viel Volumenarbeit verrichtet es? (ganze Joule)`, [ap(p * 1e5 * dV / 1000, 'J', 0)], `p = ${N(p)} bar = ${N(p * 1e5)} Pa, ΔV = ${dV} l = ${N(dV / 1000, 3)} m³. W = p · ΔV = ${N(p * 1e5)} Pa · ${N(dV / 1000, 3)} m³ = <b>${N(p * 1e5 * dV / 1000)} J</b>`, 'Rechne in Pa und m³ um: 1 bar = 100 000 Pa, 1 l = 0,001 m³.'); },
    () => T('Welcher Stoff entsteht bei jeder Verbrennung von Benzin oder Diesel und verstärkt den Treibhauseffekt?', CH('Kohlenstoffdioxid', ['Sauerstoff', 'Stickstoff', 'Wasserstoff']), 'Bei der Verbrennung entsteht <b>Kohlenstoffdioxid (CO₂)</b>. Es verstärkt den Treibhauseffekt und damit den Klimawandel.', 'Kraftstoffe enthalten Kohlenstoff.'),
  ],
  3: [() => { const E = R(5, 20) * 10, ab = R(30, 38), kw = R(25, 32), re = R(5, 9), nu = 100 - ab - kw - re; return T(`Ein Automotor setzt ${E} kJ Energie aus dem Kraftstoff um. Laut Energieflussdiagramm gehen ${ab} % ins Abgas, ${kw} % ins Kühlwasser und ${re} % in Reibung. Wie groß sind der Wirkungsgrad und die nutzbare Bewegungsenergie? (Energie mit einer Nachkommastelle)`, [ap(nu, '%', 0, 'Wirkungsgrad'), ap(E * nu / 100, 'kJ', 1, 'Bewegungsenergie')], `Nutzbar: 100 % − ${ab} % − ${kw} % − ${re} % = <b>${nu} %</b>. Energie: ${nu} % von ${E} kJ = <b>${N(round(E * nu / 100, 1))} kJ</b>. Der Rest wird zu Wärme.`, 'Alles, was nicht als Wärme oder Reibung verloren geht, ist nutzbar.'); }],
});

/* ---- Stromkreise und Elektromagnetismus ---- */
dazu('stromkreise', 'Elektromagnetismus', `<p>Um einen geraden, stromdurchflossenen Draht verlaufen die magnetischen Feldlinien in <b>Kreisen</b>. <b>Gleichstrommotor:</b> Eine drehbare Spule (Anker) sitzt zwischen den Polen eines Magneten. Der <b>Kommutator</b> (Stromwender) polt den Strom nach jeder halben Umdrehung um, so dreht sich die Spule immer weiter in dieselbe Richtung. Ein Elektromotor wandelt etwa 80–95 % der elektrischen Energie in Bewegung um – viel mehr als ein Verbrennungsmotor.</p>`);
auf('stromkreise', {
  1: [
    () => T('Wozu dient der Kommutator (Stromwender) in einem Gleichstrommotor?', CH('Er polt den Strom in der Spule nach jeder halben Umdrehung um, damit sie sich weiterdreht.', ['Er erhöht die Spannung der Batterie.', 'Er kühlt den Motor.', 'Er macht den Dauermagneten stärker.']), 'Ohne Umpolen würde die Spule nach einer halben Drehung stehen bleiben. Der <b>Kommutator</b> dreht die Stromrichtung im richtigen Moment um.', 'Was würde ohne Umpolen nach einer halben Drehung passieren?'),
    () => T('Wie verlaufen die magnetischen Feldlinien um einen geraden, stromdurchflossenen Draht?', CH('in Kreisen um den Draht herum', ['geradlinig parallel zum Draht', 'vom Pluspol zum Minuspol', 'es gibt dort kein Magnetfeld']), 'Die Feldlinien bilden <b>konzentrische Kreise</b> um den Draht. Das zeigt der Oersted-Versuch mit Kompassnadeln rund um den Draht.', 'Stell Kompassnadeln rund um den Draht auf.'),
  ],
  2: [() => { const U = pick([6, 9, 12, 24]), [ft, fv] = pick([['ein Viertel', 1 / 4], ['ein Drittel', 1 / 3], ['die Hälfte', 1 / 2], ['drei Viertel', 3 / 4]]); return T(`Ein Potenziometer liegt an ${U} V. Der Schleifer steht so, dass ${ft} des Gesamtwiderstands abgegriffen wird. Welche Spannung liegt am abgegriffenen Teil an? (eine Nachkommastelle)`, [ap(U * fv, 'V', 1)], `Spannungsteiler: Die Spannung teilt sich im Verhältnis der Widerstände. ${ft[0].toUpperCase() + ft.slice(1)} von ${U} V = <b>${N(round(U * fv, 1))} V</b>.`, 'In der Reihenschaltung teilt sich die Spannung wie die Widerstände.'); }],
  3: [() => { const P = R(2, 20) * 50, e = R(70, 92); return T(`Ein Elektromotor nimmt ${N(P)} W elektrische Leistung auf. Sein Wirkungsgrad beträgt ${e} %. Wie groß sind die mechanische Leistung und die Wärmeleistung? (eine Nachkommastelle)`, [ap(P * e / 100, 'W', 1, 'mechanisch'), ap(P * (100 - e) / 100, 'W', 1, 'Wärme')], `Mechanisch: ${e} % von ${N(P)} W = <b>${N(round(P * e / 100, 1))} W</b>. Wärme: ${100 - e} % = <b>${N(round(P * (100 - e) / 100, 1))} W</b>. Im Energieflussdiagramm ist der Wärme-Pfeil beim Elektromotor viel schmaler als beim Verbrennungsmotor.`, 'Wirkungsgrad = nutzbare Leistung : aufgenommene Leistung.'); }],
});
}
