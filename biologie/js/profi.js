// Biologie – Stufe 4 „Profi“: Versuche auswerten, Daten deuten, mehrere Zusammenhänge verknüpfen, mehrschrittig rechnen.
// Nur Inhalte, die im Lernpfad schon vorkommen.
{
const { R, pick, N, round } = LP;
const { T, CH, NUM, ap } = LP.BIO;
const P4 = (id, arr) => { const m = LP.MODS.find(x => x.id === id); if (!m) { console.error('Profi: Modul fehlt', id); return; } m.gens[4] = (m.gens[4] || []).concat(arr); };
const PK = (pool, hint) => () => { const [q, r, w, ex] = pick(pool); return CH(q, r, w, ex, hint); };

P4('lebewesen', [
  PK([
    ['Ein Kristall wächst in einer Salzlösung, und eine Kerzenflamme „verbraucht“ Sauerstoff und bewegt sich. Warum sind beide trotzdem keine Lebewesen?', 'Sie zeigen nicht alle Kennzeichen des Lebens – vor allem keine Fortpflanzung und keinen Aufbau aus Zellen', ['Weil sie nicht grün sind', 'Weil sie sich nicht bewegen', 'Weil sie kein Wasser brauchen'], 'Ein Lebewesen muss <b>alle</b> Kennzeichen zeigen.'],
    ['Ein Samen liegt jahrelang trocken in einer Tüte und zeigt keine Bewegung, kein Wachstum, keinen messbaren Stoffwechsel. Ist er tot?', 'Nein – er ruht; mit Wasser und Wärme keimt er und zeigt wieder alle Kennzeichen', ['Ja, weil er sich nicht bewegt', 'Ja, Samen sind nie lebendig', 'Nein, weil er grün ist'], 'Ruhende Samen haben einen stark verlangsamten Stoffwechsel.'],
  ], 'Prüfe jedes Kennzeichen einzeln.'),
  () => { const v = pick([3, 5, 6, 8, 10]), l = pick([2, 3, 4, 5]), b = v * l; return T(`Eine Ameise erscheint unter einer ${v}-fach vergrößernden Lupe ${b} mm lang. Wie lang ist sie wirklich? Und wie lang erscheint sie unter einer 10-fachen Lupe?`, [NUM(l, { u: 'mm', l: 'wirklich' }), NUM(l * 10, { u: 'mm', l: '10-fach' })], `${b} mm : ${v} = <b>${l} mm</b>; ${l} mm · 10 = <b>${l * 10} mm</b>`, 'Erst zurück auf die wahre Größe rechnen, dann neu vergrößern.'); },
  PK([
    ['Hauskatze und Löwe gehören zur selben Familie, Hauskatze und Hund nur zur selben Ordnung. Welche Aussage folgt?', 'Hauskatze und Löwe sind näher miteinander verwandt als Hauskatze und Hund', ['Hund und Löwe sind am nächsten verwandt', 'Alle drei sind gleich nah verwandt', 'Hauskatze und Hund sind näher verwandt']],
    ['Ein Landwirt hält 3 000 Hühner in Bodenhaltung. Auf den Eiern steht dann welche erste Ziffer – und was ändert sich, wenn er Auslauf ins Freie schafft?', 'Ziffer 2; mit Auslauf (und genug Fläche) Ziffer 1', ['Ziffer 3; mit Auslauf Ziffer 0', 'Ziffer 1; mit Auslauf Ziffer 2', 'Ziffer 0; mit Auslauf Ziffer 3']],
  ], 'Ordnungsstufen: je kleiner die gemeinsame Gruppe, desto näher verwandt.'),
  () => { const k = pick([20, 25, 30]), w = pick([6, 8, 10]), j = 52; return T(`Eine Familie wirft pro Woche ${w} % von ${k} kg gekauften Lebensmitteln weg. Wie viele Kilogramm sind das in einem Jahr (52 Wochen)?`, [ap(k * w / 100 * j, 'kg', 1)], `${w} % von ${k} kg = ${N(k * w / 100)} kg pro Woche; · 52 = <b>${N(round(k * w / 100 * j, 1))} kg</b>`, 'Erst pro Woche, dann auf das Jahr hochrechnen.'); },
]);

P4('wirbeltiere', [
  PK([
    ['Eine Eidechse liegt morgens regungslos auf einem Stein in der Sonne, mittags jagt sie flink. Erkläre.', 'Als wechselwarmes Tier muss sie sich erst aufwärmen – erst dann arbeiten ihre Muskeln schnell', ['Sie schläft morgens immer', 'Sie verdaut morgens', 'Die Sonne lädt sie wie eine Batterie mit Nahrung auf']],
    ['Warum frisst eine Maus im Verhältnis zu ihrer Größe viel mehr als eine Eidechse gleicher Masse?', 'Als gleichwarmes Tier verbraucht sie viel Energie, um ihre Körpertemperatur zu halten', ['Mäuse wachsen schneller', 'Eidechsen fressen nur Pflanzen', 'Mäuse haben einen größeren Magen']],
    ['Archaeopteryx hatte Federn, aber auch Zähne und einen Knochenschwanz. Was zeigt das?', 'Vögel stammen von Kriechtieren ab – Archaeopteryx ist eine Brückenform mit Merkmalen beider', ['Vögel stammen von Säugetieren ab', 'Archaeopteryx war ein Säugetier', 'Federn entstanden bei Fischen']],
  ], 'Verknüpfe Körpertemperatur, Energiebedarf und Verhalten.'),
  () => { const n = pick([4, 5, 6]), h = R(2, 4); return T(`In einem Teich gibt es zu Beginn ${n * 100} Frösche. Durch eine Krankheit sterben ${h * 10} % davon. Wie viele Frösche bleiben? Welche Folge erwartest du für die Zahl der Heuschrecken (Nahrung der Frösche)? Gib die Zahl der Frösche an.`, [NUM(n * 100 * (100 - h * 10) / 100, { u: 'Frösche' })], `${n * 100} − ${h * 10} % = <b>${N(n * 100 * (100 - h * 10) / 100)}</b>. Weniger Frösche fressen weniger Heuschrecken – die Heuschrecken vermehren sich stärker.`, 'Prozentsatz abziehen; dann die Nahrungskette entlang denken.'); },
  PK([
    ['Ein Fisch hat Kiemen, Schuppen und legt Eier ins Wasser. Ein Delfin hat Lungen, säugt seine Jungen und hat eine glatte Haut. Warum haben beide trotzdem eine Stromlinienform?', 'Beide sind an das Schwimmen im Wasser angepasst, obwohl sie zu verschiedenen Klassen gehören', ['Beide sind Fische', 'Delfine stammen von Fischen ab', 'Die Form ist Zufall']],
    ['Eine Fledermaus fliegt und hat Flügel. Zu welcher Klasse gehört sie, und welches Merkmal entscheidet?', 'Säugetiere – sie hat Fell und säugt ihre Jungen', ['Vögel – sie fliegt', 'Vögel – sie hat Flügel', 'Kriechtiere – sie hängt kopfüber']],
  ], 'Entscheidend sind die Merkmale der Klasse, nicht die Lebensweise.'),
  PK([
    ['Modellversuch: Zwei gleich warme Wasserflaschen, eine in Watte gepackt, eine nicht. Nach 20 min: 38 °C und 29 °C. Was zeigt der Versuch über Fell und Federn?', 'Luftpolster in Fell und Federn dämmen und verringern den Wärmeverlust', ['Watte erzeugt Wärme', 'Fell macht Tiere schwerer', 'Federn kühlen den Körper']],
    ['Warum haben Pflanzenfresser wie das Rind einen viel längeren Darm als Fleischfresser?', 'Pflanzenkost ist schwer verdaulich und braucht lange Zeit im Darm', ['Rinder sind größer', 'Fleisch ist schwer verdaulich', 'Rinder trinken mehr']],
  ], 'Deute Modellversuche und Bau–Funktion-Beziehungen.'),
]);

P4('pubertaet', [
  () => { const d = R(1, 20), m = R(1, 11), z = pick([26, 28, 30]); const MON = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]; let dd = d + z, mm = m; while (dd > MON[mm - 1]) { dd -= MON[mm - 1]; mm++; } let e = dd - 14, em = mm; if (e < 1) { em = mm - 1; e += MON[em - 1]; }
    return T(`Die letzte Menstruation begann am ${d}.${m}. Der Zyklus dauert regelmäßig ${z} Tage. Wann beginnt die nächste Menstruation? Gib den Tag an.`, [NUM(dd, { l: 'Tag' })], `${d} + ${z} = ${d + z} → <b>${dd}.${mm}.</b>`, 'Tage addieren; Monatslänge beachten.'); },
  PK([
    ['Warum findet die Befruchtung im Eileiter statt und nicht in der Gebärmutter?', 'Die Eizelle ist nur kurz befruchtungsfähig – sie trifft die Spermienzellen auf ihrem Weg im Eileiter', ['In der Gebärmutter gibt es keine Spermien', 'Die Gebärmutter ist zu warm', 'Die Eizelle bleibt immer im Eierstock']],
    ['Warum liegen die Hoden außerhalb der Bauchhöhle im Hodensack?', 'Spermienzellen entwickeln sich bei etwas niedrigerer Temperatur als der Körperkerntemperatur am besten', ['Damit sie besser geschützt sind', 'Weil im Bauch kein Platz ist', 'Damit sie mehr Hormone bilden']],
    ['Ein Mädchen hat mit 12 Jahren seine erste Menstruation, ihre Freundin mit 14. Was folgt daraus?', 'Beides ist normal – die Pubertät beginnt bei jedem zu einer anderen Zeit', ['Die Freundin ist krank', 'Das Mädchen ist zu früh dran und muss zum Arzt', 'Die Menstruation hängt nur vom Alter ab']],
  ], 'Verknüpfe Bau, Funktion und Ablauf.'),
  PK([
    ['Welche Aussage über Hormone in der Pubertät ist richtig?', 'Die Hirnanhangsdrüse gibt das Startsignal; Hoden und Eierstöcke bilden dann Geschlechtshormone', ['Hormone werden mit der Nahrung aufgenommen', 'Nur Mädchen haben Hormone', 'Hormone wirken über die Nerven']],
    ['Ein Junge macht sich Sorgen, weil er kleiner ist als seine gleichaltrigen Freunde. Welche Antwort ist biologisch richtig?', 'Der Wachstumsschub kommt bei jedem zu einer anderen Zeit; viele holen später auf', ['Er wird immer klein bleiben', 'Er muss mehr Eiweiß essen, dann wächst er sofort', 'Wachstum hört mit 12 Jahren auf']],
  ], 'Pubertät: Hormone steuern; jeder hat sein eigenes Tempo.'),
  () => { const n = pick([200, 300, 400]), f = pick([1000, 2000]); return T(`Bei einem Samenerguss werden etwa ${n} Millionen Spermienzellen abgegeben, aber nur etwa ${f} erreichen den Eileiter. Der wievielte Teil ist das (1 von …)?`, [NUM(n * 1e6 / f, { l: '1 von' })], `${n} 000 000 : ${N(f)} = <b>${N(n * 1e6 / f)}</b>`, 'Gesamtzahl durch die Zahl der Ankommenden teilen.'); },
]);

