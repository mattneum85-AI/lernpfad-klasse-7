// Chemie – Stufe 4 „Profi“: mehrschrittige Rechnungen mit Stoffmenge und Massen, schwierige Gleichungen, knifflige Deutungen.
// Nur Inhalte, die im Lernpfad schon vorkommen (n = m : M, Ausgleichen, pH-Stufen, Nachweise).
{
const { R, pick, shuffle, N, A, round } = LP;
const { F, EQ, M, Mweg, EL, shells, CAT, AN, salt } = LP.CHEM;
const T = (q, a, sol, hint, fg) => ({ q, a: Array.isArray(a) && a.length === 1 && a[0].t === 'choice' ? a[0] : a, sol, hint, fig: fg || '' });
const ap = (v, u, d = 1, l) => A.num(round(v, d), { u, tol: .51 * 10 ** -d + 1e-9, ...(l ? { l } : {}) });
const CH = (right, wrong) => { const o = shuffle([right, ...[...new Set(wrong)].filter(w => w !== right)].slice(0, 5)); return A.ch(o, o.indexOf(right)); };
const P4 = (id, arr) => { const m = LP.MODS.find(x => x.id === id); if (!m) { console.error('Profi: Modul fehlt', id); return; } m.gens[4] = (m.gens[4] || []).concat(arr); };
const sub = f => String(f).replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]);
// Masse eines Stoffs B aus Masse von A über die Stoffmenge: Koeffizienten kA, kB
const stoich = (mA, fA, kA, fB, kB) => mA / M(fA) * kB / kA * M(fB);
const stoichWeg = (mA, fA, kA, fB, kB, u = 'g') => {
  const nA = mA / M(fA), nB = nA * kB / kA;
  return `M(${F(fA)}) = ${N(M(fA))} g/mol → n(${F(fA)}) = ${N(mA)} ${u} : ${N(M(fA))} g/mol ≈ ${N(nA, 3)} ${u === 'g' ? 'mol' : u === 'kg' ? 'kmol' : 'Mmol'}.<br>Verhältnis laut Gleichung ${kA} : ${kB} → n(${F(fB)}) ≈ ${N(nB, 3)} ${u === 'g' ? 'mol' : u === 'kg' ? 'kmol' : 'Mmol'}.<br>M(${F(fB)}) = ${N(M(fB))} g/mol → m = ${N(nB, 3)} · ${N(M(fB))}`;
};

/* ===================== Rüstzeug ===================== */
P4('fundament', [
  () => { const a = pick([100, 200, 300, 400]), p = pick([5, 10, 12]), b = pick([100, 150, 200, 250]), q = pick([20, 25, 30]), w = (a * p + b * q) / (a + b);
    return T(`Man mischt ${a} g Salzlösung mit ${p} % Salz und ${b} g Salzlösung mit ${q} % Salz. Wie groß ist der Massenanteil an Salz in der Mischung? (auf eine Nachkommastelle)`, [ap(w, '%', 1)], `Salz: ${p} % von ${a} g = ${N(a * p / 100)} g; ${q} % von ${b} g = ${N(b * q / 100)} g; zusammen ${N((a * p + b * q) / 100)} g.<br>Gesamtmasse: ${a + b} g.<br>w = ${N((a * p + b * q) / 100)} g : ${a + b} g ≈ <b>${N(round(w, 1))} %</b>`, 'Nicht die Prozente mitteln! Rechne die Salzmassen aus und teile durch die Gesamtmasse.'); },
  () => { const l = pick([4, 5, 6]), b = pick([3, 4, 5]), h = pick([2.5, 2.6, 3]), V = l * b * h, VO = V * .21 * 1000, mO = VO * 1.43 / 1000;
    return T(`Ein Zimmer ist ${l} m lang, ${b} m breit und ${N(h)} m hoch. Luft enthält 21 % Sauerstoff (Volumenanteil), 1 l Sauerstoff wiegt 1,43 g. Wie viele Liter Sauerstoff sind im Zimmer, und wie viele Kilogramm sind das?`, [ap(VO, 'l', 0, 'Volumen'), ap(mO, 'kg', 1, 'Masse')], `Raumvolumen: ${l} · ${b} · ${N(h)} = ${N(V)} m³ = ${N(V * 1000)} l.<br>Sauerstoff: 21 % davon = <b>${N(VO)} l</b>.<br>Masse: ${N(VO)} l · 1,43 g/l = ${N(VO * 1.43)} g ≈ <b>${N(round(mO, 1))} kg</b>`, '1 m³ = 1 000 l. Erst das Volumen, dann mit der Dichte die Masse.'); },
  () => { const n = R(3, 6), tot = 10 ** n;
    return T(`1 ml Tinte wird mit Wasser auf 10 ml verdünnt. Von dieser Lösung nimmt man 1 ml und verdünnt wieder auf 10 ml. Das macht man insgesamt ${n}-mal. Wie viele Liter Wasser bräuchte man, um 1 ml Tinte in einem einzigen Schritt genauso stark zu verdünnen? (Gesamtvolumen in l)`, [ap(tot / 1000, 'l', 3)], `Jeder Schritt verdünnt 1 : 10. Nach ${n} Schritten: 1 : 10${n > 1 ? `<sup>${n}</sup>` : ''} = 1 : ${N(tot)}.<br>In einem Schritt: 1 ml Tinte in ${N(tot)} ml = <b>${N(tot / 1000)} l</b> Gesamtvolumen.<br>Die Reihe braucht dagegen nur ${n} · 9 ml = ${9 * n} ml Wasser.`, 'Jeder Schritt macht die Lösung zehnmal dünner. Wie oft hintereinander?'); },
  () => { const m = pick([.03, .05, .06, .08, .1]), V = pick([.5, 1, 1.5, 2]), c = m * 1000 / V, over = c > 50;
    return T(`In ${N(V)} l Brunnenwasser findet man ${N(m)} g Nitrat. Der Grenzwert für Trinkwasser ist 50 mg/l. Wie groß ist die Nitratkonzentration in mg/l?`, [ap(c, 'mg/l', 1)], `${N(m)} g = ${N(m * 1000)} mg.<br>${N(m * 1000)} mg : ${N(V)} l = <b>${N(round(c, 1))} mg/l</b>.<br>${over ? `Das liegt <b>über</b> dem Grenzwert – das Wasser darf nicht als Trinkwasser genutzt werden.` : 'Das liegt unter dem Grenzwert.'}`, 'Erst g in mg umrechnen (mal 1 000), dann durch das Volumen teilen.'); },
]);

