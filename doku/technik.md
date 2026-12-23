# Technik (für spätere Änderungen)

← [Zur Übersicht](../DOKUMENTATION.md)

## Dateien
```
learning course/
├── DOKUMENTATION.md           Einstieg in die Dokumentation (Schnellstart, Inhaltsverzeichnis)
├── doku/                      Dokumentation nach Themen (Fächer, Funktionen, Technik, Verlauf, Quellen …)
├── index.html                 Zugangsseite für alle Fächer (zeigt auch den Fortschritt je Fach)
├── build.ps1                  erzeugt alles Abgeleitete (Fach-`index.html`, Einzeldateien, Schrift-CSS, Cache-Version in `sw.js`); prüft, dass nichts von fremden Servern geladen wird; `-Check` meldet nur, ob etwas veraltet ist (als UTF-8 mit BOM speichern, sonst liest Windows PowerShell 5.1 Umlaute und „–“ falsch)
├── tests/                     automatische Prüfungen (`tests/test.ps1` startet alle; `tests/js/` enthält die Prüfskripte)
├── manifest.webmanifest       Web-App für das Tablet (gilt für alle Fächer)
├── sw.js                      Offline-Speicher (nur bei https-Hosting aktiv); der Cache-Name enthält einen Hash der Seiten und wird von build.ps1 gesetzt, nicht von Hand
├── icons/                     App-Symbole 180/192/512 px
├── gemeinsam/
│   ├── core.js                Zahlformat, Brüche, Term-Parser, Antwortprüfung, Skizzen (SVG)
│   ├── hand.js                Aufgaben für die Hand: Karten ordnen/zuordnen, Zahlenstrahl, Winkel (Anzeige, Ziehen, Prüfen, Papierfassung)
│   ├── ansicht.js             Lesehilfe „Ansicht“ (Schriftgröße, Zeilenabstand, Farben) und „Zum Inhalt springen“; auch auf der Zugangsseite
│   ├── schrift.css            Lexend als eingebettete Schrift (wird von build.ps1 erzeugt)
│   ├── schrift-hand.css       Caveat für die Zierzeile der Zugangsseite (wird von build.ps1 erzeugt)
│   ├── schrift/               Schriftdateien (woff2) mit Lizenzen (OFL) und LIESMICH.txt
│   ├── app.js                 Kern der Oberfläche: Speicherstand, Sterne, Aufgabenwahl, Übungsheft-Karte, Seitenwechsel
│   ├── seite-lernen.js        Seiten Lernpfad, Thema, Mischtraining, Fehlerheft
│   ├── seite-druck.js         Seite Arbeitsblatt zum Ausdrucken
│   ├── seite-fortschritt.js   Seite Fortschritt für Kind und Eltern
│   ├── seite-lehrplan.js      Seite Lehrplan
│   ├── sicherung.js           Lernstand sichern, teilen (OneDrive) und einlesen; Kasten auf Zugangsseite und Fortschrittsseite
│   ├── tabellen.js            beschriftet Tabellenzellen für das Handy
│   ├── fach-vorlage.html      gemeinsame Vorlage für die `index.html` aller Fächer
│   └── app.css                Gestaltung inkl. Druck-Layout (A4); jedes Fach hat eine eigene Farbe (data-fach)
├── mathe/
│   ├── Mathe-Lernpfad.html    fertige Einzeldatei (wird gebaut, nicht von Hand ändern)
│   ├── index.html             Seite für die Ordner-Version (wird aus Vorlage und `seite.json` gebaut, nicht von Hand ändern)
│   ├── seite.json             Titel, Beschreibung, Farbe, Menüpunkte und Skriptliste dieses Fachs
│   └── js/  m14.js, m56.js, m7.js (Module), koerper7.js (Körperdarstellung mit eigenen Bildern), ergaenzung.js (Lehrplan-Ergänzungen, Profi-Aufgaben Rationale Zahlen), profi.js (Profi-Stufe aller übrigen Themen), wissen.js (Wissensfragen fürs Arbeitsblatt), bilder.js (Bilder + Aufgabenskizzen LP.MB), praxis.js (Zum Anfassen), fach.js, hand.js (Aufgaben für die Hand)
├── physik/
│   ├── Physik-Lernpfad.html   fertige Einzeldatei (wird gebaut)
│   ├── index.html
│   └── js/  p6.js (Klasse 6 + Aufgabenskizzen), p78.js (Klasse 7/8), ergaenzung.js (Lehrplan-Ergänzungen), buch.js (Ergänzungen nach dem Schulbuch-Abgleich), profi.js (Profi-Stufe), wissen.js (Wissensfragen fürs Arbeitsblatt), bilder.js (Bilder im Merkwissen), praxis.js (Versuche), fach.js, hand.js (Aufgaben für die Hand)
├── chemie/
│   ├── Chemie-Lernpfad.html   fertige Einzeldatei (wird gebaut)
│   ├── index.html
│   └── js/  daten.js (Elemente, Ionen, Salze, Gleichungen, Formel-Helfer LP.CHEM), c7.js (Rüstzeug bis Wasser), c8.js (Säuren bis Systematik), bilder.js (Bilder + Skizzen LP.CF), praxis.js (Versuche), ergaenzung.js (Ergänzungen nach dem Schulbuch-Abgleich), profi.js (Profi-Stufe), wissen.js (Wissensfragen fürs Arbeitsblatt), fach.js, hand.js (Aufgaben für die Hand)
├── biologie/
│   ├── Biologie-Lernpfad.html fertige Einzeldatei (wird gebaut)
│   ├── index.html
│   └── js/  b56.js (Fundament 5/6, Helfer LP.BIO), b78a.js (Zelle, Mikroorganismen, Wirbellose), b78b.js (Mensch, Stoffwechsel der Pflanzen), bilder.js (Skizzen), praxis.js (Versuche), profi.js (Profi-Stufe), wissen.js (Wissensfragen), fach.js, hand.js (Aufgaben für die Hand)
├── englisch/
│   ├── Englisch-Lernpfad.html fertige Einzeldatei (wird gebaut)
│   ├── index.html
│   └── js/  e56.js (Fundament 5/6, Verbtabellen und Helfer LP.EN), e78a.js (Zeiten, Adjektive, Passiv, if-Sätze), e78b.js (Relativsätze, Reflexivpronomen, indirekte Rede, tags, Gerundium, Landeskunde, Redemittel), bilder.js (Zeitstrahlen), praxis.js (Zum Anfassen), profi.js (Profi-Stufe), wissen.js (Wissensfragen), fach.js, vokabeln.js (Vokabeltrainer mit Wortlisten, Zusatzseite #vokabeln), vokbsp.js (Beispielsätze zum Vokabeltrainer), hand.js (Aufgaben für die Hand)
├── geographie/
│   ├── Geographie-Lernpfad.html fertige Einzeldatei (wird gebaut)
│   ├── index.html
│   └── js/  g56.js (Fundament 5/6, Klimadaten und Klimadiagramme LP.GEO), g78a.js (Ordnungssysteme, Orient, Tropen), g78b.js (Erdgestalt, Asien, Russland, Weltmeer), bilder.js (Skizzen und Beispiel-Klimadiagramme), praxis.js (Modelle und Versuche), profi.js, wissen.js, fach.js (mit Schulbuch-Zuordnung), hand.js
└── geschichte/
    ├── Geschichte-Lernpfad.html fertige Einzeldatei (wird gebaut)
    ├── index.html
    └── js/  h56.js (Fundament 5/6, Helfer LP.GES für Jahreszahlen und Zeitleisten), h78a.js (Entdeckungen bis Französische Revolution, Klasse 7), h78b.js (Freiheit und Einheit bis Imperialismus, Klasse 8), bilder.js (Skizzen), praxis.js (Basteln, Nachspielen, Erkunden), profi.js, wissen.js, fach.js, hand.js (Zeitstrahl-Aufgaben)
```

