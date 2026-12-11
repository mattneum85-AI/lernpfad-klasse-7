// Chemie – gemeinsame Daten und Hilfen: Elemente, Ionen, Säuren, Reaktionsgleichungen.
// Formeln werden als einfacher Text gespeichert ('Al2(SO4)3', Ladung nach ^ wie 'SO4^2-') und für die Anzeige umgewandelt.
{
const { round, N } = LP;
// Formel mit tiefgestellten Zahlen und hochgestellter Ladung
const F = s => {
  const [b, q] = String(s).split('^');
  const h = b.replace(/(\d+)/g, '<sub>$1</sub>');
  return q ? h + '<sup>' + q.replace('-', '−') + '</sup>' : h;
};
// Gleichung: l und r sind Listen aus [Koeffizient, Formel]
const SIDE = side => side.map(([k, f]) => (k === 1 ? '' : k + ' ') + F(f)).join(' + ');
const EQ = (l, r) => SIDE(l) + ' → ' + SIDE(r);
// Atome einer Formel auszählen: 'Ca(NO3)2' → {Ca:1, N:2, O:6}
const cnt = s => {
  s = String(s).split('^')[0]; let i = 0;
  const grp = () => {
    const o = {};
    while (i < s.length && s[i] !== ')') {
      let part;
      if (s[i] === '(') { i++; part = grp(); i++; }
      else { const m = /^[A-Z][a-z]?/.exec(s.slice(i)); if (!m) throw new Error('Formel ' + s); i += m[0].length; part = { [m[0]]: 1 }; }
      const d = /^\d+/.exec(s.slice(i)); let k = 1; if (d) { i += d[0].length; k = +d[0]; }
      for (const e in part) o[e] = (o[e] || 0) + part[e] * k;
    }
    return o;
  };
  return grp();
};
// gerundete Atommassen (wie in der Formelsammlung) in u bzw. molare Massen in g/mol
const MM = { H: 1.0, He: 4.0, Li: 6.9, C: 12.0, N: 14.0, O: 16.0, F: 19.0, Ne: 20.2, Na: 23.0, Mg: 24.3, Al: 27.0, Si: 28.1, P: 31.0, S: 32.1, Cl: 35.5, Ar: 39.9, K: 39.1, Ca: 40.1, Fe: 55.8, Cu: 63.5, Zn: 65.4, Br: 79.9, Ag: 107.9, Ba: 137.3, Au: 197.0, Pb: 207.2 };
const M = s => round(Object.entries(cnt(s)).reduce((a, [e, k]) => a + MM[e] * k, 0), 1);
const Mweg = s => Object.entries(cnt(s)).map(([e, k]) => (k > 1 ? k + ' · ' : '') + N(MM[e]) + ' g/mol').join(' + ');

// Hauptgruppenelemente bis Calcium (Gruppe nach neuer Zählung 1, 2, 13–18), a = Massenzahl des häufigsten Isotops
// k: M = Metall, HM = Halbmetall, NM = Nichtmetall, EG = Edelgas
const EL = [
  ['H', 'Wasserstoff', 1, 1, 1, 1, 'NM'], ['He', 'Helium', 2, 18, 1, 4, 'EG'],
  ['Li', 'Lithium', 3, 1, 2, 7, 'M'], ['Be', 'Beryllium', 4, 2, 2, 9, 'M'], ['B', 'Bor', 5, 13, 2, 11, 'HM'], ['C', 'Kohlenstoff', 6, 14, 2, 12, 'NM'],
  ['N', 'Stickstoff', 7, 15, 2, 14, 'NM'], ['O', 'Sauerstoff', 8, 16, 2, 16, 'NM'], ['F', 'Fluor', 9, 17, 2, 19, 'NM'], ['Ne', 'Neon', 10, 18, 2, 20, 'EG'],
  ['Na', 'Natrium', 11, 1, 3, 23, 'M'], ['Mg', 'Magnesium', 12, 2, 3, 24, 'M'], ['Al', 'Aluminium', 13, 13, 3, 27, 'M'], ['Si', 'Silicium', 14, 14, 3, 28, 'HM'],
  ['P', 'Phosphor', 15, 15, 3, 31, 'NM'], ['S', 'Schwefel', 16, 16, 3, 32, 'NM'], ['Cl', 'Chlor', 17, 17, 3, 35, 'NM'], ['Ar', 'Argon', 18, 18, 3, 40, 'EG'],
  ['K', 'Kalium', 19, 1, 4, 39, 'M'], ['Ca', 'Calcium', 20, 2, 4, 40, 'M'],
].map(([s, n, z, g, p, a, k]) => ({ s, n, z, g, p, a, k }));
// Elektronen auf den Energieniveaus (vereinfacht 2 – 8 – 8 – 2, gilt bis Calcium)
const shells = z => { const o = []; let r = z; for (const c of [2, 8, 8, 2]) { if (r <= 0) break; o.push(Math.min(c, r)); r -= c; } return o; };
const val = z => { const s = shells(z); return s[s.length - 1]; };
// Gruppe in römischer Hauptgruppen-Zählung (I–VIII), wie sie viele Schulbücher zusätzlich angeben
const HG = g => (g <= 2 ? g : g - 10);
// weitere Metalle (Nebengruppen) für Namen, Symbole und Verwendung
const NG = [['Fe', 'Eisen', 'ferrum'], ['Cu', 'Kupfer', 'cuprum'], ['Zn', 'Zink', ''], ['Ag', 'Silber', 'argentum'], ['Au', 'Gold', 'aurum'], ['Pb', 'Blei', 'plumbum'], ['Hg', 'Quecksilber', 'hydrargyrum'], ['Sn', 'Zinn', 'stannum']];

// Ionen: [Symbol, Name, Ladungszahl, mehratomig?]
const CAT = [['Na', 'Natrium', 1], ['K', 'Kalium', 1], ['Li', 'Lithium', 1], ['Ag', 'Silber', 1], ['Mg', 'Magnesium', 2], ['Ca', 'Calcium', 2], ['Ba', 'Barium', 2], ['Zn', 'Zink', 2], ['Al', 'Aluminium', 3]];
const AN = [['Cl', 'Chlorid', 1, 0], ['Br', 'Bromid', 1, 0], ['O', 'Oxid', 2, 0], ['S', 'Sulfid', 2, 0], ['OH', 'Hydroxid', 1, 1], ['NO3', 'Nitrat', 1, 1], ['SO4', 'Sulfat', 2, 1], ['SO3', 'Sulfit', 2, 1], ['CO3', 'Carbonat', 2, 1], ['PO4', 'Phosphat', 3, 1]];
const ion = (s, z, sg) => s + '^' + (z > 1 ? z : '') + sg;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
// Formel eines Salzes aus Kation c und Anion a; nc/na = Anzahl der Ionen
const part = (s, n, poly) => (n === 1 ? s : poly ? '(' + s + ')' + n : s + n);
const saltF = (c, a, nc, na) => part(c[0], nc, false) + part(a[0], na, a[3]);
const salt = (c, a) => { const l = c[2] * a[2] / gcd(c[2], a[2]), nc = l / c[2], na = l / a[2]; return { f: saltF(c, a, nc, na), name: c[1] + a[1].toLowerCase(), nc, na }; };

// Säuren: Name, Formel, Zahl der Wasserstoff-Ionen, Säurerest-Ion, Nichtmetalloxid, aus dem sie entsteht (Gleichung)
const SAEUREN = [
  { n: 'Salzsäure', f: 'HCl', h: 1, r: 'Cl', rn: 'Chlorid', z: 1, ox: null },
  { n: 'Schwefelsäure', f: 'H2SO4', h: 2, r: 'SO4', rn: 'Sulfat', z: 2, ox: [[[1, 'SO3'], [1, 'H2O']], [[1, 'H2SO4']]], on: 'Schwefeltrioxid' },
  { n: 'Schweflige Säure', f: 'H2SO3', h: 2, r: 'SO3', rn: 'Sulfit', z: 2, ox: [[[1, 'SO2'], [1, 'H2O']], [[1, 'H2SO3']]], on: 'Schwefeldioxid' },
  { n: 'Salpetersäure', f: 'HNO3', h: 1, r: 'NO3', rn: 'Nitrat', z: 1, ox: [[[1, 'N2O5'], [1, 'H2O']], [[2, 'HNO3']]], on: 'Distickstoffpentaoxid' },
  { n: 'Kohlensäure', f: 'H2CO3', h: 2, r: 'CO3', rn: 'Carbonat', z: 2, ox: [[[1, 'CO2'], [1, 'H2O']], [[1, 'H2CO3']]], on: 'Kohlenstoffdioxid' },
  { n: 'Phosphorsäure', f: 'H3PO4', h: 3, r: 'PO4', rn: 'Phosphat', z: 3, ox: [[[1, 'P4O10'], [6, 'H2O']], [[4, 'H3PO4']]], on: 'Tetraphosphordecaoxid' },
];
// Metallhydroxide: Metall-Ion, Name, Lösung, Metalloxid + Wasser
const HYDROX = [
  { c: CAT[0], n: 'Natriumhydroxid', lsg: 'Natronlauge', ox: [[[1, 'Na2O'], [1, 'H2O']], [[2, 'NaOH']]] },
  { c: CAT[1], n: 'Kaliumhydroxid', lsg: 'Kalilauge', ox: [[[1, 'K2O'], [1, 'H2O']], [[2, 'KOH']]] },
  { c: CAT[2], n: 'Lithiumhydroxid', lsg: 'Lithiumhydroxid-Lösung', ox: [[[1, 'Li2O'], [1, 'H2O']], [[2, 'LiOH']]] },
  { c: CAT[4], n: 'Magnesiumhydroxid', lsg: 'Magnesiumhydroxid-Lösung', ox: [[[1, 'MgO'], [1, 'H2O']], [[1, 'Mg(OH)2']]] },
  { c: CAT[5], n: 'Calciumhydroxid', lsg: 'Kalkwasser', ox: [[[1, 'CaO'], [1, 'H2O']], [[1, 'Ca(OH)2']]] },
  { c: CAT[6], n: 'Bariumhydroxid', lsg: 'Barytwasser', ox: [[[1, 'BaO'], [1, 'H2O']], [[1, 'Ba(OH)2']]] },
];
HYDROX.forEach(h => { h.f = salt(h.c, AN[4]).f; });

// Reaktionsgleichungen zum Ausgleichen: [Gruppe, Wortgleichung, links, rechts]
const R = (t, w, l, r) => ({ t, w, l, r });
const REAKT = [
  R('ox', 'Magnesium + Sauerstoff → Magnesiumoxid', [[2, 'Mg'], [1, 'O2']], [[2, 'MgO']]),
  R('ox', 'Aluminium + Sauerstoff → Aluminiumoxid', [[4, 'Al'], [3, 'O2']], [[2, 'Al2O3']]),
  R('ox', 'Kupfer + Sauerstoff → Kupferoxid', [[2, 'Cu'], [1, 'O2']], [[2, 'CuO']]),
  R('ox', 'Kohlenstoff + Sauerstoff → Kohlenstoffdioxid', [[1, 'C'], [1, 'O2']], [[1, 'CO2']]),
  R('ox', 'Schwefel + Sauerstoff → Schwefeldioxid', [[1, 'S'], [1, 'O2']], [[1, 'SO2']]),
  R('ox', 'Natrium + Sauerstoff → Natriumoxid', [[4, 'Na'], [1, 'O2']], [[2, 'Na2O']]),
  R('ox', 'Calcium + Sauerstoff → Calciumoxid', [[2, 'Ca'], [1, 'O2']], [[2, 'CaO']]),
  R('ox', 'Zink + Sauerstoff → Zinkoxid', [[2, 'Zn'], [1, 'O2']], [[2, 'ZnO']]),
  R('ox', 'Eisen + Sauerstoff → Eisenoxid (Eisen(III)-oxid)', [[4, 'Fe'], [3, 'O2']], [[2, 'Fe2O3']]),
  R('ox', 'Lithium + Sauerstoff → Lithiumoxid', [[4, 'Li'], [1, 'O2']], [[2, 'Li2O']]),
  R('ox', 'Kohlenstoffmonooxid + Sauerstoff → Kohlenstoffdioxid', [[2, 'CO'], [1, 'O2']], [[2, 'CO2']]),
  R('ox', 'Schwefeldioxid + Sauerstoff → Schwefeltrioxid', [[2, 'SO2'], [1, 'O2']], [[2, 'SO3']]),
  R('ox', 'Phosphor + Sauerstoff → Tetraphosphordecaoxid', [[4, 'P'], [5, 'O2']], [[1, 'P4O10']]),
  R('wasser', 'Wasserstoff + Sauerstoff → Wasser', [[2, 'H2'], [1, 'O2']], [[2, 'H2O']]),
  R('wasser', 'Wasser → Wasserstoff + Sauerstoff', [[2, 'H2O']], [[2, 'H2'], [1, 'O2']]),
  R('wasser', 'Wasserstoffperoxid → Wasser + Sauerstoff', [[2, 'H2O2']], [[2, 'H2O'], [1, 'O2']]),
  R('wasser', 'Natrium + Chlor → Natriumchlorid', [[2, 'Na'], [1, 'Cl2']], [[2, 'NaCl']]),
  R('wasser', 'Magnesium + Chlor → Magnesiumchlorid', [[1, 'Mg'], [1, 'Cl2']], [[1, 'MgCl2']]),
  R('wasser', 'Aluminium + Chlor → Aluminiumchlorid', [[2, 'Al'], [3, 'Cl2']], [[2, 'AlCl3']]),
  R('saeure', 'Kohlenstoffdioxid + Wasser → Kohlensäure', [[1, 'CO2'], [1, 'H2O']], [[1, 'H2CO3']]),
  R('saeure', 'Schwefeldioxid + Wasser → Schweflige Säure', [[1, 'SO2'], [1, 'H2O']], [[1, 'H2SO3']]),
  R('saeure', 'Schwefeltrioxid + Wasser → Schwefelsäure', [[1, 'SO3'], [1, 'H2O']], [[1, 'H2SO4']]),
  R('saeure', 'Distickstoffpentaoxid + Wasser → Salpetersäure', [[1, 'N2O5'], [1, 'H2O']], [[2, 'HNO3']]),
  R('saeure', 'Tetraphosphordecaoxid + Wasser → Phosphorsäure', [[1, 'P4O10'], [6, 'H2O']], [[4, 'H3PO4']]),
  R('base', 'Natriumoxid + Wasser → Natriumhydroxid', [[1, 'Na2O'], [1, 'H2O']], [[2, 'NaOH']]),
  R('base', 'Kaliumoxid + Wasser → Kaliumhydroxid', [[1, 'K2O'], [1, 'H2O']], [[2, 'KOH']]),
  R('base', 'Magnesiumoxid + Wasser → Magnesiumhydroxid', [[1, 'MgO'], [1, 'H2O']], [[1, 'Mg(OH)2']]),
  R('base', 'Calciumoxid + Wasser → Calciumhydroxid', [[1, 'CaO'], [1, 'H2O']], [[1, 'Ca(OH)2']]),
  R('base', 'Natrium + Wasser → Natriumhydroxid + Wasserstoff', [[2, 'Na'], [2, 'H2O']], [[2, 'NaOH'], [1, 'H2']]),
  R('base', 'Kalium + Wasser → Kaliumhydroxid + Wasserstoff', [[2, 'K'], [2, 'H2O']], [[2, 'KOH'], [1, 'H2']]),
  R('base', 'Calcium + Wasser → Calciumhydroxid + Wasserstoff', [[1, 'Ca'], [2, 'H2O']], [[1, 'Ca(OH)2'], [1, 'H2']]),
  R('neutral', 'Natriumhydroxid + Salzsäure → Natriumchlorid + Wasser', [[1, 'NaOH'], [1, 'HCl']], [[1, 'NaCl'], [1, 'H2O']]),
  R('neutral', 'Natriumhydroxid + Schwefelsäure → Natriumsulfat + Wasser', [[2, 'NaOH'], [1, 'H2SO4']], [[1, 'Na2SO4'], [2, 'H2O']]),
  R('neutral', 'Kaliumhydroxid + Salpetersäure → Kaliumnitrat + Wasser', [[1, 'KOH'], [1, 'HNO3']], [[1, 'KNO3'], [1, 'H2O']]),
  R('neutral', 'Calciumhydroxid + Salzsäure → Calciumchlorid + Wasser', [[1, 'Ca(OH)2'], [2, 'HCl']], [[1, 'CaCl2'], [2, 'H2O']]),
  R('neutral', 'Kaliumhydroxid + Schwefelsäure → Kaliumsulfat + Wasser', [[2, 'KOH'], [1, 'H2SO4']], [[1, 'K2SO4'], [2, 'H2O']]),
  R('neutral', 'Natriumhydroxid + Phosphorsäure → Natriumphosphat + Wasser', [[3, 'NaOH'], [1, 'H3PO4']], [[1, 'Na3PO4'], [3, 'H2O']]),
  R('neutral', 'Magnesiumhydroxid + Salzsäure → Magnesiumchlorid + Wasser', [[1, 'Mg(OH)2'], [2, 'HCl']], [[1, 'MgCl2'], [2, 'H2O']]),
  R('neutral', 'Calciumhydroxid + Salpetersäure → Calciumnitrat + Wasser', [[1, 'Ca(OH)2'], [2, 'HNO3']], [[1, 'Ca(NO3)2'], [2, 'H2O']]),
  R('neutral', 'Calciumhydroxid + Phosphorsäure → Calciumphosphat + Wasser', [[3, 'Ca(OH)2'], [2, 'H3PO4']], [[1, 'Ca3(PO4)2'], [6, 'H2O']]),
  R('salz', 'Magnesium + Salzsäure → Magnesiumchlorid + Wasserstoff', [[1, 'Mg'], [2, 'HCl']], [[1, 'MgCl2'], [1, 'H2']]),
  R('salz', 'Zink + Schwefelsäure → Zinksulfat + Wasserstoff', [[1, 'Zn'], [1, 'H2SO4']], [[1, 'ZnSO4'], [1, 'H2']]),
  R('salz', 'Aluminium + Salzsäure → Aluminiumchlorid + Wasserstoff', [[2, 'Al'], [6, 'HCl']], [[2, 'AlCl3'], [3, 'H2']]),
  R('salz', 'Eisen + Salzsäure → Eisenchlorid (Eisen(II)-chlorid) + Wasserstoff', [[1, 'Fe'], [2, 'HCl']], [[1, 'FeCl2'], [1, 'H2']]),
  R('salz', 'Calciumoxid + Salzsäure → Calciumchlorid + Wasser', [[1, 'CaO'], [2, 'HCl']], [[1, 'CaCl2'], [1, 'H2O']]),
  R('salz', 'Kupferoxid + Schwefelsäure → Kupfersulfat + Wasser', [[1, 'CuO'], [1, 'H2SO4']], [[1, 'CuSO4'], [1, 'H2O']]),
  R('salz', 'Magnesiumoxid + Salpetersäure → Magnesiumnitrat + Wasser', [[1, 'MgO'], [2, 'HNO3']], [[1, 'Mg(NO3)2'], [1, 'H2O']]),
  R('salz', 'Aluminiumoxid + Salzsäure → Aluminiumchlorid + Wasser', [[1, 'Al2O3'], [6, 'HCl']], [[2, 'AlCl3'], [3, 'H2O']]),
  R('salz', 'Calciumhydroxid + Kohlenstoffdioxid → Calciumcarbonat + Wasser', [[1, 'Ca(OH)2'], [1, 'CO2']], [[1, 'CaCO3'], [1, 'H2O']]),
  R('salz', 'Calciumcarbonat → Calciumoxid + Kohlenstoffdioxid', [[1, 'CaCO3']], [[1, 'CaO'], [1, 'CO2']]),
  R('salz', 'Calciumcarbonat + Salzsäure → Calciumchlorid + Wasser + Kohlenstoffdioxid', [[1, 'CaCO3'], [2, 'HCl']], [[1, 'CaCl2'], [1, 'H2O'], [1, 'CO2']]),
  R('salz', 'Natriumcarbonat + Salzsäure → Natriumchlorid + Wasser + Kohlenstoffdioxid', [[1, 'Na2CO3'], [2, 'HCl']], [[2, 'NaCl'], [1, 'H2O'], [1, 'CO2']]),
  R('salz', 'Silbernitrat + Natriumchlorid → Silberchlorid + Natriumnitrat', [[1, 'AgNO3'], [1, 'NaCl']], [[1, 'AgCl'], [1, 'NaNO3']]),
  R('salz', 'Bariumchlorid + Natriumsulfat → Bariumsulfat + Natriumchlorid', [[1, 'BaCl2'], [1, 'Na2SO4']], [[1, 'BaSO4'], [2, 'NaCl']]),
];

// Indikatoren: Farbe in saurer, neutraler, basischer Lösung
const IND = [
  ['Universalindikator', 'rot', 'grün', 'blau'],
  ['Lackmus', 'rot', 'violett', 'blau'],
  ['Phenolphthalein', 'farblos', 'farblos', 'pink (rotviolett)'],
  ['Rotkohlsaft', 'rot', 'violett', 'grün'],
  ['Bromthymolblau', 'gelb', 'grün', 'blau'],
];
// pH-Werte aus dem Alltag (Richtwerte)
const PH = [['Magensaft', 1.5], ['Zitronensaft', 2.5], ['Cola', 2.5], ['Essig', 3], ['Apfelsaft', 3.5], ['saurer Regen', 4.5], ['Kaffee', 5], ['Mineralwasser mit Kohlensäure', 5.5], ['Milch', 6.5], ['reines Wasser', 7], ['Blut', 7.4], ['Meerwasser', 8], ['Natron-Lösung', 8.5], ['Seifenlauge', 10], ['Kalkwasser', 12], ['Abflussreiniger', 13.5]];

// Aufgabe "Gleichung ausgleichen": ein Eingabefeld je Stoff, auch für die 1
const AUS = (r, vor = '') => {
  const all = [...r.l, ...r.r], gap = side => side.map(([, f]) => '__ ' + F(f)).join(' + ');
  const L = {}, Rr = {};
  for (const [k, f] of r.l) for (const [e, n] of Object.entries(cnt(f))) L[e] = (L[e] || 0) + k * n;
  for (const [k, f] of r.r) for (const [e, n] of Object.entries(cnt(f))) Rr[e] = (Rr[e] || 0) + k * n;
  const bil = Object.keys(L).map(e => `${e}: ${L[e]} = ${Rr[e]}`).join(' · ');
  return { q: `${vor}Gleiche die Reaktionsgleichung aus. Trage vor jeden Stoff die kleinste passende ganze Zahl ein, auch die 1.<br><b>${gap(r.l)} → ${gap(r.r)}</b><br><small>(${r.w})</small>`,
    a: all.map(([k, f]) => LP.A.num(k, { l: 'vor ' + F(f) })), sol: `<b>${EQ(r.l, r.r)}</b><br>Atombilanz links = rechts: ${bil}`,
    hint: 'Nur die Zahlen vor den Formeln ändern, nie die kleinen Zahlen in der Formel. Beginne mit dem Element, das am seltensten vorkommt, und zähle zum Schluss jede Atomart auf beiden Seiten.', fig: '' };
};
// Antwortauswahl ohne doppelte Einträge
const CH = (right, wrong) => { const w = LP.shuffle([...new Set(wrong)].filter(x => x !== right)).slice(0, 4), o = LP.shuffle([right, ...w]); return LP.A.ch(o, o.indexOf(right)); };
const KAT = (right, all) => LP.A.ch(all, all.indexOf(right));

LP.CHEM = { F, EQ, SIDE, cnt, MM, M, Mweg, EL, shells, val, HG, NG, CAT, AN, ion, salt, saltF, SAEUREN, HYDROX, REAKT, IND, PH, AUS, CH, KAT };
}
