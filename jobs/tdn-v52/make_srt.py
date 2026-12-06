#!/usr/bin/env python3
"""Build captions.en_US.srt + captions.id_ID.srt for TDN #52 from words.json.
Chunks follow the sentence list; splits are by word offsets within each sentence.
ID chunks mirror the EN chunk splits."""
import json, os
JOB = os.path.dirname(os.path.abspath(__file__))
w = json.load(open(f"{JOB}/words.json"))
SENTENCES = [
 ("America just executed a soldier by firing squad — the first time since nineteen forty-five.",
  [("America just executed a soldier by firing squad", "Amerika baru saja mengeksekusi seorang prajurit dengan regu tembak", 0, 8),
   ("the first time since nineteen forty-five.", "pertama kalinya sejak 1945.", 8, 14)]),
 ("And the man in the chair was one of its own.",
  [("And the man in the chair was one of its own.", "Dan pria di kursi itu adalah prajuritnya sendiri.", 0, 11)]),
 ("On Saturday at Fort Hood, Texas, former Army major Nidal Hasan was pronounced dead at one seventeen p.m., aged fifty-six.",
  [("On Saturday at Fort Hood, Texas,", "Hari Sabtu di Fort Hood, Texas,", 0, 6),
   ("former Army major Nidal Hasan was pronounced dead", "mantan mayor Angkatan Darat Nidal Hasan dinyatakan meninggal", 6, 14),
   ("at one seventeen p.m., aged fifty-six.", "pukul 13.17, dalam usia 56 tahun.", 14, 20)]),
 ("Seventeen years ago, at this same base, Hasan — an Army psychiatrist about to deploy to Afghanistan — opened fire on fellow soldiers.",
  [("Seventeen years ago, at this same base,", "Tujuh belas tahun lalu, di pangkalan yang sama ini,", 0, 7),
   ("Hasan — an Army psychiatrist about to deploy to Afghanistan —", "Hasan — psikiater Angkatan Darat yang akan ditugaskan ke Afghanistan —", 7, 16),
   ("opened fire on fellow soldiers.", "menembaki rekan-rekan prajuritnya.", 16, 21)]),
 ("Thirteen people were killed.",
  [("Thirteen people were killed.", "Tiga belas orang tewas.", 0, 4)]),
 ("Thirty-two were wounded.",
  [("Thirty-two were wounded.", "Tiga puluh dua orang terluka.", 0, 3)]),
 ("He was sentenced to death in twenty thirteen.",
  [("He was sentenced to death in twenty thirteen.", "Ia divonis mati pada 2013.", 0, 8)]),
 ("This was the first American military execution since nineteen sixty-one.",
  [("This was the first American military execution", "Ini eksekusi militer Amerika pertama", 0, 7),
   ("since nineteen sixty-one.", "sejak 1961.", 7, 10)]),
 ("Fourteen volunteer soldiers formed the squad: four with live rounds, nine with blanks, one officer in command.",
  [("Fourteen volunteer soldiers formed the squad:", "Empat belas prajurit sukarelawan membentuk regu itu:", 0, 6),
   ("four with live rounds, nine with blanks,", "empat dengan peluru tajam, sembilan peluru kosong,", 6, 13),
   ("one officer in command.", "satu perwira memimpin.", 13, 17)]),
 ("Fifty-five victims and family members watched, alongside journalists from Reuters and Fox News.",
  [("Fifty-five victims and family members watched,", "Lima puluh lima korban dan anggota keluarga menyaksikan,", 0, 6),
   ("alongside journalists from Reuters and Fox News.", "bersama jurnalis dari Reuters dan Fox News.", 6, 13)]),
 ("His lawyers fought to the final minutes.",
  [("His lawyers fought to the final minutes.", "Pengacaranya berjuang hingga menit-menit terakhir.", 0, 7)]),
 ("The Supreme Court refused to pause the execution on Friday, then rejected a second emergency appeal minutes before it began.",
  [("The Supreme Court refused to pause the execution on Friday,", "Mahkamah Agung menolak menunda eksekusi pada hari Jumat,", 0, 10),
   ("then rejected a second emergency appeal", "lalu menolak banding darurat kedua", 10, 16),
   ("minutes before it began.", "beberapa menit sebelum eksekusi dimulai.", 16, 20)]),
 ("President Trump, who approved the firing squad in October, called it an act of justice.",
  [("President Trump, who approved the firing squad in October,", "Presiden Trump, yang menyetujui regu tembak itu pada Oktober,", 0, 9),
   ("called it an act of justice.", "menyebutnya tindakan keadilan.", 9, 15)]),
 ("Survivor Kimberly Munley said: justice finally came today.",
  [("Survivor Kimberly Munley said:", "Penyintas Kimberly Munley berkata:", 0, 4),
   ("justice finally came today.", "keadilan akhirnya datang hari ini.", 4, 8)]),
 ("Seventeen years on, at the same base, the sentence was carried out.",
  [("Seventeen years on, at the same base,", "Tujuh belas tahun kemudian, di pangkalan yang sama,", 0, 7),
   ("the sentence was carried out.", "hukuman itu dilaksanakan.", 7, 12)]),
 ("For the families of the thirteen, the long wait is over.",
  [("For the families of the thirteen,", "Bagi keluarga ketiga belas korban,", 0, 6),
   ("the long wait is over.", "penantian panjang itu berakhir.", 6, 11)]),
 ("The Daily Toon News.",
  [("The Daily Toon News.", "The Daily Toon News.", 0, 4)]),
]
def ts(s):
    ms = int(round(s * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); sec, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"
en, idn, idx, n = [], [], 0, 0
for sent, chunks in SENTENCES:
    for en_t, id_t, a, b in chunks:
        n += 1
        start, end = w[idx + a]["start"], w[idx + b - 1]["end"]
        en.append(f"{n}\n{ts(start)} --> {ts(end)}\n{en_t}\n")
        idn.append(f"{n}\n{ts(start)} --> {ts(end)}\n{id_t}\n")
    idx += len(sent.replace("—", " ").split()) if False else sum(1 for _ in [0]) * 0 + (chunks[-1][3])
assert idx == len(w), (idx, len(w))
open(f"{JOB}/captions.en_US.srt", "w").write("\n".join(en))
open(f"{JOB}/captions.id_ID.srt", "w").write("\n".join(idn))
print(f"OK {n} chunks, {idx} words")