Jedes Fach legt in `fach.js` fest:
- Speicherschlüssel, Titel und Dateiname
- die Stufen-Zeilen (Fundament und aktuelle Klasse)
- die Texte zu den Stufen
- die Lehrplan-Übersicht

Zusatzseiten wie den Vokabeltrainer hängt ein Fach über `LP.CFG.views` (Name → Funktion, die die Seite zeichnet) und `LP.CFG.acts` (Knopf auf der Startseite) an; den Menüpunkt und die Skripte trägt man in `seite.json` des Fachs ein (`navExtra`, `skripte`). Die `index.html` eines Fachs wird nie von Hand geändert: Sie entsteht aus `gemeinsam/fach-vorlage.html` und `seite.json`.

Ein neues Fach bekommt einen eigenen Ordner nach diesem Muster (mit `seite.json`), eine Zeile in `build.ps1` und `tests/test.ps1`, eine Farbzeile `:root[data-fach=…]` in `gemeinsam/app.css`, einen Eintrag in `FAECHER` von `gemeinsam/sicherung.js` und in der Dateiliste von `sw.js`, eine Karte, eine Farbe (`.card.…`, `.pgf .…`) und einen Eintrag im Feld `F` der Übersicht in `index.html` sowie die erwartete Kartenzahl in `tests/js/ordner.js`.

**Die Oberfläche in Teilen:** `app.js` hält den Zustand und die Helfer und reicht sie als Objekt `X` an die vier Seitenskripte `seite-*.js` weiter. Jede Seite liefert ihre Ansichten zurück (`viewStart`, `viewMod`, …); `route()` in `app.js` ruft sie auf. Die Seitenskripte müssen vor `app.js` geladen werden (steht in der Vorlage). Das globale Objekt `LP` und die Skripte statt ES-Module bleiben bewusst, damit die Seiten per Doppelklick ohne Server laufen.