/* ===================== Stoffe & Labor ===================== */
P4('stoffe', [
  () => { const [T1, L1] = pick([[60, 110], [50, 86], [40, 64]]), [T2, L2] = pick([[20, 32], [10, 21], [0, 13]]), w = pick([50, 80, 100, 150, 200]), k = w / 100 * (L1 - L2);
    return T(`Löslichkeit von Kaliumnitrat in g pro 100 g Wasser: ${T2} °C: ${L2} g, ${T1} °C: ${L1} g. Eine bei ${T1} °C gesättigte Lösung aus ${w} g Wasser wird auf ${T2} °C abgekühlt. Wie viel Kaliumnitrat kristallisiert aus?`, [ap(k, 'g', 1)], `Bei ${T1} °C gelöst: ${N(w / 100)} · ${L1} g = ${N(w / 100 * L1)} g.<br>Bei ${T2} °C bleiben gelöst: ${N(w / 100)} · ${L2} g = ${N(w / 100 * L2)} g.<br>Auskristallisiert: <b>${N(round(k, 1))} g</b>`, 'Die Löslichkeit gilt für 100 g Wasser – rechne auf die vorhandene Wassermenge um.'); },
  () => { const [mix, right, wrong] = pick([
      ['Sand, Kochsalz und Eisenpulver', 'Magnet → in Wasser lösen → filtrieren → Filtrat eindampfen', ['in Wasser lösen → eindampfen → Magnet → filtrieren', 'filtrieren → Magnet → destillieren', 'eindampfen → Magnet → in Wasser lösen → filtrieren']],
      ['Salzwasser mit Sand, aus dem man reines Wasser gewinnen will', 'filtrieren (Sand abtrennen) → Filtrat destillieren (Wasser auffangen)', ['eindampfen → filtrieren', 'Magnet → filtrieren', 'destillieren → filtrieren → eindampfen']],
      ['Öl, Wasser und Kochsalz', 'Scheidetrichter (Öl abtrennen) → Salzwasser eindampfen', ['filtrieren → eindampfen', 'Magnet → Scheidetrichter', 'eindampfen → Scheidetrichter']],
      ['Schwefelpulver, Eisenpulver und Zucker', 'Magnet (Eisen) → in Wasser lösen → filtrieren (Schwefel) → eindampfen (Zucker)', ['in Wasser lösen → Magnet → eindampfen', 'eindampfen → filtrieren → Magnet', 'filtrieren → Magnet → destillieren']]]);
    return T(`Welche Reihenfolge trennt das Gemisch aus <b>${mix}</b> vollständig?`, [CH(right, wrong)], `<b>${right}</b>.<br>Jeder Schritt nutzt eine andere Eigenschaft: Magnetismus, Löslichkeit, Teilchengröße, Siedetemperatur oder Dichte.`, 'Welche Eigenschaft unterscheidet jeden Stoff von den anderen? Was geht zuerst, ohne die anderen Schritte zu stören?'); },
  () => { const m = pick([50, 72, 90, 108, 120]), w = m / .36, p = 36 / 136 * 100;
    return T(`Kochsalz hat eine Löslichkeit von 36 g in 100 g Wasser (20 °C). Wie viel Wasser braucht man mindestens, um ${m} g Kochsalz zu lösen, und welchen Massenanteil an Salz hat die entstehende gesättigte Lösung? (auf eine Nachkommastelle)`, [ap(w, 'g', 1, 'Wasser'), ap(p, '%', 1, 'Anteil')], `Wasser: ${m} g : 36 g · 100 g ≈ <b>${N(round(w, 1))} g</b>.<br>Anteil: In 136 g gesättigter Lösung sind 36 g Salz → 36 : 136 ≈ <b>${N(round(p, 1))} %</b> (nicht 36 %!).`, 'Der Massenanteil bezieht sich auf die ganze Lösung, also Salz + Wasser.'); },
  () => { const S = [['Aluminium', 2.7, 660], ['Eisen', 7.9, 1538], ['Kupfer', 8.9, 1085], ['Blei', 11.3, 327], ['Zink', 7.1, 420], ['Zinn', 7.3, 232]], [n, r, t] = pick(S), V = pick([5, 8, 10, 12, 15]), m = round(r * V, 1);
    return T(`Ein Metallstück wiegt ${N(m)} g. In einem Überlaufgefäß verdrängt es ${V} ml Wasser. Es schmilzt bei ${t} °C. Um welches Metall handelt es sich?`, [CH(n, S.map(x => x[0]))], `Dichte: ${N(m)} g : ${V} cm³ = ${N(r)} g/cm³ (1 ml = 1 cm³).<br>Zusammen mit der Schmelztemperatur ${t} °C passt nur <b>${n}</b>.${['Eisen', 'Zinn', 'Zink'].includes(n) ? ' (Eisen, Zinn und Zink haben ähnliche Dichten – erst die Schmelztemperatur entscheidet.)' : ''}`, 'Bestimme die Dichte. Wenn mehrere Metalle infrage kommen, hilft die Schmelztemperatur.'); },
]);

