// Kern: Zufall, Zahlformat, Brüche, Termparser, Antwortprüfung, Skizzen
window.LP = { MODS: [] };
{
const L = window.LP;
L.R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
L.pick = a => a[Math.floor(Math.random() * a.length)];
L.nz = (a, b) => { let v; do v = L.R(a, b); while (v === 0); return v; };
L.gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
L.lcm = (a, b) => a / L.gcd(a, b) * b;
L.shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
L.round = (x, d = 6) => Math.round(x * 10 ** d) / 10 ** d;
L.N = (x, d = 4) => { x = L.round(x, d); if (Object.is(x, -0)) x = 0; return x.toLocaleString('de-DE', { maximumFractionDigits: d }).replace('-', '−'); };
L.P = x => x < 0 ? `(${L.N(x)})` : L.N(x);
L.F = (n, d) => {
  if (typeof n === 'number' && typeof d === 'number' && d < 0) { n = -n; d = -d; }
  const neg = typeof n === 'number' && n < 0;
  return `${neg ? '−' : ''}<span class="fr"><span>${typeof n === 'number' ? Math.abs(n) : n}</span><span>${d}</span></span>`;
};
L.FP = (n, d) => (n * d < 0 ? `(${L.F(n, d)})` : L.F(n, d));
L.red = (n, d) => { const g = L.gcd(n, d) || 1; let a = n / g, b = d / g; if (b < 0) { a = -a; b = -b; } return [a, b]; };
L.FR = (n, d) => { const [a, b] = L.red(n, d); return b === 1 ? L.N(a) : L.F(a, b); };
L.clock = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
L.pfac = n => { const f = []; let p = 2; while (n > 1) { while (n % p === 0) { f.push(p); n /= p; } p++; } return f; };
L.pf = n => { const c = {}; L.pfac(n).forEach(p => c[p] = (c[p] || 0) + 1); return Object.keys(c).map(p => c[p] > 1 ? `${p}<sup>${c[p]}</sup>` : p).join(' · '); };
// Terme: [[koeff, 'x^2'], [koeff, '']] → Anzeige bzw. Klartext für den Parser
L.poly = ts => { let s = ''; for (const [c, v] of ts) { if (c === 0) continue; const a = Math.abs(c); const k = (a === 1 && v) ? '' : L.N(a); s += (s ? (c < 0 ? ' − ' : ' + ') : (c < 0 ? '−' : '')) + k + (v || '').replace(/\^(\d)/g, '<sup>$1</sup>'); } return s || '0'; };
L.polyA = ts => ts.filter(t => t[0] !== 0).map(([c, v]) => `${c < 0 ? '-' : '+'}${Math.abs(c)}${v ? '*' + v : ''}`).join('') || '0';
// Rückmeldung: Das Zeichen ✓ oder ✗ am Anfang wird groß dargestellt; die Worte „Richtig“ oder „Noch nicht“ tragen die Bedeutung (nicht nur die Farbe)
L.fbHtml = t => String(t).replace(/^\s*([✓✗])\s*/, '<span class="fbi" aria-hidden="true">$1</span>');
L.A = {
  num: (v, o = {}) => ({ t: 'num', v, ...o }),
  frac: (n, d, o = {}) => { const [a, b] = L.red(n, d); return { t: 'frac', n: a, d: b, ...o }; },
  ch: (o, v) => ({ t: 'choice', o, v }),
  term: (e, o = {}) => ({ t: 'term', e, ...o }),
  // Fachbegriff: Liste erlaubter Schreibweisen (z. B. Einzahl und Mehrzahl)
  word: (w, o = {}) => ({ t: 'word', w: [].concat(w), ...o }),
  // Fremdsprachlicher Text (Englisch): Liste erlaubter Antworten; Kurz- und Langformen gelten gleich
  text: (w, o = {}) => ({ t: 'text', w: [].concat(w), wide: true, ...o }),
};
// Englisch vergleichen: Groß/klein und Satzzeichen egal; Langformen werden zu Kurzformen (do not = don't, he is = he's)
const CONTR = [[/\bcan ?not\b/g, "can't"], [/\bwill not\b/g, "won't"], [/\bshall not\b/g, "shan't"], [/\b(do|does|did|is|are|was|were|has|have|had|could|would|should|must|need|might) not\b/g, "$1n't"],
  [/\bi am\b/g, "i'm"], [/\b(you|we|they|there) are\b/g, "$1're"], [/\b(he|she|it|that|there|what|who|where|here) (is|has)\b/g, "$1's"], [/\b(i|you|we|they|who) have\b/g, "$1've"],
  [/\b(i|you|he|she|it|we|they|that|there|who) will\b/g, "$1'll"], [/\b(i|you|he|she|it|we|they|there|who) (would|had)\b/g, "$1'd"], [/\blet us\b/g, "let's"],
  [/\b(he|she|it|that|there|what|who)'s not\b/g, "$1 isn't"], [/\b(you|we|they)'re not\b/g, "$1 aren't"], [/\b(i|you|we|they)'ve not\b/g, "$1 haven't"], [/\b(i|you|he|she|it|we|they)'ll not\b/g, "$1 won't"]];
L.normE = s => { let x = String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/[.,!?;:"“”„()]/g, ' ').replace(/\s+/g, ' ').trim(); for (const [r, t] of CONTR) x = x.replace(r, t); return x; };
// Wörter vergleichen: Groß/klein egal, ä = ae, ß = ss, Bindestriche und Leerzeichen egal
L.normW = s => String(s).toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/[^a-z0-9]/g, '');
const lev = (a, b) => { const d = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { let p = d[0]; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; };

// Zahl lesen: 2,5 · 1.250 · 3/4 · 1 1/2 · −4 · 25 % · x = 3
L.parseNum = raw => {
  let s = String(raw).trim().replace(/[−–]/g, '-').replace(/\s+/g, ' ').replace(/^[a-zA-Z]\s*=\s*/, '');
  const pct = /%\s*$/.test(s);
  s = s.replace(/[^0-9]+$/, '').trim();
  let m;
  if ((m = s.match(/^(-?)(\d+) (\d+)\/(\d+)$/))) { const sg = m[1] ? -1 : 1, a = +m[2], b = +m[3], c = +m[4]; return { v: sg * (a + b / c), frac: true, n: sg * (a * c + b), d: c, pct }; }
  if ((m = s.match(/^(-?\d+)\s*\/\s*(-?\d+)$/))) return { v: +m[1] / +m[2], frac: true, n: +m[1], d: +m[2], pct };
  if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(s)) s = s.replace(/\./g, '');
  s = s.replace(',', '.');
  if (/^-?\d*\.?\d+$/.test(s)) return { v: parseFloat(s), pct };
  return { v: NaN };
};

// Term lesen und als Funktion zurückgeben
L.parseExpr = src => {
  const s = String(src).replace(/[−–]/g, '-').replace(/[·⋅×]/g, '*').replace(/:/g, '/').replace(/²/g, '^2').replace(/³/g, '^3').replace(/\s+/g, '');
  const t = []; let i = 0;
  while (i < s.length) {
    const c = s[i];
    if (/\d/.test(c)) { let j = i; while (j < s.length && /[\d.,]/.test(s[j])) j++; t.push({ k: 'n', v: parseFloat(s.slice(i, j).replace(',', '.')) }); i = j; }
    else if (/[a-zA-Z]/.test(c)) { t.push({ k: 'v', v: c.toLowerCase() }); i++; }
    else if ('+-*/^()'.includes(c)) { t.push({ k: c }); i++; }
    else throw new Error('Zeichen');
  }
  let p = 0;
  const peek = () => t[p], eat = k => (t[p] && t[p].k === k ? (p++, true) : false);
  const expr = () => { let n = term(); for (;;) { if (eat('+')) { const a = n, b = term(); n = v => a(v) + b(v); } else if (eat('-')) { const a = n, b = term(); n = v => a(v) - b(v); } else return n; } };
  const term = () => { let n = unary(); for (;;) { if (eat('*')) { const a = n, b = unary(); n = v => a(v) * b(v); } else if (eat('/')) { const a = n, b = unary(); n = v => a(v) / b(v); } else if (peek() && ['n', 'v', '('].includes(peek().k)) { const a = n, b = power(); n = v => a(v) * b(v); } else return n; } };
  const unary = () => { if (eat('-')) { const a = unary(); return v => -a(v); } if (eat('+')) return unary(); return power(); };
  const power = () => { const b = atom(); if (eat('^')) { const e = unary(); return v => Math.pow(b(v), e(v)); } return b; };
  const atom = () => { const k = t[p]; if (!k) throw new Error('Ende'); p++; if (k.k === 'n') return () => k.v; if (k.k === 'v') return v => v[k.v]; if (k.k === '(') { const e = expr(); if (!eat(')')) throw new Error('Klammer'); return e; } throw new Error('Token'); };
  const f = expr(); if (p !== t.length) throw new Error('Rest'); return f;
};
const sameTerm = (a, b) => {
  for (let k = 0; k < 6; k++) {
    const v = {}; 'abcmnpxyz'.split('').forEach(ch => v[ch] = Math.round((Math.random() * 6 - 3) * 1000) / 1000 + 0.37);
    const x = a(v), y = b(v);
    if (!isFinite(x) || !isFinite(y) || Math.abs(x - y) > 1e-7 * Math.max(1, Math.abs(y))) return false;
  }
  return true;
};

// Eine Antwort prüfen → {ok, msg}
L.check = (sp, raw) => {
  raw = String(raw ?? '').trim();
  if (!raw && sp.t !== 'choice') return { ok: false, msg: 'Bitte trage eine Antwort ein.' };
  if (sp.t === 'num' || sp.t === 'frac' || sp.t === 'between') {
    const x = L.parseNum(raw);
    if (isNaN(x.v)) return { ok: false, msg: 'Das kann ich nicht als Zahl lesen. Schreibe z. B. 2,5 oder −4 oder 3/4.' };
    let v = x.v; if (x.pct && sp.prob) v /= 100;
    if (sp.t === 'between') return { ok: v > sp.lo && v < sp.hi };
    const target = sp.t === 'frac' ? sp.n / sp.d : sp.v;
    const tol = sp.tol ?? 1e-9 * Math.max(1, Math.abs(target));
    const ok = Math.abs(v - target) <= tol + 1e-12;
    if (ok && sp.t === 'frac' && sp.red && x.frac && L.gcd(x.n, x.d) !== 1) return { ok: false, msg: 'Der Wert stimmt, aber kürze noch vollständig.' };
    return { ok };
  }
  if (sp.t === 'term') {
    let f; try { f = L.parseExpr(raw); } catch (e) { return { ok: false, msg: 'Den Term kann ich nicht lesen. Beispiel: 3x^2 - 2(x + 1)' }; }
    const g = L.parseExpr(sp.e);
    if (!sameTerm(f, g)) return { ok: false };
    if (sp.form === 'noparen' && /[()]/.test(raw)) return { ok: false, msg: 'Der Term ist gleichwertig, aber löse noch alle Klammern auf.' };
    if (sp.form === 'paren' && !/\(/.test(raw)) return { ok: false, msg: 'Der Term ist gleichwertig, aber klammere einen gemeinsamen Faktor aus.' };
    if (sp.form === 'noparen' && sp.maxTerms) { const n = raw.replace(/^\s*[-−+]/, '').split(/[+\-−]/).length; if (n > sp.maxTerms) return { ok: false, msg: 'Gleichwertig, aber fasse noch weiter zusammen.' }; }
    return { ok: true };
  }
  if (sp.t === 'ineq') {
    let s = raw.replace(/≤|=</g, '<=').replace(/≥|=>/g, '>=').replace(/\s+/g, '').replace(/[−–]/g, '-');
    let m = s.match(/^[a-z](<=|>=|<|>)(.+)$/i), rel, val;
    if (m) { rel = m[1]; val = m[2]; }
    else if ((m = s.match(/^(.+?)(<=|>=|<|>)[a-z]$/i))) { rel = { '<': '>', '>': '<', '<=': '>=', '>=': '<=' }[m[2]]; val = m[1]; }
    else return { ok: false, msg: 'Schreibe die Lösung so: x < 3 oder x >= -2' };
    const x = L.parseNum(val);
    return { ok: rel === sp.rel && Math.abs(x.v - sp.v) < 1e-9 };
  }
  if (sp.t === 'pf') {
    const parts = raw.replace(/²/g, '^2').replace(/³/g, '^3').split(/[*·⋅x×]/).map(s => s.trim()).filter(Boolean);
    let prod = 1;
    for (const q of parts) {
      const m = q.match(/^(\d+)(?:\^(\d+))?$/); if (!m) return { ok: false, msg: 'Schreibe die Faktoren mit · oder * dazwischen, z. B. 2·2·3 oder 2^2·3' };
      const p = +m[1]; if (L.pfac(p).length !== 1) return { ok: false, msg: `${p} ist keine Primzahl – zerlege weiter.` };
      prod *= p ** (+m[2] || 1);
    }
    return { ok: prod === sp.n, msg: prod === sp.n ? '' : `Dein Produkt ergibt ${L.N(prod)}, nicht ${L.N(sp.n)}.` };
  }
  if (sp.t === 'set') {
    const xs = raw.split(/\s*(?:;|und|\s)\s*/).filter(Boolean).map(s => L.parseNum(s).v);
    if (xs.some(isNaN)) return { ok: false, msg: 'Trenne mehrere Zahlen mit einem Semikolon, z. B. 2; 5' };
    const a = [...new Set(xs.map(v => L.round(v)))].sort((p, q) => p - q), b = sp.v.map(v => L.round(v)).sort((p, q) => p - q);
    if (a.length < b.length && a.every(v => b.includes(v))) return { ok: false, msg: 'Richtig, aber es fehlt noch mindestens eine Lösung.' };
    return { ok: a.length === b.length && a.every((v, i) => v === b[i]) };
  }
  if (sp.t === 'text') {
    const x = L.normE(raw), ws = sp.w.map(L.normE);
    if (ws.includes(x)) return { ok: true };
    if (ws.some(y => y.length >= 5 && lev(x, y) <= 1)) return { ok: false, msg: 'Fast richtig – prüfe die Rechtschreibung.' };
    return { ok: false };
  }
  if (sp.t === 'word') {
    const x = L.normW(raw.replace(/^(der|die|das|ein|eine)\s+/i, ''));
    // ein Tippfehler ist bei langen Wörtern erlaubt
    return { ok: sp.w.some(w => { const y = L.normW(w); return x === y || (y.length >= 7 && lev(x, y) <= 1); }) };
  }
  return { ok: false };
};

// Skizzen (SVG)
const rad = a => a * Math.PI / 180;
const arc = (cx, cy, r, a1, a2, cls) => {
  const x1 = cx + r * Math.cos(rad(a1)), y1 = cy - r * Math.sin(rad(a1)), x2 = cx + r * Math.cos(rad(a2)), y2 = cy - r * Math.sin(rad(a2));
  return `<path class="${cls}" d="M${cx},${cy} L${x1.toFixed(1)},${y1.toFixed(1)} A${r},${r} 0 ${a2 - a1 > 180 ? 1 : 0} 0 ${x2.toFixed(1)},${y2.toFixed(1)} Z"/>`;
};
const lab = (cx, cy, r, a, txt) => `<text x="${(cx + r * Math.cos(rad(a))).toFixed(1)}" y="${(cy - r * Math.sin(rad(a)) + 5).toFixed(1)}" text-anchor="middle">${txt}</text>`;
// role="group" statt "img": So liest ein Bildschirmleser die Beschriftungen der Skizze (Zahlen, Punkte) mit vor
const wrap = (inner, h = 200) => `<svg class="fg" viewBox="0 0 320 ${h}" role="group" aria-label="Skizze zur Aufgabe">${inner}</svg>`;
L.fig = {
  // zwei sich schneidende Geraden; sh = {α:'on'|'q'|'', …}
  cross(al, sh) {
    const cx = 160, cy = 100, len = 150, P = (a, r) => [cx + r * Math.cos(rad(a)), cy - r * Math.sin(rad(a))];
    const ln = a => { const [x1, y1] = P(a, len), [x2, y2] = P(a + 180, len); return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}"/>`; };
    let s = '';
    for (const [n, a1, a2] of [['α', 0, al], ['β', al, 180], ['γ', 180, 180 + al], ['δ', 180 + al, 360]]) {
      if (!(n in sh)) continue;
      s += arc(cx, cy, 26, a1, a2, sh[n] === 'on' ? 'ar on' : 'ar') + lab(cx, cy, 44, (a1 + a2) / 2, n);
    }
    return wrap(ln(0) + ln(al) + s);
  },
  // Parallelen g, h mit Schnittgerade; oben α, unten β an Position pos
  par(al, pos) {
    const yT = 55, yB = 150, dx = (yB - yT) / Math.tan(rad(al)), tx = 160 + dx / 2, bx = tx - dx, ux = Math.cos(rad(al)), uy = Math.sin(rad(al));
    const sec = { ur: [0, al], ul: [al, 180], ll: [180, 180 + al], lr: [180 + al, 360] }[pos];
    return wrap(`<line x1="10" y1="${yT}" x2="310" y2="${yT}"/><line x1="10" y1="${yB}" x2="310" y2="${yB}"/>
      <line x1="${(tx + 40 * ux).toFixed(1)}" y1="${(yT - 40 * uy).toFixed(1)}" x2="${(bx - 40 * ux).toFixed(1)}" y2="${(yB + 40 * uy).toFixed(1)}"/>
      ${arc(tx, yT, 24, 0, al, 'ar on')}${lab(tx, yT, 40, al / 2, 'α')}
      ${arc(bx, yB, 24, sec[0], sec[1], 'ar')}${lab(bx, yB, 40, (sec[0] + sec[1]) / 2, 'β')}
      <text x="14" y="${yT - 8}">g</text><text x="14" y="${yB - 8}">h</text><text x="250" y="${yT + 22}" class="sm">g ∥ h</text>`);
  },
  // Dreieck mit Beschriftung der Innenwinkel
  tri(t) {
    const A = [40, 170], B = [290, 170], C = [t.cx || 120, 38], G = [(A[0] + B[0] + C[0]) / 3, (A[1] + B[1] + C[1]) / 3];
    const ins = (V, k) => [V[0] + (G[0] - V[0]) * k, V[1] + (G[1] - V[1]) * k];
    const [a1, a2] = ins(A, .42), [b1, b2] = ins(B, .42), [c1, c2] = ins(C, .5);
    return wrap(`<polygon points="${A} ${B} ${C}" class="tri"/>
      <text x="${A[0] - 18}" y="${A[1] + 6}">A</text><text x="${B[0] + 8}" y="${B[1] + 6}">B</text><text x="${C[0] - 5}" y="${C[1] - 10}">C</text>
      <text x="${a1}" y="${a2 + 5}" text-anchor="middle">${t.A || 'α'}</text><text x="${b1}" y="${b2 + 5}" text-anchor="middle">${t.B || 'β'}</text><text x="${c1}" y="${c2 + 8}" text-anchor="middle">${t.C || 'γ'}</text>`, 200);
  },
};
}
