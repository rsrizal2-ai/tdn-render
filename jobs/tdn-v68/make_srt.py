import json
w=json.load(open('/home/hatch/workspace/tdn68-work/words.json'))
b=[0,15,29,43,47,56,62,64,72,92,104,121,129,147,153,171,187,191]
chunks=list(zip(b,b[1:]))
id_text=[
"Gajah sepuluh ton. Lebih dari lima ratus alat batu. Dua koma enam juta tahun lalu.",
"Di wilayah Afar, Ethiopia, arkeolog menemukan situs pembantaian gajah tertua yang diketahui di Bumi.",
"Satu gajah punah, beratnya sekitar sepuluh ton, terbaring di samping ratusan serpihan batu tajam.",
"Angkanya mencengangkan.",
"Lebih dari tujuh ratus lima puluh fragmen tulang dan gigi.",
"Lima ratus tiga belas alat batu serpih.",
"Dua batu palu.",
"Dan empat bekas potongan pada satu tulang rusuk kanan.",
"Kerabat kuno kita membawa lebih dari empat puluh pon batu dari tempat lain, lalu membuat pisau mereka tepat di samping bangkai itu.",
"Mereka tidak sendirian, dan setiap menit di samping bangkai itu berbahaya.",
"Bekas gigitan buaya dan kotoran fosil hyena menunjukkan saingan lapar memperebutkan pesta raksasa yang sama.",
"Tidak ada bukti mereka membunuh gajah itu.",
"Gajah itu mungkin mati di tepi danau, dan mereka bergerak cepat mengiris daging dan lemaknya.",
"Inilah rekor yang dihancurkannya.",
"Ini terjadi sekitar delapan ratus dua puluh ribu tahun sebelum pembantaian gajah tertua sebelumnya, di Olduvai, Tanzania.",
"Jauh sebelum manusia modern, leluhur kita sudah bekerja sama membongkar raksasa sepuluh ton.",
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
    open(f'/home/hatch/workspace/the-daily-toon-news/sixty-eighth-video/{name}','w').write('\n'.join(out))
    open(f'/home/hatch/workspace/tdn68-work/{name}','w').write('\n'.join(out))
    print(name,len(chunks))
