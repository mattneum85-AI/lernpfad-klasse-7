# Physik

← [Zur Übersicht](../DOKUMENTATION.md)

**Grundlage:** [Fachlehrplan Physik Gymnasium Sachsen-Anhalt, Stand 01.08.2022](https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/FLP_Physik_Gym_01082022_swd.pdf). Physik beginnt am Gymnasium in Klasse 6, danach kommt der Doppeljahrgang 7/8. Der Lernpfad nimmt Klasse 6 als Fundament und Klasse 7/8 als aktuellen Stoff. Wie in Mathe gibt es in jedem 7/8-Modul das Häkchen „Im Unterricht schon behandelt“. Gerechnet wird mit g = 9,81 N/kg.

## Fundament Klasse 6
| Modul | Inhalte | baut auf |
|---|---|---|
| Größen & Messen | Größen, Einheiten umrechnen, Mittelwert, Messfehler, Variablenkontrolle, Pendel | – |
| Licht & Optik | Lichtquellen, Schatten, Finsternisse, Reflexionsgesetz, Brechung, Sammellinse, Lochkamera | Messen |
| Dichte & Bewegung | Teilchenmodell, Aggregatzustände, Dichte, Geschwindigkeit, s-t-Diagramme | Messen |
| Temperatur | Celsius, Kelvin, Fahrenheit, Wärmeübertragung, Ausdehnung, Anomalie des Wassers, Abkühlkurven | Dichte & Bewegung |
| Magnetismus | Pole, Feldlinien, Erdmagnetfeld, Kompass, Elementarmagnete | – |

## Klasse 7/8
| Modul | Inhalte | baut auf |
|---|---|---|
| Kräfte & Energie | Gewichtskraft, Kräfte addieren, Wechselwirkung, Hooke, ein- und zweiseitiger Hebel, feste und lose Rolle, Flaschenzug, schiefe Ebene mit Kräftezerlegung, Rollstuhlrampe, Reibung (Haft-, Gleit-, Rollreibung, messen mit dem Kraftmesser, erwünscht/unerwünscht; Vorgriff auf Klasse 9 ohne Formel und ohne Reibungszahl), Arbeit, Energieerhaltung, Wirkungsgrad | Dichte & Bewegung, Messen |
| Strom | Ladung, Leiter, Wirkungen des Stroms, Stromstärke, Spannung, Messgeräte, Sicherheit | Magnetismus |
| Wärmeenergie | Q = c · m · ΔT, Mischtemperatur, Schmelzen und Sieden, Sonnenkollektor | Temperatur, Dichte |
| Druck & Auftrieb | Auflagedruck, Hydraulik, Schweredruck, Archimedes, Schwimmen und Sinken, Ballon | Kräfte, Dichte |
| Gase & Motoren | Gasgesetze (Kelvin!), 1. Hauptsatz, Viertaktmotor, Kühlschrank, Wärmepumpe | Druck, Wärmeenergie |
| Stromkreise | Ohm'sches Gesetz, Reihe und parallel, Widerstand eines Drahts, Leistung, Energiekosten, Elektromagnet, Motor | Strom |

Insgesamt 11 Module mit 257 Aufgabentypen in drei Stufen (davon 7 zum Ziehen und Einstellen: Einheiten zuordnen, Dichte ordnen, Thermometer einstellen, Viertakt, Energieumwandlung; `physik/js/hand.js`), dazu 44 Profi-Aufgabentypen (4 je Thema, `physik/js/profi.js`), und Skizzen: Spiegel, Diagramme, Linse, Hebel, Schaltpläne, Magnete. Im Merkwissen stehen **47 anschauliche Bilder**, 2–10 pro Thema. Beispiele: Teilchenmodell, Strahlengang an der Linse, Feldlinien, Kraftpfeile, Hebel und Flaschenzug, schiefe Ebene mit Kräftezerlegung, Reibungsarten, Tragfläche, Stromkreis mit Messgeräten, Erwärmungskurve, Hydraulik, Auftrieb, Viertaktmotor und Elektromagnet. Alle sind selbst gezeichnet (SVG), funktionieren offline, drucken scharf und passen sich dem dunklen Modus an. Zu jedem Modul gibt es drei **Versuche zum Selbermachen** mit Dingen aus dem Haushalt. Versuche mit Hitze oder Strom nur mit einem Erwachsenen und nur mit Batterien bis 9 V.

**Abgleich mit dem Schulbuch** (Universum Physik 7/8, Cornelsen, ISBN 978-3-06-420234-4): Verglichen wurden nur die Überschriften im Inhaltsverzeichnis, Texte wurden nicht übernommen. Ergänzt in `physik/js/buch.js`, mit 16 neuen Aufgabentypen:
- Kräfte & Energie: Trägheit, Schwerelosigkeit (ISS, Mond), Energieformen und Energieerhaltung, LED und Energielabel, von der Hypothese zum Gesetz.
- Strom: Schmelzsicherung, Bimetall, elektrische Klingel, Sicherungsautomat, FI-Schalter, Schutzleiter.
- Wärmeenergie: Mayer und Joule („Wärme ist Energie“), Verdunstungskälte.
- Druck & Auftrieb: Luftdruck und Wetter (etwa 1 hPa weniger pro 8 m Höhe), U-Boot.
- Gase & Motoren: absoluter Nullpunkt, Kälterekord, Supraleitung, allgemeines Gasgesetz, Wärmekraftmaschinen und Dieselmotor.
- Stromkreise: LDR, NTC, Potentiometer, Elektroinstallation im Haus (parallel, 16 A).

„Kraft und Bewegung“ (Beschleunigung) gehört laut Lehrplan zu Klasse 9 und steht nur qualitativ (Trägheit) im Lernpfad.

**Abgleich mit frustfrei-lernen.de** ([Physik-Übersicht](https://www.frustfrei-lernen.de/physik/physik-uebersicht.html), [Klasse 6](https://www.frustfrei-lernen.de/physik/physik-klasse-6.html), [7](https://www.frustfrei-lernen.de/physik/physik-klasse-7.html), [8](https://www.frustfrei-lernen.de/physik/physik-klasse-8.html)):
- Die Themen passen zum Lehrplan. Die Reihenfolge ist dort anders, weil die Seite keinem Bundesland folgt.
- Magnetismus und Temperatur stehen in Sachsen-Anhalt schon in Klasse 6.
- Die Seite bietet nur wenige Übungsseiten mit je 2–3 Aufgaben (Dichte, Ohm'sches Gesetz, Leistung, Linsen). Zu Hebel, Druck, Auftrieb und Wärmekapazität gibt es dort keine.
- Alle Aufgaben hier sind selbst geschrieben, Texte wurden nicht übernommen.
