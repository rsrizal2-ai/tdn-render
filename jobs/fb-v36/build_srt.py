import json

words = json.load(open("words.json"))

def ts(t):
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"

# (first_word_idx, last_word_idx, EN text, ID text)
cues = [
    (0, 10, "Twelve camps underwater overnight, and the storm is not done yet.",
     "Dua belas kamp terendam air semalam, dan badai belum selesai."),
    (11, 18, "Heavy rain flooded twelve displacement camps across Gaza,",
     "Hujan deras membanjiri dua belas kamp pengungsi di Gaza,"),
    (19, 27, "hitting more than four thousand people as they slept.",
     "menimpa lebih dari empat ribu orang saat mereka tidur."),
    (28, 39, "Families woke on soaked mattresses, tents filling with water mixed with sewage,",
     "Keluarga terbangun di atas kasur yang basah kuyup, tenda dipenuhi air bercampur limbah,"),
    (40, 47, "and the rain will keep falling for days.",
     "dan hujan akan terus turun berhari-hari."),
    (48, 55, "Here is the number that should stop you.",
     "Inilah angka yang seharusnya membuatmu berhenti."),
    (56, 65, "The World Health Organization counts more than five hundred seventy",
     "Organisasi Kesehatan Dunia mencatat lebih dari lima ratus tujuh puluh"),
    (66, 76, "suspected meningitis cases since mid October, four times last year's total.",
     "kasus meningitis yang diduga sejak pertengahan Oktober, empat kali lipat dari tahun lalu."),
    (77, 80, "Three people have died.",
     "Tiga orang telah meninggal."),
    (81, 91, "Seventy percent of the cases are babies under one year old.",
     "Tujuh puluh persen kasusnya adalah bayi di bawah satu tahun."),
    (92, 102, "More than a million people still live in tents across Gaza,",
     "Lebih dari satu juta orang masih tinggal di tenda-tenda di Gaza,"),
    (103, 107, "with nowhere dry to go.",
     "tanpa tempat kering untuk pergi."),
    (108, 116, "Aid groups say shelter supplies must get in now,",
     "Kelompok bantuan mengatakan pasokan tempat tinggal harus segera masuk,"),
    (117, 121, "before the next storm hits.",
     "sebelum badai berikutnya datang."),
    (122, 130, "For families sleeping in floodwater, winter is not coming.",
     "Bagi keluarga yang tidur di air banjir, musim dingin belum datang."),
    (131, 134, "It is already here.",
     "Musim dingin sudah ada di sini."),
    (135, 138, "The Daily Toon News.",
     "The Daily Toon News."),
]

def build(path, col):
    out = []
    for i, (a, b, en, idn) in enumerate(cues, 1):
        start = words[a]["start"]
        end = words[b]["end"]
        out.append(f"{i}\n{ts(start)} --> {ts(end)}\n{en if col == 'en' else idn}\n")
    open(path, "w").write("\n".join(out))

build("captions.en_US.srt", "en")
build("captions.id_ID.srt", "id")
print(f"wrote {len(cues)} cues each; last end {words[138]['end']:.2f}s")
