// Englisch – Schuljahrgänge 7/8, Teil 1: present perfect progressive, past progressive und past perfect, Adjektive und Adverbien, Passiv, if-Sätze Typ I und II
// Grundlage: Fachlehrplan Englisch Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Sprachliche Mittel – Grammatik 7/8
{
const { R, pick, A } = LP;
const { T, CH, TX, TXN, PK, PT, gap, cap, IRRM, ing, pp, ppAll, past, pastAll, SUBJ, beP, wasP, haveP, pres, ACT, tbl } = LP.EN;
const MODS = LP.MODS;
const subj = noI => pick(noI ? SUBJ.filter(s => s[0] !== 'I') : SUBJ);
const LONG = [['wait', 'for the bus'], ['play', 'computer games'], ['learn', 'English'], ['live', 'in Magdeburg'], ['work', 'on the project'], ['watch', 'TV'], ['run', 'in the park'], ['rain', ''], ['read', 'this book'], ['practise', 'the piano'], ['clean', 'the house'], ['talk', 'on the phone']];
const DUR = ['for two hours', 'for ten minutes', 'since 9 o’clock', 'since lunchtime', 'for ages', 'all morning', 'since Monday'];

/* ===================== Present perfect progressive ===================== */
MODS.push({ id: 'perfekt', grade: '7/8', short: 'Present perfect progr.', title: 'Present perfect progressive', area: 'Grammatik', ks: 'Handlungen, die bis in die Gegenwart hineinreichen, erkennen, wiedergeben und formulieren', needs: ['past', 'present'],
sum: `
<h3>Bildung</h3>
<div class="merk"><b>have / has + been + Verb mit -ing</b><br><i>I <b>have been waiting</b> for two hours. She <b>has been learning</b> English since 2019.</i><br>Kurzform: <i>I’ve been waiting, she’s been learning.</i></div>
<h3>Wann?</h3>
<p>Eine Handlung hat in der Vergangenheit begonnen, <b>dauert bis jetzt an</b> (oder hat gerade aufgehört), und die <b>Dauer</b> ist wichtig. Typische Fragen: <i>How long have you been …?</i> Signalwörter: <b>for, since, all day, all morning, how long</b>.</p>
<h3>Present perfect simple oder progressive?</h3>
${tbl(['simple: have + 3. Form', 'progressive: have been + -ing'], [['Ergebnis, Anzahl, abgeschlossen', 'Dauer, Tätigkeit noch im Gang'], ['I <b>have read</b> three books this month.', 'I <b>have been reading</b> all afternoon.'], ['She <b>has written</b> five emails.', 'She <b>has been writing</b> emails since 8 o’clock.'], ['Zustandsverben (know, like, be, have = besitzen): I <b>have known</b> her for years.', '–']])}
<p>Sichtbare Spuren einer gerade beendeten Tätigkeit: <i>Your eyes are red. <b>Have</b> you <b>been crying</b>?</i></p>
<div class="fehl"><b>Typische Fehler:</b> <i>I am waiting since two hours</i> (Deutsch: „ich warte seit“ → have been waiting … for); been vergessen; <i>I have been knowing</i> (Zustandsverb).</div>`,
gens: {
1: [
() => { const [v, o] = pick(LONG.filter(x => x[0] !== 'rain')), [s, p] = subj(), d = pick(DUR); const r = `${haveP(p)} been ${ing(v)}`; return TX(`${cap(s)} ${gap} (${v}) ${o} ${d}.`, r, 'have/has + been + -ing: die Tätigkeit dauert bis jetzt.', 'Dauer bis jetzt → present perfect progressive.', `${cap(s)} ${r} ${o} ${d}.`); },
() => { const t = pick([['2015', 'since'], ['three years', 'for'], ['8 o’clock', 'since'], ['two hours', 'for'], ['last Friday', 'since'], ['a week', 'for'], ['breakfast', 'since'], ['twenty minutes', 'for']]); return CH(`It has been raining ${gap} ${t[0]}.`, t[1], ['since', 'for'], t[1] === 'since' ? 'Zeitpunkt → since.' : 'Zeitspanne → for.', 'Zeitpunkt oder Zeitspanne?'); },
() => { const [v, o] = pick(LONG.filter(x => x[0] !== 'rain')), [s, p] = subj(true); return TXN(`Frage: How long ${gap} ${s} ${gap} (${v}) ${o}?`, [['1. Lücke', haveP(p)], ['2. Lücke', `been ${ing(v)}`]], 'How long + have/has + Subjekt + been + -ing?', 'Das Hilfsverb kommt vor das Subjekt.', `How long ${haveP(p)} ${s} been ${ing(v)} ${o}?`); },
],
2: [
() => { const r = pick([
    ['I (read) three chapters this morning.', ['have read'], 'Anzahl/Ergebnis → simple.'],
    ['I (read) all morning, and I’m still not finished.', ['have been reading'], 'Dauer, noch nicht fertig → progressive.'],
    ['Emma (write) four postcards so far.', ['has written'], 'Anzahl → simple.'],
    ['Emma (write) postcards since lunchtime.', ['has been writing'], 'Dauer seit … → progressive.'],
    ['We (know) each other for six years.', ['have known'], 'know ist ein Zustandsverb → simple.'],
    ['Why are you so out of breath? – I (run).', ['have been running'], 'Spuren einer gerade beendeten Tätigkeit → progressive.'],
    ['They (visit) London twice.', ['have visited'], 'Wie oft → simple.'],
    ['My dad (repair) the car for three hours.', ['has been repairing'], 'Dauer → progressive.'],
  ]); return TX(`Simple oder progressive? <i>${r[0].replace(/\(([^)]+)\)/, gap + ' ($1)')}</i>`, r[1], r[2], 'Anzahl, Ergebnis, Zustandsverb → simple; Dauer, Tätigkeit → progressive.'); },
PK([
  ['„Ich lerne seit drei Jahren Englisch.“ Was ist richtig?', "I have been learning English for three years.", ['I am learning English since three years.', 'I learn English for three years.', 'I have been learning English since three years.'], 'Dauer bis jetzt → present perfect progressive mit for.'],
  ['„Wie lange wartest du schon?“ Was ist richtig?', 'How long have you been waiting?', ['How long are you waiting?', 'How long do you wait?', 'How long have you waited since?'], 'How long + present perfect progressive.'],
  ['„Sie kennt ihn seit 2020.“ Was ist richtig?', 'She has known him since 2020.', ['She has been knowing him since 2020.', 'She knows him since 2020.', 'She is knowing him since 2020.'], 'know: Zustandsverb → simple.'],
], 'Deutsches Präsens mit „seit“ → englisches present perfect.'),
() => { const [v, o] = pick(LONG), [s, p] = subj(), d = pick(DUR); const isRain = v === 'rain'; const S = isRain ? 'it' : s; const P = isRain ? '3' : p; const r = `${haveP(P) === 'has' ? "hasn't" : "haven't"} been ${ing(v)}`; return TX(`${cap(S)} ${gap} (not / ${v})${o ? ' ' + o : ''} ${d}.`, r, 'Verneinung: haven’t/hasn’t been + -ing.', 'not hängt an have/has.', `${cap(S)} ${r}${o ? ' ' + o : ''} ${d}.`); },
],
3: [
PT([
  ['Übersetze: Wir warten seit zwanzig Minuten auf den Bus.', ['We have been waiting for the bus for twenty minutes.', 'We have been waiting for the bus for 20 minutes.', 'For twenty minutes we have been waiting for the bus.'], 'Dauer bis jetzt: have been + -ing, Zeitspanne → for.'],
  ['Übersetze: Es regnet seit heute Morgen.', ['It has been raining since this morning.'], 'Zeitpunkt → since.'],
  ['Übersetze: Wie lange spielst du schon Gitarre?', ['How long have you been playing the guitar?', 'How long have you been playing guitar?'], 'How long + present perfect progressive.'],
  ['Übersetze: Ich habe heute schon zwei Tests geschrieben.', ['I have already written two tests today.', 'I have written two tests today.', "I've already written two tests today."], 'Anzahl → present perfect simple.'],
], 'Deutsches „seit“ mit Präsens wird im Englischen present perfect.'),
() => { const r = pick([
    ['Ben (play) computer games since 2 o’clock. He (win) three games so far.', [['has been playing'], ['has won']]],
    ['I (look) for my keys all morning, but I (not / find) them yet.', [['have been looking'], ["haven't found"]]],
    ['Lucy and Mia (know) each other since kindergarten. They (talk) on the phone for an hour now.', [['have known'], ['have been talking']]],
  ]); return TXN(`Setze ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Dauer → progressive; Anzahl, Ergebnis, Zustand → simple.', 'Jede Lücke einzeln entscheiden.'); },
],
} });

/* ===================== Past progressive und past perfect ===================== */
// [Hintergrund-Verb, Ergänzung, Subjekt des Ereignisses, Grundform, simple past, Rest]
const INTR = [['watch', 'TV', 'the phone', 'ring', 'rang', ''], ['walk', 'home', 'it', 'start', 'started', 'to rain'], ['have', 'dinner', 'the lights', 'go', 'went', 'out'], ['cycle', 'to school', 'I', 'see', 'saw', 'an accident'], ['read', 'in bed', 'I', 'hear', 'heard', 'a strange noise'], ['play', 'football', 'Ben', 'hurt', 'hurt', 'his knee'], ['do', 'my homework', 'my friend', 'call', 'called', ''], ['sleep', '', 'the alarm', 'go', 'went', 'off']];
const PERF = [['the film', 'start', 'we arrived at the cinema'], ['the train', 'leave', 'we got to the station'], ['the shop', 'close', 'I got there'], ['everybody', 'go', 'Tom arrived at the party'], ['the rain', 'stop', 'we left the house']];

MODS.push({ id: 'vergangenheit', grade: '7/8', short: 'Past progr. & perfect', title: 'Past progressive und past perfect', area: 'Grammatik', ks: 'Geschehnisse unter Berücksichtigung von Vor-, Gleich- und Nachzeitigkeit erkennen und anwenden', needs: ['past'],
sum: `
<h3>Past progressive: was gerade im Gange war</h3>
<div class="merk"><b>was / were + Verb mit -ing</b>: <i>At 8 o’clock I <b>was watching</b> TV. We <b>were walking</b> home when it started to rain.</i></div>
<p>Die längere Handlung im Hintergrund steht im <b>past progressive</b>, die plötzliche, kurze Handlung im <b>simple past</b>: <i>I <b>was reading</b> (Hintergrund) when the phone <b>rang</b> (plötzlich).</i> Mit <b>while</b> laufen zwei Handlungen gleichzeitig: <i><b>While</b> Mum <b>was cooking</b>, Dad <b>was cleaning</b> the car.</i></p>
<h3>Past perfect: was vorher geschehen war (Vorvergangenheit)</h3>
<div class="merk"><b>had + past participle</b> (3. Form), für alle Personen gleich: <i>When we arrived, the film <b>had</b> already <b>started</b>.</i><br>Es zeigt, was <b>noch früher</b> passiert war als eine andere Handlung in der Vergangenheit.</div>
<p>Signalwörter: <b>after, before, already, by the time, when</b>. <i><b>After</b> she <b>had finished</b> her homework, she <b>went</b> out.</i></p>
<h3>Die Zeitlinie</h3>
<p>past perfect (vorher) → simple past (dann) → present (jetzt).</p>
<div class="fehl"><b>Typische Fehler:</b> <i>When the phone was ringing, I read</i> (umgekehrt!); <i>had went</i> (→ had gone); past perfect ohne zweite Handlung in der Vergangenheit.</div>`,
gens: {
1: [
() => { const [s, p] = subj(); const [v, o] = pick(ACT); const r = `${wasP(p)} ${ing(v)}`; return TX(`At 6 o'clock yesterday ${s} ${gap} (${v}) ${o}.`, r, 'Zu einem Zeitpunkt im Gange → past progressive.', 'was/were + -ing.', `At 6 o'clock yesterday ${s} ${r} ${o}.`); },
() => { const [s, p] = subj(); const v = pick(['finish', 'eat', 'leave', 'see', 'write', 'go', 'lose', 'forget']); const o = { finish: 'the test', eat: 'breakfast', leave: 'the house', see: 'the film', write: 'the email', go: 'home', lose: 'the key', forget: 'the date' }[v]; return TX(`Past perfect: ${cap(s)} ${gap} (${v}) ${o}.`, ppAll(v).map(x => `had ${x}`), 'had + 3. Form, für alle Personen gleich.', 'had + past participle.'); },
() => { const k = pick([['___ we were walking home, it started to rain.', 'While'], ['I was reading ___ I heard a noise.', 'when'], ['___ she had finished her homework, she went out.', 'After'], ['___ the film started, we had bought popcorn.', 'Before']]); return CH(k[0].replace('___', gap), k[1], ['While', 'when', 'After', 'Before'], '', 'while: gleichzeitig; when: plötzlich; after/before: Reihenfolge.'); },
],
2: [
() => { const [v, o, es, eb, ep, rest] = pick(INTR); const O = o ? ' ' + o : '', Re = rest ? ' ' + rest : ''; return TXN(`I ${gap} (${v})${O} when ${es} ${gap} (${eb})${Re}.`, [['1. Lücke', `was ${ing(v)}`], ['2. Lücke', ep]], 'Hintergrund → past progressive; plötzliches Ereignis → simple past.', 'Was war im Gange, was kam plötzlich?', `I was ${ing(v)}${O} when ${es} ${ep}${Re}.`); },
() => { const [x, v, ref] = pick(PERF); return TX(`When ${ref}, ${x} ${gap} (already / ${v}).`, ppAll(v).map(y => `had already ${y}`), 'Das war noch früher → past perfect.', 'had + already + 3. Form.', `When ${ref}, ${x} had already ${pp(v)}.`); },
PK([
  ['Welcher Satz ist richtig?', 'I was having a shower when somebody knocked at the door.', ['I had a shower when somebody was knocking at the door.', 'I was having a shower when somebody was knock at the door.', 'I have a shower when somebody knocked at the door.'], 'Hintergrund → past progressive, plötzlich → simple past.'],
  ['Welcher Satz ist richtig?', 'After we had eaten, we went for a walk.', ['After we have eaten, we went for a walk.', 'After we ate, we had gone for a walk.', 'After we had eat, we went for a walk.'], 'Das Frühere → past perfect.'],
  ['Welcher Satz ist richtig?', 'While I was cooking, my sister was doing her homework.', ['While I cooked, my sister was do her homework.', 'While I was cook, my sister did her homework.', 'While I had cooked, my sister was doing her homework.'], 'Zwei gleichzeitige Hintergrundhandlungen.'],
], 'Erst die Reihenfolge der Handlungen klären.'),
],
3: [
() => { const r = pick([
    ['When I (arrive) at school, the lesson (already / begin).', [['arrived'], ['had already begun']]],
    ['While we (wait) for the bus, we (see) our teacher.', [['were waiting'], ['saw']]],
    ['Tom (not / go) to the cinema because he (already / see) the film.', [["didn't go"], ['had already seen']]],
    ['It (snow) when we (wake) up this morning.', [['was snowing'], ['woke']]],
    ['After Emma (find) her ticket, she (get) on the train.', [['had found'], ['got']]],
  ]); return TXN(`Setze ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Hintergrund → past progressive; Reihenfolge → simple past; früher → past perfect.', 'Zeichne dir eine Zeitlinie.'); },
PT([
  ['Übersetze: Als ich nach Hause kam, war meine Schwester schon gegangen.', ['When I came home, my sister had already left.', 'When I got home, my sister had already left.', 'When I came home, my sister had already gone.', 'When I got home, my sister had already gone.'], 'Früher → past perfect.'],
  ['Übersetze: Ich telefonierte gerade, als der Lehrer hereinkam.', ['I was talking on the phone when the teacher came in.', 'I was phoning when the teacher came in.', 'I was on the phone when the teacher came in.'], 'Im Gange → past progressive; plötzlich → simple past.'],
  ['Übersetze: Nachdem wir gegessen hatten, spielten wir Karten.', ['After we had eaten, we played cards.', 'After we had eaten we played cards.', 'We played cards after we had eaten.'], 'Nachdem … hatten → past perfect.'],
], 'Achte auf die Reihenfolge.'),
() => { const r = pick([
    ['„When I was arriving, the film started.“', 'When I arrived, the film had already started.', ['When I had arrived, the film was starting.', 'When I arrived, the film has already started.', 'When I was arriving, the film had started.']],
    ['„While I watched TV, the lights were going out.“', 'While I was watching TV, the lights went out.', ['While I had watched TV, the lights went out.', 'While I watched TV, the lights had gone out.', 'While I was watch TV, the lights went out.']],
  ]); return CH(`Verbessere: ${r[0]}`, r[1], r[2], '', 'Hintergrund, plötzliches Ereignis, Vorvergangenheit?'); },
],
} });

/* ===================== Adjektive und Adverbien ===================== */
const ADJ = [['big', 'bigger', 'biggest'], ['small', 'smaller', 'smallest'], ['nice', 'nicer', 'nicest'], ['happy', 'happier', 'happiest'], ['easy', 'easier', 'easiest'], ['funny', 'funnier', 'funniest'], ['hot', 'hotter', 'hottest'], ['cheap', 'cheaper', 'cheapest'], ['fast', 'faster', 'fastest'], ['old', 'older', 'oldest'], ['good', 'better', 'best'], ['bad', 'worse', 'worst'], ['far', 'further', 'furthest'], ['expensive', 'more expensive', 'most expensive'], ['interesting', 'more interesting', 'most interesting'], ['beautiful', 'more beautiful', 'most beautiful'], ['famous', 'more famous', 'most famous'], ['careful', 'more careful', 'most careful'], ['dangerous', 'more dangerous', 'most dangerous'], ['high', 'higher', 'highest'], ['wet', 'wetter', 'wettest'], ['popular', 'more popular', 'most popular']];
const ADV = [['careful', 'carefully'], ['quick', 'quickly'], ['slow', 'slowly'], ['easy', 'easily'], ['happy', 'happily'], ['good', 'well'], ['fast', 'fast'], ['hard', 'hard'], ['late', 'late'], ['terrible', 'terribly'], ['quiet', 'quietly'], ['loud', 'loudly'], ['beautiful', 'beautifully'], ['angry', 'angrily'], ['gentle', 'gently'], ['polite', 'politely'], ['nervous', 'nervously'], ['perfect', 'perfectly']];
const AV = [['She sings ___.', 'beautiful', 'beautifully', 'adv'], ['The song is ___.', 'beautiful', 'beautiful', 'adj'], ['He drives very ___.', 'careful', 'carefully', 'adv'], ['He is a ___ driver.', 'careful', 'careful', 'adj'], ['The soup smells ___.', 'good', 'good', 'adj'], ['You did that ___!', 'good', 'well', 'adv'], ['Please speak ___.', 'slow', 'slowly', 'adv'], ['This test looks ___.', 'easy', 'easy', 'adj'], ['I passed the test ___.', 'easy', 'easily', 'adv'], ['She felt ___ after the race.', 'tired', 'tired', 'adj'], ['The children played ___ in the garden.', 'happy', 'happily', 'adv'], ['That sounds ___!', 'great', 'great', 'adj']];

MODS.push({ id: 'adjektive', grade: '7/8', short: 'Adjektive & Adverbien', title: 'Adjektive, Adverbien und ihre Steigerung', area: 'Grammatik', ks: 'Adjektive, Adverbien und ihre Steigerungsformen anwenden', needs: ['nomen'],
sum: `
<h3>Steigerung der Adjektive</h3>
${tbl(['Adjektiv', 'Regel', 'Beispiel'], [['einsilbig', '-er, -est', 'old – older – oldest'], ['auf e', '-r, -st', 'nice – nicer – nicest'], ['kurzer Vokal + Konsonant', 'verdoppeln', 'big – bigger – biggest, hot – hotter'], ['zweisilbig auf -y', '-ier, -iest', 'happy – happier – happiest'], ['lange Adjektive (2+ Silben)', 'more, most', 'interesting – more interesting – most interesting'], ['unregelmäßig', '', 'good – better – best, bad – worse – worst, far – further – furthest, much/many – more – most']])}
<h3>Vergleiche</h3>
<p><b>than</b> nach dem Komparativ: <i>London is bigger <b>than</b> Cardiff.</i> Gleichheit: <i>Tom is <b>as</b> tall <b>as</b> Ben.</i> Ungleichheit: <i>not as … as</i>. Superlativ mit <b>the</b>: <i>Ben Nevis is <b>the highest</b> mountain in the UK.</i></p>
<h3>Adverbien der Art und Weise</h3>
<div class="merk">Ein <b>Adjektiv</b> beschreibt ein <b>Nomen</b> (<i>a <b>careful</b> driver</i>), ein <b>Adverb</b> beschreibt, <b>wie</b> jemand etwas tut (<i>he drives <b>carefully</b></i>). Bildung: Adjektiv + <b>-ly</b>.</div>
${tbl(['Regel', 'Beispiel'], [['meist + ly', 'quick → quickly, careful → carefully'], ['-y → -ily', 'easy → easily, happy → happily'], ['-le → -ly', 'terrible → terribly, gentle → gently'], ['unregelmäßig', 'good → <b>well</b>, fast → fast, hard → hard, late → late']])}
<p>Nach <b>be, look, feel, smell, sound, taste, seem</b> steht das <b>Adjektiv</b>: <i>You look <b>tired</b>. The pizza tastes <b>good</b>.</i> Steigerung der Adverbien: <i>more carefully, faster, better</i>.</p>
<div class="fehl"><b>Typische Fehler:</b> <i>more bigger, the most best, gooder</i>; <i>She sings good</i> (→ well); <i>bigger as</i> (→ than); <i>The soup smells well</i>.</div>`,
gens: {
1: [
() => { const a = pick(ADJ); const k = R(1, 2); return TX(`${k === 1 ? 'Komparativ' : 'Superlativ'} von <b>${a[0]}</b>?`, k === 1 ? [a[1]] : [a[2], 'the ' + a[2]], a.join(' – '), 'Einsilbig: -er/-est; lang: more/most; unregelmäßig: Liste.'); },
() => { const a = pick(ADV); return TX(`Adverb zu <b>${a[0]}</b>?`, a[1], '', 'Meist -ly; -y wird -ily; good → well.'); },
() => { const k = pick([['London is bigger ___ Cardiff.', 'than'], ['Tom is as tall ___ his dad.', 'as'], ['This is ___ best day of my life!', 'the'], ['My bag is not as heavy ___ yours.', 'as'], ['Cats are quieter ___ dogs.', 'than']]); return CH(k[0].replace('___', gap), k[1], ['than', 'as', 'the', 'then'], '', 'Komparativ + than; as … as; Superlativ mit the.'); },
],
2: [
() => { const [q, base, r, t] = pick(AV); return TX(q.replace('___', `${gap} (${base})`), r, t === 'adv' ? 'Wie wird etwas getan? → Adverb.' : 'Beschreibt eine Person/Sache oder steht nach be/look/smell/sound/feel → Adjektiv.', 'Adjektiv oder Adverb?', q.replace('___', r)); },
() => { const a = pick(ADJ.filter(x => !['far'].includes(x[0]))), sub = pick([['This book', 'that one'], ['My bike', 'your bike'], ['Wales', 'Northern Ireland'], ['Today', 'yesterday']]); return TX(`${sub[0]} is ${gap} (${a[0]}) than ${sub[1]}.`, a[1], 'Komparativ + than.', 'Kurz → -er; lang → more.', `${sub[0]} is ${a[1]} than ${sub[1]}.`); },
() => { const [s, a] = pick([['Ben Nevis is ___ mountain in the UK.', 'high'], ['London is ___ city in Britain.', 'big'], ['This is ___ joke I have ever heard.', 'funny'], ['July is often ___ month of the year.', 'hot'], ['That was ___ film of the year.', 'bad'], ['Shakespeare is ___ writer in England.', 'famous'], ['Football is ___ sport in our school.', 'popular'], ['This is ___ book in the library.', 'interesting'], ['Mia is ___ singer in our class.', 'good'], ['This is ___ phone in the shop.', 'expensive'], ['Leo is ___ runner in the team.', 'fast'], ['Wales has some of ___ beaches in Europe.', 'beautiful']]); const f = ADJ.find(x => x[0] === a)[2]; return TX(s.replace('___', `${gap} (${a})`), 'the ' + f, 'Superlativ mit the.', 'the + -est oder the most.', s.replace('___', 'the ' + f)); },
PK([
  ['Welcher Satz ist richtig?', 'Ben Nevis is the highest mountain in the UK.', ['Ben Nevis is the most high mountain in the UK.', 'Ben Nevis is the higher mountain in the UK.', 'Ben Nevis is highest mountain in UK.'], 'high → highest.'],
  ['Welcher Satz ist richtig?', 'My English is getting better and better.', ['My English is getting gooder and gooder.', 'My English is getting more good.', 'My English is getting best and best.'], 'good – better – best.'],
  ['Welcher Satz ist richtig?', 'You did that really well!', ['You did that really good!', 'You did that real well!', 'You did that really goodly!'], 'Adverb von good: well.'],
], 'Steigerung und Adverbformen prüfen.'),
],
3: [
() => { const r = pick([
    ['Mia runs (fast) than Leo, but Leo jumps (high) of all.', [['faster'], ['the highest', 'highest']]],
    ['This exercise was (easy) than the last one. I did it (easy).', [['easier'], ['easily']]],
    ['The weather in Wales is often (wet) than in London, but the beaches are (beautiful).', [['wetter'], ['more beautiful', 'beautiful']]],
    ['She speaks English (good) than me, but I write (careful).', [['better'], ['more carefully', 'carefully']]],
  ]); return TXN(`Setze ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Erst entscheiden: Adjektiv oder Adverb, Grundstufe, Komparativ oder Superlativ?', 'Signalwörter: than → Komparativ; of all → Superlativ.'); },
PT([
  ['Übersetze: Cardiff ist kleiner als London.', ['Cardiff is smaller than London.'], 'Komparativ + than.'],
  ['Übersetze: Sie fährt vorsichtiger als ihr Bruder.', ['She drives more carefully than her brother.', 'She drives more carefully than her brother does.'], 'Adverb im Komparativ: more carefully.'],
  ['Übersetze: Das ist das interessanteste Buch, das ich kenne.', ['That is the most interesting book I know.', "That's the most interesting book I know.", 'This is the most interesting book I know.', 'That is the most interesting book that I know.'], 'Superlativ mit most.'],
  ['Übersetze: Die Suppe schmeckt gut.', ['The soup tastes good.'], 'Nach taste: Adjektiv.'],
], 'Adjektiv oder Adverb, und welche Stufe?'),
() => { const a = pick(ADJ.filter(x => x[1].startsWith('more'))), b = pick(ADJ.filter(x => !x[1].startsWith('more') && !['good', 'bad', 'far'].includes(x[0]))); return CH(`Welche Reihe ist ganz richtig?`, `${b[0]} – ${b[1]} – ${b[2]}; ${a[0]} – ${a[1]} – ${a[2]}`, [`${b[0]} – more ${b[0]} – most ${b[0]}; ${a[0]} – ${a[0]}er – ${a[0]}est`, `${b[0]} – ${b[1]} – most ${b[0]}; ${a[0]} – more ${a[0]}er – ${a[2]}`, `${b[0]} – ${b[0]}r – ${b[0]}st; ${a[0]} – ${a[1]} – ${a[0]}est`], '', 'Kurz: -er/-est; lang: more/most.'); },
],
} });

/* ===================== Passiv ===================== */
// [Subjekt im Passiv, Verb, Rest, Plural?, Zeit]
const PAS = [['English', 'speak', 'in many countries', 0, 'present'], ['Welsh', 'speak', 'in Wales', 0, 'present'], ['Cars', 'make', 'in this factory', 1, 'present'], ['The rooms', 'clean', 'every day', 1, 'present'], ['Tea', 'drink', 'all over Britain', 0, 'present'], ['The Tower of London', 'build', 'in the 11th century', 0, 'past'], ['Romeo and Juliet', 'write', 'by Shakespeare', 0, 'past'], ['The windows', 'break', 'last night', 1, 'past'], ['The first email', 'send', 'in 1971', 0, 'past'], ['The match', 'win', 'by Wales', 0, 'past'], ['The new bridge', 'open', 'next year', 0, 'future'], ['The results', 'publish', 'tomorrow', 1, 'future'], ['My bike', 'steal', '', 0, 'perfect'], ['The homework', 'finish', 'already', 0, 'perfect'], ['Two new schools', 'build', 'in our town', 1, 'perfect']];
const pasForm = (v, pl, t) => t === 'present' ? `${pl ? 'are' : 'is'} ${pp(v)}` : t === 'past' ? `${pl ? 'were' : 'was'} ${pp(v)}` : t === 'future' ? `will be ${pp(v)}` : `${pl ? 'have' : 'has'} been ${pp(v)}`;
const ZT = { present: 'simple present', past: 'simple past', future: 'will-future', perfect: 'present perfect' };

MODS.push({ id: 'passiv', grade: '7/8', short: 'Passiv', title: 'Active und passive voice', area: 'Grammatik', ks: 'Handlungsperspektiven (active und passive voice) verstehen und selbst formulieren', needs: ['past', 'future'],
sum: `
<h3>Wann Passiv?</h3>
<p>Im <b>Aktiv</b> steht im Mittelpunkt, <b>wer</b> etwas tut: <i>Shakespeare wrote Romeo and Juliet.</i> Im <b>Passiv</b> steht im Mittelpunkt, <b>was</b> mit etwas geschieht – der Täter ist unwichtig, unbekannt oder selbstverständlich: <i>Romeo and Juliet <b>was written</b> in 1597. My bike <b>has been stolen</b>!</i></p>
<div class="merk"><b>Form von be + past participle</b> (3. Form). Die Zeit steckt in <b>be</b>. Den Täter nennt man (wenn nötig) mit <b>by</b>: <i>… was written <b>by</b> Shakespeare.</i></div>
${tbl(['Zeit', 'Passiv', 'Beispiel'], [['simple present', 'am/is/are + 3. Form', 'English <b>is spoken</b> in many countries.'], ['simple past', 'was/were + 3. Form', 'The Tower <b>was built</b> in the 11th century.'], ['present perfect', 'has/have been + 3. Form', 'My bike <b>has been stolen</b>.'], ['will-future', 'will be + 3. Form', 'The bridge <b>will be opened</b> next year.'], ['mit Modalverb', 'can/must be + 3. Form', 'Phones <b>must be switched</b> off.']])}
<h3>Vom Aktiv zum Passiv</h3>
<ol><li>Das Objekt des Aktivsatzes wird Subjekt.</li><li>Die Zeit des Aktivsatzes bestimmen und be in dieser Zeit bilden.</li><li>3. Form des Verbs anhängen.</li><li>Den Täter mit by anhängen oder weglassen (people, someone, they fallen weg).</li></ol>
<p><i>They clean the rooms every day.</i> → <i>The rooms <b>are cleaned</b> every day.</i></p>
<div class="fehl"><b>Typische Fehler:</b> die Zeit wechseln (<i>They built … → is built</i>); be vergessen (<i>The house built</i>); <i>was builded</i>; Singular/Plural bei be.</div>`,
gens: {
1: [
() => { const [s, v, r, pl, t] = pick(PAS); const f = pasForm(v, pl, t); return CH(`Welche Form passt? ${s} ${gap} ${r}. (${v}, ${ZT[t]})`, f, [pasForm(v, !pl, t), `${pl ? 'are' : 'is'} ${v}`, `${t === 'past' ? (pl ? 'were' : 'was') : (pl ? 'are' : 'is')} ${ing(v)}`, `has ${pp(v)}`, pasForm(v, pl, t === 'past' ? 'present' : 'past')], `Passiv im ${ZT[t]}: ${f}.`, 'be in der richtigen Zeit + 3. Form.', `${s} ${f} ${r}.`); },
() => { const [s, v, r, pl, t] = pick(PAS); return CH(`Aktiv oder Passiv? „${s} ${pasForm(v, pl, t)} ${r}.“`, 'Passiv', ['Aktiv', 'Passiv'], 'Form von be + 3. Form.', 'Steht be + 3. Form da?'); },
() => { const v = pick(['build', 'write', 'speak', 'make', 'steal', 'send', 'find', 'sell', 'take', 'eat', 'clean', 'invent']); return TX(`Past participle (3. Form) von <b>${v}</b>?`, ppAll(v), '', 'Unregelmäßige Verben: Liste in „Vergangenheit“.'); },
],
2: [
() => { const [s, v, r, pl, t] = pick(PAS); const f = pasForm(v, pl, t); return TX(`${s} ${gap} (${v}) ${r}. (${ZT[t]}, Passiv)`, f, `Passiv im ${ZT[t]}.`, 'be in der Zeit + 3. Form.', `${s} ${f} ${r}.`); },
() => { const [s, v, r, pl] = pick(PAS.filter(x => x[4] === 'past')); const f = pasForm(v, pl, 'past'); return TX(`${s} ${gap} (${v}) ${r}.`, f, 'Zeitpunkt in der Vergangenheit → was/were + 3. Form.', 'Ist das Subjekt Täter oder betroffen?', `${s} ${f} ${r}.`); },
PK([
  ['Aktiv → Passiv: „They speak Welsh in Wales.“', 'Welsh is spoken in Wales.', ['Welsh was spoken in Wales.', 'Welsh is speaked in Wales.', 'Welsh speaks in Wales.'], 'simple present bleibt simple present.'],
  ['Aktiv → Passiv: „Someone has stolen my bike.“', 'My bike has been stolen.', ['My bike has stolen.', 'My bike was been stolen.', 'My bike has been stole.'], 'present perfect → has been + 3. Form; someone fällt weg.'],
  ['Aktiv → Passiv: „The company will open a new shop.“', 'A new shop will be opened.', ['A new shop will opened.', 'A new shop is opened.', 'A new shop will be open by.'], 'will-future → will be + 3. Form.'],
  ['Aktiv → Passiv: „Alexander Graham Bell invented the telephone.“', 'The telephone was invented by Alexander Graham Bell.', ['The telephone is invented by Alexander Graham Bell.', 'The telephone was invent by Alexander Graham Bell.', 'The telephone invented by Alexander Graham Bell.'], 'simple past → was + 3. Form; Täter mit by.'],
], 'Zeit des Aktivsatzes beibehalten.'),
],
3: [
PT([
  ['Bilde das Passiv: They clean the classrooms every evening.', ['The classrooms are cleaned every evening.'], 'simple present, Plural → are + 3. Form.'],
  ['Bilde das Passiv: Somebody found my wallet yesterday.', ['My wallet was found yesterday.'], 'simple past → was + 3. Form, somebody fällt weg.'],
  ['Bilde das Passiv: J. K. Rowling wrote the Harry Potter books.', ['The Harry Potter books were written by J. K. Rowling.', 'The Harry Potter books were written by J.K. Rowling.'], 'Plural → were; Täter wichtig → by.'],
  ['Bilde das Passiv: They have repaired the road.', ['The road has been repaired.'], 'present perfect → has been + 3. Form.'],
  ['Bilde das Passiv: They will announce the winner tomorrow.', ['The winner will be announced tomorrow.'], 'will be + 3. Form.'],
  ['Bilde das Passiv: You must switch off your phones.', ['Your phones must be switched off.', 'Phones must be switched off.'], 'Modalverb + be + 3. Form.'],
], 'Objekt → Subjekt; Zeit behalten; be + 3. Form.'),
PT([
  ['Übersetze: Die Burg wurde vor 800 Jahren gebaut.', ['The castle was built 800 years ago.', 'The castle was built eight hundred years ago.'], 'simple past Passiv.'],
  ['Übersetze: In Irland wird Englisch und Irisch gesprochen.', ['English and Irish are spoken in Ireland.', 'In Ireland English and Irish are spoken.', 'In Ireland, English and Irish are spoken.'], 'Plural → are spoken.'],
  ['Übersetze: Mein Fahrrad ist gestohlen worden.', ['My bike has been stolen.', 'My bicycle has been stolen.'], 'present perfect Passiv.'],
], 'Deutsches „wird/wurde … + Partizip“ → be + 3. Form.'),
() => { const [s, v, r, pl, t] = pick(PAS); const f = pasForm(v, pl, t); const neg = t === 'present' ? `${pl ? "aren't" : "isn't"} ${pp(v)}` : t === 'past' ? `${pl ? "weren't" : "wasn't"} ${pp(v)}` : t === 'future' ? `won't be ${pp(v)}` : `${pl ? "haven't" : "hasn't"} been ${pp(v)}`; return TX(`Verneine im Passiv (${ZT[t]}): ${s} ${gap} (not / ${v}) ${r}.`, neg, 'not hängt an der ersten Form von be bzw. an will/have.', 'Erst das Passiv bilden, dann verneinen.'); },
],
} });

/* ===================== If-Sätze Typ I und II ===================== */
const C2 = [['have', 'more money', 'buy', 'a new bike', 'I', 'I'], ['live', 'in London', 'visit', 'the museums every week', 'we', 'we'], ['know', 'the answer', 'tell', 'you', 'I', 'I'], ['have', 'a dog', 'go', 'for walks every day', 'she', 'she'], ['speak', 'French', 'understand', 'the film', 'they', 'they'], ['win', 'the lottery', 'travel', 'around the world', 'he', 'he']];

MODS.push({ id: 'conditional', grade: '7/8', short: 'If-Sätze I und II', title: 'If-Sätze Typ I und Typ II', area: 'Grammatik', ks: 'Bedingungen und Bezüge verstehen und formulieren (conditional I und II)', needs: ['future'],
sum: `
<h3>Typ I: real und möglich</h3>
<div class="merk"><b>If + simple present, will + Grundform</b><br><i>If it <b>rains</b>, we <b>will stay</b> at home.</i> – Das kann gut passieren.</div>
<h3>Typ II: unwahrscheinlich oder nur gedacht</h3>
<div class="merk"><b>If + simple past, would + Grundform</b><br><i>If I <b>had</b> more money, I <b>would buy</b> a new bike.</i> – Ich habe es aber nicht.<br>Kurzform: I<b>’d</b> buy. Bei be meist <b>were</b> für alle Personen: <i>If I <b>were</b> you, I would …</i></div>
<p>Typ II beschreibt Wünsche, Träume und gute Ratschläge: <i>If I were you, I would ask the teacher.</i> Im if-Teil steht <b>nie would</b>.</p>
${tbl(['', 'if-Teil', 'Hauptsatz', 'Bedeutung'], [['Typ I', 'simple present', 'will + Grundform', 'real, wahrscheinlich'], ['Typ II', 'simple past', 'would + Grundform', 'unwahrscheinlich, gedacht']])}
<div class="fehl"><b>Typische Fehler:</b> <i>If I would have</i> (kein would im if-Teil); Typ I und II mischen (<i>If I had time, I will help</i>); <i>would</i> + Verb mit -s oder -ed.</div>`,
gens: {
1: [
() => { const t = pick(['I', 'II']); return CH(`Welche Formen gehören zu Typ ${t}?`, t === 'I' ? 'if + simple present, will + Grundform' : 'if + simple past, would + Grundform', ['if + simple present, will + Grundform', 'if + simple past, would + Grundform', 'if + will, simple present', 'if + would, simple past'], '', 'Typ I: real; Typ II: gedacht.'); },
() => { const k = pick([['If it is sunny tomorrow, we ___ (go) to the beach.', 'will go', 'Typ I'], ['If I had wings, I ___ (fly) to Wales.', 'would fly', 'Typ II'], ['If you ask him, he ___ (help) you.', 'will help', 'Typ I'], ['If we lived by the sea, we ___ (swim) every day.', 'would swim', 'Typ II'], ['If I were you, I ___ (call) her.', 'would call', 'Typ II']]); return TX(k[0].replace('___', gap), [k[1]], `${k[2]}: ${k[2] === 'Typ I' ? 'simple present im if-Teil → will' : 'simple past im if-Teil → would'}.`, 'Schau auf die Zeit im if-Teil.', k[0].replace(/___ \(\w+\)/, k[1])); },
() => { const k = pick([['If I ___ (be) you, I would tell the truth.', ['were']], ['If we ___ (have) a car, we would drive to Scotland.', ['had']], ['If she ___ (know) his number, she would call him.', ['knew']], ['If they ___ (live) closer, we would see them more often.', ['lived']]]); return TX(k[0].replace('___', gap), k[1], 'Typ II: im if-Teil simple past.', 'Im if-Teil kein would.'); },
],
2: [
() => { const [v1, o1, v2, o2, s1, s2] = pick(C2); const f1 = v1 === 'be' ? 'were' : pastAll(v1)[0]; return TXN(`Typ II: If ${s1} ${gap} (${v1}) ${o1}, ${s2} ${gap} (${v2}) ${o2}.`, [['if-Teil', pastAll(v1)], ['Hauptsatz', `would ${v2}`]], 'If + simple past, would + Grundform.', 'Gedachte Situation → Typ II.', `If ${s1} ${f1} ${o1}, ${s2} would ${v2} ${o2}.`); },
() => { const r = pick([
    ['If you (not / water) the plants, they (die).', [["don't water"], ['will die']], 'Typ I (real)'],
    ['If I (be) a famous singer, I (give) concerts all over the world.', [['were', 'was'], ['would give']], 'Typ II (Traum)'],
    ['If Tom (miss) the bus, he (be) late.', [['misses'], ['will be']], 'Typ I (gut möglich)'],
    ['If we (not / have) school, we (sleep) until 10 o’clock.', [["didn't have"], ['would sleep']], 'Typ II (gedacht)'],
  ]); return TXN(`Typ I oder II? <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), r[2] + '.', 'Ist die Situation real möglich oder nur gedacht?'); },
PK([
  ['Welcher Satz ist richtig?', 'If I had more time, I would learn Welsh.', ['If I would have more time, I would learn Welsh.', 'If I had more time, I will learn Welsh.', 'If I have more time, I would learn Welsh.'], 'Typ II: simple past + would.'],
  ['Welcher Satz ist richtig?', 'If it snows, we will build a snowman.', ['If it will snow, we will build a snowman.', 'If it snows, we would build a snowman.', 'If it snowed, we will build a snowman.'], 'Typ I: simple present + will.'],
  ['Welcher Rat ist richtig?', 'If I were you, I would see a doctor.', ['If I am you, I will see a doctor.', 'If I would be you, I would see a doctor.', 'If I were you, I will see a doctor.'], 'Rat: If I were you, I would …'],
], 'Typen nicht mischen.'),
],
3: [
PT([
  ['Übersetze: Wenn ich du wäre, würde ich mehr lernen.', ['If I were you, I would study more.', 'If I were you, I would learn more.', 'If I was you, I would study more.', 'If I was you, I would learn more.', 'I would study more if I were you.'], 'Typ II mit were.'],
  ['Übersetze: Wenn wir einen Hund hätten, würden wir jeden Tag spazieren gehen.', ['If we had a dog, we would go for a walk every day.', 'If we had a dog, we would go for walks every day.', 'We would go for a walk every day if we had a dog.'], 'Typ II.'],
  ['Übersetze: Wenn du dich beeilst, erreichst du den Zug.', ['If you hurry, you will catch the train.', 'You will catch the train if you hurry.'], 'Typ I.'],
  ['Übersetze: Was würdest du tun, wenn du im Lotto gewinnen würdest?', ['What would you do if you won the lottery?', 'If you won the lottery, what would you do?'], 'Typ II: im if-Teil simple past (nicht would).'],
], 'Real (Typ I) oder gedacht (Typ II)?'),
() => { const [v1, o1, v2, o2, s1, s2] = pick(C2); return TX(`Schreibe als Typ II: <i>${cap(s1)} ${s1 === 'I' ? "don't" : s1 === 'he' || s1 === 'she' ? "doesn't" : "don't"} ${v1} ${o1}, so ${s2} ${v2 === 'tell' ? "can't tell" : "can't " + v2} ${o2}.</i> → If ${s1} …`, [`If ${s1} ${pastAll(v1)[0]} ${o1}, ${s2} would ${v2} ${o2}.`, `If ${s1} ${pastAll(v1)[0]} ${o1}, ${s2} could ${v2} ${o2}.`, `${cap(s2)} would ${v2} ${o2} if ${s1} ${pastAll(v1)[0]} ${o1}.`], 'Die Wirklichkeit wird verneint: Typ II mit bejahtem if-Teil.', 'Ins Gegenteil denken: Was wäre, wenn …?'); },
() => { const r = pick([
    ['If my parents (let) me, I (get) a puppy. But they never will.', [['let'], ['would get']]],
    ['Hurry up! If we (not / leave) now, we (miss) the start of the film.', [["don't leave"], ['will miss']]],
    ['If I (can) fly, I (visit) my cousin in Dublin every weekend.', [['could'], ['would visit']]],
  ]); return TXN(`Setze ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Real → Typ I; unrealistisch → Typ II. can wird im if-Teil zu could.', 'Lies den ganzen Satz, auch den Zusatz.'); },
],
} });
}
