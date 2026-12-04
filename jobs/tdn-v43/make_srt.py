#!/usr/bin/env python3
"""Build captions.en_US.srt from words.json (word timings), TDN chunking rule:
max 4 words per cue, max ~1.6s per cue, break at sentence ends.
Also prints the cue list so the Indonesian translation can be written per cue.
usage: make_srt.py <jobdir>  (reads words.json + script.txt, writes captions.en_US.srt)"""
import json, re, sys, os

jobdir = sys.argv[1]
words = json.load(open(os.path.join(jobdir, 'words.json')))
text = open(os.path.join(jobdir, 'script.txt')).read()

# sentence-end word indices: tokenise the script the same way align.py does,
# marking tokens followed by a period in the raw text.
toks = re.findall(r"[A-Za-z0-9][A-Za-z0-9'’.-]*", text.replace('(', ' ').replace(')', ' '))
toks = [t.rstrip('.-') for t in toks]
assert len(toks) == len(words), f"{len(toks)} script tokens vs {len(words)} aligned"
# find sentence ends by scanning raw text for '. ' after each token in order
ends = set()
pos = 0
for i, tok in enumerate(toks):
    m = re.compile(re.escape(tok) + r"\.?").search(text, pos)
    if not m:
        continue
    pos = m.end()
    if text[m.start():m.end()].endswith('.') or (m.end() < len(text) and text[m.end()] == '.'):
        ends.add(i)

def fmt(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

cues = []
cur = []
for i, w in enumerate(words):
    cur.append(w)
    dur = cur[-1]['end'] - cur[0]['start']
    if len(cur) >= 4 or dur > 1.6 or i in ends:
        cues.append(cur)
        cur = []
if cur:
    cues.append(cur)

out = []
for n, cue in enumerate(cues, 1):
    out.append(str(n))
    out.append(f"{fmt(cue[0]['start'])} --> {fmt(cue[-1]['end'])}")
    out.append(' '.join(c['word'] for c in cue))
    out.append('')
open(os.path.join(jobdir, 'captions.en_US.srt'), 'w').write('\n'.join(out))
print(f"{len(cues)} cues")
for n, cue in enumerate(cues, 1):
    print(n, f"{cue[0]['start']:.2f}-{cue[-1]['end']:.2f}", ' '.join(c['word'] for c in cue))