/* ===================== Metalle & Atombau ===================== */
const IONS = [['Na', 11, 1], ['K', 19, 1], ['Li', 3, 1], ['Mg', 12, 2], ['Ca', 20, 2], ['Al', 13, 3], ['Cl', 17, -1], ['F', 9, -1], ['O', 8, -2], ['S', 16, -2], ['N', 7, -3]];
P4('metalle', [
  () => { const [s, z, q] = pick(IONS), e = z - q, gas = { 2: 'Helium', 10: 'Neon', 18: 'Argon' }[e];
    return T(`Wie viele Protonen und wie viele Elektronen hat das Ion ${F(s + '^' + (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '-'))}?`, [A.num(z, { l: 'Protonen' }), A.num(e, { l: 'Elektronen' })], `Ordnungszahl ${z} → <b>${z} Protonen</b> (ändert sich bei Ionen nie).<br>Ladung ${q > 0 ? '+' + q : '−' + -q}: ${q > 0 ? `${q} Elektron${q > 1 ? 'en' : ''} abgegeben` : `${-q} Elektron${q < -1 ? 'en' : ''} aufgenommen`} → <b>${e} Elektronen</b>.<br>Das Ion hat damit dieselbe Elektronenzahl wie das Edelgas ${gas}.`, 'Protonen = Ordnungszahl. Positive Ionen haben Elektronen abgegeben, negative aufgenommen.'); },
  () => { const el = pick(EL.filter(e => e.z > 2)), sh = shells(el.z), hg = el.g <= 2 ? el.g : el.g - 10;
    return T(`Ein Atom hat ${sh.length} besetzte Energieniveaus, auf dem äußersten sind ${sh[sh.length - 1]} Elektronen. Welche Ordnungszahl hat es, und in welcher Hauptgruppe (I bis VIII) steht es?`, [A.num(el.z, { l: 'Ordnungszahl' }), A.num(hg, { l: 'Hauptgruppe' })], `Elektronen: ${sh.join(' + ')} = ${el.z} → Ordnungszahl <b>${el.z}</b> (${el.n}, ${el.s}).<br>Zahl der Außenelektronen = Hauptgruppe: <b>${hg}</b>; Zahl der Niveaus = Periode ${sh.length}.`, 'Die inneren Niveaus sind voll besetzt: 2, dann 8, dann 8.'); },
  () => { const pc = pick([58, 60, 63, 65, 70]), m = pick([200, 250, 500]), mc = m * pc / 100, mz = m - mc, V = mc / 8.96 + mz / 7.14, r = m / V;
    return T(`Messing ist eine Legierung aus ${pc} % Kupfer (8,96 g/cm³) und ${100 - pc} % Zink (7,14 g/cm³). Welche Dichte hat ein Messingstück von ${m} g? (auf zwei Nachkommastellen)`, [ap(r, 'g/cm³', 2)], `Kupfer: ${N(mc)} g → V = ${N(mc)} : 8,96 ≈ ${N(mc / 8.96, 2)} cm³.<br>Zink: ${N(mz)} g → V = ${N(mz)} : 7,14 ≈ ${N(mz / 7.14, 2)} cm³.<br>ρ = ${m} g : ${N(V, 2)} cm³ ≈ <b>${N(round(r, 2))} g/cm³</b><br>(Nicht einfach den Mittelwert der Dichten nehmen!)`, 'Rechne die Volumina beider Metalle einzeln aus und addiere sie.'); },
  () => { const g = pick([2, 3, 5, 8]), p = pick([.5, 1, 1.5, 2]), n = pick([1000, 10000, 100000]), t = g * n / (p / 100) / 1e6;
    return T(`Ein Handy-Akku enthält etwa ${g} g Lithium. Ein Erz enthält ${N(p)} % Lithium. Wie viele Tonnen Erz muss man für ${N(n)} Akkus abbauen (ohne Verluste)?`, [ap(t, 't', 2)], `Lithium für alle Akkus: ${g} g · ${N(n)} = ${N(g * n)} g = ${N(g * n / 1000)} kg.<br>Erz: ${N(g * n / 1000)} kg : ${N(p / 100)} = ${N(g * n / 1000 / (p / 100))} kg = <b>${N(round(t, 2))} t</b>`, '1 % heißt: In 100 kg Erz steckt 1 kg Lithium.'); },
]);

/* ===================== Luft & Verbrennung ===================== */
const OXR = [['Mg', 2, 'MgO', 2, 'Magnesium'], ['Cu', 2, 'CuO', 2, 'Kupfer'], ['C', 1, 'CO2', 1, 'Kohlenstoff'], ['S', 1, 'SO2', 1, 'Schwefel'], ['Al', 4, 'Al2O3', 2, 'Aluminium'], ['Fe', 4, 'Fe2O3', 2, 'Eisen'], ['Ca', 2, 'CaO', 2, 'Calcium']];
const AUSG = [
  [['Fe2O3', 'C'], ['Fe', 'CO2'], [2, 3], [4, 3]], [['Al', 'O2'], ['Al2O3'], [4, 3], [2]], [['C3H8', 'O2'], ['CO2', 'H2O'], [1, 5], [3, 4]],
  [['Fe', 'O2'], ['Fe3O4'], [3, 2], [1]], [['NH3', 'O2'], ['N2', 'H2O'], [4, 3], [2, 6]], [['C2H6', 'O2'], ['CO2', 'H2O'], [2, 7], [4, 6]],
  [['CuO', 'C'], ['Cu', 'CO2'], [2, 1], [2, 1]], [['Fe3O4', 'Al'], ['Al2O3', 'Fe'], [3, 8], [4, 9]], [['P4', 'O2'], ['P4O10'], [1, 5], [1]], [['H2S', 'O2'], ['SO2', 'H2O'], [2, 3], [2, 2]]];
