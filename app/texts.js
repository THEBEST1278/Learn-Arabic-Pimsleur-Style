// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Arabic, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["فاتِح", null, "Open"],
    ["قافِل النَّهارْده", null, "Closed today"],
    ["خُروج", null, "Exit"],
    ["حَمّام", null, "Toilet"],
    ["صَيْدَلِيَّة", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Mona introduces herself", kind: "An introduction", lines: [
    ["أهْلًا! أنا اِسْمي مُنى.", null, "Hello! My name is Mona."],
    ["أنا ساكْنة في القاهِرة.", null, "I live in Cairo."],
    ["عَنْدي تَلاتين سَنة، وأنا مُدَرِّسة.", null, "I'm thirty, and I'm a teacher."],
    ["أنا مِتْجَوِّزة، وعَنْدي طِفْلَيْن.", null, "I'm married and I have two children."],
    ["بَحِبّ المَزّيكا.", null, "I like music."],
  ], questions: [
    ["How old is Mona?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["أهْلًا! آسِف، أنا مِتْأخَّر.", null, "Hi! Sorry, I'm late."],
    ["الدُّنْيا بِتْمَطَّر أوي.", null, "It's raining a lot."],
    ["أنا في الأوتوبيس.", null, "I'm on the bus."],
    ["هَكون في القَهْوة كَمان عَشَر دَقايِق.", null, "I'll be at the café in ten minutes."],
    ["أنا جَعان أوي! {>أشوفَك|أشوفِك} بَعْدين!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["لَوْ {>سَمَحْت|سَمَحْتي}، {>روح|روحي} السّوق.", null, "Please go to the market."],
    ["مِحْتاجين عيش ولَبَن وبيض.", null, "We need bread, milk and eggs."],
    ["وكيلو طَماطِم.", null, "And a kilo of tomatoes."],
    ["ما تِشْتِريش سَمَك: دَه غالي أوي.", null, "Don't buy fish: it's too expensive."],
    ["شُكْرًا! {>أشوفَك|أشوفِك} بِاللَّيْل.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Alexandria", kind: "A message", lines: [
    ["أهْلًا! أنا دِلْوَقْتي في إسْكِنْدِرِيَّة.", null, "Hi! I'm in Alexandria now."],
    ["دي أوِّل مَرّة ليّا هِنا، والمَدينة جَميلة أوي.", null, "This is my first time here, and it's very beautiful."],
    ["إمْبارِح رُحْت المَتْحَف.", null, "Yesterday I went to the museum."],
    ["الأكْل حِلْو أوي، ورِخيص.", null, "The food is very good, and it's cheap."],
    ["بُكْرة الدُّنْيا هَتْمَطَّر، عَشان كِده هَقْعُد في الفُنْدُق.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["{>وَحَشْتِني|وَحَشْتيني}!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["أهْلًا يا {>حَبيبي|حَبيبْتي}! {>عامِل|عامْلة} إيه النَّهارْده؟", null, "Hello, my dear! How are you today?"],
    ["ماما بِتْقول إن {>عَنْدَك|عَنْدِك} سُخونِيَّة.", null, "Your mum says you have a fever."],
    ["{>اِشْرَب|اِشْرَبي} شاي و{>نام|نامي} كِتير.", null, "Drink tea and sleep a lot."],
    ["{>ما تْروحْش|ما تْروحيش} الشُّغْل بُكْرة.", null, "Don't go to work tomorrow."],
    ["أنا {>بَصَلّيلَك|بَصَلّيلِك}.", null, "I'm praying for you."],
    ["{>سَلامْتَك|سَلامْتِك}! رَبِّنا {>يِخَلّيك|يِخَلّيكي}!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["في يَوْم، سارة راحِت السّوق.", null, "One day Sara went to the market."],
    ["فَجْأة قالِت: \"فين مَحْفَظْتي؟\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["كانِت قَلْقانة أوي.", null, "She was very worried."],
    ["راجِل قال: \"دي مَحْفَظْتِك؟\"", null, "A man said: “Is this your wallet?”"],
    ["\"أيْوَه! شُكْرًا!\" قالِت سارة.", null, "“Yes! Thank you!” said Sara."],
    ["في الآخِر كانِت مَبْسوطة. \"الحَمْدُ لِلّه!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Sara go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
