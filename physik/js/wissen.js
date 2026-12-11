// Physik – Wissensabfrage für das Arbeitsblatt („Das brauchst du“).
// Je Modul kurze Fragen nach Gesetz, Formel oder Vorgehen, die man für die Aufgaben braucht. [Frage, Antwort]
LP.WISSEN = Object.assign(LP.WISSEN || {}, {
  'messen': [
    ['Woraus besteht eine physikalische Größe?', 'Aus Zahlenwert und Einheit, z. B. l = 2,5 m.'],
    ['Wie rechnest du 3,5 km in m und 250 g in kg um?', '3,5 km = 3 500 m; 250 g = 0,25 kg.'],
    ['Was bedeutet Variablenkontrolle beim Experimentieren?', 'Immer nur eine Bedingung ändern, alle anderen gleich lassen.'],
    ['Wie gehst du bei einer Rechenaufgabe in Physik vor?', 'Gegeben und gesucht notieren; Einheiten anpassen; Formel aufschreiben; einsetzen; Ergebnis mit Einheit.'],
  ],
  'optik': [
    ['Wie lautet das Reflexionsgesetz? Wovon aus misst du die Winkel?', 'Einfallswinkel = Reflexionswinkel; beide misst man zum Lot.'],
    ['Wie entsteht ein Schatten?', 'Licht breitet sich geradlinig aus; hinter einem lichtundurchlässigen Körper kommt kein Licht an.'],
    ['Wie wird Licht beim Übergang von Luft in Glas gebrochen?', 'Zum Lot hin (in Glas ist der Winkel kleiner).'],
    ['Was ist der Brennpunkt einer Sammellinse?', 'Der Punkt, in dem sich parallel einfallende Strahlen hinter der Linse treffen.'],
  ],
  'koerper': [
    ['Wie berechnest du die Dichte? Wie stellst du nach m und V um?', 'ρ = m : V; m = ρ · V; V = m : ρ.'],
    ['Wie berechnest du die Geschwindigkeit? Wie stellst du um?', 'v = s : t; s = v · t; t = s : v.'],
    ['Wie rechnest du m/s in km/h um?', 'Mal 3,6 (1 m/s = 3,6 km/h); umgekehrt durch 3,6.'],
    ['Wie bestimmst du das Volumen eines unregelmäßigen Körpers?', 'Im Messzylinder eintauchen: Wasserstand danach minus Wasserstand davor.'],
  ],
  'waerme6': [
    ['Nenne die drei Arten der Wärmeübertragung.', 'Wärmeleitung; Wärmeströmung; Wärmestrahlung.'],
    ['Was passiert mit den meisten Körpern beim Erwärmen?', 'Sie dehnen sich aus (beim Abkühlen ziehen sie sich zusammen).'],
    ['Was ist die Anomalie des Wassers?', 'Wasser hat bei 4 °C die größte Dichte; Eis schwimmt, Seen frieren von oben zu.'],
    ['Wie liest du ein Thermometer richtig ab?', 'Auf Augenhöhe, am Ende der Flüssigkeitssäule, mit Einheit °C.'],
  ],
  'magnetismus': [
    ['Welche Pole ziehen sich an, welche stoßen sich ab?', 'Ungleichnamige ziehen sich an, gleichnamige stoßen sich ab.'],
    ['Welche Stoffe sind magnetisch?', 'Eisen, Nickel und Cobalt (und Legierungen daraus).'],
    ['Was passiert, wenn man einen Magneten zerbricht?', 'Jedes Stück hat wieder einen Nord- und einen Südpol.'],
    ['Wohin zeigt der Nordpol einer Kompassnadel und warum?', 'Nach Norden, weil dort der magnetische Südpol der Erde liegt.'],
  ],
  'kraefte': [
    ['Wie berechnest du die Gewichtskraft?', 'F<sub>G</sub> = m · g mit g = 9,81 N/kg auf der Erde.'],
    ['Wie lautet das Hebelgesetz? Von wo misst du die Arme?', 'Kraft · Kraftarm = Last · Lastarm; beide Arme von der Drehachse aus.'],
    ['Wie viel Kraft brauchst du am Flaschenzug mit n tragenden Seilstücken?', 'F = F<sub>G</sub> : n; dafür n-mal so viel Seil ziehen.'],
    ['Was sagt die Goldene Regel der Mechanik?', 'Was man an Kraft spart, muss man an Weg zusetzen; Kraft · Weg bleibt gleich.'],
    ['Wie berechnest du die Arbeit?', 'W = F · s (Kraft in Wegrichtung mal Weg), Einheit Nm = J.'],
  ],
  'strom': [
    ['Wie verhalten sich elektrische Ladungen zueinander?', 'Gleichnamige stoßen sich ab, ungleichnamige ziehen sich an.'],
    ['Was braucht ein geschlossener Stromkreis?', 'Eine Quelle, einen Verbraucher und einen geschlossenen Weg aus Leitern.'],
    ['Wie schaltest du Strommesser und Spannungsmesser?', 'Strommesser in Reihe, Spannungsmesser parallel zum Bauteil.'],
    ['Nenne drei Wirkungen des elektrischen Stroms.', 'Wärmewirkung; Lichtwirkung; magnetische Wirkung (auch chemische Wirkung).'],
  ],
  'waerme78': [
    ['Wie lautet die Grundgleichung der Wärmelehre?', 'Q = c · m · ΔT.'],
    ['Welche Einheiten setzt du ein, wenn c in kJ/(kg · K) gegeben ist?', 'm in kg, ΔT in K (ein Unterschied in °C ist gleich groß), Q kommt in kJ heraus.'],
    ['Was gilt beim Mischen zweier Wassermengen ohne Verluste?', 'Abgegebene Wärme des warmen = aufgenommene Wärme des kalten Wassers.'],
    ['Warum steigt die Temperatur beim Schmelzen nicht?', 'Die zugeführte Energie wird zum Lösen der Teilchenordnung gebraucht.'],
  ],
  'druck': [
    ['Wie berechnest du den Druck? Welche Einheit?', 'p = F : A; 1 Pa = 1 N/m²; 1 bar = 100 000 Pa.'],
    ['Wovon hängt der Druck in einer Flüssigkeit ab?', 'Von der Tiefe und der Dichte der Flüssigkeit (nicht von der Gefäßform).'],
    ['Wie lautet das Archimedische Gesetz?', 'Die Auftriebskraft ist so groß wie die Gewichtskraft der verdrängten Flüssigkeit.'],
    ['Wann schwimmt, schwebt oder sinkt ein Körper?', 'Auftrieb größer als Gewichtskraft → steigt/schwimmt; gleich → schwebt; kleiner → sinkt.'],
  ],
  'gase': [
    ['Wie rechnest du °C in Kelvin um?', 'T = ϑ + 273.'],
    ['Was gilt bei gleicher Temperatur für Druck und Volumen eines Gases?', 'p · V bleibt gleich (halbes Volumen → doppelter Druck).'],
    ['Wie lautet das allgemeine Gasgesetz?', 'p<sub>1</sub> · V<sub>1</sub> : T<sub>1</sub> = p<sub>2</sub> · V<sub>2</sub> : T<sub>2</sub>, T in Kelvin.'],
    ['Was sagt der erste Hauptsatz?', 'Zugeführte Wärme plus verrichtete Arbeit ändert die innere Energie des Gases.'],
  ],
  'stromkreise': [
    ['Wie lautet das Ohm’sche Gesetz? Wie stellst du um?', 'R = U : I; I = U : R; U = R · I.'],
    ['Was gilt in der Reihenschaltung?', 'Überall dieselbe Stromstärke; Spannungen und Widerstände addieren sich.'],
    ['Was gilt in der Parallelschaltung?', 'An allen Zweigen dieselbe Spannung; die Ströme addieren sich.'],
    ['Wie berechnest du Leistung und Energie?', 'P = U · I; E = P · t (z. B. kW · h = kWh).'],
  ],
});
