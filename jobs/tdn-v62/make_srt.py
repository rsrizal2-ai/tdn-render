import json
w=json.load(open('/home/hatch/workspace/tdn62-work/words.json'))
b=[0,3,12,34,51,75,99,113,129,140,151,164,179,183,187]
chunks=list(zip(b,b[1:]))
id_text=[
"Seratus tahun. Satu dinosaurus.",
"Dan sains baru saja memecahnya jadi empat.",
"Velociraptor mongoliensis, pertama ditemukan di Gurun Gobi, Mongolia, pada 1923, dianggap satu spesies selama lebih dari seabad.",
"Tapi studi baru di jurnal P.N.A.S. bilang fosil terkenal itu sebenarnya menyembunyikan empat hewan berbeda.",
"Peneliti dari American Museum of Natural History dan Stony Brook University membuat algoritma statistik, dilatih dari variasi ciri hewan hidup.",
"Alih-alih menebak, algoritma itu fokus pada ciri tengkorak yang terbentuk sejak awal hidup, seperti posisi saraf dan pembuluh darah, yang nyaris tak berubah saat hewan tumbuh.",
"Lalu mereka menjalankannya pada fosil Gobi, kebanyakan digali pada 1990-an.",
"Hasilnya: Velociraptor mongoliensis asli, plus Velociraptor galtuul, dinamai dari kata Mongolia untuk gunung berapi,",
"Velociraptor djadokhtari, dan yang lebih aneh, Pterolestes fenex, genus yang benar-benar baru.",
"Namanya berarti pencuri bulu, dari tonjolan quill di tulangnya.",
"Penulis utama James Napoli bilang para ilmuwan terlalu mengoreksi, mengira perbedaan penentu spesies hanya variasi biasa.",
"Perbandingannya? Seperti menganggap singa, harimau, dan macan tutul itu kucing yang sama.",
"Satu ikon. Empat spesies.",
"The Daily Toon News."]
assert len(id_text)==len(chunks),(len(id_text),len(chunks))
def ts(s):
    ms=int(round(s*1000)); h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); sec,ms=divmod(ms,1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"
for name,texts in [('captions.en_US.srt',None),('captions.id_ID.srt',id_text)]:
    out=[]
    for i,(a,c) in enumerate(chunks):
        start=max(0.1,w[a]['start']); end=w[c-1]['end']
        if i+1<len(chunks): end=min(end,w[chunks[i+1][0]]['start'])
        text=' '.join(x['word'] for x in w[a:c]) if texts is None else texts[i]
        out.append(f"{i+1}\n{ts(start)} --> {ts(end)}\n{text}\n")
    open(f'/home/hatch/workspace/the-daily-toon-news/sixty-second-video/{name}','w').write('\n'.join(out))
    open(f'/home/hatch/workspace/tdn62-work/{name}','w').write('\n'.join(out))
    print(name,len(chunks))
