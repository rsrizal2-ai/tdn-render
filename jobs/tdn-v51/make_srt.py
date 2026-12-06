#!/usr/bin/env python3
"""Build captions.en_US.srt + captions.id_ID.srt for TDN #51 from words.json.
Chunks follow the sentence list; splits are by word offsets within each sentence.
ID chunks mirror the EN chunk splits."""
import json

JOB = "/home/hatch/workspace/tdn-render-wt-tdn51/jobs/tdn-v51"
KIT = "/home/hatch/workspace/the-daily-toon-news/fifty-first-video"
w = json.load(open(f"{JOB}/words.json"))

# (english sentence words, [(en_chunk, id_chunk, start_word_offset, end_word_offset_exclusive), ...])
SENTENCES = [
    ("One hundred fifty-seven billion dollars.",
     [("One hundred fifty-seven billion dollars.",
       "Seratus lima puluh tujuh miliar dolar.", 0, 5)]),
    ("And he gave almost all of it away.",
     [("And he gave almost all of it away.",
       "Dan ia memberikan hampir semuanya.", 0, 8)]),
    ("Warren Buffett died peacefully on Tuesday, at ninety-six.",
     [("Warren Buffett died peacefully on Tuesday,",
       "Warren Buffett wafat dengan tenang pada hari Selasa,", 0, 6),
      ("at ninety-six.",
       "di usia sembilan puluh enam tahun.", 6, 8)]),
    ("Two days later, he was buried in Omaha, in a small ceremony — only his three children and his sister beside him.",
     [("Two days later, he was buried in Omaha,",
       "Dua hari kemudian, ia dimakamkan di Omaha,", 0, 8),
      ("in a small ceremony — only his three children",
       "dalam upacara kecil — hanya tiga anaknya", 8, 16),
      ("and his sister beside him.",
       "dan adik perempuannya di sisinya.", 16, 21)]),
    ("No state funeral.",
     [("No state funeral.",
       "Tanpa pemakaman kenegaraan.", 0, 3)]),
    ("No crowds.",
     [("No crowds.",
       "Tanpa kerumunan.", 0, 2)]),
    ("No cameras.",
     [("No cameras.",
       "Tanpa kamera.", 0, 2)]),
    ("He built Berkshire Hathaway from a failing textile mill into a global empire, and spent his final decades giving the fortune away.",
     [("He built Berkshire Hathaway from a failing textile",
       "Ia membangun Berkshire Hathaway dari pabrik tekstil", 0, 8),
      ("mill into a global empire,",
       "yang gagal menjadi kerajaan global,", 8, 13),
      ("and spent his final decades giving the fortune away.",
       "dan menghabiskan dekade terakhirnya memberikan kekayaan itu.", 13, 22)]),
    ("By November, he had already handed over sixty-two percent of his Berkshire shares.",
     [("By November, he had already handed over",
       "Pada November, ia sudah menyerahkan", 0, 7),
      ("sixty-two percent of his Berkshire shares.",
       "enam puluh dua persen saham Berkshire-nya.", 7, 13)]),
    ("His last gift — five and a half billion dollars — came just two weeks before he died.",
     [("His last gift — five and a half billion dollars",
       "Hadiah terakhirnya — lima setengah miliar dolar", 0, 9),
      ("came just two weeks before he died.",
       "datang hanya dua minggu sebelum ia wafat.", 9, 16)]),
    ("Now his three children face a strict deadline: every remaining share must reach charity by the end of twenty thirty-four.",
     [("Now his three children face a strict deadline:",
       "Kini ketiga anaknya menghadapi tenggat ketat:", 0, 8),
      ("every remaining share must reach charity",
       "setiap saham yang tersisa harus sampai ke amal", 8, 14),
      ("by the end of twenty thirty-four.",
       "sebelum akhir dua ribu tiga puluh empat.", 14, 20)]),
    ("And every single gift needs all three of them to agree.",
     [("And every single gift needs all three of them to agree.",
       "Dan setiap hadiah harus disetujui ketiganya.", 0, 11)]),
    ("He still lived in the same Omaha house he bought in nineteen fifty-eight, for thirty-one thousand five hundred dollars.",
     [("He still lived in the same Omaha house",
       "Ia masih tinggal di rumah Omaha yang sama", 0, 8),
      ("he bought in nineteen fifty-eight,",
       "yang ia beli pada seribu sembilan ratus lima puluh delapan,", 8, 13),
      ("for thirty-one thousand five hundred dollars.",
       "seharga tiga puluh satu ribu lima ratus dolar.", 13, 19)]),
    ("The world will get its chance to say goodbye: a celebration of life with his friends, and a public tribute at next year's Berkshire annual meeting.",
     [("The world will get its chance to say goodbye:",
       "Dunia akan mendapat kesempatan mengucapkan selamat tinggal:", 0, 9),
      ("a celebration of life with his friends,",
       "sebuah perayaan kehidupan bersama teman-temannya,", 9, 16),
      ("and a public tribute at next year's Berkshire annual meeting.",
       "dan tribut publik di rapat tahunan Berkshire tahun depan.", 16, 26)]),
    ("The richest investor on Earth left quietly.",
     [("The richest investor on Earth left quietly.",
       "Investor terkaya di Bumi pergi dengan tenang.", 0, 7)]),
    ("But the fortune he gave away will keep working for decades.",
     [("But the fortune he gave away will keep working for decades.",
       "Namun kekayaan yang ia berikan akan terus bekerja selama puluhan tahun.", 0, 11)]),
]

def fmt(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

# verify sentence word counts match words.json
idx = 0
en_chunks, id_chunks = [], []
for sent, chunks in SENTENCES:
    n = len(sent.replace("—", " ").split())
    # em-dash is a standalone token in split() but not a display word; count display words
    disp = [x for x in sent.replace("—", " ").split()]
    assert len(disp) == n
    for en, idn, a, b in chunks:
        assert b - a == len(en.replace("—", " ").split()), (en, b - a)
        st = w[idx + a]["start"]; en_t = w[idx + b - 1]["end"]
        en_chunks.append((st, en_t, en))
        id_chunks.append((st, en_t, idn))
    idx += n
assert idx == len(w), (idx, len(w))

def write(path, chunks):
    with open(path, "w") as f:
        for i, (st, en_t, txt) in enumerate(chunks, 1):
            f.write(f"{i}\n{fmt(st)} --> {fmt(en_t)}\n{txt}\n\n")

write(f"{JOB}/captions.en_US.srt", en_chunks)
write(f"{JOB}/captions.id_ID.srt", id_chunks)
write(f"{KIT}/captions.en_US.srt", en_chunks)
write(f"{KIT}/captions.id_ID.srt", id_chunks)
print(f"OK {len(en_chunks)} chunks each; last end {en_chunks[-1][1]:.2f}s")
