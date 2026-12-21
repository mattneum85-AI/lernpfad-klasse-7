# Qualitätssicherung

← [Zur Übersicht](../DOKUMENTATION.md)

- **Automatischer Test:** Jeder Aufgabentyp wurde 300-mal erzeugt, insgesamt 90 600 Aufgaben. Geprüft wurde dreierlei: keine Programmfehler, kein „NaN/undefined“ im Text, und die eigene Musterlösung wird von der Antwortprüfung als richtig erkannt. Dazu kommen Stichproben für die Eingabeformate. Ergebnis: 0 Fehler.
- **Dabei gefunden und behoben:**
  - eine Endlosschleife bei der Noten-Durchschnittsaufgabe
  - periodische Grammzahlen bei der Rezeptaufgabe (jetzt auf ganze Gramm gerundet)
  - eine triviale Aufgabe der Form a/b : a/b
  - Aufgaben gleichen Typs direkt hintereinander
- **Sichtprüfung:** Startseite, Modulseite und Arbeitsblatt wurden im Browser (Edge) angesehen, ein Probe-Arbeitsblatt wurde als PDF gedruckt: 3 Seiten Aufgaben und 1 Lösungsseite.
- **Profi-Stufe und Wissensfragen (Schritte 18 und 19):** Jeder Profi-Aufgabentyp wurde 200-mal im Browser (Edge, ohne Fenster) erzeugt, insgesamt 34 200 Aufgaben: keine Programmfehler, kein „NaN/undefined“, jede Auswahlaufgabe mit mindestens 3 verschiedenen Antworten. Gefunden und behoben: Bei 1:1-Salzen (z. B. NaNO₃) hatte die Formel-Auswahl nur 2 Antworten. Alle 42 Module haben mindestens 3 Wissensfragen; das Arbeitsblatt wurde in allen drei Fächern angesehen.
- **Biologie (Schritt 20):** Jeder Aufgabentyp aller Stufen wurde 200-mal erzeugt, insgesamt 51 600 Aufgaben: keine Programmfehler, kein „NaN/undefined“, jede Auswahlaufgabe mit verschiedenen Antworten und gültiger Lösung. Fachbegriff-Prüfung mit Stichproben (Artikel, Kleinschreibung, Tippfehler, falscher Begriff). Alle 51 Skizzen sind an ihrem Abschnitt eingefügt (keine fehlende Überschrift) und wurden auf Screenshots angesehen; abgeschnittene und überlappende Beschriftungen wurden korrigiert. Vorher behoben: mehrdeutige Aufgaben (z. B. Mimose als Beispiel für Bewegung, Nahrungsketten mit zwei möglichen Antworten). Startseite, Modulseite, Lehrplan und Arbeitsblatt-Seite öffnen ohne Fehler. Ein gedrucktes Biologie-Arbeitsblatt wurde noch nicht angesehen.
- **Englisch (Schritt 21):** Jeder Aufgabentyp aller Stufen wurde 200-mal erzeugt, insgesamt 42 800 Aufgaben: keine Programmfehler, kein „NaN/undefined“, jede Auswahlaufgabe mit verschiedenen Antworten, jede Musterlösung wird von der Textprüfung als richtig erkannt. Stichproben für Kurz- und Langformen und den Tippfehler-Hinweis. Gefunden und behoben: sieben fehlende unregelmäßige Verben (z. B. „were breaked“), Leerzeichen vor Satzzeichen, überlappende Beschriftungen in den Zeitstrahlen.
- **Vokabeltrainer (Schritt 22):** Alle Musterlösungen der 803 Karten in allen 4 Stufen und beiden Richtungen geprüft (auch jede Variante mit und ohne Klammerteil): 0 Fehler. Stichproben für Artikel, Umlaute, Kurzformen, gleichbedeutende Wörter, Tippfehler und Verbformen. Simulation mit 1500 Karten je Stufe (davon einige anfangs fast immer falsch beantwortet): keine Karte zweimal direkt hintereinander, Fehlerwörter kommen regelmäßig wieder, neue Wörter kommen weiter dazu.
- **Lernfortschritt (Schritt 23):** Alle fünf Fächer mit zufälligen Übungsdaten gefüllt und die Seiten „Fortschritt“ sowie die Zugangsseite im Browser angesehen (Screenshots). Kennzahlen, Tagesbalken, Kästen und Tabellen stimmen mit den Daten überein; die Zugangsseite liest die Zusammenfassungen aller Fächer (Dateien per Doppelklick, Edge).
- **Zugänglichkeit und Datenschutz (Schritt 26):** Jeder Aufgabentyp aller Fächer und Stufen 200-mal erzeugt, insgesamt rund 301 000 Aufgaben: keine Programmfehler, kein „NaN/undefined“. Für die 44 neuen Typen (8 800 Aufgaben) zusätzlich: Die Musterlösung wird als richtig erkannt, die umgekehrte Reihenfolge nicht (außer bei ausdrücklich erlaubten Alternativen), beim Zahlenstrahl ist genau ein Strich richtig, beim Winkel genau eine Stellung (beim Schätzen der 10°-Spielraum), die Papierfassung wird erzeugt. Bedienung im Browser (Edge ohne Fenster) durchgespielt: Karten antippen, zurücktippen, ziehen, mit Pfeiltasten verschieben; Hinweis bei fehlender Karte zählt nicht; richtig/falsch mit Rückmeldung; Zahlenstrahl und Winkel per Regler und per Tippen; Fokus nach Seitenwechsel und nach „Nächste Aufgabe“; Merkwissen-Abschnitte und „Alle aufklappen“; Lesehilfe setzt und speichert Schriftgröße, Zeilenabstand und Farben. Datenschutz: Schrift Lexend lädt lokal, kein Verweis auf Google Fonts; die Sicherheitsregel blockierte im Test ein absichtlich eingebautes fremdes Bild und einen fremden Datenabruf; Einzeldateien, Ordner-Version und Zugangsseite laden ohne Regelverstoß. Bildschirmfotos auf Rechner- und Tablet-Breite angesehen; dabei gefunden und behoben: Satzbau-Karten standen untereinander (Klassenname doppelt vergeben), Beschriftung „0°“ lag auf dem Schenkel, doppelter Rahmen bei Brüchen auf dem Arbeitsblatt. Ein gedrucktes Arbeitsblatt mit den neuen Aufgaben wurde noch nicht auf Papier angesehen.

