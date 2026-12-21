"""Arabic text helpers for the tools: words and their keys (the same rules as app/lang.js)."""
import json
import pathlib
import re
import subprocess
import unicodedata

_L = '\u0621-\u063A\u0641-\u0652\u0670\u0671\u067E\u0686\u06A4\u06AF'
LETTERS = _L + '\\-'  # Arabic letters and vowel marks, and the hyphen (app/lang.js: notLetters)
WORD_RE = re.compile(f'[{_L}]+(?:-[{_L}]+)*')
UNIT_RE = re.compile('[^\\s—–]+')


def norm(s):
    return unicodedata.normalize('NFC', s).replace('\u0640', '')


def word_ends(text):
    """Where each word ends in the text (character index after its last letter)."""
    return {m.end() for m in WORD_RE.finditer(text)}


def count_words(piece):
    """How many pronunciation-guide units a piece of text has (app/lang.js: romUnit)."""
    return max(1, len([u for u in UNIT_RE.findall(piece) if WORD_RE.search(u)]))


def word_key(text, start, end):
    """The key of a word's own recording and meaning, as app/lang.js: wordKey makes it."""
    return re.sub(f'[^{LETTERS}]', '', norm(text[start:end])).strip('-')


# Words where ق stays q (app/lang.js: SAID gives them with a q).
_root = pathlib.Path(__file__).resolve().parent.parent
_said = json.loads(subprocess.check_output(['node', '-e', "process.stdout.write(JSON.stringify(require('./app/lang.js').SAID))"], cwd=_root, encoding='utf-8'))
KEEP_Q = {w for w, r in _said.items() if 'q' in r}


# A word that ends in a bare consonant gets a sukun for the voices: without it both voices add the
# Standard Arabic case endings Cairo doesn't say (وَلَد وِبِنْت came out waladun wa bintun). Not after
# a vowel letter (ا ى ي و), ة or ه, where it changes nothing or makes it worse (ةْ is said -at).
_NO_SUKUN = set('اأإآىيوةه')
_MARKS = re.compile('[\u064B-\u0652\u0670]')


def _final_sukun(w):
    last = w[-1]
    if _MARKS.match(last) or last in _NO_SUKUN or last == '-':
        return w
    return w + '\u0652'


def tts(text):
    """What the voices are given: ق written as the catch in the throat Cairo says (أ), except in the
    words that keep their q, and a sukun on a word's last consonant (see _final_sukun). The same
    words in the same order as the text; only marks are added."""
    def fix(m):
        w = m.group(0)
        return _final_sukun(w if w in KEEP_Q else w.replace('ق', 'أ'))
    return WORD_RE.sub(fix, text)