const OXA = ['MgO', 'CuO', 'Cu2O', 'Al2O3', 'Fe2O3', 'FeO', 'Na2O', 'CaO', 'ZnO'];
P4('luft', [
  () => { const [e, ke, ox, ko, n] = pick(OXR), m = pick([6, 12, 24, 48, 54, 81, 100]), mo = stoich(m, e, ke, ox, ko);
    return T(`${n} reagiert vollständig mit Sauerstoff: ${EQ([[ke, e], [ke === 1 ? 1 : ke === 4 ? 3 : 1, 'O2']], [[ko, ox]])}. Wie viel Gramm ${F(ox)} entstehen aus ${m} g ${n}? (auf eine Nachkommastelle)`, [ap(mo, 'g', 1)], `${stoichWeg(m, e, ke, ox, ko)} ≈ <b>${N(round(mo, 1))} g</b><br>Probe: Die Masse ist größer als ${m} g, weil Sauerstoff dazukommt.`, 'Rechne über die Stoffmenge: n = m : M, dann das Verhältnis aus der Gleichung, dann m = n · M.'); },
  () => { const t = pick([1, 2, 5, 10]), m = t * 44 / 12;
    return T(`Ein Kraftwerk verbrennt ${t} t reinen Kohlenstoff: C + O₂ → CO₂. Wie viele Tonnen Kohlenstoffdioxid entstehen? Wie viele Tonnen Sauerstoff werden dabei verbraucht?`, [ap(m, 't', 2, 'CO₂'), ap(m - t, 't', 2, 'O₂')], `Verhältnis 1 : 1 in Teilchen. Massen: 12 g C → 44 g CO₂.<br>${t} t · 44 : 12 ≈ <b>${N(round(m, 2))} t CO₂</b>.<br>Sauerstoff (Massenerhaltung): ${N(round(m, 2))} t − ${t} t ≈ <b>${N(round(m - t, 2))} t</b>`, 'M(C) = 12 g/mol, M(CO₂) = 44 g/mol. Die Massen stehen im selben Verhältnis, egal ob g oder t.'); },
  () => { const [l, r, kl, kr] = pick(AUSG);
    const show = (fs) => fs.map(f => '□ ' + F(f)).join(' + ');
    return T(`Gleiche die Reaktionsgleichung aus (kleinste ganze Zahlen, auch 1 eintragen):<br>${show(l)} → ${show(r)}`, [...l.map((f, i) => A.num(kl[i], { l: sub(f) })), ...r.map((f, i) => A.num(kr[i], { l: sub(f) }))], `<b>${EQ(l.map((f, i) => [kl[i], f]), r.map((f, i) => [kr[i], f]))}</b><br>Probe: Auf beiden Seiten gleich viele Atome jeder Sorte.`, 'Fang mit dem Element an, das nur in einem Stoff pro Seite vorkommt. Sauerstoff oft zuletzt. Ungerade Zahlen mit 2 malnehmen.'); },
  () => { const f = pick(OXA), c = LP.CHEM.cnt(f), me = Object.keys(c).find(e => e !== 'O'), k = pick([.1, .2, .5]), mM = round(k * c[me] * LP.CHEM.MM[me], 2), mO = round(k * c.O * 16, 2);
    return T(`${N(mM)} g eines Metalls (${me}) reagieren vollständig mit ${N(mO)} g Sauerstoff zu einem Oxid. Welche Formel hat das Oxid?`, [CH(F(f), OXA.filter(x => x.startsWith(me)).concat([me + '2O3', me + 'O2', me + '2O', me + 'O', me + '3O4']).map(F))], `n(${me}) = ${N(mM)} g : ${N(LP.CHEM.MM[me])} g/mol = ${N(k * c[me], 2)} mol.<br>n(O) = ${N(mO)} g : 16 g/mol = ${N(k * c.O, 2)} mol.<br>Verhältnis ${N(k * c[me], 2)} : ${N(k * c.O, 2)} = ${c[me]} : ${c.O} → <b>${F(f)}</b>`, 'Rechne beide Stoffmengen aus (Sauerstoff als Atome, M = 16 g/mol) und bilde das kleinste ganzzahlige Verhältnis.'); },
]);

