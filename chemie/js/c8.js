// Chemie – Schuljahrgänge 7/8, Teil 2: Säuren, Basen, Neutralisation und Salze, Systematik
// Grundlage: Fachlehrplan Chemie Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 5–8 des Doppeljahrgangs 7/8
{
const { R, pick, shuffle, N, A, round } = LP;
const { F, EQ, cnt, M, EL, CAT, AN, salt, saltF, SAEUREN, HYDROX, REAKT, IND, PH, AUS, CH, KAT } = LP.CHEM;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const ap = (v, u, d = 1, l) => A.num(round(v, d), { u, tol: .51 * 10 ** -d, ...(l ? { l } : {}) });
const nm = (v, l, u) => A.num(v, { ...(l ? { l } : {}), ...(u ? { u } : {}) });
const oth = (arr, x, k = 3) => shuffle(arr.filter(y => y !== x)).slice(0, k);
const CF = (f, ...a) => (LP.CF && LP.CF[f] ? LP.CF[f](...a) : '');
const MODS = LP.MODS;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const anion = s => AN.find(a => a[0] === s);
// Ionen schreiben
const kat = c => F(c[0] + '^' + (c[2] > 1 ? c[2] : '') + '+');
const ani = (s, z) => F(s + '^' + (z > 1 ? z : '') + '-');
const H = 'H<sup>+</sup>', OH = 'OH<sup>−</sup>';
const k = (n, s) => (n > 1 ? n + ' ' : '') + s;
const dissS = a => `${F(a.f)} → ${k(a.h, H)} + ${ani(a.r, a.z)}`;
const dissB = h => { const z = h.c[2]; return `${F(h.f)} → ${kat(h.c)} + ${k(z, OH)}`; };
// Neutralisation einer Base mit einer Säure als ausgleichbare Gleichung
const neutr = (h, a) => { const z = h.c[2], l = z * a.h / gcd(z, a.h), s = salt(h.c, anion(a.r)); return { s, l, eq: { t: 'neutral', w: `${h.n} + ${a.n} → ${s.name} + Wasser`, l: [[l / z, h.f], [l / a.h, a.f]], r: [[1, s.f], [l, 'H2O']] } }; };
const PHK = p => (p < 7 ? 'sauer' : p > 7 ? 'basisch' : 'neutral');
const ALLTAGS = [['Zitronensaft', 'Zitronensäure'], ['Essig', 'Essigsäure'], ['Mineralwasser mit Kohlensäure', 'Kohlensäure'], ['Cola', 'Phosphorsäure (und Kohlensäure)'], ['Magensaft', 'Salzsäure'], ['Joghurt und Sauerkraut', 'Milchsäure'], ['Brennnessel und Ameisen', 'Ameisensäure'], ['Autobatterie', 'Schwefelsäure']];
const UI = [[1, 'rot'], [2, 'rot'], [3, 'orange'], [4, 'orange'], [5, 'gelb'], [6, 'gelb'], [7, 'grün'], [8, 'blaugrün'], [9, 'blau'], [10, 'blau'], [11, 'blau'], [12, 'violett'], [13, 'violett']];

/* ==================== Kompetenzschwerpunkt 5: Säuren ==================== */
MODS.push({ id: 'saeuren', grade: '7/8', short: 'Säuren', title: 'Nichtmetalloxide und Wasser: Säuren und saure Lösungen', area: 'Säuren', ks: 'Reaktion von Nichtmetalloxiden mit Wasser untersuchen', needs: ['wasser'],
sum: `
<h3>Nichtmetalloxid + Wasser → Säure</h3>
<div class="merk">Viele <b>Nichtmetalloxide</b> reagieren mit Wasser zu <b>sauren Lösungen</b>. Beispiel (Pflichtversuch): Kohlenstoffdioxid wird in Wasser geleitet – Universalindikator färbt sich von Grün nach Orange-Rot.</div>
<table class="t"><tr><td><b>Nichtmetalloxid</b></td><td><b>Gleichung</b></td><td><b>Säure</b></td></tr>${SAEUREN.filter(a => a.ox).map(a => `<tr><td>${a.on}</td><td>${EQ(a.ox[0], a.ox[1])}</td><td>${a.n}</td></tr>`).join('')}</table>
<p>Salzsäure ist eine Ausnahme: Sie entsteht nicht aus einem Oxid, sondern wenn das Gas <b>Chlorwasserstoff</b> (HCl) in Wasser gelöst wird.</p>
<p><b>Versuch mit Schwefel:</b> Schwefel verbrennt mit blauer Flamme zu Schwefeldioxid (S + O₂ → SO₂). Schüttelt man das Gas mit Wasser, entsteht schweflige Säure – der Indikator wird rot.</p>
<h3>Säuren nach Arrhenius</h3>
<div class="merk">Säuren sind Stoffe, die in wässriger Lösung in positiv geladene <b>Wasserstoff-Ionen (H⁺)</b> und negativ geladene <b>Säurerest-Ionen</b> zerfallen (<b>dissoziieren</b>). Die H⁺-Ionen sind das Gemeinsame aller sauren Lösungen.</div>
<table class="t"><tr><td><b>Säure</b></td><td><b>Formel</b></td><td><b>Säurerest-Ion</b></td><td><b>Dissoziation</b></td></tr>${SAEUREN.map(a => `<tr><td>${a.n}</td><td>${F(a.f)}</td><td>${a.rn}-Ion ${ani(a.r, a.z)}</td><td>${dissS(a)}</td></tr>`).join('')}</table>
<p><b>So liest du es:</b> Die Zahl der H-Atome vorne in der Formel = Zahl der H⁺-Ionen = Ladungszahl des Säurerest-Ions. H₂SO₄ gibt 2 H⁺ ab, zurück bleibt SO₄²⁻. Bei der Dissoziation bleiben die Ladungen ausgeglichen: 2 · (+1) + (−2) = 0.</p>
<p><b>Vorgriff:</b> Später (Klasse 10) lernst du, dass sich das H⁺ sofort an ein Wassermolekül hängt. Dann schreibt man H₃O⁺ (Oxonium-Ion). Für jetzt reicht H⁺.</p>
<h3>Saure Lösungen erkennen: Indikatoren</h3>
<div class="merk"><b>Indikatoren</b> sind Farbstoffe, die ihre Farbe ändern, wenn in einer Lösung mehr H⁺-Ionen (sauer) oder mehr OH⁻-Ionen (basisch) vorhanden sind. Der Farbumschlag zeigt also einen <b>Überschuss an Wasserstoff-Ionen</b>.</div>
<table class="t"><tr><td><b>Indikator</b></td><td><b>sauer</b></td><td><b>neutral</b></td><td><b>basisch</b></td></tr>${IND.map(i => `<tr><td>${i[0]}</td><td>${i[1]}</td><td>${i[2]}</td><td>${i[3]}</td></tr>`).join('')}</table>
<p>Phenolphthalein eignet sich <b>nicht</b>, um saure Lösungen zu erkennen – es bleibt sauer und neutral farblos. Universalindikator zeigt zusätzlich, <b>wie</b> sauer eine Lösung ist (pH-Wert, siehe Modul Basen).</p>
<h3>Säuren im Alltag</h3>
<table class="t"><tr><td><b>Wo?</b></td><td><b>welche Säure?</b></td></tr>${ALLTAGS.map(a => `<tr><td>${a[0]}</td><td>${a[1]}</td></tr>`).join('')}</table>
<p>Gemeinsame Eigenschaften saurer Lösungen: schmecken sauer (nie im Labor probieren!), färben Indikatoren, leiten den Strom (Ionen!), reagieren mit unedlen Metallen zu Wasserstoff und lösen Kalk.</p>
<h3>Schwefelsäure</h3>
<p>Konzentrierte Schwefelsäure ist eine farblose, ölige, schwere Flüssigkeit (ρ = 1,84 g/cm³). Sie ist stark ätzend und <b>wasserentziehend</b>: Zucker wird darin schwarz (Kohlenstoff bleibt übrig), Papier und Haut verkohlen.</p>
<div class="merk">Beim Verdünnen wird es sehr heiß. Darum: <b>Erst das Wasser, dann die Säure, sonst geschieht das Ungeheure!</b> Die Säure langsam unter Rühren ins Wasser gießen – nie umgekehrt.</div>
<p><b>Verwendung:</b> Herstellung von Düngemitteln, Farbstoffen und Waschmitteln, Akkus in Autos (Bleiakku), Trocknen von Gasen. Schwefelsäure ist eine der am meisten hergestellten Chemikalien der Welt.</p>
<h3>Säuren als Stoffklasse</h3>
<p>Ein Stoff gehört zu den Säuren, wenn er in Wasser H⁺-Ionen bildet. Erkennungszeichen in der Formel: Sie beginnt mit H und enthält einen Säurerest (HCl, H₂SO₄, HNO₃). Aber Vorsicht: H₂O, H₂ und CH₄ sind keine Säuren!</p>
<h3>Saurer Regen</h3>
<p>Bei der Verbrennung von Kohle und Öl entsteht <b>Schwefeldioxid</b>, in heißen Motoren entstehen <b>Stickstoffoxide</b>. Mit Wasser in der Luft bilden sie schweflige Säure, Schwefelsäure und Salpetersäure. Der Regen wird saurer als normal (pH unter 5,6).</p>
<p><b>Folgen:</b> Wälder werden geschädigt (Nährstoffe werden aus dem Boden gewaschen), Seen versauern (Fische sterben), Bauwerke aus Kalkstein und Marmor verwittern, Metalle korrodieren. <b>Maßnahmen:</b> Rauchgasentschwefelung in Kraftwerken, Katalysator im Auto, schwefelarmer Kraftstoff, weniger fossile Brennstoffe. Seit den 1980er-Jahren ist der saure Regen in Deutschland dadurch stark zurückgegangen.</p>
<div class="fehl"><b>Typische Fehler:</b> H₂SO₄ → H₂⁺ + SO₄²⁻ schreiben (richtig: 2 H⁺) · Säurerest-Ion mit falscher Ladung · „Phenolphthalein wird in Säure rot“ · beim Verdünnen Wasser in die Säure gießen · Beobachtung (Indikator wird rot) und Deutung (H⁺-Ionen im Überschuss) vermischen · jedes Molekül mit H für eine Säure halten.</div>`,
gens: {
1: [
() => { const a = pick(SAEUREN); return T(`Welche Formel hat <b>${a.n}</b>?`, CH(F(a.f), SAEUREN.filter(x => x !== a).map(x => F(x.f))), `${a.n}: <b>${F(a.f)}</b>`, 'Schwefelsäure H₂SO₄, Salpetersäure HNO₃, Kohlensäure H₂CO₃, Phosphorsäure H₃PO₄, Salzsäure HCl.'); },
() => { const a = pick(SAEUREN); return T(`Wie heißt das Säurerest-Ion der ${a.n}?`, CH(a.rn + '-Ion', SAEUREN.filter(x => x !== a).map(x => x.rn + '-Ion')), `${a.n} → <b>${a.rn}-Ion</b> ${ani(a.r, a.z)}`, 'Schwefelsäure → Sulfat, schweflige Säure → Sulfit, Salpetersäure → Nitrat, Kohlensäure → Carbonat, Phosphorsäure → Phosphat, Salzsäure → Chlorid.'); },
() => { const i = pick(IND), w = pick([1, 2, 3]), lab = ['', 'saurer', 'neutraler', 'basischer'][w]; return T(`Welche Farbe zeigt <b>${i[0]}</b> in ${lab} Lösung?`, CH(i[w], ['rot', 'grün', 'blau', 'farblos', 'violett', 'gelb', 'pink (rotviolett)']), `${i[0]}: sauer ${i[1]}, neutral ${i[2]}, basisch ${i[3]} → <b>${i[w]}</b>.`, 'Schau in die Indikatortabelle.'); },
() => { const a = pick(ALLTAGS); return T(`Welche Säure steckt in <b>${a[0]}</b>?`, CH(a[1], ALLTAGS.map(x => x[1])), `${a[0]}: <b>${a[1]}</b>`, 'Viele Säuren sind nach ihrer Herkunft benannt.'); },
() => { const a = pick(SAEUREN.filter(x => x.ox)); return T(`Welche Säure entsteht, wenn <b>${a.on}</b> mit Wasser reagiert?`, CH(a.n, SAEUREN.filter(x => x !== a).map(x => x.n)), `${EQ(a.ox[0], a.ox[1])} – <b>${a.n}</b>.`, 'Vergleiche die Atome: Das Oxid plus H₂O ergibt die Säure.'); },
() => { const a = pick(SAEUREN); return T(`Wie viele Wasserstoff-Ionen entstehen bei der vollständigen Dissoziation eines Teilchens ${F(a.f)}?`, [nm(a.h, 'H⁺-Ionen')], `${dissS(a)} → <b>${a.h}</b>`, 'So viele H, wie vorne in der Formel stehen.'); },
],
2: [
() => { const a = pick(SAEUREN), wr = [`${F(a.f)} → ${a.h > 1 ? `H<sub>${a.h}</sub><sup>+</sup>` : H} + ${ani(a.r, a.z)}`, `${F(a.f)} → ${k(a.h, H)} + ${ani(a.r, a.z === 1 ? 2 : 1)}`, `${F(a.f)} → ${k(a.h, 'H')} + ${F(a.r)}`, `${F(a.f)} → ${k(a.h, 'H<sup>−</sup>')} + ${F(a.r + '^' + (a.z > 1 ? a.z : '') + '+')}`];
  return T(`Welche Dissoziationsgleichung für ${a.n} ist richtig?`, CH(dissS(a), wr), `<b>${dissS(a)}</b>. Ladungen: ${a.h} · (+1) + (−${a.z}) = 0.`, 'Wasserstoff-Ionen sind einfach positiv; das Säurerest-Ion trägt so viele negative Ladungen, wie H⁺ abgegeben wurden.'); },
() => { const a = pick(SAEUREN); return T(`${a.n} dissoziiert: ${F(a.f)} → ? H<sup>+</sup> + ${F(a.r)}<sup>?</sup>. Gib die Zahl der H⁺-Ionen und die Ladungszahl des Säurerest-Ions an.`, [nm(a.h, 'Zahl H⁺'), nm(a.z, 'Ladungszahl (negativ)')], dissS(a), 'Ladung insgesamt bleibt null.'); },
() => AUS(pick(REAKT.filter(r => r.t === 'saeure'))),
() => { const s = pick([['Die Lösung färbt Universalindikator rot.', 'Beobachtung'], ['In der Lösung sind Wasserstoff-Ionen im Überschuss.', 'Deutung'], ['Beim Einleiten von CO₂ ändert sich die Farbe des Indikators.', 'Beobachtung'], ['Kohlenstoffdioxid hat mit Wasser zu Kohlensäure reagiert.', 'Deutung'], ['Die Lösung leitet den Strom.', 'Beobachtung'], ['Die Säure ist in Ionen dissoziiert.', 'Deutung']]);
  return T(`Beobachtung oder Deutung? <i>${s[0]}</i>`, KAT(s[1], ['Beobachtung', 'Deutung']), `<b>${s[1]}</b>.`, 'Ionen kann man nicht sehen – Aussagen über Ionen sind Deutungen.'); },
() => { const f = pick([['HCl', 'ja'], ['H2SO4', 'ja'], ['HNO3', 'ja'], ['H2O', 'nein'], ['H2', 'nein'], ['CH4', 'nein'], ['H3PO4', 'ja'], ['NaOH', 'nein'], ['NH3', 'nein']]);
  return T(`Gehört ${F(f[0])} zur Stoffklasse der Säuren?`, KAT(f[1], ['ja', 'nein']), f[1] === 'ja' ? `<b>Ja</b>: Es bildet in Wasser H⁺-Ionen und ein Säurerest-Ion.` : `<b>Nein</b>: ${F(f[0])} bildet in Wasser keine H⁺-Ionen und Säurerest-Ionen${f[0] === 'NaOH' ? ' – es ist ein Metallhydroxid' : ''}.`, 'Säure = in Wasser H⁺-Ionen + Säurerest-Ion.'); },
() => { const q = pick([['Warum gießt man beim Verdünnen die Säure ins Wasser und nicht umgekehrt?', 'Es wird sehr heiß; gießt man Wasser in die Säure, kann es schlagartig sieden und Säure herausspritzen.'], ['Warum wird Zucker in konzentrierter Schwefelsäure schwarz?', 'Die Säure entzieht dem Zucker das Wasser; übrig bleibt Kohlenstoff.'], ['Warum leiten saure Lösungen den Strom?', 'Sie enthalten frei bewegliche Ionen (H⁺ und Säurerest-Ionen).']]);
  return T(q[0], CH(q[1], ['Weil Säuren Metalle enthalten.', 'Weil Säuren immer gasförmig sind.', 'Weil Wasser selbst eine Säure ist.']), `<b>${q[1]}</b>`, 'Denk an Wärme, Wasserentzug und Ionen.'); },
],
3: [
() => { const a = pick(SAEUREN), n = R(2, 4); return T(`${n} Teilchen ${F(a.f)} dissoziieren vollständig. Wie viele H⁺-Ionen und wie viele ${a.rn}-Ionen entstehen?`, [nm(n * a.h, 'H⁺-Ionen'), nm(n, a.rn + '-Ionen')], `${n} ${F(a.f)} → ${n * a.h} H<sup>+</sup> + ${n} ${ani(a.r, a.z)}`, 'Jedes Säureteilchen liefert ein Säurerest-Ion und so viele H⁺, wie es H-Atome hat.'); },
() => { const s = pick([['Kalksteinfiguren an alten Kirchen verwittern.', 'Säuren lösen Kalk (Calciumcarbonat).'], ['In manchen Seen in Skandinavien starben die Fische.', 'Das Wasser wurde zu sauer.'], ['Nadelbäume verloren Nadeln, der Boden verarmte.', 'Saurer Regen wäscht Nährstoffe aus dem Boden.']]);
  return T(`Folge des sauren Regens: <i>${s[0]}</i> Welche Erklärung passt?`, CH(s[1], ['Säuren lösen Kalk (Calciumcarbonat).', 'Das Wasser wurde zu sauer.', 'Saurer Regen wäscht Nährstoffe aus dem Boden.', 'Der Regen war zu kalt.']), `<b>${s[1]}</b> Ursache: SO₂ und Stickoxide bilden mit Wasser Säuren.`, 'Säuren lösen Kalk, senken den pH-Wert von Gewässern und laugen Böden aus.'); },
() => { const m = pick([['Rauchgasentschwefelung im Kraftwerk', 'Es wird weniger Schwefeldioxid ausgestoßen.'], ['Katalysator im Auto', 'Stickstoffoxide werden in Stickstoff umgewandelt.'], ['schwefelarmer Diesel', 'Beim Verbrennen entsteht weniger Schwefeldioxid.'], ['Strom aus Wind und Sonne', 'Es wird weniger Kohle verbrannt, also weniger SO₂ und Stickoxide.']]);
  return T(`Wie hilft diese Maßnahme gegen sauren Regen? <i>${m[0]}</i>`, CH(m[1], ['Es wird weniger Schwefeldioxid ausgestoßen.', 'Stickstoffoxide werden in Stickstoff umgewandelt.', 'Beim Verbrennen entsteht weniger Schwefeldioxid.', 'Es wird weniger Kohle verbrannt, also weniger SO₂ und Stickoxide.', 'Der Regen wird wärmer.']), `<b>${m[1]}</b>`, 'Gegen sauren Regen hilft alles, was weniger Nichtmetalloxide in die Luft bringt.'); },
() => { const a = pick(SAEUREN.filter(x => x.ox)); return T(`Ein Nichtmetalloxid reagiert mit Wasser zu ${a.n} (${F(a.f)}). Welches Oxid war es?`, CH(F(a.ox[0][0][1]), SAEUREN.filter(x => x.ox && x !== a).map(x => F(x.ox[0][0][1])).concat([F('CO'), F('NO2')])), `${EQ(a.ox[0], a.ox[1])} – das Oxid ist <b>${a.on}</b>.`, 'Von der Säure H₂O abziehen (bei HNO₃ und H₃PO₄ zuerst die Anzahl anpassen).'); },
() => AUS(pick(REAKT.filter(r => r.t === 'saeure' || (r.t === 'ox' && /S|C|P/.test(r.l[0][1]) && !/Ca|Cu/.test(r.l[0][1])))), 'Erst das Nichtmetalloxid, dann die Säure. '),
() => { const i = pick(IND.filter(x => x[0] !== 'Phenolphthalein')), opts = ['sauer', 'neutral', 'basisch'], w = R(0, 2); return T(`Eine unbekannte Lösung färbt ${i[0]} <b>${i[w + 1]}</b>. Was zeigt das?`, KAT(opts[w], opts), `${i[0]} ist ${i[w + 1]} in <b>${opts[w]}er</b> Lösung. ${w === 0 ? 'Es liegen mehr H⁺-Ionen vor.' : w === 2 ? 'Es liegen mehr OH⁻-Ionen vor.' : 'H⁺ und OH⁻ halten sich die Waage.'}`, 'Schau in die Indikatortabelle.'); },
],
} });

/* ==================== Kompetenzschwerpunkt 6: Basen ==================== */
MODS.push({ id: 'basen', grade: '7/8', short: 'Basen & pH', title: 'Metalloxide und Wasser: Metallhydroxide, basische Lösungen und pH-Wert', area: 'Basen', ks: 'Reaktion von Metalloxiden mit Wasser untersuchen', needs: ['saeuren'],
sum: `
<h3>Metalloxid + Wasser → Metallhydroxid</h3>
<div class="merk">Die Oxide der unedlen Metalle (Gruppe 1 und 2) reagieren mit Wasser zu <b>Metallhydroxiden</b>. Ihre Lösungen sind <b>basisch</b> (alkalisch) und heißen <b>Laugen</b>. Pflichtversuch: Magnesium verbrennen, das weiße Magnesiumoxid in Wasser geben, Phenolphthalein zugeben – die Lösung wird pink.</div>
<table class="t"><tr><td><b>Metalloxid + Wasser</b></td><td><b>Metallhydroxid</b></td><td><b>Lösung</b></td></tr>${HYDROX.map(h => `<tr><td>${EQ(h.ox[0], h.ox[1])}</td><td>${h.n}</td><td>${h.lsg}</td></tr>`).join('')}</table>
<p>Die Oxide edler Metalle (Kupferoxid) reagieren nicht mit Wasser.</p>
<h3>Metallhydroxide: Formeln und Namen</h3>
<div class="merk">Ein Metallhydroxid besteht aus <b>Metall-Ionen</b> und <b>Hydroxid-Ionen OH⁻</b>. Weil OH⁻ einfach negativ ist, braucht ein Metall-Ion so viele OH⁻, wie seine Ladung beträgt: Na⁺ → NaOH, Ca²⁺ → Ca(OH)₂, Al³⁺ → Al(OH)₃.</div>
<p>Die <b>Klammer</b> ist wichtig: Ca(OH)₂ enthält zwei ganze OH-Gruppen, also 2 O und 2 H. CaOH₂ wäre falsch.</p>
<h3>Basen nach Arrhenius</h3>
<div class="merk">Basen sind Stoffe, die in wässriger Lösung <b>Hydroxid-Ionen (OH⁻)</b> bilden. Metallhydroxide dissoziieren in Metall-Ionen und Hydroxid-Ionen. Die OH⁻-Ionen sind das Gemeinsame aller basischen Lösungen.</div>
<table class="t"><tr><td><b>Metallhydroxid</b></td><td><b>Dissoziation</b></td></tr>${HYDROX.map(h => `<tr><td>${h.n}</td><td>${dissB(h)}</td></tr>`).join('')}</table>
<p>Indikatoren zeigen einen <b>Überschuss an Hydroxid-Ionen</b>: Phenolphthalein wird pink, Universalindikator blau bis violett, Rotkohlsaft grün bis gelb.</p>
<h3>Basische Lösungen im Alltag</h3>
<table class="t"><tr><td><b>Stoff</b></td><td><b>Verwendung</b></td></tr><tr><td>Natriumhydroxid (Ätznatron)</td><td>Abflussreiniger, Seifenherstellung, Laugengebäck (verdünnt)</td></tr><tr><td>Calciumhydroxid (Löschkalk)</td><td>Kalkmörtel, Kalkfarbe, Bodenverbesserung, Kalkwasser zum CO₂-Nachweis</td></tr><tr><td>Magnesiumhydroxid</td><td>Tabletten gegen Sodbrennen</td></tr><tr><td>Kaliumhydroxid</td><td>Schmierseife, Batterien</td></tr></table>
<p>Laugen fühlen sich seifig an, weil sie die Fette der Haut zersetzen – sie sind <b>ätzend</b>, oft gefährlicher für die Augen als Säuren. Immer Schutzbrille!</p>
<h3>Der pH-Wert</h3>
<div class="merk">Der <b>pH-Wert</b> gibt an, wie sauer oder basisch eine Lösung ist: <b>pH &lt; 7 sauer</b>, <b>pH = 7 neutral</b>, <b>pH &gt; 7 basisch</b>. Je weiter der Wert von 7 entfernt ist, desto stärker sauer oder basisch ist die Lösung.</div>
<table class="t"><tr><td><b>Lösung</b></td><td><b>pH etwa</b></td><td></td></tr>${PH.map(p => `<tr><td>${p[0]}</td><td>${N(p[1])}</td><td>${PHK(p[1])}</td></tr>`).join('')}</table>
<p><b>Messen:</b> mit Universalindikator-Papier (Farbe mit der Farbskala vergleichen) oder einem pH-Meter. Farben des Universalindikators: rot (pH 1–2) – orange – gelb – grün (7) – blau – violett (pH 12–14).</p>
<p><b>Zusatz (Vorgriff):</b> Ein pH-Schritt bedeutet einen Faktor 10. Eine Lösung mit pH 3 enthält zehnmal so viele H⁺-Ionen wie eine mit pH 4. Verdünnt man eine saure Lösung mit der zehnfachen Wassermenge, steigt ihr pH-Wert etwa um 1 – sie bleibt aber sauer.</p>
<h3>Säuren und Basen im Vergleich</h3>
<table class="t"><tr><td></td><td><b>saure Lösung</b></td><td><b>basische Lösung</b></td></tr><tr><td>Herstellung</td><td>Nichtmetalloxid + Wasser</td><td>Metalloxid + Wasser</td></tr><tr><td>typisches Ion</td><td>H⁺</td><td>OH⁻</td></tr><tr><td>pH</td><td>unter 7</td><td>über 7</td></tr><tr><td>Universalindikator</td><td>rot bis gelb</td><td>blau bis violett</td></tr><tr><td>Phenolphthalein</td><td>farblos</td><td>pink</td></tr><tr><td>Gefahr</td><td>ätzend</td><td>ätzend</td></tr></table>
<div class="fehl"><b>Typische Fehler:</b> Klammer vergessen (CaOH₂); Ca(OH)₂ → Ca²⁺ + OH₂⁻ schreiben (richtig: 2 OH⁻) · „pH 9 ist sauer“ · „Laugen sind harmlos, weil sie nicht sauer sind“ · Metalloxid und Nichtmetalloxid verwechseln · Kupferoxid soll mit Wasser eine Lauge bilden.</div>`,
gens: {
1: [
() => { const p = pick(PH); return T(`${p[0]} hat etwa den pH-Wert ${N(p[1])}. Ist die Lösung sauer, neutral oder basisch?`, KAT(PHK(p[1]), ['sauer', 'neutral', 'basisch']), `pH ${N(p[1])} ${p[1] < 7 ? '&lt;' : p[1] > 7 ? '&gt;' : '='} 7 → <b>${PHK(p[1])}</b>.`, 'Unter 7 sauer, 7 neutral, über 7 basisch.', CF('ph', p[1])); },
() => { const h = pick(HYDROX); return T(`Welche Formel hat <b>${h.n}</b>?`, CH(F(h.f), [F(h.f.replace(/[()]/g, '')), F(h.c[0] + 'OH'), F(h.c[0] + '(OH)2'), F(h.c[0] + '(OH)3'), F(h.c[0] + 'O')]), `${h.c[1]}-Ion ${kat(h.c)} braucht ${h.c[2]} Hydroxid-Ion${h.c[2] > 1 ? 'en' : ''}: <b>${F(h.f)}</b>.`, 'So viele OH⁻, wie die Ladung des Metall-Ions beträgt. Mehrere OH in Klammern.'); },
() => { const h = pick(HYDROX); return T(`Welches Metallhydroxid entsteht aus ${F(h.ox[0][0][1])} und Wasser?`, CH(h.n, HYDROX.filter(x => x !== h).map(x => x.n)), `${EQ(h.ox[0], h.ox[1])} – <b>${h.n}</b>`, 'Das Metall bleibt gleich: Metalloxid → Metallhydroxid.'); },
() => { const i = pick(IND); return T(`Welche Farbe zeigt ${i[0]} in einer basischen Lösung?`, CH(i[3], IND.map(x => x[3]).concat(['rot', 'farblos'])), `${i[0]} basisch: <b>${i[3]}</b>.`, 'Basisch: Universalindikator blau, Phenolphthalein pink, Rotkohl grün.'); },
() => { const h = pick(HYDROX); return T(`Wie viele Hydroxid-Ionen entstehen, wenn ein Teilchen ${F(h.f)} dissoziiert?`, [nm(h.c[2], 'OH⁻-Ionen')], `${dissB(h)} → <b>${h.c[2]}</b>`, 'So viele, wie die Zahl hinter der Klammer angibt (ohne Klammer: 1).'); },
() => { const o = pick([['Na2O', 'ja'], ['CaO', 'ja'], ['MgO', 'ja'], ['K2O', 'ja'], ['CO2', 'nein (es entsteht eine saure Lösung)'], ['SO2', 'nein (es entsteht eine saure Lösung)'], ['CuO', 'nein (es reagiert nicht mit Wasser)']]);
  return T(`Entsteht aus ${F(o[0])} und Wasser eine basische Lösung?`, KAT(o[1], ['ja', 'nein (es entsteht eine saure Lösung)', 'nein (es reagiert nicht mit Wasser)']), `<b>${o[1]}</b>. ${o[1] === 'ja' ? 'Oxide unedler Metalle bilden mit Wasser Metallhydroxide.' : ''}`, 'Metalloxid unedler Metalle → basisch, Nichtmetalloxid → sauer, edle Metalle reagieren nicht.'); },
],
2: [
() => { const h = pick(HYDROX), z = h.c[2]; const wr = [`${F(h.f)} → ${kat(h.c)} + ${F('OH' + (z > 1 ? z : '') + '^-')}`, `${F(h.f)} → ${F(h.c[0] + '^+')} + ${k(z, OH)}`, `${F(h.f)} → ${F(h.c[0])} + ${k(z, 'OH')}`, `${F(h.f)} → ${F(h.c[0] + '^' + (z > 1 ? z : '') + '-')} + ${k(z, 'OH<sup>+</sup>')}`];
  return T(`Welche Dissoziationsgleichung für ${h.n} ist richtig?`, CH(dissB(h), wr), `<b>${dissB(h)}</b>`, 'Metall-Ion positiv, so viele OH⁻ wie seine Ladung.'); },
() => { const p = pick(UI); return T(`Universalindikator-Papier färbt sich <b>${p[1]}</b>. In welchem Bereich liegt der pH-Wert ungefähr?`, CH(p[1] === 'rot' ? 'pH 1–2 (stark sauer)' : p[1] === 'orange' ? 'pH 3–4 (sauer)' : p[1] === 'gelb' ? 'pH 5–6 (schwach sauer)' : p[1] === 'grün' ? 'pH 7 (neutral)' : p[1] === 'violett' ? 'pH 12–14 (stark basisch)' : 'pH 8–11 (basisch)', ['pH 1–2 (stark sauer)', 'pH 3–4 (sauer)', 'pH 5–6 (schwach sauer)', 'pH 7 (neutral)', 'pH 8–11 (basisch)', 'pH 12–14 (stark basisch)']), `${p[1]} → ${p[1] === 'grün' ? 'neutral' : p[1] === 'rot' || p[1] === 'orange' || p[1] === 'gelb' ? 'sauer' : 'basisch'}.`, 'Farbreihe: rot – orange – gelb – grün – blau – violett.', CF('ph', p[0])); },
() => { let a, b; do [a, b] = shuffle(PH).slice(0, 2); while (a[1] === b[1]); const st = pick(['saurer', 'basischer']), pa = a[1], pb = b[1]; const win = st === 'saurer' ? (pa < pb ? a : b) : (pa > pb ? a : b);
  return T(`Welche Lösung ist ${st}: ${a[0]} (pH ${N(pa)}) oder ${b[0]} (pH ${N(pb)})?`, KAT(win[0], [a[0], b[0]]), `${st === 'saurer' ? 'Kleinerer' : 'Größerer'} pH-Wert → ${st}: <b>${win[0]}</b>.`, 'Je kleiner der pH-Wert, desto saurer; je größer, desto basischer.'); },
() => AUS(pick(REAKT.filter(r => r.t === 'base' && r.l[0][1].includes('O')))),
() => { const h = pick(HYDROX); return T(`Wie viele Sauerstoff- und wie viele Wasserstoffatome stecken in ${F(h.f)}?`, [nm(cnt(h.f).O, 'O-Atome'), nm(cnt(h.f).H, 'H-Atome')], `${F(h.f)}: ${cnt(h.f).O} O und ${cnt(h.f).H} H – die Zahl hinter der Klammer gilt für alles in der Klammer.`, 'Die Zahl hinter der Klammer multipliziert den ganzen Klammerinhalt.'); },
() => { const v = pick([['Natriumhydroxid', 'Abflussreiniger und Seifenherstellung'], ['Calciumhydroxid', 'Kalkmörtel und Kohlenstoffdioxid-Nachweis'], ['Magnesiumhydroxid', 'Tabletten gegen Sodbrennen'], ['Kaliumhydroxid', 'Schmierseife']]);
  return T(`Wofür verwendet man <b>${v[0]}</b>?`, CH(v[1], ['Abflussreiniger und Seifenherstellung', 'Kalkmörtel und Kohlenstoffdioxid-Nachweis', 'Tabletten gegen Sodbrennen', 'Schmierseife', 'Füllung von Ballons']), `${v[0]}: <b>${v[1]}</b>.`, 'Abfluss → Natronlauge; Mörtel → Kalk; Magen → Magnesium.'); },
],
3: [
() => { const h = pick(HYDROX), n = R(2, 4), z = h.c[2]; return T(`${n} Teilchen ${F(h.f)} dissoziieren vollständig. Wie viele Metall-Ionen und wie viele Hydroxid-Ionen entstehen?`, [nm(n, h.c[1] + '-Ionen'), nm(n * z, 'OH⁻-Ionen')], `${n} ${F(h.f)} → ${n} ${kat(h.c)} + ${n * z} ${OH}`, 'Je Teilchen ein Metall-Ion und so viele OH⁻, wie die Ladung beträgt.'); },
() => { const p = R(1, 4), s = pick([1, 2]); return T(`Vorgriff: Eine saure Lösung hat pH ${p}. Sie wird mit der ${s === 1 ? 'zehnfachen' : 'hundertfachen'} Wassermenge verdünnt. Welchen pH-Wert hat sie danach ungefähr?`, [ap(p + s, '', 0, 'pH')], `Jede Verdünnung um den Faktor 10 hebt den pH-Wert um 1: ${p} + ${s} = <b>${p + s}</b>. Die Lösung ist weniger sauer, aber immer noch sauer.`, 'Ein pH-Schritt = Faktor 10.'); },
() => { const h = pick(HYDROX.filter(x => x.c[2] === 2)); return T(`Ein Schüler schreibt für ${h.n}: ${F(h.c[0] + 'OH2')}. Was ist falsch?`, CH(`Die Klammer fehlt: ${F(h.f)} enthält zwei ganze OH-Gruppen.`, ['Es müsste ' + F(h.c[0] + 'O2H') + ' heißen.', 'Nichts – die Formel ist richtig.', 'Das Metall-Ion ist einfach positiv.']), `Richtig ist <b>${F(h.f)}</b>. Ohne Klammer gälte die 2 nur für den Wasserstoff.`, 'Wofür gilt der Index 2?'); },
() => { const st = pick([['Kalkwasser', 'Calciumhydroxid-Lösung', 'Ca(OH)2'], ['Natronlauge', 'Natriumhydroxid-Lösung', 'NaOH'], ['Kalilauge', 'Kaliumhydroxid-Lösung', 'KOH']]);
  return T(`<b>${st[0]}</b> ist eine andere Bezeichnung für …`, CH(st[1], ['Calciumhydroxid-Lösung', 'Natriumhydroxid-Lösung', 'Kaliumhydroxid-Lösung', 'Kalksteinpulver', 'Salzsäure']), `${st[0]} = <b>${st[1]}</b> (${F(st[2])} in Wasser).`, 'Lauge = Lösung eines Metallhydroxids.'); },
() => { const r = pick(REAKT.filter(x => x.t === 'base' && !x.l[0][1].includes('O'))); return AUS(r, 'Unedles Metall + Wasser: '); },
() => { const q = pick([['Warum fühlt sich Natronlauge auf der Haut seifig an?', 'Sie zersetzt die Fette der Haut – ein Zeichen für die Ätzwirkung.'], ['Warum sind basische Lösungen für die Augen besonders gefährlich?', 'Sie zerstören Eiweiße und Fette und dringen tief ins Gewebe ein.'], ['Warum leitet Natronlauge den Strom?', 'Sie enthält frei bewegliche Natrium- und Hydroxid-Ionen.']]);
  return T(q[0], CH(q[1], ['Weil Laugen Öl enthalten.', 'Weil Laugen kalt sind.', 'Weil Laugen Säuren sind.']), `<b>${q[1]}</b>`, 'Denk an Ätzwirkung und Ionen.'); },
],
} });

/* ==================== Kompetenzschwerpunkt 7: Neutralisation und Salze ==================== */
MODS.push({ id: 'neutralisation', grade: '7/8', short: 'Neutralisation & Salze', title: 'Neutralisation als Salzbildung, Ionenbindung und Ionengitter', area: 'Salze', ks: 'Neutralisation als eine Salzbildungsreaktion erläutern', needs: ['basen'],
sum: `
<h3>Neutralisation</h3>
<div class="merk"><b>Metallhydroxid-Lösung + Säure-Lösung → Salz-Lösung + Wasser.</b> Dabei reagieren die Wasserstoff-Ionen der Säure mit den Hydroxid-Ionen der Base zu Wassermolekülen: <b>H⁺ + OH⁻ → H₂O</b>. Das ist die <b>Neutralisation</b>.</div>
<p><b>Pflichtversuch:</b> Zu verdünnter Natronlauge mit einigen Tropfen Universalindikator (blau) tropft man unter Rühren verdünnte Salzsäure. Die Farbe wechselt über Blaugrün nach <b>Grün</b> – jetzt ist die Lösung <b>neutral</b> (pH 7). Ein Tropfen mehr, und sie wird gelb-rot. Die Lösung erwärmt sich: Die Neutralisation ist <b>exotherm</b>. Dampft man die neutrale Lösung ein, bleibt Kochsalz zurück.</p>
<p>Natriumhydroxid + Salzsäure → Natriumchlorid + Wasser<br><b>NaOH + HCl → NaCl + H₂O</b></p>
<div class="merk">Neutral ist die Lösung, wenn genau so viele OH⁻-Ionen wie H⁺-Ionen zusammenkommen. Die Metall-Ionen und Säurerest-Ionen reagieren nicht – sie bleiben in der Lösung und bilden das Salz.</div>
<h3>Wie viel Base für wie viel Säure?</h3>
<p>Jedes H⁺ braucht ein OH⁻. Schwefelsäure liefert 2 H⁺, also braucht ein Teilchen H₂SO₄ <b>zwei</b> NaOH: 2 NaOH + H₂SO₄ → Na₂SO₄ + 2 H₂O. Calciumhydroxid liefert 2 OH⁻, also reicht es für <b>zwei</b> HCl: Ca(OH)₂ + 2 HCl → CaCl₂ + 2 H₂O.</p>
<p>Bei gleich konzentrierten Lösungen sind die nötigen Volumen proportional: Brauchen 10 ml Lauge 8 ml Säure, dann brauchen 25 ml Lauge 20 ml Säure.</p>
<h3>Salze nach Arrhenius</h3>
<div class="merk"><b>Salze</b> sind Stoffe, die aus <b>Metall-Ionen</b> (positiv) und <b>Säurerest-Ionen</b> (negativ) aufgebaut sind. In Wasser dissoziieren sie in diese Ionen: CaCl₂ → Ca²⁺ + 2 Cl⁻.</div>
<p><b>Name</b> = Metall + Säurerest: Natrium<b>chlorid</b>, Calcium<b>sulfat</b>, Kalium<b>nitrat</b>, Natrium<b>carbonat</b>, Magnesium<b>phosphat</b>.</p>
<p><b>Formel aufstellen</b> (Ladungen müssen sich ausgleichen) am Beispiel Aluminiumsulfat: Al³⁺ und SO₄²⁻. Kleinstes gemeinsames Vielfaches von 3 und 2 ist 6 → 2 Al³⁺ (6+) und 3 SO₄²⁻ (6−) → <b>Al₂(SO₄)₃</b>. Mehratomige Ionen kommen in Klammern, wenn sie mehrfach vorkommen.</p>
<table class="t"><tr><td></td>${AN.filter(a => ['Cl', 'SO4', 'NO3', 'CO3', 'PO4'].includes(a[0])).map(a => `<td><b>${a[1]}</b> ${ani(a[0], a[2])}</td>`).join('')}</tr>${CAT.filter(c => ['Na', 'Mg', 'Ca', 'Al', 'K'].includes(c[0])).map(c => `<tr><td><b>${c[1]}</b> ${kat(c)}</td>${AN.filter(a => ['Cl', 'SO4', 'NO3', 'CO3', 'PO4'].includes(a[0])).map(a => `<td>${F(salt(c, a).f)}</td>`).join('')}</tr>`).join('')}</table>
<h3>Ionenbindung und Ionengitter</h3>
<div class="merk">Positive und negative Ionen ziehen sich elektrisch an. Diese Anziehung zwischen entgegengesetzt geladenen Ionen heißt <b>Ionenbindung</b>. Die Ionen ordnen sich zu einem regelmäßigen <b>Ionengitter</b>: Im Natriumchlorid ist jedes Na⁺ von 6 Cl⁻ umgeben und jedes Cl⁻ von 6 Na⁺. Es gibt keine einzelnen „NaCl-Moleküle“ – die Formel gibt nur das Zahlenverhältnis 1 : 1 an.</div>
<p>Die Ionenbindung entsteht oft schon bei der Reaktion eines Metalls mit einem Nichtmetall: Natrium gibt je ein Elektron an Chlor ab (2 Na + Cl₂ → 2 NaCl), aus den Atomen werden Ionen.</p>
<h3>Struktur und Eigenschaften der Salze</h3>
<table class="t"><tr><td><b>Eigenschaft</b></td><td><b>Erklärung</b></td></tr><tr><td>hohe Schmelztemperatur (NaCl 801 °C)</td><td>Die starke Anziehung vieler Ionen im Gitter muss überwunden werden.</td></tr><tr><td>hart, aber spröde</td><td>Verschiebt man eine Schicht um ein Ion, stehen sich gleich geladene Ionen gegenüber, stoßen sich ab – der Kristall bricht.</td></tr><tr><td>fest: leitet nicht; Schmelze und Lösung: leiten</td><td>Nur frei bewegliche Ionen können Ladung transportieren.</td></tr><tr><td>viele lösen sich in Wasser</td><td>Wasser-Dipole umhüllen die Ionen und lösen sie aus dem Gitter.</td></tr><tr><td>regelmäßige Kristalle (Kochsalz: Würfel)</td><td>Das Gitter ist regelmäßig aufgebaut.</td></tr></table>
<p><b>Vergleich mit Metallen:</b> Metalle sind verformbar und leiten fest (Elektronengas); Salze sind spröde und leiten nur gelöst oder geschmolzen (Ionen).</p>
<h3>Neutralisation im Alltag und in der Umwelt</h3>
<ul><li><b>Sodbrennen:</b> Zu viel Magensäure (Salzsäure) wird mit Magnesiumhydroxid- oder Carbonat-Tabletten neutralisiert.</li><li><b>Saure Böden:</b> Bauern und Förster kalken Felder und Wälder.</li><li><b>Abwasser:</b> Saure oder basische Abwässer aus Fabriken müssen vor dem Einleiten neutralisiert werden, sonst sterben Tiere und Pflanzen im Fluss.</li><li><b>Zahnpasta</b> neutralisiert Säuren, die Bakterien aus Zucker bilden.</li><li><b>Dünger:</b> Ammoniumnitrat oder Kaliumsulfat sind Salze aus Neutralisationen.</li></ul>
<div class="fehl"><b>Typische Fehler:</b> „Neutralisation heißt, die Säure verschwindet“ (sie wird zu Salz und Wasser) · Salzformel ohne Ladungsausgleich (CaCl statt CaCl₂) · Klammer bei mehratomigen Ionen vergessen · glauben, festes Salz leite · Salzkristall für verformbar halten · neutral = „gar keine Ionen“ (es sind Na⁺ und Cl⁻ gelöst).</div>`,
gens: {
1: [
() => { const h = pick(HYDROX), a = pick(SAEUREN); const { s } = neutr(h, a); return T(`Welches Salz entsteht bei der Neutralisation von ${h.n} mit ${a.n}?`, CH(s.name, [h.c[1] + 'hydroxid', h.c[1] + 'oxid', ...shuffle(AN.filter(x => x[0] !== a.r && x[0] !== 'OH' && x[0] !== 'O')).slice(0, 2).map(x => h.c[1] + x[1].toLowerCase())]), `${h.n} + ${a.n} → <b>${s.name}</b> + Wasser`, 'Name des Salzes: Metall aus der Base + Säurerest der Säure.'); },
() => T('Welche Teilchen reagieren bei jeder Neutralisation miteinander?', CH('Wasserstoff-Ionen und Hydroxid-Ionen zu Wassermolekülen', ['Metall-Ionen und Säurerest-Ionen zu Wasser', 'Wassermoleküle zu Wasserstoff und Sauerstoff', 'Metallatome und Sauerstoffmoleküle']), 'Bei jeder Neutralisation: <b>H⁺ + OH⁻ → H₂O</b>. Metall- und Säurerest-Ionen bleiben gelöst.', 'Was macht die Lösung sauer, was basisch?'),
() => { const c = pick(CAT), a = pick(AN.filter(x => x[0] !== 'OH' && x[0] !== 'O')), s = salt(c, a); return T(`Wie heißt das Salz ${F(s.f)}?`, CH(s.name, [c[1] + AN.filter(x => x !== a && x[0] !== 'OH')[R(0, 7)][1].toLowerCase(), CAT.filter(x => x !== c)[R(0, 7)][1] + a[1].toLowerCase(), c[1] + 'hydroxid', c[1] + a[1].toLowerCase().replace('id', 'it')]), `${F(s.f)} = <b>${s.name}</b>`, 'Erst das Metall, dann der Säurerest mit seiner Endung (-id, -at, -it).'); },
() => { const p = pick([['fest', 'leitet nicht'], ['in Wasser gelöst', 'leitet'], ['geschmolzen', 'leitet']]); return T(`Leitet Kochsalz <b>${p[0]}</b> den elektrischen Strom?`, KAT(p[1], ['leitet', 'leitet nicht']), `<b>${p[1]}</b>: ${p[1] === 'leitet' ? 'Die Ionen sind frei beweglich.' : 'Die Ionen sitzen fest im Gitter.'}`, 'Strom braucht frei bewegliche geladene Teilchen.', CF('gitterNaCl')); },
() => { const i = pick([['blau', 'basisch – es muss noch Säure dazu'], ['grün', 'neutral – fertig'], ['rot', 'sauer – es war zu viel Säure']]); return T(`Neutralisation von Natronlauge mit Salzsäure, Universalindikator in der Lösung. Die Lösung ist jetzt <b>${i[0]}</b>. Was bedeutet das?`, KAT(i[1], ['basisch – es muss noch Säure dazu', 'neutral – fertig', 'sauer – es war zu viel Säure']), `<b>${i[1]}</b>`, 'Grün = pH 7.'); },
() => { const c = pick(CAT), a = pick(AN.filter(x => x[0] !== 'OH' && x[0] !== 'O')), s = salt(c, a); return T(`Aus welchen Ionen ist ${s.name} (${F(s.f)}) aufgebaut?`, CH(`${kat(c)} und ${ani(a[0], a[2])}`, [`${F(c[0])} und ${F(a[0])}`, `${kat(c)} und ${OH}`, `${H} und ${ani(a[0], a[2])}`, `${F(c[0] + '^' + (c[2] > 1 ? c[2] : '') + '-')} und ${F(a[0] + '^' + (a[2] > 1 ? a[2] : '') + '+')}`]), `${s.name}: <b>${kat(c)}</b> und <b>${ani(a[0], a[2])}</b> im Verhältnis ${s.nc} : ${s.na}.`, 'Metall-Ion positiv, Säurerest-Ion negativ.'); },
],
2: [
() => { const c = pick(CAT), a = pick(AN.filter(x => x[0] !== 'OH')), s = salt(c, a), alt = [[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]].filter(([x, y]) => x !== s.nc || y !== s.na).map(([x, y]) => F(saltF(c, a, x, y)));
  return T(`Stelle die Formel auf: <b>${s.name}</b> aus ${kat(c)} und ${ani(a[0], a[2])}.`, CH(F(s.f), alt), `Ladungen ${c[2]}+ und ${a[2]}−: kgV = ${s.nc * c[2]} → ${s.nc} ${c[1]}-Ion${s.nc > 1 ? 'en' : ''}, ${s.na} ${a[1]}-Ion${s.na > 1 ? 'en' : ''}: <b>${F(s.f)}</b>`, 'Positive und negative Ladungen müssen gleich groß sein.'); },
() => { const h = pick(HYDROX), a = pick(SAEUREN), { eq } = neutr(h, a); return AUS(eq); },
() => { const c = pick(CAT), a = pick(AN.filter(x => x[0] !== 'OH' && x[0] !== 'O')), s = salt(c, a); return T(`${F(s.f)} löst sich in Wasser und dissoziiert. Wie viele ${c[1]}-Ionen und wie viele ${a[1]}-Ionen entstehen aus einer Formeleinheit?`, [nm(s.nc, c[1] + '-Ionen'), nm(s.na, a[1] + '-Ionen')], `${F(s.f)} → ${k(s.nc, kat(c))} + ${k(s.na, ani(a[0], a[2]))}`, 'Die Indizes (und die Zahl hinter der Klammer) geben die Zahl der Ionen an.'); },
() => { const a = pick(SAEUREN), h = pick(HYDROX); const { eq } = neutr(h, a); return T(`Wie viele Teilchen ${F(h.f)} braucht man, um ein Teilchen ${F(a.f)} genau zu neutralisieren? (Es können auch Bruchteile sein, z. B. 0,5.)`, [ap(eq.l[0][0] / eq.l[1][0], '', 2, 'Teilchen')], `${a.n} liefert ${a.h} H⁺, ${h.n} liefert ${h.c[2]} OH⁻: ${a.h} : ${h.c[2]} = <b>${N(eq.l[0][0] / eq.l[1][0])}</b>. Gleichung: ${EQ(eq.l, eq.r)}`, 'Jedes H⁺ braucht genau ein OH⁻.'); },
() => { const s = pick([['Kochsalzkristalle sind würfelförmig.', 'Das Ionengitter ist regelmäßig aufgebaut.'], ['Ein Salzkristall zerspringt beim Hammerschlag.', 'Verschobene Schichten bringen gleich geladene Ionen zusammen; sie stoßen sich ab.'], ['Kochsalz schmilzt erst bei 801 °C.', 'Die starke Anziehung zwischen den Ionen im Gitter muss überwunden werden.'], ['Salzlösung leitet den Strom.', 'Die Ionen sind in der Lösung frei beweglich.']]);
  return T(`Erkläre mit dem Bau der Salze: <i>${s[0]}</i>`, CH(s[1], ['Das Ionengitter ist regelmäßig aufgebaut.', 'Verschobene Schichten bringen gleich geladene Ionen zusammen; sie stoßen sich ab.', 'Die starke Anziehung zwischen den Ionen im Gitter muss überwunden werden.', 'Die Ionen sind in der Lösung frei beweglich.', 'Salze enthalten freie Elektronen.']), `<b>${s[1]}</b>`, 'Denk an Ionen, Gitter, Anziehung und Abstoßung.', CF('gitterNaCl')); },
() => { const a = R(4, 20), b = R(4, 20), c = pick([2, 3, 5, 1.5]); return T(`${a} ml Natronlauge werden von ${b} ml Salzsäure genau neutralisiert. Wie viel Salzsäure braucht man für ${N(a * c)} ml der gleichen Natronlauge?`, [ap(b * c, 'ml', 1)], `${N(a * c)} ml sind das ${N(c)}-Fache von ${a} ml → ${N(c)} · ${b} ml = <b>${N(b * c)} ml</b>`, 'Gleiche Lösungen: Die Volumen sind proportional.'); },
],
3: [
() => { const h = pick(HYDROX.filter(x => x.c[2] === 2)), a = pick(SAEUREN.filter(x => x.h !== 2)), { eq } = neutr(h, a); return AUS(eq, 'Knifflig: '); },
() => { const h = pick(HYDROX), a = pick(SAEUREN); const s = salt(h.c, anion(a.r)); return T(`Schreibe die Neutralisation von ${h.n} mit ${a.n} in Ionenschreibweise. Welche Ionen sind „Zuschauer“ und reagieren gar nicht?`, CH(`${kat(h.c)} und ${ani(a.r, a.z)}`, [`${H} und ${OH}`, `${kat(h.c)} und ${OH}`, `${H} und ${ani(a.r, a.z)}`]), `Es reagieren nur H⁺ + OH⁻ → H₂O. Die Zuschauer-Ionen <b>${kat(h.c)}</b> und <b>${ani(a.r, a.z)}</b> bleiben gelöst – beim Eindampfen bilden sie ${s.name}.`, 'Welche Ionen findet man nach der Reaktion unverändert in der Lösung?'); },
() => { const s = pick([['Gegen Sodbrennen nimmt man Magnesiumhydroxid-Tabletten.', 'Die überschüssige Magensäure (Salzsäure) wird neutralisiert.'], ['Förster streuen Kalk auf versauerte Waldböden.', 'Der Kalk neutralisiert die Säuren im Boden.'], ['Eine Fabrik leitet ihr saures Abwasser erst nach einer Behandlung in den Fluss.', 'Das Abwasser wird neutralisiert, damit Tiere und Pflanzen im Fluss nicht geschädigt werden.']]);
  return T(`Warum? <i>${s[0]}</i>`, CH(s[1], ['Die überschüssige Magensäure (Salzsäure) wird neutralisiert.', 'Der Kalk neutralisiert die Säuren im Boden.', 'Das Abwasser wird neutralisiert, damit Tiere und Pflanzen im Fluss nicht geschädigt werden.', 'Damit es besser schmeckt.']), `<b>${s[1]}</b>`, 'Neutralisation: H⁺ + OH⁻ → H₂O – überschüssige Säure wird unschädlich.'); },
() => { const c = pick(CAT.filter(x => x[2] > 1)), a = pick(AN.filter(x => x[3] && x[0] !== 'OH' && x[2] < 3)), s = salt(c, a); const at = cnt(s.f), tot = Object.values(at).reduce((x, y) => x + y, 0);
  return T(`Wie viele Atome sind in der Formeleinheit ${F(s.f)} insgesamt gebunden?`, [nm(tot, 'Atome')], `${Object.entries(at).map(([e, n]) => `${n} ${e}`).join(' + ')} = <b>${tot}</b>`, 'Die Zahl hinter der Klammer multipliziert alles in der Klammer.'); },
() => T('Natriumchlorid und Kupfer sind beide fest und kristallin. Welche Aussage erklärt, warum Kupfer verformbar ist, Natriumchlorid aber spröde?', CH('Im Metall hält das Elektronengas verschobene Schichten zusammen; im Salz stoßen sich verschobene gleich geladene Ionen ab.', ['Kupfer ist weicher, weil es leichter ist.', 'Natriumchlorid enthält Moleküle, Kupfer Ionen.', 'Im Salz gibt es keine Anziehung zwischen den Teilchen.']), 'Metallbindung: Atomrümpfe im Elektronengas – Schichten gleiten. Ionenbindung: Verschiebung bringt + neben + → Abstoßung → Bruch.', 'Vergleiche, was nach dem Verschieben einer Schicht passiert.', CF('sproede')),
() => { const v = R(10, 30), w = pick([10, 20, 25]); return T(`${w} ml Salzsäure werden mit Universalindikator versetzt und tropfenweise mit Natronlauge neutralisiert. Nach ${v} ml ist die Lösung grün. Wie viel Natronlauge braucht man für die doppelte Menge Salzsäure, wenn die Lauge nur halb so konzentriert ist?`, [ap(v * 4, 'ml', 0)], `Doppelte Säure → doppelte Lauge; halbe Konzentration → noch einmal doppelt so viel: ${v} · 2 · 2 = <b>${v * 4} ml</b>`, 'Zwei Schritte: erst die doppelte Säure, dann die schwächere Lauge.'); },
],
} });

/* ==================== Kompetenzschwerpunkt 8: Systematik ==================== */
const WEGE = [
  ['Metallhydroxid + Säure', 'Salz + Wasser', 'Neutralisation'], ['Metalloxid + Säure', 'Salz + Wasser', 'Salzbildung aus Metalloxid'], ['unedles Metall + Säure', 'Salz + Wasserstoff', 'Salzbildung aus Metall'],
  ['Metall + Nichtmetall', 'Salz', 'Salzbildung aus den Elementen'], ['Salzlösung + Salzlösung', 'schwer lösliches Salz (Niederschlag) + Salzlösung', 'Fällungsreaktion'], ['Metallhydroxid-Lösung + Nichtmetalloxid', 'Salz + Wasser', 'Salzbildung aus Nichtmetalloxid'],
];
const NACHW = [['Chlorid-Ionen', 'Silbernitrat-Lösung', 'weißer Niederschlag (Silberchlorid)'], ['Sulfat-Ionen', 'Bariumchlorid-Lösung', 'weißer Niederschlag (Bariumsulfat)'], ['Carbonat-Ionen', 'verdünnte Säure, Gas in Kalkwasser leiten', 'Aufschäumen; Kalkwasser wird trüb'], ['Kohlenstoffdioxid', 'Kalkwasser', 'Kalkwasser wird trüb'], ['Wasserstoff', 'Knallgasprobe', 'Pfeifen oder Plopp'], ['Sauerstoff', 'Glimmspanprobe', 'Span flammt auf'], ['Wasser', 'weißes Kupfersulfat', 'wird blau'], ['saure Lösung', 'Universalindikator', 'rot bis gelb'], ['basische Lösung', 'Phenolphthalein', 'pink']];
const RG = [['Zink als Pulver oder als Granalie (Körnchen) in Salzsäure', 'als Pulver', 'größere Oberfläche (Zerteilungsgrad)', 'als Granalie'], ['Magnesium in Salzsäure bei 20 °C oder bei 50 °C', 'bei 50 °C', 'höhere Temperatur – Teilchen stoßen häufiger und heftiger zusammen', 'bei 20 °C'], ['Marmor in verdünnter oder in stärker konzentrierter Salzsäure', 'in stärker konzentrierter', 'höhere Konzentration – mehr Teilchen, mehr Zusammenstöße', 'in verdünnter'], ['Brausetablette ganz oder zerdrückt in Wasser', 'zerdrückt', 'größere Oberfläche (Zerteilungsgrad)', 'ganz'], ['Eierschale in kaltem oder warmem Essig', 'in warmem', 'höhere Temperatur', 'in kaltem'], ['Wasserstoffperoxid mit oder ohne Braunstein', 'mit Braunstein', 'Katalysator – setzt die Aktivierungsenergie herab', 'ohne Braunstein']];
const EDEL = [['Magnesium', 'ja'], ['Zink', 'ja'], ['Eisen', 'ja'], ['Aluminium', 'ja'], ['Calcium', 'ja'], ['Kupfer', 'nein'], ['Silber', 'nein'], ['Gold', 'nein']];
const REIHE = [['Calcium', 'Calciumoxid', 'Calciumhydroxid', 'Calciumcarbonat (Salz)'], ['Magnesium', 'Magnesiumoxid', 'Magnesiumhydroxid', 'Magnesiumchlorid (Salz)'], ['Natrium', 'Natriumoxid', 'Natriumhydroxid', 'Natriumsulfat (Salz)'], ['Kohlenstoff', 'Kohlenstoffdioxid', 'Kohlensäure', 'Calciumcarbonat (Salz)'], ['Schwefel', 'Schwefeldioxid', 'schweflige Säure', 'Natriumsulfit (Salz)']];
const KALK = [['Kalk brennen', 'CaCO3 → CaO + CO2', 'Calciumcarbonat wird bei etwa 900 °C zu Branntkalk; Kohlenstoffdioxid entweicht.'], ['Kalk löschen', 'CaO + H2O → Ca(OH)2', 'Branntkalk reagiert heftig mit Wasser zu Löschkalk.'], ['Mörtel bindet ab', 'Ca(OH)2 + CO2 → CaCO3 + H2O', 'Löschkalk nimmt CO₂ aus der Luft auf und wird wieder zu hartem Kalkstein.']];
const fq = s => s.replace(/([A-Za-z)]+\d*\(?[A-Za-z0-9]*\)?\d*)/g, m => F(m));