P4('samenpflanzen', [
  PK([
    ['Keimversuch: Ansatz 1 (feucht, 20 °C, Licht) 9 von 10 gekeimt; Ansatz 2 (feucht, 20 °C, dunkel) 9 von 10; Ansatz 3 (trocken, 20 °C) 0; Ansatz 4 (feucht, 4 °C) 1. Welche Schlussfolgerung ist richtig?', 'Bohnen brauchen zum Keimen Wasser und Wärme, aber kein Licht', ['Bohnen brauchen Licht zum Keimen', 'Bohnen keimen nur im Kühlschrank', 'Wasser ist unwichtig']],
    ['Warum darf sich in einem Keimversuch immer nur eine Bedingung zwischen zwei Ansätzen unterscheiden?', 'Nur so kann man den Unterschied im Ergebnis dieser einen Bedingung zuordnen', ['Damit der Versuch schneller geht', 'Damit alle Samen keimen', 'Weil man nur zwei Schalen hat']],
  ], 'Vergleiche immer zwei Ansätze, die sich nur in einer Bedingung unterscheiden.'),
  () => { const s = pick([40, 50, 60]), k = R(28, 38); return T(`Von ${s} Samen keimen ${k}. Wie groß ist die Keimrate in Prozent? (auf ganze Prozent)`, [ap(k / s * 100, '%', 0)], `${k} : ${s} · 100 % ≈ <b>${N(round(k / s * 100, 0))} %</b>`, 'Gekeimte durch alle Samen.'); },
  PK([
    ['Eine Kirschblüte wird unter einem feinen Netz eingehüllt, sodass keine Insekten an sie gelangen. Was erwartest du?', 'Es entwickelt sich keine Kirsche, weil keine Bestäubung stattfindet', ['Es entsteht eine besonders große Kirsche', 'Die Blüte wird windbestäubt', 'Es entstehen Kirschen ohne Kern']],
    ['Warum bilden windbestäubte Pflanzen wie Gräser riesige Mengen Pollen, Insektenblüten aber weniger?', 'Der Wind trägt den Pollen zufällig – nur ein winziger Teil erreicht eine Narbe', ['Gräser sind größer', 'Insekten fressen keinen Pollen', 'Windpollen ist schwerer']],
    ['Ein Gärtner vermehrt eine besonders schöne Geranie mit Stecklingen statt mit Samen. Warum?', 'Stecklinge haben genau dieselben Eigenschaften wie die Mutterpflanze', ['Samen keimen bei Geranien nie', 'Stecklinge blühen nie', 'Samen sind giftig']],
  ], 'Verknüpfe Blütenbau, Bestäubung und Fortpflanzung.'),
  PK([
    ['Eine Probe färbt sich mit Iod-Lösung blauschwarz und hinterlässt keinen Fettfleck. Welches Lebensmittel kann es sein?', 'Kartoffel', ['Sonnenblumenkern', 'Erdnuss', 'Butter']],
    ['Eine Probe färbt sich mit Iod-Lösung nicht, hinterlässt aber einen deutlichen Fettfleck. Welches Lebensmittel passt?', 'Rapssamen', ['Weizenmehl', 'Kartoffel', 'Reis']],
  ], 'Kombiniere zwei Nachweise.'),
]);

