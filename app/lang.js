// The language this app teaches. Everything the engine (app.js) needs to know about Arabic is here.
//
// The course teaches Egyptian Arabic (مَصْري, maSri), the Arabic of Cairo, understood across the Arab world
// from films, songs and television. It is written in Arabic letters with the vowel marks (حَرَكات) on,
// as children's books are, so the pronunciation guide can be made here from the spelling, with nothing to
// keep in step by hand. The guide uses the letters Egyptians themselves use when they type Arabic in
// English letters:
//   2 is a catch in the throat, the break in uh-oh (ء, and ق, which Cairo says this way);
//   3 is ع, a squeeze deep in the throat; 7 is ح, a strong, breathy h from the throat;
//   kh is the ch of Scottish loch (خ); gh is a gargled r, as in French Paris (غ);
//   a capital is a heavy letter, said with the back of the tongue raised, darkening the vowel: S, D, T, Z;
//   aa, ii, uu, ee, oo are long vowels, held twice as long as a, i, u; g is always hard, as in go (ج).
// Egyptian spelling rules the guide knows: ق is 2 (قَهْوة 2ahwa, coffee), ج is g, ث is s and ذ is z;
// the article ال is il-, and before the "sun letters" (with a shadda after it) it becomes that letter
// (الشّاي ish-shaay); ة is a, and it before another noun (written ةْ here). Words said otherwise are in SAID.
(function () {
  const NORM = s => String(s).normalize('NFC').replace(/\u0640/g, ''); // tatweel is only for drawing
  const FATHA = '\u064E', DAMMA = '\u064F', KASRA = '\u0650', SUKUN = '\u0652', SHADDA = '\u0651';
  const FATHATAN = '\u064B', DAMMATAN = '\u064C', KASRATAN = '\u064D', DAGGER = '\u0670';
  const MARKS = /[\u064B-\u0652\u0670]/;
  const CONS = {
    'ء': '2', 'أ': '2', 'إ': '2', 'ؤ': '2', 'ئ': '2', 'ب': 'b', 'ت': 't', 'ث': 's', 'ج': 'g', 'ح': '7',
    'خ': 'kh', 'د': 'd', 'ذ': 'z', 'ر': 'r', 'ز': 'z', 'س': 's', 'ش': 'sh', 'ص': 'S', 'ض': 'D', 'ط': 'T',
    'ظ': 'Z', 'ع': '3', 'غ': 'gh', 'ف': 'f', 'ق': '2', 'ك': 'k', 'ل': 'l', 'م': 'm', 'ن': 'n', 'ه': 'h',
    'و': 'w', 'ي': 'y', 'پ': 'p', 'چ': 'g', 'ڤ': 'v', 'گ': 'g',
  };
  const SHORT = { [FATHA]: 'a', [KASRA]: 'i', [DAMMA]: 'u', [FATHATAN]: 'an', [KASRATAN]: 'in', [DAMMATAN]: 'un' };
  // Words not said the way the spelling says, written as said (key: the word with its marks).
  const SAID = Object.fromEntries(Object.entries({
    'الله': 'allaah', 'اللّه': 'allaah', 'لِلّه': 'lillaah', 'ده': 'da', 'دِه': 'da', 'دي': 'di', 'دول': 'dool',
    'إيه': 'eeh', 'لِيه': 'leeh', 'فين': 'feen', 'إمْتى': 'imta', 'مِين': 'miin', 'عَلَيْكُم': '3aleekum',
    'السَّلامُ': 'is-salaamu', 'إنْ': 'in', 'شاءَ': 'shaa2', 'الحَمْدُ': 'il-7amdu', 'القُرْآن': 'il-qur2aan',
    'قُرْآن': 'qur2aan', 'رَمَضان': 'ramaDaan', 'أيْوَه': 'aywa', 'أيْوة': 'aywa', 'كِده': 'kida', 'كِدَه': 'kida',
    'لِسّه': 'lissa', 'أوي': 'awi', 'أَوِي': 'awi', 'اللي': 'illi', 'أواي': 'away', 'أوْحَش': 'aw7ash', 'أوْعِدَك': 'aw3idak', 'دَه': 'da', 'ودَه': 'wida',
    'ليه': 'leeh', 'بَعْدين': 'ba3deen', 'وبَعْدين': 'wiba3deen',
  }).map(([k, v]) => [NORM(k), v]));

  const isMark = c => MARKS.test(c);
  // A word as units: [{ src, rom, t }], t: 'C' consonant, 'V' vowel (long: held long), '-' the article's hyphen.
  function segments(w) {
    const ch = [...NORM(w)];
    const out = [];
    let i = 0;
    const marksAt = k => { const m = []; while (k < ch.length && isMark(ch[k])) m.push(ch[k++]); return m; };
    const V = (src, rom, long = false) => out.push({ src, rom, t: 'V', long });
    const C = (src, rom) => out.push({ src, rom, t: 'C' });
    // The article: (b-, w-, f-, k-, l-) + ال, or لِل (li + l-). A shadda on the next letter: a sun letter.
    let sun = false;
    const art = NORM(w).match(/^([وبفك][\u064E\u0650]?)?(ال)\u0652?(?![\u064B-\u0651])/) || NORM(w).match(/^(ل\u0650?)(ل)\u0652?(?=[^\u064E-\u0652])/);
    if (art && [...NORM(w)].length > [...art[0]].length + 1) {
      const pre = art[1] ? CONS[art[1][0]] || 'l' : '';
      const k = [...art[0]].length;
      const next = ch[k], nm = marksAt(k + 1);
      if (pre) C(art[1], pre);
      V(art[2].length === 2 ? 'ا' : '', 'i');
      if (nm.includes(SHADDA) && CONS[next]) {
        C(art[2].slice(-1), CONS[next]);
        out.push({ src: '', rom: '-', t: '-' });
        i = k;
        sun = true; // the sun letter itself is said once more, in the loop below
      } else {
        C(art[2].slice(-1), 'l');
        out.push({ src: '', rom: '-', t: '-' });
        i = k;
      }
    }
    // after a consonant with a short vowel: a long vowel letter makes it long
    function vowelAfter(v, k, cons) {
      const nx = ch[k], nm = marksAt(k + 1);
      const end = k + 1 + nm.length >= ch.length;
      if (v === FATHA && (nx === 'ا' || nx === 'ى') && !nm.some(m => SHORT[m] || m === SHADDA)) { V(nx + nm.join(''), 'aa', true); return k + 1 + nm.length; }
      if (v === KASRA && nx === 'ي' && !nm.some(m => SHORT[m] || m === SHADDA)) { V(nx + nm.join(''), 'ii', true); return k + 1 + nm.length; }
      if (v === DAMMA && nx === 'و' && !nm.some(m => SHORT[m] || m === SHADDA)) { V(nx + nm.join(''), 'uu', true); return k + 1 + nm.length; }
      const nn = ch[k + 1 + nm.length];
      if (v === FATHA && nx === 'ي' && !nm.some(m => SHORT[m] || m === SHADDA) && !end && nn !== 'ا') { V(nx + nm.join(''), 'ee', true); return k + 1 + nm.length; }
      if (v === FATHA && nx === 'و' && !nm.some(m => SHORT[m] || m === SHADDA) && !end && nn !== 'ا') { V(nx + nm.join(''), 'oo', true); return k + 1 + nm.length; }
      V('', SHORT[v]);
      // tanween with alef: the alef only carries it (شُكْرًا shukran)
      if (v === FATHATAN && (nx === 'ا' || nx === 'ى')) return k + 1 + nm.length;
      return k;
    }
    while (i < ch.length) {
      const c = ch[i];
      if (c === '-') { out.push({ src: '-', rom: '-', t: '-' }); i++; continue; }
      const m = marksAt(i + 1);
      const src = c + m.join('');
      const v = m.find(x => SHORT[x]);
      const dbl = m.includes(SHADDA) && !sun;
      sun = false;
      let first = !out.some(s => s.t !== '-');
      const afterArt = out.length > 0 && out[out.length - 1].t === '-' && out[out.length - 1].src === '';
      const ALEF = c === 'أ' || c === 'إ' || c === 'ا' || c === 'آ' || c === 'ٱ';
      // و as a word of its own on the front (and): wi before a letter, w before a vowel
      if (i === 0 && c === 'و' && !m.length && ch.length > 3 && CONS[ch[1]] && !'اوي'.includes(ch[1])) {
        C(c, 'w'); i++;
        if (!(ch[1] === 'أ' || ch[1] === 'إ' || ch[1] === 'ا' || ch[1] === 'آ')) V('', 'i');
        continue;
      }
      // after the article or a one-letter word on the front (bi-, li-, wi-), a word's first vowel has no catch
      const onFront = out.length && out[0].t === 'C' && out[0].src.length && i === [...out[0].src].length && 'وبلفك'.includes(out[0].src[0]) && out.filter(s => s.t !== '-').length <= 2 && ch.length - i > 2;
      if (ALEF && onFront && !m.length && (c === 'ا' || c === 'إ') && out[out.length - 1].rom === 'i') {
        out[out.length - 1].src += c; i++; continue; // بِاسْم bism, لِاتْنين litneen
      }
      if (ALEF && (afterArt || onFront)) {
        first = true;
        if (onFront && out[out.length - 1].t === 'V') { const pv = out.pop(); out[out.length - 1].src += pv.src; } // وَأنا wana
      }
      if (afterArt && c === 'ا' && !m.length) { i = vowelAfter(KASRA, i + 1, null); out[out.length - 1].src = c + out[out.length - 1].src; continue; }
      // vowels at the start: أ a, إ i, أُ u, آ aa (the catch at the start of a word is not written)
      if (first && (c === 'أ' || c === 'إ' || c === 'ا' || c === 'آ' || c === 'ٱ')) {
        if (c === 'آ') { V(src, 'aa', true); i += 1 + m.length; continue; }
        const vv = v || (c === 'إ' ? KASRA : FATHA);
        i = vowelAfter(vv, i + 1 + m.length, null);
        out[out.length - 1].src = src + out[out.length - 1].src;
        continue;
      }
      if (c === 'آ') { C(c, '2'); V('', 'aa', true); i++; continue; }
      if (c === 'ا' && !m.length && i === ch.length - 1 && out.length && out[out.length - 1].rom === 'uu') { out[out.length - 1].src += c; i++; continue; } // عاشوا 3aashu
      if (c === 'ا' || c === 'ى') { V(src, c === 'ى' ? 'a' : 'aa', c === 'ا'); i += 1 + m.length; continue; }
      if (c === 'ة') {
        if (m.includes(SUKUN) || m.includes(KASRA)) {
          const p = out[out.length - 1];
          if (!(p && p.t === 'V' && !p.long)) V('', 'i');
          C(src, 't');
        } else C(src, '');
        i += 1 + m.length; continue;
      }
      const r = CONS[c];
      if (r == null) { i += 1 + m.length; continue; }
      // ه at the end after a letter with no vowel: a (كِده kida, بَرّه barra)
      if (c === 'ه' && !m.length && i === ch.length - 1 && out.length > 1 && out[out.length - 1].t === 'C') { V(c, 'a'); i++; continue; }
      // ه at the end after u (him, it): not said (إنُّه innu)
      if (c === 'ه' && !m.length && i === ch.length - 1 && out.length && out[out.length - 1].rom === 'u') { out[out.length - 1].src += c; i++; continue; }
      C(src, dbl ? r + r : r);
      i += 1 + m.length;
      if (v) i = vowelAfter(v, i, out[out.length - 1]);
      else if ((c === 'أ' || c === 'إ') && !m.length && i < ch.length) i = vowelAfter(c === 'أ' ? FATHA : KASRA, i, null); // مِتْأخَّر mit2akhkhar
      else if (m.includes(DAGGER)) V('', 'aa', true);
      else if (!m.includes(SUKUN)) {
        // no mark at all: a long vowel letter after it is long (كتاب, كبير, يوم)
        const nx = ch[i], nm = marksAt(i + 1);
        if (nx === 'ا' && !nm.some(x => SHORT[x])) { V(nx + nm.join(''), 'aa', true); i += 1 + nm.length; }
        else if (nx === 'ي' && !nm.some(x => SHORT[x] || x === SHADDA)) { V(nx + nm.join(''), 'ii', true); i += 1 + nm.length; }
        else if (nx === 'و' && !nm.some(x => SHORT[x] || x === SHADDA) && (i + 1 + nm.length < ch.length || out.length > 1)) { V(nx + nm.join(''), 'uu', true); i += 1 + nm.length; }
      }
    }
    // ة after a vowel: a (the letter itself is not said)
    const last = out[out.length - 1];
    if (last && last.t === 'C' && last.rom === '' && /ة/.test(last.src)) {
      const prev = out[out.length - 2];
      if (!prev || prev.t !== 'V') { last.t = 'V'; last.rom = 'a'; }
      else if (prev.rom === 'a' || prev.rom === 'aa') { prev.src += last.src; out.pop(); if (prev.rom === 'aa') { prev.rom = 'aa'; } }
      else { last.t = 'V'; last.rom = 'a'; }
    }
    // a long vowel at the very end is said short: أنا ana, عَرَبي 3arabi
    const end = out[out.length - 1];
    if (end && end.t === 'V' && end.long && out.length > 1 && !/^.$/.test(end.rom)) { end.rom = end.rom[0]; end.long = false; }
    // a short vowel letter on a letter written with a vowel mark before a vowel: nothing more to do
    return out;
  }

  // One word in the guide's letters.
  function word(w) {
    const key = NORM(w);
    if (SAID[key] != null) return SAID[key];
    if (SAID[key.replace(/[\u064B-\u0652\u0670]/g, '')] != null && !/[\u064B-\u0652]/.test(key)) return SAID[key.replace(/[\u064B-\u0652\u0670]/g, '')];
    return segments(key).map(s => s.rom).join('').replace(/^-|-$/g, '');
  }

  // Syllables of a word as said: [{ ch, text, long }] (ch in Arabic letters, text in the guide); long marks a
  // long vowel (aa, ii, uu, ee, oo).
  function syllables(w) {
    const seg = [];
    // a doubled letter closes one syllable and opens the next: 7at·ta
    for (const s of segments(w)) {
      if (s.t === '-' || !(s.rom || s.src)) continue;
      const h = s.rom.length / 2;
      if (s.t === 'C' && s.rom.length > 1 && s.rom.length % 2 === 0 && s.rom.slice(0, h) === s.rom.slice(h)) {
        seg.push({ src: '', rom: s.rom.slice(0, h), t: 'C' }, { src: s.src, rom: s.rom.slice(h), t: 'C' });
      } else seg.push(s);
    }
    const vi = seg.map((s, i) => (s.t === 'V' ? i : -1)).filter(i => i >= 0);
    if (!vi.length || SAID[NORM(w)] != null) return [{ ch: NORM(w), text: word(w), long: /aa|ii|uu|ee|oo/.test(word(w)) }];
    const groups = vi.map(() => []);
    let k = 0;
    seg.forEach((s, i) => {
      if (s.t === 'V') { groups[k].push(s); k++; return; }
      const nextV = vi.find(v => v > i);
      if (nextV == null) { groups[groups.length - 1].push(s); return; }
      const prevV = [...vi].reverse().find(v => v < i);
      if (prevV == null) { groups[k].push(s); return; }
      const run = nextV - prevV - 1, pos = i - prevV;
      if (pos === run) groups[k].push(s); else groups[k - 1].push(s);
    });
    // the letters of each syllable, in written order (a vowel mark comes with its letter)
    const res = groups.map(g => {
      const v = g.find(s => s.t === 'V');
      return { ch: g.map(s => s.src).join(''), text: g.map(s => s.rom).join(''), long: !!v && !!v.long };
    });
    return res.filter(s => s.ch || s.text);
  }

  const LETTER = '\u0621-\u063A\u0641-\u0652\u0670\u0671\u067E\u0686\u06A4\u06AF';
  const WORD = new RegExp(`[${LETTER}]+(?:-[${LETTER}]+)*`, 'g');
  const CONSONANT = new RegExp('[\u0621-\u063A\u0641-\u064A\u067E\u0686\u06A4\u06AF]');

  const api = {
    code: 'ar',
    bcp47: 'ar-EG',
    name: 'Arabic',
    dir: 'rtl',
    // The two people in every conversation (Microsoft's voices Shakir and Salma, until native
    // recordings replace them).
    speakers: { male: 'Karim', female: 'Mona' },
    testPhrase: 'أهْلًا! إزَّيَّك؟',
    // Anything that is not part of a word: Arabic letters and vowel marks are, and a hyphen inside a word.
    notLetters: new RegExp(`[^${LETTER}-]`, 'g'),
    wordRe: new RegExp(`[${LETTER}]`),
    romUnit: /[^\s—–]+/g,
    // Letters › Read: with the vowel marks first; once a phrase has been read right for a week, without
    // them, the way Arabic is really printed.
    plainReading: true,
    stripPoints: s => NORM(s).replace(/[\u064B-\u0652\u0670]/g, ''),
    combining: /[\u064B-\u0652\u0670]/,
    // Speech recognition: compare without vowel marks, hamza seats, punctuation or spaces.
    speechNorm: s => NORM(s).replace(/[\u064B-\u0652\u0670]/g, '').replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي')
      .replace(/[\s.,!?…'"“”:;()—–،؟؛-]/g, ''),
    syncUrl: 'https://learn-arabic-sync.businessempire767.workers.dev',

    // Letters › Sounds: which characters of `text` are the letter of the card `it` (one true / false per
    // character). A card's th lists its forms, separated by spaces (ء أ إ: the hamza and its seats).
    part(it, text) {
      const t = [...NORM(text)], marks = new Array(t.length).fill(false);
      const forms = (it.marks || NORM(it.th).replace(/[\u25CC\u0640]/g, '').split(/\s+/)).filter(Boolean).map(f => [...NORM(f)]);
      for (const f of forms) for (let i = 0; i + f.length <= t.length; i++) {
        if (f.every((c, j) => t[i + j] === c)) {
          for (let j = 0; j < f.length; j++) marks[i + j] = true;
          // a letter's card lights its vowel marks too
          if (f.length === 1 && CONSONANT.test(f[0])) for (let j = i + 1; j < t.length && MARKS.test(t[j]); j++) marks[j] = true;
        }
      }
      return marks;
    },

    // The Letters tab: the Arabic script.
    letters: {
      tab: 'Letters',
      kinds: { letter: 'letter', vowel: 'vowel mark', long: 'long vowel', sign: 'sign', join: 'letter group', heavy: 'letter', throat: 'letter' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which ${k} makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} letters and signs, a few new ones each round`,
      spoken: false,
      today: 'Five minutes on the Arabic letters.',
    },

    // The pronunciation guide: one unit per word.
    romanize(text) {
      return NORM(text).replace(WORD, word).replace(/([aeiou]) i([a-zA-Z]{1,2})-/g, '$1 $2-').replace(/،/g, ',').replace(/؟/g, '?').replace(/؛/g, ';').replace(/[“”«»]/g, '"');
    },
    // The key of a word's own recording and meaning: the word itself, with its vowel marks.
    wordKey(text, from, to) {
      return NORM(text.slice(from, to)).replace(api.notLetters, '').replace(/^-+|-+$/g, '');
    },
    syllables,
    word,
    segments,
    SAID,

    // A man's and a woman's forms: {m|f} for the speaker (أنا {تَعْبان|تَعْبانة}), {>m|f} for the person
    // spoken to (إزَّيَّ{>ك|كِ}).
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
