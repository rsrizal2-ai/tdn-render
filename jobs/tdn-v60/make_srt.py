import json
w=json.load(open('/home/hatch/workspace/tdn60-work/words.json'))
b=[0,2,13,19,38,46,53,65,77,84,94,100,110,119,128,137,141,149,156,166,174,187,191,195,199]
chunks=list(zip(b,b[1:]))
id_text=[
"Delapan belas bulan.",
"Itulah penempatan maksimum yang dihadapi anak 13 tahun yang didakwa pembunuhan,",
"dan Presiden Trump menuntut retribution.",
"Senin, 7 Desember, Trump menyebut tersangka termuda dalam pembunuhan chef Brooklyn Jacky Liang sebagai animal,",
"dan bilang dia harus membayar harga yang jauh lebih besar.",
"Liang, imigran China berusia 42 tahun, diserang di platform subway Brooklyn",
"pada 25 November saat pulang kerja.",
"Dia meninggal 4 Desember.",
"Pemeriksa medis menyatakan kematiannya sebagai homicide.",
"Jaksa menduga tiga anak di bawah umur terlibat.",
"Anak 17 tahun didakwa sebagai orang dewasa atas pembunuhan tingkat dua.",
"Gadis 15 tahun menghadapi dakwaan yang lebih ringan.",
"Anak termuda berusia 12 tahun saat kejadian, jadi hukum New York menahan kasusnya",
"di Family Court, tempat dia menghadapi dakwaan pembunuhan tingkat dua dan manslaughter.",
"Dia mengajukan penyangkalan umum, dan belum ada yang terbukti di pengadilan.",
"Trump memberikan visa darurat",
"bagi keluarga Liang yang bepergian dari China dan Taiwan.",
"Kontras itulah yang memicu kemarahan.",
"Anak 17 tahun terancam 25 tahun sampai seumur hidup bila terbukti bersalah.",
"Anak 13 tahun terancam maksimal 18 bulan pada awalnya,",
"meski hakim bisa memperpanjangnya 12 bulan setiap kali sampai dia berusia 18 tahun.",
"Pembunuhan yang sama. Dua pengadilan.",
"Dua masa depan yang sangat berbeda.",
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
    open(f'/home/hatch/workspace/the-daily-toon-news/sixtieth-video/{name}','w').write('\n'.join(out))
    print(name,len(chunks))