P4('zelle', [
  () => { const ok = pick([5, 10, 15]), ob = pick([4, 10, 40]), g = ok * ob, z = pick([20, 30, 40]); return T(`Ein Mikroskop hat ein ${ok}-faches Okular und ein ${ob}-faches Objektiv. Wie groß ist die Gesamtvergrößerung? Eine Zelle ist im Bild ${N(z * g / 1000)} mm groß – wie groß ist sie wirklich (in µm)?`, [NUM(g, { l: 'Vergrößerung' }), NUM(z, { u: 'µm', l: 'Zelle' })], `${ok} · ${ob} = <b>${g}-fach</b><br>${N(z * g / 1000)} mm : ${g} = ${N(z / 1000)} mm = <b>${z} µm</b>`, '1 mm = 1 000 µm.'); },
  PK([
    ['Unter dem Mikroskop siehst du Zellen mit Zellwand und großer Vakuole, aber ohne Chloroplasten. Woher können sie stammen?', 'aus einer Zwiebelschuppe oder Wurzel – Pflanzenteile ohne Licht haben keine Chloroplasten', ['aus der Mundschleimhaut', 'aus einem Laubblatt', 'aus einem Bakterium']],
    ['Warum kann man mit dem Lichtmikroskop keine Viren sehen?', 'Sie sind kleiner, als das Lichtmikroskop noch getrennt auflösen kann', ['Sie sind durchsichtig', 'Sie bewegen sich zu schnell', 'Sie leben nur im Dunkeln']],
    ['Ein Präparat ist bei 400-facher Vergrößerung unscharf, bei 40-facher scharf. Was hast du vermutlich falsch gemacht?', 'Bei großer Vergrößerung mit dem Grobtrieb statt mit dem Feintrieb scharf gestellt', ['Die Lampe ist zu hell', 'Das Präparat ist zu dünn', 'Das Okular ist zu groß']],
  ], 'Verknüpfe Bau, Funktion und Arbeitsweise.'),
  () => { const h = pick([1, 2, 3]), t = pick([20, 30]), n = h * 60 / t; return T(`Eine Bakterienzelle teilt sich alle ${t} Minuten. Wie viele Zellen sind es nach ${h} Stunde(n), wenn alle überleben? (Start: 1 Zelle)`, [NUM(2 ** n, { u: 'Zellen' })], `${h} h = ${h * 60} min → ${n} Teilungen → 2<sup>${n}</sup> = <b>${N(2 ** n)}</b>`, 'Erst die Zahl der Teilungen bestimmen, dann verdoppeln.'); },
  PK([
    ['Warum besteht ein Elefant nicht aus riesigen Zellen, sondern aus sehr vielen kleinen?', 'Kleine Zellen haben im Verhältnis zu ihrem Volumen eine große Oberfläche für den Stoffaustausch', ['Große Zellen sind zu schwer', 'Große Zellen gibt es nicht', 'Kleine Zellen sind billiger']],
    ['Volvox ist eine Kugel aus vielen Grünalgenzellen; einige Zellen sind nur für die Fortpflanzung zuständig. Was zeigt das?', 'Arbeitsteilung zwischen Zellen – ein Schritt vom Einzeller zum Vielzeller', ['Volvox ist ein Tier', 'Alle Zellen sind gleich', 'Volvox ist ein Organ']],
  ], 'Denke an Oberfläche, Arbeitsteilung und Systemebenen.'),
]);