/* ===================== Wasser & Ionen ===================== */
P4('wasser', [
  () => { const m = pick([2, 4, 10, 20, 50, 100]), n = m / 2, Q = -286 * n;
    return T(`2 H₂ + O₂ → 2 H₂O; Q<sub>p</sub> = −572 kJ. Wie viel Wärme wird frei, wenn ${m} g Wasserstoff verbrennen? (Angabe mit Vorzeichen wie Q<sub>p</sub>)`, [ap(Q, 'kJ', 0)], `M(H₂) = 2 g/mol → n = ${m} g : 2 g/mol = ${N(n)} mol.<br>Die Gleichung gilt für 2 mol H₂ → −572 kJ, also pro mol −286 kJ.<br>${N(n)} mol · (−286 kJ/mol) = <b>${N(Q)} kJ</b>`, 'Rechne die Stoffmenge Wasserstoff aus. Die Reaktionswärme in der Gleichung gehört zu 2 mol H₂.'); },
  () => { const m = pick([9, 18, 36, 45, 90, 180]), mh = m / 9, mo = m * 8 / 9;
    return T(`${m} g Wasser werden durch Elektrolyse vollständig zerlegt: 2 H₂O → 2 H₂ + O₂. Wie viel Gramm Wasserstoff und wie viel Gramm Sauerstoff entstehen?`, [ap(mh, 'g', 1, 'H₂'), ap(mo, 'g', 1, 'O₂')], `n(H₂O) = ${m} g : 18 g/mol = ${N(m / 18)} mol.<br>H₂: ebenso ${N(m / 18)} mol · 2 g/mol = <b>${N(mh)} g</b>.<br>O₂: halb so viel, ${N(m / 36)} mol · 32 g/mol = <b>${N(mo)} g</b>.<br>Massenverhältnis 1 : 8, obwohl doppelt so viel Wasserstoff<b>gas</b> entsteht.`, 'Volumen 2 : 1, aber Masse 1 : 8 – rechne über die Stoffmenge.'); },
  () => { const c = pick(CAT.filter(x => x[2] > 1)), a = pick(AN.filter(x => x[3] || x[2] > 1)), s = salt(c, a);
    return T(`Wie viele Ionen insgesamt enthält eine Formeleinheit ${F(s.f)} (${s.name}), und wie viele positive Ladungen tragen die Kationen zusammen?`, [A.num(s.nc + s.na, { l: 'Ionen' }), A.num(s.nc * c[2], { l: 'Ladungen' })], `${F(s.f)} besteht aus ${s.nc} ${F(c[0] + '^' + (c[2] > 1 ? c[2] : '') + '+')} und ${s.na} ${F(a[0] + '^' + (a[2] > 1 ? a[2] : '') + '-')}: <b>${s.nc + s.na} Ionen</b>.<br>Positive Ladungen: ${s.nc} · ${c[2]} = <b>${s.nc * c[2]}</b>, ebenso viele negative: ${s.na} · ${a[2]} = ${s.na * a[2]}.`, 'Mehratomige Ionen wie SO₄²⁻ zählen als ein Ion. Die Klammer-Zahl gibt an, wie viele davon.'); },
  () => { const [q, r, w] = pick([
      ['Welches Molekül hat polare Bindungen, ist als Ganzes aber <b>kein</b> Dipol?', 'CO₂', ['H₂O', 'H₂', 'NH₃', 'HCl']],
      ['Warum siedet Wasser (H₂O, 18 u) bei 100 °C, Methan (CH₄, 16 u) aber schon bei −162 °C?', 'Wassermoleküle sind Dipole und ziehen sich stark an', ['Wasser ist schwerer', 'Methan hat keine Elektronen', 'Wasser besteht aus Ionen']],
      ['Welche Aussage über das Lösen von Kochsalz in Wasser ist richtig?', 'Die negativen Seiten der Wassermoleküle umlagern die Na⁺-Ionen', ['Die Na-Atome reagieren mit Wasser zu Wasserstoff', 'Die positiven Seiten der Wassermoleküle umlagern die Na⁺-Ionen', 'Kochsalz zerfällt in Natrium- und Chlor-Moleküle']],
      ['Ein Wasserstrahl wird von einem geriebenen Kunststofflineal abgelenkt, ein Strahl aus Benzin kaum. Warum?', 'Wassermoleküle sind Dipole, Benzinmoleküle sind unpolar', ['Benzin ist leichter als Wasser', 'Benzin leitet den Strom', 'Wasser ist positiv geladen']]]);
    return T(q, [CH(r, w)], `<b>${r}</b>.`, 'Polare Bindung allein reicht nicht – entscheidend ist, ob das ganze Molekül eine positive und eine negative Seite hat.'); },
]);

/* ===================== Säuren ===================== */
P4('saeuren', [
  () => { const [l, r, kl, kr] = pick([[['P4O10', 'H2O'], ['H3PO4'], [1, 6], [4]], [['N2O5', 'H2O'], ['HNO3'], [1, 1], [2]], [['SO3', 'H2O'], ['H2SO4'], [1, 1], [1]], [['Cl2O7', 'H2O'], ['HClO4'], [1, 1], [2]], [['SO2', 'H2O'], ['H2SO3'], [1, 1], [1]]]);
    return T(`Gleiche aus (kleinste ganze Zahlen, auch 1 eintragen): ${l.map(f => '□ ' + F(f)).join(' + ')} → ${r.map(f => '□ ' + F(f)).join(' + ')}`, [...l.map((f, i) => A.num(kl[i], { l: sub(f) })), ...r.map((f, i) => A.num(kr[i], { l: sub(f) }))], `<b>${EQ(l.map((f, i) => [kl[i], f]), r.map((f, i) => [kr[i], f]))}</b><br>Nichtmetalloxid + Wasser → Säure. Erst das Nichtmetall ausgleichen, dann Wasserstoff, zuletzt Sauerstoff prüfen.`, 'Erst das Nichtmetall-Atom ausgleichen, dann den Wasserstoff, zum Schluss den Sauerstoff kontrollieren.'); },
  () => { const [f, h, n] = pick([['H2SO4', 2, 'Schwefelsäure'], ['HNO3', 1, 'Salpetersäure'], ['H3PO4', 3, 'Phosphorsäure'], ['HCl', 1, 'Chlorwasserstoff']]), m = pick([4.9, 9.8, 19.6, 49, 98]), nn = m / M(f) * h;
    return T(`${N(m)} g ${n} (${F(f)}) werden in Wasser gelöst und geben alle Wasserstoff-Ionen ab. Wie viel mol H⁺-Ionen (genauer: Oxonium-Ionen) entstehen? (auf drei Nachkommastellen)`, [ap(nn, 'mol', 3)], `M(${F(f)}) = ${Mweg(f)} = ${N(M(f))} g/mol.<br>n = ${N(m)} g : ${N(M(f))} g/mol ≈ ${N(m / M(f), 3)} mol.<br>Jedes Molekül gibt ${h} H⁺ ab: ${N(m / M(f), 3)} · ${h} ≈ <b>${N(round(nn, 3))} mol</b>`, 'Erst die Stoffmenge der Säure, dann mal Zahl der abgegebenen Wasserstoff-Ionen.'); },
  () => { const m = pick([10, 20, 25, 50, 100]), co2 = m * 44 / 100.1;
    return T(`Saurer Regen löst Kalkstein: CaCO₃ + 2 HCl → CaCl₂ + H₂O + CO₂ (im Labor mit Salzsäure). Wie viel Gramm Kohlenstoffdioxid entweichen, wenn ${m} g Kalk vollständig reagieren? (auf eine Nachkommastelle)`, [ap(co2, 'g', 1)], `${stoichWeg(m, 'CaCO3', 1, 'CO2', 1)} ≈ <b>${N(round(co2, 1))} g</b><br>Die Masse im offenen Gefäß nimmt um diesen Betrag ab.`, 'n(CaCO₃) = n(CO₂). M(CaCO₃) ≈ 100 g/mol.'); },
  () => { const [r, w] = pick([
      ['Saure Lösungen leiten den Strom, weil sie frei bewegliche Ionen enthalten.', ['Saure Lösungen leiten den Strom, weil Säuremoleküle Elektronen enthalten.', 'Reiner Chlorwasserstoff (Gas) leitet den Strom gut.', 'Alle Säuren enthalten Sauerstoff.']],
      ['Chlorwasserstoff ist ein Gas aus Molekülen; erst in Wasser entstehen H⁺- und Cl⁻-Ionen.', ['Chlorwasserstoff besteht schon als Gas aus Ionen.', 'Salzsäure enthält Chlor-Moleküle.', 'In Salzsäure sind keine Ionen.']],
      ['Beim Verdünnen von konzentrierter Schwefelsäure gibt man immer die Säure ins Wasser.', ['Beim Verdünnen gibt man Wasser in die Säure, damit es schneller geht.', 'Verdünnen von Schwefelsäure ist endotherm, die Lösung wird kalt.', 'Konzentrierte Schwefelsäure ist harmlos, nur verdünnte ist ätzend.']]]);
    return T('Welche Aussage ist richtig?', [CH(r, w)], `<b>${r}</b>`, 'Achte genau auf Teilchen: Moleküle oder Ionen?'); },
]);

