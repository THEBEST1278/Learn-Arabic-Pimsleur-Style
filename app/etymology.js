// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
// Arabic builds its words on roots: three consonants that carry a meaning, poured into patterns of vowels.
// ك ت ب (k-t-b) is writing: كَتَب, he wrote; كِتاب, a book; مَكْتَب, a desk, an office (ma-, the place of);
// مَكْتَبة, a library or bookshop. Once you can see the root, a new word is half learned.
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Arabic or source word, guide, meaning of the piece on its own]
//          (guide: null, from app/lang.js at the end of this file)
//   note:  optional; the story behind it, or other words built the same way
// The keys are the words as they appear in the course, with their vowel marks.
// Every entry should be checked by a native speaker (docs/REVIEW.md).
window.ETYMOLOGY = {
  'مَكْتَب': { en: 'an office, a desk', parts: [['مَ', 'ma', 'the place of'], ['ك ت ب', 'k-t-b', 'writing']], note: 'The place where you write. The same root gives كِتاب, a book, and مَكْتَبة, a library or bookshop.' },
  'المَطْبَخ': { en: 'the kitchen', parts: [['مَ', 'ma', 'the place of'], ['ط ب خ', 'T-b-kh', 'cooking']], note: 'The cooking place. بِتُطْبُخ, she is cooking, and طَبيخ, cooked food, have the same root.' },
  'المَتْحَف': { en: 'the museum', parts: [['مَ', 'ma', 'the place of'], ['تُحْفة', null, 'a masterpiece, a treasure']], note: 'The place of treasures. تُحْفة! is also what you say about anything wonderful: amazing!' },
  'مُسْتَشْفى': { en: 'a hospital', parts: [['مُسْتَ', 'musta', 'the place where you seek'], ['ش ف ي', 'sh-f-y', 'healing']], note: 'Where you go to be healed. بِالهَنا والشِّفا, with pleasure and healing: enjoy your meal.' },
  'مُدَرِّس': { en: 'a teacher (man)', parts: [['مُ', 'mu', 'the one who'], ['د ر س', 'd-r-s', 'studying (doubled: making others study)']], note: 'A woman teacher: مُدَرِّسة. A school: مَدْرَسة, the place of studying. Doubling the middle letter often means making someone do it.' },
  'سَلام': { en: 'peace; hello', parts: [['س ل م', 's-l-m', 'peace, being safe and whole']], note: 'The same root as السَّلامُ عَلَيْكُم, peace be upon you; مَعَ السَّلامة, (go) with safety: goodbye; سَلامْتَك, your safety: get well; and إسْلام, Islam: giving yourself up in peace.' },
  'شُكْرًا': { en: 'thank you', parts: [['ش ك ر', 'sh-k-r', 'thanking'], ['-an', 'an', '(as a thanks)']], note: 'Thanks (I give you). مُتْشَكِّر, I am thankful, is just as common in Egypt.' },
  'مَبْروك': { en: 'congratulations!', parts: [['ma-…-uu', 'ma-…-uu', 'made, blessed'], ['ب ر ك', 'b-r-k', 'blessing']], note: 'Blessed! The answer: الله يِبارِك فيك, God bless you, from the same root.' },
  'النَّهارْده': { en: 'today', parts: [['النَّهار', 'in-nahaar', 'the day, daytime'], ['دَه', 'da', 'this']], note: 'This day: النَّهار دَه, run together. Standard Arabic says اليَوْم.' },
  'دِلْوَقْتي': { en: 'now', parts: [['دي', 'di', 'this'], ['الوَقْت', 'il-wa2t', 'the time']], note: 'This time: دي الوَقْت, run together. Only in Egypt; other Arabs say هَلَّق, هَلْأ, دابا or الآن.' },
  'إزَّيَّك': { en: 'how are you?', parts: [['إزّاي', 'izzaay', 'how'], ['-ak', 'ak', 'you']], note: 'How you? إزّاي, how, comes from old Arabic إيش زَيّ, what like?' },
  'عايِز': { en: 'wanting, I want (man)', parts: [['ع و ز', '3-w-z', 'needing, lacking']], note: 'Lacking, needing: so, wanting. A woman says عايْزة. Standard Arabic says أُريد.' },
  'إيه': { en: 'what?', parts: [['إيش', 'eesh', 'old Arabic: what thing? (أيّ شَيْء)']], note: 'Which thing? worn down over centuries to إيه. In the Levant it is شو, in Morocco آش.' },
  'خَلاص': { en: "that's it; done; enough; OK then", parts: [['خ ل ص', 'kh-l-S', 'being finished, being free']], note: 'Finished. Also بَخَلَّص, I finish. In Egypt you will hear it a hundred times a day.' },
  'مَعْلِش': { en: "never mind; sorry; it's OK", parts: [['ما', 'ma', 'not'], ['عَلَيْه', '3aleeh', 'on it'], ['شَيْء', 'shee2', 'a thing']], note: 'Nothing is on it: no harm done. The one word for small mishaps, apologies and comfort.' },
  'يَلّا': { en: "come on! let's go!", parts: [['يا', 'ya', 'oh'], ['الله', 'allaah', 'God']], note: 'Oh God!: said to get moving. People all over the world have picked it up.' },
  'الموبايْل': { en: 'the mobile phone', parts: [['mobile', 'muubaayl', 'English']], note: 'Egyptian borrows freely: الكُمْبْيوتَر, البَنْك, التّاكْسي, الأوتوبيس. Standard Arabic would say الهاتِف المَحْمول, the carried phone.' },
  'أوضة': { en: 'a room', parts: [['oda', 'ooDa', 'Turkish: a room']], note: 'From four centuries of Ottoman rule. Turkish also gave Egyptian Arabic أبْلة, elder sister, and the -gi of words for trades.' },
  'تَرابيزة': { en: 'a table', parts: [['trapeza', 'taraabiiza', 'Greek: a table']], note: 'A Greek word, through Italian. Egypt has always been a crossroads: Greek, Coptic, Turkish, Italian, French and English all left words behind.' },
  'بِتاعي': { en: 'mine', parts: [['ب ت ع', 'b-t-3', 'belonging (Egyptian)'], ['-i', 'i', 'my, me']], note: 'Egyptians say the X بِتاعي, the X of mine: الشَّنْطة بِتاعْتي, my bag. A she-word takes بِتاعْتي.' },
  'سَلامْتَك': { en: 'get well soon!', parts: [['سَلامة', null, 'safety, being whole'], ['-ak', 'ak', 'your']], note: 'Your safety. The answer: الله يِسَلِّمَك, God keep you safe.' },
};

