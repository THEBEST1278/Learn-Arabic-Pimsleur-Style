# Learn Egyptian Arabic by Ear

*اِتْعَلِّم عَرَبي بِوِدْنَك*

A free, audio-first course in **Egyptian Arabic** (مَصْري, the everyday Arabic of Cairo, understood all
over the Arab world thanks to Egyptian films, songs and television) for English speakers. It works like
Pimsleur and Anki combined: **you learn by listening and speaking, with no reading required at the
start**. Arabic has its own script, so **every phrase comes with a pronunciation guide in English
letters**, written the way Egyptians themselves type Arabic on their phones: *أهْلًا* is *ahlan*,
*شُكْرًا* *shukran*. The numbers stand for the sounds English doesn't have: **3** is *ع* (a squeeze in
the throat), **7** is *ح* (a breathy h), **2** is the catch in *uh-oh* (*ء*, and Cairo's *ق*: *قَهْوة*
*2ahwa*, coffee). Capitals are the heavy letters (*S*, *D*, *T*, *Z*), and doubled vowels are long
(*aa*, *ii*, *uu*, *ee*, *oo*).

The course writes every phrase **with all its vowel marks** (the small *حَرَكات* above and below the
letters that everyday writing leaves out), so the guide, the reading lessons and the voices all agree.
After a week, **Letters › Read** drops the marks, as Egyptians write.

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear, Learn Hindi by Ear and Learn Bengali by Ear: the same method and engine, adapted for
Arabic, right to left.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From the second week: Letters.** The Arabic letters, a group at a time, a few minutes a day.
4. **A few minutes, when you can: Listen › Long or short, To him or to her? and Tricky sounds.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## Pronunciation

- **The pronunciation guide** is made from the vowelled spelling by `app/lang.js`, so there is nothing to
  keep in step by hand. It knows the rules a beginner can't see: the article *ال* is *il-* and becomes
  the next letter before the "sun letters" (*الشّاي* *ish-shaay*, the tea) and loses its *i* after a
  vowel (*في البَيْت* *fi l-beet*); *ة* is *a*, and *it* before another noun (*أوضِةْ النَّوْم* *ooDit
  in-noom*, the bedroom); a long vowel at the end of a word is said short (*أنا* *ana*); *و* on the front
  of a word, and, is *wi*; Cairo's *ق* is *2* and *ج* is *g*. A short table (`SAID`) holds the words
  said otherwise (*كِده* *kida*, *أوي* *awi*).
- **Letters › Long and short** shows the long and short vowels, pairs that differ only by them (*كَتَب*
  *katab*, he wrote; *كاتِب* *kaatib*, a writer), and the sounds Cairo says differently from the spelling.
- **Letters** ([app/letters.js](app/letters.js)): 40 cards in 7 groups: the letters, the vowel marks, and
  hamza, ta marbuta and the other signs. **Read** shows phrases you know by ear in Arabic letters.
- **Listen › Tricky sounds:** 11 pairs one sound apart: a throat *h* or a plain one (*حَرَم* / *هَرَم*),
  *ayn* or none (*عَلَم* / *أَلَم*), heavy or light (*صيف* / *سيف*), short or long, single or doubled.

## The method

- **Words** is audio flashcards with spaced repetition. Every phrase has two cards: *What does this
  mean?* (Arabic → English) and *How do you say…?* (English → Arabic).
- **A man's and a woman's forms.** Arabic changes words both for who speaks (*أنا تَعْبان*, a man
  tired; *أنا تَعْبانة*, a woman) and for who is spoken to (*إزَّيَّك؟* to a man, *إزَّيِّك؟* to a
  woman). The learner picks the voice they answer with, Karim's or Mona's, and learns the forms for it;
  phrases said to someone are taught to a man and to a woman, and **Listen › To him or to her?** trains
  the ear for the difference.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation
  ([app/dialogues.js](app/dialogues.js)).
- **Roots** (Words › Families): Arabic builds its words on three-letter roots: *ك ت ب*, writing, in
  *كِتاب*, a book, and *مَكْتَب*, an office (the place of writing).
- **Songs:** a throat-sounds chant, two songs every Egyptian child knows (*يا طالِع الشَّجَرة* and the
  Ramadan song *حالو يا حالو*), and the chorus and first verse of Egypt's anthem *بِلادي*.

### The voices

Microsoft's Egyptian Arabic neural voices, Shakir (called Karim here) and Salma (Mona), made with
[edge-tts](https://github.com/rany2/edge-tts) (`tools/generate_audio.py`). The voices read Cairo's *ق*
as written, so the text sent to them spells it as said (`tools/ar.py`). Recordings by native speakers
replace them phrase by phrase: record on [record.html](record.html), steps in
[docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md).

## Status

- **A1, Units 1 to 30** and **A2, Units 31 to 36**: 517 phrases, 36 conversations, 144 new sentences for
  listening, 4 songs, 40 letter cards, 11 sound pairs, 21 word stories and 7 root families.
- Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md) lists the ones
  we are least sure of.

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Arabic the engine needs: voices, pronunciation guide, vowel marks
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          the Arabic letters, for the Letters tab
app/tones.js            the long-and-short chart, pairs, sound changes and sound pairs
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/write.js             the letters to write by hand (Letters › Write); licences in docs/licenses
app/trace.js             the pad they are written on, and how it checks them (tools/check_write.js)
app/etymology.js        word stories and root families
app/songs.js            the songs
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py)
audio/native            native speaker recordings (tools/add_native.py)
tools/ar.py             the word rules the tools share with app/lang.js
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Write every vowel mark (fatha, kasra, damma, sukun, shadda): the guide is made from them.

```js
I('want-tea', 'tea, please', 'شاي، لَوْ سَمَحْت.'),
I('tired', "I'm tired", 'أنا {تَعْبان|تَعْبانة}.'),          // a man's form | a woman's form (who speaks)
I('how-are-you', 'how are you?', '{>إزَّيَّك|إزَّيِّك}؟'),   // to a man | to a woman (who is spoken to)
```

Then:

```sh
pip install edge-tts
node tools/check_course.js          # catch mistakes: duplicates, word meanings
python tools/generate_audio.py      # computer voices for every new phrase
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

Plain static files: nothing to build. **Settings › Pages**, branch `main`, folder `/ (root)`. Sync
between devices runs on a small Cloudflare Worker (`worker/`, `syncUrl` in `app/lang.js`); to redeploy:
`cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. See [LICENSE](LICENSE).
