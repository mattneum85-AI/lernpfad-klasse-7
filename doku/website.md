# Website und Tablet (GitHub Pages)

← [Zur Übersicht](../DOKUMENTATION.md)

Der Lernpfad liegt öffentlich auf GitHub und ist als Website erreichbar, ohne Anmeldung:

- **Website:** https://mattneum85-ai.github.io/lernpfad-klasse-7/
- **Repository (Quelltext und Versionsverlauf):** https://github.com/mattneum85-AI/lernpfad-klasse-7

**Auf dem Tablet:** Die Website im Browser öffnen (Safari auf dem iPad, Chrome unter Android). Dann „Teilen → Zum Home-Bildschirm“ bzw. „App installieren“ wählen. Der Lernpfad startet dann wie eine App und funktioniert nach dem ersten Laden auch offline.

Eine eigene App für iOS oder Android ist nicht nötig. Sie bräuchte Entwicklerkonten bei Apple und Google und würde Kosten und Pflegeaufwand verursachen.

Zum Datenschutz:
- Die Seiten enthalten keine persönlichen Daten.
- Der Fortschritt bleibt im Browser des jeweiligen Geräts, Rechner und Tablet haben getrennte Stände.
- Die Commits laufen über die anonyme GitHub-Adresse (`…@users.noreply.github.com`), nicht über eine private E-Mail-Adresse.

## Änderungen veröffentlichen
Nach jeder Änderung erst die Einzeldateien bauen, dann hochladen. Die Website aktualisiert sich nach etwa einer Minute.
```powershell
powershell -ExecutionPolicy Bypass -File build.ps1
git add -A
git commit -m "Kurze Beschreibung der Änderung"
git push
```
Git und GitHub CLI (`gh`) sind auf dem Rechner systemweit installiert. Sie gelten für alle Projekte unter `c:\projects`.
