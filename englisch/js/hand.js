// Englisch – Aufgaben für die Hand: Sätze aus Wortkarten legen, Formen zuordnen (Bausteine in gemeinsam/hand.js).
// Alle Sätze sind selbst geschrieben. Sie sind so gewählt, dass es nur eine richtige Wortstellung gibt
// (großer Anfangsbuchstabe und Satzzeichen hängen an der Karte).
{
const { pick, shuffle, A, HADD } = LP;
// Eintrag: 'Satz' oder ['Satz', 'andere richtige Wortstellung mit denselben Karten', …]
const satz = (e, regel) => () => { const [s, ...alt] = [].concat(e), w = s.split(' ');
  return { q: 'Lege aus den Wortkarten einen richtigen englischen Satz.', a: A.ord(w, { row: true, ...(alt.length ? { alt: alt.map(x => x.split(' ')) } : {}) }), sol: `<b>${s}</b>${alt.length ? ` (auch richtig: ${alt.join(' / ')})` : ''}<br>${regel}`, hint: regel, say: s, fig: '' }; };
const make = (list, regel) => () => satz(pick(list), regel)();

HADD('present', 1, [make([
  'Does your brother play football?', 'Do you live near the school?', 'Where does your aunt work?', 'My sister doesn\'t like spiders.',
  'We always have breakfast at seven.', 'What are you doing at the moment?', 'I am reading a very good book.', 'Tom isn\'t watching TV at the moment.',
], 'Fragen im simple present: (Fragewort +) do/does + Person + Verb. Häufigkeitswörter wie always stehen vor dem Vollverb. Present progressive: am/is/are + Verb mit -ing.')]);

HADD('past', 1, [make([
  'Did you see the film yesterday?', 'She didn\'t go to school last week.', 'We have never been to London.', 'Have you ever eaten sushi?',
  'They went to the beach last summer.', 'He has lived here since 2019.', 'Where did you buy that jacket?',
], 'Simple past: Frage mit did + Grundform, Verneinung mit didn\'t + Grundform. Present perfect: have/has + 3. Form; ever und never stehen vor der 3. Form.')]);

const VERB = [['go', 'went'], ['see', 'saw'], ['buy', 'bought'], ['take', 'took'], ['write', 'wrote'], ['eat', 'ate'], ['think', 'thought'], ['bring', 'brought'], ['catch', 'caught'], ['drink', 'drank'], ['swim', 'swam'], ['give', 'gave'], ['find', 'found'], ['speak', 'spoke']];
HADD('past', 1, [
  () => { const ps = shuffle(VERB).slice(0, 5);
    return { q: 'Ordne jedem Verb seine simple-past-Form zu.', a: A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), sol: ps.map(p => `${p[0]} – ${p[1]}`).join('; ') + '.', hint: 'Das sind unregelmäßige Verben: Die Formen musst du lernen (Verbtabelle).', fig: '' }; },
]);

const ADJ = [['good', 'better'], ['bad', 'worse'], ['big', 'bigger'], ['happy', 'happier'], ['expensive', 'more expensive'], ['little', 'less'], ['nice', 'nicer'], ['hot', 'hotter'], ['interesting', 'more interesting'], ['easy', 'easier']];
HADD('adjektive', 1, [
  () => { const ps = shuffle(ADJ).slice(0, 4);
    return { q: 'Ordne jedem Adjektiv seine Steigerungsform (comparative) zu.', a: A.ord(ps.map(p => p[1]), { lab: ps.map(p => p[0]) }), sol: ps.map(p => `${p[0]} – ${p[1]}`).join('; ') + '.', hint: 'Kurze Adjektive bekommen -er (big → bigger, happy → happier), lange more. Unregelmäßig: good, bad, little.', fig: '' }; },
]);

HADD('passiv', 2, [make([
  'The bridge was built in 1890.', 'English is spoken in many countries.', 'The windows are cleaned every week.', 'The letter will be sent tomorrow.',
  'My bike was stolen last night.', 'The homework must be finished today.',
], 'Passiv: Form von be + 3. Form des Verbs (was built, is spoken, will be sent, must be finished).')]);

HADD('relativ', 2, [make([
  ['The girl who lives next door is my friend.', 'The girl who is my friend lives next door.'], 'This is the book which I bought yesterday.', 'That\'s the man whose dog bit me.', 'I know a shop that sells old comics.',
], 'Relativsatz: who für Personen, which für Dinge, that für beides, whose für „dessen/deren“. Der Relativsatz steht direkt hinter dem Nomen, das er erklärt.')]);

HADD('conditional', 2, [make([
  'If it rains, we will stay at home.', 'If I were you, I would say sorry.', 'If we had more time, we would visit Wales.', 'If you heat ice, it melts.',
], 'If-Satz Typ I: if + simple present, Hauptsatz mit will. Typ II: if + simple past, Hauptsatz mit would (If I were you …). Steht der if-Satz vorn, folgt ein Komma.')]);

HADD('vergangenheit', 2, [make([
  'I was reading when the phone rang.', 'She had left before I came.', 'While I was cooking, my dad was watching TV.', 'We were playing cards when the lights went out.',
], 'Past progressive (was/were + -ing) beschreibt, was gerade im Gange war; das simple past das Ereignis, das dazwischenkommt. Past perfect (had + 3. Form): was noch früher passiert war.')]);
}
