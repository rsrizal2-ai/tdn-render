import json
w=json.load(open('/home/hatch/workspace/tdn63-work/words.json'))
b=[0,5,18,30,46,60,67,72,83,102,108,118,132,137,145,158,176,185,189]
chunks=list(zip(b,b[1:]))
id_text=[
"Lima ratus tujuh puluh tahun cahaya jaraknya.",
"Dua lubang hitam supermasif, lebih dekat daripada pasangan terkonfirmasi mana pun di alam semesta muda.",
"Rabu, 9 Desember, Observatorium Sinar-X Chandra NASA mengonfirmasi pasangan pemecah rekor itu.",
"Kita melihat mereka seperti saat alam semesta baru berusia sekitar dua miliar tahun.",
"Setiap lubang hitam beratnya setidaknya sepuluh juta kali Matahari.",
"Salah satunya bisa mencapai dua puluh tiga juta massa Matahari.",
"Dan keduanya masih tumbuh.",
"Pada jarak itu, teleskop tertajam sekalipun tidak bisa memisahkan mereka sendiri.",
"Galaksi di depannya membengkokkan dan memperbesar cahaya mereka, lensa kosmik alami yang membuat astronom bisa memisahkan pasangan itu.",
"Cerita yang paling mungkin adalah tabrakan.",
"Dua galaksi besar bergabung, masing-masing membawa lubang hitamnya sendiri,",
"dan gravitasi bintang serta gas di sekitarnya telah menyeret para raksasa itu ke tengah.",
"Tapi inilah kejutannya.",
"Mereka belum terikat satu sama lain.",
"Untuk terkunci bersama, mereka harus menyusut sampai jauh di bawah seratus tahun cahaya.",
"Lalu mereka mungkin berputar masuk, mengguncang ruang-waktu dengan gelombang gravitasi, dan bergabung menjadi satu lubang hitam yang lebih besar,",
"proses yang bisa memakan waktu sekitar dua miliar tahun.",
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
    open(f'/home/hatch/workspace/the-daily-toon-news/sixty-third-video/{name}','w').write('\n'.join(out))
    open(f'/home/hatch/workspace/tdn63-work/{name}','w').write('\n'.join(out))
    print(name,len(chunks))