// Word families: one root, many words. Shown on the Words page.
window.ROOTS = [
  { root: 'ك ت ب', en: 'writing', words: [['كَتَب', null, 'he wrote'], ['كِتاب', null, 'a book'], ['مَكْتَب', null, 'an office, a desk: the place of writing'], ['مَكْتَبة', null, 'a library, a bookshop']] },
  { root: 'د ر س', en: 'studying', words: [['دَرَس', null, 'he studied'], ['مَدْرَسة', null, 'a school: the place of studying'], ['مُدَرِّس', null, 'a teacher: one who makes you study'], ['دَرْس', null, 'a lesson']] },
  { root: 'س ل م', en: 'peace, being safe and whole', words: [['سَلام', null, 'peace; hello'], ['مَعَ السَّلامة', null, 'goodbye: with safety'], ['سَلامْتَك', null, 'get well: your safety'], ['إسْلام', null, 'Islam: giving yourself up (in peace)']] },
  { root: 'ش غ ل', en: 'work, being busy', words: [['شُغْل', null, 'work, a job'], ['بَشْتَغَل', null, 'I work'], ['مَشْغول', null, 'busy: made busy'], ['شَغّال', null, 'working, switched on']] },
  { root: 'ع ر ف', en: 'knowing', words: [['عارِف', null, 'knowing, I know'], ['مَعْرَفْش', null, "I don't know"], ['مَعْروف', null, 'known; a favour'], ['تِعْرَف', null, 'you know']] },
  { root: 'ف ه م', en: 'understanding', words: [['فاهِم', null, 'understanding, I understand'], ['فَهِمْت', null, 'I understood'], ['مَفْهوم', null, 'understood, clear']] },
  { root: 'ح ب ب', en: 'love', words: [['بَحِبّ', null, 'I love, I like'], ['حَبيبي', null, 'my love, my dear'], ['حُبّ', null, 'love'], ['مَحْبوب', null, 'loved, popular']] },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0]);
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
