// Physik – Fundament Klasse 6: Merkwissen, Aufgabengeneratoren und Skizzen
// Grundlage: Fachlehrplan Physik Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Schuljahrgang 6
{
const { R, pick, shuffle, N, A, round } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
// Zahlenantwort mit Rundung auf d Stellen
const ap = (v, u, d = 1, l) => A.num(round(v, d), { u, tol: .51 * 10 ** -d, ...(l ? { l } : {}) });
// Auswahl mit gemischten Antworten
const CH = (right, wrong) => { const o = shuffle([right, ...wrong]); return A.ch(o, o.indexOf(right)); };
const M = LP.MODS, G = '6';

/* ---------- Skizzen, auch für Klasse 7/8 ---------- */
const svg = (inner, w = 320, h = 200) => `<svg class="fg" viewBox="0 0 ${w} ${h}" role="group" aria-label="Skizze zur Aufgabe">${inner}</svg>`;
const tx = (x, y, s, cls, anc = 'middle') => `<text x="${x}" y="${y}" text-anchor="${anc}"${cls ? ` class="${cls}"` : ''}>${s}</text>`;
const ln = (x1, y1, x2, y2, st) => `<line x1="${round(x1, 1)}" y1="${round(y1, 1)}" x2="${round(x2, 1)}" y2="${round(y2, 1)}"${st ? ` style="${st}"` : ''}/>`;
const arrowHead = (x1, y1, x2, y2, s = 9) => { const a = Math.atan2(y2 - y1, x2 - x1), p = (b) => `${round(x2 - s * Math.cos(a - b), 1)},${round(y2 - s * Math.sin(a - b), 1)}`; return `<polygon points="${round(x2, 1)},${round(y2, 1)} ${p(.45)} ${p(-.45)}" style="fill:currentColor"/>`; };
const pfeil = (x1, y1, x2, y2, st) => ln(x1, y1, x2, y2, st) + arrowHead(x1, y1, x2, y2);
const DASH = 'stroke-dasharray:6 5;stroke-width:1.4';
const PF = LP.PF = {
  svg, tx, ln, pfeil,
  // Reflexion am ebenen Spiegel; a = Einfallswinkel, la/lb = Beschriftungen
  reflex(a, la, lb) {
    const r = a * Math.PI / 180, L = 135, x = 160, y = 172, sx = x - L * Math.sin(r), sy = y - L * Math.cos(r), ex = x + L * Math.sin(r);
    const mid = (p, q, k) => p + (q - p) * k, q = Math.min(r + .3, 1.45);
    const arc = sg => `<path d="M${x},${y - 38} A38 38 0 0 ${sg > 0 ? 1 : 0} ${round(x + sg * 38 * Math.sin(r), 1)},${round(y - 38 * Math.cos(r), 1)}" style="fill:none;stroke:currentColor;stroke-width:1.2"/>`;
    return svg(`${ln(30, y, 290, y, 'stroke-width:4')}${ln(x, 26, x, y, DASH)}
      ${ln(sx, sy, x, y)}${arrowHead(sx, sy, mid(sx, x, .55), mid(sy, y, .55))}${ln(x, y, ex, sy)}${arrowHead(x, y, mid(x, ex, .5), mid(y, sy, .5))}
      ${arc(-1)}${arc(1)}${tx(x - 58 * Math.sin(q), y - 58 * Math.cos(q) + 5, la, '', 'end')}${tx(x + 58 * Math.sin(q), y - 58 * Math.cos(q) + 5, lb, '', 'start')}${tx(276, y + 20, 'Spiegel', 'sm', 'end')}${tx(x + 6, 40, 'Lot', 'sm', 'start')}`, 320, 200);
  },
  // Diagramm mit Linienzügen; ser = [{pts:[[x,y],…], name}], o = {x1, xs, y0, y1, ys, xl, yl}
  kurve(ser, o) {
    const X0 = 48, Y0 = 170, W = 250, H = 140, y0 = o.y0 || 0, px = x => X0 + x / o.x1 * W, py = y => Y0 - (y - y0) / (o.y1 - y0) * H;
    let g = '';
    for (let x = 0; x <= o.x1 + 1e-9; x += o.xs) g += ln(px(x), Y0, px(x), Y0 - H, 'stroke:#b8c0d8;stroke-width:1') + tx(px(x), Y0 + 16, N(x), 'sm');
    for (let y = y0; y <= o.y1 + 1e-9; y += o.ys) g += ln(X0, py(y), X0 + W, py(y), 'stroke:#b8c0d8;stroke-width:1') + tx(X0 - 6, py(y) + 4, N(y), 'sm', 'end');
    g += ln(X0, Y0, X0 + W + 8, Y0, 'stroke-width:1.6') + ln(X0, Y0, X0, Y0 - H - 8, 'stroke-width:1.6');
    const col = ['#1d4ed8', '#cc1f36'];
    ser.forEach((s, i) => { g += `<polyline points="${s.pts.map(([x, y]) => `${round(px(x), 1)},${round(py(y), 1)}`).join(' ')}" style="fill:none;stroke:${col[i]};stroke-width:3"/>`; if (s.name) { const [lx, ly] = s.pts[s.pts.length - 1]; g += `<text x="${round(px(lx) - 4, 1)}" y="${round(py(ly) - 8, 1)}" text-anchor="end" style="fill:${col[i]}">${s.name}</text>`; } });
    return svg(g + tx(X0 + W, Y0 + 32, o.xl, 'sm', 'end') + tx(X0 - 40, Y0 - H - 14, o.yl, 'sm', 'start'), 320, 210);
  },
  // Sammellinse mit Gegenstand (g, f in cm)
  linse(g, f, showF = true) {
    const k = Math.min(60 / f, 130 / Math.max(g, 2 * f)), x = 170, y = 110, gx = x - g * k;
    let s = ln(10, y, 310, y, 'stroke-width:1.4') + `<ellipse cx="${x}" cy="${y}" rx="9" ry="70" style="fill:none;stroke:currentColor;stroke-width:2.2"/>`;
    if (showF) for (const [d, l] of [[f, 'F'], [2 * f, '2F']]) for (const sg of [-1, 1]) { const px = x + sg * d * k; if (px > 8 && px < 312) s += ln(px, y - 5, px, y + 5, 'stroke-width:2') + tx(px, y + 22, l, 'sm'); }
    s += pfeil(gx, y, gx, y - 45, 'stroke-width:3') + tx(gx, y - 52, 'G', 'sm');
    return svg(s, 320, 190);
  },
  // Hebel: links Kraft F1 im Abstand a1, rechts F2 im Abstand a2 (Beschriftungen als Text)
  hebel(a1, l1, a2, l2, max) {
    const k = 125 / max, x = 160, y = 80;
    return svg(`${ln(20, y, 300, y, 'stroke-width:6')}<polygon points="${x},${y + 3} ${x - 16},${y + 32} ${x + 16},${y + 32}" style="fill:none"/>
      ${pfeil(x - a1 * k, y + 4, x - a1 * k, y + 62, 'stroke-width:3')}${tx(x - a1 * k, y + 80, l1)}
      ${pfeil(x + a2 * k, y + 4, x + a2 * k, y + 62, 'stroke-width:3')}${tx(x + a2 * k, y + 80, l2)}
      ${ln(x - a1 * k, y - 14, x, y - 14, 'stroke-width:1.2')}${tx(x - a1 * k / 2, y - 20, N(a1) + ' cm', 'sm')}
      ${ln(x, y - 14, x + a2 * k, y - 14, 'stroke-width:1.2')}${tx(x + a2 * k / 2, y - 20, N(a2) + ' cm', 'sm')}`, 320, 170);
  },
  // Stromkreis: Reihen- ('r') oder Parallelschaltung ('p') zweier Widerstände
  kreis(art, l1, l2, lq) {
    const rr = (x, y, l, v) => v ? `<rect x="${x - 9}" y="${y - 22}" width="18" height="44" style="fill:none;stroke:currentColor;stroke-width:2.2"/>${tx(x + 16, y + 5, l, '', 'start')}` : `<rect x="${x - 22}" y="${y - 9}" width="44" height="18" style="fill:none;stroke:currentColor;stroke-width:2.2"/>${tx(x, y - 16, l)}`;
    const bat = `${ln(40, 70, 40, 92)}${ln(28, 92, 52, 92, 'stroke-width:3')}${ln(33, 100, 47, 100, 'stroke-width:6')}${ln(40, 100, 40, 130)}${tx(20, 101, lq, 'sm', 'end')}`;
    const G0 = '<g transform="translate(34,0)">', G1 = '</g>';
    if (art === 'r') return svg(`${G0}${bat}${ln(40, 70, 40, 40)}${ln(40, 40, 98, 40)}${rr(120, 40, l1)}${ln(142, 40, 198, 40)}${rr(220, 40, l2)}${ln(242, 40, 280, 40)}${ln(280, 40, 280, 160)}${ln(280, 160, 40, 160)}${ln(40, 160, 40, 130)}${G1}`, 360, 180);
    return svg(`${G0}${bat}${ln(40, 70, 40, 30)}${ln(40, 30, 280, 30)}${ln(40, 130, 40, 170)}${ln(40, 170, 280, 170)}${ln(160, 30, 160, 78)}${rr(160, 100, l1, 1)}${ln(160, 122, 160, 170)}${ln(280, 30, 280, 78)}${rr(280, 100, l2, 1)}${ln(280, 122, 280, 170)}${G1}`, 380, 190);
  },
  // zwei Stabmagnete mit Polen
  magnete(a, b) {
    const bar = (x, p, q) => `<rect x="${x}" y="70" width="55" height="36" style="fill:${p === 'N' ? '#f6c3c9' : '#c9d4ff'};stroke:currentColor;stroke-width:2"/><rect x="${x + 55}" y="70" width="55" height="36" style="fill:${q === 'N' ? '#f6c3c9' : '#c9d4ff'};stroke:currentColor;stroke-width:2"/>${tx(x + 27, 94, p)}${tx(x + 82, 94, q)}`;
    return svg(bar(20, a[0], a[1]) + bar(190, b[0], b[1]), 320, 170);
  },
};

/* ---------- Die Naturwissenschaft Physik: Größen und Messen ---------- */
const GROESSEN = [['Länge', 'l oder s', 'Meter (m)', 'Lineal, Maßband, Messschieber'], ['Zeit', 't', 'Sekunde (s)', 'Stoppuhr'], ['Masse', 'm', 'Kilogramm (kg)', 'Waage'], ['Volumen', 'V', 'Kubikmeter (m³), Liter (l)', 'Messzylinder'], ['Temperatur', 'ϑ', 'Grad Celsius (°C)', 'Thermometer']];
const PHAEN = [['Ein Regenbogen entsteht.', 'Optik'], ['Ein Spiegel zeigt dein Bild.', 'Optik'], ['Eine Kompassnadel zeigt nach Norden.', 'Magnetismus'], ['Ein Kühlschrankmagnet hält einen Zettel.', 'Magnetismus'], ['Ein Eiswürfel schmilzt in der Sonne.', 'Wärmelehre'], ['Eine Brücke dehnt sich im Sommer aus.', 'Wärmelehre'], ['Ein Fahrrad bremst.', 'Mechanik'], ['Ein Ball fliegt durch die Luft.', 'Mechanik'], ['Eine Lampe leuchtet, wenn man den Schalter drückt.', 'Elektrizitätslehre'], ['Ein Akku wird geladen.', 'Elektrizitätslehre'], ['Ein Echo hallt im Gebirge.', 'Akustik'], ['Eine Gitarrensaite klingt.', 'Akustik']];
const GEBIETE = ['Mechanik', 'Optik', 'Wärmelehre', 'Elektrizitätslehre', 'Magnetismus', 'Akustik'];
const SCHAETZ = [['ein Apfel', 'Masse', '150 g', ['15 g', '1,5 kg', '15 kg']], ['ein Schulbus', 'Masse', '12 t', ['120 kg', '1,2 t', '1 200 t']], ['eine Tür', 'Höhe', '2 m', ['20 cm', '5 m', '20 m']], ['ein Blatt Papier', 'Dicke', '0,1 mm', ['1 mm', '1 cm', '0,001 mm']], ['ein Wassereimer (voll)', 'Volumen', '10 l', ['100 ml', '1 l', '100 l']], ['ein Lidschlag', 'Dauer', '0,3 s', ['3 s', '30 s', '0,003 s']], ['eine Schulstunde', 'Dauer', '45 min', ['45 s', '4,5 h', '450 min']], ['ein Klassenraum', 'Volumen', '200 m³', ['2 m³', '20 l', '20 000 m³']], ['ein Fußballfeld', 'Länge', '100 m', ['10 m', '1 km', '1 000 cm']], ['eine Tafel Schokolade', 'Masse', '100 g', ['10 g', '1 kg', '10 kg']]];
M.push({ id: 'messen', grade: G, short: 'Größen & Messen', title: 'Physik: Größen und Messen', area: 'Die Naturwissenschaft Physik', ks: 'Die Naturwissenschaft Physik', needs: [],
sum: `
<h3>Was Physik untersucht</h3>
<p>Physik beschreibt Vorgänge in Natur und Technik und sucht dahinter Gesetze. Teilgebiete: <b>Mechanik</b> (Bewegung, Kräfte), <b>Optik</b> (Licht), <b>Wärmelehre</b>, <b>Elektrizitätslehre</b>, <b>Magnetismus</b> und <b>Akustik</b> (Schall).</p>
<h3>Physikalische Größen</h3>
<div class="merk">Eine Größe besteht aus <b>Zahlenwert und Einheit</b>: l = 2,5 m heißt 2,5 · 1 m. Ohne Einheit ist eine Angabe wertlos.</div>
<table class="t"><tr><td><b>Größe</b></td><td><b>Zeichen</b></td><td><b>Einheit</b></td><td><b>Messgerät</b></td></tr>${GROESSEN.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
<h3>Umrechnen</h3>
<table class="t"><tr><td>Länge</td><td>1 km = 1 000 m<br>1 m = 10 dm = 100 cm = 1 000 mm</td></tr><tr><td>Masse</td><td>1 t = 1 000 kg<br>1 kg = 1 000 g<br>1 g = 1 000 mg</td></tr><tr><td>Volumen</td><td>1 m³ = 1 000 dm³ = 1 000 l<br>1 dm³ = 1 l = 1 000 cm³<br>1 cm³ = 1 ml</td></tr><tr><td>Zeit</td><td>1 h = 60 min = 3 600 s</td></tr></table>
<p>Vorsilben: k = kilo (· 1 000), d = dezi (: 10), c = zenti (: 100), m = milli (: 1 000).</p>
<h3>Gut messen</h3>
<p>Mehrmals messen und den <b>Mittelwert</b> bilden. Sehr kleine oder sehr kurze Dinge vielfach messen: 10 Pendelschwingungen stoppen und durch 10 teilen, einen Stapel aus 200 Blättern messen und durch 200 teilen. Ein Wert, der weit von den anderen abweicht, ist oft ein Messfehler.</p>
<div class="merk"><b>Variablenkontrolle:</b> Bei einem Versuch ändert man immer nur <b>eine</b> Bedingung und hält alle anderen gleich. Nur so weiß man, was die Wirkung verursacht.</div>
<div class="fehl"><b>Typische Fehler:</b> Einheit weglassen; 1 m³ = 100 l rechnen; Messwerte unterschiedlicher Einheiten mischen · bei einem Versuch mehrere Dinge gleichzeitig ändern.</div>`,
gens: {
1: [
() => { const r = pick(GROESSEN); return T(`Welche Einheit gehört zur Größe <b>${r[0]}</b>?`, CH(r[2], GROESSEN.filter(x => x !== r).map(x => x[2]).slice(0, 3)), `${r[0]}: Formelzeichen ${r[1]}, Einheit <b>${r[2]}</b>, gemessen mit ${r[3]}.`, 'Schau in die Tabelle im Merkwissen.'); },
() => { const r = pick(GROESSEN); return T(`Mit welchem Gerät misst man die Größe <b>${r[0]}</b>?`, CH(r[3], GROESSEN.filter(x => x !== r).map(x => x[3]).slice(0, 3)), `${r[0]} misst man mit: <b>${r[3]}</b>.`, 'Überlege, was du im Alltag dafür benutzt.'); },
() => { const [p, g] = pick(PHAEN); return T(`Zu welchem Teilgebiet der Physik gehört diese Beobachtung? <i>${p}</i>`, CH(g, shuffle(GEBIETE.filter(x => x !== g)).slice(0, 3)), `Das gehört zur <b>${g}</b>.`, 'Licht → Optik, Wärme → Wärmelehre, Strom → Elektrizitätslehre, Kräfte und Bewegung → Mechanik, Schall → Akustik.'); },
() => { const c = pick([['km', 'm', 1000], ['m', 'cm', 100], ['cm', 'mm', 10], ['m', 'mm', 1000], ['dm', 'cm', 10]]), v = pick([R(2, 95) / 10, R(2, 30)]), up = Math.random() < .5;
  return up ? T(`Rechne um: ${N(v)} ${c[0]} = ? ${c[1]}`, [ap(v * c[2], c[1], 2)], `1 ${c[0]} = ${N(c[2])} ${c[1]}, also ${N(v)} · ${N(c[2])} = <b>${N(v * c[2])} ${c[1]}</b>`, 'Große Einheit → kleine Einheit: Die Zahl wird größer.')
    : T(`Rechne um: ${N(v * c[2])} ${c[1]} = ? ${c[0]}`, [ap(v, c[0], 3)], `${N(v * c[2])} : ${N(c[2])} = <b>${N(v)} ${c[0]}</b>`, 'Kleine Einheit → große Einheit: Die Zahl wird kleiner.'); },
() => { const r = pick(GROESSEN.filter(x => x[0] !== 'Länge')); return T(`Welches Formelzeichen hat die ${r[0]}?`, CH(r[1], GROESSEN.filter(x => x !== r && x[0] !== 'Länge').map(x => x[1])), `${r[0]}: <b>${r[1]}</b>.`, 'Formelzeichen sind meist der Anfangsbuchstabe des lateinischen oder englischen Wortes (t = tempus, m = massa).'); },
],
2: [
() => { const c = pick([['l', 'cm³', 1000], ['l', 'ml', 1000], ['m³', 'l', 1000], ['dm³', 'cm³', 1000], ['m³', 'dm³', 1000], ['ml', 'cm³', 1]]), v = c[2] === 1 ? R(5, 500) : pick([R(2, 95) / 10, R(2, 20), R(1, 9) / 4]), up = Math.random() < .5;
  return up ? T(`Rechne um: ${N(v)} ${c[0]} = ? ${c[1]}`, [ap(v * c[2], c[1], 2)], `1 ${c[0]} = ${N(c[2])} ${c[1]}, also <b>${N(v * c[2])} ${c[1]}</b>`, '1 l = 1 dm³ = 1 000 cm³ und 1 ml = 1 cm³.')
    : T(`Rechne um: ${N(v * c[2])} ${c[1]} = ? ${c[0]}`, [ap(v, c[0], 3)], `${N(v * c[2])} : ${N(c[2])} = <b>${N(v)} ${c[0]}</b>`, '1 l = 1 dm³ = 1 000 cm³ und 1 m³ = 1 000 l.'); },
() => { const h = R(0, 2), m = R(1, 59), s = R(0, 59); return T(`Wie viele Sekunden sind ${h ? h + ' h ' : ''}${m} min ${s} s?`, [ap(h * 3600 + m * 60 + s, 's', 0)], `${h ? `${h} · 3 600 s + ` : ''}${m} · 60 s + ${s} s = <b>${N(h * 3600 + m * 60 + s)} s</b>`, '1 min = 60 s, 1 h = 3 600 s.'); },
() => { const c = pick([['kg', 'g', 1000], ['t', 'kg', 1000], ['g', 'mg', 1000]]), v = pick([R(2, 95) / 10, R(11, 999) / 100]), up = Math.random() < .5;
  return up ? T(`Rechne um: ${N(v)} ${c[0]} = ? ${c[1]}`, [ap(v * c[2], c[1], 1)], `1 ${c[0]} = 1 000 ${c[1]}: <b>${N(v * c[2])} ${c[1]}</b>`, 'Bei Massen ist der Umrechnungsfaktor immer 1 000.')
    : T(`Rechne um: ${N(v * c[2])} ${c[1]} = ? ${c[0]}`, [ap(v, c[0], 3)], `${N(v * c[2])} : 1 000 = <b>${N(v)} ${c[0]}</b>`, 'Bei Massen ist der Umrechnungsfaktor immer 1 000.'); },
() => { const [d, gr, r, w] = pick(SCHAETZ); return T(`Schätze: Welche ${gr} hat ${d} ungefähr?`, CH(r, w), `Passend ist <b>${r}</b>. Vergleiche mit Dingen, die du kennst.`, 'Stell dir den Gegenstand vor und vergleiche: 1 l ist eine Milchtüte, 1 kg ein Paket Zucker, 1 m ein großer Schritt.'); },
() => { const n = R(3, 5), b = R(150, 300) / 100, xs = Array.from({ length: n }, () => round(b + R(-12, 12) / 100, 2)), mw = xs.reduce((a, c) => a + c, 0) / n;
  return T(`Bei einem Versuch wurde die Fallzeit einer Kugel ${n}-mal gestoppt: ${xs.map(x => N(x) + ' s').join('; ')}. Berechne den Mittelwert (auf zwei Nachkommastellen gerundet).`, [ap(mw, 's', 2)], `Summe: ${N(round(xs.reduce((a, c) => a + c, 0), 2))} s, geteilt durch ${n}: <b>${N(round(mw, 2))} s</b>`, 'Alle Werte addieren und durch die Anzahl der Messungen teilen.'); },
],
3: [
() => { const n = pick([10, 20]), t1 = R(8, 22) / 10, tg = round(t1 * n, 1);
  return T(`Lena stoppt ${n} Schwingungen eines Pendels und misst ${N(tg)} s. Wie lange dauert eine Schwingung?`, [ap(tg / n, 's', 2)], `${N(tg)} s : ${n} = <b>${N(round(tg / n, 2))} s</b>. Viele Schwingungen zu messen verkleinert den Fehler durch die Reaktionszeit beim Stoppen.`, 'Die Gesamtzeit gehört zu ' + n + ' Schwingungen.'); },
() => { const v = pick([['die Länge des Fadens', 'die Masse des Pendelkörpers und die Auslenkung'], ['die Masse des Pendelkörpers', 'die Fadenlänge und die Auslenkung'], ['die Auslenkung', 'die Fadenlänge und die Masse']]);
  return T(`Tom will untersuchen, ob ${v[0]} die Schwingungsdauer eines Pendels beeinflusst. Was muss er bei seinen Versuchen gleich lassen?`, CH(v[1], ['gar nichts, er soll alles ändern', ...['die Masse des Pendelkörpers und die Auslenkung', 'die Fadenlänge und die Auslenkung', 'die Fadenlänge und die Masse'].filter(x => x !== v[1])]), `Variablenkontrolle: Nur ${v[0]} wird verändert, <b>${v[1]}</b> bleiben gleich.`, 'Bei einem fairen Versuch ändert man nur eine Bedingung.'); },
() => { const b = R(40, 80) / 10, k = R(0, 4); let xs; do { xs = Array.from({ length: 5 }, () => round(b + R(-3, 3) / 10, 1)); xs[k] = round(b + pick([-1, 1]) * R(15, 25) / 10, 1); } while (new Set(xs).size < 5);
  const opts = xs.map(x => N(x) + ' s'); return T(`Fünf Gruppen messen die Zeit, die ein Spielzeugauto für 5 m braucht: ${opts.join('; ')}. Welcher Wert ist vermutlich ein Messfehler?`, A.ch(opts, k), `Die anderen Werte liegen nah beieinander, <b>${opts[k]}</b> weicht deutlich ab. Diesen Wert misst man besser noch einmal.`, 'Suche den Wert, der nicht zu den anderen passt.'); },
() => { const n = pick([100, 200, 250, 500]), d = pick([.08, .1, .12, .05]), h = round(n * d, 1);
  return T(`Ein Stapel aus ${n} Blatt Papier ist ${N(h)} mm hoch. Wie dick ist ein Blatt?`, [ap(h / n, 'mm', 3)], `${N(h)} mm : ${n} = <b>${N(h / n)} mm</b>. Ein einzelnes Blatt könnte man mit dem Lineal gar nicht genau messen.`, 'Die Höhe gehört zu allen Blättern zusammen.'); },
() => { const v1 = R(4, 12) * 10, dv = R(6, 45), v2 = v1 + dv;
  return T(`Im Messzylinder stehen ${v1} ml Wasser. Nach dem Eintauchen eines Steins zeigt er ${v2} ml. Welches Volumen hat der Stein in cm³?`, [ap(dv, 'cm³', 0)], `Der Stein verdrängt ${v2} ml − ${v1} ml = ${dv} ml Wasser. 1 ml = 1 cm³, also <b>${dv} cm³</b>.`, 'Der Stein schiebt genau so viel Wasser weg, wie er Platz braucht.'); },
] } });

/* ---------- Strahlenoptik ---------- */
const LQ = [['die Sonne', 1], ['eine brennende Kerze', 1], ['ein Glühwürmchen', 1], ['ein eingeschalteter Bildschirm', 1], ['ein Blitz', 1], ['der Mond', 0], ['ein Spiegel', 0], ['ein Fahrradreflektor', 0], ['ein weißes Blatt Papier', 0], ['ein Planet am Nachthimmel', 0]];
const BILD = ['verkleinert, umgekehrt, reell', 'gleich groß, umgekehrt, reell', 'vergrößert, umgekehrt, reell', 'vergrößert, aufrecht, virtuell'];
const bildArt = (g, f) => g > 2 * f ? 0 : g === 2 * f ? 1 : g > f ? 2 : 3;
M.push({ id: 'optik', grade: G, short: 'Licht & Optik', title: 'Strahlenoptik', area: 'Optik', ks: 'Strahlenoptik', needs: ['messen'],
sum: `
<h3>Licht breitet sich geradlinig aus</h3>
<p><b>Lichtquellen</b> leuchten selbst (Sonne, Kerze, Lampe). <b>Beleuchtete Körper</b> werfen nur Licht zurück (Mond, Spiegel, Buch). Licht ist sehr schnell: etwa <b>300 000 km pro Sekunde</b>. Im Modell <b>Lichtstrahl</b> zeichnet man den Weg des Lichts als Linie mit Pfeil.</p>
<h3>Schatten und Finsternisse</h3>
<p>Hinter einem lichtundurchlässigen Körper entsteht ein Schatten. Bei zwei Lampen gibt es <b>Kernschatten</b> (kein Licht) und <b>Halbschatten</b> (Licht von einer Lampe). <b>Sonnenfinsternis:</b> Der Mond steht zwischen Sonne und Erde. <b>Mondfinsternis:</b> Die Erde steht zwischen Sonne und Mond.</p>
<h3>Reflexion</h3>
<div class="merk"><b>Reflexionsgesetz:</b> Einfallswinkel = Reflexionswinkel (α = α′). Beide Winkel misst man zum <b>Lot</b>, der Senkrechten auf dem Spiegel.</div>
<p>Glatte Flächen reflektieren gerichtet (Spiegel), raue Flächen streuen das Licht in alle Richtungen (<b>diffuse Reflexion</b>). Dunkle Flächen <b>absorbieren</b> viel Licht.</p>
<h3>Brechung</h3>
<p>Geht Licht schräg von Luft in Wasser oder Glas, wird es <b>zum Lot hin</b> gebrochen. Von Wasser oder Glas in Luft wird es <b>vom Lot weg</b> gebrochen. Ist der Winkel dabei zu groß, wird alles Licht zurückgeworfen: <b>Totalreflexion</b> (Glasfaserkabel).</p>
<h3>Sammellinse</h3>
<p>Parallele Strahlen treffen sich im <b>Brennpunkt F</b>. Der Abstand Linse–F ist die <b>Brennweite f</b>. Das Bild hängt von der Gegenstandsweite g ab:</p>
<table class="t"><tr><td>g &gt; 2f</td><td>${BILD[0]} (Fotoapparat, Auge)</td></tr><tr><td>g = 2f</td><td>${BILD[1]}</td></tr><tr><td>f &lt; g &lt; 2f</td><td>${BILD[2]} (Beamer)</td></tr><tr><td>g &lt; f</td><td>${BILD[3]} (Lupe)</td></tr></table>
<p>Reelle Bilder kann man auf einem Schirm auffangen, virtuelle nicht. Die <b>Lochkamera</b> erzeugt ein umgekehrtes Bild; es gilt Bildgröße : Gegenstandsgröße = Bildweite : Gegenstandsweite.</p>
<div class="fehl"><b>Typische Fehler:</b> Winkel zum Spiegel statt zum Lot messen · den Mond für eine Lichtquelle halten · Sonnen- und Mondfinsternis verwechseln.</div>`,
gens: {
1: [
() => { const a = R(15, 70); return T(`Ein Lichtstrahl trifft unter dem Einfallswinkel α = ${a}° auf einen Spiegel. Wie groß ist der Reflexionswinkel α′?`, [ap(a, '°', 0)], `Reflexionsgesetz: α′ = α = <b>${a}°</b>`, 'Einfallswinkel und Reflexionswinkel sind gleich groß.', PF.reflex(a, a + '°', 'α′ = ?')); },
() => { const [n, q] = pick(LQ); return T(`Ist ${n} eine Lichtquelle oder ein beleuchteter Körper?`, A.ch(['Lichtquelle', 'beleuchteter Körper'], q ? 0 : 1), `${n[0].toUpperCase() + n.slice(1)} ${q ? 'leuchtet selbst: <b>Lichtquelle</b>.' : 'leuchtet nicht selbst, sondern wirft Licht zurück: <b>beleuchteter Körper</b>.'}`, 'Würde man es im völlig dunklen Raum sehen?'); },
() => { const k = Math.random() < .5; return T(`${k ? 'Der Mond steht genau zwischen Sonne und Erde.' : 'Die Erde steht genau zwischen Sonne und Mond.'} Was kann man beobachten?`, CH(k ? 'eine Sonnenfinsternis' : 'eine Mondfinsternis', [k ? 'eine Mondfinsternis' : 'eine Sonnenfinsternis', 'Vollmond ohne Besonderheit', 'einen Regenbogen']), `${k ? 'Der Schatten des Mondes fällt auf die Erde: <b>Sonnenfinsternis</b>.' : 'Der Mond liegt im Schatten der Erde: <b>Mondfinsternis</b>.'}`, 'Wessen Schatten fällt worauf?'); },
() => { const k = Math.random() < .5; return T(`Ein Lichtstrahl geht schräg ${k ? 'von Luft in Wasser' : 'von Glas in Luft'}. Wie wird er gebrochen?`, A.ch(['zum Lot hin', 'vom Lot weg', 'gar nicht'], k ? 0 : 1), `${k ? 'In das optisch dichtere Wasser: <b>zum Lot hin</b>.' : 'Aus dem Glas in die Luft: <b>vom Lot weg</b>.'}`, 'In Wasser und Glas ist Licht langsamer. Beim Übergang dorthin knickt es zum Lot.'); },
() => { const g = R(20, 80); return T(`Ein Lichtstrahl trifft so auf einen Spiegel, dass er mit der <b>Spiegelfläche</b> einen Winkel von ${g}° bildet. Wie groß ist der Einfallswinkel?`, [ap(90 - g, '°', 0)], `Der Einfallswinkel wird zum Lot gemessen, das senkrecht (90°) auf dem Spiegel steht: 90° − ${g}° = <b>${90 - g}°</b>`, 'Lot und Spiegel bilden einen rechten Winkel.'); },
],
2: [
() => { const a = R(10, 75); return T(`Der Einfallswinkel beträgt ${a}°. Wie groß ist der Winkel zwischen einfallendem und reflektiertem Strahl?`, [ap(2 * a, '°', 0)], `α = α′ = ${a}°. Zusammen: ${a}° + ${a}° = <b>${2 * a}°</b>`, 'Zeichne Lot, einfallenden und reflektierten Strahl.', PF.reflex(a, a + '°', a + '°')); },
() => { const f = pick([5, 10, 15, 20]), g = pick([R(3, 9) * f / 2, 2 * f, R(1, 3) * f / 2 + f / 4]); const i = bildArt(g, f);
  return T(`Ein Gegenstand steht ${N(g)} cm vor einer Sammellinse mit der Brennweite f = ${f} cm. Welches Bild entsteht?`, A.ch(BILD, i), `g = ${N(g)} cm, f = ${f} cm, 2f = ${2 * f} cm → ${['g &gt; 2f', 'g = 2f', 'f &lt; g &lt; 2f', 'g &lt; f'][i]}: <b>${BILD[i]}</b>`, 'Vergleiche g mit f und mit 2f.', PF.linse(g, f)); },
() => { const g = R(2, 8) * 10, b = R(5, 15), G0 = R(2, 12) * 10; const Bv = G0 * b / g;
  return T(`Eine Lochkamera ist ${b} cm lang (Bildweite). Eine ${G0} cm hohe Kerze steht ${g} cm vor dem Loch. Wie groß ist das Bild? (auf eine Nachkommastelle)`, [ap(Bv, 'cm', 1)], `B : G = b : g → B = G · b : g = ${G0} cm · ${b} : ${g} = <b>${N(round(Bv, 1))} cm</b>. Das Bild steht auf dem Kopf.`, 'Je weiter der Gegenstand weg ist, desto kleiner das Bild.'); },
() => { const [w, s] = pick([['vom Mond', 384000], ['von der Sonne', 150000000]]);
  return T(`Wie lange braucht Licht ${w} zur Erde? Entfernung: ${N(s)} km, Lichtgeschwindigkeit: 300 000 km/s. (auf ganze Sekunden bzw. zwei Nachkommastellen bei unter 10 s)`, [ap(s / 300000, 's', s < 3e6 ? 2 : 0)], `t = s : c = ${N(s)} km : 300 000 km/s = <b>${N(round(s / 300000, s < 3e6 ? 2 : 0))} s</b>${s > 3e6 ? ' – gut 8 Minuten' : ''}.`, 'Zeit = Weg : Geschwindigkeit.'); },
() => { const k = pick([['Die Sonne steht tiefer am Himmel.', 'Der Schatten wird länger.'], ['Die Lampe wird näher an den Gegenstand gerückt.', 'Der Schatten wird größer.'], ['Eine zweite Lampe wird eingeschaltet.', 'Es entstehen Kern- und Halbschatten.']]);
  return T(`${k[0]} Was passiert mit dem Schatten?`, CH(k[1], ['Der Schatten verschwindet ganz.', 'Nichts ändert sich.', ...['Der Schatten wird kürzer.', 'Der Schatten wird kleiner.'].slice(0, 1)]), `<b>${k[1]}</b> Probiere es mit einer Taschenlampe aus.`, 'Zeichne die Lichtstrahlen, die gerade am Gegenstand vorbeigehen.'); },
],
3: [
() => { const h = R(10, 20) / 10, s = R(8, 30) / 10, S = R(8, 30), H = h * S / s;
  return T(`Ein ${N(h)} m langer Stab wirft einen ${N(s)} m langen Schatten. Ein Baum wirft zur gleichen Zeit einen ${S} m langen Schatten. Wie hoch ist der Baum? (eine Nachkommastelle)`, [ap(H, 'm', 1)], `Gleicher Sonnenstand → Höhe und Schatten haben dasselbe Verhältnis: ${N(h)} : ${N(s)} = H : ${S}. H = ${N(h)} · ${S} : ${N(s)} ≈ <b>${N(round(H, 1))} m</b>`, 'Je länger der Gegenstand, desto länger der Schatten – im gleichen Verhältnis.'); },
() => { const b = R(8, 20), B = R(2, 6), g = R(20, 120);
  return T(`Mit einer Lochkamera (Bildweite ${b} cm) fotografierst du einen Turm aus ${g} m Entfernung. Das Bild ist ${B} cm hoch. Wie hoch ist der Turm? (eine Nachkommastelle)`, [ap(B * g / b, 'm', 1)], `G : B = g : b → G = B · g : b = ${B} cm · ${g} m : ${b} cm = <b>${N(round(B * g / b, 1))} m</b> (die cm kürzen sich weg)`, 'Das Verhältnis Bild zu Gegenstand ist dasselbe wie Bildweite zu Gegenstandsweite.'); },
() => T('Ein Lichtstrahl fällt in eine Ecke aus zwei Spiegeln, die einen rechten Winkel bilden (wie beim Fahrradreflektor). In welche Richtung läuft er nach zwei Reflexionen?', CH('genau zurück in die Richtung, aus der er kam', ['senkrecht nach oben', 'in den Spiegel hinein', 'zufällig in irgendeine Richtung']), 'Nach zwei Reflexionen an zueinander senkrechten Spiegeln läuft der Strahl <b>parallel zurück</b>. Darum leuchtet ein Reflektor im Scheinwerferlicht hell auf.', 'Zeichne es mit dem Geodreieck: Wende an jedem Spiegel das Reflexionsgesetz an.'),
() => { const k = pick([['Licht geht von Wasser in Luft und trifft sehr flach auf die Wasseroberfläche.', 'Totalreflexion: Das Licht bleibt im Wasser.'], ['Licht geht von Luft in Wasser und trifft sehr flach auf.', 'Es wird gebrochen und dringt ein.']]);
  return T(`${k[0]} Was passiert?`, CH(k[1], ['Das Licht wird vollständig absorbiert.', ...['Totalreflexion: Das Licht bleibt im Wasser.', 'Es wird gebrochen und dringt ein.'].filter(x => x !== k[1]), 'Das Licht wird schneller.']), `<b>${k[1]}</b> Totalreflexion gibt es nur beim Übergang in den Stoff, in dem Licht schneller ist (z. B. von Wasser in Luft).`, 'Totalreflexion braucht zwei Bedingungen: Richtige Richtung und großer Winkel.'); },
() => { const f = pick([4, 5, 8, 10]); return T(`Du willst eine Briefmarke mit einer Lupe (Sammellinse, f = ${f} cm) vergrößert und aufrecht sehen. Wie weit muss die Briefmarke von der Linse entfernt sein?`, CH(`weniger als ${f} cm`, [`genau ${2 * f} cm`, `mehr als ${2 * f} cm`, `zwischen ${f} und ${2 * f} cm`]), `Ein aufrechtes, vergrößertes (virtuelles) Bild entsteht nur bei g &lt; f, also <b>weniger als ${f} cm</b>.`, 'Schau in die Tabelle zur Sammellinse.'); },
] } });

/* ---------- Eigenschaften und Bewegung von Körpern und Teilchen ---------- */
const DICHTE = [['Holz (Fichte)', .5], ['Eis', .92], ['Wasser', 1], ['Glas', 2.5], ['Aluminium', 2.7], ['Eisen', 7.9], ['Kupfer', 8.9], ['Blei', 11.3], ['Gold', 19.3]];
const AGG = [['Die Teilchen sitzen fest auf ihren Plätzen und schwingen nur hin und her.', 'fest'], ['Die Teilchen sind dicht beieinander, können sich aber gegeneinander verschieben.', 'flüssig'], ['Die Teilchen sind weit voneinander entfernt und bewegen sich frei durch den Raum.', 'gasförmig'], ['Der Stoff hat eine feste Form und ein festes Volumen.', 'fest'], ['Der Stoff nimmt die Form des Gefäßes an, behält aber sein Volumen.', 'flüssig'], ['Der Stoff füllt jeden Raum aus und lässt sich zusammendrücken.', 'gasförmig']];
M.push({ id: 'koerper', grade: G, short: 'Dichte & Bewegung', title: 'Körper, Dichte und Bewegung', area: 'Mechanik', ks: 'Eigenschaften und Bewegung von Körpern und Teilchen', needs: ['messen'],
sum: `
<h3>Körper, Stoffe, Teilchen</h3>
<p>Ein <b>Körper</b> ist ein Gegenstand (Löffel), ein <b>Stoff</b> das, woraus er besteht (Stahl). Alle Stoffe bestehen aus winzigen <b>Teilchen</b>, die sich ständig bewegen. Das zeigt die <b>Brown'sche Bewegung</b>: Kleine Fetttröpfchen in Milch zittern unter dem Mikroskop, weil sie von Wasserteilchen angestoßen werden.</p>
<table class="t"><tr><td>fest</td><td>Teilchen auf festen Plätzen, feste Form</td></tr><tr><td>flüssig</td><td>Teilchen verschiebbar, Form passt sich an, Volumen bleibt</td></tr><tr><td>gasförmig</td><td>Teilchen weit auseinander, füllt jeden Raum</td></tr></table>
<h3>Dichte</h3>
<div class="merk"><b>Dichte = Masse : Volumen</b>, ρ = m : V, Einheit g/cm³. Umgestellt: m = ρ · V und V = m : ρ.</div>
<table class="t sm"><tr>${DICHTE.map(d => `<td>${d[0]}<br>${N(d[1])}</td>`).join('')}</tr></table>
<p>Die Dichte ist eine <b>Stoffeigenschaft</b>: Daran kann man Stoffe erkennen. Körper mit kleinerer Dichte als Wasser schwimmen.</p>
<h3>Bewegung und Geschwindigkeit</h3>
<p>Bewegung ist Ortsveränderung gegenüber einem <b>Bezugspunkt</b>. Bei einer <b>gleichförmigen</b> Bewegung legt ein Körper in gleichen Zeiten gleiche Wege zurück.</p>
<div class="merk"><b>Geschwindigkeit = Weg : Zeit</b>, v = s : t. Umgestellt: s = v · t und t = s : v. <b>1 m/s = 3,6 km/h</b>.</div>
<p>Die <b>Durchschnittsgeschwindigkeit</b> ist der Gesamtweg geteilt durch die Gesamtzeit. Im <b>s-t-Diagramm</b> ist eine gleichförmige Bewegung eine Gerade durch den Ursprung; je steiler, desto schneller.</p>
<div class="fehl"><b>Typische Fehler:</b> Durchschnittsgeschwindigkeit als Mittelwert der Geschwindigkeiten berechnen · km/h und m/s mischen · Masse und Dichte verwechseln.</div>`,
gens: {
1: [
() => { const [s, r] = pick(DICHTE), V = R(5, 60), m = round(r * V, 1); return T(`Ein Körper hat die Masse ${N(m)} g und das Volumen ${V} cm³. Berechne seine Dichte.`, [ap(r, 'g/cm³', 2)], `ρ = m : V = ${N(m)} g : ${V} cm³ = <b>${N(r)} g/cm³</b> (das ist ${s})`, 'Dichte = Masse geteilt durch Volumen.'); },
() => { const v = R(2, 12), t = R(5, 60); return T(`Ein Radfahrer fährt gleichförmig ${v * t} m in ${t} s. Wie groß ist seine Geschwindigkeit?`, [ap(v, 'm/s', 1)], `v = s : t = ${v * t} m : ${t} s = <b>${v} m/s</b>`, 'Geschwindigkeit = Weg geteilt durch Zeit.'); },
() => { const ms = R(1, 30) * (Math.random() < .5 ? 1 : 5), up = Math.random() < .5;
  return up ? T(`Rechne ${ms} m/s in km/h um.`, [ap(ms * 3.6, 'km/h', 1)], `${ms} · 3,6 = <b>${N(ms * 3.6)} km/h</b>`, '1 m/s = 3,6 km/h.') : T(`Rechne ${N(ms * 3.6)} km/h in m/s um.`, [ap(ms, 'm/s', 1)], `${N(ms * 3.6)} : 3,6 = <b>${ms} m/s</b>`, 'Von km/h zu m/s teilt man durch 3,6.'); },
() => { const [d, z] = pick(AGG); return T(`Welcher Aggregatzustand wird beschrieben? <i>${d}</i>`, A.ch(['fest', 'flüssig', 'gasförmig'], ['fest', 'flüssig', 'gasförmig'].indexOf(z)), `Das ist <b>${z}</b>.`, 'Denke an Eis, Wasser und Wasserdampf.'); },
() => { const v = R(3, 25), t = R(4, 30); return T(`Ein Fahrzeug fährt ${t} s lang gleichförmig mit ${v} m/s. Welchen Weg legt es zurück?`, [ap(v * t, 'm', 0)], `s = v · t = ${v} m/s · ${t} s = <b>${v * t} m</b>`, 'Weg = Geschwindigkeit mal Zeit.'); },
],
2: [
() => { const [s, r] = pick(DICHTE), V = R(5, 80), k = Math.random() < .5;
  return k ? T(`Wie groß ist die Masse eines Würfels aus ${s} mit dem Volumen ${V} cm³? (ρ = ${N(r)} g/cm³)`, [ap(r * V, 'g', 1)], `m = ρ · V = ${N(r)} g/cm³ · ${V} cm³ = <b>${N(round(r * V, 1))} g</b>`, 'Masse = Dichte mal Volumen.')
    : T(`Ein Stück ${s} hat die Masse ${N(round(r * V, 1))} g. Welches Volumen hat es? (ρ = ${N(r)} g/cm³)`, [ap(V, 'cm³', 1)], `V = m : ρ = ${N(round(r * V, 1))} g : ${N(r)} g/cm³ = <b>${V} cm³</b>`, 'Volumen = Masse geteilt durch Dichte.'); },
() => { const i = R(0, DICHTE.length - 1), [s, r] = DICHTE[i], V = R(4, 40), m = round(r * V, 1), opts = shuffle(DICHTE).slice(0, 4).map(x => x[0]); if (!opts.includes(s)) opts[0] = s; const o = shuffle(opts);
  return T(`Ein Körper hat die Masse ${N(m)} g und das Volumen ${V} cm³. Aus welchem Stoff besteht er vermutlich?`, A.ch(o, o.indexOf(s)), `ρ = ${N(m)} g : ${V} cm³ = ${N(r)} g/cm³. Das passt zu <b>${s}</b>.`, 'Berechne die Dichte und vergleiche mit der Tabelle im Merkwissen.'); },
() => { const v = R(1, 5), tm = R(4, 8), pts = [[0, 0], [tm, v * tm]];
  return T('Das s-t-Diagramm zeigt die Bewegung eines Spielzeugautos. Wie groß ist seine Geschwindigkeit?', [ap(v, 'm/s', 1)], `Ablesen: In ${tm} s legt es ${v * tm} m zurück. v = ${v * tm} m : ${tm} s = <b>${v} m/s</b>`, 'Lies einen gut ablesbaren Punkt auf der Geraden ab und rechne Weg : Zeit.', PF.kurve([{ pts }], { x1: 8, xs: 1, y1: Math.ceil(v * tm / 5) * 5, ys: 5, xl: 't in s', yl: 's in m' })); },
() => { const s1 = R(2, 8) * 10, v1 = pick([40, 50, 60, 80]), s2 = R(2, 8) * 10, v2 = pick([60, 80, 100, 120]), t = s1 / v1 + s2 / v2;
  return T(`Eine Familie fährt ${s1} km mit ${v1} km/h durch die Stadt und danach ${s2} km mit ${v2} km/h auf der Landstraße. Wie groß ist die Durchschnittsgeschwindigkeit? (eine Nachkommastelle)`, [ap((s1 + s2) / t, 'km/h', 1)], `Zeiten: ${s1} : ${v1} = ${N(round(s1 / v1, 3))} h und ${s2} : ${v2} = ${N(round(s2 / v2, 3))} h, zusammen ${N(round(t, 3))} h. v = ${s1 + s2} km : ${N(round(t, 3))} h ≈ <b>${N(round((s1 + s2) / t, 1))} km/h</b>. Nicht einfach (${v1} + ${v2}) : 2 rechnen!`, 'Gesamtweg durch Gesamtzeit. Berechne zuerst die Zeit für jeden Abschnitt.'); },
() => { const v = pick([4, 5, 6, 12, 15, 18, 20, 30]), m = pick([15, 20, 30, 40, 45]); return T(`Wie weit kommt man in ${m} Minuten mit ${v} km/h?`, [ap(v * m / 60, 'km', 2)], `${m} min = ${N(m / 60)} h. s = ${v} km/h · ${N(round(m / 60, 4))} h = <b>${N(round(v * m / 60, 2))} km</b>`, 'Rechne die Minuten in Stunden um (: 60).'); },
],
3: [
() => { const va = R(2, 5), vb = va + R(1, 3), d = R(2, 6) * 5, tm = 10, pa = [[0, d], [tm, d + va * tm]], pb = [[0, 0], [tm, vb * tm]], tt = d / (vb - va);
  return T(`Das Diagramm zeigt zwei Läufer A (blau) und B (rot). Nach wie vielen Sekunden holt B den Läufer A ein? (eine Nachkommastelle)`, [ap(tt, 's', 1)], `A startet ${d} m weiter vorn mit ${va} m/s, B mit ${vb} m/s. B holt pro Sekunde ${vb - va} m auf: ${d} m : ${vb - va} m/s ≈ <b>${N(round(tt, 1))} s</b>. Im Diagramm schneiden sich die Geraden dort.`, 'Lies Startpunkt und Steigung beider Geraden ab. Wo schneiden sie sich?', PF.kurve([{ pts: pa, name: 'A' }, { pts: pb, name: 'B' }], { x1: tm, xs: 2, y1: Math.ceil(Math.max(d + va * tm, vb * tm) / 10) * 10, ys: 10, xl: 't in s', yl: 's in m' })); },
() => { const [s, r] = pick(DICHTE.filter(d => d[1] > 2)), V = R(10, 50), hohl = Math.random() < .5, m = round(r * V * (hohl ? R(5, 8) / 10 : 1), 1);
  return T(`Eine Kugel aus ${s} (ρ = ${N(r)} g/cm³) hat das Volumen ${V} cm³ und die Masse ${N(m)} g. Ist sie massiv oder innen hohl?`, A.ch(['massiv', 'innen hohl'], hohl ? 1 : 0), `Massiv hätte sie m = ${N(r)} · ${V} = ${N(round(r * V, 1))} g. ${hohl ? 'Sie ist leichter, also <b>innen hohl</b>.' : 'Das passt: <b>massiv</b>.'}`, 'Berechne, wie schwer eine volle Kugel wäre.'); },
() => { const v1 = R(8, 20) * 5, v2 = R(8, 20) * 5, d = R(5, 30) * 5, t = d / (v1 + v2);
  return T(`Zwei Autos sind ${d} km voneinander entfernt und fahren gleichzeitig aufeinander zu, eines mit ${v1} km/h, das andere mit ${v2} km/h. Nach wie vielen Minuten treffen sie sich? (ganze Minuten)`, [ap(t * 60, 'min', 0)], `Zusammen verringern sie den Abstand um ${v1} + ${v2} = ${v1 + v2} km pro Stunde. t = ${d} : ${v1 + v2} h = ${N(round(t, 4))} h ≈ <b>${N(round(t * 60, 0))} min</b>`, 'Addiere die Geschwindigkeiten: So schnell schrumpft der Abstand.'); },
() => T('Unter dem Mikroskop zittern winzige Fetttröpfchen in Milch ständig hin und her. Wie erklärt man das?', CH('Unsichtbare Wasserteilchen stoßen ständig von allen Seiten gegen die Tröpfchen.', ['Die Tröpfchen sind lebendig.', 'Das Mikroskop wackelt.', 'Die Milch ist warm und kocht.']), 'Das ist die <b>Brown\'sche Bewegung</b>: Ein Beleg dafür, dass Stoffe aus Teilchen bestehen, die sich ständig bewegen.', 'Denke an das Teilchenmodell.'),
() => { const r = pick([.5, .92, 1, 2.7, 7.9, 8.9]), k = Math.random() < .5; return k ? T(`Rechne die Dichte ${N(r)} g/cm³ in kg/m³ um.`, [ap(r * 1000, 'kg/m³', 0)], `1 g/cm³ = 1 000 kg/m³, also <b>${N(r * 1000)} kg/m³</b>`, '1 m³ = 1 000 000 cm³ und 1 kg = 1 000 g.') : T(`Rechne die Dichte ${N(r * 1000)} kg/m³ in g/cm³ um.`, [ap(r, 'g/cm³', 2)], `${N(r * 1000)} : 1 000 = <b>${N(r)} g/cm³</b>`, '1 000 kg/m³ = 1 g/cm³.'); },
] } });

/* ---------- Temperatur und Wärme ---------- */
const UEB = [['Der Löffel im heißen Tee wird am Griff warm.', 'Wärmeleitung'], ['Die Heizung erwärmt die Luft im ganzen Zimmer.', 'Wärmeströmung'], ['Die Sonne wärmt dein Gesicht.', 'Wärmestrahlung'], ['Am Lagerfeuer wird die Vorderseite warm.', 'Wärmestrahlung'], ['Der Topfboden wird auf der Herdplatte heiß.', 'Wärmeleitung'], ['Warmes Meerwasser fließt mit dem Golfstrom nach Norden.', 'Wärmeströmung'], ['Der Griff einer Metallpfanne wird heiß.', 'Wärmeleitung'], ['Über einer Heizung steigt warme Luft auf.', 'Wärmeströmung']];
const UMW = [['fest', 'flüssig', 'Schmelzen'], ['flüssig', 'fest', 'Erstarren'], ['flüssig', 'gasförmig', 'Verdampfen'], ['gasförmig', 'flüssig', 'Kondensieren'], ['fest', 'gasförmig', 'Sublimieren'], ['gasförmig', 'fest', 'Resublimieren']];
const STOFFE = [['Wasser', 0, 100], ['Ethanol (Alkohol)', -114, 78], ['Quecksilber', -39, 357], ['Eisen', 1538, 2862], ['Blei', 327, 1749], ['Sauerstoff', -218, -183]];
M.push({ id: 'waerme6', grade: G, short: 'Temperatur', title: 'Temperatur und Wärme', area: 'Wärmelehre', ks: 'Temperatur und Wärme', needs: ['koerper'],
sum: `
<h3>Temperatur</h3>
<p>Die Temperatur gibt an, wie schnell sich die Teilchen eines Körpers bewegen: je wärmer, desto schneller. Man misst sie mit dem <b>Thermometer</b>: Die Flüssigkeit darin dehnt sich beim Erwärmen aus und steigt im Röhrchen.</p>
<table class="t"><tr><td>Celsius ϑ in °C</td><td>Wasser gefriert bei 0 °C und siedet bei 100 °C</td></tr><tr><td>Kelvin T in K</td><td>T = ϑ + 273; 0 K = −273 °C ist der absolute Nullpunkt</td></tr><tr><td>Fahrenheit</td><td>°F = 1,8 · °C + 32 (USA)</td></tr></table>
<p>Eine Temperatur<b>differenz</b> ist in °C und in K gleich groß: von 20 °C auf 30 °C sind 10 K.</p>
<h3>Wärmeübertragung</h3>
<table class="t"><tr><td><b>Leitung</b></td><td>Wärme wandert durch einen Stoff, besonders gut durch Metalle (Löffel im Tee)</td></tr><tr><td><b>Strömung</b></td><td>Ein warmer Stoff fließt und nimmt die Wärme mit (Heizung, Wind, Meeresströmung)</td></tr><tr><td><b>Strahlung</b></td><td>Wärme kommt ohne Stoff an, sogar durch das All (Sonne, Lagerfeuer)</td></tr></table>
<h3>Wirkungen der Temperaturänderung</h3>
<p>Beim Erwärmen dehnen sich Körper aus, beim Abkühlen ziehen sie sich zusammen: Dehnungsfugen an Brücken, durchhängende Leitungen im Sommer. Ein <b>Bimetallstreifen</b> biegt sich beim Erwärmen zur Seite des Metalls, das sich weniger ausdehnt.</p>
<p>Aggregatzustände ändern sich: <b>Schmelzen</b> (fest → flüssig), <b>Erstarren</b>, <b>Verdampfen</b> (flüssig → gasförmig), <b>Kondensieren</b>, <b>Sublimieren</b> (fest → gasförmig), <b>Resublimieren</b>.</p>
<div class="merk"><b>Anomalie des Wassers:</b> Wasser hat bei 4 °C die größte Dichte. Eis ist leichter als Wasser und schwimmt. Darum frieren Seen von oben zu, und am Grund bleibt es 4 °C warm – Fische überleben.</div>
<div class="fehl"><b>Typische Fehler:</b> Temperatur und Wärme gleichsetzen · Kelvin-Wert mit Gradzeichen schreiben (richtig: 300 K) · warm anfühlen mit warm sein verwechseln (Metall fühlt sich kälter an als Holz, obwohl beide gleich warm sind).</div>`,
gens: {
1: [
() => { const c = R(-40, 120), k = Math.random() < .5; return k ? T(`Rechne ${c} °C in Kelvin um.`, [ap(c + 273, 'K', 0)], `T = ϑ + 273 = ${c} + 273 = <b>${c + 273} K</b>`, 'Kelvin = Celsius + 273.') : T(`Rechne ${c + 273} K in Grad Celsius um.`, [ap(c, '°C', 0)], `ϑ = T − 273 = ${c + 273} − 273 = <b>${c} °C</b>`, 'Celsius = Kelvin − 273.'); },
() => { const [b, w] = pick(UEB); return T(`Welche Art der Wärmeübertragung ist das? <i>${b}</i>`, A.ch(['Wärmeleitung', 'Wärmeströmung', 'Wärmestrahlung'], ['Wärmeleitung', 'Wärmeströmung', 'Wärmestrahlung'].indexOf(w)), `Das ist <b>${w}</b>.`, 'Fließt etwas (Strömung)? Wandert die Wärme durch einen festen Stoff (Leitung)? Kommt sie durch die Luft oder das All, ohne sie zu erwärmen (Strahlung)?'); },
() => { const [a, b, n] = pick(UMW); return T(`Wie heißt der Übergang von ${a} zu ${b}?`, CH(n, shuffle(UMW.filter(x => x[2] !== n).map(x => x[2])).slice(0, 3)), `${a} → ${b}: <b>${n}</b>`, 'Schau in die Liste im Merkwissen.'); },
() => { const t = pick([-15, -5, 4, 20, 60, 99, 105, 130]); const z = t < 0 ? 0 : t < 100 ? 1 : 2;
  return T(`In welchem Aggregatzustand ist Wasser bei ${t} °C (normaler Luftdruck)?`, A.ch(['fest', 'flüssig', 'gasförmig'], z), `Wasser schmilzt bei 0 °C und siedet bei 100 °C. Bei ${t} °C ist es <b>${['fest', 'flüssig', 'gasförmig'][z]}</b>.`, 'Schmelztemperatur 0 °C, Siedetemperatur 100 °C.'); },
() => { const a = R(-20, 15), b = a + R(5, 40); return T(`Morgens zeigt das Thermometer ${a} °C, mittags ${b} °C. Um wie viel Kelvin ist es wärmer geworden?`, [ap(b - a, 'K', 0)], `${b} − (${a}) = <b>${b - a} K</b>. Ein Unterschied von 1 °C ist genau 1 K.`, 'Rechne den Unterschied aus. Bei negativen Werten aufpassen.'); },
],
2: [
() => { const c = R(-20, 40), f = 1.8 * c + 32; return T(`In den USA werden Temperaturen in Fahrenheit angegeben. Rechne ${c} °C in °F um. (°F = 1,8 · °C + 32)`, [ap(f, '°F', 1)], `1,8 · ${c} + 32 = <b>${N(round(f, 1))} °F</b>`, 'Erst mit 1,8 malnehmen, dann 32 addieren.'); },
() => { const [s, sm, sd] = pick(STOFFE), t = pick([sm - R(5, 30), R(sm + 2, sd - 2), sd + R(5, 30)]), z = t < sm ? 0 : t < sd ? 1 : 2;
  return T(`${s} schmilzt bei ${sm} °C und siedet bei ${sd} °C. In welchem Zustand ist es bei ${t} °C?`, A.ch(['fest', 'flüssig', 'gasförmig'], z), `${t} °C liegt ${z === 0 ? 'unter der Schmelztemperatur' : z === 1 ? 'zwischen Schmelz- und Siedetemperatur' : 'über der Siedetemperatur'}: <b>${['fest', 'flüssig', 'gasförmig'][z]}</b>.`, 'Zeichne einen Zahlenstrahl mit Schmelz- und Siedetemperatur.'); },
() => { const t0 = R(60, 90), k = R(3, 6), pts = Array.from({ length: 11 }, (_, i) => [i * 2, round(20 + (t0 - 20) * Math.exp(-i / k), 1)]), j = R(2, 9);
  return T(`Das Diagramm zeigt, wie ein Becher Tee abkühlt. Welche Temperatur hat er nach ${j * 2} Minuten ungefähr? (auf 5 °C genau)`, [A.num(pts[j][1], { u: '°C', tol: 5 })], `Ablesen bei t = ${j * 2} min: etwa <b>${N(round(pts[j][1], 0))} °C</b>. Die Kurve wird flacher, je näher der Tee der Zimmertemperatur (20 °C) kommt.`, 'Gehe von der Zeitachse senkrecht nach oben bis zur Kurve und dann waagerecht zur Temperaturachse.', PF.kurve([{ pts }], { x1: 20, xs: 4, y1: 100, ys: 20, xl: 't in min', yl: 'ϑ in °C' })); },
() => { const k = pick([['Warum haben Brücken Dehnungsfugen?', 'Damit sich die Brücke bei Wärme ausdehnen kann, ohne zu zerbrechen.'], ['Warum hängen Stromleitungen im Sommer stärker durch?', 'Weil sich die Drähte bei Wärme ausdehnen und länger werden.'], ['Warum steigt die Flüssigkeit im Thermometer bei Wärme?', 'Weil sich die Flüssigkeit beim Erwärmen ausdehnt.'], ['Warum platzt eine volle Glasflasche Wasser im Gefrierfach?', 'Weil Wasser beim Gefrieren mehr Platz braucht.']]);
  return T(k[0], CH(k[1], ['Weil die Teilchen beim Erwärmen kleiner werden.', 'Weil Wärme ein Stoff ist, der hineinfließt.', 'Damit Regenwasser abfließen kann.']), `<b>${k[1]}</b>`, 'Beim Erwärmen bewegen sich die Teilchen stärker und brauchen mehr Platz.'); },
() => T('Warum frieren Seen von oben nach unten zu und nicht vom Grund her?', CH('Wasser hat bei 4 °C die größte Dichte; kälteres Wasser und Eis sind leichter und bleiben oben.', ['Weil der Grund wärmer ist als die Sonne.', 'Weil Eis schwerer ist als Wasser.', 'Weil Fische das Wasser warm halten.']), 'Das ist die <b>Anomalie des Wassers</b>: 4 °C kaltes Wasser sinkt nach unten, Eis schwimmt oben.', 'Denke daran, dass Eis auf Wasser schwimmt.'),
],
3: [
() => { const L = R(10, 60), dT = R(20, 60), k = .012, dl = L * k * dT; return T(`Eine Stahlschiene dehnt sich pro Meter und pro Kelvin um 0,012 mm aus. Um wie viele Millimeter wird eine ${L} m lange Schiene länger, wenn sie sich um ${dT} K erwärmt? (eine Nachkommastelle)`, [ap(dl, 'mm', 1)], `${L} · ${dT} · 0,012 mm = <b>${N(round(dl, 1))} mm</b>`, 'Die Ausdehnung ist proportional zur Länge und zur Temperaturänderung.'); },
() => T('Du hältst die linke Hand in kaltes, die rechte in heißes Wasser. Danach tauchst du beide in lauwarmes Wasser. Was spürst du?', CH('links warm, rechts kalt', ['links kalt, rechts warm', 'beide genau gleich lauwarm', 'gar nichts']), 'Die Haut misst keine Temperatur, sondern den Unterschied: Die kalte Hand empfindet das Wasser als <b>warm</b>, die heiße als <b>kalt</b>. Darum braucht man ein Thermometer.', 'Unsere Haut spürt Unterschiede, keine Temperaturen.'),
() => { const t0 = R(75, 95), k = R(3, 5), pts = Array.from({ length: 11 }, (_, i) => [i * 2, round(20 + (t0 - 20) * Math.exp(-i / k), 1)]); let g, tt; do { g = R(6, 14) * 5; tt = -2 * k * Math.log((g - 20) / (t0 - 20)); } while (!(tt > 2 && tt < 18));
  return T(`Das Diagramm zeigt, wie heißes Wasser in einer Tasse abkühlt. Nach etwa wie vielen Minuten ist es auf ${g} °C abgekühlt? (auf 2 min genau)`, [A.num(round(tt, 0), { u: 'min', tol: 2 })], `Bei ${g} °C waagerecht zur Kurve, dann senkrecht nach unten: etwa <b>${N(round(tt, 0))} min</b>. Am Anfang kühlt das Wasser schnell ab, später immer langsamer.`, 'Gehe von der Temperatur waagerecht zur Kurve und dann senkrecht nach unten zur Zeitachse.', PF.kurve([{ pts }], { x1: 20, xs: 4, y1: 100, ys: 20, xl: 't in min', yl: 'ϑ in °C' })); },() => T('Ein Bimetallstreifen besteht aus Kupfer (dehnt sich stärker aus) und Eisen, fest verbunden. Wohin biegt er sich beim Erwärmen?', CH('zur Eisenseite', ['zur Kupferseite', 'er bleibt gerade', 'er wird nur dicker']), 'Das Kupfer wird länger als das Eisen. Der Streifen biegt sich so, dass die längere Kupferseite außen liegt – also <b>zur Eisenseite</b>. So schalten Bimetallschalter in Bügeleisen und Wasserkochern.', 'Die Seite, die länger wird, liegt außen in der Kurve.'),
() => { const c = R(-30, 50), f = 1.8 * c + 32; return T(`Ein Thermometer aus den USA zeigt ${N(round(f, 1))} °F. Wie viel Grad Celsius sind das? (°C = (°F − 32) : 1,8, ganze Zahl)`, [ap(c, '°C', 0)], `(${N(round(f, 1))} − 32) : 1,8 = <b>${c} °C</b>`, 'Rechne rückwärts: erst 32 abziehen, dann durch 1,8 teilen.'); },
] } });

/* ---------- Magnetismus ---------- */
const MAGN = [['ein Eisennagel', 1], ['eine Büroklammer aus Stahl', 1], ['eine Münze aus Nickel', 1], ['ein Stück Cobalt', 1], ['ein Kupferdraht', 0], ['ein Stück Alufolie', 0], ['ein Holzstück', 0], ['ein Goldring', 0], ['eine Glasmurmel', 0], ['ein Plastiklineal', 0]];
M.push({ id: 'magnetismus', grade: G, short: 'Magnetismus', title: 'Magnetismus', area: 'Magnetismus', ks: 'Magnetismus', needs: [],
sum: `
<h3>Magnete und magnetische Stoffe</h3>
<p>Magnete ziehen <b>Eisen, Nickel und Cobalt</b> an (und Stahl, weil er Eisen enthält). Kupfer, Aluminium, Gold, Holz, Glas und Kunststoff werden nicht angezogen.</p>
<div class="merk">Jeder Magnet hat einen <b>Nordpol</b> und einen <b>Südpol</b>. <b>Gleichnamige Pole stoßen sich ab, ungleichnamige ziehen sich an.</b> Zerbricht man einen Magneten, hat jedes Stück wieder Nord- und Südpol.</div>
<h3>Magnetfeld</h3>
<p>Der Raum um einen Magneten, in dem er Kräfte ausübt, heißt <b>Magnetfeld</b>. Man macht es mit Eisenfeilspänen sichtbar. Im <b>Feldlinienmodell</b> laufen die Linien außen vom Nordpol zum Südpol. Wo die Linien dicht liegen, ist das Feld stark (an den Polen). Magnetfelder wirken auch durch Papier, Holz und Wasser; Eisen kann sie abschirmen.</p>
<h3>Magnetisieren</h3>
<p>Streicht man mit einem Magneten mehrmals in dieselbe Richtung über eine Stricknadel, wird sie selbst magnetisch. Erhitzen oder starke Schläge zerstören die Ordnung der kleinen Elementarmagnete wieder.</p>
<h3>Erdmagnetfeld und Kompass</h3>
<p>Die Erde ist ein riesiger Magnet. Die Kompassnadel ist ein kleiner Magnet; ihr Nordpol zeigt nach Norden. Weil sich ungleichnamige Pole anziehen, liegt <b>im geografischen Norden ein magnetischer Südpol</b>. Eisen, Magnete oder elektrische Geräte in der Nähe lenken den Kompass ab.</p>
<div class="fehl"><b>Typische Fehler:</b> Glauben, alle Metalle seien magnetisch · Feldlinienrichtung vertauschen · beim zerbrochenen Magneten einen „reinen Nordpol“ erwarten.</div>`,
gens: {
1: [
() => { const [d, m] = pick(MAGN); return T(`Wird ${d} von einem Magneten angezogen?`, A.ch(['ja', 'nein'], m ? 0 : 1), `${m ? '<b>Ja</b>: Der Stoff ist Eisen, Nickel oder Cobalt oder enthält es.' : '<b>Nein</b>: Der Stoff ist nicht magnetisch.'}`, 'Nur Eisen, Nickel und Cobalt (und Stahl) sind magnetisch.'); },
() => { const p = pick(['N', 'S']), q = pick(['N', 'S']); const an = p !== q; return T(`Der ${p === 'N' ? 'Nordpol' : 'Südpol'} eines Magneten wird an den ${q === 'N' ? 'Nordpol' : 'Südpol'} eines anderen Magneten gehalten. Was passiert?`, A.ch(['Sie ziehen sich an.', 'Sie stoßen sich ab.', 'Nichts.'], an ? 0 : 1), `${an ? 'Ungleichnamige Pole ziehen sich an' : 'Gleichnamige Pole stoßen sich ab'}: <b>${an ? 'Anziehung' : 'Abstoßung'}</b>.`, 'Gleichnamig: abstoßen. Ungleichnamig: anziehen.'); },
() => { const a = pick([['N', 'S'], ['S', 'N']]), b = pick([['N', 'S'], ['S', 'N']]), an = a[1] !== b[0];
  return T('Die beiden Stabmagnete werden mit den einander zugewandten Enden zusammengeschoben. Was passiert?', A.ch(['Sie ziehen sich an.', 'Sie stoßen sich ab.'], an ? 0 : 1), `Gegenüber stehen ${a[1]} und ${b[0]}: ${an ? 'ungleichnamig → <b>Anziehung</b>' : 'gleichnamig → <b>Abstoßung</b>'}.`, 'Schau nur auf die beiden Pole in der Mitte.', PF.magnete(a, b)); },
() => T('Wohin zeigt der Nordpol einer Kompassnadel?', CH('nach Norden', ['nach Süden', 'nach Osten', 'immer zum nächsten Metall']), 'Der Nordpol der Nadel zeigt <b>nach Norden</b>.', 'Daher hat der Nordpol seinen Namen.'),
() => { const k = R(2, 6); return T(`Ein Stabmagnet zerbricht in ${k} Stücke. Wie viele Pole gibt es danach insgesamt?`, [ap(2 * k, '', 0)], `Jedes Stück ist ein vollständiger Magnet mit Nord- und Südpol: ${k} · 2 = <b>${2 * k}</b> Pole.`, 'Einen Magneten mit nur einem Pol gibt es nicht.'); },
],
2: [
() => T('Welcher Magnetpol liegt in der Nähe des geografischen Nordpols der Erde?', CH('ein magnetischer Südpol', ['ein magnetischer Nordpol', 'gar keiner', 'beide Pole']), 'Der Nordpol der Kompassnadel wird dorthin gezogen. Weil sich ungleichnamige Pole anziehen, ist dort ein <b>magnetischer Südpol</b>.', 'Ungleichnamige Pole ziehen sich an.'),
() => { const k = pick([['Wie verlaufen die Feldlinien außerhalb eines Stabmagneten?', 'vom Nordpol zum Südpol'], ['Wo ist das Magnetfeld eines Stabmagneten am stärksten?', 'an den Polen'], ['Was zeigen dicht beieinanderliegende Feldlinien?', 'ein starkes Magnetfeld'], ['Womit kann man ein Magnetfeld sichtbar machen?', 'mit Eisenfeilspänen']]);
  return T(k[0], CH(k[1], ['vom Südpol zum Nordpol', 'in der Mitte des Magneten', 'mit einem Thermometer', 'ein schwaches Magnetfeld'].filter(x => x !== k[1]).slice(0, 3)), `<b>${k[1][0].toUpperCase() + k[1].slice(1)}</b>.`, 'Schau dir das Feldlinienbild im Merkwissen an.'); },
() => { const k = pick([['Eine Stricknadel wird mehrmals in gleicher Richtung mit einem Magneten bestrichen.', 'Sie wird magnetisch.'], ['Ein Magnet wird stark erhitzt.', 'Er verliert seinen Magnetismus.'], ['Ein Magnet fällt oft auf den Boden.', 'Er wird schwächer.']]);
  return T(`${k[0]} Was passiert?`, CH(k[1], ['Er wird stärker.', 'Es passiert nichts.', 'Er zieht nun auch Kupfer an.'].filter(x => x !== k[1])), `<b>${k[1]}</b> Im Modell richten sich die Elementarmagnete aus oder geraten durcheinander.`, 'Denke an das Modell der Elementarmagnete.'); },
() => { const k = pick([['Papier', 1], ['Holz', 1], ['Wasser', 1], ['ein dickes Eisenblech', 0], ['Glas', 1]]); return T(`Wirkt ein Magnet durch ${k[0]} hindurch auf eine Büroklammer?`, A.ch(['ja', 'nein, kaum'], k[1] ? 0 : 1), `${k[1] ? '<b>Ja</b>: Das Magnetfeld geht durch nicht magnetische Stoffe hindurch.' : '<b>Kaum</b>: Eisen führt das Feld in sich weiter und schirmt ab.'}`, 'Nur magnetische Stoffe wie Eisen lenken das Feld um.'); },
() => T('Ein Kompass zeigt neben einem Heizkörper aus Eisen eine falsche Richtung an. Was solltest du tun?', CH('Mit dem Kompass einige Meter von Eisen und Magneten weggehen.', ['Den Kompass schütteln.', 'Den Kompass erwärmen.', 'Nichts – der Kompass hat immer recht.']), 'Eisen und Magnete in der Nähe lenken die Nadel ab. <b>Abstand halten</b> hilft.', 'Was kann die Kompassnadel außer dem Erdmagnetfeld noch anziehen?'),
],
3: [
() => { const a1 = Math.random() < .5, a2 = Math.random() < .5, an = a1 !== a2, w = x => x ? 'zieht … an' : 'stößt … ab';
  return T(`Drei Stabmagnete A, B und C. Das rechte Ende von A ${a1 ? 'zieht' : 'stößt'} das linke Ende von B ${a1 ? 'an' : 'ab'}. Das linke Ende von B ${a2 ? 'zieht' : 'stößt'} das linke Ende von C ${a2 ? 'an' : 'ab'}. Was passiert zwischen dem rechten Ende von A und dem linken Ende von C?`, A.ch(['Anziehung', 'Abstoßung'], an ? 0 : 1),
    `Nimm an, das rechte Ende von A ist ein Nordpol. Dann ist das linke Ende von B ein ${a1 ? 'Südpol' : 'Nordpol'} und das linke Ende von C ein ${(a1 !== a2) ? 'Südpol' : 'Nordpol'}. Nordpol und ${(a1 !== a2) ? 'Südpol' : 'Nordpol'}: <b>${an ? 'Anziehung' : 'Abstoßung'}</b>.`, 'Setze für ein Ende einen Pol fest und schließe Schritt für Schritt weiter.'); },
() => T('Du hast zwei gleich aussehende Stäbe. Einer ist ein Magnet, der andere ein Eisenstab. Wie findest du ohne Hilfsmittel heraus, welcher der Magnet ist?', CH('Mit der Spitze von Stab 1 die Mitte von Stab 2 berühren: Zieht er an, ist Stab 1 der Magnet.', ['Beide an den Enden zusammenhalten – sie ziehen sich immer an.', 'Man kann es nicht herausfinden.', 'Den schwereren Stab nehmen.']), 'In der <b>Mitte</b> ist ein Magnet fast unmagnetisch. Zieht die Spitze von Stab 1 die Mitte von Stab 2 an, ist Stab 1 der Magnet. Sonst ist es Stab 2.', 'Wo ist das Magnetfeld eines Stabmagneten am schwächsten?'),
() => { const n = R(2, 5); return T(`Du legst ${n} Stabmagnete so hintereinander, dass sie sich alle anziehen und eine lange Kette bilden. Wie viele Pole hat die Kette an ihren beiden Enden zusammen, die nach außen zeigen?`, [ap(2, '', 0)], `Innen liegen immer Nord- und Südpol aneinander. Nach außen zeigen nur die <b>2</b> Endpole: ein Nordpol und ein Südpol – die Kette wirkt wie ein langer Magnet.`, 'Zeichne die Kette mit N und S auf.'); },
() => T('Warum zeigt eine Kompassnadel in der Nähe des magnetischen Pols der Erde (in Nordkanada) nicht mehr zuverlässig nach Norden?', CH('Der magnetische Pol liegt nicht genau am geografischen Nordpol, die Nadel zeigt zum magnetischen Pol.', ['Weil es dort zu kalt ist.', 'Weil dort kein Magnetfeld ist.', 'Weil sich die Erde dort schneller dreht.']), 'Die Nadel folgt den Feldlinien zum <b>magnetischen Pol</b>, der einige hundert Kilometer vom geografischen Nordpol entfernt liegt (und wandert).', 'Geografischer und magnetischer Pol sind nicht an derselben Stelle.'),
() => T('Ein Magnet zieht eine Büroklammer an. Die Büroklammer zieht nun selbst eine zweite Büroklammer an. Warum?', CH('Die erste Büroklammer wird im Magnetfeld selbst zum Magneten.', ['Büroklammern kleben aneinander.', 'Die Luft zieht sie an.', 'Die zweite Büroklammer ist ein Magnet.']), 'Im Magnetfeld richten sich die Elementarmagnete der Büroklammer aus: Sie wird <b>selbst magnetisch</b> (magnetische Influenz). Nimmt man den Magneten weg, fällt die zweite Klammer meist ab.', 'Denke an das Magnetisieren.'),
] } });
}