P4('mikroorganismen', [
  PK([
    ['Hefe-Ballon-Versuch: kaltes Wasser – Ballon schlaff; 30 °C – Ballon groß; 70 °C – Ballon schlaff. Wie erklärst du das Ergebnis bei 70 °C?', 'Die Hitze hat die Hefezellen abgetötet – es findet keine Gärung statt', ['Bei 70 °C entsteht zu viel Gas', 'Der Ballon ist geplatzt', 'Zucker löst sich bei 70 °C nicht']],
    ['Warum geht Hefeteig im Kühlschrank kaum auf, nach dem Herausnehmen aber schon?', 'Kälte verlangsamt die Gärung nur – die Hefe lebt und wird bei Wärme wieder aktiv', ['Kälte tötet die Hefe', 'Im Kühlschrank fehlt Zucker', 'Teig braucht Licht zum Aufgehen']],
  ], 'Vergleiche die Ansätze und denke an die Lebensbedingungen der Hefe.'),
  () => { const t = pick([20, 30]), h = pick([2, 3, 4]), s = pick([10, 100]), n = h * 60 / t; return T(`In einer warmen Kartoffelsuppe sind ${s} Bakterien. Sie teilen sich alle ${t} Minuten. Wie viele sind es nach ${h} Stunden?`, [NUM(s * 2 ** n, { u: 'Bakterien' })], `${n} Teilungen: ${s} · 2<sup>${n}</sup> = ${s} · ${N(2 ** n)} = <b>${N(s * 2 ** n)}</b>`, 'Zahl der Teilungen bestimmen; bei jeder verdoppelt sich die Anzahl.'); },
  PK([
    ['Warum hält sich Sauerkraut lange, obwohl es nicht gekühlt wird?', 'Milchsäurebakterien bilden Säure – im sauren Milieu können sich Fäulnisbakterien kaum vermehren', ['Weil Kohl giftig für Bakterien ist', 'Weil Sauerkraut trocken ist', 'Weil es Antibiotika enthält']],
    ['Ein Arzt verschreibt ein Antibiotikum für 7 Tage. Nach 3 Tagen geht es dem Patienten besser und er hört auf. Welches Risiko besteht?', 'Überlebende, widerstandsfähigere Bakterien vermehren sich – es können resistente Bakterien entstehen', ['Die Viren werden stärker', 'Es besteht kein Risiko', 'Das Antibiotikum wirkt danach besser']],
    ['Warum sammelt sich auf dem Grund eines Waldes nicht immer mehr Laub an?', 'Zersetzer bauen es zu Mineralstoffen, Kohlenstoffdioxid und Wasser ab', ['Der Wind weht es fort', 'Bäume nehmen das Laub wieder auf', 'Laub löst sich im Regen auf']],
  ], 'Verknüpfe Lebensweise der Mikroorganismen und Alltag.'),
  () => { const p = pick([[40, 60], [30, 70], [25, 75]]), m = pick([20, 30, 40]); return T(`Der Restmüll einer Familie wiegt ${m} kg pro Monat; davon sind ${p[0]} % Bioabfall, der eigentlich in die Biotonne gehört. Wie viele kg würde die Familie im Jahr weniger Restmüll haben, wenn sie richtig trennt?`, [ap(m * p[0] / 100 * 12, 'kg', 0)], `${p[0]} % von ${m} kg = ${N(m * p[0] / 100)} kg pro Monat; · 12 = <b>${N(m * p[0] / 100 * 12)} kg</b>`, 'Prozentwert pro Monat, dann mal 12.'); },
]);

