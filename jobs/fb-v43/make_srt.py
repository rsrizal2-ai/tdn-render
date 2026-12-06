import json, sys
w=json.load(open('words.json'))
toks=[]
for ln in open('script.txt').read().splitlines():
    toks += ln.split()
sent_end=set(i for i,t in enumerate(toks) if t.endswith(('.','?','!')))
assert len(toks)==len(w), (len(toks),len(w))
cues=[]; cur=[]
for i,x in enumerate(w):
    cur.append(i)
    if len(cur)==4 or i in sent_end:
        cues.append(cur); cur=[]
if cur: cues.append(cur)
def fmt(s):
    ms=int(round(s*1000)); h=ms//3600000; m=(ms%3600000)//60000; sec=(ms%60000)//1000; mss=ms%1000
    return f"{h:02d}:{m:02d}:{sec:02d},{mss:03d}"
def write_srt(path, texts):
    assert len(texts)==len(cues),(len(texts),len(cues))
    out=[]
    for n,(idxs,txt) in enumerate(zip(cues,texts),1):
        st=w[idxs[0]]['start']
        en=w[idxs[-1]]['end'] if n==len(cues) else w[cues[n][0]]['start']
        out.append(f"{n}\n{fmt(st)} --> {fmt(en)}\n{txt}\n")
    open(path,'w').write("\n".join(out))
    print(f"wrote {path}: {len(cues)} cues")
en=[" ".join(w[i]['word'] for i in c) for c in cues]
id_texts=[
"Empat remaja",
"Satu teman sekelas tewas",
"Pembunuhan berencana",
"Silva baru tujuh belas tahun,",
"siswi kelas dua belas di",
"Malang, Jawa Timur",
"Ia meninggal pada malam",
"Rabu, dua puluh lima November,",
"setelah diduga diserang",
"beramai-ramai oleh",
"teman-teman sekolahnya",
"Pada dua Desember,",
"Polda Jawa Timur mendakwa",
"empat tersangka utama dengan",
"pembunuhan berencana",
"Para tersangka berusia enam belas,",
"enam belas, tujuh belas, dan enam belas",
"Karena masih di bawah umur,",
"mereka terancam sepuluh hingga",
"tiga belas tahun penjara",
"Di hari yang sama, polisi",
"memeragakan lima puluh adegan",
"dalam rekonstruksi tertutup,",
"disaksikan jaksa dan",
"pengacara keluarga",
"Empat tersangka lagi ditetapkan",
"sehari sebelumnya",
"Delapan orang semuanya.",
"Semuanya bisa dijerat",
"pasal pembunuhan yang sama",
"Protes mengguncang kota",
"Kapolres Malang",
"dikenai sanksi administratif",
"Kasus ini dialihkan ke",
"Polda Jawa Timur",
"Delapan tersangka",
"Satu siswi tewas",
"Akankah pengadilan memberikan",
"keadilan?",
"The Daily Toon News",
]
write_srt(sys.argv[1],en)
write_srt(sys.argv[2],id_texts)
