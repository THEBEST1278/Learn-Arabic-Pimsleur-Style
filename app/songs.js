// Songs for the Song tab. Only words that are free to use: a chant written for this app, two folk songs
// sung by Egyptian children (traditional), and the chorus and first verse of Egypt's anthem "Biladi"
// (music Sayed Darwish, died 1923; words Mohamed Younis el-Qadi, died 1969; published 1923). (A modern song
// needs its writer's permission; one without it can still be "words only", with sections: [], teaching its
// vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Arabic), en (meaning), gloss: [English, Arabic] pairs in English order, so
//             the meaning lights up word by word. rom (pronunciation guide) comes from app/lang.js.
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
window.SONGS = [
  {
    id: 'throat',
    title: 'عين، حا، ها',
    titleEn: 'The throat sounds chant',
    artist: 'A chant · written for this app',
    source: '',
    video: '',
    about: 'Three sounds English does not have, all made in the throat: ع (3), a squeeze deep in the throat; ح (7), a breathy h, like fogging a mirror; and خ (kh), the rasp of Scottish loch. Say each pair and listen for the difference.',
    sections: [
      { name: 'Chant', lines: [
        { th: 'عَمَل، أمَل', en: 'work, hope', gloss: [['work', 'عَمَل'], ['hope', 'أمَل']] },
        { th: 'حَرّ، هَرّ', en: 'heat, he ran off', gloss: [['heat', 'حَرّ'], ['he ran off', 'هَرّ']] },
        { th: 'خال، حال', en: 'an uncle, a state', gloss: [['an uncle', 'خال'], ['a state', 'حال']] },
        { th: 'قَلْب، كَلْب', en: 'a heart, a dog', gloss: [['a heart', 'قَلْب'], ['a dog', 'كَلْب']] },
        { th: 'عين، حا، ها!', en: 'ain, ha, ha!', gloss: [['ain', 'عين'], ['ha', 'حا'], ['ha', 'ها']] },
      ] },
    ],
    words: [
      { id: 'song-work', en: 'work, doing', th: 'عَمَل' },
      { id: 'song-hope', en: 'hope', th: 'أمَل' },
      { id: 'song-heart', en: 'a heart', th: 'قَلْب' },
    ],
    more: [
      { id: 'song-dog', en: 'a dog', th: 'كَلْب' },
      { id: 'song-uncle', en: "an uncle (mother's brother)", th: 'خال' },
    ],
  },
  {
    id: 'tree',
    title: 'يا طالِع الشَّجَرة',
    titleEn: 'You, climbing the tree',
    artist: 'A children\'s song · traditional',
    source: '',
    video: '',
    about: 'A rhyme every Egyptian child knows, sung to a friend up a tree: bring me down a cow, to milk and give me a drink with the china spoon. But the spoon breaks…',
    sections: [
      { name: 'Song', lines: [
        { th: 'يا طالِع الشَّجَرة', en: 'you, climbing the tree', gloss: [['you', 'يا'], ['climbing', 'طالِع'], ['the tree', 'الشَّجَرة']] },
        { th: 'هاتْلي مَعاك بَقَرة', en: 'bring me a cow with you', gloss: [['bring me', 'هاتْلي'], ['a cow', 'بَقَرة'], ['with you', 'مَعاك']] },
        { th: 'تِحْلِب وِتِسْقيني', en: 'to milk it and give me a drink', gloss: [['to milk it', 'تِحْلِب'], ['and give me a drink', 'وِتِسْقيني']] },
        { th: 'بِالمَعْلَقة الصّيني', en: 'with the china spoon', gloss: [['with the spoon', 'بِالمَعْلَقة'], ['china', 'الصّيني']] },
        { th: 'والمَعْلَقة اِنْكَسَرِت', en: 'and the spoon broke', gloss: [['and the spoon', 'والمَعْلَقة'], ['broke', 'اِنْكَسَرِت']] },
        { th: 'يا مين يِداويني', en: 'oh, who will make me better?', gloss: [['oh', 'يا'], ['who', 'مين'], ['will make me better', 'يِداويني']] },
      ] },
    ],
    words: [
      { id: 'song-tree', en: 'the tree', th: 'الشَّجَرة' },
      { id: 'song-cow', en: 'a cow', th: 'بَقَرة' },
      { id: 'song-spoon', en: 'the spoon', th: 'المَعْلَقة' },
    ],
    more: [
      { id: 'song-bring-me', en: 'bring me!', th: 'هاتْلي' },
      { id: 'song-with-you', en: 'with you', th: 'مَعاك' },
    ],
  },
  {
    id: 'halo',
    title: 'حالو يا حالو',
    titleEn: 'Halo ya halo (a Ramadan song)',
    artist: 'A Ramadan song · traditional',
    source: '',
    video: '',
    about: 'In Ramadan, children go from door to door with their lanterns (فانوس), singing this and asking for a little money or sweets.',
    sections: [
      { name: 'Song', lines: [
        { th: 'حالو يا حالو', en: 'halo, oh halo', gloss: [['halo', 'حالو'], ['oh', 'يا'], ['halo', 'حالو']] },
        { th: 'رَمَضان كَريم يا حالو', en: 'Ramadan is generous, oh halo', gloss: [['Ramadan', 'رَمَضان'], ['is generous', 'كَريم'], ['oh', 'يا'], ['halo', 'حالو']] },
        { th: 'فُكّ الكيس وِادّينا بَقْشيش', en: 'open the purse and give us a tip', gloss: [['open', 'فُكّ'], ['the purse', 'الكيس'], ['and give us', 'وِادّينا'], ['a tip', 'بَقْشيش']] },
        { th: 'يا نِروح ما نْجيش يا حالو', en: "or we'll go and won't come back, oh halo", gloss: [['or', 'يا'], ["we'll go", 'نِروح'], ["and won't come back", 'ما نْجيش'], ['oh', 'يا'], ['halo', 'حالو']] },
      ] },
    ],
    words: [
      { id: 'song-generous', en: 'generous', th: 'كَريم' },
      { id: 'song-tip', en: 'a tip', th: 'بَقْشيش' },
      { id: 'song-lantern', en: 'a Ramadan lantern', th: 'فانوس' },
    ],
    more: [
      { id: 'song-purse', en: 'a bag, a purse', th: 'الكيس' },
    ],
  },
  {
    id: 'biladi',
    title: 'بِلادي، بِلادي، بِلادي',
    titleEn: 'My country (the anthem of Egypt)',
    artist: 'Sayed Darwish · Mohamed Younis el-Qadi · 1923',
    source: '',
    video: '',
    about: "Egypt's national anthem, from a 1919 song by Sayed Darwish. The words are in Standard Arabic, the language of songs and speeches, so they sound grander than everyday Egyptian: لَكِ (laki), to you, where Cairo says لِيكي (liiki).",
    sections: [
      { name: 'Chorus', lines: [
        { th: 'بِلادي، بِلادي، بِلادي', en: 'my country, my country, my country', gloss: [['my country', 'بِلادي'], ['my country', 'بِلادي'], ['my country', 'بِلادي']] },
        { th: 'لَكِ حُبّي وَفُؤادي', en: 'to you, my love and my heart', gloss: [['to you', 'لَكِ'], ['my love', 'حُبّي'], ['and my heart', 'وَفُؤادي']] },
      ] },
      { name: 'Verse', lines: [
        { th: 'مِصْرُ يا أُمَّ البِلاد', en: 'Egypt, mother of all lands', gloss: [['Egypt', 'مِصْرُ'], ['mother', 'أُمَّ'], ['of all lands', 'البِلاد']] },
        { th: 'أنْتِ غايَتي وَالمُراد', en: 'you are my aim and my wish', gloss: [['you are', 'أنْتِ'], ['my aim', 'غايَتي'], ['and my wish', 'وَالمُراد']] },
        { th: 'وَعَلى كُلِّ العِباد', en: 'and over all people', gloss: [['and over', 'وَعَلى'], ['all', 'كُلِّ'], ['people', 'العِباد']] },
        { th: 'كَمْ لِنيلِكِ مِنْ أيادي', en: 'how many gifts your Nile has given', gloss: [['how many', 'كَمْ'], ['gifts', 'أيادي'], ['your Nile has given', 'لِنيلِكِ']] },
      ] },
    ],
    words: [
      { id: 'song-my-country', en: 'my country', th: 'بِلادي' },
      { id: 'song-love', en: 'my love', th: 'حُبّي' },
      { id: 'song-mother', en: 'a mother', th: 'أُمّ' },
    ],
    more: [
      { id: 'song-all', en: 'all, every', th: 'كُلّ' },
    ],
  },
];

// The pronunciation guide comes from app/lang.js (romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections || []) for (const line of sec.lines) if (!line.rom) line.rom = window.LANG.romanize(line.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
