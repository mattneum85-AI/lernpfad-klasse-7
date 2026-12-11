// Englisch – Fundament Schuljahrgänge 5/6: Zeiten der Gegenwart, Vergangenheit und Zukunft, Nomen und Pronomen, Modalverben
// Grundlage: Fachlehrplan Englisch Gymnasium Sachsen-Anhalt (Stand 01.08.2022), Sprachliche Mittel – Grammatik 5/6
// Gemeinsame Helfer für alle Englisch-Dateien stehen in LP.EN.
{
const { R, pick, shuffle, A } = LP;
const uniq = a => [...new Set(a)];
const T = (q, a, sol, hint, say, listen) => ({ q, a, sol, hint, fig: '', say, listen });
// Auswahl: r richtig, w falsch (höchstens 3 werden gezeigt)
const CH = (q, r, w, ex, hint, say) => { const o = shuffle([r, ...shuffle(uniq(w).filter(x => x !== r)).slice(0, 3)]); return T(q, A.ch(o, o.indexOf(r)), `<b>${r}</b>${ex ? '<br>' + ex : ''}`, hint, say); };
// Text eintippen: ans = erlaubte Antworten (erste wird als Lösung gezeigt)
const TX = (q, ans, ex, hint, say, l) => T(q, [A.text(ans, l ? { l } : {})], `<b>${[].concat(ans)[0]}</b>${ex ? '<br>' + ex : ''}`, hint, say);
// mehrere Lücken: fields = [[Beschriftung, erlaubte Antworten], …]
const TXN = (q, fields, ex, hint, say) => T(q, fields.map(([l, a]) => A.text(a, { l, wide: false })), fields.map(([l, a]) => `${l}: <b>${[].concat(a)[0]}</b>`).join('<br>') + (ex ? '<br>' + ex : ''), hint, say);
const PK = (pool, hint) => () => { const [q, r, w, ex, h] = pick(pool); return CH(q, r, w, ex, h || hint); };
const PT = (pool, hint) => () => { const [q, a, ex, h, say] = pick(pool); return TX(q, a, ex, h || hint, say); };
const gap = '<span class="gap">______</span>';
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/* ---------- Verben ---------- */
// unregelmäßige Verben: Grundform, simple past, past participle, deutsch
const IRR = [['be', 'was/were', 'been', 'sein'], ['become', 'became', 'become', 'werden'], ['begin', 'began', 'begun', 'beginnen'], ['bring', 'brought', 'brought', 'bringen'], ['build', 'built', 'built', 'bauen'], ['buy', 'bought', 'bought', 'kaufen'], ['catch', 'caught', 'caught', 'fangen'], ['choose', 'chose', 'chosen', 'wählen'], ['come', 'came', 'come', 'kommen'], ['do', 'did', 'done', 'tun, machen'], ['drink', 'drank', 'drunk', 'trinken'], ['drive', 'drove', 'driven', 'fahren (Auto)'], ['eat', 'ate', 'eaten', 'essen'], ['fall', 'fell', 'fallen', 'fallen'], ['feel', 'felt', 'felt', 'fühlen'], ['find', 'found', 'found', 'finden'], ['fly', 'flew', 'flown', 'fliegen'], ['forget', 'forgot', 'forgotten', 'vergessen'], ['get', 'got', 'got', 'bekommen'], ['give', 'gave', 'given', 'geben'], ['go', 'went', 'gone', 'gehen'], ['have', 'had', 'had', 'haben'], ['hear', 'heard', 'heard', 'hören'], ['know', 'knew', 'known', 'wissen, kennen'], ['leave', 'left', 'left', 'verlassen, abfahren'], ['lose', 'lost', 'lost', 'verlieren'], ['make', 'made', 'made', 'machen, herstellen'], ['meet', 'met', 'met', 'treffen'], ['pay', 'paid', 'paid', 'bezahlen'], ['put', 'put', 'put', 'legen, stellen'], ['read', 'read', 'read', 'lesen'], ['ride', 'rode', 'ridden', 'reiten, Rad fahren'], ['run', 'ran', 'run', 'rennen'], ['say', 'said', 'said', 'sagen'], ['see', 'saw', 'seen', 'sehen'], ['sell', 'sold', 'sold', 'verkaufen'], ['send', 'sent', 'sent', 'schicken'], ['sing', 'sang', 'sung', 'singen'], ['sit', 'sat', 'sat', 'sitzen'], ['sleep', 'slept', 'slept', 'schlafen'], ['speak', 'spoke', 'spoken', 'sprechen'], ['spend', 'spent', 'spent', 'verbringen, ausgeben'], ['steal', 'stole', 'stolen', 'stehlen'], ['swim', 'swam', 'swum', 'schwimmen'], ['take', 'took', 'taken', 'nehmen'], ['teach', 'taught', 'taught', 'unterrichten'], ['tell', 'told', 'told', 'erzählen'], ['think', 'thought', 'thought', 'denken'], ['throw', 'threw', 'thrown', 'werfen'], ['understand', 'understood', 'understood', 'verstehen'], ['wear', 'wore', 'worn', 'tragen (Kleidung)'], ['win', 'won', 'won', 'gewinnen'], ['write', 'wrote', 'written', 'schreiben']];
const IRRM = Object.fromEntries(IRR.map(v => [v[0], v]));
const DBL = ['stop', 'plan', 'swim', 'run', 'sit', 'get', 'put', 'begin', 'travel', 'shop', 'win', 'chat', 'jog', 'drop', 'forget'];
const s3 = v => ({ be: 'is', have: 'has', do: 'does', go: 'goes' })[v] || (/(s|sh|ch|x|z|o)$/.test(v) ? v + 'es' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : v + 's');
const ing = v => v === 'be' ? 'being' : /ie$/.test(v) ? v.slice(0, -2) + 'ying' : (/[^e]e$/.test(v) && !['see', 'agree'].includes(v)) ? v.slice(0, -1) + 'ing' : DBL.includes(v) ? v + v.slice(-1) + 'ing' : v + 'ing';
const ed = v => /e$/.test(v) ? v + 'd' : /[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ied' : DBL.includes(v) ? v + v.slice(-1) + 'ed' : v + 'ed';
const past = v => IRRM[v] ? IRRM[v][1] : ed(v);
const pp = v => IRRM[v] ? IRRM[v][2] : ed(v);
const ppAll = v => v === 'get' ? ['got', 'gotten'] : v === 'learn' ? ['learned', 'learnt'] : v === 'travel' ? ['travelled', 'traveled'] : [pp(v)];
const pastAll = v => v === 'learn' ? ['learned', 'learnt'] : v === 'travel' ? ['travelled', 'traveled'] : [past(v)];
// Subjekte: [Text, Person] – 1 = I, 3 = he/she/it/Name, p = you/we/they/Plural
const SUBJ = [['I', '1'], ['you', 'p'], ['he', '3'], ['she', '3'], ['we', 'p'], ['they', 'p'], ['my brother', '3'], ['Emma', '3'], ['Ben', '3'], ['my parents', 'p'], ['Tom and Lucy', 'p'], ['my best friend', '3']];
const beP = p => p === '1' ? 'am' : p === '3' ? 'is' : 'are';
const wasP = p => p === 'p' ? 'were' : 'was';
const haveP = p => p === '3' ? 'has' : 'have';
const doP = p => p === '3' ? 'does' : 'do';
const pres = (v, p) => v === 'be' ? beP(p) : p === '3' ? s3(v) : v;
// Tätigkeiten mit Ergänzung
const ACT = [['play', 'football'], ['watch', 'TV'], ['read', 'a book'], ['write', 'an email'], ['eat', 'pizza'], ['drink', 'tea'], ['visit', 'grandma'], ['clean', 'the kitchen'], ['cook', 'dinner'], ['help', 'dad in the garden'], ['ride', 'a bike'], ['swim', 'in the lake'], ['sing', 'a song'], ['buy', 'new trainers'], ['study', 'for a test'], ['tidy', 'the room'], ['listen', 'to music'], ['take', 'photos'], ['make', 'a cake'], ['do', 'homework'], ['meet', 'friends'], ['wait', 'for the bus'], ['carry', 'the shopping bags'], ['speak', 'English'], ['draw', 'a picture'], ['wash', 'the car'], ['fly', 'to Dublin'], ['phone', 'grandpa']];
for (const v of [['draw', 'drew', 'drawn', 'zeichnen'], ['break', 'broke', 'broken', 'brechen'], ['fight', 'fought', 'fought', 'kämpfen'], ['hurt', 'hurt', 'hurt', 'verletzen'], ['ring', 'rang', 'rung', 'klingeln'], ['sink', 'sank', 'sunk', 'sinken'], ['wake', 'woke', 'woken', 'aufwachen']]) { IRR.push(v); IRRM[v[0]] = v; }
IRR.sort((a, b) => a[0].localeCompare(b[0]));
// Kurzform-Varianten einer Antwort (die Prüfung kennt Kurz- und Langform ohnehin; hier nur für Namen als Subjekt)
const ans = (...a) => uniq(a.flat());

LP.EN = { T, CH, TX, TXN, PK, PT, gap, cap, IRR, IRRM, s3, ing, ed, past, pp, ppAll, pastAll, SUBJ, beP, wasP, haveP, doP, pres, ACT, ans, uniq };
const MODS = LP.MODS;
const subj = (noI) => pick(noI ? SUBJ.filter(s => s[0] !== 'I') : SUBJ);
const tbl = (head, rows) => `<table class="t"><tr>${head.map(h => `<td><b>${h}</b></td>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
LP.EN.tbl = tbl;

/* ===================== Gegenwart ===================== */
const SP_SIG = ['every day', 'every Saturday', 'usually', 'often', 'always', 'never', 'on Mondays', 'twice a week'];
const PP_SIG = ['now', 'at the moment', 'right now', 'Look!', 'Listen!'];
const STATE = [['like', 'chocolate'], ['know', 'the answer'], ['love', 'animals'], ['want', 'a new phone'], ['need', 'help'], ['understand', 'the question'], ['hate', 'spiders']];

MODS.push({ id: 'present', grade: '5/6', short: 'Gegenwart', title: 'Simple present und present progressive', area: 'Grammatik', ks: 'Handlungen als gegenwärtig erkennen, wiedergeben und selbst formulieren', needs: [],
sum: `
<h3>Simple present: was immer oder regelmäßig passiert</h3>
<div class="merk">Gewohnheiten, Regeln, feste Fakten: <i>I <b>play</b> football every Saturday. The sun <b>rises</b> in the east.</i><br><b>he, she, it – das s muss mit!</b> <i>Emma play<b>s</b>, my brother watch<b>es</b>, Ben stud<b>ies</b>.</i></div>
${tbl(['Regel', 'Beispiel'], [['meist + s', 'play → plays, like → likes'], ['nach s, sh, ch, x, o + es', 'watch → watches, go → goes, do → does'], ['Konsonant + y → ies', 'study → studies, carry → carries (aber play → plays)'], ['have → has', 'she has']])}
<p><b>Signalwörter:</b> ${SP_SIG.join(', ')}.</p>
<h3>Verneinung und Fragen mit do und does</h3>
${tbl(['', 'I, you, we, they', 'he, she, it'], [['Verneinung', 'I <b>don’t</b> play', 'she <b>doesn’t</b> play'], ['Frage', '<b>Do</b> you play?', '<b>Does</b> she play?'], ['Kurzantwort', 'Yes, I do. / No, I don’t.', 'Yes, she does. / No, she doesn’t.']])}
<div class="merk">Nach <b>does</b> und <b>doesn’t</b> steht die Grundform ohne s: <i>Does she <b>play</b>? She doesn’t <b>play</b>.</i> Das s ist schon bei does.</div>
<h3>Present progressive: was gerade jetzt passiert</h3>
<div class="merk"><b>am / is / are + Verb mit -ing</b>: <i>Look! Tom <b>is swimming</b> in the lake. We <b>are having</b> lunch at the moment.</i></div>
${tbl(['Regel', 'Beispiel'], [['meist + ing', 'play → playing, read → reading'], ['stummes e fällt weg', 'make → making, ride → riding'], ['kurzer betonter Vokal + Konsonant: verdoppeln', 'swim → swimming, sit → sitting, run → running'], ['ie → ying', 'lie → lying']])}
<p><b>Signalwörter:</b> ${PP_SIG.join(', ')}. Verneinung: <i>She <b>isn’t</b> sleeping.</i> Frage: <i><b>Are</b> you listening?</i></p>
<h3>Welche Zeit passt?</h3>
<p>Regelmäßig oder immer → simple present. Gerade jetzt, im Moment → present progressive. Verben für Zustände und Gefühle wie <i>like, love, hate, want, need, know, understand</i> stehen fast nie in der -ing-Form: <i>I <b>know</b> the answer</i> (nicht: I am knowing).</p>
<div class="fehl"><b>Typische Fehler:</b> das s bei he/she/it vergessen; <i>Does she plays?</i> (doppeltes s); <i>I am play</i> (ohne -ing); <i>I’m knowing</i>.</div>`,
gens: {
1: [
() => { const [v, o] = pick(ACT), [s, p] = subj(); const f = pres(v, p); return TX(`${cap(s)} ${gap} (${v}) ${o} ${pick(SP_SIG.filter(x => x !== 'never'))}.`, f, `Simple present${p === '3' ? ', he/she/it: Verb + s' : ''}.`, 'Signalwort für regelmäßig → simple present. He/she/it bekommt ein s.', `${cap(s)} ${f} ${o}.`); },
() => { const v = pick(['play', 'watch', 'go', 'study', 'carry', 'do', 'have', 'wash', 'fly', 'enjoy', 'fix', 'kiss', 'stay', 'cry', 'catch']); return TX(`Schreibe die Form für <b>he / she / it</b>: to ${v}`, s3(v), 'Endung -s, -es oder -ies.', 'Nach s, sh, ch, x, o: -es. Konsonant + y: -ies. Vokal + y: nur -s.'); },
() => { const v = pick(['play', 'make', 'swim', 'ride', 'sit', 'run', 'write', 'read', 'lie', 'dance', 'shop', 'get', 'have', 'take', 'come', 'stop']); return TX(`Schreibe die <b>-ing-Form</b>: ${v}`, ing(v), '', 'Stummes e fällt weg; nach kurzem betontem Vokal wird der Konsonant verdoppelt; ie wird zu y.'); },
() => { const sig = Math.random() < .5 ? pick(SP_SIG) : pick(PP_SIG); const sp = SP_SIG.includes(sig); return CH(`Welche Zeit passt zum Signalwort „<b>${sig}</b>“?`, sp ? 'simple present' : 'present progressive', ['simple present', 'present progressive', 'simple past'], sp ? 'Es geht um etwas Regelmäßiges.' : 'Es passiert gerade jetzt.'); },
() => { const [v, o] = pick(ACT), [s, p] = subj(); const r = `${beP(p)} ${ing(v)}`; return TX(`${pick(['Look!', 'Listen!', 'Quiet, please!'])} ${cap(s)} ${gap} (${v}) ${o} right now.`, r, 'Present progressive: am/is/are + -ing.', 'Signalwort für „gerade jetzt“.', `${cap(s)} ${r} ${o} right now.`); },
],
2: [
() => { const [v, o] = pick(ACT), [s, p] = subj(); const r = `${p === '3' ? "doesn't" : "don't"} ${v}`; return TX(`${cap(s)} ${gap} (not / ${v}) ${o} on Sundays.`, r, `Verneinung mit ${p === '3' ? "doesn't" : "don't"} + Grundform.`, 'he/she/it: doesn’t + Grundform ohne s.', `${cap(s)} ${r} ${o} on Sundays.`); },
() => { const [v, o] = pick(ACT), [s, p] = subj(true); return TXN(`Bilde die Frage: ${gap} ${s} ${gap} (${v}) ${o} every week?`, [['1. Lücke', cap(doP(p))], ['2. Lücke', v]], 'Frage im simple present: Do/Does + Subjekt + Grundform.', 'Nach does steht die Grundform ohne s.', `${cap(doP(p))} ${s} ${v} ${o} every week?`); },
() => { const [v, o] = pick(ACT), [s, p] = subj(); const now = Math.random() < .5, sig = now ? pick(['at the moment', 'right now', 'now']) : pick(SP_SIG.filter(x => x !== 'never')); const r = now ? `${beP(p)} ${ing(v)}` : pres(v, p);
  return TX(`${cap(s)} ${gap} (${v}) ${o} ${sig}.`, r, now ? 'Gerade jetzt → present progressive.' : 'Regelmäßig → simple present.', 'Achte auf das Signalwort.', `${cap(s)} ${r} ${o} ${sig}.`); },
() => { const [v, o] = pick(STATE), [s, p] = subj(); const r = pres(v, p); return TX(`${cap(s)} ${gap} (${v}) ${o} at the moment.`, r, `${v} beschreibt einen Zustand oder ein Gefühl und steht fast nie in der -ing-Form – auch nicht mit „at the moment“.`, 'Ist das eine Tätigkeit oder ein Zustand?', `${cap(s)} ${r} ${o} at the moment.`); },
() => { const [v, o] = pick(ACT), [s, p] = subj(true); const PR = { you: ['I', 'we'], he: ['he'], she: ['she'], we: ['we'], they: ['they'], 'my brother': ['he'], Emma: ['she'], Ben: ['he'], 'my parents': ['they'], 'Tom and Lucy': ['they'], 'my best friend': ['he', 'she'] }; return TXN(`Kurzantwort: ${cap(doP(p))} ${s} ${v} ${o}? – Yes, ${gap} ${gap}.`, [['1. Lücke', PR[s]], ['2. Lücke', p === '3' ? 'does' : 'do']], 'Kurzantwort mit Pronomen und do/does.', 'Im Englischen antwortet man nicht nur mit „Yes“.'); },
],
3: [
() => { const r = pick([
    ['Ben (not / like) fish, but he (love) chips.', [["doesn't like"], ['loves']], ['1', '2']],
    ['Listen! The baby (cry). It always (cry) when it is hungry.', [['is crying'], ['cries']], ['1', '2']],
    ['My parents (work) in Magdeburg. Today they (work) at home.', [['work'], ['are working']], ['1', '2']],
    ['What (you / do) right now? – I (write) an email.', [['are you doing'], ["am writing", "'m writing"]], ['1', '2']],
    ['Emma usually (walk) to school, but today she (take) the bus.', [['walks'], ['is taking']], ['1', '2']],
  ]); return TXN(`Setze die richtigen Formen ein: <i>${r[0]}</i>`, r[1].map((a, i) => [r[2][i] + '. Lücke', a]), 'Regelmäßig/Fakt → simple present; gerade jetzt → present progressive; Zustandsverben ohne -ing.', 'Suche in jedem Satzteil das Signalwort.'); },
PK([
  ['Finde den Fehler: „She don’t like football.“', "She doesn't like football.", ["She don't likes football.", "She doesn't likes football.", "She not like football."], 'he/she/it → doesn’t + Grundform.'],
  ['Finde den Fehler: „Does your brother plays the guitar?“', 'Does your brother play the guitar?', ['Do your brother plays the guitar?', 'Does your brother playing the guitar?', 'Is your brother play the guitar?'], 'Nach does: Grundform.'],
  ['Finde den Fehler: „I am knowing the answer.“', 'I know the answer.', ['I knows the answer.', 'I am know the answer.', 'I knowing the answer.'], 'know ist ein Zustandsverb.'],
  ['Finde den Fehler: „Look! The children plays in the garden.“', 'Look! The children are playing in the garden.', ['Look! The children is playing in the garden.', 'Look! The children play in the garden.', 'Look! The children playing in the garden.'], 'Look! → present progressive; children ist Plural → are.'],
], 'Prüfe: Signalwort, Person, Form.'),
() => { const [v, o] = pick(ACT), [s, p] = subj(true); return TXN(`Frage nach dem Moment: ${gap} ${s} ${gap} (${v}) ${o} now?`, [['1. Lücke', cap(beP(p))], ['2. Lücke', ing(v)]], 'Frage im present progressive: Am/Is/Are + Subjekt + -ing.', 'Das Hilfsverb ist hier be, nicht do.', `${cap(beP(p))} ${s} ${ing(v)} ${o} now?`); },
PT([
  ['Übersetze: Er spielt jeden Tag Gitarre.', ['He plays the guitar every day.', 'He plays guitar every day.', 'Every day he plays the guitar.'], 'Regelmäßig → simple present mit s.'],
  ['Übersetze: Wir machen gerade unsere Hausaufgaben.', ['We are doing our homework at the moment.', 'We are doing our homework now.', 'We are doing our homework right now.', 'At the moment we are doing our homework.'], '„gerade“ → present progressive; Hausaufgaben machen = do homework.'],
  ['Übersetze: Magst du Pizza?', ['Do you like pizza?'], 'Frage mit do; like ohne -ing.'],
  ['Übersetze: Meine Schwester geht nicht zu Fuß zur Schule.', ["My sister doesn't walk to school.", "My sister does not walk to school."], 'doesn’t + Grundform.'],
], 'Erst die Zeit bestimmen, dann bilden.'),
],
} });

/* ===================== Vergangenheit ===================== */
const PAST_SIG = ['yesterday', 'last week', 'last summer', 'two days ago', 'in 2020', 'last Saturday'];
const PERF_SIG = ['already', 'just', 'never', 'ever', 'yet', 'so far'];

MODS.push({ id: 'past', grade: '5/6', short: 'Vergangenheit', title: 'Simple past und present perfect', area: 'Grammatik', ks: 'Handlungen als vergangen erkennen, wiedergeben und selbst formulieren', needs: ['present'],
sum: `
<h3>Simple past: abgeschlossen, mit Zeitpunkt</h3>
<div class="merk">Für Handlungen, die zu einem <b>bestimmten Zeitpunkt in der Vergangenheit</b> passiert und vorbei sind: <i>We <b>visited</b> Wales <b>last summer</b>. I <b>saw</b> Tom <b>yesterday</b>.</i><br>Regelmäßige Verben: <b>-ed</b>. Die Form ist für alle Personen gleich (nur be: was/were).</div>
${tbl(['Regel', 'Beispiel'], [['meist + ed', 'play → played, watch → watched'], ['auf e endend: + d', 'like → liked, dance → danced'], ['Konsonant + y → ied', 'study → studied, carry → carried'], ['kurzer betonter Vokal: verdoppeln', 'stop → stopped, plan → planned']])}
<p><b>Signalwörter:</b> ${PAST_SIG.join(', ')}. Verneinung und Frage mit <b>did</b> + Grundform: <i>I <b>didn’t go</b>. <b>Did</b> you <b>go</b>?</i></p>
<h3>Unregelmäßige Verben</h3>
<p>Diese Formen muss man lernen (Grundform – simple past – past participle):</p>
<table class="t">${IRR.filter((_, i) => i % 1 === 0).map((v, i, a) => i % 2 ? '' : `<tr><td>${v[0]} – ${v[1]} – ${v[2]}</td><td>${v[3]}</td><td>${a[i + 1] ? a[i + 1][0] + ' – ' + a[i + 1][1] + ' – ' + a[i + 1][2] : ''}</td><td>${a[i + 1] ? a[i + 1][3] : ''}</td></tr>`).join('')}</table>
<h3>Present perfect: Ergebnis zählt, Zeitpunkt egal</h3>
<div class="merk"><b>have / has + past participle</b> (3. Form): <i>I <b>have finished</b> my homework. She <b>has</b> never <b>been</b> to London.</i><br>Wichtig ist das <b>Ergebnis jetzt</b> oder die Erfahrung, nicht wann es passiert ist.</div>
<p><b>Signalwörter:</b> ${PERF_SIG.join(', ')}, since, for. <i>already, just, never, ever</i> stehen zwischen have und Partizip: <i>I have <b>just</b> eaten.</i> <i>yet</i> steht am Satzende: <i>Have you finished <b>yet</b>?</i></p>
<h3>since oder for?</h3>
${tbl(['', 'Bedeutung', 'Beispiel'], [['<b>since</b>', 'seit einem Zeitpunkt', 'since 2019, since Monday, since 8 o’clock'], ['<b>for</b>', 'seit einer Zeitspanne', 'for three years, for two hours, for a long time']])}
<h3>Simple past oder present perfect?</h3>
<p>Steht ein <b>Zeitpunkt in der Vergangenheit</b> dabei (yesterday, last week, ago, in 2020, When …?) → <b>simple past</b>. Geht es um das Ergebnis, eine Erfahrung oder etwas, das bis jetzt andauert → <b>present perfect</b>.<br><i>I <b>lost</b> my key yesterday.</i> – <i>I <b>have lost</b> my key. (Ich habe ihn jetzt nicht.)</i></p>
<div class="fehl"><b>Typische Fehler:</b> <i>I have seen him yesterday</i> (Zeitpunkt → simple past); <i>Did you went?</i> (nach did die Grundform); <i>since three years</i> (Zeitspanne → for).</div>`,
gens: {
1: [
() => { const v = pick(IRR.filter(x => x[0] !== 'be')); return TX(`Simple past von <b>${v[0]}</b> (${v[3]})?`, v[1], `${v[0]} – ${v[1]} – ${v[2]}`, 'Unregelmäßiges Verb – Liste im Merkwissen.', v.slice(0, 3).join(', ')); },
() => { const v = pick(IRR.filter(x => x[0] !== 'be')); return TX(`Past participle (3. Form) von <b>${v[0]}</b> (${v[3]})?`, ppAll(v[0]), `${v[0]} – ${v[1]} – ${v[2]}`, 'Die 3. Form brauchst du für das present perfect.', v.slice(0, 3).join(', ')); },
() => { const v = pick(['play', 'watch', 'like', 'dance', 'study', 'carry', 'stop', 'plan', 'visit', 'cry', 'stay', 'try', 'shop', 'live']); return TX(`Simple past (regelmäßig) von <b>${v}</b>?`, ed(v), '', 'Endung -ed; e: nur -d; Konsonant + y: -ied; kurzer Vokal: verdoppeln.'); },
() => { const s = Math.random() < .5 ? pick(PAST_SIG) : pick(PERF_SIG); const p = PAST_SIG.includes(s); return CH(`Welche Zeit passt zum Signalwort „<b>${s}</b>“?`, p ? 'simple past' : 'present perfect', ['simple past', 'present perfect', 'simple present'], p ? 'Ein Zeitpunkt in der Vergangenheit.' : 'Kein Zeitpunkt – Ergebnis oder Erfahrung zählt.'); },
() => { const t = pick([['2019', 'since'], ['three years', 'for'], ['Monday', 'since'], ['two hours', 'for'], ['8 o’clock', 'since'], ['a long time', 'for'], ['last summer', 'since'], ['ten minutes', 'for'], ['my birthday', 'since'], ['ages', 'for']]); return CH(`I have lived here ${gap} ${t[0]}.`, t[1], ['since', 'for'], t[1] === 'since' ? 'Zeitpunkt → since.' : 'Zeitspanne → for.', 'Zeitpunkt oder Zeitspanne?'); },
],
2: [
() => { const [v, o] = pick(ACT), [s] = subj(), sig = pick(PAST_SIG); const r = pastAll(v); return TX(`${cap(s)} ${gap} (${v}) ${o} ${sig}.`, r, 'Zeitpunkt in der Vergangenheit → simple past.', 'Regelmäßig: -ed; sonst Liste der unregelmäßigen Verben.', `${cap(s)} ${r[0]} ${o} ${sig}.`); },
() => { const [v, o] = pick(ACT), [s] = subj(), sig = pick(PAST_SIG); const r = `didn't ${v}`; return TX(`${cap(s)} ${gap} (not / ${v}) ${o} ${sig}.`, r, 'Verneinung im simple past: didn’t + Grundform.', 'Die Vergangenheit steckt schon in did.', `${cap(s)} ${r} ${o} ${sig}.`); },
() => { const [v, o] = pick(ACT), [s, p] = subj(), adv = pick(['already', 'just', 'never']); const r = `${haveP(p)} ${adv} ${pp(v)}`; return TX(`${cap(s)} ${gap} (${adv} / ${v}) ${o}.`, ppAll(v).map(x => `${haveP(p)} ${adv} ${x}`), `Present perfect: have/has + ${adv} + 3. Form.`, `${adv} steht zwischen have/has und der 3. Form.`, `${cap(s)} ${r} ${o}.`); },
() => { const [v, o] = pick(ACT), [s, p] = subj(true); return TXN(`Frage im simple past: ${gap} ${s} ${gap} (${v}) ${o} yesterday?`, [['1. Lücke', 'Did'], ['2. Lücke', v]], 'Did + Subjekt + Grundform.', 'Nach did: Grundform.', `Did ${s} ${v} ${o} yesterday?`); },
() => { const [v, o] = pick(ACT), [s, p] = subj(), perf = Math.random() < .5; const sig = perf ? pick(['already', 'just']) : pick(PAST_SIG);
  const r = perf ? ppAll(v).map(x => `${haveP(p)} ${sig} ${x}`) : pastAll(v); return TX(perf ? `${cap(s)} ${gap} (${sig} / ${v}) ${o}.` : `${cap(s)} ${gap} (${v}) ${o} ${sig}.`, r, perf ? 'Kein Zeitpunkt, Ergebnis zählt → present perfect.' : 'Zeitpunkt → simple past.', 'Zeitpunkt in der Vergangenheit genannt?', `${cap(s)} ${[].concat(r)[0]} ${o}${perf ? '' : ' ' + sig}.`); },
],
3: [
() => { const r = pick([
    ['I (lose) my phone yesterday. I (not / find) it yet.', [['lost'], ["haven't found"]]],
    ['(you / ever / be) to Scotland? – Yes, I (go) there in 2022.', [['have you ever been'], ['went']]],
    ['We (live) in Halle since 2018. Before that we (live) in Berlin.', [['have lived'], ['lived']]],
    ['Emma (just / finish) her project. She (start) it three weeks ago.', [['has just finished'], ['started']]],
    ['When (you / arrive)? – I (arrive) an hour ago.', [['did you arrive'], ['arrived']]],
  ]); return TXN(`Setze die richtigen Formen ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Zeitpunkt (yesterday, ago, in 2022, When?) → simple past. Ergebnis, Erfahrung, since/for → present perfect.', 'Achte auf Zeitpunkt oder Ergebnis.'); },
PK([
  ['Finde den Fehler: „I have seen this film last week.“', 'I saw this film last week.', ['I have saw this film last week.', 'I seen this film last week.', 'I did see this film last week.'], 'last week ist ein Zeitpunkt.'],
  ['Finde den Fehler: „Did you went to the party?“', 'Did you go to the party?', ['Did you gone to the party?', 'Do you went to the party?', 'Have you went to the party?'], 'Nach did: Grundform.'],
  ['Finde den Fehler: „She has lived here since five years.“', 'She has lived here for five years.', ['She lived here since five years.', 'She has lived here since five year.', 'She is living here since five years.'], 'Zeitspanne → for.'],
  ['Finde den Fehler: „We have went to London.“', 'We have been to London.', ['We have go to London.', 'We have goed to London.', 'We has gone to London.'], 'have + 3. Form; „schon mal dort gewesen“ heißt have been to.'],
], 'Prüfe Zeitpunkt, Hilfsverb und Verbform.'),
PT([
  ['Übersetze: Ich habe meine Hausaufgaben schon gemacht.', ['I have already done my homework.', 'I have done my homework already.'], 'Kein Zeitpunkt, Ergebnis → present perfect; already zwischen have und done.'],
  ['Übersetze: Wir sind letzten Sommer nach Wales gefahren.', ['We went to Wales last summer.', 'Last summer we went to Wales.', 'We travelled to Wales last summer.', 'We traveled to Wales last summer.'], 'Zeitpunkt → simple past (Deutsch sagt trotzdem „sind gefahren“!).'],
  ['Übersetze: Warst du schon einmal in London?', ['Have you ever been to London?'], 'Erfahrung → present perfect mit ever.'],
  ['Übersetze: Sie hat ihn gestern nicht gesehen.', ["She didn't see him yesterday.", "She did not see him yesterday."], 'gestern → simple past, Verneinung mit didn’t.'],
], 'Im Deutschen heißt es oft „habe … gemacht“, im Englischen entscheidet der Zeitpunkt.'),
() => { const v = pick(IRR.filter(x => x[0] !== 'be')); const k = R(0, 2); const forms = [v[0], v[1], v[2]]; const q = forms.map((f, i) => i === k ? '?' : f).join(' – '); return TX(`Ergänze die fehlende Form: ${q} (${v[3]})`, k === 2 ? ppAll(v[0]) : [forms[k]], forms.join(' – '), 'Grundform – simple past – past participle.', forms.join(', ')); },
],
} });

/* ===================== Zukunft und if-Sätze Typ I ===================== */
const COND1 = [['it rains', 'we stay at home', 'rain', 'stay', 'it', 'we'], ['you hurry', 'you catch the bus', 'hurry', 'catch', 'you', 'you'], ['Emma studies', 'she passes the test', 'study', 'pass', 'Emma', 'she'], ['we leave now', 'we arrive on time', 'leave', 'arrive', 'we', 'we'], ['the weather is nice', 'we go to the beach', 'be', 'go', 'the weather', 'we'], ['I have time', 'I help you', 'have', 'help', 'I', 'I']];

MODS.push({ id: 'future', grade: '5/6', short: 'Zukunft', title: 'Will-future, going to-future und if-Sätze Typ I', area: 'Grammatik', ks: 'Handlungen als zukünftig erkennen und formulieren; Bedingungen formulieren (conditional I)', needs: ['present'],
sum: `
<h3>Will-future: Vermutungen, Vorhersagen, spontane Entschlüsse</h3>
<div class="merk"><b>will + Grundform</b> für alle Personen: <i>I think it <b>will rain</b> tomorrow. Maybe she <b>will win</b>. – The phone is ringing. – I<b>’ll get</b> it!</i><br>Verneinung: <b>won’t</b> (= will not).</div>
<p><b>Signalwörter:</b> I think, I hope, probably, maybe, tomorrow, next year, in 2050.</p>
<h3>Going to-future: Pläne und sichere Anzeichen</h3>
<div class="merk"><b>am / is / are going to + Grundform</b>: <i>We <b>are going to visit</b> Cardiff next week. (Plan) – Look at those clouds! It <b>is going to rain</b>. (Anzeichen)</i></div>
${tbl(['', 'will', 'going to'], [['wann?', 'Vermutung, Vorhersage, spontaner Entschluss, Versprechen', 'fester Plan, Absicht; sichtbares Anzeichen'], ['Beispiel', 'I think Wales will win.', 'I’m going to buy a new bike. (Ich habe gespart.)']])}
<h3>If-Sätze Typ I: was passiert, wenn …</h3>
<div class="merk"><b>If + simple present, will + Grundform</b><br><i>If it <b>rains</b>, we <b>will stay</b> at home.</i><br>Im if-Teil steht <b>nie will</b>! Steht der if-Teil vorne, kommt ein Komma.</div>
<p>Auch möglich: <i>We will stay at home if it rains.</i> (ohne Komma). Statt will kann im Hauptsatz auch can, must oder ein Imperativ stehen: <i>If you see Tom, tell him.</i></p>
<div class="fehl"><b>Typische Fehler:</b> <i>If it will rain</i> (kein will im if-Satz); <i>She will goes</i> (nach will die Grundform); <i>I going to</i> (be fehlt).</div>`,
gens: {
1: [
() => { const [s, p] = subj(); const v = pick(['visit', 'play', 'buy', 'watch', 'cook', 'meet']); const o = { visit: 'grandma', play: 'tennis', buy: 'a present', watch: 'a film', cook: 'dinner', meet: 'Tom' }[v]; const r = `${beP(p)} going to ${v}`; return TX(`Plan: ${cap(s)} ${gap} (${v}) ${o} on Saturday. (going to)`, r, 'am/is/are + going to + Grundform.', 'be nicht vergessen!', `${cap(s)} ${r} ${o} on Saturday.`); },
() => { const [s] = subj(); const v = pick(['win', 'be', 'pass', 'come', 'like']); const o = { win: 'the match', be: 'famous one day', pass: 'the test', come: 'to the party', like: 'the present' }[v]; const r = `will ${v}`; return TX(`I think ${s} ${gap} (${v}) ${o}.`, [r], 'Vermutung → will + Grundform.', '„I think“ ist ein Signal für will.', `I think ${s} ${r} ${o}.`); },
() => { const c = pick([['Vermutung: „I think it ___ sunny tomorrow.“', 'will be'], ['Plan: „We ___ visit Scotland next summer. We have booked the hotel.“', 'are going to'], ['Spontaner Entschluss: „The bag looks heavy. I ___ help you!“', "will"], ['Anzeichen: „Look at the dark clouds! It ___ rain.“', 'is going to']]); return CH(`Was passt? ${c[0]}`, c[1], ['will be', 'are going to', 'will', 'is going to', 'going to'].filter(x => x !== c[1]), '', 'Plan oder Anzeichen → going to; Vermutung oder spontan → will.'); },
() => { const [a, b] = pick([['will not', "won't"], ['I will', "I'll"], ['they will', "they'll"]]); return TX(`Schreibe die Kurzform: ${a}`, [b], '', 'Apostroph statt der weggelassenen Buchstaben.'); },
],
2: [
() => { const c = pick(COND1); const [ifp, main, v1, v2, s1, s2] = c; const p1 = /^(it|Emma|the weather)$/.test(s1) ? '3' : s1 === 'I' ? '1' : 'p'; const f1 = pres(v1, p1); const rest1 = ifp.slice(s1.length + 1).split(' ').slice(1).join(' '), rest2 = main.slice(s2.length + 1).split(' ').slice(1).join(' ');
  return TXN(`If ${s1} ${gap} (${v1})${rest1 ? ' ' + rest1 : ''}, ${s2} ${gap} (${v2})${rest2 ? ' ' + rest2 : ''}.`, [['if-Teil', f1], ['Hauptsatz', `will ${v2}`]], 'If + simple present, will + Grundform.', 'Im if-Teil kein will!', `If ${s1} ${f1}${rest1 ? ' ' + rest1 : ''}, ${s2} will ${v2}${rest2 ? ' ' + rest2 : ''}.`); },
() => { const [s, p] = subj(); const v = pick(['play', 'visit', 'watch', 'call']); const o = { play: 'football', visit: 'the museum', watch: 'the match', call: 'grandpa' }[v]; const r = `${beP(p)}n't going to ${v}`; return TX(`Kein Plan: ${cap(s)} ${gap} (not / ${v}) ${o} tomorrow. (going to)`, p === '1' ? [`am not going to ${v}`] : [`${beP(p)} not going to ${v}`, r], 'Verneinung: am not / isn’t / aren’t going to.', 'Die Verneinung hängt an be.'); },
() => { const [s] = subj(); const v = pick(['come', 'rain', 'win', 'be late']); const r = `won't ${v}`; return TX(`I'm sure ${s} ${gap} (not / ${v}).`, [r], 'won’t = will not + Grundform.', 'Vermutung, verneint.'); },
PK([
  ['Welcher Satz ist richtig?', 'If you hurry, you will catch the bus.', ['If you will hurry, you catch the bus.', 'If you will hurry, you will catch the bus.', 'If you hurry, you catch will the bus.'], 'If + simple present, will + Grundform.'],
  ['Welcher Satz ist richtig?', 'We will go swimming if it is sunny.', ['We go swimming if it will be sunny.', 'We will go swimming if it will be sunny.', 'We going swimming if it is sunny.'], 'Im if-Teil kein will.'],
  ['Welcher Satz ist richtig?', 'She is going to start a new hobby.', ['She going to start a new hobby.', 'She is going start a new hobby.', 'She will going to start a new hobby.'], 'be + going to + Grundform.'],
], 'Prüfe Hilfsverb und Verbform.'),
],
3: [
PT([
  ['Übersetze: Wenn ich Zeit habe, helfe ich dir.', ['If I have time, I will help you.', 'I will help you if I have time.'], 'If-Satz Typ I: Im Englischen steht im Hauptsatz will.'],
  ['Übersetze: Wir werden nächsten Sommer nach Irland fahren. (fester Plan)', ['We are going to travel to Ireland next summer.', 'We are going to go to Ireland next summer.', 'Next summer we are going to travel to Ireland.', 'Next summer we are going to go to Ireland.'], 'Plan → going to.'],
  ['Übersetze: Ich glaube, es wird morgen regnen.', ['I think it will rain tomorrow.', 'I think that it will rain tomorrow.'], 'Vermutung → will.'],
  ['Übersetze: Wenn es regnet, bleiben wir zu Hause.', ['If it rains, we will stay at home.', 'We will stay at home if it rains.', 'If it rains, we will stay home.'], 'Im Deutschen Präsens, im Englischen will im Hauptsatz.'],
], 'Erst entscheiden: Plan, Vermutung oder Bedingung?'),
() => { const r = pick([
    ['If Ben (not / do) his homework, the teacher (be) angry.', [["doesn't do"], ['will be']]],
    ['Look! That boy (fall) off his bike! – I (help) him.', [['is going to fall'], ['will help']]],
    ['We (fly) to Dublin on Monday – we booked the tickets. I hope the weather (be) nice.', [['are going to fly'], ['will be']]],
    ['If you (not / hurry), you (miss) the train.', [["don't hurry"], ['will miss']]],
  ]); return TXN(`Setze die richtigen Formen ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Plan/Anzeichen → going to; Vermutung/spontan → will; if + simple present.', 'Jede Lücke einzeln begründen.'); },
PK([
  ['„If it will rain, we will stay inside.“ Was ist falsch?', 'Im if-Teil darf kein will stehen: If it rains, …', ['Im Hauptsatz darf kein will stehen.', 'Es fehlt going to.', 'Nichts – der Satz ist richtig.'], ''],
  ['Tom hat seine Fahrkarte schon gekauft. Was sagt er?', "I'm going to visit my cousin in York.", ["I will visit my cousin in York, I think.", "I visit my cousin in York maybe.", "I'm visiting maybe my cousin."], 'Fester Plan → going to.'],
], 'Begründe die Wahl der Zeit.'),
],
} });

/* ===================== Nomen, Pronomen, Begleiter ===================== */
const PLUR = [['child', 'children'], ['man', 'men'], ['woman', 'women'], ['foot', 'feet'], ['tooth', 'teeth'], ['mouse', 'mice'], ['person', 'people'], ['sheep', 'sheep'], ['fish', 'fish'], ['knife', 'knives'], ['wife', 'wives'], ['leaf', 'leaves'], ['half', 'halves'], ['life', 'lives'], ['box', 'boxes'], ['bus', 'buses'], ['baby', 'babies'], ['city', 'cities'], ['potato', 'potatoes'], ['tomato', 'tomatoes'], ['boy', 'boys'], ['day', 'days'], ['glass', 'glasses'], ['watch', 'watches'], ['dish', 'dishes'], ['party', 'parties'], ['country', 'countries'], ['toy', 'toys']];
const PRON = [['I', 'me', 'my', 'mine', 'ich'], ['you', 'you', 'your', 'yours', 'du'], ['he', 'him', 'his', 'his', 'er'], ['she', 'her', 'her', 'hers', 'sie (Einzahl)'], ['it', 'it', 'its', '–', 'es'], ['we', 'us', 'our', 'ours', 'wir'], ['they', 'them', 'their', 'theirs', 'sie (Mehrzahl)']];
const PREP = [['7 o’clock', 'at'], ['Monday', 'on'], ['July', 'in'], ['2020', 'in'], ['the weekend', 'at'], ['my birthday', 'on'], ['the morning', 'in'], ['night', 'at'], ['summer', 'in'], ['Christmas Day', 'on'], ['half past three', 'at'], ['the 5th of May', 'on'], ['the evening', 'in'], ['lunchtime', 'at']];
const MM = [['money', 'much'], ['friends', 'many'], ['water', 'much'], ['books', 'many'], ['time', 'much'], ['people', 'many'], ['homework', 'much'], ['apples', 'many'], ['milk', 'much'], ['photos', 'many']];

MODS.push({ id: 'nomen', grade: '5/6', short: 'Nomen & Pronomen', title: 'Nomen, Pronomen und Begleiter', area: 'Grammatik', ks: 'Anzahl, Art und Zugehörigkeit verstehen und formulieren (Plural, Genitiv, Pronomen, Artikel, Präpositionen)', needs: [],
sum: `
<h3>Plural</h3>
<p>Meist <b>+ s</b> (book → books). Nach s, sh, ch, x und oft o: <b>+ es</b> (bus → buses, potato → potatoes). Konsonant + y: <b>ies</b> (baby → babies); Vokal + y: nur s (boy → boys). f/fe → <b>ves</b> (knife → knives).</p>
${tbl(['unregelmäßig', ''], [['child → children', 'man → men, woman → women'], ['foot → feet, tooth → teeth', 'mouse → mice'], ['person → people', 'sheep → sheep, fish → fish']])}
<h3>Pronomen und Possessivbegleiter</h3>
${tbl(['Subjekt', 'Objekt', 'Begleiter', 'allein stehend', 'deutsch'], PRON.map(p => [p[0], p[1], p[2], p[3], p[4]]))}
<p><i><b>She</b> likes <b>him</b>. This is <b>her</b> bike. The bike is <b>hers</b>.</i> Achtung: <b>its</b> (sein/ihr, ohne Apostroph) ist nicht <b>it’s</b> (= it is).</p>
<h3>Der s-Genitiv</h3>
<div class="merk">Bei Personen und Tieren: <i>Tom<b>’s</b> bag, my sister<b>’s</b> room</i>. Plural auf s: nur Apostroph: <i>my parents<b>’</b> car</i>. Plural ohne s: <i>the children<b>’s</b> toys</i>. Bei Dingen meist of: <i>the door <b>of</b> the house</i>.</div>
<h3>some/any, much/many</h3>
<p><b>some</b> in bejahten Sätzen und Angeboten (<i>Would you like some tea?</i>), <b>any</b> in Fragen und verneinten Sätzen (<i>Have you got any pets? I haven’t got any money.</i>). <b>many</b> bei Zählbarem (many friends), <b>much</b> bei Unzählbarem (much money, much time). In bejahten Sätzen oft <b>a lot of</b>.</p>
<h3>Präpositionen der Zeit</h3>
${tbl(['', 'wofür', 'Beispiele'], [['<b>at</b>', 'Uhrzeit, Feiertage als Zeitraum, feste Ausdrücke', 'at 7 o’clock, at night, at the weekend, at Christmas'], ['<b>on</b>', 'Tage und Datum', 'on Monday, on my birthday, on 5th May'], ['<b>in</b>', 'Monate, Jahre, Jahreszeiten, Tageszeiten', 'in July, in 2020, in summer, in the morning']])}
<div class="fehl"><b>Typische Fehler:</b> <i>childs, mouses, informations</i>; <i>it’s</i> statt <i>its</i>; <i>in Monday</i>; <i>much friends</i>.</div>`,
gens: {
1: [
() => { const [s, p] = pick(PLUR); return TX(`Plural von <b>${s}</b>?`, p, '', 'Regeln im Merkwissen; einige Formen sind unregelmäßig.', `${s}, ${p}`); },
() => { const p = pick(PRON.filter(x => x[0] !== 'it')); const k = R(1, 2); const lab = ['Subjekt', 'Objektform', 'Possessivbegleiter'][k]; return TX(`${lab} zu „${p[4]}“ (${p[0]})?`, p[k], `${p[0]} – ${p[1]} – ${p[2]} – ${p[3]}`, 'Tabelle im Merkwissen.'); },
() => { const [t, pr] = pick(PREP); return CH(`${gap} ${t}`, pr, ['at', 'on', 'in'], pr === 'at' ? 'at: Uhrzeit und feste Ausdrücke.' : pr === 'on' ? 'on: Tage und Datum.' : 'in: Monate, Jahre, Jahreszeiten, Tageszeiten.', 'Uhrzeit → at, Tag → on, Monat/Jahr → in.'); },
() => { const [n, m] = pick(MM); return CH(`How ${gap} ${n} have you got?`, m, ['much', 'many'], m === 'many' ? 'Zählbar → many.' : 'Nicht zählbar → much.', 'Kann man es zählen?'); },
() => { const o = pick([['Tom', 'bag', "Tom's bag"], ['my sister', 'room', "my sister's room"], ['my parents', 'car', "my parents' car"], ['the children', 'toys', "the children's toys"], ['the teacher', 'desk', "the teacher's desk"], ['the girls', 'bikes', "the girls' bikes"]]); return TX(`Bilde den s-Genitiv: the ${o[1]} of ${o[0]}`, [o[2]], 'Plural auf s: nur Apostroph.', 'Wem gehört es? Besitzer + ’s + Sache.'); },
],
2: [
() => { const k = pick([['Can you help ___? (wir)', 'us'], ['I like ___. (sie, Einzahl)', 'her'], ['Look at ___! (sie, Mehrzahl)', 'them'], ['Give the book to ___. (ich)', 'me'], ['We met ___ at the station. (er)', 'him'], ['This is ___ dog. (wir)', 'our'], ['Is this ___ pen, Ben? (du)', 'your'], ['The cat is playing with ___ ball. (es)', 'its'], ['That bike is ___. (ich)', 'mine'], ['These books are ___. (sie, Mehrzahl)', 'theirs'], ['Emma lost ___ key. (sie, Einzahl)', 'her']]); return TX(k[0].replace('___', gap), k[1], '', 'Objekt, Begleiter oder allein stehend? Tabelle im Merkwissen.'); },
() => { const k = pick([['I haven’t got ___ brothers.', 'any'], ['Would you like ___ cake?', 'some'], ['Have you got ___ pets?', 'any'], ['There are ___ apples in the bowl.', 'some'], ['We didn’t buy ___ milk.', 'any'], ['Can I have ___ water, please?', 'some']]); return CH(k[0].replace('___', gap), k[1], ['some', 'any'], k[1] === 'some' ? 'Bejaht, Angebot oder Bitte → some.' : 'Frage oder Verneinung → any.', 'Bejaht oder Frage/Verneinung?'); },
() => { const [t, pr] = pick(PREP), [s] = subj(); return TX(`${cap(s)} ${pick(['met Tom', 'started school', 'had a party', 'went swimming'])} ${gap} ${t}.`, pr, '', 'Uhrzeit → at, Tag/Datum → on, Monat/Jahr/Jahreszeit/Tageszeit → in.'); },
PK([
  ['Welche Form ist richtig?', "The dog is wagging its tail.", ["The dog is wagging it's tail.", "The dog is wagging his' tail.", "The dog is wagging its' tail."], 'its = sein/ihr; it’s = it is.'],
  ['Welche Form ist richtig?', "the children's room", ["the childrens' room", "the childrens room", "the children room"], 'children ist Plural ohne s → ’s.'],
  ['Welche Form ist richtig?', "my grandparents' house", ["my grandparent's house", "my grandparents's house", "my grandparents house"], 'Plural auf s → nur Apostroph.'],
], 'Achte auf den Apostroph.'),
],
3: [
() => { const pl = pick(PLUR.filter(p => !['boy', 'day', 'toy'].includes(p[0]))); const n = R(2, 9); return TX(`I saw ${n} ${gap} (${pl[0]}) in the park.`, pl[1], 'Pluralform.', 'Achte auf Sonderformen: unregelmäßig, -ies, -ves, -es.', `I saw ${n} ${pl[1]} in the park.`); },
PT([
  ['Übersetze: Das ist nicht mein Fahrrad, es ist ihres. (sie, Einzahl)', ["That isn't my bike, it's hers.", "This isn't my bike, it's hers.", "That's not my bike, it's hers.", "This is not my bike, it is hers."], 'Allein stehend: hers.'],
  ['Übersetze: Wir treffen uns am Samstag um 3 Uhr.', ["We meet on Saturday at 3 o'clock.", "We are meeting on Saturday at 3 o'clock.", "We meet at 3 o'clock on Saturday.", "We are meeting at 3 o'clock on Saturday.", 'We meet on Saturday at 3.', 'We are meeting on Saturday at 3.'], 'on Saturday, at 3 o’clock.'],
  ['Übersetze: Hast du Geschwister?', ['Have you got any brothers or sisters?', 'Do you have any brothers or sisters?', 'Have you got any siblings?', 'Do you have any siblings?'], 'Frage → any.'],
  ['Übersetze: das Zimmer meines Bruders', ["my brother's room"], 's-Genitiv.'],
], 'Pronomen, Genitiv, Präpositionen.'),
() => { const k = pick([['There aren’t (much / many) people in the park.', 'many'], ['We haven’t got (much / many) time.', 'much'], ['How (much / many) does it cost?', 'much'], ['How (much / many) brothers have you got?', 'many']]); return CH(k[0].replace(/\(much \/ many\)/, gap), k[1], ['much', 'many'], k[1] === 'many' ? 'Zählbar.' : 'Nicht zählbar (Geld als Betrag, Zeit).', 'Zählbar oder nicht?'); },
],
} });

/* ===================== Modalverben ===================== */
const MOD = [['can', 'können (Fähigkeit), dürfen (Erlaubnis)', 'be able to / be allowed to'], ['must', 'müssen', 'have to'], ["mustn't", 'nicht dürfen (Verbot!)', 'not be allowed to'], ["needn't", 'nicht müssen, nicht brauchen', "don't have to"], ['may', 'dürfen (höflich)', 'be allowed to'], ['should', 'sollte (Rat)', '–']];

MODS.push({ id: 'modal', grade: '5/6', short: 'Modalverben', title: 'Modalverben und ihre Ersatzformen', area: 'Grammatik', ks: 'Modal- und Hilfsverben anwenden', needs: ['present'],
sum: `
<h3>Modalverben</h3>
<div class="merk">Modalverben haben <b>kein s</b> bei he/she/it, danach steht die <b>Grundform ohne to</b>: <i>She <b>can swim</b>. You <b>must be</b> quiet.</i> Fragen und Verneinungen ohne do: <i><b>Can</b> you help me? I <b>can’t</b> come.</i></div>
${tbl(['Modalverb', 'Bedeutung', 'Ersatzform'], MOD)}
<h3>Achtung: mustn’t ist nicht „muss nicht“!</h3>
<p><i>You <b>mustn’t</b> use your phone in the test.</i> = Du <b>darfst nicht</b>. – <i>You <b>needn’t</b> / <b>don’t have to</b> come.</i> = Du <b>musst nicht</b>.</p>
<h3>Ersatzformen für andere Zeiten</h3>
${tbl(['', 'Gegenwart', 'Vergangenheit', 'Zukunft'], [['können', 'can / am able to', 'could / was able to', 'will be able to'], ['müssen', 'must / have to', 'had to', 'will have to'], ['dürfen', 'can / may / am allowed to', 'was allowed to', 'will be allowed to']])}
<div class="fehl"><b>Typische Fehler:</b> <i>She cans</i>; <i>I must to go</i>; <i>I musted</i> (→ had to); mustn’t mit „muss nicht“ verwechseln.</div>`,
gens: {
1: [
() => { const [m, d] = pick(MOD.slice(0, 5)); return CH(`Was bedeutet <b>${m}</b>?`, d, MOD.map(x => x[1]), '', 'mustn’t ist ein Verbot.'); },
() => { const k = pick([['Fähigkeit: She ___ swim very well.', 'can'], ['Pflicht: You ___ wear a seatbelt in the car.', 'must'], ['Verbot: You ___ smoke here.', "mustn't"], ['Rat: You look tired. You ___ go to bed.', 'should'], ['Keine Pflicht: You ___ bring food – there is enough.', "needn't"]]); return CH(k[0].replace('___', gap), k[1], ['can', 'must', "mustn't", 'should', "needn't"], '', 'Fähigkeit, Pflicht, Verbot, Rat oder keine Pflicht?'); },
() => { const [s, p] = subj(); const v = pick(['swim', 'play the piano', 'speak French', 'ride a horse']); return TX(`${cap(s)} ${gap} (können) ${v}.`, ['can'], 'can – kein s, keine to-Form.', 'Modalverb ohne s.', `${cap(s)} can ${v}.`); },
],
2: [
() => { const [s, p] = subj(); return TX(`Vergangenheit: ${cap(s)} ${gap} (müssen) get up early yesterday.`, ['had to'], 'must hat keine Vergangenheit → had to.', 'Ersatzform verwenden.', `${cap(s)} had to get up early yesterday.`); },
() => { const [s, p] = subj(); return TX(`Zukunft: ${cap(s)} ${gap} (können) drive a car in a few years.`, ['will be able to'], 'can hat keine Zukunft → will be able to.', 'Ersatzform: be able to.'); },
() => { const [s, p] = pick([['I', '1'], ['he', '3'], ['she', '3'], ['we', 'p'], ['they', 'p']]); return TX(`Vergangenheit: When ${s} ${wasP(p)} five, ${s} ${gap} (können) read.`, ['could', wasP(p) + ' able to'], 'could oder was/were able to.', 'Vergangenheit von can.', `When ${s} ${wasP(p)} five, ${s} could read.`); },
PK([
  ['„Du musst nicht kommen.“ Welcher Satz passt?', "You don't have to come.", ["You mustn't come.", "You must not come.", "You can't come."], 'mustn’t = nicht dürfen.'],
  ['„Du darfst hier nicht rennen.“ Welcher Satz passt?', "You mustn't run here.", ["You needn't run here.", "You don't have to run here.", "You shouldn't to run here."], 'Verbot → mustn’t.'],
  ['Welcher Satz ist richtig?', 'She can speak three languages.', ['She cans speak three languages.', 'She can to speak three languages.', 'She can speaks three languages.'], 'Kein s, kein to.'],
], 'Achte auf Bedeutung und Form.'),
],
3: [
PT([
  ['Übersetze: Ich musste gestern mein Zimmer aufräumen.', ['I had to tidy my room yesterday.', 'I had to tidy up my room yesterday.', 'Yesterday I had to tidy my room.', 'I had to clean my room yesterday.'], 'must → had to.'],
  ['Übersetze: Darf ich das Fenster öffnen?', ['Can I open the window?', 'May I open the window?'], 'Erlaubnis → can oder höflich may.'],
  ['Übersetze: Du solltest mehr Wasser trinken.', ['You should drink more water.'], 'Rat → should.'],
  ['Übersetze: Wir werden morgen nicht kommen können.', ["We won't be able to come tomorrow.", 'We will not be able to come tomorrow.'], 'Zukunft von can → will be able to.'],
], 'Bedeutung → Modalverb → Zeit → Ersatzform.'),
() => { const r = pick([
    ['Last year we (müssen) wear school uniforms. Now we (müssen nicht) wear them.', [['had to'], ["don't have to", "needn't"]]],
    ['When I was little, I (können nicht) swim. Now I (können) swim 1 km.', [["couldn't", "wasn't able to"], ['can', 'am able to']]],
    ['You (nicht dürfen) use phones in class. But you (dürfen) use them in the break.', [["mustn't", "aren't allowed to", "can't"], ['can', 'are allowed to', 'may']]],
  ]); return TXN(`Setze ein: <i>${r[0]}</i>`, r[1].map((a, i) => [(i + 1) + '. Lücke', a]), 'Achte auf Zeit und Bedeutung (Verbot ≠ keine Pflicht).', 'Für die Vergangenheit brauchst du Ersatzformen.'); },
],
} });
}
