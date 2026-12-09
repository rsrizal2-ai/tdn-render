import json
w=json.load(open('/home/hatch/workspace/tdn65-work/words.json'))
b=[0,2,5,14,32,40,50,56,59,65,81,85,94,101,111,115,127,135,140,153,157,168,172,174,185,189]
chunks=list(zip(b,b[1:]))
id_text=[
"Dua puluh poin.",
"Memphis hanya sembilan belas.",
"Satu pemain mencetak lebih banyak poin daripada satu tim penuh dalam satu kuarter.",
"Selasa malam di Memphis, Victor Wembanyama membuka semifinal NBA Cup seolah pertandingan itu sudah miliknya.",
"Dia mencapai dua digit poin dalam waktu kurang dari tiga menit.",
"Empat tembakan tiga angka kemudian, dia punya dua puluh poin dalam sembilan menit.",
"San Antonio unggul dua puluh delapan lawan sembilan belas.",
"Wembanyama punya dua puluh.",
"Seluruh pemain Memphis digabung hanya sembilan belas.",
"Itu poin terbanyak yang pernah dicetak siapa pun dalam satu kuarter semifinal NBA Cup.",
"Dan Memphis tidak pernah pulih.",
"Spurs tidak pernah tertinggal, memperlebar keunggulan jadi dua puluh,",
"dan menang seratus sembilan lawan sembilan puluh satu.",
"Wembanyama finis dengan tiga puluh lima poin, empat belas rebound dan tiga blok.",
"Stephon Castle menambah dua puluh.",
"Itu sepuluh pertandingan beruntun dengan setidaknya dua puluh lima poin untuk Wembanyama,",
"dan San Antonio sekarang dua puluh menang, lima kalah.",
"Tapi inilah puncaknya.",
"Untuk tahun kedua beruntun, Spurs masuk final NBA Cup.",
"Jumat ini di Indianapolis,",
"Boston sudah menunggu, setelah mengalahkan Atlanta seratus sebelas lawan sembilan puluh tujuh.",
"Wembanyama melawan Jayson Tatum.",
"Satu trofi.",
"Dan kalau Selasa itu peringatannya, Boston sebaiknya siap-siap.",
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
    open(f'/home/hatch/workspace/the-daily-toon-news/sixty-fifth-video/{name}','w').write('\n'.join(out))
    open(f'/home/hatch/workspace/tdn65-work/{name}','w').write('\n'.join(out))
    print(name,len(chunks))
