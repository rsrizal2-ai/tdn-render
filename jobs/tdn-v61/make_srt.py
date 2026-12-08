import json
w=json.load(open('/home/hatch/workspace/tdn61-work/words.json'))
b=[0,4,7,19,30,37,44,55,60,64,69,77,85,91,98,105,110,113,122,135,146,155,163,170,176,182,190,194]
chunks=list(zip(b,b[1:]))
id_text=[
"Tiga ratus juta bintang.",
"Dalam satu gambar.",
"Dan itu baru permulaan dari kemampuan teleskop ini.",
"Senin, 7 Desember, NASA merilis tujuh gambar sains pertama",
"dari Teleskop Antariksa Nancy Grace Roman,",
"di sebuah pertemuan sains di San Francisco.",
"Yang terbesar adalah mosaik inti Bima Sakti yang padat,",
"sekitar dua puluh enam ribu tahun cahaya jauhnya.",
"Dua puluh delapan tampilan digabungkan.",
"Lebih dari sepuluh miliar piksel.",
"Tiga ratus juta bintang dalam satu bingkai.",
"Gambar lain menunjukkan Cosmic Cliffs di Nebula Carina",
"dalam satu koma tiga miliar piksel,",
"dengan sekitar dua koma lima juta bintang.",
"Administrator NASA, Jared Isaacman, menyebut gambar itu",
"relatif sederhana untuk standar Roman.",
"Inilah alasannya.",
"Cermin Roman ukurannya kira-kira sama dengan Hubble,",
"tapi pandangan langitnya setidaknya seratus kali lebih lebar,",
"dan ia bisa memindai langit kira-kira seribu kali lebih cepat.",
"Roman diluncurkan pada 30 Agustus, lebih awal dan di bawah anggaran.",
"Peluncurannya begitu presisi",
"hingga bahan bakarnya cukup untuk setidaknya dua puluh dua tahun,",
"lebih dari dua kali lipat rencana sepuluh tahun.",
"Operasi sains penuh dimulai Januari.",
"Tiga ratus juta bintang itu baru pemanasan.",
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
    open(f'/home/hatch/workspace/the-daily-toon-news/sixty-first-video/{name}','w').write('\n'.join(out))
    print(name,len(chunks),'chunks')
