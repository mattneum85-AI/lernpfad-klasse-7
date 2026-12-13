// Englisch – Stufe 4 „Profi“: gemischte Zeiten im Text, Fehler finden, freie Übersetzung, Sonderfälle.
// Nur Inhalte, die im Lernpfad schon vorkommen.
{
const { pick } = LP;
const { CH, TX, TXN, PK, PT, gap } = LP.EN;
const P4 = (id, arr) => { const m = LP.MODS.find(x => x.id === id); if (!m) { console.error('Profi: Modul fehlt', id); return; } m.gens[4] = (m.gens[4] || []).concat(arr); };
// Lückentext mit mehreren Feldern: [Text mit (Verb), [[Antworten], …], Erklärung]
const LT = (pool, hint) => () => { const [s, a, ex] = pick(pool); return TXN(`Setze ein: <i>${s.replace(/___/g, gap)}</i>`, a.map((x, i) => [(i + 1) + '. Lücke', x]), ex, hint); };
// Fehler finden: [falscher Satz, richtiger Satz/Antworten, Erklärung]
const FF = (pool, hint) => () => { const [s, a, ex] = pick(pool); return TX(`Finde den Fehler und schreibe den Satz richtig: <i>${s}</i>`, a, ex, hint); };

P4('present', [
  LT([
    ['Every morning my dad ___ (drink) coffee, but today he ___ (drink) tea because he ___ (not / feel) well.', [['drinks'], ['is drinking'], ["doesn't feel", "isn't feeling"]], 'Gewohnheit; heute ausnahmsweise; Zustand.'],
    ['Listen! Somebody ___ (knock) at the door. – That ___ (be) Tom. He always ___ (come) at this time.', [['is knocking'], ['is', "'s", 'will be'], ['comes']], 'Listen! → jetzt; always → simple present.'],
  ], 'Signalwörter für jede Lücke einzeln suchen.'),
  FF([
    ['She don’t like spinach.', ["She doesn't like spinach."], 'he/she/it → doesn’t.'],
    ['Are you liking this song?', ['Do you like this song?'], 'like ist ein Zustandsverb → simple present.'],
    ['What does your brother doing?', ['What is your brother doing?', 'What does your brother do?'], 'does + Grundform oder is + -ing, nicht gemischt.'],
  ], 'Hilfsverb und Verbform müssen zusammenpassen.'),
  PT([
    ['Übersetze: Normalerweise fährt sie mit dem Bus, aber heute geht sie zu Fuß.', ['She usually takes the bus, but today she is walking.', "She usually goes by bus, but today she's walking.", 'She usually goes by bus, but today she is walking.', "She usually takes the bus, but today she's walking.", 'Usually she takes the bus, but today she is walking.', 'Usually she goes by bus, but today she is walking.'], 'usually → simple present; today (Ausnahme) → progressive.'],
    ['Übersetze: Wohin gehst du? – Ich gehe zum Bäcker.', ["Where are you going? – I'm going to the baker's.", "Where are you going? I'm going to the baker's.", "Where are you going? – I am going to the baker's.", "Where are you going? I am going to the baker's.", "Where are you going? – I'm going to the bakery.", "Where are you going? I'm going to the bakery."], 'Jetzt im Gange → progressive.'],
  ], 'Zeit nach der Situation wählen.'),
  PK([['Welcher Satz passt NICHT zu „jetzt gerade“?', 'I usually walk to school.', ['Look, it is snowing!', 'Be quiet, the baby is sleeping.', 'I am writing an email right now.'], 'usually = Gewohnheit.']], 'Signalwörter.'),
]);

P4('past', [
  LT([
    ['I ___ (lose) my phone last week. I ___ (look) everywhere, but I ___ (not / find) it yet.', [['lost'], ['have looked', 'looked'], ["haven't found"]], 'last week → past; yet → present perfect.'],
    ['___ you ever ___ (be) to Scotland? – Yes, I ___ (go) there in 2023.', [['Have'], ['been'], ['went']], 'ever → present perfect; in 2023 → simple past.'],
  ], 'Zeitpunkt genannt → simple past; ever, yet, just → present perfect.'),
  FF([
    ['I have seen him yesterday.', ['I saw him yesterday.'], 'yesterday → simple past.'],
    ['Did you went to the party?', ['Did you go to the party?'], 'did + Grundform.'],
    ['She lives here since 2018.', ['She has lived here since 2018.', "She's lived here since 2018.", 'She has been living here since 2018.'], 'seit → present perfect.'],
  ], 'Signalwörter beachten.'),
  PT([
    ['Übersetze: Ich habe gerade meine Hausaufgaben gemacht.', ['I have just done my homework.', "I've just done my homework.", 'I have just finished my homework.', "I've just finished my homework."], 'just → present perfect.'],
    ['Übersetze: Wann bist du nach Hause gekommen?', ['When did you come home?', 'When did you get home?'], 'Frage mit when → simple past.'],
  ], 'Deutsches Perfekt ist oft englisches simple past.'),
  () => { const [v, f] = pick([['bring', 'brought'], ['catch', 'caught'], ['teach', 'taught'], ['think', 'thought'], ['fight', 'fought'], ['buy', 'bought']]); return TX(`Diese Verben reimen sich im past: <b>${v}</b> → ? (alle enden auf -ought/-aught)`, f, `${v} – ${f} – ${f}`, 'brought, caught, taught, thought, fought, bought.'); },
]);

P4('future', [
  LT([
    ['Look at those clouds! It ___ (rain). – OK, I ___ (take) an umbrella then.', [['is going to rain', "'s going to rain"], ["will take", "'ll take"]], 'Sichere Anzeichen → going to; spontaner Entschluss → will.'],
    ['If you ___ (not / hurry), we ___ (miss) the train.', [["don't hurry"], ["will miss", "'ll miss"]], 'If-Satz Typ I.'],
  ], 'Plan/Anzeichen → going to; spontan/Vermutung → will.'),
  FF([
    ['If it will rain, we will stay at home.', ['If it rains, we will stay at home.', "If it rains, we'll stay at home."], 'Im if-Teil kein will.'],
    ['I think it is going to be rain tomorrow.', ['I think it is going to rain tomorrow.', 'I think it will rain tomorrow.', "I think it's going to rain tomorrow.", "I think it'll rain tomorrow."], 'going to + Grundform (rain), ohne be.'],
  ], 'Formen genau prüfen.'),
  PT([['Übersetze: Ich glaube, sie wird die Prüfung bestehen.', ['I think she will pass the exam.', "I think she'll pass the exam.", 'I think she will pass the test.', "I think she'll pass the test."], 'Vermutung → will.'], ['Übersetze: Was machst du nach der Schule? (Plan)', ['What are you going to do after school?'], 'Plan → going to.']], 'Plan oder Vermutung?'),
  PK([['Das Telefon klingelt. Was sagst du?', 'I’ll get it!', ['I’m going to get it!', 'I get it!', 'I got it!'], 'Spontaner Entschluss → will.']], 'Spontan oder geplant?'),
]);

P4('nomen', [
  FF([
    ['I have three childs.', ['I have three children.', "I've got three children.", 'I have got three children.'], 'child – children.'],
    ['This is my parents car.', ["This is my parents' car."], 'Plural auf -s → nur Apostroph.'],
    ['Have you got some money?', ['Have you got any money?'], 'Frage → any.'],
    ['There isn’t many milk.', ["There isn't much milk."], 'milk ist unzählbar → much.'],
  ], 'Plural, Genitiv, some/any, much/many.'),
  LT([['I’ll meet you ___ Friday ___ 4 o’clock. My birthday is ___ May.', [['on'], ['at'], ['in']], 'Tag → on; Uhrzeit → at; Monat → in.']], 'at, on, in.'),
  PT([['Übersetze: Das ist das Fahrrad meines Bruders.', ["That is my brother's bike.", "This is my brother's bike.", "That's my brother's bike.", "That is my brother's bicycle.", "This is my brother's bicycle."], 's-Genitiv.'], ['Übersetze: Wie viele Schafe hast du gesehen?', ['How many sheep did you see?', 'How many sheep have you seen?'], 'sheep – sheep.']], 's-Genitiv und Plural.'),
  PK([['Welche Reihe ist ganz richtig?', 'women, teeth, mice, feet', ['womans, tooths, mouses, foots', 'women, teeth, mouses, feet', 'womens, teeth, mice, feets'], 'Unregelmäßige Plurale.']], 'Sonderformen.'),
]);

P4('modal', [
  FF([
    ['You mustn’t to shout.', ["You mustn't shout."], 'Nach Modalverb kein to.'],
    ['She cans swim very well.', ['She can swim very well.'], 'Modalverben bekommen kein -s.'],
    ['Yesterday I must go to the dentist.', ['Yesterday I had to go to the dentist.'], 'must hat kein past → had to.'],
  ], 'Modalverb + Grundform, keine Endungen.'),
  PK([
    ['„Du musst nicht kommen.“ Was ist richtig?', 'You needn’t come.', ['You mustn’t come.', 'You don’t must come.', 'You must not to come.'], 'muss nicht = needn’t / don’t have to.'],
    ['„Du darfst nicht rauchen.“ Was ist richtig?', 'You mustn’t smoke.', ['You needn’t smoke.', 'You don’t have to smoke.', 'You can smoke not.'], 'darf nicht = mustn’t.'],
  ], 'mustn’t ≠ muss nicht.'),
  LT([['Next year I ___ (können) drive a car, but last year I ___ (müssen) take the bus everywhere.', [['will be able to', "'ll be able to"], ['had to']], 'Zukunft: will be able to; Vergangenheit: had to.']], 'Ersatzformen.'),
  PT([['Übersetze: Darf ich das Fenster öffnen?', ['May I open the window?', 'Can I open the window?', 'Could I open the window?'], 'Erlaubnis: may/can/could.']], 'Höfliche Bitte.'),
]);

P4('perfekt', [
  LT([
    ['Sorry I’m late! ___ you ___ (wait) long? – Yes, I ___ (stand) here for half an hour and I ___ (already / drink) two cups of tea.', [['Have'], ['been waiting'], ['have been standing', "'ve been standing"], ['have already drunk', "'ve already drunk"]], 'Dauer → progressive; Anzahl → simple.'],
  ], 'Dauer oder Ergebnis?'),
  FF([
    ['I am learning English since five years.', ['I have been learning English for five years.', "I've been learning English for five years.", 'I have learned English for five years.', 'I have learnt English for five years.'], 'seit + Dauer → present perfect (progressive) mit for.'],
    ['How long do you know her?', ['How long have you known her?'], 'know → present perfect simple.'],
  ], 'Deutsches „seit“ nicht mit Präsens übersetzen.'),
  PT([['Übersetze: Ich lerne schon den ganzen Tag, aber ich habe erst zwei Kapitel geschafft.', ['I have been studying all day, but I have only finished two chapters.', "I've been studying all day, but I've only finished two chapters.", 'I have been learning all day, but I have only finished two chapters.', "I've been learning all day, but I've only finished two chapters.", 'I have been studying all day, but I have only done two chapters.'], 'Dauer → progressive; Anzahl → simple.']], 'Zwei Zeiten in einem Satz.'),
  PK([['Welcher Satz ist richtig?', 'She has been working in the garden all day, so she is tired.', ['She has worked in the garden all day, so she has been tired.', 'She is working in the garden all day, so she is tired.', 'She has been work in the garden all day, so she is tired.'], 'Dauer bis jetzt + Folge jetzt.']], 'Dauer bis jetzt.'),
]);

P4('vergangenheit', [
  LT([
    ['When we ___ (arrive) at the station, our train ___ (already / leave). So we ___ (sit) in a café while we ___ (wait) for the next one.', [['arrived'], ['had already left'], ['sat'], ['were waiting', 'waited']], 'Reihenfolge, Vorvergangenheit, Hintergrund.'],
  ], 'Zeitlinie zeichnen.'),
  FF([
    ['When I came home, my sister has already eaten.', ['When I came home, my sister had already eaten.'], 'Vorvergangenheit → had.'],
    ['While I watched TV, the phone was ringing.', ['While I was watching TV, the phone rang.'], 'Hintergrund und Ereignis vertauscht.'],
    ['After he had went home, he called me.', ['After he had gone home, he called me.'], 'had + 3. Form (gone).'],
  ], 'Formen und Rollen prüfen.'),
  PT([['Übersetze: Ich hatte den Film schon gesehen, deshalb blieb ich zu Hause.', ['I had already seen the film, so I stayed at home.', 'I had already seen the film, so I stayed home.', 'I had seen the film already, so I stayed at home.', 'I had already seen the movie, so I stayed at home.'], 'had seen → stayed.']], 'Vorher und nachher.'),
  PK([['Was geschah zuerst? „When Tom arrived, Lucy had left.“', 'Lucy left.', ['Tom arrived.', 'Beides gleichzeitig.', 'Das kann man nicht sagen.'], 'past perfect = früher.']], 'past perfect = vorher.'),
]);

P4('adjektive', [
  FF([
    ['My bike is more faster than yours.', ['My bike is faster than yours.'], 'Nicht doppelt steigern.'],
    ['She speaks English very good.', ['She speaks English very well.'], 'Adverb von good: well.'],
    ['This pizza tastes deliciously.', ['This pizza tastes delicious.'], 'Nach taste: Adjektiv.'],
    ['He is the most tall boy in our class.', ['He is the tallest boy in our class.'], 'Einsilbig → -est.'],
  ], 'Adjektiv oder Adverb, und wie gesteigert?'),
  LT([['Leo is ___ (good) at maths than me, but I am ___ (bad) at drawing of all of us. He plays the piano ___ (beautiful).', [['better'], ['the worst'], ['beautifully']], 'Unregelmäßige Steigerung und Adverb.']], 'good/bad unregelmäßig.'),
  PT([['Übersetze: Wales ist nicht so groß wie Schottland.', ["Wales is not as big as Scotland.", "Wales isn't as big as Scotland.", "Wales is not as large as Scotland.", "Wales isn't as large as Scotland."], 'not as … as.'], ['Übersetze: Je mehr ich übe, desto besser spiele ich.', ['The more I practise, the better I play.', 'The more I practice, the better I play.'], 'the more …, the better …']], 'Vergleiche.'),
  PK([['Welches Wort ist ein Adjektiv, kein Adverb?', 'friendly', ['quickly', 'happily', 'slowly'], 'friendly endet auf -ly, ist aber ein Adjektiv (in a friendly way).']], 'Nicht jedes -ly ist ein Adverb.'),
]);

P4('passiv', [
  PT([
    ['Bilde das Passiv: Somebody is cleaning the windows.', ['The windows are being cleaned.'], 'present progressive Passiv: is/are being + 3. Form.'],
    ['Bilde das Passiv: They had sold all the tickets.', ['All the tickets had been sold.'], 'past perfect Passiv: had been + 3. Form.'],
    ['Bilde das Passiv: People can see the castle from far away.', ['The castle can be seen from far away.'], 'Modalverb + be + 3. Form.'],
  ], 'Die Zeit steckt in be.'),
  FF([
    ['The bridge was build in 1890.', ['The bridge was built in 1890.'], 'build – built – built.'],
    ['The letters was sent yesterday.', ['The letters were sent yesterday.'], 'Plural → were.'],
    ['English is speaking all over the world.', ['English is spoken all over the world.'], 'Passiv: 3. Form, nicht -ing.'],
  ], 'be in der richtigen Zahl und Zeit + 3. Form.'),
  LT([['The Titanic ___ (build) in Belfast. It ___ (sink) in 1912. Since then it ___ (film) many times.', [['was built'], ['sank'], ['has been filmed']], 'Passiv, Aktiv, Passiv im present perfect.']], 'Passiv oder Aktiv? Das Schiff sank selbst.'),
  PK([['Welcher Satz braucht KEIN Passiv?', 'The sun rises in the east.', ['Cheese ___ in this village. (make)', 'The thief ___ yesterday. (catch)', 'This song ___ by millions of people. (love)'], 'rise ist intransitiv: kein Objekt, kein Passiv.']], 'Kann der Satz ein Objekt haben?'),
]);

P4('conditional', [
  FF([
    ['If I would have a car, I would drive to Wales.', ['If I had a car, I would drive to Wales.', "If I had a car, I'd drive to Wales."], 'Kein would im if-Teil.'],
    ['If I am you, I would apologise.', ['If I were you, I would apologise.', 'If I were you, I would apologize.', "If I were you, I'd apologise.", 'If I was you, I would apologise.'], 'Rat → If I were you.'],
    ['If she studies more, she would pass.', ['If she studied more, she would pass.', 'If she studies more, she will pass.'], 'Typ I und II nicht mischen.'],
  ], 'if-Teil prüfen.'),
  PT([['Übersetze: Wenn ich mehr Zeit hätte, würde ich ein Instrument lernen.', ['If I had more time, I would learn an instrument.', "If I had more time, I'd learn an instrument.", 'I would learn an instrument if I had more time.', 'If I had more time, I would learn to play an instrument.'], 'Typ II.'], ['Übersetze: Was würdest du tun, wenn du unsichtbar wärst?', ['What would you do if you were invisible?', 'If you were invisible, what would you do?'], 'Typ II mit were.']], 'Gedachtes → Typ II.'),
  LT([['If I ___ (find) a wallet in the street, I ___ (take) it to the police. – Really? If I ___ (find) one, I ___ (keep) it!', [['found'], ['would take', "'d take"], ['found'], ['would keep', "'d keep"]], 'Gedachte Situation → Typ II.']], 'Ist das wahrscheinlich?'),
  PK([['Welcher Satz ist sehr wahrscheinlich?', 'If the bus is late, I will walk.', ['If I were a bird, I would fly.', 'If I won a million, I would buy a castle.', 'If I lived on the moon, I would jump very high.'], 'Typ I = real.']], 'Typ I oder II?'),
]);

P4('relativ', [
  FF([
    ['The man which lives next door is a pilot.', ['The man who lives next door is a pilot.', 'The man that lives next door is a pilot.'], 'Person → who.'],
    ['That’s the girl who’s mother is a doctor.', ["That's the girl whose mother is a doctor."], 'Besitz → whose.'],
    ['The film I saw it yesterday was great.', ['The film I saw yesterday was great.', 'The film which I saw yesterday was great.', 'The film that I saw yesterday was great.'], 'it fällt weg.'],
  ], 'Relativpronomen ersetzt das Pronomen.'),
  PT([['Verbinde zu einem Satz: The boy is my cousin. He is wearing a red cap.', ['The boy who is wearing a red cap is my cousin.', 'The boy that is wearing a red cap is my cousin.', 'The boy in the red cap is my cousin.'], 'Relativsatz in den Hauptsatz einschieben.'], ['Verbinde zu einem Satz: I lost the book. You gave it to me.', ['I lost the book you gave me.', 'I lost the book which you gave me.', 'I lost the book that you gave me.', 'I lost the book you gave to me.', 'I lost the book which you gave to me.', 'I lost the book that you gave to me.'], 'Objekt → Kontaktsatz möglich.']], 'Einschieben, Pronomen ersetzen.'),
  PK([['In welchem Satz MUSS das Relativpronomen stehen bleiben?', 'The woman who called you is my aunt.', ['The woman (who) you called is my aunt.', 'The book (which) I read was boring.', 'The cake (that) we made was delicious.'], 'who ist Subjekt (sie rief an).']], 'Subjekt oder Objekt?'),
  LT([['Cardiff is the city ___ my pen friend lives. She has a brother ___ name is Owen, and a cat ___ sleeps all day.', [['where', 'in which'], ['whose'], ['which', 'that']], 'Ort → where; Besitz → whose; Tier → which.']], 'where für Orte.'),
  FF([
    ['Our bus was two hours late, what was really annoying.', ['Our bus was two hours late, which was really annoying.'], 'Bezug auf den ganzen Satz → which, nicht what.'],
    ['She sent me a card, that was very nice of her.', ['She sent me a card, which was very nice of her.'], 'Nach Komma zum ganzen Satz nie that → which.'],
  ], 'Zusatz zum ganzen Satz: Komma + which.'),
]);

P4('reflexiv', [
  FF([
    ['He taught hisself to play chess.', ['He taught himself to play chess.', 'He taught himself chess.'], 'him + self → himself.'],
    ['They enjoyed theirselves at the party.', ['They enjoyed themselves at the party.'], 'them + selves → themselves.'],
    ['I feel myself much better today.', ['I feel much better today.'], 'feel ohne Reflexivpronomen.'],
    ['We meet us at the station at six.', ['We meet at the station at six.', "We're meeting at the station at six.", 'We are meeting at the station at six.'], 'meet ohne Pronomen.'],
    ['Mia and Ella text themselves every evening.', ['Mia and Ella text each other every evening.'], 'gegenseitig → each other.'],
    ['Can you help myself with this box?', ['Can you help me with this box?'], 'Andere Person hilft → Objektpronomen me.'],
  ], 'Selbst, gegenseitig oder ganz ohne Pronomen?'),
  LT([
    ['Ben and Tom built a treehouse ___ (1). They helped ___ (2) a lot, and their dad only showed ___ (3) how to use the saw. Now they are very proud of ___ (4).', [['themselves'], ['each other'], ['them'], ['themselves']], 'selbst gebaut; gegenseitig; der Vater zeigt ihnen; stolz auf sich selbst.'],
    ['A: Did you hurt ___ (1)? B: No, I’m fine. But can you help ___ (2) up? A: Sure. Let’s sit down and relax ___ (3).', [['yourself'], ['me'], ['-']], 'hurt yourself; help me; sit down and relax ohne Pronomen (Strich).'],
  ], 'Strich „-“, wenn kein Pronomen nötig ist.'),
  PK([['Was bedeutet „I did it by myself“?', 'Ich habe es allein gemacht, ohne Hilfe.', ['Ich habe es für mich gemacht.', 'Ich habe es neben mir gemacht.', 'Ich habe es mit mir gemacht.'], 'by myself = allein, ohne Hilfe.']], 'by + Reflexivpronomen.'),
  PT([
    ['Übersetze: Sie haben sich auf der Party gut amüsiert.', ['They enjoyed themselves at the party.', 'They had a good time at the party.', 'They had fun at the party.', 'They had a great time at the party.', 'They really enjoyed themselves at the party.'], 'sich amüsieren = enjoy oneself oder have a good time.'],
    ['Übersetze: Wir haben uns seit dem Sommer nicht gesehen.', ["We haven't seen each other since the summer.", 'We have not seen each other since the summer.', "We haven't seen each other since summer."], 'gegenseitig → each other; since → present perfect.'],
  ], 'Wer tut was mit wem?'),
]);

P4('indirekt', [
  PT([
    ['Indirekt: „I can’t come to your party because I have to visit my grandma.“ → Lucy said (that) …', ['Lucy said that she couldn’t come to my party because she had to visit her grandma.', "Lucy said she couldn't come to my party because she had to visit her grandma.", "Lucy said that she couldn't come to my party because she had to visit her grandma.", 'Lucy said she could not come to my party because she had to visit her grandma.'], 'can’t → couldn’t; have to → had to; Pronomen.'],
    ['Indirekt: „Why didn’t you call me yesterday?“ → Mum asked me …', ["Mum asked me why I hadn't called her the day before.", "Mum asked me why I hadn't called her the previous day.", 'Mum asked me why I had not called her the day before.'], 'didn’t call → hadn’t called; yesterday → the day before.'],
    ['Indirekt: „Are you going to Wales next summer?“ → My friend asked me …', ['My friend asked me if I was going to Wales the following summer.', 'My friend asked me whether I was going to Wales the following summer.', 'My friend asked me if I was going to Wales the next summer.'], 'if + was going; next → the following.'],
  ], 'Zeit, Pronomen, Zeitangabe, Wortstellung.'),
  FF([
    ['He asked me where did I live.', ['He asked me where I lived.'], 'Indirekte Frage: keine Frage-Wortstellung.'],
    ['She said me that she was tired.', ['She told me that she was tired.', 'She told me she was tired.', 'She said to me that she was tired.'], 'tell + Person.'],
  ], 'Indirekte Fragen und say/tell.'),
  PK([['„I am happy.“ – Tom says (Präsens!) …', 'that he is happy.', ['that he was happy.', 'that he had been happy.', 'that I am happy.'], 'Einleitung im Präsens → kein backshift.']], 'Steht says oder said?'),
  PK([['„We must leave now.“ → They said that …', 'they had to leave then.', ['they must left now.', 'we had to leave now.', 'they have to leave then.'], 'must → had to; now → then; we → they.']], 'Alle drei Dinge ändern.'),
]);

P4('tags', [
  LT([['Nobody has called, ___? – No. But somebody left a note, ___? – Yes, and everybody can read it, ___?', [['have they'], ["didn't they"], ["can't they"]], 'nobody → bejahter Tag; somebody/everybody → they.']], 'Pronomen they für somebody, everybody, nobody.'),
  FF([
    ['She likes chips, isn’t she?', ["She likes chips, doesn't she?"], 'Kein Hilfsverb im Satz → does.'],
    ['I’m late, am not I?', ["I'm late, aren't I?"], 'Sonderfall aren’t I.'],
    ['You never cook, don’t you?', ['You never cook, do you?'], 'never ist verneinend → bejahter Tag.'],
  ], 'Hilfsverb, Pronomen, Gegenteil.'),
  PK([['„There’s a castle in Cardiff, …?“', "isn't there", ["isn't it", "doesn't there", "is there"], 'There is → isn’t there.'], ['„You’d better hurry, …?“', "hadn't you", ["wouldn't you", "didn't you", "don't you"], '’d better = had better → hadn’t you.']], 'Sonderfälle.'),
  PT([['Übersetze: Wir haben uns schon mal gesehen, oder?', ["We have met before, haven't we?", "We've met before, haven't we?", "We have seen each other before, haven't we?", "We've seen each other before, haven't we?"], 'have met → haven’t we.']], 'Hilfsverb aus dem Satz.'),
]);

P4('gerund', [
  FF([
    ['I’m used to get up early.', ["I'm used to getting up early.", 'I am used to getting up early.'], 'be used to + -ing (to ist Präposition).'],
    ['She suggested to go to the beach.', ['She suggested going to the beach.'], 'suggest + -ing.'],
    ['He is interested to learn Welsh.', ['He is interested in learning Welsh.'], 'interested in + -ing.'],
  ], 'Präposition → -ing.'),
  PK([
    ['Was bedeutet „I stopped to talk to her.“?', 'Ich hielt an, um mit ihr zu reden.', ['Ich hörte auf, mit ihr zu reden.', 'Ich rede nicht mehr mit ihr.', 'Ich wollte nicht mit ihr reden.'], 'stop + to = anhalten, um zu …'],
    ['Was bedeutet „I remember locking the door.“?', 'Ich erinnere mich, dass ich die Tür abgeschlossen habe.', ['Ich denke daran, die Tür abzuschließen.', 'Ich vergesse, die Tür abzuschließen.', 'Ich muss die Tür noch abschließen.'], 'remember + -ing = sich an Vergangenes erinnern.'],
  ], 'Manche Verben ändern ihre Bedeutung.'),
  LT([['Instead of ___ (go) out, we decided ___ (stay) at home and practised ___ (cook) Welsh cakes.', [['going'], ['to stay'], ['cooking']], 'Präposition → -ing; decide → to; practise → -ing.']], 'Drei Regeln in einem Satz.'),
  PT([['Übersetze: Ich bin es nicht gewohnt, so viel zu laufen.', ["I'm not used to walking so much.", 'I am not used to walking so much.', "I'm not used to walking that much.", "I'm not used to running so much.", 'I am not used to running so much.'], 'be used to + -ing.']], 'to als Präposition.'),
]);

P4('uk', [
  PK([
    ['Welche Aussage ist FALSCH?', 'The Union Jack contains the Welsh dragon.', ['Cardiff is the capital of Wales.', 'Northern Ireland uses the pound.', 'St Andrew is the patron saint of Scotland.'], 'Wales ist im Union Jack nicht vertreten.'],
    ['Welche Aussage ist FALSCH?', 'Dublin is in the United Kingdom.', ['Belfast is in the United Kingdom.', 'Edinburgh is in Great Britain.', 'Ireland is part of the British Isles.'], 'Dublin ist Hauptstadt der unabhängigen Republik Irland.'],
    ['Ein Freund aus New York sagt „I’ll take the elevator to my apartment.“ – Wie sagt ein Londoner?', 'I’ll take the lift to my flat.', ['I’ll take the lift to my apartment house.', 'I’ll take the elevator to my flat.', 'I’ll take the escalator to my home.'], 'elevator → lift; apartment → flat.'],
  ], 'Begriffe genau unterscheiden.'),
  PT([['Ein Amerikaner sagt: „I ate cookies and French fries on vacation.“ Schreibe es auf britisch.', ['I ate biscuits and chips on holiday.'], 'cookies → biscuits; French fries → chips; vacation → holiday.'], ['Am 17. März feiert man in Irland den Tag welches Heiligen? (Englisch)', ["St Patrick's Day", 'St Patrick', 'Saint Patrick', "Saint Patrick's Day"], 'Grün, Kleeblatt, Paraden.']], 'BE/AE und Feiertage.'),
  () => { const n = pick([['England', 'the rose'], ['Scotland', 'the thistle'], ['Wales', 'the daffodil'], ['Northern Ireland', 'the shamrock']]); return CH(`Welches Land hat dieses Symbol: <b>${n[1]}</b>?`, n[0], ['England', 'Scotland', 'Wales', 'Northern Ireland'], '', 'rose, thistle, daffodil/leek, shamrock.'); },
  PK([['Was ist der Unterschied zwischen Great Britain und dem UK?', 'Das UK umfasst zusätzlich Northern Ireland.', ['Great Britain umfasst zusätzlich Irland.', 'Es gibt keinen Unterschied.', 'Das UK umfasst nur England.'], 'UK = GB + NI.']], 'Mengenbild im Merkwissen.'),
]);

P4('redemittel', [
  PT([
    ['Schreibe eine höfliche Absage auf Englisch: Danke für die Einladung, aber leider kann ich nicht kommen.', ["Thank you for the invitation, but unfortunately I can't come.", "Thanks for the invitation, but unfortunately I can't come.", 'Thank you for the invitation, but unfortunately I cannot come.', "Thank you for inviting me, but unfortunately I can't come.", "Thanks for inviting me, but I'm afraid I can't come.", "Thank you for the invitation, but I'm afraid I can't come."], 'Thank you for …, but unfortunately / I’m afraid …'],
    ['Sprachmittlung: Dein Bruder will wissen, ob man im Museum fotografieren darf. Frage auf Englisch.', ['Can we take photos in the museum?', 'Are we allowed to take photos in the museum?', 'Is it allowed to take photos in the museum?', 'Can I take photos in the museum?', 'Am I allowed to take photos in the museum?', 'May I take photos in the museum?', 'Is it OK to take photos in the museum?'], 'Erlaubnis: Can we …? / Are we allowed to …?'],
  ], 'Sinn wiedergeben.'),
  PK([
    ['Welcher Schluss passt zu „Dear Mr Hughes,“?', 'Yours sincerely,', ['Yours faithfully,', 'Lots of love,', 'Cheers,'], 'Name bekannt → sincerely.'],
    ['Jemand sagt: „How do you do?“ Was antwortest du?', 'How do you do?', ['I’m fine, thanks.', 'I do well.', 'Good, and you do?'], 'Förmliche Begrüßung: man antwortet mit derselben Formel.'],
  ], 'Passende Formel wählen.'),
  FF([['I am agree with you.', ['I agree with you.'], 'agree ist ein Verb, kein Adjektiv.'], ['Can you borrow me your pen?', ['Can you lend me your pen?', 'Could you lend me your pen?'], 'borrow = sich leihen; lend = verleihen.']], 'Falsche Freunde.'),
  PK([['„Ich bekomme einen Burger.“ im Restaurant: Was sagst du?', 'Can I have a burger, please?', ['I become a burger.', 'I get a burger.', 'Give a burger.'], 'bekommen ≠ become.']], 'Falsche Freunde.'),
]);
}
