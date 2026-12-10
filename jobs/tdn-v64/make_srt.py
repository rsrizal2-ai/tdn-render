import json
w=json.load(open('/home/hatch/workspace/tdn64-work/words.json'))
b=[0,5,22,40,49,64,74,94,110,122,141,148,158,167,174,182,186,189,195,199]
chunks=list(zip(b,b[1:]))
id_text=[
"Dani Alves akhirnya bebas.",
"Pengadilan tertinggi Spanyol menutup kasus yang membuat legenda sepak bola itu mendekam di balik jeruji selama empat belas bulan.",
"Rabu, 9 Desember, Mahkamah Agung Spanyol dengan suara bulat menguatkan pembebasan mantan bek Brasil dan Barcelona itu.",
"Mahkamah menolak banding dari jaksa dan dari pelapor.",
"Ini pemain yang memenangi puluhan gelar bersama Barcelona, Juventus, dan Paris Saint-Germain,",
"dua Copa America bersama Brasil, dan emas Olimpiade di usia tiga puluh delapan tahun.",
"Alves divonis pada Februari 2024 dalam kasus kekerasan seksual, dan dihukum empat tahun enam bulan penjara.",
"Ia sudah dipenjara sejak Januari 2023, dan keluar pada Maret 2024",
"setelah membayar jaminan satu juta euro dan menyerahkan paspornya.",
"Lalu, pada 2025, pengadilan Catalonia membatalkan vonis itu dalam banding, menilai buktinya tidak cukup kuat.",
"Jaksa menantang putusan itu. Pelapor juga.",
"Kini Mahkamah Agung menyatakan para hakim Catalonia bertindak wajar.",
"Bukti yang ada tidak menggugurkan asas praduga tak bersalah.",
"Dan mahkamah menekankan satu hal penting:",
"bukti yang tidak cukup bukan berarti pelapor berbohong.",
"Empat belas bulan di penjara.",
"Sebuah vonis terhapus.",
"Dan kini pintu terakhir tertutup.",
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
    open(f'/home/hatch/workspace/the-daily-toon-news/sixty-fourth-video/{name}','w').write('\n'.join(out))
    open(f'/home/hatch/workspace/tdn64-work/{name}','w').write('\n'.join(out))
    print(name,len(chunks))
