// Englisch – Schuljahrgänge 7/8, Teil 2: Relativsätze, indirekte Rede, question tags, Gerundium, Landeskunde Großbritannien und Irland, Redemittel
// Grundlage: Fachlehrplan Englisch Gymnasium Sachsen-Anhalt (Stand 01.08.2022): Sprachliche Mittel 7/8, Interkulturelle Kompetenz, Sprechen
{
const { pick, shuffle } = LP;
const { CH, TX, TXN, PK, PT, gap, tbl } = LP.EN;
const MODS = LP.MODS;
const R2 = () => Math.random() < .5;

/* ===================== Relativsätze ===================== */
// [Satz mit ___, richtiges Pronomen, Begründung]
const REL = [
  ['A vet is a person ___ looks after sick animals.', 'who', 'Person → who.'],
  ['A dictionary is a book ___ explains words.', 'which', 'Sache → which.'],
  ['That’s the girl ___ brother plays in our band.', 'whose', 'Besitz (deren Bruder) → whose.'],
  ['The man ___ lives next door is from Cardiff.', 'who', 'Person → who.'],
  ['I’ve lost the key ___ opens the shed.', 'which', 'Sache → which.'],
  ['Do you know the boy ___ bike was stolen?', 'whose', 'dessen Fahrrad → whose.'],
  ['Snowdon is a mountain ___ is in Wales.', 'which', 'Sache → which.'],
  ['The teacher ___ taught us Welsh was very funny.', 'who', 'Person → who.'],
  ['We visited a castle ___ is 800 years old.', 'which', 'Sache → which.'],
  ['She is the singer ___ songs I love.', 'whose', 'deren Lieder → whose.'],
  ['A tourist is someone ___ travels for fun.', 'who', 'Person → who.'],
  ['This is the dog ___ bit my neighbour.', 'which', 'Tier → which.'],
];
// Kontaktsätze: [Satz, Relativpronomen weglassbar?]
const CONT = [
  ['The book (which) I am reading is great.', true, 'which ist Objekt (I lese das Buch) → weglassbar.'],
  ['The boy (who) sits next to me is from Dublin.', false, 'who ist Subjekt (er sitzt) → nicht weglassbar.'],
  ['The film (that) we saw yesterday was boring.', true, 'that ist Objekt (wir sahen den Film) → weglassbar.'],
  ['The people (who) live here are friendly.', false, 'who ist Subjekt → nicht weglassbar.'],
  ['The present (which) she gave me was a book.', true, 'Objekt → weglassbar.'],
  ['The bus (which) goes to the centre is late.', false, 'Subjekt → nicht weglassbar.'],
  ['The girl (who) I met in Cardiff sent me a postcard.', true, 'Objekt (ich traf sie) → weglassbar.'],
];

MODS.push({ id: 'relativ', grade: '7/8', short: 'Relativsätze', title: 'Notwendige Relativsätze (defining relative clauses)', area: 'Grammatik', ks: 'Personen, Sachen und Sachverhalte mit Relativsätzen genauer bestimmen', needs: ['nomen'],
sum: `
<h3>Relativpronomen</h3>
${tbl(['Pronomen', 'wofür?', 'Beispiel'], [['<b>who</b>', 'Personen', 'the girl <b>who</b> lives next door'], ['<b>which</b>', 'Sachen, Tiere', 'the bike <b>which</b> I bought'], ['<b>that</b>', 'Personen und Sachen', 'the film <b>that</b> we saw'], ['<b>whose</b>', 'Besitz: dessen, deren', 'the boy <b>whose</b> dog is lost']])}
<p>Ein <b>notwendiger Relativsatz</b> sagt, <b>welche</b> Person oder Sache gemeint ist. Ohne ihn wäre der Satz unklar. Im Englischen steht <b>kein Komma</b> davor.</p>
<h3>Kontaktsätze: Relativpronomen weglassen</h3>
<div class="merk">Ist das Relativpronomen <b>Objekt</b> des Relativsatzes, darf es wegfallen: <i>The book (which) <b>I</b> am reading is great.</i> – nach dem Pronomen folgt gleich ein neues Subjekt (I).<br>Ist es <b>Subjekt</b>, muss es bleiben: <i>The boy <b>who sits</b> next to me …</i> – nach who folgt gleich das Verb.</div>
<h3>Definitionen formulieren</h3>
<p>Hilfreich, wenn dir ein Wort fehlt: <i>It’s a person who …, It’s a thing which …, It’s a place where …</i></p>
<h3>Zusatzinformation zum ganzen Satz: , which …</h3>
<div class="merk">Manchmal bezieht sich der Relativsatz nicht auf ein Nomen, sondern auf den <b>ganzen Satz</b> davor. Dann steht <b>immer which</b> und davor <b>ein Komma</b>: <i>It rained all day, <b>which was annoying</b>.</i> (= und das ist ärgerlich)<br>Nicht <i>what</i> und nicht <i>that</i>: <s>…, what is annoying</s>.</div>
<div class="fehl"><b>Typische Fehler:</b> <i>the man which</i> (→ who); <i>the boy who’s bike</i> (→ whose); Komma vor dem notwendigen Relativsatz; Subjektpronomen weglassen (<i>the boy sits next to me is …</i>).</div>`,
gens: {
1: [
() => { const [s, r, ex] = pick(REL); return CH(s.replace('___', gap), r, ['who', 'which', 'whose'], ex, 'Person, Sache oder Besitz?', s.replace('___', r)); },
() => { const p = pick([['a teacher', 'who'], ['a pen', 'which'], ['a doctor', 'who'], ['a fridge', 'which'], ['a pilot', 'who'], ['an umbrella', 'which'], ['a goalkeeper', 'who'], ['a map', 'which']]); return CH(`Definition: ${p[0][0].toUpperCase() + p[0].slice(1)} is ${p[1] === 'who' ? 'a person' : 'a thing'} ${gap} …`, p[1], ['who', 'which', 'whose', 'where'], p[1] === 'who' ? 'Person → who.' : 'Sache → which.', 'Person oder Sache?'); },
() => { const [s, ok, ex] = pick(CONT); return CH(`Darf das Relativpronomen in Klammern wegfallen? <i>${s}</i>`, ok ? 'ja' : 'nein', ['ja', 'nein'], ex, 'Folgt gleich ein neues Subjekt (I, we, she …)? Dann ja.'); },
],
2: [
() => { const [s, r, ex] = pick(REL); return TX(s.replace('___', gap), r === 'which' ? ['which', 'that'] : r === 'who' ? ['who', 'that'] : ['whose'], ex + (r !== 'whose' ? ' that geht auch.' : ''), 'who, which, that oder whose?', s.replace('___', r)); },
PK([
  ['Verbinde: „I have a friend. She lives in Belfast.“', 'I have a friend who lives in Belfast.', ['I have a friend which lives in Belfast.', 'I have a friend, who lives in Belfast.', 'I have a friend lives in Belfast.'], 'Person → who, kein Komma, Subjekt nicht weglassen.'],
  ['Verbinde: „This is the cake. I made it yesterday.“', 'This is the cake I made yesterday.', ['This is the cake which I made it yesterday.', 'This is the cake who I made yesterday.', 'This is the cake I made it yesterday.'], 'Kontaktsatz; it fällt weg, weil das Relativpronomen es ersetzt.'],
  ['Verbinde: „That’s the boy. His sister is in my class.“', 'That’s the boy whose sister is in my class.', ['That’s the boy who’s sister is in my class.', 'That’s the boy which sister is in my class.', 'That’s the boy who his sister is in my class.'], 'his sister → whose sister.'],
], 'Das Relativpronomen ersetzt he/she/it/his.'),
PK([
  ['Verbinde: „It rained all weekend. That was disappointing.“', 'It rained all weekend, which was disappointing.', ['It rained all weekend which was disappointing.', 'It rained all weekend, what was disappointing.', 'It rained all weekend, that was disappointing.'], 'Bezieht sich auf den ganzen Satz → Komma + which.'],
  ['Verbinde: „Tom passed the test. That surprised everyone.“', 'Tom passed the test, which surprised everyone.', ['Tom passed the test, who surprised everyone.', 'Tom passed the test, what surprised everyone.', 'Tom passed the test which surprised everyone.'], 'Nicht Tom überrascht, sondern dass er bestanden hat → , which.'],
  ['Verbinde: „My brother always eats my crisps. That is really annoying.“', 'My brother always eats my crisps, which is really annoying.', ['My brother always eats my crisps, who is really annoying.', 'My brother always eats my crisps, what is really annoying.', 'My brother always eats my crisps that is really annoying.'], 'Ganzer Satz → Komma + which.'],
  ['Verbinde: „We are flying to Dublin next weekend. That is exciting.“', 'We are flying to Dublin next weekend, which is exciting.', ['We are flying to Dublin next weekend, that is exciting.', 'We are flying to Dublin next weekend which is exciting.', 'We are flying to Dublin next weekend, what is exciting.'], 'Ganzer Satz → Komma + which.'],
], 'Bezieht sich der Zusatz auf den ganzen Satz? Dann Komma + which.'),
() => { const p = pick([['a baker', 'a person', 'who', 'makes bread', ['a person who makes bread', 'someone who makes bread', 'a person that makes bread']], ['a library', 'a place', 'where', 'you can borrow books', ['a place where you can borrow books', 'a building where you can borrow books']], ['a key', 'a thing', 'which', 'opens a door', ['a thing which opens a door', 'a thing that opens a door', 'a thing which opens doors', 'a thing that opens doors', 'something which opens a door', 'something that opens a door']], ['a nurse', 'a person', 'who', 'looks after sick people', ['a person who looks after sick people', 'someone who looks after sick people', 'a person that looks after sick people', 'a person who helps sick people', 'someone who helps sick people']]]); return TX(`Erkläre auf Englisch: <b>${p[0]}</b> is …`, p[4].map(x => x), `<i>${p[0][0].toUpperCase() + p[0].slice(1)} is ${p[4][0]}.</i>`, `Beginne mit „${p[1]} ${p[2]} …“.`); },
],
3: [
PT([
  ['Übersetze: Das ist der Junge, dessen Vater in Dublin arbeitet.', ['That is the boy whose father works in Dublin.', "That's the boy whose father works in Dublin.", 'This is the boy whose father works in Dublin.', "This is the boy whose dad works in Dublin.", "That's the boy whose dad works in Dublin."], 'dessen → whose.'],
  ['Übersetze: Der Film, den wir gesehen haben, war lustig.', ['The film we saw was funny.', 'The film which we saw was funny.', 'The film that we saw was funny.', 'The film we have seen was funny.', 'The film that we have seen was funny.', 'The film which we have seen was funny.'], 'den = Objekt → which/that oder Kontaktsatz.'],
  ['Übersetze: Ich kenne ein Mädchen, das Walisisch spricht.', ['I know a girl who speaks Welsh.', 'I know a girl that speaks Welsh.'], 'Mädchen = Person → who (nicht which).'],
  ['Übersetze: Das Buch, das auf dem Tisch liegt, gehört mir.', ['The book which is on the table is mine.', 'The book that is on the table is mine.', 'The book on the table is mine.', 'The book which is lying on the table is mine.', 'The book that is lying on the table is mine.'], 'Subjekt → which/that bleibt.'],
  ['Übersetze: Wir haben das Spiel gewonnen, was toll war.', ['We won the game, which was great.', 'We won the match, which was great.', 'We won the game, which was fantastic.', 'We won the match, which was fantastic.', 'We won the game, which was amazing.', 'We won the match, which was amazing.'], '„was“ bezieht sich auf den ganzen Satz → Komma + which.'],
], 'Kein Komma vor dem notwendigen Relativsatz; Komma nur bei „, which“ zum ganzen Satz.'),
() => { const r = pick([
    ['The woman ___ (1) car is parked outside is the doctor ___ (2) helped my grandma.', [['whose'], ['who', 'that']]],
    ['The museum ___ (1) we visited had a dragon ___ (2) was ten metres long.', [['which', 'that', '-'], ['which', 'that']]],
    ['Is that the girl ___ (1) won the race? – No, that’s her friend ___ (2) bike broke down.', [['who', 'that'], ['whose']]],
  ]); return TXN(`Setze ein (Strich „-“, wenn nichts nötig ist): <i>${r[0].replace(/___/g, gap)}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Person → who; Sache → which; Besitz → whose; Objekt → weglassbar.', 'Jede Lücke einzeln: Person, Sache, Besitz?'); },
],
} });

/* ===================== Reflexivpronomen und each other ===================== */
// [Subjekt, Objektpronomen, Reflexivpronomen]
const PRON = [['I', 'me', 'myself'], ['you (eine Person)', 'you', 'yourself'], ['he', 'him', 'himself'], ['she', 'her', 'herself'], ['it', 'it', 'itself'], ['we', 'us', 'ourselves'], ['you (mehrere)', 'you', 'yourselves'], ['they', 'them', 'themselves']];
const REFL = PRON.map(p => p[2]);
// [Satz mit ___, Reflexivpronomen, Erklärung]
const REF = [
  ['I cut ___ when I was cooking.', 'myself', 'I → myself.'],
  ['Did you hurt ___, Tom?', 'yourself', 'eine Person → yourself.'],
  ['Emma taught ___ to play the guitar.', 'herself', 'Emma = she → herself.'],
  ['Ben looked at ___ in the mirror.', 'himself', 'Ben = he → himself.'],
  ['The cat is washing ___.', 'itself', 'Tier = it → itself.'],
  ['We really enjoyed ___ at the party.', 'ourselves', 'enjoy oneself = Spaß haben; we → ourselves.'],
  ['Help ___ to some cake, children!', 'yourselves', 'mehrere Personen → yourselves.'],
  ['The players prepared ___ for the final.', 'themselves', 'they → themselves.'],
  ['Lucy made the dress ___.', 'herself', 'Verstärkung: selbst gemacht, ohne Hilfe.'],
  ['I can do it by ___.', 'myself', 'by myself = allein, ohne Hilfe.'],
  ['They introduced ___ to the new teacher.', 'themselves', 'sich vorstellen = introduce oneself.'],
  ['Be careful, kids! Don’t hurt ___.', 'yourselves', 'mehrere Personen → yourselves.'],
  ['My dad built the shed ___.', 'himself', 'Verstärkung: selbst gebaut.'],
  ['The door closed by ___.', 'itself', 'by itself = von allein.'],
];
// Objekt- oder Reflexivpronomen: [Satz, richtig, falsch, Erklärung]
const OR = [
  ['Tom is hungry. His mum makes ___ a sandwich.', 'him', 'himself', 'Die Mutter macht ihm ein Brot: andere Person → him.'],
  ['Tom is hungry. He makes ___ a sandwich.', 'himself', 'him', 'Tom macht sich selbst ein Brot: dieselbe Person → himself.'],
  ['Mia asked Ella a question, and Ella answered ___.', 'her', 'herself', 'Ella antwortet Mia: andere Person → her.'],
  ['Ella taught ___ how to juggle.', 'herself', 'her', 'Ella bringt es sich selbst bei → herself.'],
  ['Mr Smith is a nice teacher. We like ___.', 'him', 'himself', 'Wir mögen ihn: andere Person → him.'],
  ['We saw ___ in the shop window.', 'ourselves', 'us', 'wir sehen uns selbst → ourselves.'],
  ['Can you help ___? I can’t open this jar.', 'me', 'myself', 'Du hilfst mir: andere Person → me.'],
  ['I fell off my bike, but I didn’t hurt ___.', 'myself', 'me', 'Ich habe mich selbst verletzt → myself.'],
  ['The children were lost. A police officer helped ___.', 'them', 'themselves', 'Die Polizistin hilft ihnen → them.'],
  ['The children enjoyed ___ at the zoo.', 'themselves', 'them', 'enjoy oneself; they → themselves.'],
];
// themselves oder each other: [Satz, Antwort, Erklärung]
const EO = [
  ['Mia and Ella are friends. They phone ___ every day.', 'each other', 'Die eine ruft die andere an → each other (einander).'],
  ['The two boys looked at ___ and laughed.', 'each other', 'Jeder schaut den anderen an → each other.'],
  ['Before the party, the girls looked at ___ in the mirror.', 'themselves', 'Jede schaut sich selbst im Spiegel an → themselves.'],
  ['The twins often help ___ with their homework.', 'each other', 'gegenseitig → each other.'],
  ['The Celts made their tools ___.', 'themselves', 'selbst gemacht → themselves.'],
  ['The two sisters taught ___ how to swim.', 'each other', 'Sie brachten es sich gegenseitig bei → each other.'],
  ['We send ___ messages every evening.', 'each other', 'Wir schreiben uns gegenseitig → each other.'],
  ['Tom and Ben hurt ___ when they fell off the ladder.', 'themselves', 'Jeder hat sich selbst verletzt → themselves.'],
  ['Sam and Leo didn’t like ___ at first.', 'each other', 'Er mochte sie nicht und sie ihn nicht → each other.'],
  ['The players were proud of ___ after the match.', 'themselves', 'stolz auf sich selbst → themselves.'],
];

MODS.push({ id: 'reflexiv', grade: '7/8', short: 'Reflexivpronomen', title: 'Reflexivpronomen (myself, yourself …) und each other', area: 'Grammatik', ks: 'Personen und Sachverhalte genauer bestimmen: Reflexivpronomen und each other verwenden', needs: ['nomen'],
sum: `
<h3>Die Reflexivpronomen</h3>
${tbl(['Subjekt', 'Objektpronomen', 'Reflexivpronomen'], PRON.map(p => [p[0], p[1], '<b>' + p[2] + '</b>']))}
<p>Merkhilfe: Einzahl <b>-self</b>, Mehrzahl <b>-selves</b>. Es heißt <i>himself</i> und <i>themselves</i> (nicht hisself, theirselves).</p>
<h3>Wann braucht man sie?</h3>
<div class="merk"><b>1. Subjekt und Objekt sind dieselbe Person:</b> <i>Mia taught <b>herself</b> how to juggle.</i> (Sie brachte es sich selbst bei.)<br>Ist es eine <b>andere</b> Person, steht das Objektpronomen: <i>Ella asks <b>her</b> a lot of questions.</i> (Ella fragt Mia.)<br><b>2. Verstärkung „selbst“:</b> <i>I made the cake <b>myself</b>.</i> (ohne Hilfe) – <i>by myself</i> = allein.</div>
<h3>themselves oder each other?</h3>
<div class="merk"><b>themselves</b> = sich selbst: <i>The girls looked at <b>themselves</b> in the mirror.</i> (jede sich selbst)<br><b>each other</b> = einander, sich gegenseitig: <i>The girls looked at <b>each other</b>.</i> (die eine die andere)</div>
<h3>Deutsches „sich“ – im Englischen oft ohne Pronomen</h3>
${tbl(['Deutsch', 'Englisch'], [['sich fühlen', 'feel: <i>I feel tired.</i>'], ['sich treffen', 'meet: <i>We meet at six.</i>'], ['sich freuen auf', 'look forward to'], ['sich erinnern', 'remember'], ['sich beeilen', 'hurry (up)'], ['sich hinsetzen', 'sit down'], ['sich anziehen', 'get dressed'], ['sich entspannen', 'relax'], ['sich entscheiden', 'decide']])}
<p>Mit Reflexivpronomen dagegen: <i>enjoy yourself</i> (Spaß haben), <i>help yourself</i> (sich bedienen), <i>hurt yourself</i>, <i>introduce yourself</i>, <i>teach yourself</i>.</p>
<div class="fehl"><b>Typische Fehler:</b> <i>hisself, theirselves, ourself</i>; <i>I feel myself good</i> (→ I feel good); <i>We meet us</i> (→ We meet); <i>themselves</i> statt <i>each other</i>, wenn es gegenseitig ist.</div>`,
gens: {
1: [
() => { const p = pick(PRON); return CH(`Welches Reflexivpronomen gehört zu <b>${p[0]}</b>?`, p[2], REFL.filter(x => x !== p[2]).concat(['hisself', 'theirselves', 'ourself']), `${p[0]} → ${p[2]}`, 'Einzahl -self, Mehrzahl -selves.'); },
() => { const [s, r, ex] = pick(REF); return CH(s.replace('___', gap), r, REFL, ex, 'Wer ist das Subjekt?', s.replace('___', r)); },
() => { const [s, r, w, ex] = pick(OR); return CH(s.replace('___', gap), r, [w], ex, 'Dieselbe Person wie das Subjekt? Dann -self/-selves.', s.replace('___', r)); },
],
2: [
() => { const [s, r, ex] = pick(REF); return TX(s.replace('___', gap), r, ex, 'Reflexivpronomen passend zum Subjekt.', s.replace('___', r)); },
() => { const [s, r, ex] = pick(EO); return CH(s.replace('___', gap), r, ['each other', 'themselves', 'ourselves'], ex, 'Jeder sich selbst oder gegenseitig?', s.replace('___', r)); },
PK([
  ['Übersetze: „Ich fühle mich müde.“', 'I feel tired.', ['I feel myself tired.', 'I am feeling me tired.', 'Me feel tired.'], 'feel ohne Reflexivpronomen.'],
  ['Übersetze: „Wir treffen uns um acht.“', 'We’re meeting at eight.', ['We meet us at eight.', 'We are meeting ourselves at eight.', 'We meet each others at eight.'], 'meet ohne Pronomen.'],
  ['Übersetze: „Beeil dich!“', 'Hurry up!', ['Hurry yourself!', 'Hurry you up!', 'Hurry up yourself!'], 'hurry up ohne Pronomen.'],
  ['Übersetze: „Ich freue mich auf die Ferien.“', 'I’m looking forward to the holidays.', ['I look myself forward to the holidays.', 'I’m looking myself forward to the holidays.', 'I’m looking forward myself to the holidays.'], 'look forward to ohne Pronomen.'],
  ['Übersetze: „Setz dich bitte!“', 'Sit down, please!', ['Sit yourself, please!', 'Set you, please!', 'Sit you down, please!'], 'sit down ohne Pronomen.'],
  ['Übersetze: „Viel Spaß, ihr beiden!“', 'Enjoy yourselves, you two!', ['Enjoy you, you two!', 'Enjoy ourselves, you two!', 'Enjoy yourself them, you two!'], 'enjoy oneself; mehrere Personen → yourselves.'],
], 'Viele deutsche sich-Verben haben im Englischen kein Pronomen.'),
],
3: [
() => { const r = pick([
    ['A: Did you make this cake ___ (1)? B: Yes, but my sister helped ___ (2). We really enjoyed ___ (3).', [['yourself', 'yourselves'], ['me'], ['ourselves']]],
    ['Mia and Ella text ___ (1) every day. Ella says: “I’m teaching ___ (2) some Welsh, and Mia helps ___ (3) with the pronunciation.”', [['each other'], ['myself'], ['me']]],
    ['The Celts built their houses ___ (1). The young men trained with ___ (2) every day and later protected ___ (3) in battles.', [['themselves'], ['each other'], ['themselves']]],
    ['Grandpa cut ___ (1) while he was cooking. Grandma put a plaster on it for ___ (2). Then they sat in the garden and smiled at ___ (3).', [['himself'], ['him'], ['each other']]],
  ]); return TXN(`Setze ein (Objektpronomen, Reflexivpronomen oder each other): <i>${r[0].replace(/___/g, gap)}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Andere Person → me/him/her …; dieselbe Person → -self/-selves; gegenseitig → each other.', 'Jede Lücke einzeln: Wer tut was mit wem?'); },
PT([
  ['Übersetze: Er hat sich das selbst beigebracht.', ['He taught himself.', 'He taught himself that.', 'He taught himself this.', 'He has taught himself.', 'He taught it to himself.'], 'sich selbst beibringen = teach oneself.'],
  ['Übersetze: Wir kennen uns seit Jahren.', ['We have known each other for years.', "We've known each other for years."], 'gegenseitig → each other; seit Jahren → present perfect mit for.'],
  ['Übersetze: Bedient euch!', ['Help yourselves!'], 'sich bedienen = help oneself; mehrere → yourselves.'],
  ['Übersetze: Die beiden Mädchen sahen sich an und lachten.', ['The two girls looked at each other and laughed.', 'The girls looked at each other and laughed.'], 'die eine die andere → each other.'],
  ['Übersetze: Ich fühle mich heute nicht gut.', ["I don't feel well today.", "I don't feel good today.", "Today I don't feel well.", "I'm not feeling well today.", "I don't feel very well today."], 'feel ohne Reflexivpronomen.'],
], 'Erst überlegen: dieselbe Person, andere Person oder gegenseitig?'),
],
} });

/* ===================== Indirekte Rede ===================== */
// [direkt, Sprecher, indirekt (Antworten), Hinweis]
const IND = [
  ['„I like football.“', 'Tom said (that) …', ['Tom said that he liked football.', 'Tom said he liked football.'], 'like → liked; I → he.'],
  ['„I am tired.“', 'Emma said (that) …', ['Emma said that she was tired.', 'Emma said she was tired.'], 'am → was; I → she.'],
  ['„We live in Cardiff.“', 'They said (that) …', ['They said that they lived in Cardiff.', 'They said they lived in Cardiff.'], 'live → lived; we → they.'],
  ['„I have finished my homework.“', 'Ben said (that) …', ['Ben said that he had finished his homework.', 'Ben said he had finished his homework.'], 'have finished → had finished; my → his.'],
  ['„I will help you.“', 'Mia said (that) …', ['Mia said that she would help me.', 'Mia said she would help me.'], 'will → would; you → me.'],
  ['„I can swim.“', 'Leo said (that) …', ['Leo said that he could swim.', 'Leo said he could swim.'], 'can → could.'],
  ['„I saw a fox.“', 'Lucy said (that) …', ['Lucy said that she had seen a fox.', 'Lucy said she had seen a fox.', 'Lucy said that she saw a fox.', 'Lucy said she saw a fox.'], 'saw → had seen.'],
  ['„I am watching TV.“', 'Dad said (that) …', ['Dad said that he was watching TV.', 'Dad said he was watching TV.'], 'am watching → was watching.'],
];
const BACK = [['simple present', 'simple past', 'like → liked'], ['present progressive', 'past progressive', 'am going → was going'], ['simple past', 'past perfect', 'went → had gone'], ['present perfect', 'past perfect', 'have seen → had seen'], ['will', 'would', 'will come → would come'], ['can', 'could', 'can → could'], ['must', 'had to', 'must → had to']];
const TIME = [['today', 'that day'], ['tomorrow', 'the next day'], ['yesterday', 'the day before'], ['now', 'then'], ['here', 'there'], ['this', 'that'], ['next week', 'the following week'], ['last week', 'the week before'], ['ago', 'before']];

MODS.push({ id: 'indirekt', grade: '7/8', short: 'Indirekte Rede', title: 'Direkte und indirekte Rede', area: 'Grammatik', ks: 'Aussagen, Fragen und Aufforderungen anderer wiedergeben (direct and indirect speech)', needs: ['past', 'future'],
sum: `
<h3>Aussagen wiedergeben</h3>
<p>Steht das Einleitungsverb in der Vergangenheit (<b>said, told me</b>), rückt die Zeit des Gesagten <b>eine Stufe zurück</b> (backshift):</p>
${tbl(['direkte Rede', 'indirekte Rede', 'Beispiel'], BACK)}
<p>Personalpronomen und Begleiter passen sich an: <i>„<b>I</b> like <b>my</b> bike.“ → She said (that) <b>she</b> liked <b>her</b> bike.</i> Mit <b>say</b> ohne Person, mit <b>tell</b> + Person: <i>She <b>told me</b> (that) …</i></p>
<h3>Orts- und Zeitangaben</h3>
${tbl(['direkt', 'indirekt'], TIME)}
<h3>Fragen und Aufforderungen</h3>
<div class="merk">Fragen: <b>asked + Fragewort / if</b>, danach normale Wortstellung ohne do: <i>„Where do you live?“ → He asked me <b>where I lived</b>. „Are you OK?“ → She asked <b>if I was</b> OK.</i><br>Aufforderungen: <b>told / asked + Person + (not) to + Grundform</b>: <i>„Open the window!“ → She told me <b>to open</b> the window. „Don’t shout!“ → He told us <b>not to shout</b>.</i></div>
<p>Steht das Einleitungsverb im Präsens (<i>She <b>says</b> …</i>), gibt es keinen backshift.</p>
<div class="fehl"><b>Typische Fehler:</b> <i>He said me</i> (→ told me / said to me); <i>She asked where did I live</i> (→ where I lived); Pronomen nicht anpassen; <i>He told me don’t</i> (→ not to).</div>`,
gens: {
1: [
() => { const b = pick(BACK); return CH(`Backshift: Was wird in der indirekten Rede aus <b>${b[0]}</b>?`, b[1], BACK.map(x => x[1]), b[2], 'Eine Stufe weiter in die Vergangenheit.'); },
() => { const t = pick(TIME); return TX(`Indirekte Rede: Was wird aus <b>${t[0]}</b>?`, t[0] === 'ago' ? ['before', 'earlier'] : t[0] === 'tomorrow' ? ['the next day', 'the following day'] : t[0] === 'yesterday' ? ['the day before', 'the previous day'] : t[1], '', 'Später erzählt, stimmen „heute“, „hier“ nicht mehr.'); },
() => { const k = pick([['She ___ me that she was ill.', 'told'], ['She ___ that she was ill.', 'said'], ['He ___ us to be quiet.', 'told'], ['He ___ he was sorry.', 'said']]); return CH(k[0].replace('___', gap), k[1], ['said', 'told'], 'tell + Person; say ohne Person.', 'Steht direkt eine Person dahinter?', k[0].replace('___', k[1])); },
],
2: [
() => { const [d, s, a, ex] = pick(IND); return TX(`${d} → ${s}`, a, ex, 'Zeit eine Stufe zurück, Pronomen anpassen.', a[0]); },
PK([
  ['„Where do you live?“ – Wie lautet die indirekte Frage?', 'He asked me where I lived.', ['He asked me where did I live.', 'He asked me where do I live.', 'He said me where I lived.'], 'Keine Frage-Wortstellung, kein do; backshift.'],
  ['„Are you hungry?“ – Wie lautet die indirekte Frage?', 'She asked if I was hungry.', ['She asked was I hungry.', 'She asked if was I hungry.', 'She asked that I was hungry.'], 'Ja/Nein-Frage → if/whether.'],
  ['„Close the door!“ – Wie lautet die Aufforderung?', 'Mum told me to close the door.', ['Mum told me close the door.', 'Mum said me to close the door.', 'Mum told me that I close the door.'], 'told + Person + to + Grundform.'],
  ['„Don’t be late!“ – Wie lautet die Aufforderung?', 'The teacher told us not to be late.', ['The teacher told us don’t be late.', 'The teacher told us to not late.', 'The teacher said us not to be late.'], 'not to + Grundform.'],
], 'Fragen: if / Fragewort + Aussagesatz; Aufforderungen: to + Grundform.'),
() => { const k = pick([['„Clean your room!“', 'Mum told me …', ['Mum told me to clean my room.']], ['„Don’t touch the dog!“', 'The man told us …', ['The man told us not to touch the dog.', 'The man told us not to touch his dog.']], ['„Please help me.“', 'Grandma asked me …', ['Grandma asked me to help her.']], ['„Be quiet!“', 'The teacher told the class …', ['The teacher told the class to be quiet.']], ['„Don’t forget your homework.“', 'Mr Jones told us …', ['Mr Jones told us not to forget our homework.']]]); return TX(`${k[0]} → ${k[1]}`, k[2], '(not) to + Grundform; Pronomen anpassen.', 'told/asked + Person + (not) to …', k[2][0]); },
],
3: [
PT([
  ['„I visited my aunt yesterday.“ → Sarah said (that) …', ['Sarah said that she had visited her aunt the day before.', 'Sarah said she had visited her aunt the day before.', 'Sarah said that she had visited her aunt the previous day.', 'Sarah said she had visited her aunt the previous day.'], 'visited → had visited; my → her; yesterday → the day before.'],
  ['„We are going to Dublin next week.“ → They told me (that) …', ['They told me that they were going to Dublin the following week.', 'They told me they were going to Dublin the following week.', 'They told me that they were going to Dublin the next week.', 'They told me they were going to Dublin the next week.'], 'are going → were going; next week → the following week.'],
  ['„What time does the train leave?“ → The tourist asked …', ['The tourist asked what time the train left.', 'The tourist asked when the train left.'], 'Keine Frage-Wortstellung; does leave → left.'],
  ['„Have you ever been to Wales?“ → Tom asked me …', ['Tom asked me if I had ever been to Wales.', 'Tom asked me whether I had ever been to Wales.'], 'if + had been.'],
  ['„I will call you tomorrow.“ → Ben said (that) …', ['Ben said that he would call me the next day.', 'Ben said he would call me the next day.', 'Ben said that he would call me the following day.', 'Ben said he would call me the following day.'], 'will → would; tomorrow → the next day.'],
], 'Zeit, Pronomen, Ort und Zeitangabe prüfen.'),
PT([
  ['Zurück in direkte Rede: She said she was learning Welsh.', ['„I am learning Welsh.“', "I am learning Welsh.", "I'm learning Welsh."], 'was learning → am learning; she → I.'],
  ['Zurück in direkte Rede: He told me not to worry.', ["Don't worry.", "Don't worry!", 'Do not worry.'], 'Aufforderung → Imperativ.'],
  ['Zurück in direkte Rede: They asked if we liked fish.', ['Do you like fish?'], 'if → Ja/Nein-Frage mit do.'],
], 'Backshift rückwärts.'),
],
} });

/* ===================== Question tags ===================== */
// [Satz ohne Tag, Tag]
const TAGS = [
  ['You are from Wales', "aren't you"], ['She is your sister', "isn't she"], ['It isn’t cold today', 'is it'], ['They play rugby', "don't they"], ['He likes chips', "doesn't he"], ['You don’t speak Irish', 'do you'],
  ['We went to the beach', "didn't we"], ['She didn’t call', 'did she'], ['You have been to London', "haven't you"], ['He hasn’t finished yet', 'has he'], ['You can swim', "can't you"], ['They can’t come', 'can they'],
  ['It will rain', "won't it"], ['You won’t forget', 'will you'], ['Tom was late', "wasn't he"], ['The children were tired', "weren't they"], ['Emma should go to bed', "shouldn't she"], ['I am right', "aren't I"],
  ['Let’s go to the park', 'shall we'], ['Open the window', 'will you'], ['Your parents live in Leeds', "don't they"], ['The film starts at 8', "doesn't it"],
];

MODS.push({ id: 'tags', grade: '7/8', short: 'Question tags', title: 'Question tags (Frageanhängsel)', area: 'Grammatik', ks: 'Question tags verstehen und im Gespräch verwenden', needs: ['present', 'past'],
sum: `
<h3>Was sind question tags?</h3>
<p>Kurze Anhängsel am Satzende wie „…, oder?“, „…, nicht wahr?“. Man will Zustimmung oder fragt nach: <i>It’s cold, <b>isn’t it</b>?</i></p>
<div class="merk"><b>Bejahter Satz → verneinter Tag; verneinter Satz → bejahter Tag.</b><br>Im Tag steht das <b>Hilfsverb</b> des Satzes und ein <b>Pronomen</b>: <i>You <b>can</b> swim, <b>can’t you</b>? Tom <b>was</b> late, <b>wasn’t he</b>?</i><br>Ohne Hilfsverb hilft <b>do/does/did</b>: <i>She <b>likes</b> chips, <b>doesn’t she</b>? We <b>went</b> home, <b>didn’t we</b>?</i></div>
<h3>Sonderfälle</h3>
${tbl(['Satz', 'Tag'], [['I am …', '<b>aren’t I</b>?'], ['Let’s …', '<b>shall we</b>?'], ['Imperativ: Open …', '<b>will you</b>?'], ['Nomen als Subjekt: Emma …, The film …', 'Pronomen: she, it']])}
<p>Mit fallender Stimme erwartet man Zustimmung, mit steigender Stimme ist es eine echte Frage.</p>
<div class="fehl"><b>Typische Fehler:</b> Name statt Pronomen im Tag (<i>…, doesn’t Emma?</i>); Hilfsverb falsch (<i>She likes chips, isn’t she?</i>); bejaht + bejaht.</div>`,
gens: {
1: [
() => { const [s, t] = pick(TAGS.slice(0, 18)); return CH(`${s}, ${gap}?`, t, TAGS.map(x => x[1]).filter(x => x !== t && x.split(' ')[1] === t.split(' ')[1]).concat([t.includes("n't") ? t.replace("n't", '') : t.split(' ')[0] + "n't " + t.split(' ')[1]]), '', 'Bejaht → verneinter Tag, verneint → bejahter Tag.', `${s}, ${t}?`); },
() => { const k = pick([['Ist der Satz bejaht, ist der Tag …', 'verneint'], ['Ist der Satz verneint, ist der Tag …', 'bejaht']]); return CH(k[0], k[1], ['bejaht', 'verneint'], '', 'Immer das Gegenteil.'); },
() => { const [s, t] = pick(TAGS.filter(x => /^(They play|He likes|We went|Your parents|The film)/.test(x[0]))); return CH(`Welches Hilfsverb gehört in den Tag? <i>${s}, ${gap}?</i>`, t.split(' ')[0], ["don't", "doesn't", "didn't", "isn't", "aren't"], 'Ohne Hilfsverb im Satz → do/does/did.', 'Welche Zeit, welche Person?'); },
],
2: [
() => { const [s, t] = pick(TAGS); return TX(`${s}, ${gap}?`, t, '', 'Hilfsverb + Pronomen; bejaht ↔ verneint.', `${s}, ${t}?`); },
PK([
  ['Welcher Tag passt? „I’m late, …?“', "aren't I", ["amn't I", "am not I", "isn't I"], 'Sonderfall: aren’t I.'],
  ['Welcher Tag passt? „Let’s have a break, …?“', 'shall we', ["don't we", "let's we", "won't we"], 'Let’s → shall we.'],
  ['Welcher Tag passt? „Pass me the salt, …?“', 'will you', ["don't you", "do you", "aren't you"], 'Imperativ → will you.'],
  ['Welcher Tag passt? „Nobody called, …?“', 'did they', ["didn't they", "did nobody", "didn't he"], 'nobody ist schon verneint → bejahter Tag mit they.'],
], 'Sonderfälle merken.'),
],
3: [
() => { const r = pick([
    ['A: The weather in Ireland is often rainy, ___ (1)? B: Yes, but it hasn’t rained today, ___ (2)?', [["isn't it"], ['has it']]],
    ['A: You didn’t forget the tickets, ___ (1)? B: No. Let’s go, ___ (2)?', [['did you'], ['shall we']]],
    ['A: Emma lives in Cardiff, ___ (1)? B: Yes, and her brothers play rugby, ___ (2)?', [["doesn't she"], ["don't they"]]],
    ['A: I’m your best friend, ___ (1)? B: Of course. And you’ll help me, ___ (2)?', [["aren't I"], ["won't you"]]],
  ]); return TXN(`Ergänze den Dialog: <i>${r[0].replace(/___/g, gap)}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Hilfsverb, Pronomen, Gegenteil – und die Sonderfälle.', 'Jede Lücke einzeln.'); },
PT([
  ['Übersetze mit question tag: Du kommst aus Dublin, oder?', ["You come from Dublin, don't you?", "You are from Dublin, aren't you?", "You're from Dublin, aren't you?"], 'come → don’t you; be → aren’t you.'],
  ['Übersetze mit question tag: Sie hat das Spiel gewonnen, nicht wahr?', ["She won the game, didn't she?", "She has won the game, hasn't she?", "She won the match, didn't she?", "She has won the match, hasn't she?"], 'won → didn’t she; has won → hasn’t she.'],
  ['Übersetze mit question tag: Er kann nicht schwimmen, oder?', ["He can't swim, can he?", 'He cannot swim, can he?'], 'verneint → bejahter Tag.'],
], 'Gegenteil im Tag.'),
],
} });

/* ===================== Gerundium und Infinitiv ===================== */
const GV = ['enjoy', 'love', 'hate', 'like', 'stop', 'finish', 'mind', 'start', 'practise', 'avoid', 'keep', 'miss', 'suggest'];
const IV = ['want', 'decide', 'hope', 'plan', 'promise', 'learn', 'agree', 'forget', 'need', 'try', 'would like', 'refuse', 'offer'];
const GS = [
  ['I enjoy ___ (read) comics.', 'reading', 'enjoy + -ing.'], ['She finished ___ (write) the email.', 'writing', 'finish + -ing.'], ['Do you mind ___ (open) the window?', 'opening', 'mind + -ing.'],
  ['We want ___ (visit) Wales.', 'to visit', 'want + to.'], ['They decided ___ (take) the bus.', 'to take', 'decide + to.'], ['He hopes ___ (win) the race.', 'to win', 'hope + to.'],
  ['I’m good at ___ (draw).', 'drawing', 'Präposition + -ing.'], ['She is interested in ___ (learn) Irish.', 'learning', 'Präposition + -ing.'], ['Thanks for ___ (help) me.', 'helping', 'Präposition + -ing.'],
  ['I’m looking forward to ___ (see) you.', 'seeing', 'look forward to + -ing (to ist hier Präposition!).'], ['___ (swim) is good for you.', 'Swimming', 'Gerundium als Subjekt.'], ['I would like ___ (go) to Dublin.', 'to go', 'would like + to.'],
  ['He promised ___ (call) me.', 'to call', 'promise + to.'], ['Stop ___ (talk), please!', 'talking', 'stop + -ing.'], ['We are tired of ___ (wait).', 'waiting', 'Präposition + -ing.'], ['Don’t forget ___ (lock) the door.', 'to lock', 'forget + to (etwas noch tun).'],
];

MODS.push({ id: 'gerund', grade: '7/8', short: 'Gerundium', title: 'Gerundium (-ing-Form als Nomen) und Infinitiv', area: 'Grammatik', ks: 'Das Gerundium nach Verben, Adjektiven und Präpositionen verwenden', needs: ['present'],
sum: `
<h3>Was ist das Gerundium?</h3>
<p>Die <b>-ing-Form</b> eines Verbs, die wie ein <b>Nomen</b> gebraucht wird: <i><b>Swimming</b> is fun.</i> (Das Schwimmen macht Spaß.) <i>I love <b>reading</b>.</i></p>
<h3>Wann Gerundium?</h3>
<div class="merk"><b>1. Nach bestimmten Verben:</b> ${GV.join(', ')}.<br><b>2. Nach Präpositionen</b> – immer: <i>good <b>at</b> drawing, interested <b>in</b> learning, thanks <b>for</b> helping, instead <b>of</b> watching, before <b>leaving</b>, look forward <b>to</b> seeing.</i><br><b>3. Als Subjekt</b> am Satzanfang: <i><b>Learning</b> languages is useful.</i></div>
<h3>Wann to + Grundform?</h3>
<p>Nach: ${IV.join(', ')}. <i>I <b>want to</b> go. She <b>decided to</b> stay.</i></p>
<p>Nach <b>like, love, hate, start</b> geht beides. Achtung: <i>I stopped <b>talking</b></i> (hörte auf zu reden) ≠ <i>I stopped <b>to talk</b></i> (hielt an, um zu reden).</p>
<div class="fehl"><b>Typische Fehler:</b> <i>I enjoy to read</i> (→ reading); <i>I want going</i> (→ to go); <i>I look forward to see you</i> (→ seeing); <i>good in drawing</i> (→ at).</div>`,
gens: {
1: [
() => { const g = R2(); const v = g ? pick(GV.filter(x => !['like', 'love', 'hate', 'start', 'stop'].includes(x))) : pick(IV.filter(x => x !== 'forget' && x !== 'try')); return CH(`Was folgt auf <b>${v}</b>?`, g ? 'Gerundium (-ing)' : 'to + Grundform', ['Gerundium (-ing)', 'to + Grundform'], '', 'Lerne die Verben mit Beispiel.'); },
() => { const p = pick([['good ___ drawing', 'at'], ['interested ___ music', 'in'], ['thanks ___ coming', 'for'], ['afraid ___ spiders', 'of'], ['tired ___ waiting', 'of'], ['look forward ___ seeing you', 'to'], ['instead ___ watching TV', 'of'], ['bad ___ singing', 'at']]); return CH(p[0].replace('___', gap), p[1], ['at', 'in', 'for', 'of', 'to', 'on'], '', 'Feste Verbindungen lernen.'); },
() => { const v = pick(['swim', 'run', 'write', 'make', 'sit', 'dance', 'shop', 'lie', 'travel', 'get', 'take']); return TX(`-ing-Form von <b>${v}</b>?`, LP.EN.ing(v), '', 'Stummes e fällt weg; kurzer Vokal → Konsonant verdoppeln; ie → y.'); },
],
2: [
() => { const [s, r, ex] = pick(GS); return TX(s.replace(/___ \((\w+)\)/, `${gap} ($1)`), r, ex, 'Verb + -ing, Verb + to, oder Präposition?', s.replace(/___ \(\w+\)/, r)); },
PK([
  ['Welcher Satz ist richtig?', 'I’m looking forward to meeting you.', ['I’m looking forward to meet you.', 'I’m looking forward meeting you.', 'I’m looking forward for meeting you.'], 'to ist hier Präposition → -ing.'],
  ['Welcher Satz ist richtig?', 'She avoided talking to him.', ['She avoided to talk to him.', 'She avoided talk to him.', 'She avoided to talking to him.'], 'avoid + -ing.'],
  ['Welcher Satz ist richtig?', 'They agreed to meet at six.', ['They agreed meeting at six.', 'They agreed to meeting at six.', 'They agreed meet at six.'], 'agree + to.'],
], 'Verben mit -ing oder to auswendig lernen.'),
],
3: [
PT([
  ['Übersetze: Ich bin gut im Fotografieren.', ['I am good at taking photos.', "I'm good at taking photos.", 'I am good at taking pictures.', "I'm good at taking pictures.", 'I am good at photography.'], 'good at + -ing.'],
  ['Übersetze: Anstatt fernzusehen, lasen wir ein Buch.', ['Instead of watching TV, we read a book.', 'We read a book instead of watching TV.'], 'instead of + -ing.'],
  ['Übersetze: Ich freue mich darauf, Irland zu besuchen.', ["I'm looking forward to visiting Ireland.", 'I am looking forward to visiting Ireland.', 'I look forward to visiting Ireland.'], 'look forward to + -ing.'],
  ['Übersetze: Englisch zu lernen macht Spaß.', ['Learning English is fun.'], 'Gerundium als Subjekt.'],
  ['Übersetze: Sie hat beschlossen, Walisisch zu lernen.', ['She has decided to learn Welsh.', 'She decided to learn Welsh.'], 'decide + to.'],
], '-ing nach Präposition, to nach want/decide …'),
() => { const r = pick([
    ['I hate (get) up early, but I want (be) on time.', [['getting', 'to get'], ['to be']]],
    ['Thank you for (invite) me. I enjoyed (talk) to your parents.', [['inviting'], ['talking']]],
    ['We plan (visit) Belfast. My sister is excited about (see) the Titanic museum.', [['to visit'], ['seeing']]],
    ['He stopped (eat) sweets. He wants (get) fit.', [['eating'], ['to get']]],
  ]); return TXN(`Setze ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Verbliste prüfen; nach Präposition immer -ing.', 'Was steht direkt vor der Lücke?'); },
],
} });

/* ===================== Landeskunde ===================== */
// Länder: Name, Hauptstadt, Schutzpatron, Tag, Symbol, Sprache(n)
const NAT = [['England', 'London', 'St George', '23 April', 'the rose', 'English'], ['Scotland', 'Edinburgh', 'St Andrew', '30 November', 'the thistle', 'English, Scottish Gaelic, Scots'], ['Wales', 'Cardiff', 'St David', '1 March', 'the daffodil and the leek', 'Welsh and English'], ['Northern Ireland', 'Belfast', 'St Patrick', '17 March', 'the shamrock', 'English, Irish, Ulster Scots'], ['the Republic of Ireland', 'Dublin', 'St Patrick', '17 March', 'the shamrock and the harp', 'Irish and English']];
const BEAE = [['flat', 'apartment'], ['lift', 'elevator'], ['biscuit', 'cookie'], ['chips', 'French fries'], ['crisps', 'chips'], ['holiday', 'vacation'], ['mobile (phone)', 'cell phone'], ['underground', 'subway'], ['petrol', 'gas'], ['pavement', 'sidewalk'], ['rubbish', 'garbage'], ['football', 'soccer'], ['autumn', 'fall'], ['queue', 'line'], ['trousers', 'pants'], ['sweets', 'candy'], ['film', 'movie'], ['postcode', 'zip code'], ['timetable', 'schedule'], ['shop', 'store']];
const FACTS = [
  ['Welche Länder gehören zum <b>Vereinigten Königreich</b> (UK)?', 'England, Scotland, Wales, Northern Ireland', ['England, Scotland, Wales', 'England, Scotland, Wales, Ireland', 'England, Wales, Northern Ireland, the Republic of Ireland'], 'Great Britain = England, Scotland, Wales (die Insel). UK = Great Britain + Northern Ireland.'],
  ['Welche Länder liegen auf der Insel <b>Great Britain</b>?', 'England, Scotland, Wales', ['England, Scotland, Wales, Northern Ireland', 'England and Scotland', 'England, Wales, Ireland'], 'Nordirland liegt auf der Insel Irland.'],
  ['Mit welchem Geld bezahlt man in <b>Dublin</b>?', 'with the euro', ['with the pound', 'with the Irish pound', 'with the dollar'], 'Die Republik Irland ist in der EU und hat den Euro. In Nordirland gilt das Pfund.'],
  ['Mit welchem Geld bezahlt man in <b>Belfast</b>?', 'with the pound (sterling)', ['with the euro', 'with the dollar', 'with the Irish pound'], 'Nordirland gehört zum UK → Pfund.'],
  ['Was bedeutet <b>„Croeso i Gymru“</b>?', 'Welcome to Wales', ['Good morning, Wales', 'Long live Wales', 'Wales is beautiful'], 'Walisisch (Cymraeg); Wales heißt auf Walisisch Cymru.'],
  ['Wie heißt der höchste Berg in <b>Wales</b>?', 'Snowdon (Yr Wyddfa)', ['Ben Nevis', 'Scafell Pike', 'Carrauntoohil'], 'Ben Nevis (Schottland) ist der höchste im UK; Scafell Pike in England.'],
  ['Wie heißt der höchste Berg im <b>Vereinigten Königreich</b>?', 'Ben Nevis', ['Snowdon', 'Scafell Pike', 'Slieve Donard'], 'Ben Nevis in Schottland, 1345 m.'],
  ['Wer ist seit 2022 König des Vereinigten Königreichs?', 'King Charles III', ['King William V', 'King George VII', 'King Edward IX'], 'Charles III folgte Queen Elizabeth II.'],
  ['Wie heißt die Flagge des Vereinigten Königreichs?', 'the Union Jack (Union Flag)', ['the Stars and Stripes', 'the Red Dragon', 'the Tricolour'], 'Sie vereint die Kreuze von St George, St Andrew und St Patrick; Wales ist nicht vertreten.'],
  ['Welches Tier ist auf der Flagge von <b>Wales</b>?', 'a red dragon', ['a lion', 'a unicorn', 'an eagle'], 'Y Ddraig Goch, der rote Drache.'],
  ['Warum heißt Irland <b>„the Emerald Isle“</b>?', 'because it is so green', ['because emeralds are found there', 'because the sea around it is green', 'because of its flag'], 'emerald = Smaragd; viel Regen → grüne Wiesen.'],
  ['Welche Sprache spricht man <b>neben Englisch</b> in Wales?', 'Welsh', ['Gaelic', 'Irish', 'Scots'], 'Walisisch ist Amtssprache; Ortsschilder sind zweisprachig.'],
];

MODS.push({ id: 'uk', grade: '7/8', short: 'Britain & Ireland', title: 'Landeskunde: Großbritannien und Irland', area: 'Interkulturelle Kompetenz', ks: 'Soziokulturelles Orientierungswissen zu Großbritannien und Irland anwenden; britisches und amerikanisches Englisch unterscheiden', needs: [],
sum: `
<h3>British Isles, Great Britain, United Kingdom</h3>
${tbl(['Begriff', 'umfasst'], [['<b>Great Britain</b>', 'die Insel mit England, Scotland, Wales'], ['<b>United Kingdom</b> (UK)', 'England, Scotland, Wales und Northern Ireland'], ['<b>British Isles</b>', 'die Inselgruppe: Great Britain, die ganze Insel Irland und viele kleine Inseln'], ['<b>Republic of Ireland</b>', 'eigener Staat (Hauptstadt Dublin), in der EU, Euro']])}
<h3>Die Länder auf einen Blick</h3>
${tbl(['Land', 'Hauptstadt', 'Schutzpatron', 'Feiertag', 'Symbol', 'Sprachen'], NAT)}
<h3>Wales und Irland</h3>
<p><b>Wales</b> (Cymru): rote Drachenflagge, zweisprachige Schilder (<i>Croeso i Gymru</i> = Welcome to Wales), Burgen, höchster Berg Snowdon/Yr Wyddfa, Rugby ist Nationalsport. <b>Irland</b> heißt „the Emerald Isle“; die Insel ist geteilt: <b>Northern Ireland</b> gehört zum UK (Pfund), die <b>Republic of Ireland</b> ist unabhängig (Euro).</p>
<h3>Britisches und amerikanisches Englisch</h3>
${tbl(['British English', 'American English'], BEAE.slice(0, 12))}
<p>Schreibung: BE <i>colour, centre, travelled</i> – AE <i>color, center, traveled</i>.</p>
<div class="fehl"><b>Typische Fehler:</b> England = Großbritannien = UK verwechseln; Dublin gehört zum UK (nein!); <i>the Union Jack</i> zeigt das walisische Kreuz (nein, Wales fehlt).</div>`,
gens: {
1: [
() => { const n = pick(NAT); return CH(`Hauptstadt von <b>${n[0]}</b>?`, n[1], NAT.map(x => x[1]).concat(['Glasgow', 'Manchester', 'Swansea', 'Cork']), '', 'Fünf Hauptstädte merken.'); },
() => { const n = pick(NAT.slice(0, 4)); return CH(`Schutzpatron von <b>${n[0]}</b>?`, n[2], ['St George', 'St Andrew', 'St David', 'St Patrick'], `Feiertag: ${n[3]}; Symbol: ${n[4]}.`, 'Jedes Land hat einen Heiligen.'); },
() => { const b = pick(BEAE); const k = R2(); return k ? TX(`Amerikanisch für BE <b>${b[0]}</b>?`, b[1], '', 'Liste British/American English.') : TX(`Britisch für AE <b>${b[1]}</b>?`, b[0].replace(/ \(phone\)/, '') === b[0] ? b[0] : [b[0].replace(/ \(phone\)/, ''), 'mobile phone'], '', 'Liste British/American English.'); },
],
2: [
PK(FACTS, 'Siehe Merkwissen.'),
() => { const n = pick(NAT.slice(0, 4)); return CH(`Welches Symbol gehört zu <b>${n[0]}</b>?`, n[4], NAT.slice(0, 4).map(x => x[4]), '', 'Rose, Distel, Narzisse/Lauch, Kleeblatt.'); },
],
3: [
PT([
  ['Erkläre auf Englisch, was „the United Kingdom“ ist. (Ergänze: The UK is made up of …)', ['England, Scotland, Wales and Northern Ireland', 'England, Wales, Scotland and Northern Ireland', 'The UK is made up of England, Scotland, Wales and Northern Ireland.', 'four countries: England, Scotland, Wales and Northern Ireland'], 'UK = Great Britain + Northern Ireland.'],
  ['Wie heißt Wales auf Walisisch?', ['Cymru'], 'Cymru (sprich: Kömri).'],
  ['In welcher Stadt steht das Titanic-Museum? (Die Titanic wurde dort gebaut.)', ['Belfast'], 'Belfast, Northern Ireland.'],
  ['Welche Stadt ist Hauptstadt der Republik Irland?', ['Dublin'], 'Dublin am Fluss Liffey.'],
  ['Schreibe auf amerikanisch: „The colour of the centre is grey.“', ['The color of the center is gray.'], 'colour → color, centre → center, grey → gray.'],
], 'Landeskunde-Wissen.'),
() => { const f = pick(FACTS); return CH(f[0], f[1], f[2], f[3], 'Genau lesen: UK, Great Britain oder Ireland?'); },
],
} });

/* ===================== Redemittel ===================== */
const PHR = [
  ['Meinung äußern', 'Ich finde, dass …', ['I think (that) …', 'In my opinion, …']],
  ['zustimmen', 'Da stimme ich zu.', ['I agree.', 'I agree with you.']],
  ['widersprechen', 'Da bin ich anderer Meinung.', ["I don't agree.", 'I disagree.', "I don't think so."]],
  ['nachfragen', 'Kannst du das bitte wiederholen?', ['Can you repeat that, please?', 'Could you repeat that, please?', 'Can you say that again, please?']],
  ['nachfragen', 'Was bedeutet … ?', ['What does … mean?', 'What does it mean?']],
  ['Weg fragen', 'Entschuldigung, wie komme ich zum Bahnhof?', ['Excuse me, how do I get to the station?', 'Excuse me, how can I get to the station?', 'Excuse me, can you tell me the way to the station?']],
  ['Weg beschreiben', 'Geh geradeaus und nimm die zweite Straße links.', ['Go straight on and take the second street on the left.', 'Go straight ahead and take the second street on the left.', 'Go straight on and take the second road on the left.', 'Go straight on and take the second left.']],
  ['höflich bitten', 'Könnte ich bitte ein Glas Wasser haben?', ['Could I have a glass of water, please?', 'Can I have a glass of water, please?']],
  ['einkaufen', 'Wie viel kostet das?', ['How much is it?', 'How much does it cost?', 'How much is this?', 'How much does this cost?']],
  ['vorschlagen', 'Wie wäre es mit Kino?', ['What about going to the cinema?', 'How about going to the cinema?', 'Why don’t we go to the cinema?', "Let's go to the cinema."]],
  ['sich vorstellen', 'Ich wohne seit fünf Jahren in Halle.', ['I have lived in Halle for five years.', "I've lived in Halle for five years.", 'I have been living in Halle for five years.', "I've been living in Halle for five years."]],
  ['Gefallen ausdrücken', 'Ich habe große Lust darauf.', ["I'm looking forward to it.", 'I am really looking forward to it.', "I'm really looking forward to it.", 'I am looking forward to it.']],
];
const MAIL = [['Briefanrede an eine Freundin', 'Dear Emma,', ['Dear Emma,', 'Hi Emma,', 'Hello Emma,'], ['Dear Sir or Madam,', 'To Emma,', 'Hey you Emma,']], ['Briefanrede an Unbekannte (formell)', 'Dear Sir or Madam,', ['Dear Sir or Madam,'], ['Hi there,', 'Dear Emma,', 'Hello people,']], ['Schluss einer E-Mail an Freunde', 'Best wishes, / Love,', ['Best wishes,', 'Love,', 'Take care,'], ['Yours faithfully,', 'Goodbye forever,', 'Dear,']], ['Schluss eines formellen Briefs (Anrede Sir or Madam)', 'Yours faithfully,', ['Yours faithfully,'], ['Love,', 'See you,', 'Hugs,']]];

MODS.push({ id: 'redemittel', grade: '7/8', short: 'Redemittel', title: 'Redemittel: Gespräche, E-Mails, Meinungen', area: 'Sprechen und Schreiben', ks: 'Sich in Alltagssituationen verständigen, Meinungen äußern und begründen, E-Mails und Briefe adressatengerecht schreiben', needs: [],
sum: `
<h3>Meinung, Zustimmung, Widerspruch</h3>
${tbl(['Absicht', 'Redemittel'], [['Meinung', 'I think … ; In my opinion … ; I believe …'], ['begründen', '… because … ; That’s why … ; First, … Second, … Finally, …'], ['zustimmen', 'I agree (with you). ; That’s right. ; Good idea!'], ['widersprechen', 'I don’t agree. ; I’m not sure about that. ; Yes, but …'], ['nachfragen', 'Sorry? ; Can you repeat that, please? ; What does … mean?']])}
<h3>Unterwegs</h3>
${tbl(['Situation', 'Redemittel'], [['Weg fragen', 'Excuse me, how do I get to …? ; Is there a … near here?'], ['Weg beschreiben', 'Go straight on. ; Turn left/right. ; Take the second street on the left. ; It’s opposite / next to …'], ['einkaufen, bestellen', 'How much is it? ; Could I have …, please? ; Can I pay by card?'], ['vorschlagen', 'Let’s … ; What about …ing? ; Why don’t we …?']])}
<h3>E-Mail und Brief</h3>
<div class="merk"><b>Privat:</b> Dear Emma, / Hi Emma, … Best wishes, / Love, / See you soon,<br><b>Formell</b> (Name unbekannt): Dear Sir or Madam, … Yours faithfully,<br><b>Formell</b> (Name bekannt): Dear Mr Jones, … Yours sincerely,</div>
<p>Aufbau: Anrede → Bezug (Thanks for your email.) → Hauptteil in Absätzen → Abschluss (I’m looking forward to hearing from you.) → Grußformel. In der englischen Anrede steht ein Komma, der Text danach beginnt groß.</p>
<h3>Sprachmittlung (Mediation)</h3>
<p>Beim Vermitteln nicht Wort für Wort übersetzen, sondern den <b>Sinn</b> wiedergeben. Fehlt ein Wort: umschreiben (<i>It’s a thing which …</i>).</p>
<div class="fehl"><b>Typische Fehler:</b> <i>I am agree</i> (→ I agree); <i>I mean that …</i> für „Ich meine“ (besser: I think); <i>Become I …?</i> für „Bekomme ich …?“ (→ Can I have …?); Yours faithfully und Love vertauschen.</div>`,
gens: {
1: [
() => { const [s, d, a] = pick(PHR.filter(x => x[2][0].length < 28)); return CH(`${s}: Was sagst du für „${d}“?`, a[0], PHR.map(x => x[2][0]).filter(x => x !== a[0]), '', 'Feste Wendungen auswendig lernen.', a[0]); },
() => { const [s, r, , w] = pick(MAIL); return CH(`${s}?`, r.split(' / ')[0], w.concat([r.split(' / ')[0]]), '', 'Privat oder formell?'); },
() => { const k = pick([['„Become I a coke?“ – Was ist richtig?', 'Can I have a coke, please?', ['Become I a coke, please?', 'I become a coke.', 'Do I become a coke?']], ['„I am agree.“ – Was ist richtig?', 'I agree.', ['I am agreeing.', 'I agreed me.', 'I am agreed.']], ['„How do you call this in English?“ – Was ist richtig?', 'What do you call this in English?', ['How is this called in English?', 'How call you this in English?', 'How do you name this English?']]]); return CH(k[0], k[1], k[2], 'Falsche Freunde aus dem Deutschen.', 'Nicht Wort für Wort übersetzen.'); },
],
2: [
() => { const [s, d, a] = pick(PHR); return TX(`${s}: „${d}“`, a, '', 'Englische Redemittel aus dem Merkwissen.', a[0]); },
() => { const [s, , a] = pick(MAIL); return TX(`${s}?`, a, '', 'Privat: Dear/Hi … Love/Best wishes; formell: Dear Sir or Madam … Yours faithfully.'); },
PK([
  ['Du bestellst im Café in London. Was ist höflich?', 'Could I have a hot chocolate, please?', ['I want a hot chocolate.', 'Give me a hot chocolate.', 'Hot chocolate. Now.'], 'Could I have …, please?'],
  ['Jemand sagt: „Thanks a lot!“ Was antwortest du?', 'You’re welcome.', ['Please.', 'Bitteschön.', 'Thanks too.'], '„Bitte“ als Antwort auf Danke: You’re welcome. / No problem.'],
  ['Wie beendest du eine formelle E-Mail an „Dear Mrs Evans“?', 'Yours sincerely,', ['Yours faithfully,', 'Love,', 'Kisses,'], 'Name bekannt → Yours sincerely.'],
], 'Höflich und passend zum Adressaten.'),
],
3: [
PT([
  ['Sprachmittlung: Deine Oma fragt den Kellner in Dublin, ob es Fisch gibt. Was sagst du?', ['Do you have any fish?', 'Have you got any fish?', 'Is there any fish?', 'Do you have fish?', 'Have you got fish?'], 'Den Sinn vermitteln: Do you have …?'],
  ['Sprachmittlung: Dein Vater will wissen, wann der Bus nach Cardiff fährt. Frage den Fahrer.', ['When does the bus to Cardiff leave?', 'What time does the bus to Cardiff leave?', 'When does the bus leave for Cardiff?', 'What time does the bus leave for Cardiff?', 'When is the bus to Cardiff?'], 'Frage mit does … leave.'],
  ['Schreibe den Schlusssatz einer E-Mail: Ich freue mich darauf, von dir zu hören.', ["I'm looking forward to hearing from you.", 'I am looking forward to hearing from you.', 'I look forward to hearing from you.'], 'look forward to + -ing.'],
  ['Begründe deine Meinung: Ich mag Wales, weil die Landschaft wunderschön ist.', ['I like Wales because the landscape is beautiful.', 'I like Wales because the countryside is beautiful.', 'I like Wales because the landscape is wonderful.', 'I like Wales because the scenery is beautiful.'], 'because + Begründung.'],
], 'Sinn wiedergeben, nicht Wort für Wort.'),
() => { const k = pick([
    ['Ordne den Aufbau einer E-Mail: Grußformel, Hauptteil, Anrede, Bezug auf die letzte Mail', 'Anrede – Bezug auf die letzte Mail – Hauptteil – Grußformel', ['Bezug auf die letzte Mail – Anrede – Hauptteil – Grußformel', 'Anrede – Hauptteil – Grußformel – Bezug auf die letzte Mail', 'Hauptteil – Anrede – Bezug auf die letzte Mail – Grußformel']],
  ]); return CH(k[0], k[1], k[2], 'Dear … , Thanks for your email. … Best wishes,', 'Wie beginnt und endet ein Brief?'); },
],
} });
}
