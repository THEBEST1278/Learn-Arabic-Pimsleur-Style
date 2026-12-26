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


# --- What the voices are given ---------------------------------------------------------------------
# The voices read exactly what is written, and read bare or half-marked words the Standard Arabic way:
# fursatun for fursa, al- for il-, wa for wi, ashwafak for ashuufak. So each word is written out again,
# fully marked, from the course's own pronunciation guide (app/lang.js: word).
_CONS = {'sh': 'ش', 'kh': 'خ', 'gh': 'غ', 'b': 'ب', 't': 'ت', 'g': 'ج', '7': 'ح', 'd': 'د', 'r': 'ر', 'z': 'ز',
         's': 'س', 'S': 'ص', 'D': 'ض', 'T': 'ط', 'Z': 'ظ', '3': 'ع', 'f': 'ف', 'k': 'ك', 'l': 'ل', 'm': 'م',
         'n': 'ن', 'h': 'ه', 'w': 'و', 'y': 'ي', 'q': 'ق', '2': 'ء', 'p': 'پ', 'v': 'ڤ', 'j': 'خ'}
_TOKEN = re.compile('sh|kh|gh|aa|ii|uu|ee|oo|[aiu]|-|.')
_LONG = {'aa': '\u064Eا', 'ii': '\u0650ي', 'uu': '\u064Fو', 'ee': '\u064Eي\u0652', 'oo': '\u064Eو\u0652'}
_SHORT = {'a': '\u064E', 'i': '\u0650', 'u': '\u064F'}
_END = {'a': 'aa', 'i': 'ii', 'u': 'uu'}
# The voices have no ee: these everyday words come out closer to Cairo with ii than with the formal ay.
_II = {'feen': 'fiin', 'leeh': 'liih', 'itneen': 'itniin', 'ba3deen': 'ba3diin', 'wiba3deen': 'wiba3diin', 'wifeen': 'wifiin', 'eeh': 'iih'}
# Spelled by hand: written out from the guide, the voices garble the end of these.
_BY_HAND = {'hiyya': 'هِيَّه', 'huwwa': 'هُوَّ'}
# Said the formal way by everyone (greetings, religious words), and words the voices already know.
_AS_IS = re.compile('[\u064B-\u0652\u0670]')
KEEP = {'الله', 'لله', 'السلام', 'السلامُ', 'شاء', 'القرآن', 'قرآن', 'الحمد', 'لو', 'أو'}


def _guide():
    js = ("const L=require('./app/lang.js');const t=require('fs').readFileSync(0,'utf8');"
          "process.stdout.write(JSON.stringify(Object.fromEntries(JSON.parse(t).map(w=>[w,L.word(w)]))))")
    return lambda words: json.loads(subprocess.check_output(['node', '-e', js], input=json.dumps(words), cwd=_root, encoding='utf-8'))


_guide_of, _cache = _guide(), {}


def warm(texts):
    """Read the guide of every word in `texts` in one go (one node call per word is slow)."""
    new = sorted({w for t in texts for w in WORD_RE.findall(t)} - set(_cache))
    if new:
        _cache.update(_guide_of(new))


def spell(rom, after_vowel=False):
    """A word of the guide in fully marked Arabic letters: il-beet -> إِلْبَيْتْ."""
    if rom in _BY_HAND:
        return _BY_HAND[rom]
    rom = _II.get(rom, rom)
    toks = _TOKEN.findall(re.sub('[^A-Za-z0-9-]', '', rom))
    article = len(toks) > 2 and re.match('([wbfk]?i|li)(sh|.)-', rom)
    toks = [t for t in toks if t != '-']
    if any(t not in _CONS and t not in _LONG and t not in _SHORT for t in toks):
        return None
    if toks[-1] in _END and len(toks) > 1:
        toks[-1] = _END[toks[-1]]
    out, i = '', 0
    while i < len(toks):
        t = toks[i]
        nxt = toks[i + 1] if i + 1 < len(toks) else ''
        if t in _CONS:
            # A doubled last letter is written once (both voices add a vowel to kull), but not y: zayy.
            dbl = nxt == t and (i + 2 < len(toks) or t == 'y')
            c = _CONS[t]
            if t == '2':
                prev, foll = (toks[i - 1] if i else ''), toks[i + 2 if dbl else i + 1] if i + 1 < len(toks) else ''
                if foll in ('i', 'ii'):
                    c = 'ئ' if i else 'إ'
                elif prev in ('i', 'ii', 'ee'):
                    c = 'ئ'
                elif foll in ('u', 'uu', 'oo') and i:
                    c = 'ؤ'
                elif prev in ('aa', 'uu', 'oo') and i:
                    c = 'ء'
                elif prev == 'u':
                    c = 'ؤ'
                else:
                    c = 'أ'
            i += 2 if nxt == t else 1
            v = toks[i] if i < len(toks) else ''
            mark = '\u0651' if dbl else ''
            if v in _SHORT:
                out += c + mark + _SHORT[v]
                i += 1
            elif v in _LONG:
                out += c + mark + _LONG[v]
                i += 1
            else:
                out += c + mark + '\u0652'
        else:  # a vowel at the start of the word
            if i == 0 and article and after_vowel:
                out += 'ا'  # da l-muftaa7: the i of il- is dropped after a vowel
            elif t in _LONG:
                out += 'آ' if t == 'aa' else ('إ' if t == 'ii' else 'أ') + _LONG[t]
            else:
                out += ('إ' if t == 'i' else 'أ') + _SHORT[t]
            i += 1
    return unicodedata.normalize('NFC', out)


def tts(text):
    """What the voices are given: the same words in the same order, each written out from its guide."""
    warm([text])
    prev, last = '', 0

    def fix(m):
        nonlocal prev, last
        w = m.group(0)
        rom = _cache[w]
        bare = _AS_IS.sub('', norm(w))
        joined = text[last:m.start()] == ' ' and prev[-1:] in tuple('aiu')
        prev, last = rom, m.end()
        if len(bare) < 2 or bare in KEEP or w in KEEP_Q or not re.search('[aiueo]', rom):
            return _final_sukun(w if w in KEEP_Q else w.replace('ق', 'أ'))
        if 'kh' in rom and 'خ' not in w:
            rom = rom.replace('kh', 'k-h')  # faak-ha: two letters, not خ
        return spell(rom, joined) or _final_sukun(w.replace('ق', 'أ'))
    return WORD_RE.sub(fix, text)
