# Lernpfad Klasse 7

Schulbegleitender Lernpfad für die 7. Klasse am Gymnasium in Sachsen-Anhalt, aufgebaut nach den Fachlehrplänen des Landes.

- **Mathematik:** Fundament Klasse 1–4 und 5/6, dazu Klasse 7
- **Physik:** Fundament Klasse 6, dazu Klasse 7/8
- **Chemie:** Rüstzeug aus Physik und Mathe, dazu Klasse 7/8
- **Biologie:** Fundament Klasse 5/6, dazu Klasse 7/8
- **Englisch:** Fundament Klasse 5/6 (Grammatik), dazu Klasse 7/8 mit Landeskunde und Redemitteln; Antworten werden getippt, Sätze lassen sich vorlesen; Vokabeltrainer mit Karteikasten (Wörter aus Klasse 3/4 bis 7, eigene Wörter einfügbar)
- **Geographie:** Fundament Klasse 5/6 (Erde, Deutschland, Europa), dazu Klasse 7/8 nach den Kapiteln von Diercke 7/8; Klimadiagramme lesen und auswerten
- **Geschichte:** Fundament Klasse 5/6 (Frühgeschichte bis mittelalterliche Stadt), dazu Klasse 7/8 (Klasse 7: Entdeckungen bis Französische Revolution; Klasse 8: 19. Jahrhundert); Zeitstrahl-Aufgaben und Quellenkritik

Jedes Fach bietet:
- Merkwissen
- Aufgaben in drei Stufen mit Selbstkontrolle, dazu die Profi-Stufe ★★★★ für sehr schwere Aufgaben
- Mischtraining und Fehlerheft
- Fortschrittsseite für Kind und Eltern (je Thema und Stufe, letzte 14 Tage, druckbar); die Zugangsseite zeigt den Stand aller Fächer
- Arbeitsblätter zum Ausdrucken mit Wissensabfrage („Das brauchst du“) und Lösungsblatt
- Übungen zum Anfassen bzw. Versuche zum Selbermachen
- Aufgaben für die Hand am Bildschirm: Karten ordnen und zuordnen, Punkt auf dem Zahlenstrahl oder Zeitstrahl verschieben, Winkel einstellen
- Merkwissen in aufklappbaren Abschnitten mit „Das musst du können“ zum Selbst-Abfragen
- Lesehilfe „Ansicht“: größere Schrift, weiterer Zeilenabstand, hell oder dunkel

Alles läuft offline im Browser, ohne Anmeldung. Der Fortschritt bleibt im Browser des Geräts. Die Seiten laden nichts von fremden Servern, auch keine Schriften (eine Sicherheitsregel im Browser sperrt das).

## Benutzen

- **Am Rechner:** `index.html` doppelklicken und ein Fach wählen.
- **Im Netz / auf dem Tablet:** die GitHub-Pages-Adresse dieses Repositorys öffnen und „Zum Home-Bildschirm“ wählen.

## Ändern

Die Quelltexte liegen in `gemeinsam/`, `mathe/js/`, `physik/js/`, `chemie/js/`, `biologie/js/`, `englisch/js/`, `geographie/js/` und `geschichte/js/`. Nach jeder Änderung die Einzeldateien neu bauen:

```powershell
powershell -ExecutionPolicy Bypass -File build.ps1
```

Prüfen (Windows mit Microsoft Edge, dauert einige Minuten):

```powershell
powershell -ExecutionPolicy Bypass -File tests\test.ps1
```

Die Fach-`index.html` und die Einzeldateien werden gebaut und nicht von Hand geändert; die Vorlage dafür ist `gemeinsam/fach-vorlage.html`.

Ausführliche Beschreibung, Aufbau und Quellen: [DOKUMENTATION.md](DOKUMENTATION.md).