/* ===================== Basen & pH ===================== */
P4('basen', [
  () => { const acid = Math.random() < .5, p0 = acid ? R(1, 3) : R(11, 13), k = R(1, 3), p1 = acid ? Math.min(7, p0 + k) : Math.max(7, p0 - k);
    return T(`Eine ${acid ? 'saure' : 'basische'} Lösung hat den pH-Wert ${p0}. Sie wird mit Wasser auf das ${N(10 ** k)}-fache Volumen verdünnt. Welchen pH-Wert hat sie ungefähr danach?`, [ap(p1, '', 0)], `Jede Verdünnung auf das 10-fache verschiebt den pH-Wert um 1 in Richtung 7.<br>${N(10 ** k)} = 10${k > 1 ? `<sup>${k}</sup>` : ''} → ${k} Stufe${k > 1 ? 'n' : ''}: ${p0} ${acid ? '+' : '−'} ${k} = <b>${p1}</b>${p1 === 7 && Math.abs(p0 - 7) < k ? ' (über 7 hinaus geht es durch Verdünnen nie).' : ''}`, 'Eine pH-Stufe entspricht dem Faktor 10.'); },
  () => { let a, b; do { a = R(1, 6); b = R(2, 7); } while (b <= a);
    return T(`Saft A hat pH ${a}, Saft B hat pH ${b}. Wie viel Mal mehr Wasserstoff-Ionen (Oxonium-Ionen) enthält Saft A im gleichen Volumen?`, [ap(10 ** (b - a), '', 0)], `Jede pH-Stufe weniger bedeutet zehnmal mehr H⁺-Ionen.<br>${b} − ${a} = ${b - a} Stufen → 10${b - a > 1 ? `<sup>${b - a}</sup>` : ''} = <b>${N(10 ** (b - a))}</b>-mal so viele.`, 'Der pH-Wert ist keine gewöhnliche Skala: 1 Stufe = Faktor 10.'); },
  () => { const [me, kM, h, kH, n] = pick([['Na', 2, 'NaOH', 2, 'Natrium'], ['K', 2, 'KOH', 2, 'Kalium'], ['Ca', 1, 'Ca(OH)2', 1, 'Calcium'], ['Li', 2, 'LiOH', 2, 'Lithium']]), m = pick([2.3, 4.6, 6.9, 11.5, 4, 8, 3.9]), mh = stoich(m, me, kM, h, kH), mH2 = stoich(m, me, kM, 'H2', 1);
    return T(`${N(m)} g ${n} reagieren vollständig mit Wasser: ${EQ([[kM, me], [2, 'H2O']], [[kH, h], [1, 'H2']])}. Wie viel Gramm ${F(h)} und wie viel Gramm Wasserstoff entstehen? (je auf zwei Nachkommastellen)`, [ap(mh, 'g', 2, sub(h)), ap(mH2, 'g', 2, 'H₂')], `${stoichWeg(m, me, kM, h, kH)} ≈ <b>${N(round(mh, 2))} g</b><br>Wasserstoff: Verhältnis ${kM} : 1 → n(H₂) = ${N(m / M(me) / kM, 3)} mol · 2 g/mol ≈ <b>${N(round(mH2, 2))} g</b>`, 'Stoffmenge des Metalls, dann das Verhältnis aus der Gleichung für beide Produkte.'); },
  () => { const [f, k] = pick([['NaOH', 1], ['Ca(OH)2', 2], ['Ba(OH)2', 2], ['KOH', 1], ['Mg(OH)2', 2]]), m = pick([3.7, 7.4, 14.8, 4, 8, 20, 5.6, 11.2]), n = m / M(f) * k;
    return T(`${N(m)} g ${F(f)} werden vollständig in Wasser gelöst (dissoziiert). Wie viel mol Hydroxid-Ionen enthält die Lösung? (auf drei Nachkommastellen)`, [ap(n, 'mol', 3)], `M(${F(f)}) = ${Mweg(f)} = ${N(M(f))} g/mol.<br>n(${F(f)}) = ${N(m)} : ${N(M(f))} ≈ ${N(m / M(f), 3)} mol.<br>Pro Formeleinheit ${k} OH⁻ → <b>${N(round(n, 3))} mol</b>`, 'Achte auf die Zahl der OH-Gruppen in der Formel.'); },
]);