MODS.push({ id: 'systematik', grade: '7/8', short: 'Systematik & Nachweise', title: 'Säuren, Basen und Salze vergleichen und systematisieren', area: 'Systematik', ks: 'Säuren, Basen und Salze vergleichen und systematisieren', needs: ['neutralisation'],
sum: `
<h3>Wege zu Salzen</h3>
<div class="merk">Salze entstehen auf vielen Wegen. Immer kommen dabei <b>Metall-Ionen</b> und <b>Säurerest-Ionen</b> (bzw. Nichtmetall-Ionen) zusammen.</div>
<table class="t"><tr><td><b>Ausgangsstoffe</b></td><td><b>Produkte</b></td><td><b>Beispiel</b></td></tr>
<tr><td>Metallhydroxid + Säure</td><td>Salz + Wasser</td><td>NaOH + HCl → NaCl + H₂O</td></tr>
<tr><td>Metalloxid + Säure</td><td>Salz + Wasser</td><td>CuO + H₂SO₄ → CuSO₄ + H₂O</td></tr>
<tr><td>unedles Metall + Säure</td><td>Salz + Wasserstoff</td><td>Mg + 2 HCl → MgCl₂ + H₂</td></tr>
<tr><td>Metall + Nichtmetall</td><td>Salz</td><td>2 Na + Cl₂ → 2 NaCl</td></tr>
<tr><td>Metallhydroxid-Lösung + Nichtmetalloxid</td><td>Salz + Wasser</td><td>Ca(OH)₂ + CO₂ → CaCO₃ + H₂O</td></tr>
<tr><td>Salzlösung + Salzlösung</td><td>schwer lösliches Salz + Salzlösung</td><td>AgNO₃ + NaCl → AgCl↓ + NaNO₃</td></tr></table>
<p><b>Unedle Metalle</b> (Magnesium, Zink, Eisen, Aluminium) reagieren mit verdünnten Säuren unter Bildung von Wasserstoff (Pflichtversuch). <b>Edle Metalle</b> wie Kupfer, Silber und Gold reagieren nicht. Je unedler, desto heftiger.</p>
<h3>Metallhydroxide aus Metall und Wasser</h3>
<p>Sehr unedle Metalle reagieren schon mit Wasser: <b>unedles Metall + Wasser → Metallhydroxid + Wasserstoff</b>. Natrium und Kalium reagieren heftig (Natrium flitzt als Kugel über das Wasser), Calcium zügig, Magnesium nur mit heißem Wasser. Mit Phenolphthalein wird die Lösung pink.</p>
<p>2 Na + 2 H₂O → 2 NaOH + H₂ · Ca + 2 H₂O → Ca(OH)₂ + H₂</p>
<h3>Ordnung in die Stoffklassen: genetische Reihen</h3>
<div class="merk"><b>Nichtmetall → Nichtmetalloxid → Säure</b> (mit Sauerstoff, dann mit Wasser).<br><b>Metall → Metalloxid → Metallhydroxid</b> (mit Sauerstoff, dann mit Wasser).<br>Treffen beide Reihen zusammen, entsteht ein <b>Salz</b>.</div>
<p>Beispiel <b>Calciumcarbonat</b> (Kalkstein, Kreide, Marmor, Eierschale) – mehrere Wege:<br>Ca(OH)₂ + CO₂ → CaCO₃ + H₂O (Kalkwasser wird trüb)<br>CaO + CO₂ → CaCO₃<br>Fällung aus Calciumchlorid- und Natriumcarbonat-Lösung: CaCl₂ + Na₂CO₃ → CaCO₃↓ + 2 NaCl.</p>
<h3>Der technische Kalkkreislauf</h3>
<table class="t"><tr><td><b>Schritt</b></td><td><b>Gleichung</b></td><td><b>Was passiert</b></td></tr>${KALK.map(x => `<tr><td>${x[0]}</td><td>${fq(x[1])}</td><td>${x[2]}</td></tr>`).join('')}</table>
<p>Am Ende ist wieder Calciumcarbonat entstanden – ein Kreislauf. Das Brennen ist endotherm, das Löschen stark exotherm.</p>
<h3>Ionennachweise</h3>
<table class="t"><tr><td><b>Nachweis von</b></td><td><b>Nachweismittel</b></td><td><b>positives Ergebnis</b></td></tr>${NACHW.map(n => `<tr><td>${n[0]}</td><td>${n[1]}</td><td>${n[2]}</td></tr>`).join('')}</table>
<p><b>Fällungsreaktion in Ionenschreibweise:</b> Ag⁺ + Cl⁻ → AgCl↓ · Ba²⁺ + SO₄²⁻ → BaSO₄↓ · Ca²⁺ + CO₃²⁻ → CaCO₃↓. Der Pfeil nach unten bedeutet: fällt als Feststoff aus (Niederschlag). Die übrigen Ionen sind Zuschauer.</p>
<p><b>Carbonat-Nachweis:</b> Säure auf die Probe (Kalkstein, Eierschale) tropfen – es schäumt. Das Gas in Kalkwasser leiten – Trübung zeigt CO₂ und damit Carbonat: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂.</p>
<h3>Ionenschreibweise in Reaktionsgleichungen</h3>
<p>Gelöste Salze, Säuren und Basen schreibt man als Ionen. Ionen, die auf beiden Seiten unverändert stehen, sind <b>Zuschauer-Ionen</b> und werden gestrichen:</p>
<p>Na⁺ + OH⁻ + H⁺ + Cl⁻ → Na⁺ + Cl⁻ + H₂O &nbsp;⟹&nbsp; <b>H⁺ + OH⁻ → H₂O</b></p>
<p>Die gekürzte Gleichung zeigt, was wirklich passiert – und dass alle Neutralisationen im Kern gleich sind.</p>
<h3>Reaktionsgeschwindigkeit</h3>
<div class="merk">Teilchen reagieren nur, wenn sie <b>zusammenstoßen</b> – und zwar heftig genug. Alles, was mehr und heftigere Zusammenstöße bewirkt, beschleunigt die Reaktion.</div>
<table class="t"><tr><td><b>Einfluss</b></td><td><b>Wirkung</b></td><td><b>Teilchenerklärung</b></td></tr><tr><td>Temperatur höher</td><td>schneller (Faustregel: +10 °C → etwa doppelt so schnell)</td><td>Teilchen schneller, Stöße häufiger und heftiger</td></tr><tr><td>Zerteilungsgrad höher (Pulver statt Stück)</td><td>schneller</td><td>größere Oberfläche, mehr Teilchen erreichbar</td></tr><tr><td>Konzentration höher</td><td>schneller</td><td>mehr Teilchen im gleichen Raum, mehr Stöße</td></tr><tr><td>Katalysator (Vorgriff)</td><td>schneller</td><td>senkt die Aktivierungsenergie, wird nicht verbraucht</td></tr></table>
<p>Messen kann man die Geschwindigkeit z. B. über das Gasvolumen pro Minute (Kolbenprober) oder über die Zeit, bis eine Tablette aufgelöst ist. Beim Planen gilt Variablenkontrolle: immer nur eine Bedingung ändern.</p>
<h3>Merkmale chemischer Reaktionen</h3>
<div class="merk">Jede chemische Reaktion hat drei Merkmale: <b>Stoffumwandlung</b> (neue Stoffe), <b>Energieumwandlung</b> (exotherm oder endotherm) und auf Teilchenebene den <b>Umbau von Teilchen</b>: Bindungen werden gelöst und neu geknüpft, Ionen entstehen oder vereinigen sich. Die Atome bleiben erhalten.</div>
<h3>Salze in Sachsen-Anhalt</h3>
<p>Sachsen-Anhalt ist ein Salzland. <b>Halle</b> verdankt seinen Reichtum der Salzsiederei; die Salzsieder hießen <b>Halloren</b>. In <b>Bad Dürrenberg</b> und <b>Schönebeck (Bad Salzelmen)</b> stehen <b>Gradierwerke</b>: Sole rieselt über Reisigwände, Wasser verdunstet, die Sole wird salziger – so brauchte man weniger Brennstoff zum Sieden. <b>Staßfurt</b> gilt als Wiege des Kalibergbaus: Hier wurden Kalisalze zuerst als Dünger abgebaut. Bewerten lässt sich, wie Salz Wohlstand brachte, aber auch Landschaft und Flüsse belastet (Salzabwässer, Abraumhalden).</p>
<div class="fehl"><b>Typische Fehler:</b> „Kupfer löst sich in Salzsäure unter Wasserstoffbildung“ · Metall + Säure → Salz + Wasser (es entsteht Wasserstoff) · Chlorid mit Bariumchlorid nachweisen wollen · Zuschauer-Ionen in der Ionengleichung stehen lassen · bei Versuchen zur Reaktionsgeschwindigkeit mehrere Bedingungen gleichzeitig ändern · Kalkwasser-Trübung als Nachweis für Sauerstoff deuten.</div>`,
gens: {
1: [
() => { const w = pick(WEGE); return T(`Welche Produkte entstehen? <b>${w[0]}</b> → ?`, CH(w[1], WEGE.map(x => x[1]).concat(['Säure + Wasserstoff'])), `${w[0]} → <b>${w[1]}</b> (${w[2]})`, 'Metall + Säure gibt Wasserstoff; Oxid oder Hydroxid + Säure gibt Wasser.'); },
() => { const n = pick(NACHW); return T(`Womit weist man <b>${n[0]}</b> nach?`, CH(n[1], NACHW.map(x => x[1])), `${n[0]}: <b>${n[1]}</b> → ${n[2]}.`, 'Chlorid → Silbernitrat, Sulfat → Bariumchlorid, Carbonat → Säure + Kalkwasser.', CF('nachweis')); },
() => { const e = pick(EDEL); return T(`Reagiert <b>${e[0]}</b> mit verdünnter Salzsäure unter Bildung von Wasserstoff?`, KAT(e[1], ['ja', 'nein']), e[1] === 'ja' ? `<b>Ja</b> – ${e[0]} ist unedel.` : `<b>Nein</b> – ${e[0]} ist edel (bzw. halbedel) und reagiert nicht mit verdünnter Salzsäure.`, 'Unedle Metalle verdrängen den Wasserstoff aus der Säure, edle nicht.'); },
() => { const r = pick(RG); return T(`Wo läuft die Reaktion schneller ab? <i>${r[0]}</i>`, CH(r[1], [r[3], 'in beiden gleich schnell']), `<b>${r[1]}</b> – ${r[2]}.`, 'Temperatur, Zerteilungsgrad, Konzentration, Katalysator.', CF('rg')); },
() => { const n = pick(NACHW.slice(0, 3)); return T(`Zu einer Probe gibt man ${n[1]}. Beobachtung: <i>${n[2]}</i>. Was wurde nachgewiesen?`, CH(n[0], NACHW.map(x => x[0])), `<b>${n[0]}</b>.`, 'Ordne Nachweismittel und Beobachtung zu.'); },
() => { const s = pick(KALK); return T(`Kalkkreislauf: Welcher Schritt ist das? <i>${s[2]}</i>`, CH(s[0], KALK.map(x => x[0])), `<b>${s[0]}</b>: ${fq(s[1])}`, 'Brennen (Hitze) → Löschen (Wasser) → Abbinden (CO₂ aus der Luft).'); },
],
2: [
() => AUS(pick(REAKT.filter(r => r.t === 'salz'))),
() => { const r = pick(REIHE), i = R(1, 3), wr = REIHE.filter(x => x !== r).map(x => x[i]); return T(`Ergänze die genetische Reihe: ${r.map((x, j) => (j === i ? '<b>?</b>' : x)).join(' → ')}`, CH(r[i], wr), `${r.map((x, j) => (j === i ? `<b>${x}</b>` : x)).join(' → ')}`, 'Element → Oxid → Säure oder Metallhydroxid → Salz.', CF('reihe')); },
() => { const p = pick([['Ag^+', 'Cl^-', 'AgCl', 'Silberchlorid'], ['Ba^2+', 'SO4^2-', 'BaSO4', 'Bariumsulfat'], ['Ca^2+', 'CO3^2-', 'CaCO3', 'Calciumcarbonat']]);
  return T(`Welcher Niederschlag entsteht in der Fällungsreaktion ${F(p[0])} + ${F(p[1])} → ?`, CH(`${F(p[2])} (${p[3]})`, ['AgCl (Silberchlorid)', 'BaSO4 (Bariumsulfat)', 'CaCO3 (Calciumcarbonat)', 'NaCl (Natriumchlorid)'].map(fq)), `${F(p[0])} + ${F(p[1])} → <b>${F(p[2])}↓</b>`, 'Die beiden Ionen vereinigen sich zum schwer löslichen Salz.'); },
() => { const m = pick([['Mg', 'Magnesium', 'MgCl2', 'Magnesiumchlorid'], ['Zn', 'Zink', 'ZnCl2', 'Zinkchlorid'], ['Fe', 'Eisen', 'FeCl2', 'Eisen(II)-chlorid']]);
  return T(`${m[1]} reagiert mit Salzsäure. Welche Produkte entstehen?`, CH(`${m[3]} und Wasserstoff`, [`${m[3]} und Wasser`, `${m[1]}hydroxid und Wasserstoff`, `${m[1]}oxid und Chlor`, 'keine – es findet keine Reaktion statt']), `${F(m[0])} + 2 HCl → ${F(m[2])} + H<sub>2</sub>: <b>${m[3]} und Wasserstoff</b>`, 'Unedles Metall + Säure → Salz + Wasserstoff.'); },
() => { const s = pick([['Natrium + Wasser', 'Natriumhydroxid + Wasserstoff'], ['Calcium + Wasser', 'Calciumhydroxid + Wasserstoff'], ['Kalium + Wasser', 'Kaliumhydroxid + Wasserstoff']]);
  return T(`Ergänze: ${s[0]} → ?`, CH(s[1], ['Natriumhydroxid + Wasserstoff', 'Calciumhydroxid + Wasserstoff', 'Kaliumhydroxid + Wasserstoff', s[1].split(' + ')[0].replace('hydroxid', 'oxid') + ' + Wasserstoff', s[1].split(' + ')[0] + ' + Sauerstoff']), `<b>${s[0]} → ${s[1]}</b>`, 'Unedles Metall + Wasser → Metallhydroxid + Wasserstoff.'); },
() => { const r = pick(RG); return T(`Warum läuft die Reaktion ${r[1]} schneller ab? <i>${r[0]}</i>`, CH(r[2], RG.map(x => x[2])), `<b>${r[2]}</b>.`, 'Mehr und heftigere Zusammenstöße der Teilchen.'); },
],
3: [
() => { const h = pick([['NaOH', 'HCl', 'Na', 'Cl'], ['KOH', 'HNO3', 'K', 'NO3'], ['NaOH', 'HNO3', 'Na', 'NO3'], ['KOH', 'HCl', 'K', 'Cl']]);
  return T(`Ionenschreibweise: ${F(h[2] + '^+')} + OH<sup>−</sup> + H<sup>+</sup> + ${F(h[3] + '^-')} → ${F(h[2] + '^+')} + ${F(h[3] + '^-')} + H<sub>2</sub>O. Welche Gleichung bleibt nach dem Streichen der Zuschauer-Ionen?`, CH('H<sup>+</sup> + OH<sup>−</sup> → H<sub>2</sub>O', [`${F(h[2] + '^+')} + ${F(h[3] + '^-')} → ${F(h[2] + h[3])}`, `${F(h[0])} + ${F(h[1])} → H<sub>2</sub>O`, `H<sup>+</sup> + ${F(h[3] + '^-')} → ${F(h[1])}`]), 'Zuschauer stehen links und rechts unverändert – streichen: <b>H⁺ + OH⁻ → H₂O</b>.', 'Welche Ionen ändern sich nicht?'); },
() => { const p = pick([['Ob ein weißes Pulver Kalk (Calciumcarbonat) ist', 'verdünnte Säure zugeben und das Gas in Kalkwasser leiten'], ['Ob ein Mineralwasser Chlorid-Ionen enthält', 'Silbernitrat-Lösung zugeben'], ['Ob ein Dünger Sulfat-Ionen enthält', 'Bariumchlorid-Lösung zugeben'], ['Ob in einer Flasche Sauerstoff ist', 'einen glimmenden Span hineinhalten']]);
  return T(`Plane einen Nachweis: <i>${p[0]}</i>`, CH(p[1], ['verdünnte Säure zugeben und das Gas in Kalkwasser leiten', 'Silbernitrat-Lösung zugeben', 'Bariumchlorid-Lösung zugeben', 'einen glimmenden Span hineinhalten', 'Phenolphthalein zugeben']), `<b>${p[1]}</b>.`, 'Ordne zuerst zu, welches Ion oder Gas gesucht ist.', CF('nachweis')); },
() => { const t = pick([['Temperatur', 'Zerteilungsgrad und Konzentration'], ['Zerteilungsgrad', 'Temperatur und Konzentration'], ['Konzentration', 'Temperatur und Zerteilungsgrad']]);
  return T(`Du untersuchst den Einfluss der ${t[0]} auf die Reaktion von Marmor mit Salzsäure. Was muss gleich bleiben?`, CH(t[1], ['Temperatur und Konzentration', 'Zerteilungsgrad und Konzentration', 'Temperatur und Zerteilungsgrad', 'nichts']), `Nur die ${t[0]} ändern, <b>${t[1]}</b> konstant halten (dazu auch Masse des Marmors und Volumen der Säure).`, 'Variablenkontrolle.'); },
() => { const v0 = R(3, 6), f = 2, n = pick([1, 2, 3]); return T(`Faustregel: 10 °C mehr verdoppeln ungefähr die Reaktionsgeschwindigkeit. Bei 20 °C entstehen ${v0} ml Gas pro Minute. Wie viel sind es ungefähr bei ${20 + 10 * n} °C?`, [ap(v0 * f ** n, 'ml/min', 0)], `${n}-mal 10 °C mehr → ${n}-mal verdoppeln: ${v0} · ${2 ** n} = <b>${v0 * 2 ** n} ml/min</b>`, 'Pro 10 °C einmal verdoppeln.'); },
() => { const s = pick([['Was macht ein Gradierwerk?', 'Sole rieselt über Reisig, Wasser verdunstet – die Sole wird salziger und braucht beim Sieden weniger Brennstoff.'], ['Wofür ist Staßfurt bekannt?', 'Es gilt als Wiege des Kalibergbaus: Kalisalze wurden hier zuerst als Dünger abgebaut.'], ['Woher hat Halle seinen Reichtum?', 'Aus der Salzsiederei – die Salzsieder hießen Halloren.']]);
  return T(s[0], CH(s[1], ['Sole rieselt über Reisig, Wasser verdunstet – die Sole wird salziger und braucht beim Sieden weniger Brennstoff.', 'Es gilt als Wiege des Kalibergbaus: Kalisalze wurden hier zuerst als Dünger abgebaut.', 'Aus der Salzsiederei – die Salzsieder hießen Halloren.', 'Dort wird Gold aus dem Fluss gewaschen.']), `<b>${s[1]}</b>`, 'Salzgeschichte Sachsen-Anhalts: Halle, Gradierwerke, Staßfurt.'); },
() => { const s = pick([['Bei der Reaktion entsteht ein Stoff mit neuen Eigenschaften.', 'Stoffumwandlung'], ['Beim Löschen von Branntkalk wird es sehr heiß.', 'Energieumwandlung'], ['Die Bindungen in den Wasserstoff- und Sauerstoffmolekülen werden gelöst und neue O–H-Bindungen geknüpft.', 'Umbau von Teilchen'], ['Aus Natriumatomen und Chlormolekülen werden Natrium- und Chlorid-Ionen.', 'Umbau von Teilchen'], ['Bei der Elektrolyse muss ständig Strom zugeführt werden.', 'Energieumwandlung']]);
  return T(`Welches Merkmal chemischer Reaktionen beschreibt die Aussage? <i>${s[0]}</i>`, KAT(s[1], ['Stoffumwandlung', 'Energieumwandlung', 'Umbau von Teilchen']), `<b>${s[1]}</b>.`, 'Stoffebene: neue Stoffe. Energie: warm, hell, Strom. Teilchenebene: Bindungen, Ionen.'); },
() => AUS(pick(REAKT.filter(r => r.t === 'salz' && r.r.length === 3 || r.w.startsWith('Aluminium'))), 'Knifflig: '),
],
} });
}