P4('wirbellose', [
  () => { const a = R(14, 18), b = 20 - a; return CH(`Wahlversuch mit 20 Asseln, dreimal wiederholt: feucht ${a}, ${a - 1}, ${a + 1} Tiere; trocken ${b}, ${b + 1}, ${b - 1} Tiere. Welche Schlussfolgerung ist zulässig?`, 'Asseln bevorzugen feuchte Orte – das Ergebnis ist in allen Durchgängen ähnlich', ['Asseln bevorzugen trockene Orte', 'Ein Durchgang hätte gereicht', 'Das Ergebnis ist Zufall, weil nicht alle Asseln im Feuchten sitzen'], `Mittelwert feucht: ${a}; trocken: ${b}. Wiederholungen machen das Ergebnis zuverlässiger.`, 'Mehrheit und Wiederholung beachten.'); },
  PK([
    ['Warum ist eine Spinne kein Insekt, obwohl beide Gliederfüßer sind?', 'Sie hat 8 Beine und 2 Körperabschnitte, keine Fühler und keine Flügel', ['Weil sie Netze baut', 'Weil sie Fleisch frisst', 'Weil sie kleiner ist']],
    ['Warum kommen Regenwürmer nach starkem Regen an die Oberfläche?', 'Ihre Gänge sind mit Wasser gefüllt – sie atmen durch die Haut und bekommen dort zu wenig Sauerstoff', ['Sie wollen trinken', 'Sie werden vom Regen nach oben gespült', 'Sie suchen Sonnenlicht']],
    ['Warum bekämpft man Blattläuse im Garten lieber mit Marienkäfern als mit Insektiziden?', 'Marienkäfer fressen gezielt Blattläuse; Insektizide töten auch nützliche Insekten wie Bienen', ['Marienkäfer sind billiger als Wasser', 'Insektizide wirken nicht gegen Blattläuse', 'Blattläuse sind nützlich']],
  ], 'Verknüpfe Merkmale, Lebensweise und Umwelt.'),
  () => { const s = pick([10, 20, 50]), g = pick([3, 4, 5]); return T(`Ein Blattlausweibchen bringt ohne Befruchtung ${s} Junge zur Welt, die nach einer Woche selbst je ${s} Junge bekommen. Wie viele Blattläuse der ${g}. Generation stammen von einem Weibchen ab, wenn alle überleben?`, [NUM(s ** (g - 1), { u: 'Blattläuse' })], `${g - 1}-mal mal ${s}: ${s}<sup>${g - 1}</sup> = <b>${N(s ** (g - 1))}</b>`, 'Die erste Generation ist das Weibchen selbst.'); },
  PK([
    ['Der Asiatische Marienkäfer wurde zur Blattlausbekämpfung eingeführt. Heute gibt es weniger heimische Siebenpunkt-Marienkäfer. Warum?', 'Er konkurriert um dieselbe Nahrung, vermehrt sich stärker und frisst auch Larven anderer Marienkäfer', ['Er paart sich nicht', 'Er frisst keine Blattläuse', 'Heimische Marienkäfer fressen ihn']],
    ['Ein Obstbauer hat weniger Ernte, seit die Wildbienen in seiner Gegend selten geworden sind. Warum?', 'Ohne Bestäuber werden weniger Blüten bestäubt – es entstehen weniger Früchte', ['Wildbienen fressen Schädlinge', 'Bienen düngen den Boden', 'Bienen machen die Bäume größer']],
  ], 'Denke an Nahrungsbeziehungen und Folgen für das Ökosystem.'),
]);

P4('ernaehrung', [
  () => { const t = pick([['Müsli mit Milch', 60, 12, 10], ['Pizza-Stück', 45, 14, 18], ['Käsebrot', 30, 12, 14]]), [n, k, e, f] = t, E = k * 17 + e * 17 + f * 39, b = pick([10000, 11000]);
    return T(`${n}: ${k} g Kohlenhydrate, ${e} g Eiweiß, ${f} g Fett. Berechne die Energie in kJ und ihren Anteil am Tagesbedarf von ${N(b)} kJ (auf eine Nachkommastelle).`, [NUM(E, { u: 'kJ' }), ap(E / b * 100, '%', 1)], `${k} · 17 + ${e} · 17 + ${f} · 39 = <b>${N(E)} kJ</b><br>${N(E)} : ${N(b)} · 100 % ≈ <b>${N(round(E / b * 100, 1))} %</b>`, 'Erst die Energie, dann den Anteil.'); },
  PK([
    ['Speichel + Stärkelösung bei 37 °C, pH 7: nach 5 min keine Blaufärbung. Dasselbe mit etwas Salzsäure (pH 2): blau. Was folgt?', 'Das Speichel-Enzym arbeitet im neutralen Milieu, im sauren nicht – darum wirkt es im Magen kaum weiter', ['Salzsäure bildet Stärke', 'Das Enzym arbeitet nur im Sauren', 'Iod reagiert mit Säure']],
    ['Pepsin aus dem Magen zerlegt Eiweiß bei pH 2 gut, bei pH 7 kaum. Was zeigt der Vergleich mit dem Speichel-Enzym?', 'Jedes Enzym hat ein eigenes optimales Milieu, passend zu seinem Wirkort', ['Alle Enzyme arbeiten im Sauren', 'Pepsin zerlegt Stärke', 'Enzyme sind unabhängig vom pH-Wert']],
  ], 'Vergleiche die Bedingungen und denke an den Wirkort.'),
  PK([
    ['Bei einer Krankheit sind die Darmzotten abgeflacht. Welches Symptom erwartest du?', 'Mangelerscheinungen und Gewichtsverlust, weil weniger Nährstoffe ins Blut aufgenommen werden', ['Mehr Energie', 'Bessere Verdauung von Fett', 'Kein Unterschied']],
    ['Warum macht ein Vollkornbrot länger satt als ein gleich großes Weißbrot?', 'Die Ballaststoffe verlangsamen die Verdauung – die Glucose gelangt langsamer ins Blut', ['Vollkorn enthält mehr Fett', 'Weißbrot enthält keine Kohlenhydrate', 'Vollkorn wird gar nicht verdaut']],
  ], 'Verknüpfe Bau und Funktion des Verdauungssystems.'),
  () => { const g = pick([500, 600, 700]), w = pick([60, 70]); return T(`Ein Jugendlicher isst täglich ${g} kJ mehr, als er verbraucht. 1 kg Körperfett speichert etwa 30 000 kJ. Wie viele kg nimmt er in ${w} Tagen ungefähr zu? (auf eine Nachkommastelle)`, [ap(g * w / 30000, 'kg', 1)], `${g} kJ · ${w} = ${N(g * w)} kJ; : 30 000 ≈ <b>${N(round(g * w / 30000, 1))} kg</b>`, 'Überschuss aufsummieren und durch die Energie pro kg teilen.'); },
]);