/* ===================== Neutralisation & Salze ===================== */
const NEU = [['HCl', 1, 'NaOH', 1, 'Salzsäure', 'Natriumhydroxid'], ['H2SO4', 1, 'NaOH', 2, 'Schwefelsäure', 'Natriumhydroxid'], ['HNO3', 1, 'KOH', 1, 'Salpetersäure', 'Kaliumhydroxid'], ['H2SO4', 1, 'KOH', 2, 'Schwefelsäure', 'Kaliumhydroxid'], ['HCl', 2, 'Ca(OH)2', 1, 'Salzsäure', 'Calciumhydroxid'], ['H3PO4', 1, 'NaOH', 3, 'Phosphorsäure', 'Natriumhydroxid']];
P4('neutralisation', [
  () => { const [s, ks, b, kb, sn, bn] = pick(NEU), m = pick([3.65, 7.3, 9.8, 19.6, 6.3, 12.6, 4.9]), mb = stoich(m, s, ks, b, kb);
    return T(`Wie viel Gramm ${bn} braucht man, um ${N(m)} g ${sn === 'Salzsäure' ? 'Chlorwasserstoff (in Salzsäure)' : sn} genau zu neutralisieren? Verhältnis laut Gleichung: ${ks} ${F(s)} : ${kb} ${F(b)}. (auf zwei Nachkommastellen)`, [ap(mb, 'g', 2)], `${stoichWeg(m, s, ks, b, kb)} ≈ <b>${N(round(mb, 2))} g</b>`, 'Jedes H⁺ braucht genau ein OH⁻. Rechne über die Stoffmengen.'); },
  () => { const c = pick(CAT), a = pick(AN.filter(x => x[0] !== 'OH' && x[0] !== 'O')), s = salt(c, a), pt = (x, n, poly) => (n === 1 ? x : poly ? '(' + x + ')' + n : x + n);
    const wrong = [pt(c[0], s.na, false) + pt(a[0], s.nc, a[3]), pt(c[0], 1, false) + pt(a[0], c[2], a[3]), pt(c[0], a[2], false) + pt(a[0], 1, a[3]), pt(c[0], s.nc, false) + (a[3] && s.na > 1 ? a[0] + s.na : pt(a[0], s.na + 1, a[3])), c[0] + a[0], pt(c[0], 2, false) + pt(a[0], 1, a[3]), pt(c[0], 1, false) + pt(a[0], 2, a[3]), pt(c[0], 2, false) + pt(a[0], 3, a[3]), pt(c[0], 3, false) + pt(a[0], 2, a[3])].filter((x, i, arr) => x !== s.f && arr.indexOf(x) === i).slice(0, 4);
    return T(`Welche Formel hat ${s.name}?`, [CH(F(s.f), wrong.map(F))], `Ionen: ${F(c[0] + '^' + (c[2] > 1 ? c[2] : '') + '+')} und ${F(a[0] + '^' + (a[2] > 1 ? a[2] : '') + '-')}. Die Ladungen müssen sich ausgleichen: kgV von ${c[2]} und ${a[2]}.<br>→ <b>${F(s.f)}</b> (${s.nc} · ${c[2]} = ${s.na} · ${a[2]})`, 'Gleich viele positive wie negative Ladungen. Mehratomige Ionen in Klammern setzen.'); },
  () => { const f = pick(['CaCO3', 'NaCl', 'Na2SO4', 'K2CO3', 'Al2(SO4)3', 'Ca3(PO4)2', 'MgCl2', 'KNO3']), c = LP.CHEM.cnt(f), me = Object.keys(c)[0], p = c[me] * LP.CHEM.MM[me] / M(f) * 100;
    return T(`Wie viel Prozent der Masse von ${F(f)} entfallen auf das Metall ${me}? (auf eine Nachkommastelle)`, [ap(p, '%', 1)], `M(${F(f)}) = ${Mweg(f)} = ${N(M(f))} g/mol.<br>Anteil ${me}: ${c[me] > 1 ? c[me] + ' · ' : ''}${N(LP.CHEM.MM[me])} g/mol = ${N(c[me] * LP.CHEM.MM[me])} g/mol.<br>${N(c[me] * LP.CHEM.MM[me])} : ${N(M(f))} ≈ <b>${N(round(p, 1))} %</b>`, 'Molare Masse des Salzes, dann Anteil des Metalls (Zahl der Atome beachten).'); },
  () => { const [s, ks, b, kb] = pick([['HCl', 1, 'NaOH', 1], ['H2SO4', 1, 'NaOH', 2], ['HNO3', 1, 'NaOH', 1]]), cb = pick([4, 8, 20, 40]), Vb = pick([10, 15, 20, 25]), Vs = pick([10, 20, 25, 50]), nb = cb * Vb / 1000 / 40, ns = nb * ks / kb, cs = ns * M(s) / (Vs / 1000);
    return T(`${Vb} ml Natronlauge mit ${cb} g NaOH pro Liter neutralisieren genau ${Vs} ml ${({ HCl: 'Salzsäure', H2SO4: 'Schwefelsäure', HNO3: 'Salpetersäure' })[s]}. Wie viel Gramm ${F(s)} enthält ein Liter dieser Säure? (auf zwei Nachkommastellen)`, [ap(cs, 'g/l', 2)], `NaOH: ${cb} g/l · ${N(Vb / 1000)} l = ${N(cb * Vb / 1000, 3)} g → n = ${N(cb * Vb / 1000, 3)} : 40 = ${N(nb, 4)} mol.<br>Säure: Verhältnis ${ks} : ${kb} → n = ${N(ns, 4)} mol in ${Vs} ml, also ${N(ns * M(s), 4)} g.<br>Pro Liter: ${N(ns * M(s), 4)} g : ${N(Vs / 1000)} l ≈ <b>${N(round(cs, 2))} g/l</b>`, 'Rechne aus, wie viel mol NaOH verbraucht wurden. Daraus folgt die Stoffmenge der Säure.'); },
]);

