// The Arabic script, for the Letters tab. It is written right to left, and most letters join the next
// one, so a letter has up to four shapes: on its own, at the start of a word, in the middle, at the end
// (ب بـ ـبـ ـب). Six letters (ا د ذ ر ز و) never join the letter after them. Only consonants and long
// vowels are letters; the short vowels are small marks above and below (the حَرَكات), and everyday
// writing leaves them out: you are expected to know the word. This course writes every mark, and the
// Letters › Read page shows words without them after a week.
//
// Each item is one letter, mark or sign.
//   th      – the letter, shown big on screen; its shapes are separated by a space
//   name    – what the Arabic voice says for it (its Egyptian name)
//   rom     – the name in the guide's letters (from app/lang.js)
//   kind    – 'letter', 'long' (a letter that is also a long vowel), 'throat', 'heavy', 'vowel' (a mark),
//             'sign' or 'join'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – a word with it {th, en}
// Every example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th.split(' ')[0], th, name, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, en });

  window.LETTERS = {
    groups: [
      {
        key: 'letters1', title: 'Letters 1 · ا ب ت ث ن ي',
        items: [
          S('long', 'ا ـا', 'ألِف', 'aa', 'Alif, a straight line, is the long vowel aa, as in father. It never joins the letter after it. At the start of a word it only carries a vowel', ex('باب', 'a door')),
          S('letter', 'ب بـ ـبـ ـب', 'با', 'b', 'Ba, a dish with one dot below, is b', ex('بَيْت', 'a house')),
          S('letter', 'ت تـ ـتـ ـت', 'تا', 't', 'Ta has two dots above. It is t', ex('تَمام', 'great, fine')),
          S('letter', 'ث ثـ ـثـ ـث', 'ثا', 's or t', 'Tha has three dots, th as in think in Standard Arabic. Egyptians say it t in everyday words and s in learned ones: تَلاتة, three', ex('تَلاتة', 'three')),
          S('letter', 'ن نـ ـنـ ـن', 'نون', 'n', 'Nun, a deeper dish with one dot above, is n', ex('نُصّ', 'a half')),
          S('long', 'ي يـ ـيـ ـي', 'يا', 'y, ii, ee', 'Ya, two dots below, is y as a consonant, and the long vowel ii, as in machine. After an a it is ee, as in they', ex('فين', 'where?')),
        ],
      },
      {
        key: 'letters2', title: 'Letters 2 · ج ح خ د ذ ر ز',
        items: [
          S('letter', 'ج جـ ـجـ ـج', 'جيم', 'g', 'Gim is g, as in go: that is the mark of Cairo. Most other Arabs say it j', ex('جَميل', 'beautiful')),
          S('throat', 'ح حـ ـحـ ـح', 'حا', '7', 'Ha with no dot is the guide\'s 7: a strong, breathy h from deep in the throat, as if you were fogging up a mirror', ex('حِلْو', 'nice, sweet')),
          S('throat', 'خ خـ ـخـ ـخ', 'خا', 'kh', 'Kha, one dot above, is kh, the rasp of Scottish loch or German Bach', ex('خَلاص', "that's it")),
          S('letter', 'د ـد', 'دال', 'd', 'Dal is d. It never joins the letter after it', ex('دِلْوَقْتي', 'now')),
          S('letter', 'ذ ـذ', 'ذال', 'z or d', 'Dhal, with a dot, is th as in this in Standard Arabic. Egyptians say it d or z', ex('هَذا', 'this (Standard Arabic)')),
          S('letter', 'ر ـر', 'را', 'r', 'Ra is a tapped r, as in Spanish pero. It sits below the line and never joins forward', ex('رايِح', 'going')),
          S('letter', 'ز ـز', 'زاي', 'z', 'Zay is ra with a dot: z', ex('زَيّ', 'like')),
        ],
      },
      {
        key: 'letters3', title: 'Letters 3 · س ش ص ض ط ظ',
        items: [
          S('letter', 'س سـ ـسـ ـس', 'سين', 's', 'Sin, three little teeth, is s', ex('ساعة', 'an hour')),
          S('letter', 'ش شـ ـشـ ـش', 'شين', 'sh', 'Shin, the teeth with three dots, is sh', ex('شاي', 'tea')),
          S('heavy', 'ص صـ ـصـ ـص', 'صاد', 'S', 'Sad is a heavy S: say s with the back of the tongue raised and the lips a little round. The vowels around it go dark: صَباح, morning', ex('صَباح', 'morning')),
          S('heavy', 'ض ضـ ـضـ ـض', 'ضاد', 'D', 'Dad is a heavy D. Arabic is called the language of Dad, because no other language has it', ex('أبْيَض', 'white')),
          S('heavy', 'ط طـ ـطـ ـط', 'طا', 'T', 'Ta with a tall stroke is a heavy T', ex('طَيِّب', 'fine, OK; kind')),
          S('heavy', 'ظ ظـ ـظـ ـظ', 'ظا', 'Z', 'Za, with a dot, is a heavy Z in Egypt (th as in this, made heavy, in Standard Arabic)', ex('بِالظَّبْط', 'exactly')),
        ],
      },
      {
        key: 'letters4', title: 'Letters 4 · ع غ ف ق ك',
        items: [
          S('throat', 'ع عـ ـعـ ـع', 'عين', '3', 'Ayn is the guide\'s 3: squeeze the throat, as if you were about to gag, and let the voice through. Hard at first; it comes with listening', ex('عَرَبي', 'Arabic')),
          S('throat', 'غ غـ ـغـ ـغ', 'غين', 'gh', 'Ghayn, with a dot, is gh: a gargled r, like the French r', ex('غالي', 'expensive')),
          S('letter', 'ف فـ ـفـ ـف', 'فا', 'f', 'Fa, one dot above a little loop, is f', ex('فول', 'fava beans')),
          S('letter', 'ق قـ ـقـ ـق', 'قاف', '2 or q', 'Qaf, two dots above a deeper loop, is q, from the very back of the mouth, in Standard Arabic. Cairo says it as a catch in the throat, the guide\'s 2: قَهْوة, 2ahwa, coffee', ex('قَهْوة', 'coffee')),
          S('letter', 'ك كـ ـكـ ـك', 'كاف', 'k', 'Kaf is k. Its shape changes most: tall on its own and at the end, with a little hamza-like stroke inside', ex('كْوَيِّس', 'good, well')),
        ],
      },
      {
        key: 'letters5', title: 'Letters 5 · ل م ه و',
        items: [
          S('letter', 'ل لـ ـلـ ـل', 'لام', 'l', 'Lam is l, a tall hook', ex('لَيْه', 'why?')),
          S('letter', 'م مـ ـمـ ـم', 'ميم', 'm', 'Mim, a little round head, is m', ex('مَيَّة', 'water')),
          S('letter', 'ه هـ ـهـ ـه', 'ها', 'h', 'Ha is a light h, as in hello. It changes its shape the most of all', ex('هِنا', 'here')),
          S('long', 'و ـو', 'واو', 'w, uu, oo', 'Waw is w as a consonant, and the long vowel uu, as in food. After an a it is oo, as in boat. It never joins forward. On its own in front of a word it means and', ex('يَوْم', 'a day')),
        ],
      },
      {
        key: 'marks', title: 'Letters 6 · The vowel marks',
        items: [
          S('vowel', 'بَ', 'فَتْحة', 'a', 'Fatha, a small stroke above the letter, is a short a', ex('أنا', 'I')),
          S('vowel', 'بِ', 'كَسْرة', 'i', 'Kasra, a stroke below the letter, is a short i', ex('مِن', 'from')),
          S('vowel', 'بُ', 'ضَمّة', 'u', 'Damma, a little waw above the letter, is a short u', ex('بُكْرة', 'tomorrow')),
          S('vowel', 'بْ', 'سُكون', 'no vowel', 'Sukun, a small ring above the letter, means no vowel after it', ex('شُكْرًا', 'thank you')),
          S('vowel', 'بّ', 'شَدّة', 'double', 'Shadda, a small w above the letter, doubles it: hold it a moment longer. حَتّى, 7atta', ex('سُكَّر', 'sugar')),
          S('vowel', 'بًا', 'تَنْوين', 'an', 'Two strokes, tanwin, add n: -an, -in, -un. You see -an most, on a word ending in alif: شُكْرًا, shukran', ex('أهْلًا', 'hi, welcome')),
        ],
      },
      {
        key: 'signs', title: 'Letters 7 · Hamza, ta marbuta and other signs',
        items: [
          S('sign', 'ء أ إ ؤ ئ', 'هَمْزة', '2', 'Hamza, a little curl, is the catch in the throat in uh-oh: the guide\'s 2. It sits on its own, or on an alif, a waw or a ya. At the start of a word, أ is a and إ is i', ex('سُؤال', 'a question')),
          S('sign', 'آ', 'ألِف مَدّة', 'aa', 'Alif madda, an alif with a wave on top, is a long aa at the start of a word', ex('آسِف', 'sorry')),
          S('sign', 'ة ـة', 'تا مَرْبوطة', 'a', 'Ta marbuta, a ha with two dots, ends most words for women and things that are she: it is a. Before another noun it is said t: ساعِةْ, saa3it, the watch of', ex('سَنة', 'a year')),
          S('sign', 'ى ـى', 'ألِف مَقْصورة', 'a', 'Alif maqsura, a ya with no dots, is a at the end of a word', ex('عَلى', 'on')),
          S('join', 'لا', 'لام ألِف', 'la', 'Lam and alif together make this one shape, لا: la. On its own it means no (in Egypt: لأ, la2)', ex('لازِم', 'must')),
          S('join', 'ال', 'ألِف لام', 'il-', 'Al, the, joined to the word after it: il-. Before the sun letters (t, d, r, z, s, sh, S, D, T, Z, n, and Cairo\'s g) the l becomes that letter, and a shadda shows it: الشّاي, ish-shaay, the tea', ex('الشّاي', 'the tea')),
        ],
      },
    ],
  };

  // The names and the examples in the guide's letters come from app/lang.js.
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
