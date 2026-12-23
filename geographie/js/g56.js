// Geographie – Fundament Schuljahrgänge 5/6: Die Erde als Planet, Deutschland, Europa
// Grundlage: Fachlehrplan Geographie Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Kompetenzschwerpunkte 5/6
// Gemeinsame Helfer für alle Geographie-Dateien stehen in LP.GEO (auch das Klimadiagramm).
{
const { R, pick, shuffle, N, A, round } = LP;
const T = (q, a, sol, hint, fg) => ({ q, a, sol, hint, fig: fg || '' });
const uniq = a => [...new Set(a)];
// Auswahlaufgabe: richtige Antwort r, falsche w (höchstens 3 werden gezeigt), Erklärung ex
const CH = (q, r, w, ex, hint, fg) => { const o = shuffle([r, ...shuffle(uniq(w).filter(x => x !== r)).slice(0, 3)]); return T(q, A.ch(o, o.indexOf(r)), `<b>${r}</b>${ex ? '<br>' + ex : ''}`, hint, fg); };
// Fachbegriff oder Name eintippen: w = erlaubte Schreibweisen
const WD = (q, w, ex, hint, fg) => T(q, [A.word(w)], `<b>${[].concat(w)[0]}</b>${ex ? '<br>' + ex : ''}`, hint, fg);
const PK = (pool, hint) => () => { const [q, r, w, ex, h] = pick(pool); return CH(q, r, w, ex, h || hint); };
const PW = (pool, hint) => () => { const [q, w, ex, h] = pick(pool); return WD(q, w, ex, h || hint); };
const NUM = (v, o) => A.num(v, o || {});
const ap = (v, u, d = 1, l) => A.num(round(v, d), { u, tol: .51 * 10 ** -d, ...(l ? { l } : {}) });
const oth = (arr, x, k = 3) => shuffle(arr.filter(y => y !== x)).slice(0, k);

/* ---------- Klimadiagramme: Werte gerundet (Mittel vieler Jahre) ---------- */
const MON = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const KLIMA = {
  Magdeburg: { land: 'Deutschland', h: 79, zone: 'gemäßigte Zone', veg: 'Laub- und Mischwald', t: [1, 2, 5, 10, 14, 17, 19, 19, 15, 10, 5, 2], n: [35, 30, 38, 38, 50, 55, 55, 55, 40, 32, 40, 40] },
  Brest: { land: 'Frankreich', h: 99, zone: 'gemäßigte Zone (Seeklima)', veg: 'Laub- und Mischwald', t: [7, 7, 8, 10, 12, 15, 16, 17, 15, 13, 10, 8], n: [130, 105, 95, 75, 75, 55, 55, 70, 85, 120, 130, 140] },
  Moskau: { land: 'Russland', h: 156, zone: 'gemäßigte Zone (Landklima)', veg: 'Mischwald', t: [-7, -6, -1, 6, 13, 17, 19, 17, 11, 5, -1, -5], n: [45, 38, 36, 45, 51, 78, 84, 82, 68, 63, 53, 52] },
  Rom: { land: 'Italien', h: 46, zone: 'subtropische Zone (Mittelmeerklima)', veg: 'Hartlaubvegetation', t: [8, 9, 11, 14, 18, 22, 25, 25, 22, 17, 12, 9], n: [80, 75, 60, 60, 35, 20, 15, 30, 70, 110, 110, 95] },
  Kairo: { land: 'Ägypten', h: 23, zone: 'subtropische Zone (Wüste)', veg: 'Wüste', t: [14, 15, 18, 21, 25, 27, 28, 28, 26, 23, 19, 15], n: [5, 4, 3, 1, 0, 0, 0, 0, 0, 1, 3, 5] },
  Riad: { land: 'Saudi-Arabien', h: 612, zone: 'subtropische Zone (Wüste)', veg: 'Wüste', t: [14, 17, 21, 26, 32, 34, 35, 35, 32, 27, 21, 16], n: [15, 8, 25, 30, 10, 0, 0, 0, 0, 1, 6, 12] },
  Manaus: { land: 'Brasilien', h: 72, zone: 'Tropen (immerfeucht)', veg: 'tropischer Regenwald', t: [26, 26, 26, 26, 27, 27, 27, 28, 28, 28, 28, 27], n: [260, 290, 310, 290, 230, 110, 90, 60, 80, 110, 170, 220] },
  Niamey: { land: 'Niger', h: 223, zone: 'Tropen (wechselfeucht)', veg: 'Dornsavanne', t: [24, 27, 31, 34, 34, 31, 29, 27, 28, 31, 29, 25], n: [0, 0, 1, 5, 35, 70, 150, 190, 95, 15, 0, 0] },
  Kano: { land: 'Nigeria', h: 481, zone: 'Tropen (wechselfeucht)', veg: 'Trockensavanne', t: [22, 24, 28, 31, 31, 28, 26, 25, 26, 27, 25, 22], n: [0, 0, 2, 10, 70, 115, 200, 300, 130, 15, 0, 0] },
  Mumbai: { land: 'Indien', h: 14, zone: 'Tropen (Monsunklima)', veg: 'Monsunwald', t: [24, 25, 27, 28, 30, 29, 28, 27, 28, 29, 28, 26], n: [1, 0, 0, 1, 15, 520, 700, 430, 320, 70, 15, 3] },
  Jakutsk: { land: 'Russland', h: 100, zone: 'kalte Zone (subpolar, Landklima)', veg: 'Taiga (Nadelwald)', t: [-39, -35, -22, -7, 6, 16, 19, 15, 6, -8, -28, -37], n: [9, 8, 7, 10, 19, 32, 40, 38, 23, 17, 14, 10] },
  Murmansk: { land: 'Russland', h: 51, zone: 'kalte Zone (subpolar)', veg: 'Tundra', t: [-10, -10, -6, -1, 4, 10, 13, 11, 7, 1, -4, -8], n: [30, 25, 20, 20, 25, 45, 60, 60, 45, 40, 35, 35] },
  Utqiagvik: { land: 'USA (Alaska)', h: 9, zone: 'kalte Zone (polar)', veg: 'Tundra und Kältewüste', t: [-25, -27, -26, -18, -6, 1, 4, 3, -1, -9, -18, -23], n: [4, 4, 3, 4, 4, 7, 25, 25, 15, 10, 5, 4] },
};
const ksum = a => a.reduce((s, x) => s + x, 0);
const kmit = k => round(ksum(k.t) / 12, 1);
const arid = k => k.t.map((t, i) => k.n[i] < 2 * t);
const nArid = k => arid(k).filter(Boolean).length;
// Klimadiagramm zeichnen (nach Walter und Lieth: 10 °C entsprechen 20 mm; über 100 mm Niederschlag zehnfach verkleinert)
const kd = (name, o = {}) => {
  const k = KLIMA[name], x0 = 46, x1 = 290, bw = (x1 - x0) / 12, sc = 2.6;
  const yv = mm => (mm <= 100 ? mm : 100 + (mm - 100) / 10) * sc / 2;
  const tmax = Math.max(10, Math.ceil(Math.max(...k.t) / 10) * 10), tmin = Math.min(0, Math.floor(Math.min(...k.t) / 10) * 10);
  const top = Math.max(tmax * sc, yv(Math.max(...k.n))) + 8, y0 = 40 + top, H = y0 - tmin * sc + 34;
  let s = `<text x="168" y="16" text-anchor="middle">${o.anon ? 'Station ' + o.anon : name + ' (' + k.land + ')'}</text>`;
  s += `<text x="168" y="32" text-anchor="middle" class="sm">${k.h} m über dem Meer${o.info ? ` · ${N(kmit(k))} °C · ${ksum(k.n)} mm` : ''}</text>`;
  for (let t = tmin; t <= tmax; t += 10) { const y = y0 - t * sc; s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" class="thin c-mut"/><text x="${x0 - 5}" y="${y + 4}" text-anchor="end" class="sm">${t}</text>`; if (t > 0) s += `<text x="${x1 + 5}" y="${y + 4}" class="sm">${2 * t}</text>`; }
  for (let mm = 200; mm <= Math.max(...k.n) + 99; mm += 100) { const y = y0 - yv(mm); s += `<line x1="${x0}" y1="${y}" x2="${x1}" y2="${y}" class="thin c-mut dash"/><text x="${x1 + 5}" y="${y + 4}" class="sm">${mm}</text>`; }
  k.n.forEach((n, i) => { if (n > 0) s += `<rect x="${(x0 + i * bw + 2).toFixed(1)}" y="${(y0 - yv(n)).toFixed(1)}" width="${(bw - 4).toFixed(1)}" height="${yv(n).toFixed(1)}" class="f-water c-blue thin"/>`; });
  s += `<polyline points="${k.t.map((t, i) => (x0 + (i + .5) * bw).toFixed(1) + ',' + (y0 - t * sc).toFixed(1)).join(' ')}" class="c-red thick"/>`;
  s += `<line x1="${x0}" y1="${y0 - tmin * sc}" x2="${x0}" y2="${y0 - top}" /><line x1="${x1}" y1="${y0}" x2="${x1}" y2="${y0 - top}"/><line x1="${x0}" y1="${y0}" x2="${x1}" y2="${y0}"/>`;
  'JFMAMJJASOND'.split('').forEach((m, i) => { s += `<text x="${(x0 + (i + .5) * bw).toFixed(1)}" y="${y0 - tmin * sc + 18}" text-anchor="middle" class="sm">${m}</text>`; });
  s += `<text x="${x0 - 5}" y="${y0 - top - 4}" text-anchor="end" class="sm c-red">°C</text><text x="${x1 + 5}" y="${y0 - top - 4}" class="sm c-blue">mm</text>`;
  return `<svg class="il" viewBox="0 0 330 ${Math.round(H)}" role="img" aria-label="Klimadiagramm ${o.anon ? '' : name}: rote Linie Temperatur, blaue Säulen Niederschlag" style="max-width:420px">${s}</svg>`;
};
const ktab = name => { const k = KLIMA[name]; return `<div class="scroll"><table class="t"><tr><td></td>${'JFMAMJJASOND'.split('').map(m => `<td><b>${m}</b></td>`).join('')}</tr><tr><td>°C</td>${k.t.map(x => `<td>${N(x)}</td>`).join('')}</tr><tr><td>mm</td>${k.n.map(x => `<td>${x}</td>`).join('')}</tr></table></div>`; };
// Maßstab: Kartenstrecke in cm → Wirklichkeit in km
const MST = [25000, 50000, 100000, 200000, 500000, 1000000, 2000000, 5000000];
const mN = m => '1 : ' + N(m);
const cmkm = m => m / 100000; // 1 cm auf der Karte sind so viele km

LP.GEO = { T, CH, WD, PK, PW, NUM, ap, oth, uniq, KLIMA, MON, kd, ktab, kmit, ksum, arid, nArid, MST, mN, cmkm };
const MODS = LP.MODS;

/* ===================== Die Erde als Planet ===================== */
const PLAN = ['Merkur', 'Venus', 'Erde', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptun'];
const KONT = [['Asien', 44.6], ['Afrika', 30.3], ['Nordamerika', 24.2], ['Südamerika', 17.8], ['Antarktis', 14.0], ['Europa', 10.2], ['Australien', 7.7]];
const OZE = ['Pazifischer Ozean (Pazifik)', 'Atlantischer Ozean (Atlantik)', 'Indischer Ozean'];
const GEB = [['Himalaya', 'Asien', 'Mount Everest, 8 849 m – der höchste Berg der Erde'], ['Anden', 'Südamerika', 'das längste Gebirge der Erde (etwa 7 500 km)'], ['Rocky Mountains', 'Nordamerika', 'zieht sich durch den Westen Nordamerikas'], ['Alpen', 'Europa', 'Mont Blanc, 4 806 m'], ['Ural', 'Europa und Asien', 'Grenze zwischen Europa und Asien'], ['Atlas', 'Afrika', 'im Nordwesten Afrikas']];
const TIEF = [['Amazonastiefland', 'Südamerika'], ['Westsibirisches Tiefland', 'Asien'], ['Norddeutsches Tiefland', 'Europa'], ['Osteuropäisches Tiefland', 'Europa'], ['Kongobecken', 'Afrika']];
const ENTD = [['Christoph Kolumbus', 1492, 'erreichte auf der Suche nach dem Seeweg nach Indien Amerika (zuerst die Bahamas)'], ['Vasco da Gama', 1498, 'fand den Seeweg um Afrika herum nach Indien'], ['Ferdinand Magellan', 1519, 'startete die erste Weltumsegelung (1519–1522); sie bewies, dass die Erde eine Kugel ist'], ['James Cook', 1770, 'erkundete die Ostküste Australiens und den Pazifik'], ['Roald Amundsen', 1911, 'erreichte als Erster den Südpol']];
const RICHT = ['Norden', 'Osten', 'Süden', 'Westen'];

MODS.push({ id: 'erde', grade: '5/6', short: 'Planet Erde', title: 'Die Erde als Planet und Lebensraum', area: 'Erde', ks: 'Die Erde als Planet und Lebensraum beschreiben', needs: [],
sum: `
<h3>Die Erde im Sonnensystem</h3>
<p>Die Erde ist einer von <b>acht Planeten</b>, die die Sonne umkreisen: Merkur, Venus, <b>Erde</b>, Mars, Jupiter, Saturn, Uranus, Neptun (Merksatz: „<b>M</b>ein <b>V</b>ater <b>e</b>rklärt <b>m</b>ir <b>j</b>eden <b>S</b>onntag <b>u</b>nseren <b>N</b>achthimmel“). Sie ist der dritte Planet von der Sonne aus, etwa <b>150 Millionen km</b> entfernt. Ihr Begleiter ist der Mond.</p>
<div class="merk">Die Erde ist <b>einzigartig</b>: Nur hier gibt es <b>flüssiges Wasser</b> in großen Mengen, eine <b>Lufthülle</b> (Atmosphäre) mit Sauerstoff, die vor Strahlung schützt, und <b>passende Temperaturen</b>. Darum gibt es Leben – und darum müssen wir die Erde bewahren.</div>
<h3>Gestalt und Größe der Erde</h3>
<p>Die Erde ist eine <b>Kugel</b> (an den Polen ganz leicht abgeplattet). Ihr Umfang am Äquator beträgt rund <b>40 000 km</b>, ihr Durchmesser rund <b>12 700 km</b>. Ein verkleinertes Modell der Erde ist der <b>Globus</b>. Er zeigt Form, Lage und Größe richtig. Eine Karte ist flach – sie muss die Kugeloberfläche verzerren.</p>
<p>Die gedachte Achse, um die sich die Erde dreht, geht durch den <b>Nordpol</b> und den <b>Südpol</b>. Genau in der Mitte zwischen den Polen liegt der <b>Äquator</b>. Er teilt die Erde in die <b>Nordhalbkugel</b> und die <b>Südhalbkugel</b>.</p>
<h3>Die Bewegungen der Erde</h3>
<div class="merk"><b>Erdrotation:</b> Die Erde dreht sich in <b>24 Stunden</b> einmal um sich selbst, von <b>Westen nach Osten</b>. Die Hälfte, die zur Sonne zeigt, hat <b>Tag</b>, die andere <b>Nacht</b>. Darum geht die Sonne im <b>Osten</b> auf, steht mittags im <b>Süden</b> und geht im <b>Westen</b> unter.<br><b>Erdrevolution:</b> Die Erde umkreist die Sonne in etwa <b>365 ¼ Tagen</b> (ein Jahr). Alle vier Jahre gibt es darum einen Schalttag, den 29. Februar.</div>
<p>Die Erdachse ist um etwa <b>23,5°</b> schräg gestellt und zeigt immer in dieselbe Richtung. Darum wird mal die Nordhalbkugel, mal die Südhalbkugel stärker von der Sonne beschienen: So entstehen die <b>Jahreszeiten</b>. Um den <b>21. Juni</b> ist die Nordhalbkugel der Sonne zugeneigt – bei uns ist Sommer, die Tage sind lang. Um den <b>21. Dezember</b> ist es umgekehrt – bei uns ist Winter, auf der Südhalbkugel (z. B. in Australien) Sommer. Um den 21. März und den 23. September sind Tag und Nacht überall etwa gleich lang (Tagundnachtgleiche).</p>
<p>Weil die Sonnenstrahlen am Äquator steil und an den Polen flach auftreffen, ist es am Äquator warm und an den Polen kalt. Das prägt das Leben der Menschen: Kleidung, Häuser, Nahrung und Arbeit sind in heißen und kalten Gebieten verschieden.</p>
<h3>Kontinente und Ozeane</h3>
<p>Rund <b>71 %</b> der Erdoberfläche sind von Wasser bedeckt, nur 29 % sind Land. Das Land verteilt sich auf <b>sieben Kontinente</b> (Erdteile):</p>
<table class="t"><tr><td><b>Kontinent</b></td><td><b>Fläche (Mio. km²)</b></td></tr>${KONT.map(([k, f]) => `<tr><td>${k}</td><td>${N(f)}</td></tr>`).join('')}</table>
<p>Die drei großen <b>Ozeane</b> sind der <b>Pazifik</b> (der größte, größer als alle Kontinente zusammen), der <b>Atlantik</b> und der <b>Indische Ozean</b>. Dazu kommen das Nordpolarmeer und das Südpolarmeer.</p>
<p>Bedeutende <b>Gebirge</b>: Himalaya (Asien, mit dem Mount Everest, 8 849 m), Anden (Südamerika), Rocky Mountains (Nordamerika), Alpen (Europa). Große <b>Tiefländer</b>: Amazonastiefland, Westsibirisches Tiefland, Norddeutsches Tiefland.</p>
<h3>Sich orientieren: Himmelsrichtungen und Atlas</h3>
<p>Die vier <b>Haupthimmelsrichtungen</b> sind Norden, Osten, Süden, Westen (im Uhrzeigersinn: „<b>N</b>ie <b>o</b>hne <b>S</b>eife <b>w</b>aschen“). Dazwischen liegen Nordosten, Südosten, Südwesten und Nordwesten. Die Richtung zeigt ein <b>Kompass</b>: Seine Nadel zeigt nach Norden. Auf fast allen Karten ist Norden <b>oben</b>.</p>
<div class="merk">Im <b>Atlas</b> findet man eine Karte über das <b>Inhaltsverzeichnis</b> (nach Räumen und Themen geordnet) und einen Ort über das <b>Register</b> am Ende: Dort steht z. B. „Magdeburg 34 C2“ – Seite 34, Planquadrat C2 (Buchstabe für die Spalte, Zahl für die Zeile). Die <b>Legende</b> erklärt die Zeichen der Karte.</div>
<p>Eine <b>physische Karte</b> zeigt die Oberflächenformen mit Höhenfarben: Grün für Tiefland, Gelb und Hellbraun für höhere Gebiete, Dunkelbraun für Hochgebirge, Blau für Gewässer. Eine <b>thematische Karte</b> zeigt ein Thema, z. B. Bevölkerung, Klima oder Wirtschaft. Digitale Atlanten und Kartendienste findet man mit genauen Suchbegriffen (Ort plus Thema, z. B. „Magdeburg Stadtplan“).</p>
<h3>Der Maßstab</h3>
<p>Der <b>Maßstab</b> gibt an, wie stark eine Karte verkleinert ist. <b>1 : 100 000</b> heißt: 1 cm auf der Karte sind 100 000 cm = 1 000 m = <b>1 km</b> in der Wirklichkeit.</p>
<div class="bsp">Faustregel: Bei 1 : 100 000 entspricht 1 cm einem Kilometer. Für andere Maßstäbe die Zahl hinter dem Doppelpunkt durch 100 000 teilen: 1 : 25 000 → 1 cm ≙ 0,25 km = 250 m; 1 : 1 000 000 → 1 cm ≙ 10 km.<br>Beispiel: 6 cm auf einer Karte 1 : 50 000 → 6 · 0,5 km = <b>3 km</b>.</div>
<p>Je größer die Zahl hinter dem Doppelpunkt, desto <b>kleiner</b> der Maßstab: Eine Weltkarte (1 : 100 000 000) zeigt viel Fläche mit wenig Einzelheiten, ein Stadtplan (1 : 15 000) wenig Fläche mit vielen Einzelheiten.</p>
<h3>Entdeckungsreisen erweitern das Weltbild</h3>
<p>Lange kannten die Europäer nur einen Teil der Erde. Seefahrer erweiterten das Wissen: <b>Kolumbus</b> erreichte <b>1492</b> Amerika, <b>Vasco da Gama</b> fand 1498 den Seeweg nach Indien, die Expedition von <b>Magellan</b> umsegelte 1519–1522 als erste die Erde und bewies damit die Kugelgestalt. Heute erforschen Satelliten jeden Winkel der Erde.</p>
<p>Von Naturereignissen wie Erdbeben, Stürmen oder Überschwemmungen erfährt man über Nachrichten, Bilder und Videos. Gute Recherche heißt: mehrere Quellen vergleichen und prüfen, wer die Information veröffentlicht hat.</p>
<div class="fehl"><b>Typische Fehler:</b> Die Sonne „wandert“ nicht um die Erde – die Erde dreht sich; Jahreszeiten entstehen durch die <b>schräge Erdachse</b>, nicht durch den Abstand zur Sonne; Australien ist ein Kontinent, Grönland nicht (es ist die größte Insel); beim Maßstab 1 : 50 000 ist 1 cm nicht 50 km, sondern 0,5 km.</div>`,
gens: {
1: [
() => { const i = R(0, 7); return CH(`Welcher Planet ist der <b>${i + 1}.</b> von der Sonne aus?`, PLAN[i], PLAN, 'Merkur, Venus, Erde, Mars, Jupiter, Saturn, Uranus, Neptun.', 'Merksatz: Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel.'); },
() => { const [k] = pick(KONT.slice(0, 1).concat(KONT.slice(-1))); return k === 'Asien' ? CH('Welcher Kontinent ist der <b>größte</b>?', 'Asien', KONT.map(x => x[0]), 'Asien ist mit rund 44,6 Mio. km² der größte Kontinent.') : CH('Welcher Kontinent ist der <b>kleinste</b>?', 'Australien', KONT.map(x => x[0]), 'Australien ist mit rund 7,7 Mio. km² der kleinste Kontinent.'); },
() => CH('Welcher Ozean ist der <b>größte</b>?', OZE[0], [...OZE, 'Nordpolarmeer'], 'Der Pazifik ist größer als alle Kontinente zusammen.'),
() => { const [g, k, ex] = pick(GEB); return CH(`Auf welchem Kontinent liegt das Gebirge <b>${g}</b>?`, k, uniq(GEB.map(x => x[1]).concat(['Australien', 'Afrika'])), ex, 'Schau auf einer physischen Weltkarte nach den dunkelbraunen Flächen.'); },
() => { const r = pick([['Osten', 'aufgeht'], ['Westen', 'untergeht'], ['Süden', 'mittags steht']]); return CH(`In welcher Himmelsrichtung ${r[1] === 'mittags steht' ? 'steht die Sonne bei uns mittags' : 'geht die Sonne ' + (r[1] === 'aufgeht' ? 'auf' : 'unter')}?`, r[0], RICHT, 'Die Erde dreht sich von Westen nach Osten. Darum scheint die Sonne im Osten aufzugehen, mittags im Süden zu stehen und im Westen unterzugehen.', 'Im Osten geht die Sonne auf, im Süden nimmt sie ihren Lauf …'); },
PW([
  ['Wie heißt die gedachte Linie, die die Erde in Nord- und Südhalbkugel teilt?', ['Äquator', 'Aequator'], ''],
  ['Wie heißt die Drehung der Erde um ihre eigene Achse?', ['Erdrotation', 'Rotation'], 'Sie dauert 24 Stunden.'],
  ['Wie heißt ein verkleinertes, kugelförmiges Modell der Erde?', ['Globus'], ''],
  ['Wie heißt das Verzeichnis am Ende des Atlas, in dem alle Orte mit Seite und Planquadrat stehen?', ['Register'], ''],
  ['Wie heißt die Zeichenerklärung einer Karte?', ['Legende'], ''],
  ['Wie heißt der nördlichste Punkt der Erdachse?', ['Nordpol'], ''],
  ['Wie heißt die große Wasserfläche zwischen Kontinenten, z. B. Atlantik oder Pazifik?', ['Ozean', 'Ozeane'], ''],
]),
() => CH('Wie lange braucht die Erde für eine Umdrehung um sich selbst?', '24 Stunden', ['365 Tage', '12 Stunden', 'einen Monat', '7 Tage'], 'Eine Drehung (Erdrotation) ergibt einen Tag mit Tag und Nacht.'),
],
2: [
() => { const m = pick([25000, 50000, 100000, 200000, 1000000]), c = pick([2, 3, 4, 5, 6, 8, 10, 12]), km = c * cmkm(m);
  return T(`Auf einer Karte im Maßstab <b>${mN(m)}</b> sind zwei Orte <b>${c} cm</b> voneinander entfernt. Wie weit sind sie in Wirklichkeit auseinander?`, [ap(km, 'km', 2)], `1 cm ≙ ${N(m)} cm = ${N(cmkm(m))} km<br>${c} · ${N(cmkm(m))} km = <b>${N(km)} km</b>`, 'Bei 1 : 100 000 ist 1 cm genau 1 km. Teile die Maßstabszahl durch 100 000.'); },
() => { const ja = pick([true, false]); return ja
  ? CH('Bei uns ist <b>Sommer</b>. Welche Aussage stimmt?', 'Die Nordhalbkugel ist der Sonne zugeneigt, die Sonnenstrahlen treffen steiler auf', ['Die Erde ist der Sonne besonders nah', 'Die Erde dreht sich im Sommer schneller', 'Auf der Südhalbkugel ist dann auch Sommer'], 'Jahreszeiten entstehen durch die schräge Erdachse. Ist die Nordhalbkugel zur Sonne geneigt, ist hier Sommer und auf der Südhalbkugel Winter.', 'Denke an die schräge Erdachse.')
  : CH('In Deutschland ist <b>Weihnachten</b>. Welche Jahreszeit ist dann in Australien?', 'Sommer', ['Winter', 'Frühling', 'Herbst'], 'Australien liegt auf der Südhalbkugel. Ist bei uns Winter, ist dort Sommer.', 'Nord- und Südhalbkugel haben entgegengesetzte Jahreszeiten.'); },
PK([
  ['Warum gibt es auf der Erde Leben, auf dem Mars aber (nach heutigem Wissen) nicht?', 'Die Erde hat flüssiges Wasser, eine schützende Lufthülle mit Sauerstoff und passende Temperaturen', ['Die Erde ist der größte Planet', 'Die Erde dreht sich nicht', 'Die Erde ist der Sonne am nächsten']],
  ['Warum ist es am Äquator wärmer als an den Polen?', 'Die Sonnenstrahlen treffen am Äquator steil auf, an den Polen flach', ['Der Äquator ist näher an der Sonne', 'Am Äquator gibt es mehr Vulkane', 'An den Polen weht immer Wind']],
  ['Warum gibt es alle vier Jahre einen 29. Februar?', 'Ein Umlauf um die Sonne dauert etwa 365 ¼ Tage; die Viertel ergeben alle vier Jahre einen Tag', ['Weil der Mond vier Wochen braucht', 'Weil die Erde sich langsamer dreht', 'Weil der Februar sonst zu kurz wäre']],
  ['Warum zeigt ein Globus die Erde genauer als eine Weltkarte?', 'Er hat Kugelgestalt wie die Erde; eine flache Karte muss Flächen verzerren', ['Er ist größer', 'Er zeigt mehr Farben', 'Er hat ein Register']],
], 'Denke an Kugelgestalt, schräge Achse und Einfallswinkel der Sonnenstrahlen.'),
() => { const [n, j, w] = pick(ENTD); return CH(`Welcher Entdecker ${w}?`, n, ENTD.map(x => x[0]), `${n} (${j}).`, 'Kolumbus 1492, da Gama 1498, Magellan 1519–1522.'); },
() => { const c = pick(['B3', 'D2', 'A4', 'C1', 'E5']); return CH(`Im Atlasregister steht: „Elbe 36 ${c}“. Was bedeutet <b>${c}</b>?`, `das Planquadrat: Spalte ${c[0]}, Zeile ${c[1]}`, [`Seite ${c[1]}, Karte ${c[0]}`, `die Höhe über dem Meer`, `die ${c[1]}. Karte im Kapitel ${c[0]}`], 'Die Zahl davor ist die Seite. Buchstabe und Zahl bezeichnen das Planquadrat im Gitter der Karte.', 'Wie bei „Schiffe versenken“.'); },
() => { const [t, k] = pick(TIEF); return CH(`Auf welchem Kontinent liegt das <b>${t}</b>?`, k, ['Europa', 'Asien', 'Afrika', 'Südamerika', 'Nordamerika', 'Australien'], 'Tiefländer sind auf physischen Karten grün.'); },
],
3: [
() => { const m = pick([25000, 50000, 200000, 500000, 1000000]), km = pick([1, 2, 3, 4, 5, 6, 8, 10, 15, 20, 30, 40, 50]), c = km / cmkm(m);
  if (c > 40 || c < .5 || Math.round(c * 10) !== c * 10) return T('Ein Wanderweg ist 6 km lang. Wie lang ist er auf einer Wanderkarte im Maßstab 1 : 25 000?', [ap(24, 'cm', 1)], '1 cm ≙ 0,25 km<br>6 km : 0,25 km = <b>24 cm</b>', 'Rückwärts rechnen: Wirklichkeit durch den Wert von 1 cm teilen.');
  return T(`Eine Strecke ist in Wirklichkeit <b>${N(km)} km</b> lang. Wie lang ist sie auf einer Karte im Maßstab <b>${mN(m)}</b>?`, [ap(c, 'cm', 1)], `1 cm ≙ ${N(cmkm(m))} km<br>${N(km)} km : ${N(cmkm(m))} km = <b>${N(c)} cm</b>`, 'Rückwärts rechnen: Wirklichkeit durch den Wert von 1 cm teilen.'); },
() => { const p = pick([[1000000, 'eine Deutschlandkarte'], [15000, 'ein Stadtplan'], [100000000, 'eine Weltkarte'], [50000, 'eine Wanderkarte']]), all = [[15000, 'ein Stadtplan'], [50000, 'eine Wanderkarte'], [1000000, 'eine Deutschlandkarte'], [100000000, 'eine Weltkarte']];
  return CH(`Welche Karte hat vermutlich den Maßstab <b>${mN(p[0])}</b>?`, p[1], all.map(x => x[1]), 'Je größer die Maßstabszahl, desto mehr Fläche passt auf das Blatt und desto weniger Einzelheiten sieht man.', 'Rechne aus, wie viele km 1 cm sind.'); },
PK([
  ['Die Erde würde sich plötzlich nicht mehr drehen. Was wäre die Folge?', 'Eine Seite hätte monatelang Tag, die andere Nacht – es gäbe keinen 24-Stunden-Wechsel mehr', ['Es gäbe keine Jahreszeiten mehr, sonst ändert sich nichts', 'Es wäre überall gleichzeitig Mittag', 'Der Mond würde verschwinden']],
  ['Die Erdachse wäre nicht schräg, sondern senkrecht. Was wäre die Folge?', 'Es gäbe kaum Jahreszeiten, Tag und Nacht wären überall immer etwa gleich lang', ['Es gäbe keine Nacht mehr', 'Die Erde würde sich schneller drehen', 'Es wäre überall gleich warm']],
  ['Ein Flugzeug fliegt von Frankfurt nach New York (Westen). Warum ist es bei der Landung dort früher am Tag als in Frankfurt?', 'Die Erde dreht sich von West nach Ost; im Westen geht die Sonne später auf, die Uhren gehen dort nach', ['Weil Flugzeuge die Zeit verlangsamen', 'Weil in Amerika Winter ist', 'Weil New York auf der Südhalbkugel liegt']],
  ['Warum zeigten alte Weltkarten aus der Zeit vor 1492 kein Amerika?', 'Die Europäer kannten Amerika noch nicht; erst die Entdeckungsreisen erweiterten das Wissen', ['Amerika gab es noch nicht', 'Amerika war damals vom Meer bedeckt', 'Die Karten waren zu klein']],
], 'Überlege Schritt für Schritt, was die Bewegung oder Lage bewirkt.'),
() => { const [a, fa] = pick(KONT.slice(0, 4)), [b, fb] = pick(KONT.slice(4)); return T(`${a} ist ${N(fa)} Mio. km² groß, ${b} ${N(fb)} Mio. km². Wie viel Mal so groß ist ${a} ungefähr? (auf eine Stelle nach dem Komma)`, [ap(fa / fb, '', 1)], `${N(fa)} : ${N(fb)} ≈ <b>${N(round(fa / fb, 1))}</b>`, 'Teile die größere Fläche durch die kleinere.'); },
],
} });

/* ===================== Deutschland ===================== */
const BL = [['Baden-Württemberg', 'Stuttgart'], ['Bayern', 'München'], ['Brandenburg', 'Potsdam'], ['Hessen', 'Wiesbaden'], ['Mecklenburg-Vorpommern', 'Schwerin'], ['Niedersachsen', 'Hannover'], ['Nordrhein-Westfalen', 'Düsseldorf'], ['Rheinland-Pfalz', 'Mainz'], ['Saarland', 'Saarbrücken'], ['Sachsen', 'Dresden'], ['Sachsen-Anhalt', 'Magdeburg'], ['Schleswig-Holstein', 'Kiel'], ['Thüringen', 'Erfurt']];
const STADTST = ['Berlin', 'Hamburg', 'Bremen'];
const NACHB = ['Dänemark', 'Polen', 'Tschechien', 'Österreich', 'Schweiz', 'Frankreich', 'Luxemburg', 'Belgien', 'Niederlande'];
const LAND = ['Küste', 'Norddeutsches Tiefland', 'Mittelgebirgsland', 'Alpenvorland', 'Alpen'];
const MG = [['Harz', 'Brocken', 1141, 'Sachsen-Anhalt'], ['Schwarzwald', 'Feldberg', 1493, 'Baden-Württemberg'], ['Erzgebirge', 'Fichtelberg', 1215, 'Sachsen'], ['Bayerischer Wald', 'Großer Arber', 1456, 'Bayern'], ['Thüringer Wald', 'Großer Beerberg', 983, 'Thüringen'], ['Rhön', 'Wasserkuppe', 950, 'Hessen']];
const FL = [['Elbe', 'Nordsee', 'Dresden, Magdeburg und Hamburg'], ['Rhein', 'Nordsee', 'Basel, Köln und Düsseldorf (Mündung in den Niederlanden)'], ['Donau', 'Schwarze Meer', 'Ulm, Regensburg und Passau, danach Wien und Budapest'], ['Weser', 'Nordsee', 'Bremen'], ['Oder', 'Ostsee', 'Frankfurt (Oder); sie ist Grenzfluss zu Polen'], ['Saale', 'Elbe', 'Jena und Halle'], ['Main', 'Rhein', 'Würzburg und Frankfurt am Main'], ['Mosel', 'Rhein', 'Trier und Koblenz'], ['Neckar', 'Rhein', 'Stuttgart und Heidelberg'], ['Mulde', 'Elbe', 'Dessau'], ['Havel', 'Elbe', 'Potsdam und Brandenburg an der Havel']];
const FUNK = [['Bundestag im Reichstagsgebäude', 'Politik: Hier werden die Gesetze beschlossen'], ['Kanzleramt', 'Politik: Sitz des Bundeskanzlers'], ['Schloss Bellevue', 'Politik: Amtssitz des Bundespräsidenten'], ['Botschaften vieler Länder', 'Vertretung anderer Staaten in der Hauptstadt']];
const SFKT = ['Wohnen', 'Arbeiten', 'Versorgen (Einkaufen, Ärzte)', 'Bildung', 'Erholung und Freizeit', 'Verkehr', 'Verwaltung'];

MODS.push({ id: 'deutschland', grade: '5/6', short: 'Deutschland', title: 'Deutschland – ein Land beschreiben', area: 'Deutschland', ks: 'Ein Land themenorientiert beschreiben', needs: ['erde'],
sum: `
<h3>Orientierung in Deutschland</h3>
<p>Deutschland liegt in der Mitte Europas und hat <b>neun Nachbarländer</b>: Dänemark, Polen, Tschechien, Österreich, die Schweiz, Frankreich, Luxemburg, Belgien und die Niederlande. Im Norden grenzt es an <b>Nord- und Ostsee</b>, im Süden an die <b>Alpen</b>. Rund 84 Millionen Menschen leben auf rund 357 600 km². Die Hauptstadt ist <b>Berlin</b>.</p>
<p>Deutschland ist ein Bundesstaat aus <b>16 Bundesländern</b>, drei davon sind Stadtstaaten (Berlin, Hamburg, Bremen).</p>
<table class="t"><tr><td><b>Bundesland</b></td><td><b>Landeshauptstadt</b></td></tr>${BL.map(([l, h]) => `<tr><td>${l}</td><td>${h}</td></tr>`).join('')}<tr><td>Berlin, Hamburg, Bremen</td><td>Stadtstaaten</td></tr></table>
<p><b>Sachsen-Anhalt</b> (Hauptstadt Magdeburg) grenzt an Niedersachsen, Brandenburg, Sachsen und Thüringen. Große Städte sind Halle (Saale), Magdeburg und Dessau-Roßlau. Durch das Land fließen Elbe, Saale und Mulde; im Westen liegt der Harz mit dem Brocken (1 141 m).</p>
<h3>Großlandschaften</h3>
<div class="merk">Von Norden nach Süden steigt Deutschland an: <b>Küste</b> → <b>Norddeutsches Tiefland</b> (unter 200 m) → <b>Mittelgebirgsland</b> (bis etwa 1 500 m) → <b>Alpenvorland</b> → <b>Alpen</b> (Zugspitze 2 962 m, der höchste Berg Deutschlands).</div>
<h3>Die Küste</h3>
<p>An der <b>Nordsee</b> gibt es <b>Gezeiten</b>: Etwa alle sechs Stunden wechseln <b>Ebbe</b> (das Wasser läuft ab) und <b>Flut</b> (das Wasser läuft auf). Zweimal am Tag gibt es Hochwasser, zweimal Niedrigwasser. Bei Ebbe fällt das <b>Wattenmeer</b> trocken – ein Nationalpark und UNESCO-Weltnaturerbe. Die <b>Halligen</b> sind kleine Inseln ohne Deich; die Häuser stehen auf aufgeschütteten Hügeln, den <b>Warften</b>. Bei Sturmflut sind die Halligen „Land unter“.</p>
<p><b>Küstenschutz</b>: Deiche, Sperrwerke, Buhnen und Sandvorspülungen schützen vor Sturmfluten. Weil der Meeresspiegel durch den Klimawandel steigt, müssen Deiche erhöht werden. Elbe und Weser münden in einer <b>Trichtermündung</b>: Die Gezeitenströme spülen die Mündung immer wieder frei, sodass sie breit wird wie ein Trichter – gut für große Seehäfen wie Hamburg und Bremerhaven.</p>
<p>Die <b>Ostsee</b> hat fast keine Gezeiten. Dort gibt es Steilküsten (Kreidefelsen auf Rügen), Bodden und Förden. Beide Küsten sind wichtige Urlaubsgebiete (Tourismus).</p>
<h3>Die Mittelgebirge</h3>
<p>Die Mittelgebirge sind <b>Bruchschollengebirge</b>: Vor vielen Millionen Jahren zerbrachen alte, eingeebnete Gesteinsschichten in Schollen. Einige wurden <b>gehoben</b> (z. B. der Harz), andere <b>abgesenkt</b> (z. B. der Oberrheingraben). Die Berge sind durch lange Abtragung <b>abgerundet</b>.</p>
<table class="t"><tr><td><b>Mittelgebirge</b></td><td><b>höchster Berg</b></td><td><b>Bundesland</b></td></tr>${MG.map(([g, b, h, l]) => `<tr><td>${g}</td><td>${b} (${N(h)} m)</td><td>${l}</td></tr>`).join('')}</table>
<p>Ein <b>Durchbruchstal</b> entsteht, wenn sich ein Fluss in ein Gebirge eingräbt, während das Gebirge langsam gehoben wird – zum Beispiel der Rhein zwischen Bingen und Bonn (Mittelrheintal). Die Mittelgebirge sind beliebt zum Wandern und Wintersport. Gefahren: Trockenheit und Borkenkäfer schädigen die Wälder, zu viele Besucher belasten die Natur.</p>
<h3>Landwirtschaft und ländlicher Raum</h3>
<p>Die <b>Magdeburger Börde</b> hat die fruchtbarsten Böden Deutschlands: <b>Schwarzerde</b> auf <b>Löss</b> (feiner Staub, den der Wind in der Eiszeit angeweht hat). Angebaut werden vor allem Weizen und Zuckerrüben. Im Tiefland mit sandigen Böden gibt es eher Kartoffeln, Roggen, Wald und Viehhaltung, in den Mittelgebirgen Grünland und Wald.</p>
<p>Beim <b>ökologischen Landbau</b> verzichten die Landwirte auf chemische Pflanzenschutzmittel und Mineraldünger, halten Tiere artgerechter und wechseln die Fruchtfolge. Das schont Boden, Wasser und Artenvielfalt. Viele Dörfer haben sich gewandelt: Früher arbeiteten die meisten in der Landwirtschaft, heute pendeln viele in die Stadt; manche Dörfer schrumpfen, andere wachsen am Rand der Städte.</p>
<h3>Industrie und Verdichtungsräume</h3>
<p>Ein <b>Verdichtungsraum</b> ist ein Gebiet mit vielen Menschen, Betrieben und Verkehrswegen auf engem Raum. Das <b>Ruhrgebiet</b> war durch Steinkohle und Stahl groß geworden. Seit die Zechen schlossen, gibt es einen <b>Strukturwandel</b>: Dienstleistungen, Hochschulen, Logistik und Kultur ersetzen Bergbau und Schwerindustrie. In Sachsen-Anhalt ist der Raum <b>Halle–Leipzig–Bitterfeld</b> ein Zentrum der Chemieindustrie (Leuna, Schkopau, Bitterfeld-Wolfen).</p>
<div class="merk"><b>Bevölkerungsdichte</b> = Einwohner : Fläche (in Einwohnern je km²). Deutschland: 84 000 000 : 357 600 km² ≈ <b>235 Einwohner je km²</b>. Sachsen-Anhalt: etwa 2,1 Mio. : 20 450 km² ≈ 105 Einwohner je km².</div>
<p>Säulen- und Balkendiagramme sowie Tabellen helfen, solche Zahlen zu vergleichen. Immer zuerst prüfen: Was ist dargestellt, in welcher Einheit, für welches Jahr?</p>
<h3>Die Stadt</h3>
<p>Eine Stadt erfüllt viele <b>Funktionen</b>: Wohnen, Arbeiten, Versorgen, Bildung, Erholung, Verkehr und Verwaltung. <b>Berlin</b> ist die <b>Hauptstadt</b>: Hier sitzen Bundestag (im Reichstagsgebäude), Bundesregierung (Kanzleramt) und Bundespräsident (Schloss Bellevue), dazu die Botschaften vieler Länder. In der Stadt gibt es mehr Arbeitsplätze, Kultur und kurze Wege, aber auch Lärm, Verkehr und hohe Mieten; im Dorf mehr Ruhe und Natur, aber weitere Wege zu Schule, Arzt und Arbeit.</p>
<p>Zum Orientieren in einer Stadt dienen Stadtplan, Routenplaner und Navigationssystem.</p>
<h3>Flüsse prägen den Raum</h3>
<p>Ein Fluss beginnt an der <b>Quelle</b> und endet an der <b>Mündung</b>. Man unterscheidet <b>Oberlauf</b> (steil, schnell, schmales Kerbtal), <b>Mittellauf</b> und <b>Unterlauf</b> (flach, langsam, breites Tal, Flussschlingen). <b>Nebenflüsse</b> münden in den Hauptfluss.</p>
<table class="t"><tr><td><b>Fluss</b></td><td><b>mündet in</b></td><td><b>Städte am Fluss</b></td></tr>${FL.slice(0, 7).map(([f, m, s]) => `<tr><td>${f}</td><td>${m === 'Schwarze Meer' ? 'das Schwarze Meer' : m}</td><td>${s}</td></tr>`).join('')}</table>
<p>Die <b>Elbe</b> entspringt im Riesengebirge (Tschechien), fließt durch Dresden, Magdeburg und Hamburg und mündet bei Cuxhaven in die Nordsee. Flüsse sind Verkehrswege, liefern Wasser für Landwirtschaft und Industrie und dienen der Erholung. Begradigungen und Bebauung der Auen verschärfen <b>Hochwasser</b> (an der Elbe zum Beispiel 2002 und 2013). Zukunftstauglich ist ein Fluss mit Platz für Überflutungsflächen (Auen), sauberem Wasser und Schutz für Tiere und Pflanzen.</p>
<h3>Wetterextreme und Potenziale</h3>
<p>Mit dem Klimawandel nehmen Wetterextreme zu: Sturmfluten an der Küste, Starkregen und Hochwasser (z. B. im Ahrtal 2021), Hitze und Dürre. Sachsen-Anhalt hat viele <b>Potenziale</b>: fruchtbare Böden, Wind und Sonne für Strom, Chemie- und Logistikstandorte an guten Verkehrswegen, den Harz und Welterbestätten für den Tourismus.</p>
<div class="fehl"><b>Typische Fehler:</b> Der höchste Berg Deutschlands ist die Zugspitze (Alpen), nicht der Brocken; die Elbe mündet in die Nordsee, nicht in die Ostsee; die Donau fließt nach Osten ins Schwarze Meer; Bevölkerungsdichte wird Einwohner <b>durch</b> Fläche gerechnet, nicht umgekehrt.</div>`,
gens: {
1: [
() => { const [l, h] = pick(BL); return CH(`Wie heißt die Landeshauptstadt von <b>${l}</b>?`, h, BL.map(x => x[1]), '', 'Schau in die Tabelle der Bundesländer.'); },
() => { const [l, h] = pick(BL); return CH(`Von welchem Bundesland ist <b>${h}</b> die Landeshauptstadt?`, l, BL.map(x => x[0])); },
() => { const r = pick(NACHB); return CH('Welches Land ist ein Nachbarland Deutschlands?', r, ['Italien', 'Ungarn', 'Spanien', 'Schweden', 'Slowakei', 'Großbritannien'], 'Die neun Nachbarn: Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande.'); },
() => { const [g, b, h] = pick(MG); return CH(`Wie heißt der höchste Berg im Mittelgebirge <b>${g}</b>?`, b, MG.map(x => x[1]), `${b}, ${N(h)} m.`); },
() => { const [f, m] = pick(FL), mt = x => x === 'Schwarze Meer' ? 'ins Schwarze Meer' : x === 'Rhein' ? 'in den Rhein' : 'in die ' + x; return CH(`Wohin mündet ${f === 'Rhein' || f === 'Main' || f === 'Neckar' ? 'der' : 'die'} <b>${f}</b>?`, mt(m), ['Nordsee', 'Ostsee', 'Schwarze Meer', 'Elbe', 'Rhein'].map(mt), '', 'Nebenflüsse münden in einen größeren Fluss, große Flüsse ins Meer.'); },
PW([
  ['Wie heißt der regelmäßige Wechsel von Ebbe und Flut?', ['Gezeiten', 'Tiden'], ''],
  ['Wie heißt der höchste Berg Deutschlands?', ['Zugspitze'], '2 962 m, in den Alpen.'],
  ['Wie heißt der höchste Berg des Harzes?', ['Brocken'], '1 141 m.'],
  ['Wie heißt die Hauptstadt Deutschlands?', ['Berlin'], ''],
  ['Wie heißt der besonders fruchtbare Boden der Magdeburger Börde?', ['Schwarzerde'], ''],
  ['Wie heißt das Gebiet an der Nordsee, das bei Ebbe trocken fällt?', ['Wattenmeer', 'Watt'], ''],
  ['Wie heißt die Landeshauptstadt von Sachsen-Anhalt?', ['Magdeburg'], ''],
]),
() => { const i = R(0, 3); return CH(`Welche Großlandschaft folgt von Norden nach Süden auf das <b>${LAND[i]}</b>?`, LAND[i + 1], LAND, 'Küste → Norddeutsches Tiefland → Mittelgebirgsland → Alpenvorland → Alpen.'); },
],
2: [
() => { const p = pick([['Deutschland', 84000000, 357600], ['Sachsen-Anhalt', 2140000, 20450], ['Bayern', 13400000, 70550], ['Mecklenburg-Vorpommern', 1630000, 23300], ['Nordrhein-Westfalen', 18200000, 34110], ['Brandenburg', 2580000, 29650], ['Berlin', 3880000, 891]]), d = p[1] / p[2];
  return T(`${p[0]} hat etwa <b>${N(p[1])} Einwohner</b> auf <b>${N(p[2])} km²</b>. Berechne die Bevölkerungsdichte (auf ganze Einwohner je km² gerundet).`, [A.num(Math.round(d), { u: 'EW/km²', tol: 1 })], `${N(p[1])} : ${N(p[2])} km² ≈ <b>${N(Math.round(d))} Einwohner je km²</b>`, 'Bevölkerungsdichte = Einwohner : Fläche.'); },
PK([
  ['Warum stehen die Häuser auf den Halligen auf Hügeln (Warften)?', 'Halligen haben keinen Deich; bei Sturmflut wird die Insel überflutet, die Häuser bleiben trocken', ['Damit man weiter sehen kann', 'Weil der Boden dort zu hart ist', 'Wegen der Erdbeben']],
  ['Warum haben Elbe und Weser eine Trichtermündung?', 'Die Gezeitenströme spülen die Mündung regelmäßig frei und weiten sie auf', ['Weil dort viel Sand abgelagert wird', 'Weil die Flüsse dort zufrieren', 'Weil Bagger sie gegraben haben']],
  ['Warum sind die Böden der Magdeburger Börde so fruchtbar?', 'Auf Löss, den der Wind in der Eiszeit anwehte, hat sich mächtige, humusreiche Schwarzerde gebildet', ['Weil es dort besonders viel regnet', 'Weil dort früher ein Meer war', 'Weil dort viel gedüngt wird']],
  ['Wie entstand der Harz?', 'Als Bruchscholle: Gesteinsschichten zerbrachen, die Scholle des Harzes wurde gehoben', ['Durch einen Vulkanausbruch', 'Durch Gletscher der Eiszeit', 'Durch Faltung wie die Alpen']],
  ['Wie entsteht ein Durchbruchstal wie das Mittelrheintal?', 'Der Fluss gräbt sich ein, während das Gebirge langsam gehoben wird', ['Ein Erdbeben reißt das Gebirge auf', 'Menschen haben es ausgehoben', 'Ein Gletscher hat es ausgeschürft']],
], 'Denke an die Kräfte, die die Landschaft geformt haben.'),
() => { const [f, m, s] = pick(FL.slice(0, 6)); return CH(`Welche Städte liegen an der <b>${f}</b>?`, s, FL.slice(0, 6).map(x => x[2])); },
() => { const [b, fn] = pick(FUNK); return CH(`Berlin ist Hauptstadt. Wofür steht <b>${b}</b>?`, fn, FUNK.map(x => x[1]).concat(['Wirtschaft: größter Hafen Deutschlands'])); },
PK([
  ['Ein Bauer verzichtet auf chemische Pflanzenschutzmittel und Mineraldünger und hält seine Kühe auf der Weide. Wie nennt man diese Wirtschaftsweise?', 'ökologischer Landbau', ['Massentierhaltung', 'Monokultur', 'Plantagenwirtschaft']],
  ['Was versteht man unter Strukturwandel im Ruhrgebiet?', 'Kohle und Stahl verlieren an Bedeutung; Dienstleistungen, Hochschulen und neue Industrien entstehen', ['Neue Kohlezechen werden gebaut', 'Die Städte werden abgerissen', 'Alle Menschen ziehen aufs Land']],
  ['Welche Stadtfunktion erfüllt ein Park?', 'Erholung und Freizeit', ['Verwaltung', 'Versorgen', 'Arbeiten']],
  ['Welche Stadtfunktion erfüllt ein Rathaus?', 'Verwaltung', ['Erholung', 'Wohnen', 'Bildung']],
]),
() => { const [l] = pick(BL.filter(x => x[0] !== 'Sachsen-Anhalt')), nb = ['Niedersachsen', 'Brandenburg', 'Sachsen', 'Thüringen'], r = pick(nb);
  return CH('Welches Bundesland ist ein Nachbar von <b>Sachsen-Anhalt</b>?', r, BL.map(x => x[0]).filter(x => !nb.includes(x) && x !== 'Sachsen-Anhalt'), 'Sachsen-Anhalt grenzt an Niedersachsen, Brandenburg, Sachsen und Thüringen.'); },
],
3: [
() => { const a = pick([['Sachsen-Anhalt', 2140000, 20450], ['Mecklenburg-Vorpommern', 1630000, 23300]]), b = pick([['Nordrhein-Westfalen', 18200000, 34110], ['Saarland', 990000, 2570]]), da = Math.round(a[1] / a[2]), db = Math.round(b[1] / b[2]);
  return T(`${a[0]}: ${N(a[1])} Einwohner, ${N(a[2])} km². ${b[0]}: ${N(b[1])} Einwohner, ${N(b[2])} km². Berechne beide Bevölkerungsdichten (gerundet).`, [A.num(da, { u: 'EW/km²', tol: 1, l: a[0] }), A.num(db, { u: 'EW/km²', tol: 1, l: b[0] })], `${a[0]}: ${N(a[1])} : ${N(a[2])} ≈ <b>${da}</b><br>${b[0]}: ${N(b[1])} : ${N(b[2])} ≈ <b>${db}</b><br>${b[0]} ist etwa ${N(round(db / da, 1))}-mal so dicht besiedelt.`, 'Für jedes Land: Einwohner durch Fläche.'); },
PK([
  ['Ein Dorf in der Altmark verliert jedes Jahr Einwohner. Welche Maßnahme hilft am ehesten?', 'Schnelles Internet und Busverbindungen, damit Menschen von dort aus arbeiten und pendeln können', ['Die Schule schließen, um Geld zu sparen', 'Alle Felder in Bauland umwandeln', 'Den Bahnhof abreißen']],
  ['Eine Gemeinde an der Elbe will neue Häuser direkt in der Flussaue bauen. Wie bewertest du das?', 'Schlecht: Auen sind natürliche Überflutungsflächen; dort droht Hochwasser, und dem Fluss fehlt Platz', ['Gut: Am Fluss wohnt man schön', 'Egal: Hochwasser gibt es nicht mehr', 'Gut: Häuser halten das Wasser auf']],
  ['Ein Ferienort im Harz zieht immer mehr Tagesgäste mit Autos an. Welche Lösung ist nachhaltig?', 'Busse und Bahn zum Brocken ausbauen und Parkplätze am Ortsrand mit Pendelbus', ['Neue Straße bis auf den Gipfel bauen', 'Den Nationalpark verkleinern', 'Wanderwege asphaltieren']],
  ['Warum müssen die Deiche an der Nordsee erhöht werden?', 'Der Meeresspiegel steigt durch den Klimawandel, und Sturmfluten können höher auflaufen', ['Weil die Deiche zu alt aussehen', 'Weil die Ostsee steigt', 'Weil es weniger Ebbe gibt']],
], 'Wäge Nutzen und Folgen für Mensch und Natur ab.'),
() => { const [f, m] = pick(FL.filter(x => ['Saale', 'Mulde', 'Havel', 'Main', 'Mosel', 'Neckar', 'Oder', 'Donau'].includes(x[0]))), meer = m === 'Ostsee' ? 'in der Ostsee' : m === 'Schwarze Meer' ? 'im Schwarzen Meer' : 'in der Nordsee', art = ['Main', 'Neckar'].includes(f) ? 'den' : 'die';
  return CH(`Ein Wassertropfen fließt ${art} <b>${f}</b> hinunter. In welchem Meer kommt er am Ende an?`, meer, ['in der Nordsee', 'in der Ostsee', 'im Schwarzen Meer', 'im Mittelmeer'], m === 'Elbe' || m === 'Rhein' ? `${art === 'den' ? 'Der' : 'Die'} ${f} mündet in ${m === 'Elbe' ? 'die Elbe' : 'den Rhein'}, und ${m === 'Elbe' ? 'die Elbe' : 'der Rhein'} mündet in die Nordsee.` : `Die ${f} mündet direkt ${m === 'Ostsee' ? 'in die Ostsee' : 'ins Schwarze Meer'}.`, 'Erst den Hauptfluss suchen, dann dessen Mündung.'); },
() => { const h = pick([[0, 'Küste'], [50, 'Norddeutsches Tiefland'], [800, 'Mittelgebirgsland'], [500, 'Alpenvorland'], [2500, 'Alpen']]);
  return CH(`Ein Ort liegt etwa <b>${h[0]} m</b> über dem Meeresspiegel${h[1] === 'Mittelgebirgsland' ? ' in einem bewaldeten Bergland mit abgerundeten Kuppen' : h[1] === 'Alpenvorland' ? ' südlich der Donau, mit Blick auf schroffe Gipfel im Süden' : h[1] === 'Alpen' ? ' zwischen schroffen, felsigen Gipfeln' : h[1] === 'Küste' ? ', bei Flut steht das Wasser fast am Deich' : ' in einer flachen Ebene mit Sandböden'}. In welcher Großlandschaft?`, h[1], LAND, 'Küste und Tiefland sind flach und niedrig; Mittelgebirge abgerundet; Alpen schroff und hoch; das Alpenvorland liegt zwischen Donau und Alpen.'); },
],
} });

/* ===================== Europa ===================== */
const EU = [['Frankreich', 'Paris', 'Westeuropa'], ['Spanien', 'Madrid', 'Südeuropa'], ['Portugal', 'Lissabon', 'Südeuropa'], ['Italien', 'Rom', 'Südeuropa'], ['Vereinigtes Königreich', 'London', 'Westeuropa'], ['Irland', 'Dublin', 'Westeuropa'], ['Niederlande', 'Amsterdam', 'Westeuropa'], ['Belgien', 'Brüssel', 'Westeuropa'], ['Schweiz', 'Bern', 'Mitteleuropa'], ['Österreich', 'Wien', 'Mitteleuropa'], ['Polen', 'Warschau', 'Mitteleuropa'], ['Tschechien', 'Prag', 'Mitteleuropa'], ['Ungarn', 'Budapest', 'Mitteleuropa'], ['Dänemark', 'Kopenhagen', 'Nordeuropa'], ['Schweden', 'Stockholm', 'Nordeuropa'], ['Norwegen', 'Oslo', 'Nordeuropa'], ['Finnland', 'Helsinki', 'Nordeuropa'], ['Griechenland', 'Athen', 'Südeuropa'], ['Rumänien', 'Bukarest', 'Südosteuropa'], ['Bulgarien', 'Sofia', 'Südosteuropa'], ['Kroatien', 'Zagreb', 'Südosteuropa'], ['Ukraine', 'Kiew', 'Osteuropa'], ['Litauen', 'Vilnius', 'Nordosteuropa (Baltikum)'], ['Slowakei', 'Bratislava', 'Mitteleuropa']];
const GLAZ = [['Grundmoräne', 'flachwelliges Gebiet mit Lehm und Geschiebe unter dem Gletscher; heute oft Ackerland'], ['Endmoräne', 'Hügelkette aus Schutt am Rand des Gletschers; heute oft bewaldet'], ['Sander', 'Sandfläche vor der Endmoräne, vom Schmelzwasser aufgeschüttet; heute Kiefernwald und Heide'], ['Urstromtal', 'breites Tal, in dem das Schmelzwasser abfloss; heute Flüsse, Wiesen und Kanäle']];
const VEGZ = [['Tundra', 'Moose, Flechten, Zwergsträucher; im Norden Skandinaviens'], ['Nadelwald (Taiga)', 'Fichten und Kiefern; Schweden, Finnland'], ['Laub- und Mischwald', 'Buchen, Eichen, Fichten; Mitteleuropa'], ['Steppe', 'Gräser, kaum Bäume, fruchtbare Schwarzerde; Ukraine, Südrussland'], ['Hartlaubvegetation', 'Olivenbäume, Korkeichen, Macchie; Mittelmeerraum']];
const HST = [['über 3 000 m', 'Schnee und Eis (Gletscher)'], ['2 500–3 000 m', 'Fels und Schutt'], ['2 000–2 500 m', 'Matten (Almwiesen)'], ['1 500–2 000 m', 'Nadelwald'], ['unter 1 500 m', 'Laub- und Mischwald, Wiesen, Siedlungen']];
const VULK = [['Ätna', 'Sizilien (Italien)'], ['Vesuv', 'bei Neapel (Italien); 79 n. Chr. verschüttete er Pompeji'], ['Stromboli', 'Liparische Inseln (Italien)'], ['Hekla', 'Island']];

MODS.push({ id: 'europa', grade: '5/6', short: 'Europa', title: 'Europa – einen Kontinent untersuchen', area: 'Europa', ks: 'Einen Kontinent themenorientiert analysieren', needs: ['deutschland'],
sum: `
<h3>Orientierung in Europa</h3>
<p>Europa ist der zweitkleinste Kontinent, aber dicht besiedelt (rund 745 Millionen Menschen). Im Osten grenzt es an Asien. Die Grenze bilden <b>Ural</b>-Gebirge, Uralfluss, Kaspisches Meer, Kaukasus, Schwarzes Meer und Bosporus (bei Istanbul). Europa ist stark gegliedert: Halbinseln wie Skandinavien, die Iberische Halbinsel, Italien und der Balkan, Inseln wie Großbritannien, Irland und Island, Nebenmeere wie Nordsee, Ostsee und Mittelmeer.</p>
<p>Man teilt Europa in <b>Nord-, West-, Mittel-, Süd-, Südost- und Osteuropa</b>.</p>
<table class="t"><tr><td><b>Land</b></td><td><b>Hauptstadt</b></td><td><b>Teilraum</b></td></tr>${EU.slice(0, 18).map(([l, h, r]) => `<tr><td>${l}</td><td>${h}</td><td>${r}</td></tr>`).join('')}</table>
<h3>Klima- und Vegetationszonen</h3>
<p>Von Norden nach Süden wird es wärmer: <b>kalte Zone</b> (Nordskandinavien, nördlich des <b>Polarkreises</b> bei 66,5° N mit Mitternachtssonne im Sommer und Polarnacht im Winter) → <b>gemäßigte Zone</b> (Mitteleuropa) → <b>subtropische Zone</b> (Mittelmeerraum). Von Westen nach Osten ändert sich das Klima ebenfalls: Am Atlantik herrscht <b>Seeklima</b> (milde Winter, kühle Sommer, Regen das ganze Jahr), im Osten <b>Landklima</b> (kalte Winter, warme Sommer, weniger Regen).</p>
<table class="t"><tr><td><b>Vegetationszone</b></td><td><b>Pflanzen und Lage</b></td></tr>${VEGZ.map(([z, p]) => `<tr><td>${z}</td><td>${p}</td></tr>`).join('')}</table>
<h3>Klimadiagramme lesen</h3>
<p>Ein <b>Klimadiagramm</b> zeigt die Mittelwerte vieler Jahre an einem Ort: Die <b>rote Linie</b> zeigt die Temperatur jedes Monats (linke Achse, °C), die <b>blauen Säulen</b> den Niederschlag (rechte Achse, mm). Oben stehen Ort, Höhe, Jahresmitteltemperatur und Jahresniederschlag.</p>
<div class="merk">So liest du ein Klimadiagramm: 1. Ort und Lage. 2. Wärmster und kältester Monat, Unterschied (Temperaturschwankung). 3. Jahresniederschlag, regenreichste und trockenste Monate. 4. Zusammenfassen: z. B. „mildes Klima mit Regen in allen Monaten“.</div>
<h3>Eiszeitlich geprägte Landschaften</h3>
<p>Im <b>Pleistozän</b> (Eiszeitalter, bis vor etwa 12 000 Jahren) schoben sich riesige Gletscher von Skandinavien bis nach Norddeutschland. Sie hinterließen die <b>glaziale Serie</b>:</p>
<table class="t"><tr><td><b>Form</b></td><td><b>Entstehung und Nutzung</b></td></tr>${GLAZ.map(([f, e]) => `<tr><td>${f}</td><td>${e}</td></tr>`).join('')}</table>
<p>In <b>Sachsen-Anhalt</b> sieht man das gut: Grund- und Endmoränen in der Altmark und im Fläming, das Urstromtal der Elbe, und im Vorland des Eises wehte der Wind den <b>Löss</b> der Börde an. In Norwegen schürften Gletscher tiefe Täler aus, die das Meer später flutete: die <b>Fjorde</b>.</p>
<h3>Die Alpen – ein Hochgebirge</h3>
<p>Die Alpen sind ein junges <b>Faltengebirge</b>: Die Afrikanische Platte drückt gegen die Eurasische, dabei wurden Gesteinsschichten gefaltet und gehoben – das geschieht bis heute. Höchster Berg ist der <b>Mont Blanc</b> (4 806 m). Ein <b>Hochgebirge</b> hat schroffe Gipfel, Gletscher und <b>Höhenstufen</b>:</p>
<table class="t"><tr><td><b>Höhe (Nordalpen)</b></td><td><b>Höhenstufe</b></td></tr>${HST.map(([h, s]) => `<tr><td>${h}</td><td>${s}</td></tr>`).join('')}</table>
<p>Nutzung: Almwirtschaft, Tourismus (Wintersport, Wandern), Wasserkraft und Transitverkehr (Brennerpass, Gotthard-Basistunnel mit 57 km). Gefahren: Lawinen, Muren, Bergstürze; schmelzende Gletscher. Im Vergleich zum <b>Mittelgebirge</b> sind die Alpen viel jünger, höher und schroffer, die Mittelgebirge sind alt, niedrig und abgerundet.</p>
<h3>Die subtropische Zone am Mittelmeer</h3>
<p>Am Mittelmeer herrscht <b>Mittelmeerklima</b>: heiße, trockene Sommer und milde, feuchte Winter. Typische Pflanzen haben harte, ledrige Blätter gegen Verdunstung (<b>Hartlaubvegetation</b>: Olivenbaum, Korkeiche, Macchie). Nutzung: Oliven, Wein, Zitrusfrüchte, Gemüse in Gewächshäusern (z. B. bei Almería in Spanien) mit <b>Bewässerung</b>, dazu <b>Tourismus</b> an den Küsten. Probleme: Wassermangel, Waldbrände, überfüllte Strände.</p>
<p><b>Vulkane</b> gibt es in Italien (Ätna, Vesuv, Stromboli) und auf Island. Am Vesuv verschüttete ein Ausbruch 79 n. Chr. die Stadt Pompeji. Vulkanboden ist sehr fruchtbar, darum wohnen trotz der Gefahr viele Menschen an Vulkanen. Viele Flüsse bilden an der Mündung ein <b>Delta</b>: Sie lagern so viel Material ab, dass sie sich in viele Arme teilen (Po, Rhône, Donau).</p>
<h3>Verdichtungsräume und Metropolen</h3>
<p>Eine <b>Metropole</b> ist eine sehr große Stadt mit großer Bedeutung für Wirtschaft, Politik und Kultur weit über das eigene Land hinaus, z. B. <b>London</b> und <b>Paris</b>. Für Betriebe zählen <b>Standortfaktoren</b>: Verkehrsanbindung, Arbeitskräfte, Absatzmarkt, Flächen, Rohstoffe, Energie. Alte Industriegebiete (z. B. in Nordengland) haben wie das Ruhrgebiet einen Strukturwandel erlebt.</p>
<h3>Zusammenarbeit in Europa</h3>
<p>In der <b>Europäischen Union</b> (EU) arbeiten 27 Staaten zusammen: gemeinsamer Binnenmarkt, Reisen ohne Grenzkontrollen (Schengen), in vielen Ländern der Euro, gemeinsame Regeln für Umwelt und Verbraucherschutz. In <b>Grenzregionen</b> (Euroregionen) arbeiten Gemeinden über Grenzen hinweg zusammen, z. B. bei Bussen, Schulen und Krankenhäusern.</p>
<p>Ein Land untersucht man mit Leitfragen: Lage, Naturraum (Relief, Klima, Gewässer), Bevölkerung, Wirtschaft, Besonderheiten – dazu Atlas, Statistiken und Bilder.</p>
<div class="fehl"><b>Typische Fehler:</b> Die Alpen sind ein Faltengebirge, der Harz ein Bruchschollengebirge; Endmoräne und Grundmoräne verwechseln (End- ist am Rand, Grund- unter dem Gletscher); im Klimadiagramm Temperatur- und Niederschlagsachse vertauschen; die Hauptstadt der Schweiz ist Bern, nicht Zürich.</div>`,
gens: {
1: [
() => { const [l, h] = pick(EU); return CH(`Wie heißt die Hauptstadt von <b>${l}</b>?`, h, EU.map(x => x[1]).concat(['Zürich', 'Barcelona', 'Mailand'])); },
() => { const [l, h] = pick(EU.filter(x => x[0] !== 'Luxemburg')); return WD(`Tippe die Hauptstadt von <b>${l}</b> ein.`, h === 'Kiew' ? ['Kiew', 'Kyjiw', 'Kiev'] : [h], ''); },
() => { const [l, , r] = pick(EU.filter(x => !x[2].includes('Baltikum'))); return CH(`Zu welchem Teilraum Europas gehört <b>${l}</b>?`, r, ['Nordeuropa', 'Westeuropa', 'Mitteleuropa', 'Südeuropa', 'Südosteuropa', 'Osteuropa']); },
() => { const [z, p] = pick(VEGZ); return CH(`Zu welcher Vegetationszone passt: <b>${p}</b>?`, z, VEGZ.map(x => x[0])); },
PW([
  ['Wie heißt das Gebirge, das einen Teil der Grenze zwischen Europa und Asien bildet?', ['Ural'], ''],
  ['Wie heißt der höchste Berg der Alpen?', ['Mont Blanc', 'Montblanc'], '4 806 m.'],
  ['Wie heißt ein vom Gletscher ausgeschürftes, vom Meer geflutetes Tal in Norwegen?', ['Fjord'], ''],
  ['Wie heißt ein Gebirge, das durch Zusammenschub und Faltung von Gesteinsschichten entstand?', ['Faltengebirge'], ''],
  ['Wie heißt die Hügelkette aus Schutt am Rand eines Gletschers?', ['Endmoräne'], ''],
  ['Wie heißt eine Flussmündung, die sich in viele Arme aufteilt?', ['Delta', 'Deltamündung'], ''],
  ['Wie heißt das Eiszeitalter mit dem Fachbegriff?', ['Pleistozän', 'Pleistozaen'], ''],
]),
() => { const [v, o] = pick(VULK); return CH(`Wo liegt der Vulkan <b>${v}</b>?`, o, VULK.map(x => x[1])); },
],
2: [
() => { const st = pick(['Magdeburg', 'Brest', 'Moskau', 'Rom']), k = KLIMA[st], f = pick(['warm', 'kalt', 'nass', 'trocken']);
  const idx = f === 'warm' ? k.t.indexOf(Math.max(...k.t)) : f === 'kalt' ? k.t.indexOf(Math.min(...k.t)) : f === 'nass' ? k.n.indexOf(Math.max(...k.n)) : k.n.indexOf(Math.min(...k.n));
  const ok = MON.filter((_, i) => (f === 'warm' ? k.t[i] === k.t[idx] : f === 'kalt' ? k.t[i] === k.t[idx] : f === 'nass' ? k.n[i] === k.n[idx] : k.n[i] === k.n[idx]));
  const w = shuffle(MON.filter(m => !ok.includes(m))).slice(0, 3);
  return CH(`Lies das Klimadiagramm von ${st}. Welcher Monat ist ${f === 'warm' ? 'am wärmsten' : f === 'kalt' ? 'am kältesten' : f === 'nass' ? 'am niederschlagsreichsten' : 'am trockensten'}${ok.length > 1 ? ' (einer von mehreren gleichen)' : ''}?`, ok[0], w, `${f === 'warm' || f === 'kalt' ? 'Höchster bzw. tiefster Punkt der roten Linie' : 'Höchste bzw. niedrigste blaue Säule'}: ${ok.join(', ')}.`, f === 'warm' || f === 'kalt' ? 'Achte auf die rote Linie.' : 'Achte auf die blauen Säulen.', kd(st)); },
() => { const st = pick(['Magdeburg', 'Brest', 'Moskau', 'Rom']), k = KLIMA[st], a = Math.max(...k.t) - Math.min(...k.t);
  return T(`Klimadiagramm ${st}: Wie groß ist der Unterschied zwischen dem wärmsten und dem kältesten Monat (Temperaturschwankung)?`, [A.num(a, { u: '°C', tol: 1 })], `wärmster Monat ${N(Math.max(...k.t))} °C, kältester ${N(Math.min(...k.t))} °C<br>Unterschied: <b>${N(a)} °C</b>`, 'Höchster minus tiefster Wert der roten Linie. Bei Minusgraden aufpassen!', kd(st)); },
() => { const [f, e] = pick(GLAZ); return CH(`Welche Form der glazialen Serie ist gemeint: <b>${e}</b>?`, f, GLAZ.map(x => x[0])); },
() => { const [h, s] = pick(HST); return CH(`Welche Höhenstufe findest du in den Nordalpen etwa in <b>${h}</b> Höhe?`, s, HST.map(x => x[1]), 'Von unten nach oben: Laub- und Mischwald → Nadelwald → Matten → Fels → Schnee und Eis.'); },
PK([
  ['Warum haben Olivenbäume harte, ledrige Blätter?', 'Sie schützen vor Verdunstung in den heißen, trockenen Sommern', ['Damit Tiere sie nicht fressen', 'Damit sie im Winter nicht erfrieren', 'Weil es am Mittelmeer so viel regnet']],
  ['Warum ist es in Westeuropa im Winter milder als in Osteuropa?', 'Der Atlantik speichert Wärme und gibt sie im Winter ab (Seeklima)', ['Weil Westeuropa näher am Äquator liegt', 'Weil in Osteuropa mehr Berge sind', 'Weil die Sonne im Westen länger scheint']],
  ['Warum leben trotz der Gefahr viele Menschen am Fuß des Ätna?', 'Vulkanboden ist sehr fruchtbar, und Ausbrüche sind meist vorhersehbar', ['Weil es dort nie regnet', 'Weil Vulkane Strom liefern', 'Weil der Ätna erloschen ist']],
  ['Warum sind viele Endmoränen heute bewaldet und Grundmoränen Ackerland?', 'Endmoränen sind hügelig und steinig, Grundmoränen flach mit lehmigem Boden', ['Weil auf Grundmoränen keine Bäume wachsen dürfen', 'Weil Endmoränen jünger sind', 'Weil auf Endmoränen immer Schnee liegt']],
], 'Denke an Klima, Boden und Relief.'),
],
3: [
() => { const st = pick(['Magdeburg', 'Brest', 'Moskau', 'Rom']), k = KLIMA[st], s = ksum(k.n);
  return T(`Berechne mit der Tabelle den <b>Jahresniederschlag</b> von ${st}.${ktab(st)}`, [A.num(s, { u: 'mm', tol: 0 })], `${k.n.join(' + ')} = <b>${s} mm</b>`, 'Alle zwölf Monatswerte addieren.'); },
() => { const pr = shuffle(['Brest', 'Moskau']), st = pick(pr), k = KLIMA[st];
  return CH(`Diese Station liegt in Europa. Liegt sie eher am Atlantik oder weit im Osten des Kontinents?`, st === 'Brest' ? 'am Atlantik (Seeklima): milde Winter, kühle Sommer, Regen das ganze Jahr' : 'weit im Osten (Landklima): kalte Winter, warme Sommer, große Temperaturschwankung', ['am Atlantik (Seeklima): milde Winter, kühle Sommer, Regen das ganze Jahr', 'weit im Osten (Landklima): kalte Winter, warme Sommer, große Temperaturschwankung', 'am Mittelmeer: heiße, trockene Sommer, feuchte Winter'], `Es ist ${st}. ${st === 'Brest' ? 'Kaum Temperaturunterschied zwischen Sommer und Winter.' : 'Die Wintermonate liegen unter 0 °C.'}`, 'Wie groß ist der Unterschied zwischen Sommer und Winter?', kd(st, { anon: 'X' })); },
() => CH('Diese Station liegt in Europa. In welcher Klimazone?', 'subtropische Zone (Mittelmeerklima)', ['gemäßigte Zone (Seeklima)', 'gemäßigte Zone (Landklima)', 'kalte Zone (subpolar)'], 'Heiße, trockene Sommer und feuchte, milde Winter: Mittelmeerklima. Es ist Rom.', 'Wann fällt der meiste Regen?', kd('Rom', { anon: 'Y' })),
PK([
  ['Ein Alpendorf will einen neuen Skilift auf einen Gletscher bauen. Welches Gegenargument ist am stärksten?', 'Gletscher schmelzen durch den Klimawandel; der Bau stört ein empfindliches Hochgebirge und lohnt sich bald nicht mehr', ['Skifahren macht keinen Spaß', 'Skilifte sind zu langsam', 'In den Alpen schneit es zu viel']],
  ['Auf der Brennerautobahn fahren jedes Jahr Millionen Lkw. Welche Lösung ist am nachhaltigsten?', 'Güter auf die Schiene verlagern, z. B. durch den Brenner-Basistunnel', ['Eine zweite Autobahn bauen', 'Lkw-Maut abschaffen', 'Nachts mehr Lkw fahren lassen']],
  ['Ein spanischer Gemüsebauer bewässert Tomaten im Gewächshaus mit Grundwasser. Welches Problem entsteht langfristig?', 'Der Grundwasserspiegel sinkt, Brunnen versalzen, Wasser wird knapp', ['Die Tomaten werden zu groß', 'Es regnet mehr', 'Das Meer wird süß']],
  ['Warum ist London eine Metropole, Magdeburg aber nicht?', 'London hat weltweite Bedeutung für Wirtschaft, Finanzen, Politik und Kultur; Magdeburg ist ein regionales Zentrum', ['London liegt am Meer', 'Magdeburg hat keine Universität', 'Weil London älter ist']],
], 'Bewerte Nutzen und Folgen; denke an Umwelt und Zukunft.'),
() => { const [g, b] = pick([['Alpen', 'jung, über 4 000 m hoch, schroffe Gipfel, Gletscher'], ['Harz', 'alt, gut 1 100 m hoch, abgerundete Kuppen, Wald bis fast zum Gipfel']]);
  return CH(`Welches Gebirge passt zu: <b>${b}</b>? Und wie ist es entstanden?`, g === 'Alpen' ? 'Alpen – Faltengebirge' : 'Harz – Bruchschollengebirge', ['Alpen – Faltengebirge', 'Harz – Bruchschollengebirge', 'Alpen – Bruchschollengebirge', 'Harz – Faltengebirge'], 'Hochgebirge wie die Alpen sind junge Faltengebirge; die deutschen Mittelgebirge sind gehobene Bruchschollen.'); },
],
} });
}
