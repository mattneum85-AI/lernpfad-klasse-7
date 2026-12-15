# Vokabeltrainer (Englisch)

← [Zur Übersicht](../DOKUMENTATION.md)

Menüpunkt „Vokabeln“ im Englisch-Lernpfad, nur am Bildschirm.

Der Trainer läuft endlos, eine Karte nach der anderen. Die Antwort wird getippt und sofort geprüft. Er steckt in `englisch/js/vokabeln.js` und kommt nicht auf Arbeitsblätter.

- **Wortschatz:** 803 selbst zusammengestellte Karten aus dem Grundwortschatz, nach Klassen und Themen geordnet. Klasse 3/4: 148 Wörter, Klasse 5: 187, Klasse 6: 186, Klasse 7: 200 zu den Themen von Green Line 3, aber nicht aus dem Buch übernommen. Dazu 95 unregelmäßige Verben. Oben wählt man die Klassen aus. Neue Wörter aus Klasse 7 und eigene Wörter kommen etwas häufiger, frühere Klassen laufen dazwischen mit.
- **Schwierigkeitsgrade:**

| Stufe | Richtung | Hilfe | Versuche |
|---|---|---|---|
| ★ Leicht | Englisch → Deutsch | Anfangsbuchstabe und Länge stehen dabei | 2; kleine Tippfehler gelten mit Hinweis |
| ★★ Mittel | beide Richtungen | Knopf „Hilfe“ (zählt als Hilfe) | 2 |
| ★★★ Schwer | meist Deutsch → Englisch, dazu die drei Formen unregelmäßiger Verben | Knopf „Hilfe“ | 1, bei Tippfehler ein zweiter |
| ★★★★ Profi | Deutsch → Englisch und Verbformen | keine | 1, Tippfehler zählt als Fehler |

- **Prüfung:** Groß-/Kleinschreibung und Satzzeichen sind egal, ebenso ae/oe/ue/ss statt ä/ö/ü/ß. Artikel (der Hund, a dog) und „to“ beim Verb dürfen fehlen; ein falscher deutscher Artikel wird angemerkt. Kurz- und Langformen gelten beide (What's = What is). Gleichbedeutende Wörter aus der Liste zählen als richtig, mit Hinweis auf das gesuchte Wort (groß → tall statt big).
- **Fehlerwörter:** Ist ein Wort falsch, steht die Lösung da und muss einmal abgeschrieben werden. Danach kommt das Wort nach wenigen Karten wieder (frühestens nach zwei, im Test nach fünf). Es bleibt ein Fehlerwort, bis es zweimal hintereinander richtig war. Etwa 4 von 10 Karten sind Fehlerwörter; bei 8 und mehr offenen Fehlern kommen kaum neue Wörter dazu. Der Knopf „Nur Fehlerwörter üben“ übt nur diese.
- **Karteikasten:** 5 Fächer. Richtig im ersten Versuch ohne Hilfe heißt ein Fach weiter; die Karte kommt nach 2, 5, 12, 30 und 80 Karten wieder. Mit Hilfe oder im zweiten Versuch bleibt sie im Fach. Bei einem Fehler geht sie zurück in Fach 1. Darunter stehen die Fehlerwörter und eine Statistik (heute, Serie, insgesamt).
- **Eigene Wörter (z. B. aus dem Schulbuch):** unter „Eigene Wörter“ eintippen, einfügen oder als Textdatei laden. Eine Zeile je Wort: `englisch = deutsch`, auch mit Tabulator oder `|` getrennt, also direkt aus einer Tabelle kopierbar. Mehrere Bedeutungen trennt man mit `;`. Eine Zeile `# Unit 1` setzt die Überschrift für die folgenden Wörter. Die Wörter bleiben nur im Browser und kommen nie auf die Website. Die Datei dafür am besten privat in `share/` ablegen.
- **Beispielsätze:** Zu jedem der 721 eingebauten Wörter gibt es einen selbst geschriebenen englischen Satz (`englisch/js/vokbsp.js`, eine Zeile `Wort | Satz`). Bei Englisch → Deutsch steht er unter dem Wort, das Wort ist fett. Bei Deutsch → Englisch zeigt „Hilfe“ den Satz mit einer Lücke. Nach dem Lösen steht der ganze Satz da. Die Suche erkennt gebeugte Formen (was proud of, grew up) und eingeschobene Wörter (cheer you up). In der Lücke stehen dann nur die Wörter der Vokabel: „cheer ___ you ___“.
- **Eigene Beispielsätze:** In der eigenen Liste steht der Satz als dritte Spalte: `englisch = deutsch | Beispielsatz`. Lädt man eine Liste neu, ergänzt der Trainer bei schon vorhandenen Wörtern nur den Satz. Die private Green-Line-Liste in `share/` hat für 354 der 534 Wörter den Satz aus dem Vokabelverzeichnis des Buchs.
- **Vorlesen:** Lautsprecher-Knopf am englischen Wort und am Beispielsatz; nach dem Lösen „Anhören“.
