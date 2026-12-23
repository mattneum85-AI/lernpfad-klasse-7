// Wissensabfrage „Das brauchst du“ für das Arbeitsblatt: kurze Fragen zu dem Wissen, das man für die Aufgaben braucht.
LP.WISSEN = Object.assign(LP.WISSEN || {}, {
  erde: [
    ['Nenne die sieben Kontinente.', 'Asien, Afrika, Nordamerika, Südamerika, Antarktis, Europa, Australien'],
    ['Was bewirkt die Erdrotation, was die schräge Erdachse beim Umlauf um die Sonne?', 'Tag und Nacht; die Jahreszeiten'],
    ['Was bedeutet der Maßstab 1 : 100 000?', '1 cm auf der Karte sind 1 km in der Wirklichkeit.'],
    ['In welcher Himmelsrichtung geht die Sonne auf?', 'im Osten'],
  ],
  deutschland: [
    ['Nenne die Großlandschaften Deutschlands von Norden nach Süden.', 'Küste, Norddeutsches Tiefland, Mittelgebirgsland, Alpenvorland, Alpen'],
    ['Wie berechnet man die Bevölkerungsdichte?', 'Einwohner : Fläche (Einwohner je km²)'],
    ['Wie entstand der Harz?', 'als Bruchscholle, die gehoben wurde (Bruchschollengebirge)'],
    ['Wohin mündet die Elbe, und welche Landeshauptstadt liegt an ihr in Sachsen-Anhalt?', 'in die Nordsee; Magdeburg'],
  ],
  europa: [
    ['Nenne die vier Formen der glazialen Serie.', 'Grundmoräne, Endmoräne, Sander, Urstromtal'],
    ['Wie sind die Alpen entstanden?', 'als Faltengebirge: Die Afrikanische Platte drückt gegen die Eurasische.'],
    ['Was zeigen rote Linie und blaue Säulen im Klimadiagramm?', 'die Monatstemperatur (°C) und den Monatsniederschlag (mm)'],
    ['Beschreibe das Mittelmeerklima.', 'heiße, trockene Sommer und milde, feuchte Winter'],
  ],
  ordnung: [
    ['Was nennt man bei einer Ortsangabe im Gradnetz zuerst?', 'die Breite (N/S), dann die Länge (O/W)'],
    ['Um wie viel Grad dreht sich die Erde in einer Stunde?', 'um 15°'],
    ['Wann ist ein Monat arid?', 'wenn der Niederschlag kleiner ist als das Doppelte der Temperatur (Säule unter der Kurve)'],
    ['Wo liegen die Wendekreise und die Polarkreise?', 'bei 23,5° N und S; bei 66,5° N und S'],
    ['Wie berechnet man die Jahresmitteltemperatur?', 'Summe der 12 Monatswerte : 12'],
  ],
  orient: [
    ['Nenne die vier Wüstenarten.', 'Sandwüste, Kieswüste, Felswüste, Salzwüste'],
    ['Was ist ein Fremdlingsfluss?', 'ein Fluss, der aus feuchten Gebieten kommt und eine Wüste ohne Zuflüsse durchquert (z. B. Nil)'],
    ['Wie entsteht Versalzung?', 'Bewässerungswasser verdunstet, die gelösten Salze bleiben im Boden zurück.'],
    ['Nenne je einen Vor- und Nachteil des Assuan-Hochdamms.', 'Strom und ganzjährige Bewässerung; kein Nilschlamm mehr (Versalzung, Kunstdünger)'],
  ],
  tropen: [
    ['Beschreibe den Passatkreislauf in zwei Sätzen.', 'Am Äquator steigt erhitzte Luft auf, es regnet (Zenitalregen). An den Wendekreisen sinkt sie trocken ab und weht als Passat zurück zum Äquator.'],
    ['Wie viele humide Monate haben Regenwald, Feuchtsavanne, Trockensavanne, Dornsavanne?', 'etwa 10–12, 7–9, 5–6, 2–4'],
    ['Warum ist der Regenwaldboden nährstoffarm?', 'Die Nährstoffe stecken in den Pflanzen und werden sofort wieder aufgenommen (kurzgeschlossener Kreislauf).'],
    ['Was bedeutet Monowirtschaft?', 'Ein Land ist von einem einzigen Exportprodukt abhängig.'],
  ],
  erdgestalt: [
    ['Nenne die Schalen der Erde von außen nach innen.', 'Erdkruste, Erdmantel, äußerer Kern, innerer Kern'],
    ['Was passiert an einer divergenten, was an einer konvergenten Plattengrenze?', 'Platten driften auseinander (Rücken, neuer Meeresboden); Platten stoßen zusammen (Subduktion oder Gebirgsbildung)'],
    ['Was bedeuten endogen und exogen?', 'von innen wirkende und von außen wirkende Kräfte'],
    ['Nenne die drei Gesteinsgruppen mit je einem Beispiel.', 'Magmatite (Granit), Sedimentgesteine (Sandstein), Metamorphite (Marmor)'],
  ],
  asien: [
    ['Erkläre den Sommermonsun.', 'Das Land erwärmt sich stärker als das Meer, feuchte Meeresluft strömt aufs Land und regnet ab.'],
    ['Was unterscheidet ein Schwellenland von einem Industrieland?', 'Die Industrie wächst schnell, aber es gibt noch große Unterschiede zwischen Arm und Reich, Stadt und Land.'],
    ['Nenne einen Push- und einen Pull-Faktor der Landflucht.', 'Armut auf dem Land; Arbeitsplätze in der Stadt'],
    ['Was ist Globalisierung?', 'die weltweite Verflechtung von Wirtschaft und Gesellschaft durch Handel, Verkehr und Internet'],
  ],
  russland: [
    ['Was ist Dauerfrostboden, und wie baut man darauf?', 'ganzjährig gefrorener Boden; Häuser auf Pfählen, Leitungen oberirdisch'],
    ['Nenne die Vegetationszonen Russlands von Norden nach Süden.', 'Tundra, Taiga, Mischwald, Steppe'],
    ['Warum ist das Klima in Sibirien so extrem?', 'Landklima: weit weg vom ausgleichenden Meer'],
    ['Was bedeutet nachhaltige Nutzung?', 'heute nutzen, ohne künftigen Generationen die Lebensgrundlagen zu nehmen (Umwelt, Wirtschaft, Soziales)'],
  ],
  meer: [
    ['Nenne eine warme und eine kalte Meeresströmung.', 'Golfstrom/Nordatlantikstrom (warm); Humboldtstrom oder Labradorstrom (kalt)'],
    ['Wodurch unterscheiden sich Arktis und Antarktis?', 'Arktis: Meer mit Meereis, Eisbären, Inuit; Antarktis: Kontinent mit Eisschild, Pinguine, nur Forscher'],
    ['Warum hebt schmelzendes Meereis den Meeresspiegel kaum?', 'Es schwimmt schon und verdrängt so viel Wasser, wie es wiegt.'],
    ['Was regelt der Antarktisvertrag?', 'Die Antarktis dient Frieden und Forschung; Rohstoffabbau ist verboten.'],
  ],
});