## Tests im Projekt (seit Schritt 27)
Die Prüfungen liegen jetzt im Ordner `tests/` und lassen sich jederzeit wiederholen (Windows, Microsoft Edge nötig, kein weiteres Programm):
```powershell
powershell -ExecutionPolicy Bypass -File tests\test.ps1
```
Der Aufruf dauert einige Minuten. Mit `-Nur aufgaben,datenschutz` laufen nur einzelne Prüfungen (`build`, `statisch`, `aufgaben`, `seiten`, `bedienung`, `vokabeln`, `datenschutz`, `ordner`), mit `-Wiederholungen 50` weniger Aufgaben je Typ (Standard 200), mit `-Ausfuehrlich` werden auch die bestandenen Zeilen gezeigt. Am Ende steht „Alles in Ordnung“ oder die Zahl der Fehler (Rückgabewert 1).

| Prüfung | Was sie sicherstellt |
|---|---|
| `build` | Einzeldateien, Fach-Startseiten, Schrift-CSS und Cache-Version sind aktuell (`build.ps1 -Check`) |
| `statisch` | jede Seite hat die Sicherheitsregel, lädt nichts von fremden Adressen, externe Links mit `noopener noreferrer` |
| `aufgaben` | jeder Aufgabentyp aller Stufen 200-mal: keine Fehler, kein „NaN/undefined“, Musterlösung wird anerkannt, Auswahlaufgaben ohne doppelte Antworten, Aufgaben für die Hand eindeutig lösbar |
| `seiten` | alle Seiten, jedes Thema in allen Stufen, Arbeitsblatt (60/40/6 Aufgaben), Fehlerheft, Mischtraining, Fortschritt mit Übungsdaten, tote Links |
| `bedienung` | Karten legen (Tippen, Ziehen, Pfeiltasten), Zahlenstrahl, Winkel, Fokus, Lesehilfe, Arbeitsblatt mit Hand-Aufgaben (Mathe) |
| `vokabeln` | Wächter: Eine absichtlich bösartige Wortliste (HTML und Skripte in Wort, Thema und Satz) darf in keiner Stufe fremdes HTML einfügen oder Code ausführen |
| `sicherung` | Lernstand-Datei: Format, nur bekannte Schlüssel, Einlesen auf leerem Gerät, weiter fortgeschrittener Stand wird nie überschrieben, kaputte und bösartige Dateien (Text statt Zahl, fremde Schlüssel) werden abgewiesen, Kasten auf der Fortschrittsseite |
| `datenschutz` | zur Laufzeit: nichts wird von außen geladen, die Sicherheitsregel sperrt fremde Bilder, Abrufe, Skripte und Rahmen, nur bekannte Speicherschlüssel, keine Cookies; für Einzeldateien, Ordner-Version und Zugangsseite |
| `ordner` | Ordner-Version und Zugangsseite laden ohne Fehler und zeigen Inhalt |

Die Prüfskripte fügt der Runner nur in eine Kopie der Seite ein (`_test_*.html`, danach gelöscht); die Seiten selbst enthalten keinen Testcode.

**Bei der Einführung gefunden und behoben (Schritt 27):**
- Chemie, Mischtraining: Es brach mit einem Fehler ab, weil das Fach nur ein Thema aus einem anderen Jahrgang hat (das Fundament) und vier Wiederholungsthemen erwartet wurden. Jetzt wird mit den aktuellen Themen aufgefüllt.
- Auswahlaufgaben mit doppelten Antworten, selten und zufällig: Brüche (periodischer Dezimalbruch), Gleichungen (Grundbereich), Physik (Messfehler suchen). Die Hilfsfunktionen für Auswahlantworten entfernen jetzt doppelte Antworten.
- Vokabeltrainer: Die Rückmeldung bei falscher Antwort gibt Text jetzt vorsorglich maskiert aus. Ein Angriff war vorher nicht möglich (die Meldung stammt aus festen Texten); der neue Test hält das fest.
