# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Egyptian Arabic:** the Arabic of Cairo as people speak it today, with the borrowed words
  people really use (*موبايْل*, *تاكْسي*). Not Standard Arabic: *عايِز* not *أُريد*, *إيه* not *ماذا*,
  *دِلْوَقْتي* not *الآن*. A Standard Arabic word can go in a note.
- **Vowel marks:** write every one (fatha, kasra, damma, sukun, shadda, tanwin): the pronunciation
  guide and the reading lessons are made from them. Leave out the marks a word does not need: a long
  vowel letter after a consonant with no mark is read long (*كِتاب*). Write the construct *ة* as *ةْ*
  (*أوضِةْ النَّوْم*). The tools normalize what you type (NFC, no tatweel).
- **A man's and a woman's forms:** for who speaks, `{man's form|woman's form}`: `أنا {تَعْبان|تَعْبانة}.`
  For who is spoken to, `{>to a man|to a woman}`: `{>إزَّيَّك|إزَّيِّك}؟`. The app adds "(to a man)" or
  "(to a woman)" to the meaning.
- **Pronunciation guide:** leave `rom` out; `app/lang.js` makes it from the marks. A word said otherwise
  than the rules give goes in its `SAID` table (`'كِده': 'kida'`).
- **Notes:** a note can have Arabic in it, in [square brackets]; the Arabic voice says that part. Only
  whole words: write a prefix or an ending in English letters (ha-, -een).
- **Check your work:** `node tools/check_course.js` catches duplicates, mismatched forms and missing word
  meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
