# Checking the Arabic: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would people in Cairo actually say it this way?** The course teaches everyday Egyptian Arabic, not
   Standard Arabic, with the borrowed words people really use. If people would say it differently,
   change it.
2. **The vowel marks.** Every phrase is written fully vowelled, the Cairo way (*كْوَيِّس*, *إمْبارِح*).
   The guide, the reading lessons and the word timing are all made from the marks, so a wrong mark means
   a wrong guide.
3. **The man's and woman's forms**: for who speaks (`{تَعْبان|تَعْبانة}`) and for who is spoken to
   (`{>إزَّيَّك|إزَّيِّك}`): both right, and nothing missing.
4. **The pronunciation guide** under each phrase (*إزَّيَّك* → *izzayyak*). It is made by rules in
   [app/lang.js](../app/lang.js): if a word comes out wrong, fix its marks, or add it to the `SAID` table
   there.
5. **The English meaning** and the short notes the narrator reads.
6. **The computer voice.** Listen to the phrase in the app: if the voice says a word wrong, note it. A
   recording of yours (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)) replaces it.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `hi`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **The letters** in [app/letters.js](../app/letters.js): the Egyptian letter names, the key words and how
  each sound is described for an English speaker.
- **The long-and-short page** in [app/tones.js](../app/tones.js): the chart, the pairs, the sound changes
  and the pairs for Tricky sounds.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Word stories and root families** in [app/etymology.js](../app/etymology.js): please flag any that are
  wrong.
- **Songs** in [app/songs.js](../app/songs.js).
- **Word meanings** in [app/lexicon.js](../app/lexicon.js).

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| the vowels | Cairo vowels are written as said: *كْوَيِّس*, *إمْبارِح*, *بِتِتْكَلِّم*, *مِتْجَوِّز*. Is each one right, or would you mark some differently? Is *ee*/*oo* (*بَيْت* *beet*, *يَوْم* *yoom*) the right guide for the Cairo vowels? |
| the guide | Franco letters: *2* for hamza and Cairo's ق, *3* for ع, *7* for ح, capitals for the heavy letters, *wi* for و (and). Is that how you would teach it? |
| `hi-reply`, `welcome` | أهْلًا بيك / بيكي: or أهْلًا بِيك? |
| `thanks-reply` | العَفْو: or the more Egyptian عَفْوًا / وَلا يِهِمَّك? |
| `goodbye`, `see-you` | مَعَ السَّلامة and أشوفَك بُكْرة: natural for a beginner? |
| `keep-change` | خَلّي الباقي: natural to a taxi driver? |
| `turkish-coffee` | قَهْوة مَظْبوط for coffee with medium sugar: right? |
| `takeaway` | تيك أواي: what people say? |
| `less`, `last-price` | نَزِّل شْوَيَّة and آخِر كَلام كام؟ for haggling: natural? |
| `luggage` | الشَّنْطة بِتاعْتي لِسّه مَوِصْلِتْش: the right way to write and say *hasn't arrived yet*? |
| `dont-worry` | مَتِقْلَقْش / مَتِقْلَقيش: written with مَ, or ما؟ |
| `khamaseen`, `nile-breeze` | Natural ways to talk about the weather? |
| `help` | اِلْحَقوني!: what people shout? |
| `god`, `pray`, `believe`, `church-sunday`, `bible`, `jesus` | The faith unit speaks for both Muslims and Christians in Egypt: رَبِّنا, الكِنيسة, يَسوع المَسيح. Is it fair to everyone, and are these the words Egyptian Christians use? |
| `christmas`, `eid`, `ramadan` | عيد ميلاد مَجيد, كُلّ سَنة وِإنْتَ طَيِّب, رَمَضان كَريم: right? |
| `will-learn` | The future with هَـ (هَتْعَلِّم): the vowel after it, هَ or حَ? |
| `happily` | وعاشوا في تَبات ونَبات: the ending of Egyptian fairy tales? |
| `throat` (song) | عين، حا، ها: a chant written for this course. Are the pairs good? |
| `tree` (song) | يا طالِع الشَّجَرة: the words as children sing them? There are several versions. |
| `halo` (song) | حالو يا حالو: the words as children sing them? |
| `biladi` (song) | The anthem's chorus and first verse, from memory: please check them against the official text. It was published in 1923 (Sayed Darwish's music, Mohamed Younis el-Qadi's words), so it should be free to use: is that right? |
| `the-best` and other comparisons | أحْسَن, أكْبَر, أرْخَص: right vowels? |
| the voices | Shakir and Salma (ar-EG). The voices read ق as q, so the app sends them أ in its place (`tools/ar.py`): does that sound right? Where does it go wrong? |

## The computer voices

- **Mona's voice (Salma) says ج as j**, as in Standard Arabic, not the Cairo g: *gidiid* comes out
  *jidiid*. No spelling makes her say g, so her recordings of phrases with ج are the first ones worth
  replacing with a native recording (see [RECORDING-GUIDE.md](RECORDING-GUIDE.md)).
- **Formal Arabic:** the voices read half-marked words the Standard Arabic way (*fursatun* for *fursa*, *al-* for
  *il-*, *wa* for *wi*, *ashwafak* for *ashuufak*). So each word is written out again for them, fully marked, from the
  pronunciation guide (`tools/ar.py: spell`); the screen keeps the normal spelling. Please note any phrase that still
  sounds formal.
- **ee and oo:** the voices don't have these sounds. *beet* comes out close to *bayt* and *yoom* to *yawm*; in a few
  everyday words (*feen*, *leeh*, *itneen*, *ba3deen*) they are given *ii* instead, which is closer.