Wie Änderungen getestet werden, steht unter [Qualitätssicherung](qualitaetssicherung.md); wie sie auf die Website kommen, unter [Website und Tablet](website.md#änderungen-veröffentlichen).

## Nach jeder Änderung die Einzeldateien neu bauen
```powershell
powershell -ExecutionPolicy Bypass -File build.ps1
```
Das Skript erzeugt zuerst die `index.html` jedes Fachs, bettet dann CSS und alle Skripte in `Mathe-Lernpfad.html`, `Physik-Lernpfad.html`, `Chemie-Lernpfad.html`, `Biologie-Lernpfad.html`, `Englisch-Lernpfad.html`, `Geographie-Lernpfad.html` und `Geschichte-Lernpfad.html` ein und bricht mit einer Meldung ab, wenn etwas fehlt. Zum Schluss setzt es die Cache-Version in `sw.js` (Hash über alle Seiten); die Version muss deshalb nicht mehr von Hand hochgezählt werden. `build.ps1 -Check` baut nichts, sondern meldet nur, ob Dateien veraltet sind (der Test nutzt das).
## Aufbau eines Moduls (z. B. in `m7.js` oder `p78.js`)
```js
M.push({ id, grade: '1-4' | '5/6' | '7' | '6' | '7/8', short, title, area, ks /* Lehrplan */, needs: [/* Modul-ids */],
  sum: `…Merkwissen als HTML…`,
  gens: { 1: [generator, …], 2: [...], 3: [...], 4: [/* Profi, optional */] } });
```
Die Profi-Aufgaben stehen getrennt in `js/profi.js` jedes Fachs und werden mit `P4('modul-id', [generator, …])` an `gens[4]` angehängt. Die Datei muss nach den Moduldateien geladen werden.

Die Wissensfragen für das Arbeitsblatt stehen in `js/wissen.js` jedes Fachs, je Modul 3 bis 5 Paare aus Frage und Antwort:
```js
LP.WISSEN = Object.assign(LP.WISSEN || {}, { 'modul-id': [['Frage?', 'Antwort.'], …] });
```
Ein Generator gibt `{ q, a, sol, hint, fig }` zurück:
- `q`: Aufgabentext
- `a`: Antwortfelder oder Auswahl
- `sol`: Lösungsweg
- `hint`: Tipp
- `fig`: optionale Skizze

Antworttypen: `num` (mit optionaler Toleranz `tol`), `frac`, `term` (Pflichtform `noparen` oder `paren`), `ineq`, `set`, `pf`, `between`, `choice`, `word` (Fachbegriff), `text` (Englisch).

Dazu kommen die Aufgaben für die Hand aus `gemeinsam/hand.js`. Bei ihnen ist `a` kein Feld-Array, sondern ein Objekt (nur Daten, damit es im Fehlerheft gespeichert werden kann):
```js
A.ord(['1/4', '1/2', '3/4'])                          // Karten in diese Reihenfolge bringen
A.ord(['25 %', '50 %'], { lab: ['1/4', '1/2'] })      // zuordnen: feste Begriffe links
A.ord(['If', 'it', 'rains,', …], { row: true, alt: [[…]] })  // Satzbau in einer Zeile, weitere richtige Reihenfolgen
A.nl(0, 8, 3, [[0, '0'], [8, '1']], { tol: 0 })      // Zahlenstrahl: Bereich in Strichen, Ziel, Beschriftungen
A.ang(135, { max: 180, step: 5, tol: 0, scale: true }) // Winkel einstellen, Winkelmesser sichtbar
```
Neue Typen hängt `LP.HADD('modul-id', stufe, [generator, …])` in `js/hand.js` des Fachs an. Die Oberfläche erkennt die Art über `LP.kind(task.a)`; `LP.HAND[art]` liefert Anzeige, Bedienung, Prüfung, Auflösung und die Papierfassung fürs Arbeitsblatt.

Datenschutz beim Ändern: In den Seiten nichts von fremden Adressen einbinden (keine Schriften, Bilder, Skripte aus dem Netz). Die Sicherheitsregel im Kopf jeder `index.html` würde es ohnehin blockieren, und `build.ps1` bricht dann ab.

Ein neues Fach oder Modul folgt demselben Muster. Neue Module erscheinen automatisch auf dem Lernpfad, im Mischtraining und im Arbeitsblatt. Zu jedem neuen Modul gehören außerdem Profi-Aufgaben in `profi.js` und Wissensfragen in `wissen.js`. Neue Skriptdateien in der `index.html` des Fachs eintragen; `build.ps1` bettet sie dann automatisch ein.