/* ===================== Systematik & Nachweise ===================== */
const SALZN = [
  ['Natriumchlorid', 'gelbe Flamme; mit Silbernitrat weißer Niederschlag'], ['Kaliumchlorid', 'violette Flamme; mit Silbernitrat weißer Niederschlag'],
  ['Natriumsulfat', 'gelbe Flamme; mit Bariumchlorid weißer Niederschlag'], ['Kupfersulfat', 'grüne Flamme; mit Bariumchlorid weißer Niederschlag'],
  ['Calciumcarbonat', 'ziegelrote Flamme; mit Salzsäure entsteht ein Gas, das Kalkwasser trübt'], ['Natriumcarbonat', 'gelbe Flamme; mit Salzsäure entsteht ein Gas, das Kalkwasser trübt'],
  ['Lithiumchlorid', 'karminrote Flamme; mit Silbernitrat weißer Niederschlag'], ['Calciumchlorid', 'ziegelrote Flamme; mit Silbernitrat weißer Niederschlag']];
P4('systematik', [
  () => { const m = pick([4, 8, 10, 20, 40]), mc = stoich(m, 'Ca', 1, 'CaCO3', 1);
    return T(`Genetische Reihe: Ca → CaO → Ca(OH)₂ → CaCO₃. Aus ${m} g Calcium wird über alle Stufen Calciumcarbonat hergestellt, ohne Verluste. Wie viel Gramm Calciumcarbonat erhält man? (auf eine Nachkommastelle)`, [ap(mc, 'g', 1)], `In jeder Stufe bleibt das Calcium erhalten: n(Ca) = n(CaCO₃).<br>${stoichWeg(m, 'Ca', 1, 'CaCO3', 1)} ≈ <b>${N(round(mc, 1))} g</b><br>Die Zwischenstufen muss man gar nicht ausrechnen.`, 'Das Calcium wandert unverändert durch alle Stufen. Welche Stoffmenge hat es?'); },
  () => { const t = pick([1, 5, 10, 50, 100]), mo = stoich(t, 'CaCO3', 1, 'CaO', 1), mc = t - mo;
    return T(`Beim Kalkbrennen gilt: CaCO₃ → CaO + CO₂. Wie viele Tonnen Branntkalk entstehen aus ${t} t Kalkstein, und wie viele Tonnen Kohlenstoffdioxid gehen dabei in die Luft? (auf zwei Nachkommastellen)`, [ap(mo, 't', 2, 'CaO'), ap(mc, 't', 2, 'CO₂')], `M(CaCO₃) = ${N(M('CaCO3'))} g/mol, M(CaO) = ${N(M('CaO'))} g/mol, Verhältnis 1 : 1.<br>Branntkalk: ${t} t · ${N(M('CaO'))} : ${N(M('CaCO3'))} ≈ <b>${N(round(mo, 2))} t</b>.<br>CO₂ (Massenerhaltung): ${t} − ${N(round(mo, 2))} ≈ <b>${N(round(mc, 2))} t</b> – fast die Hälfte der Masse.`, 'Das Massenverhältnis aus den molaren Massen gilt auch für Tonnen.'); },
  () => { const [s, obs] = pick(SALZN);
    return T(`Eine unbekannte Salzprobe zeigt: ${obs}. Um welches Salz handelt es sich?`, [CH(s, SALZN.map(x => x[0]))], `Flammenfärbung → Metall-Ion, Fällungs- oder Gasprobe → Säurerest-Ion.<br>Ergebnis: <b>${s}</b>.`, 'Erst das Kation über die Flammenfarbe, dann das Anion über den Nachweis.'); },
  () => { const [q, r, w] = pick([
      ['Zinkpulver und ein gleich schweres Zinkblech reagieren mit gleicher Salzsäure. Was stimmt?', 'Das Pulver reagiert schneller, am Ende entsteht gleich viel Wasserstoff', ['Das Pulver reagiert schneller und liefert mehr Wasserstoff', 'Beide reagieren gleich schnell', 'Das Blech reagiert schneller, weil es dicker ist']],
      ['Welche Änderung macht die Reaktion von Magnesium mit Salzsäure <b>nicht</b> schneller?', 'mehr Säure gleicher Konzentration in ein größeres Gefäß geben', ['die Säure erwärmen', 'Magnesiumpulver statt Band nehmen', 'konzentriertere Säure nehmen']],
      ['Woran erkennt man sicher, dass eine chemische Reaktion abgelaufen ist (und nicht nur ein Lösen oder Schmelzen)?', 'Es sind neue Stoffe mit anderen Eigenschaften entstanden', ['Die Temperatur hat sich geändert', 'Es hat sich etwas aufgelöst', 'Die Farbe ist blasser geworden']],
      ['Warum hält sich Milch im Kühlschrank länger?', 'Bei niedriger Temperatur laufen die Zersetzungsreaktionen langsamer ab', ['Kälte tötet alle Bakterien sofort', 'Im Kühlschrank ist kein Sauerstoff', 'Kälte macht die Milch saurer']]]);
    return T(q, [CH(r, w)], `<b>${r}</b>.`, 'Unterscheide: Wie schnell eine Reaktion läuft und wie viel Produkt am Ende entsteht, sind zwei verschiedene Fragen.'); },
]);
}