P4('kreislauf', [
  () => { const sv = pick([70, 80]), p = R(65, 80), sv2 = pick([100, 110]), p2 = Math.round(sv * p / sv2); return T(`Das Herz eines Untrainierten pumpt ${sv} ml pro Schlag bei einem Ruhepuls von ${p}. Ein Ausdauersportler pumpt ${sv2} ml pro Schlag. Welchen Ruhepuls braucht er für dasselbe Herzminutenvolumen? (auf ganze Schläge)`, [NUM(sv * p, { u: 'ml', l: 'Herzminutenvolumen' }), ap(sv * p / sv2, 'pro Minute', 0, 'Puls Sportler')], `${sv} · ${p} = <b>${N(sv * p)} ml</b> pro Minute<br>${N(sv * p)} : ${sv2} ≈ <b>${N(round(sv * p / sv2, 0))}</b>`, 'Herzminutenvolumen = Schlagvolumen · Puls; dann umstellen.'); },
  PK([
    ['Bei einem Loch in der Scheidewand zwischen den Herzkammern fließt Blut von links nach rechts. Welche Folge hat das?', 'Sauerstoffreiches und sauerstoffarmes Blut mischen sich; das Herz muss mehr arbeiten', ['Das Blut wird sauerstoffreicher', 'Der Puls sinkt', 'Keine Folge']],
    ['Warum ist das Blut in der Lungenvene sauerstoffreich, obwohl „Vene“ im Namen steht?', 'Venen führen zum Herzen hin – die Lungenvene bringt das Blut aus der Lunge, wo es Sauerstoff aufgenommen hat', ['Weil sie dicker ist', 'Das stimmt nicht, sie führt sauerstoffarmes Blut', 'Weil sie vom Herzen wegführt']],
    ['Warum steigt beim Sport nicht nur der Puls, sondern auch die Atemfrequenz?', 'Die Muskeln brauchen für die Zellatmung mehr Sauerstoff und geben mehr Kohlenstoffdioxid ab', ['Weil man schwitzt', 'Weil die Lunge wächst', 'Weil das Blut dicker wird']],
  ], 'Verknüpfe Herz, Kreislauf, Atmung und Zellatmung.'),
  () => { const v = pick([.5, .6]), f = R(14, 18), fs = R(35, 45), vs = pick([1.5, 2, 2.5]); return T(`In Ruhe: Atemzugvolumen ${N(v)} l, Atemfrequenz ${f} pro Minute. Beim Laufen: ${N(vs)} l und ${fs} pro Minute. Wie groß ist jeweils das Atemminutenvolumen? Wievielmal so groß ist es beim Laufen? (auf eine Nachkommastelle)`, [ap(v * f, 'l', 1, 'Ruhe'), ap(vs * fs, 'l', 1, 'Laufen'), ap(vs * fs / (v * f), '', 1, 'Faktor')], `Ruhe: ${N(v)} · ${f} = ${N(v * f)} l; Laufen: ${N(vs)} · ${fs} = ${N(vs * fs)} l<br>${N(vs * fs)} : ${N(v * f)} ≈ <b>${N(round(vs * fs / (v * f), 1))}</b>`, 'Zuerst beide Werte, dann teilen.'); },
  PK([
    ['Ein Raucher hat 5 % seines Hämoglobins mit Kohlenstoffmonoxid blockiert. Was bedeutet das beim Treppensteigen?', 'Weniger Sauerstoff erreicht die Muskeln – er gerät schneller außer Atem, Herz und Lunge müssen mehr leisten', ['Er hat mehr Energie', 'Seine Lunge wird größer', 'Nichts, 5 % sind unwichtig']],
    ['Die Nieren filtern täglich etwa 180 l Vorharn, es entstehen nur etwa 1,5 l Harn. Was bedeutet das?', 'Über 99 % des Wassers werden zurück ins Blut geholt', ['Man muss 180 l trinken', 'Die Nieren verdunsten Wasser', 'Der Harn ist besonders verdünnt']],
  ], 'Verknüpfe Bau und Funktion mit Folgen für den Körper.'),
]);

