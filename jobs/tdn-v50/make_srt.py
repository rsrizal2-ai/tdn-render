#!/usr/bin/env python3
"""Build captions.en_US.srt + captions.id_ID.srt for TDN #50 from words.json.
Chunks follow the sentence list; splits are by word offsets within each sentence.
ID chunks mirror the EN chunk splits."""
import json

JOB = "/home/hatch/workspace/tdn-render-wt-tdn50/jobs/tdn-v50"
w = json.load(open(f"{JOB}/words.json"))

# (english sentence words, [(en_chunk, id_chunk, start_word_offset, end_word_offset_exclusive), ...])
SENTENCES = [
    ("Two hundred thirty-nine souls.",
     [("Two hundred thirty-nine souls.", "Dua ratus tiga puluh sembilan jiwa.", 0, 4)]),
    ("Twelve years of silence.",
     [("Twelve years of silence.", "Dua belas tahun keheningan.", 0, 4)]),
    ("And now, the search is back.",
     [("And now, the search is back.", "Dan kini, pencarian kembali.", 0, 6)]),
    ("On March eighth, twenty fourteen, Malaysia Airlines Flight MH370 vanished",
     [("On March eighth, twenty fourteen,", "Pada delapan Maret dua ribu empat belas,", 0, 5),
      ("Malaysia Airlines Flight MH370 vanished",
       "Malaysia Airlines Penerbangan MH370 menghilang", 5, 10)]),
    ("on its way from Kuala Lumpur to Beijing",
     [("on its way from Kuala Lumpur to Beijing",
       "dalam perjalanan dari Kuala Lumpur ke Beijing", 0, 8)]),
    ("two hundred twenty-seven passengers and twelve crew, gone without a trace.",
     [("two hundred twenty-seven passengers and twelve crew,",
       "dua ratus dua puluh tujuh penumpang dan dua belas kru,", 0, 7),
      ("gone without a trace.",
       "hilang tanpa jejak.", 7, 11)]),
    ("It became the greatest mystery in aviation history",
     [("It became the greatest mystery in aviation history",
       "Itu menjadi misteri terbesar dalam sejarah penerbangan", 0, 8)]),
    ("and the most expensive search ever.",
     [("and the most expensive search ever.",
       "dan pencarian termahal yang pernah ada.", 0, 6)]),
    ("Still, nothing found.",
     [("Still, nothing found.", "Namun, tak ada yang ditemukan.", 0, 3)]),
    ("Now, families say the hunt is on again.",
     [("Now, families say the hunt is on again.",
       "Kini, keluarga bilang perburuan dimulai lagi.", 0, 8)]),
    ("Ocean Infinity's robotic ship, the Armada eighty-six oh five,",
     [("Ocean Infinity's robotic ship,",
       "Kapal robotik Ocean Infinity,", 0, 4),
      ("the Armada eighty-six oh five,",
       "Armada delapan enam nol lima,", 4, 9)]),
    ("left Singapore on November twenty-second.",
     [("left Singapore on November twenty-second.",
       "berangkat dari Singapura pada dua puluh dua November.", 0, 5)]),
    ("The seabed hunt restarted on December sixth, in the southern Indian Ocean.",
     [("The seabed hunt restarted on December sixth,",
       "Perburuan dasar laut dimulai lagi pada enam Desember,", 0, 7),
      ("in the southern Indian Ocean.",
       "di Samudra Hindia selatan.", 7, 12)]),
    ("This is phase four — the next sweep of a zone",
     [("This is phase four — the next sweep of a zone",
       "Ini fase empat — penyisiran berikutnya atas zona", 0, 10)]),
    ("fifteen thousand square kilometres wide.",
     [("fifteen thousand square kilometres wide.",
       "lima belas ribu kilometer persegi.", 0, 5)]),
    ("More than seven thousand square kilometres of it have never been searched at all.",
     [("More than seven thousand square kilometres of it have",
       "Lebih dari tujuh ribu kilometer persegi di antaranya", 0, 9),
      ("never been searched at all.",
       "belum pernah dicari sama sekali.", 9, 14)]),
    ("And here is the deal: Malaysia pays seventy million dollars",
     [("And here is the deal: Malaysia pays seventy million dollars",
       "Dan inilah kesepakatannya: Malaysia membayar tujuh puluh juta dolar", 0, 10)]),
    ("but only if the wreck is found.",
     [("but only if the wreck is found.",
       "tapi hanya bila bangkai ditemukan.", 0, 7)]),
    ("No find, no fee.",
     [("No find, no fee.", "Tak ketemu, tak dibayar.", 0, 4)]),
    ("The families learned the news in a simple email",
     [("The families learned the news in a simple email",
       "Keluarga tahu kabar itu dari email sederhana", 0, 9)]),
    ("from Malaysia Airlines on December fourth.",
     [("from Malaysia Airlines on December fourth.",
       "dari Malaysia Airlines pada empat Desember.", 0, 6)]),
    ("They have waited twelve years for answers.",
     [("They have waited twelve years for answers.",
       "Mereka sudah menunggu dua belas tahun untuk jawaban.", 0, 7)]),
    ("Now the robots are diving again",
     [("Now the robots are diving again",
       "Kini robot-robot menyelam lagi", 0, 6)]),
    ("and this time, the ocean may finally give them up.",
     [("and this time, the ocean may finally give them up.",
       "dan kali ini, laut mungkin akhirnya menyerahkan mereka.", 0, 10)]),
    ("The Daily Toon News.",
     [("The Daily Toon News.", "The Daily Toon News.", 0, 4)]),
]

def ts(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

idx = 0
en_chunks, id_chunks = [], []
for _sent, chunks in SENTENCES:
    for en, id_, a, b in chunks:
        st, en_t = w[idx + a]["start"], w[idx + b - 1]["end"]
        en_chunks.append((st, en_t, en))
        id_chunks.append((st, en_t, id_))
    idx += sum(c[3] - c[2] for c in chunks)
assert idx == len(w), (idx, len(w))

for path, chunks in [(f"{JOB}/captions.en_US.srt", en_chunks),
                     (f"{JOB}/captions.id_ID.srt", id_chunks)]:
    with open(path, "w") as f:
        for i, (st, en_t, txt) in enumerate(chunks, 1):
            f.write(f"{i}\n{ts(st)} --> {ts(en_t)}\n{txt}\n\n")
    print(path, len(chunks), "chunks")
