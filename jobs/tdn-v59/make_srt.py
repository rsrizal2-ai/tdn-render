import json
w=json.load(open('/home/hatch/workspace/tdn59-work/words.json'))
b=[0,5,9,22,35,43,57,70,76,91,95,110,117,129,137,146,156,163,168,182,192,196]
chunks=list(zip(b,b[1:]))
id_text=[
"Tiga belas koma tiga juta dolar.",
"Untuk satu jaket merah.",
"Dan yang paling gila adalah harga jaket yang sama saat terakhir dijual.",
"Senin, 7 Desember, jaket Thriller Michael Jackson terjual di Julien's Auctions, Abu Dhabi,",
"seharga tiga belas koma tiga juta dolar.",
"Itu menjadikannya pakaian termahal yang pernah terjual dari sebuah video musik.",
"Jackson memakai jaket kulit anak sapi merah permen ini di video Thriller 1983,",
"sebelum berubah menjadi zombie.",
"Desainer Deborah Nadoolman Landis memberinya bahu bersayap,",
"kerah terpahat, gesper perak, dan lapisan sutra merah. Hanya dua yang dibuat.",
"Versi zombie yang dirusak ada di Rock and Roll Hall of Fame, Cleveland.",
"Thriller tayang perdana di MTV pada 2 Desember",
"1983, berdurasi empat belas menit, menelan biaya lima ratus ribu dolar, dan saat itu",
"menjadi video musik termahal yang pernah dibuat.",
"Lelang itu menawarkan lebih dari seratus barang Jackson.",
"Bahkan sarung tangan berpayetnya terjual satu koma lima juta dolar,",
"dan sepatu loafers-nya hampir sembilan ratus ribu.",
"Tapi inilah puncaknya.",
"Jaket yang sama ini terakhir terjual pada 2011 seharga satu koma delapan juta dolar.",
"Lima belas tahun kemudian, satu jaket naik lebih dari tujuh kali lipat.",
"The Daily Toon News."]
assert len(id_text)==len(chunks), (len(id_text),len(chunks))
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
    open(f'/home/hatch/workspace/the-daily-toon-news/fifty-ninth-video/{name}','w').write('\n'.join(out))
    print(name,len(chunks),'chunks')