P4('immunbiologie', [
  PK([
    ['Ein Kind hatte Masern. Drei Jahre später kommt es wieder mit Masernviren in Kontakt, wird aber nicht krank. Seine Freundin ist ungeimpft und erkrankt. Erkläre den Unterschied.', 'Das Kind hat Gedächtniszellen gegen Masern – sein Körper bildet sofort viele Antikörper; die Freundin muss erst eine Abwehr aufbauen', ['Das Kind hat zufällig Glück', 'Die Freundin hat schwächere Fresszellen', 'Masern treffen nur Mädchen']],
    ['Warum muss man jedes Jahr neu gegen Grippe geimpft werden, gegen Masern aber nur zweimal im Leben?', 'Grippeviren verändern ihre Antigene ständig; die alten Gedächtniszellen erkennen sie dann nicht mehr', ['Grippeimpfstoff ist schwächer', 'Masern sind harmloser', 'Grippe ist eine Bakterienkrankheit']],
    ['Warum wirkt Penicillin gegen Scharlach, aber nicht gegen eine Grippe?', 'Scharlach wird durch Bakterien verursacht, Grippe durch Viren – Antibiotika wirken nur gegen Bakterien', ['Grippe ist zu stark', 'Penicillin wirkt nur im Sommer', 'Scharlach ist ein Virus']],
  ], 'Antigen, Antikörper, Gedächtniszellen – und Bakterien oder Viren?'),
  () => { const g = pick([80, 85, 90, 95]), b = pick([20000, 50000]); return T(`In einer Stadt mit ${N(b)} Einwohnern sind ${g} % gegen Masern geimpft. Für einen sicheren Gemeinschaftsschutz braucht man 95 %. Wie viele Menschen müssten noch geimpft werden?`, [NUM(b * (95 - g) / 100, { u: 'Menschen' })], `Fehlen: 95 % − ${g} % = ${95 - g} %; ${95 - g} % von ${N(b)} = <b>${N(b * (95 - g) / 100)}</b>`, 'Differenz der Prozentsätze, dann Prozentwert.'); },
  () => { const t = pick([1, 2]), n = pick([10, 100]), d = pick([6, 8, 10]); return T(`Ein Virus vermehrt sich so, dass aus einer befallenen Zelle nach ${t} Tag(en) ${n} neue Viren frei werden, die je eine neue Zelle befallen. Wie viele Viren sind es nach ${d} Tagen, ausgehend von einem Virus, wenn die Abwehr noch nicht eingreift?`, [NUM(n ** (d / t), { u: 'Viren' })], `${d / t} Runden: ${n}<sup>${d / t}</sup> = <b>${N(n ** (d / t))}</b>. Darum ist die Inkubationszeit so wichtig – das Immunsystem muss schnell reagieren.`, 'Zahl der Runden bestimmen, dann potenzieren.'); },
  PK([
    ['Eine Mutter ist gegen eine Krankheit immun. Ihr Neugeborenes ist in den ersten Monaten ebenfalls geschützt, danach nicht mehr. Erkläre.', 'Antikörper der Mutter gelangen über Plazenta und Muttermilch zum Kind – eine natürliche passive Immunisierung, die abgebaut wird', ['Das Kind hat eigene Gedächtniszellen', 'Das Kind ist aktiv immunisiert', 'Babys können nicht krank werden']],
    ['Warum sind Antikörper „spezifisch“?', 'Jeder Antikörper passt nur zu einem bestimmten Antigen – wie ein Schlüssel zu einem Schloss', ['Sie wirken gegen alle Erreger', 'Sie werden nur im Magen gebildet', 'Sie fressen Bakterien']],
  ], 'Unterscheide aktive und passive Immunisierung.'),
]);

P4('entwicklung', [
  PK([
    ['In einem Zyklus steigt das Progesteron nach dem Eisprung an und bleibt dann hoch, statt nach etwa 12 Tagen wieder zu sinken. Was ist die wahrscheinlichste Erklärung?', 'Eine Schwangerschaft: Der Embryo erhält den Gelbkörper, der weiter Progesteron bildet', ['Der Eisprung ist ausgefallen', 'Die Menstruation kommt früher', 'Östrogen fehlt']],
    ['Warum verhindert die Pille eine Schwangerschaft?', 'Ihre Hormone verhindern die Reifung des Follikels und damit den Eisprung', ['Sie tötet die Spermien', 'Sie verschließt die Eileiter', 'Sie zerstört die Gebärmutter']],
    ['Warum ist Alkohol in den ersten Schwangerschaftswochen besonders gefährlich?', 'In dieser Zeit werden alle Organe angelegt; Alkohol gelangt über die Plazenta zum Embryo und kann Fehlbildungen auslösen', ['Weil die Mutter dann mehr trinkt', 'Weil die Plazenta Alkohol in Zucker verwandelt', 'Am Anfang ist Alkohol harmlos']],
  ], 'Verknüpfe Hormone, Zeitpunkte und Wirkungen.'),
  () => { const g = pick([3200, 3400, 3500]), f = pick([2, 3]), m = pick([4, 5, 6]); return T(`Ein Neugeborenes wiegt ${N(g)} g. Nach etwa ${m} Monaten hat sich sein Gewicht verdoppelt, nach einem Jahr verdreifacht. Wie viel wiegt es nach ${m} Monaten und nach einem Jahr (in kg)?`, [ap(2 * g / 1000, 'kg', 1, `${m} Monate`), ap(3 * g / 1000, 'kg', 1, '1 Jahr')], `2 · ${N(g)} g = <b>${N(2 * g / 1000)} kg</b>; 3 · ${N(g)} g = <b>${N(3 * g / 1000)} kg</b>`, '1 000 g = 1 kg.'); },
  () => { const p = pick([[.3, 'perfekt'], [7, 'typisch']]), f = pick([1000, 5000]); return T(`Der Pearl-Index der Pille ist bei perfekter Anwendung etwa 0,3, bei typischer Anwendung etwa 7. Wie viele Schwangerschaften mehr gibt es bei ${N(f)} Frauen in einem Jahr bei typischer statt perfekter Anwendung?`, [ap((7 - .3) * f / 100, '', 0)], `Perfekt: 0,3 · ${f / 100} = ${N(.3 * f / 100)}; typisch: 7 · ${f / 100} = ${N(7 * f / 100)}<br>Unterschied: <b>${N((7 - .3) * f / 100)}</b>`, 'Beide Anzahlen ausrechnen, dann subtrahieren.'); },
  PK([
    ['Warum schützt die Plazenta das Kind nicht vor allen Gefahren?', 'Kleine Teilchen wie Alkohol, Nikotin, manche Medikamente und Erreger gelangen durch sie hindurch', ['Sie schützt vor allem', 'Sie ist durchlässig für Blutzellen', 'Sie bildet Antibiotika']],
    ['Ein Mann und eine Frau verhüten mit der Pille. Warum empfiehlt die Ärztin trotzdem zusätzlich ein Kondom, wenn sie neue Partner haben?', 'Die Pille schützt nicht vor sexuell übertragbaren Infektionen', ['Die Pille wirkt nur zusammen mit dem Kondom', 'Kondome erhöhen die Hormonwirkung', 'Neue Partner vertragen die Pille nicht']],
  ], 'Schutz vor Schwangerschaft und vor Infektionen sind zwei verschiedene Dinge.'),
]);

