# Speicherung und Datenschutz

← [Zur Übersicht](../DOKUMENTATION.md)

## Was gespeichert wird
- Fortschritt, Fehlerheft und Einstellungen speichert der **Browser auf dem jeweiligen Gerät** (localStorage, ein Schlüssel je Fach, z. B. `mathe-lernpfad-7.v1`; der Vokabeltrainer nutzt `englisch-vokabeln.v1`, dort liegen auch die eigenen Wörter; für die Übersicht auf der Zugangsseite legt jedes Fach zusätzlich `lernpfad7.sum.<fach>` ab, der Vokabeltrainer `lernpfad7.sum.vokabeln`). Die Lesehilfe („Ansicht“: Schriftgröße, Zeilenabstand, Farben) liegt unter `lernpfad7.ansicht`.
- **Gesamtübersicht offline:** Auf der Website (und auf dem Tablet) sieht die Zugangsseite alle Fächer. Beim Doppelklick auf die Dateien klappt das in Edge und Chrome. Firefox trennt den Speicher je Datei; dort bleibt die Übersicht auf der Zugangsseite leer, die Seite „Fortschritt“ im Fach funktioniert aber.
- **Sicherungsdatei:** Auf Wunsch wird der Lernstand in eine Datei geschrieben (`lernstand-klasse7.json`, siehe [Funktionen](funktionen.md)). Die Datei wählt man selbst aus; den Verweis darauf merkt sich der Browser in einer IndexedDB-Datenbank, den Zeitpunkt der letzten Sicherung im Schlüssel `lernpfad7.sicherung`. Es gibt keinen Server.
- **Abgleich über OneDrive:** Auf dem Handy übergibt „In OneDrive sichern“ die Datei an das Teilen-Menü des Geräts; hochladen tut die gewählte App (z. B. OneDrive), nicht die Seite. Am Rechner gleicht die OneDrive-App den Ordner ab, in den die automatische Sicherung schreibt. Ein direkter Abgleich über GitHub (öffentliches Repository) oder über eine Microsoft-Anmeldung wurde bewusst nicht eingebaut, damit die Sicherheitsregel nur eigene Dateien zulässt.
- **Lernempfehlungen** werden im Browser aus dem gespeicherten Lernstand berechnet; nichts wird dafür verschickt.
- **Folge:** Ein anderer Rechner oder Browser beginnt bei null. Wer den Browserverlauf samt Websitedaten löscht, löscht auch den Fortschritt.
- Die Seite enthält keine persönlichen Daten. Es gibt kein Konto, keine Statistik und keine Werbung.

## Keine Verbindung zu fremden Servern
Beim Üben wird nichts verschickt und nichts nachgeladen. Damit das so bleibt, gibt es drei Sicherungen:

1. **Schriften liegen im Projekt.** Lexend und Caveat stecken direkt in den Seiten (`gemeinsam/schrift/`, Lizenz SIL Open Font License). Früher kamen sie von Google Fonts; dabei ging bei jedem Öffnen die IP-Adresse des Geräts an Google. Das ist seit dem 15.12.2026 abgestellt.
2. **Sperre im Browser (Content-Security-Policy).** Jede Seite trägt im Kopf eine Regel, die nur eigene Dateien zulässt. Der Browser verweigert damit Bilder, Schriften, Skripte und Datenabrufe von anderen Adressen, auch wenn später versehentlich ein solcher Verweis hineinkäme. Getestet: Ein absichtlich eingebautes Bild und ein Datenabruf von einer fremden Adresse wurden blockiert.
3. **Prüfung beim Bauen.** `build.ps1` bricht ab, wenn eine Fachdatei etwas von einer fremden Adresse lädt, wenn ein Verweis auf Google Fonts auftaucht oder wenn die Sperre fehlt.

**Links nach draußen** (Lehrpläne, Seiten zum Abgleich) öffnen sich nur auf Klick in einem neuen Tab, mit `rel="noopener noreferrer"`: Die fremde Seite erfährt dabei nicht, von welcher Seite man kommt.

**Vorlesen** (Englisch, „Anhören“) nutzt die Sprachausgabe des Browsers bzw. Betriebssystems. Ob die Stimme auf dem Gerät erzeugt wird oder der Browser dafür einen Online-Dienst nutzt, hängt vom Gerät ab; der Lernpfad selbst schickt nichts.

**Website:** Wer den Lernpfad über GitHub Pages öffnet, ruft die Dateien von GitHub ab; dabei sieht GitHub wie jeder Webserver die IP-Adresse. Siehe [Website und Tablet](website.md). Die Dateien per Doppelklick vom eigenen Rechner zu öffnen, kommt ganz ohne Internet aus.
- **Eigene Wörter im Vokabeltrainer** werden überall maskiert ausgegeben (kein HTML, kein Skript aus der Wortliste). `tests/test.ps1 -Nur vokabeln` lädt dazu eine absichtlich bösartige Liste in allen Stufen. Mit `-Nur datenschutz` prüft ein Test zur Laufzeit, dass nichts von außen geladen wird und die Sicherheitsregel fremde Bilder, Abrufe, Skripte und Rahmen sperrt.
