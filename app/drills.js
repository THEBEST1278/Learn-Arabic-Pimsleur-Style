// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Arabic, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// No man's/woman's forms here: these sentences are about other people, about me, or to more than one person.
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S('greetings', ['أهْلًا! أنا اِسْمي سارة.', 'Hi! My name is Sara.'], ['صَباح الخَيْر يا ماما!', 'Good morning, mum!'], ['شُكْرًا، أنا كْوَيِّس.', "Thanks, I'm fine."], ['تِصْبَحوا عَلى خَيْر!', 'Good night, everyone!']),
  S('getting-by', ['أنا مِش فاهِم عَرَبي.', "I don't understand Arabic."], ['دي اِسْمَها إيه؟', "What's this called?"], ['مُمْكِن تِعيدوا بِالرّاحة؟', 'Could you all say it again slowly?'], ['أيْوَه، أنا فاهِم.', 'Yes, I understand.']),
  S('numbers', ['عَنْدي عِشْرين سَنة.', "I'm twenty."], ['تَلاتة وأرْبَعة، سَبْعة.', 'Three and four, seven.'], ['مِيّة وِواحِد.', 'A hundred and one.'], ['كام؟ خَمْسة؟', 'How many? Five?']),
  S('money', ['دَه رِخيص أوي.', "This is very cheap."], ['مَعايا كارْت بَسّ.', "I've only got a card on me."], ['عَشَرة جِنَيْه بَسّ.', 'Only ten pounds.'], ['مِش مِحْتاج الباقي.', "I don't need the change."]),
  S('want-have-can', ['أنا عايِز قَهْوة.', 'I want coffee.'], ['عَنْدي وَقْت بُكْرة.', 'I have time tomorrow.'], ['مَقْدَرْش النَّهارْده.', "I can't today."], ['بَحِبّ الشّاي أوي.', 'I love tea.']),
  S('question-words', ['هُوَّ فين؟', 'Where is he?'], ['دَه إمْتى؟', 'When is it?'], ['هِيَّ رايْحة فين؟', 'Where is she going?'], ['مين جاي؟', "Who's coming?"]),
  S('cafe', ['اِتْنَيْن شاي، لَوْ سَمَحْت.', 'Two teas, please.'], ['قَهْوة مِن غَيْر سُكَّر.', 'Coffee without sugar.'], ['المَيَّة مِش ساقْعة.', "The water isn't cold."], ['الشّاي هِنا حِلْو أوي.', 'The tea here is very good.']),
  S('food', ['مَباكُلْش سَمَك.', "I don't eat fish."], ['الفول حِلْو أوي.', 'The beans are very good.'], ['شْوَيَّة عيش، لَوْ سَمَحْت.', 'A little bread, please.'], ['بَحِبّ الحَلَوِيّات.', 'I like sweets.']),
  S('market', ['الشّاي دَه بِكام؟', 'How much is this tea?'], ['فيه لَوْن أحْمَر؟', 'Is there red?'], ['هاخُد دَه.', "I'll take this one."], ['المَحَلّ قافِل بُكْرة.', 'The shop is closed tomorrow.']),
  S('directions', ['الجّامِع قُرَيِّب.', 'The mosque is nearby.'], ['خُش يِمين، وِبَعْدين عَلى طول.', 'Turn right, then straight on.'], ['المَحَطّة بَعيدة أوي.', 'The station is very far.'], ['مِش هِناك، هِنا.', 'Not there: here.']),
  S('transport', ['الأوتوبيس دَه رايِح التَّحْرير؟', 'Is this bus going to Tahrir?'], ['القَطْر جاي السّاعة كام؟', 'What time is the train coming?'], ['عَشَر دَقايِق بِالتّاكْسي.', 'Ten minutes by taxi.'], ['عَلى جَنْب هِنا، لَوْ سَمَحْت.', 'Pull over here, please.']),
  S('airport', ['الطَّيّارة بُكْرة.', 'The flight is tomorrow.'], ['هَقْعُد أُسْبوعَيْن.', "I'll stay two weeks."], ['الشَّنْطة فين؟', 'Where is the bag?'], ['الطَّيّارة مِتْأخَّرة شْوَيَّة.', 'The flight is a bit late.']),
  S('hotel', ['الأوضة صُغَيَّرة أوي.', 'The room is very small.'], ['المُفْتاح فين؟', 'Where is the key?'], ['فيه مَيَّة سُخْنة؟', 'Is there hot water?'], ['هَقْعُد لَيْلْتَيْن.', "I'll stay two nights."]),
  S('about-you', ['أنا ساكِن في القاهِرة.', 'I live in Cairo.'], ['هُوَّ طالِب.', "He's a student."], ['عايِز أتْعَلِّم عَرَبي.', 'I want to learn Arabic.'], ['هِيَّ مُدَرِّسة.', "She's a teacher."]),
  S('family', ['بابا دُكْتور.', 'My dad is a doctor.'], ['مَعَنْديش أُخْت.', "I don't have a sister."], ['دَه أخويا.', "That's my brother."], ['اِبْني صُغَيَّر.', 'My son is little.']),
  S('free-time', ['بَتْمَشّى كُلّ يَوْم.', 'I go for a walk every day.'], ['هُوَّ بِيِلْعَب كورة.', 'He plays football.'], ['مِش بَحِبّ السّينِما.', "I don't like the cinema."], ['يَلّا نِسْمَع مَزّيكا.', "Let's listen to some music."]),
  S('days', ['النَّهارْده الجُمْعة.', "Today is Friday."], ['بُكْرة مِش الاِتْنَيْن.', "Tomorrow isn't Monday."], ['بَشْتَغَل الصُّبْح.', 'I work in the morning.'], ['نِتْقابِل الأُسْبوع الجّاي.', "We'll meet next week."]),
  S('telling-time', ['السّاعة اِتْنَيْن دِلْوَقْتي.', "It's two o'clock now."], ['القَطْر السّاعة أرْبَعة ونُصّ.', 'The train is at half past four.'], ['جاي كَمان عَشَر دَقايِق.', "I'm coming in ten minutes."], ['الوَقْت اِتْأخَّر، يَلّا.', "It's late, let's go."]),
  S('weather', ['الجَوّ بَرْد أوي النَّهارْده.', "It's very cold today."], ['الدُّنْيا هَتْمَطَّر بُكْرة.', 'It will rain tomorrow.'], ['مافيش شَمْس دِلْوَقْتي.', "There's no sun now."], ['بَحِبّ الشِّتا.', 'I like winter.']),
  S('feelings', ['هُوَّ تَعْبان.', "He's tired."], ['أنا مِش مَبْسوط النَّهارْده.', "I'm not happy today."], ['هِيَّ زَعْلانة شْوَيَّة.', "She's a bit upset."], ['مَتِقْلَقوش، كُلُّه تَمام.', "Don't worry, everyone, it's all fine."]),
  S('health', ['مَعَنْديش سُخونِيَّة.', "I don't have a fever."], ['الدُّكْتور فين؟', 'Where is the doctor?'], ['لازِم أروح المُسْتَشْفى.', 'I have to go to the hospital.'], ['بَطْني مِش بِتْوَجَعْني.', "My stomach doesn't hurt."]),
  S('phone', ['هَكَلِّمَك بُكْرة.', "I'll call you tomorrow."], ['الموبايْل فاصِل.', 'The phone is dead.'], ['اِبْعَتْلي رِسالة.', 'Send me a message.'], ['مِش سامِع حاجة.', "I can't hear anything."]),
  S('city', ['المَتْحَف قافِل النَّهارْده.', 'The museum is closed today.'], ['البَنْك جَنْب البوسْطة.', 'The bank is next to the post office.'], ['القاهِرة كِبيرة أوي.', 'Cairo is very big.'], ['الجِّنينة حِلْوة.', 'The park is nice.']),
  S('faith', ['رَمَضان جاي.', 'Ramadan is coming.'], ['العيد بُكْرة، إنْ شاءَ الله.', 'Eid is tomorrow, God willing.'], ['الكِنيسة قُرَيِّبة.', 'The church is nearby.'], ['الحَمْدُ لِلّه عَلى كُلّ حاجة.', 'Thank God for everything.']),
  S('reactions', ['بِجَدّ؟ مِش مُمْكِن!', "Really? It can't be!"], ['يِمْكِن بَعْدين.', 'Maybe later.'], ['خَلاص، يَلّا!', "That's it, come on!"], ['مَبْروك يا أحْمَد!', 'Congratulations, Ahmed!']),
  S('home', ['المَطْبَخ صُغَيَّر.', 'The kitchen is small.'], ['الأكْل في المَطْبَخ.', 'The food is in the kitchen.'], ['بَصْحى بَدْري.', 'I wake up early.'], ['البَيْت دَه كِبير.', 'This house is big.']),
  S('problems', ['المَحْفَظة اِتْسَرَقِت.', 'The wallet was stolen.'], ['النّور رِجِع.', 'The power is back.'], ['فيه غَلْطة في الحِساب.', "There's a mistake in the bill."], ['المُشْكِلة مِش كِبيرة.', "The problem isn't big."]),
  S('opinions', ['الفيلْم دَه حِلْو.', 'This film is good.'], ['الأكْل مِش عاجِبْني.', "I don't like the food."], ['في رَأْيي، دَه غالي.', "In my opinion, it's expensive."], ['دَه مُهِمّ أوي.', 'This is very important.']),
  S('work', ['عَنْدي اِجْتِماع بُكْرة.', 'I have a meeting tomorrow.'], ['المُدير مِش هِنا.', "The boss isn't here."], ['بَخَلَّص بَدْري النَّهارْده.', 'I finish early today.'], ['هِيَّ بِتِشْتَغَل في بَنْك.', 'She works in a bank.']),
  S('describing', ['العَرَبِيَّة الحَمْرا جِديدة.', 'The red car is new.'], ['البَيْت دَه قَديم.', 'This house is old.'], ['الشّاي سُخْن أوي.', 'The tea is very hot.'], ['العَرَبي مِش صَعْب.', "Arabic isn't hard."]),
  S('past', ['رُحْت السّوق إمْبارِح.', 'I went to the market yesterday.'], ['هُوَّ رِجِع.', 'He came back.'], ['كُنّا في إسْكِنْدِرِيَّة.', 'We were in Alexandria.'], ['شُفْت سارة النَّهارْده.', 'I saw Sara today.']),
  S('future', ['هَكَلِّمَك بُكْرة.', "I'll call you tomorrow."], ['هَنْروح يَوْم السَّبْت.', "We'll go on Saturday."], ['هِيَّ هَتيجي إمْتى؟', 'When will she come?'], ['السَّنة الجّايَّة هَكون في مَصْر.', "Next year I'll be in Egypt."]),
  S('doing-now', ['ماما بِتِعْمِل إيه؟', 'What is mum doing?'], ['بَسْمَع مَزّيكا.', "I'm listening to music."], ['العِيَال بِيِلْعَبوا.', 'The children are playing.'], ['بَدَوَّر عَلى أحْمَد.', "I'm looking for Ahmed."]),
  S('comparing', ['دَه أرْخَص مِن دَه.', 'This is cheaper than that.'], ['القاهِرة أكْبَر مَدينة.', 'Cairo is the biggest city.'], ['أخويا أطْوَل مِنّي.', 'My brother is taller than me.'], ['الاِتْنَيْن زَيّ بَعْض.', 'The two are the same.']),
  S('connectors', ['أنا تَعْبان، بَسّ مَبْسوط.', "I'm tired, but happy."], ['شاي أوْ قَهْوة؟', 'Tea or coffee?'], ['الدُّنْيا بِتْمَطَّر، عَشان كِده أنا في البَيْت.', "It's raining, so I'm at home."], ['لَوْ عَنْدي وَقْت، هاجي.', "If I have time, I'll come."]),
  S('story', ['في يَوْم، وَلَد راح السّوق.', 'One day a boy went to the market.'], ['فَجْأة الدُّنْيا مَطَّرِت.', 'Suddenly it rained.'], ['في الآخِر، كُلُّه كان تَمام.', 'In the end everything was fine.'], ['وِبَعْدين رِجِع البَيْت.', 'And then he went home.']),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
