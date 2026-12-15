# Chemie

← [Zur Übersicht](../DOKUMENTATION.md)

**Grundlage:** [Fachlehrplan Chemie Gymnasium Sachsen-Anhalt, Stand 01.08.2022](https://www.bildung-lsa.de/files/b45de329c361a40a2f0a7211902d5815/FLP_Chemie_Gym_01082022_swd.pdf) und die [Ergänzenden fachspezifischen Hinweise 2025](https://www.bildung-lsa.de/files/4c5b6a56e524f226b482155fa029bd4f/Erg_nzende_fachspezifische_Hinweise_2025_Chemie.pdf). Chemie beginnt in Klasse 7 mit dem Doppeljahrgang 7/8. Vorne steht deshalb ein Modul „Rüstzeug“ mit dem nötigen Vorwissen aus Physik 6 und Mathe. Alle acht Kompetenzschwerpunkte haben je ein Modul.

| Modul | Kompetenzschwerpunkt | Inhalte |
|---|---|---|
| Rüstzeug (F) | – | Teilchenmodell, Dichte, Temperatur, Dreisatz und Prozent für Chemie |
| Stoffe & Labor | Chemie als Naturwissenschaft beschreiben | Sicherheit und GHS, Laborgeräte, Brenner, Stoffeigenschaften, Aggregatzustände, Reinstoff/Gemisch, Trennverfahren, chemische Reaktion |
| Metalle & Atombau | Stoffklasse der Metalle untersuchen | Metalleigenschaften, Metallbindung, Atombau (Kern-Hülle, Schalen), PSE, Legierungen, Redoxreihe einfach |
| Luft & Verbrennung | Bestandteile der Luft charakterisieren | Luftzusammensetzung, Nachweise, Oxidation, Branddreieck, Energie bei Reaktionen, Reaktionsgleichungen und Ausgleichen, Massenerhaltung, Katalysator (Vorgriff) |
| Wasser & Ionen | Wasser als besonderes Oxid analysieren | Wasser als Oxid, Knallgas, Hofmann-Apparat, Dipol, Ionen und Ionenbildung, Ionengitter, Hydratation |
| Säuren | Reaktion von Nichtmetalloxiden mit Wasser untersuchen | saure Lösungen, Säuren aus Nichtmetalloxiden, saurer Regen, Indikatoren, H₃O⁺ (Vorgriff) |
| Basen & pH | Reaktion von Metalloxiden mit Wasser untersuchen | Hydroxide, Laugen, pH-Skala, Alltags-pH, Faktor 10 (Zusatz, Vorgriff) |
| Neutralisation & Salze | Neutralisation als eine Salzbildungsreaktion erläutern | Neutralisation, Salzformeln, Salzbildung, Salz in der Region (Halle, Bad Dürrenberg, Schönebeck, Staßfurt) |
| Systematik & Nachweise | Säuren, Basen und Salze vergleichen und systematisieren | genetische Reihen, Nachweisreaktionen, Vergleich der Stoffklassen, Umwelt |

Insgesamt 9 Module mit **186 Aufgabentypen** in drei Stufen (davon 4 zum Ziehen: pH-Werte ordnen, Elementsymbole und Trennverfahren zuordnen, Luftbestandteile ordnen; `chemie/js/hand.js`), dazu 36 Profi-Aufgabentypen (4 je Thema, `chemie/js/profi.js`), **38 Bildern im Merkwissen** und 14 Aufgabenskizzen (GHS, PSE, Atom, Gitter, Branddreieck, Hofmann, Energiediagramm, pH, NaCl-Gitter, Nachweise u. a.). Formeln werden als Auswahl abgefragt, Gleichungen mit einem Zahlenfeld je Stoff ausgeglichen. Zu jedem Modul gibt es **Versuche zum Selbermachen** mit Küchenmitteln, z. B. Rotkohl-Indikator, Chromatografie mit Kaffeefilter, Kristalle züchten. Versuche mit Hitze oder Strom nur mit einem Erwachsenen. Bei der Elektrolyse wird Natron verwendet, kein Kochsalz, weil dabei Chlor entstehen kann.

**Vorgriffe** sind vereinfacht und als „Vorgriff“ markiert, ohne neue Formelgrößen: H₃O⁺, Katalysator, Faktor 10 je pH-Stufe.

**Abgleich mit frustfrei-lernen.de** ([Chemie-Übersicht](https://www.frustfrei-lernen.de/chemie/chemie-uebersicht.html)): Chemie ist dort nicht nach Klassen sortiert, und eigene Seiten für Klasse 7/8 gibt es nicht. Die Grundlagen-Themen dort (Atombau, PSE, Trennverfahren, Luft, exotherm/endotherm, Mol) sind hier abgedeckt; Stoffmenge und molare Masse stehen in Sachsen-Anhalt schon im Lehrplan 7/8. Alle Aufgaben hier sind selbst geschrieben.

**Abgleich mit dem Schulbuch** (Chemie heute SI, Gesamtband, Westermann, ISBN 978-3-507-88009-2, für Klasse 7–10; [Inhaltsverzeichnis des Verlags](https://www.westermann.de/artikel/978-3-507-88009-2/Chemie-heute-SI-Aktuelle-Ausgabe-Gesamtband)): Verglichen wurden nur die Kapitelüberschriften, Texte wurden nicht übernommen. Ergänzt in `chemie/js/ergaenzung.js`, mit 19 neuen Aufgabentypen und 3 Versuchen:
- Stoffe & Labor: Löslichkeit und gesättigte Lösung (mit Rechenaufgaben), sicheres Entsorgen
- Metalle & Atombau: Element und Verbindung, Elementfamilien (Alkalimetalle, Erdalkalimetalle, Halogene, Edelgase)
- Luft & Verbrennung: Vom Erz zum Metall – Reduktion, Thermitverfahren, Hochofen, Stahl, Recycling. Das steht laut Lehrplan erst in Klasse 9/10 und ist darum als Vorgriff markiert, ohne Elektronenübergang.
- Wasser & Ionen: Trinkwasseraufbereitung und Kläranlage

Spätere Kapitel des Buchs (Kohlenwasserstoffe, Alkohole, Nährstoffe, Kunststoffe, Titration, Redox mit Elektronen) gehören zu Klasse 9/10 und fehlen hier bewusst.
