// Long and short vowels and the tricky sounds of Arabic, for the Long and short page (Letters › Long and
// short), Listen › Long or short, and Listen › Tricky sounds.
//
// Arabic has short vowels (a, i, u), written as small marks, and long ones (aa, ii, uu, and in Egypt ee
// and oo), written as letters, and the length is part of the word: كَتَب katab is he wrote, كاتِب kaatib
// a writer. The long vowels are held about twice as long. The pages here draw a word syllable by syllable with its long vowels
// raised; a word with exactly one long vowel goes into the ear drill, which asks where it is.
//
//   check(word)        a word's syllables, which are long, and where the long vowel is (if only one)
//   CHART              words of two and three syllables, by where their one long vowel is
//   CONTRASTS          pairs that differ only in the length of a vowel, for the page and the ear drill
//   CHANGES            sounds that are not said the way a beginner would guess, with examples
//   SOUNDS, KINDS      pairs of words one sound apart, for Listen › Tricky sounds
//
// Have a native speaker check every word here (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');

  const LIST = ['1', '2', '3', '4'];
  const ORD = { 1: 'first', 2: 'second', 3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth' };
  const LABEL = { 1: 'Long vowel 1st', 2: 'Long vowel 2nd', 3: 'Long vowel 3rd', 4: 'Long vowel 4th' };
  const SHORT = { 1: '1st', 2: '2nd', 3: '3rd', 4: '4th' };
  const TONE_NAMES = { 1: 'long-first', 2: 'long-second', 3: 'long-third', 4: 'long-fourth' };
  const TONE_HOW = { 1: 'the first syllable is the long one', 2: 'the second syllable is the long one', 3: 'the third syllable is the long one', 4: 'the fourth syllable is the long one' };
  const peak = x => `M2 13 L${x - 3} 13 L${x - 3} 3 L${x + 3} 3 L${x + 3} 13 L22 13`;
  const CONTOUR = { 1: peak(6), 2: peak(10), 3: peak(15), 4: peak(19) };

  // A word, syllable by syllable. Null for anything that is not one word.
  function check(word) {
    const w = String(word || '').replace(LANG.notLetters, '');
    if (!w || !LANG.wordRe.test(w) || /[^\u0621-\u0670\u067E\u0686\u06A4\u06AF]/.test(w)) return null;
    const parts = LANG.syllables(w);
    const n = parts.length;
    const longs = parts.map((s, i) => (s.long ? i : -1)).filter(i => i >= 0);
    const k = longs.length === 1 ? longs[0] : -1;
    const syls = parts.map(s => ({ ch: s.ch, text: s.text, tone: s.long ? 'hi' : 'lo', stressed: s.long, drop: false }));
    const tone = k >= 0 && n > 1 ? String(k + 1) : null;
    const a = { syls, tones: syls.map(s => s.tone), tone, pattern: tone, drop: k + 1, morae: n, stress: k };
    a.sound = LANG.word(w);
    const list = syls.map(s => s.text).join('·');
    a.why = n < 2
      ? `One syllable, ${parts[0].long ? 'with a long vowel' : 'with a short vowel'}: said ${a.sound}.`
      : longs.length === 0
        ? `${n} syllables (${list}), all short: said quickly, ${a.sound}.`
        : longs.length === 1
          ? `${n} syllables (${list}): the ${ORD[k + 1]}, ${syls[k].text}, is long; hold it a little. Said ${a.sound}.`
          : `${n} syllables (${list}): ${longs.map(i => syls[i].text).join(' and ')} are long. Said ${a.sound}.`;
    return a;
  }

  const W = (th, rom, en) => [th, rom || LANG.romanize(th), en];

  const CHART = {
    heads: ['2 syllables', '3 syllables'],
    cols: [
      { key: '1', label: '1st', sub: 'long first' },
      { key: '2', label: '2nd', sub: 'long second' },
      { key: '3', label: '3rd', sub: 'long third' },
    ],
    rows: {
      '2 syllables': { 1: [W('ساعة', null, 'an hour; a watch'), W('شارِع', null, 'a street')], 2: [W('كِتاب', null, 'a book'), W('جَميل', null, 'beautiful')], 3: [] },
      '3 syllables': { 1: [W('فاكْهة', null, 'fruit'), W('قاهِرة', null, 'Cairo (without il-)')], 2: [W('مَدينة', null, 'a city'), W('حَبيبي', null, 'my dear')], 3: [W('بُرْتُقان', null, 'oranges')] },
    },
  };

  // Words that differ only in the length of one vowel (or one doubled letter). The ear drill plays one and asks which.
  const CONTRASTS = [
    { key: 'katab', title: 'كَتَب, كاتِب', note: 'katab, all short: he wrote. kaatib, a long aa: a writer. Hold the long one about twice as long.', words: [W('كَتَب', null, 'he wrote'), W('كاتِب', null, 'a writer')] },
    { key: 'alam', title: 'عَلَم, عالَم', note: '3alam, a flag; 3aalam, the world.', words: [W('عَلَم', null, 'a flag'), W('عالَم', null, 'the world')] },
    { key: 'gamal', title: 'جَمَل, جَمال', note: 'gamal, a camel; gamaal, beauty.', words: [W('جَمَل', null, 'a camel'), W('جَمال', null, 'beauty')] },
    { key: 'hamam', title: 'حَمام, حَمّام', note: '7amaam, pigeons; 7ammaam, a bathroom. The shadda ّ doubles a letter: hold the m a moment longer.', words: [W('حَمام', null, 'pigeons'), W('حَمّام', null, 'a bathroom')] },
  ];

  // Sounds a beginner would guess wrong. Shown on the Long and short page, one card each.
  const CHANGES = [
    { key: 'qaf', title: 'ق is a catch in the throat', note: 'In Cairo the letter ق is not said as q but as a catch in the throat, the break in uh-oh: قَهْوة is 2ahwa, coffee; قَلْب 2alb, a heart. The guide writes it 2. In a few words from the Quran and the news it stays q.',
      words: [W('قَهْوة', null, 'coffee'), W('قَلْب', null, 'a heart'), W('دِقيقة', null, 'a minute'), W('قُلْت', null, 'I said')] },
    { key: 'gim', title: 'ج is g', note: 'Elsewhere ج is j, but Egyptians say it as a hard g, as in go: جَميل gamiil, beautiful; جِنَيْه gineeh, a pound.',
      words: [W('جَميل', null, 'beautiful'), W('جِنَيْه', null, 'a pound (money)'), W('جوز', null, 'a husband'), W('مَوْجود', null, 'here, there is')] },
    { key: 'ain', title: 'ع: the squeeze', note: 'ع is a sound English does not have: squeeze the back of the throat, as if starting to gag, and let the voice through. The guide writes it 3. Without it, words change: 3alam is a flag, 2alam pain.',
      words: [W('عَرَبي', null, 'Arabic'), W('عايِز', null, 'want'), W('مَعْلِش', null, 'never mind'), W('ساعة', null, 'an hour')] },
    { key: 'ha', title: 'ح: a breathy h from the throat', note: 'ح is an h with the throat squeezed, like breathing on glasses to clean them, hard: حَبيبي 7abiibi, my dear. The guide writes it 7. The plain h, ه, is the English h.',
      words: [W('حَبيبي', null, 'my dear'), W('صَباح', null, 'morning'), W('الحَمْدُ لِلّه', null, 'thank God'), W('أحْمَد', null, 'Ahmed')] },
    { key: 'kh', title: 'خ and غ: from the back', note: 'خ kh is the ch of Scottish loch; غ gh is the same place with the voice on, a gargled r, as in French Paris: خَلاص khalaaS, that\'s it; غالي ghaali, expensive.',
      words: [W('خَلاص', null, 'that\'s it, enough'), W('أُخْت', null, 'a sister'), W('غالي', null, 'expensive'), W('شُغْل', null, 'work')] },
    { key: 'heavy', title: 'The heavy letters', note: 'ص ض ط ظ are s, d, t, z said with the back of the tongue raised, which makes the vowels next to them darker, aa nearly like the a of father: صَباح Sabaa7, morning; طَيِّب Tayyib, OK. The guide writes them as capitals: S, D, T, Z.',
      words: [W('صَباح', null, 'morning'), W('طَيِّب', null, 'OK, fine'), W('ضَروري', null, 'necessary'), W('مَظْبوط', null, 'exactly, right')] },
    { key: 'article', title: 'il- and the sun letters', note: 'The article ال, the, is il-. Before t, d, s, sh, S, D, T, Z, z, r, n and l (the "sun letters") the l turns into that letter, and the shadda ّ on it shows it: الشّاي ish-shaay, the tea; النّيل in-niil, the Nile; but البَيْت il-beet, the house.',
      words: [W('الشّاي', null, 'the tea'), W('النّيل', null, 'the Nile'), W('البَيْت', null, 'the house'), W('القَهْوة', null, 'the coffee')] },
    { key: 'ta', title: 'ة: a, or it', note: 'ة, a round t, marks most feminine words: it is said a at the end, and it when another word follows to say whose, written ةْ here: ساعة saa3a, an hour; ساعِةْ إيدي saa3it iidi, my watch (my hand\'s hour).',
      words: [W('ساعة', null, 'an hour'), W('مَدْرَسة', null, 'a school'), W('أوضِةْ النَّوْم', null, 'the bedroom'), W('قَهْوة', null, 'coffee')] },
    { key: 'ee', title: 'ee and oo', note: 'Where other Arabic has ay and aw, Cairo has long ee and oo: بَيْت beet, a house; يَوْم yoom, a day. They are written with ي and و.',
      words: [W('بَيْت', null, 'a house'), W('يَوْم', null, 'a day'), W('فَوْق', null, 'up, above'), W('لَيْه', null, 'why')] },
    { key: 'th', title: 'ث and ذ in Egypt', note: 'The Arabic letters for the th of think and the th of this are said t or s, and d or z, in Egypt. In everyday words Egyptians even write them with ت and د: تَلاتة talaata, three; دَه da, this.',
      words: [W('تَلاتة', null, 'three'), W('كِتير', null, 'a lot'), W('دَه', null, 'this'), W('دَهَب', null, 'gold')] },
  ];

  // Pairs one sound apart, for Listen › Tricky sounds.
  const SOUNDS = [
    { key: 'haram', kind: 'throat', title: 'حَرَم or هَرَم', words: [W('حَرَم', null, 'a sanctuary'), W('هَرَم', null, 'a pyramid')] },
    { key: 'hal', kind: 'throat', title: 'حال or خال', words: [W('حال', null, 'a state, how one is'), W('خال', null, 'an uncle (mother\'s brother)')] },
    { key: 'alam', kind: 'throat', title: 'عَلَم or أَلَم', words: [W('عَلَم', null, 'a flag'), W('أَلَم', '2alam', 'pain')] },
    { key: 'ghali', kind: 'throat', title: 'غالي or عالي', words: [W('غالي', null, 'expensive; dear'), W('عالي', null, 'high')] },
    { key: 'qalb', kind: 'throat', title: 'قَلْب or كَلْب', words: [W('قَلْب', null, 'a heart'), W('كَلْب', null, 'a dog')] },
    { key: 'seef', kind: 'heavy', title: 'صَيْف or سَيْف', words: [W('صَيْف', null, 'summer'), W('سَيْف', null, 'a sword')] },
    { key: 'tiin', kind: 'heavy', title: 'طين or تين', words: [W('طين', null, 'mud'), W('تين', null, 'figs')] },
    { key: 'darb', kind: 'heavy', title: 'ضَرْب or دَرْب', words: [W('ضَرْب', null, 'hitting'), W('دَرْب', null, 'a path, an alley')] },
    { key: 'katab', kind: 'len', title: 'كَتَب or كاتِب', words: [W('كَتَب', null, 'he wrote'), W('كاتِب', null, 'a writer')] },
    { key: 'gamal', kind: 'len', title: 'جَمَل or جَمال', words: [W('جَمَل', null, 'a camel'), W('جَمال', null, 'beauty')] },
    { key: 'hamam', kind: 'double', title: 'حَمام or حَمّام', words: [W('حَمام', null, 'pigeons'), W('حَمّام', null, 'a bathroom')] },
  ];
  const KINDS = { throat: 'the throat sounds', heavy: 'heavy or light', len: 'short or long', double: 'single or double' };

  // A word with no single long syllable: what to call it instead of a pattern.
  const tagFor = a => {
    const longs = a.syls.filter(x => x.stressed).length;
    if (a.syls.length < 2) return longs ? 'Long' : 'Short';
    return longs ? `${longs} long` : 'All short';
  };
  const api = { tagFor, check, CHART, CONTRASTS, CHANGES, SOUNDS, KINDS, LIST, LABEL, SHORT, CONTOUR, TONE_NAMES, TONE_HOW, TONE_SHORT: SHORT, BY_SYLLABLE: true, SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {} };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
