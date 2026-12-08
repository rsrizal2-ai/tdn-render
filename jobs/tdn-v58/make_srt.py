import json
w=json.load(open('/home/hatch/workspace/tdn58-work/words.json'))
chunks=[(0,9),(9,19),(19,34),(34,49),(49,59),(59,69),(69,79),(79,89),(89,96),(96,109),(109,121),(121,130),(130,134),(134,144),(144,151),(151,160),(160,170),(170,175),(175,182),(182,195),(195,199)]
id_text=[
"Empat puluh empat suara baru saja mematahkan tabu delapan puluh satu tahun di Jerman,",
"dan tak ada yang tahu siapa yang memberikan lima suara terpenting itu.",
"Selasa, 8 Desember, Ulrich Siegmund dari AfD sayap kanan jauh terpilih sebagai Menteri-Presiden Saxony-Anhalt.",
"Ia politikus sayap kanan jauh pertama yang memimpin negara bagian Jerman sejak Perang Dunia II,",
"dan partainya kini masuk majelis tinggi parlemen.",
"Ini hitungannya. Parlemen negara bagian punya delapan puluh tiga kursi.",
"Siegmund butuh empat puluh dua suara. Partainya sendiri hanya punya tiga puluh sembilan.",
"Di pemungutan suara rahasia pertama, ia dapat empat puluh satu, kurang satu.",
"Di putaran kedua, tiba-tiba ia punya empat puluh empat.",
"Artinya setidaknya lima anggota parlemen dari partai lain menembus yang disebut firewall,",
"janji partai-partai arus utama untuk tak pernah membantu AfD berkuasa.",
"Karena pemungutan suaranya rahasia, nama mereka tetap tersembunyi.",
"Protes mengganggu kedua putaran.",
"Alarm kebakaran bahkan menghentikan sumpah jabatannya selama lima menit.",
"Lalu Siegmund, mantan penjual parfum berusia tiga puluh enam tahun,",
"mengangkat kabinet delapan laki-laki tanpa satu pun perempuan.",
"Intelijen domestik Jerman mengklasifikasikan AfD sebagai ekstremis sayap kanan terkonfirmasi.",
"Partai itu menolak label tersebut.",
"Kanselir Friedrich Merz berjanji institusi tetap waspada.",
"Tapi firewall itu kini retak, dan lima suara anonim telah membuat sejarah.",
"The Daily Toon News."]
def ts(s):
    ms=int(round(s*1000)); h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); sec,ms=divmod(ms,1000)
    return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"
for name,texts in [('captions.en_US.srt',None),('captions.id_ID.srt',id_text)]:
    out=[]
    for i,(a,b) in enumerate(chunks):
        start=max(0.1,w[a]['start']); end=w[b-1]['end']
        if i+1<len(chunks): end=min(end,w[chunks[i+1][0]]['start'])
        text=' '.join(x['word'] for x in w[a:b]) if texts is None else texts[i]
        out.append(f"{i+1}\n{ts(start)} --> {ts(end)}\n{text}\n")
    open(f'/home/hatch/workspace/the-daily-toon-news/fifty-eighth-video/{name}','w').write('\n'.join(out))
    print(name,len(chunks),'chunks')