P4('pflanzen', [
  () => { const m0 = pick([300, 400, 500]), a = R(15, 25), b = R(4, 8), h = pick([4, 5]); return CH(`Zwei gleiche Topfpflanzen (Erde mit Folie abgedeckt) stehen ${h} Stunden in der Sonne. Pflanze A (Blätter unten mit Vaseline bestrichen) verliert ${b} g, Pflanze B (unbehandelt) ${a} g. Was zeigt der Versuch?`, 'Die meiste Verdunstung läuft über die Spaltöffnungen an der Blattunterseite', ['Vaseline verdunstet Wasser', 'Pflanze A hat mehr Fotosynthese', 'Die Wurzeln verdunsten am meisten Wasser'], `Ohne offene Spaltöffnungen nur ${b} g statt ${a} g: Etwa ${Math.round((a - b) / a * 100)} % der Verdunstung laufen über die Blattunterseite.`, 'Vaseline verschließt die Spaltöffnungen.'); },
  () => { const n = R(3, 9), m = 180, o = 32, g = n * m; return T(`Eine Pflanze bildet durch Fotosynthese ${N(g)} g Glucose. Bei der Fotosynthese entstehen aus 180 g Glucose immer auch 192 g Sauerstoff. Wie viel Sauerstoff hat die Pflanze dabei abgegeben?`, [NUM(n * 192, { u: 'g' })], `${N(g)} g : 180 g = ${n}; ${n} · 192 g = <b>${N(n * 192)} g</b>`, 'Verhältnis gleich lassen: erst den Faktor bestimmen.'); },
  PK([
    ['Im Gewächshaus wird bei voller Sonne der Kohlenstoffdioxid-Gehalt der Luft erhöht – die Pflanzen wachsen schneller. Bei trübem Wetter hilft das kaum. Warum?', 'Bei trübem Wetter begrenzt das Licht die Fotosynthese, nicht das Kohlenstoffdioxid', ['Bei trübem Wetter gibt es kein CO₂', 'CO₂ wirkt nur nachts', 'Bei trübem Wetter ist es zu warm']],
    ['Wasserpest im Licht bildet bei 10 °C 8 Bläschen pro Minute, bei 25 °C 30, bei 45 °C 2. Welche Erklärung passt zu 45 °C?', 'Die hohe Temperatur schädigt die Enzyme der Fotosynthese', ['Bei 45 °C ist zu wenig Licht', 'Das Wasser verdunstet', 'Die Pflanze atmet nicht mehr']],
    ['Van Helmont gab der Weide 5 Jahre nur Regenwasser. Die Pflanze wuchs um 74 kg, die Erde verlor 57 g. Welche Deutung ist nach heutigem Wissen richtig?', 'Die Masse stammt vor allem aus Kohlenstoffdioxid der Luft und Wasser; aus der Erde kamen nur wenige Mineralstoffe', ['Die Masse stammt nur aus dem Wasser', 'Die Masse stammt aus der Erde', 'Die Weide hat Sauerstoff gespeichert']],
  ], 'Finde den begrenzenden Faktor.'),
  PK([
    ['Eine Gurkenscheibe in Salzwasser wird schlaff, in Leitungswasser bleibt sie knackig. Ein Mensch trinkt Meerwasser gegen Durst. Was passiert in seinem Körper?', 'Den Körperzellen wird durch Osmose Wasser entzogen – der Durst wird schlimmer', ['Die Zellen nehmen Wasser auf', 'Das Salz wird ausgeatmet', 'Nichts']],
    ['Nach dem Ausbringen von zu viel Gülle steigt der Nitratgehalt im Brunnenwasser. Warum?', 'Die Pflanzen nehmen nicht alles Nitrat auf, der Rest wird vom Regen ins Grundwasser gespült', ['Gülle enthält kein Nitrat', 'Nitrat verdunstet in den Brunnen', 'Pflanzen geben Nitrat ab']],
    ['Warum wächst Getreide auf einem Feld trotz viel Stickstoffdünger schlecht, wenn Phosphat fehlt?', 'Der knappste Nährstoff begrenzt das Wachstum (Gesetz des Minimums)', ['Stickstoff ist giftig', 'Getreide braucht keinen Phosphor', 'Zu viel Dünger hilft immer']],
  ], 'Verknüpfe Osmose, Düngung und Umwelt.'),
]);
}
