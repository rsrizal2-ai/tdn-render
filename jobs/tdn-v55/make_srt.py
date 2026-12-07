import json, os
JOB=os.path.expanduser("~/workspace/tdn-render-wt-tdn55/jobs/tdn-v55")
w=json.load(open(f"{JOB}/words.json"))
# chunks: (en, id, start_idx, end_idx_exclusive)
C=[
("Two laps left, and Max Verstappen stole the Abu Dhabi finale.","Dua lap tersisa, dan Max Verstappen mencuri final Abu Dhabi.",0,11),
("And a five-second penalty then flipped third place by one point.","Lalu penalti lima detik membalik posisi ketiga dengan selisih satu poin.",11,22),
("Verstappen started fourth, fell as low as sixth, then charged back on soft tyres.","Verstappen start keempat, sempat turun ke keenam, lalu menyerang balik dengan ban lunak.",22,36),
("He passed champion Kimi Antonelli, swept by Lando Norris,","Ia melewati sang juara Kimi Antonelli, menyapu Lando Norris,",36,45),
("and hunted down Oscar Piastri.","dan memburu Oscar Piastri.",45,50),
("With two laps remaining, Verstappen dived past Piastri","Dengan dua lap tersisa, Verstappen menyalip Piastri",50,58),
("and won by one point six seven two seconds.","dan menang dengan selisih 1,672 detik.",58,67),
("It was his record sixth victory at Yas Marina,","Itu kemenangan keenamnya yang memecahkan rekor di Yas Marina,",67,76),
("and the seventy-sixth win of his career.","dan kemenangan ke-76 dalam kariernya.",76,83),
("Antonelli finished third, ending his season as","Antonelli finis ketiga, mengakhiri musimnya sebagai",83,90),
("Formula One's youngest champion ever, aged twenty.","juara termuda Formula Satu sepanjang masa, berusia 20 tahun.",90,97),
("He won ten races, scored four hundred forty-two points,","Ia memenangi sepuluh balapan, meraih 442 poin,",97,106),
("and finished one hundred one points clear of Verstappen.","dan finis 101 poin di depan Verstappen.",106,115),
("He is also the first Italian champion since Alberto Ascari in nineteen fifty-three.","Ia juga juara Italia pertama sejak Alberto Ascari pada 1953.",115,128),
("Then came the twist. Norris crossed fourth,","Lalu datang plot twist-nya. Norris finis keempat,",128,135),
("but stewards gave him five seconds for leaving the track","tetapi steward memberinya lima detik karena keluar lintasan",135,144),
("and gaining a lasting advantage against George Russell.","dan meraih keuntungan bertahan melawan George Russell.",144,153),
("Norris dropped to fifth.","Norris turun ke posisi kelima.",153,157),
("Red Bull took third in the constructors' standings,","Red Bull merebut posisi ketiga klasemen konstruktor,",157,165),
("four hundred eighty-five points to McLaren's four hundred eighty-four.","485 poin berbanding 484 poin milik McLaren.",165,174),
("McLaren disagrees and is evaluating a right of review,","McLaren tidak setuju dan sedang mengevaluasi hak peninjauan ulang,",174,183),
("so that final order remains provisional.","jadi urutan akhir itu masih sementara.",183,189),
("Two laps, five seconds, one point.","Dua lap, lima detik, satu poin.",189,195),
("The Daily Toon News.","The Daily Toon News.",195,199),
]
def ts(s):
 ms=int(round(s*1000)); h,ms=divmod(ms,3600000); m,ms=divmod(ms,60000); sec,ms=divmod(ms,1000)
 return f"{h:02d}:{m:02d}:{sec:02d},{ms:03d}"
en=[];idn=[]
for n,(e,i,a,b) in enumerate(C,1):
 st,en_=w[a]["start"],w[b-1]["end"]
 en.append(f"{n}\n{ts(st)} --> {ts(en_)}\n{e}\n"); idn.append(f"{n}\n{ts(st)} --> {ts(en_)}\n{i}\n")
assert C[-1][3]==len(w)
open(f"{JOB}/captions.en_US.srt","w").write("\n".join(en))
open(f"{JOB}/captions.id_ID.srt","w").write("\n".join(idn))
print(len(C),"chunks",len(w),"words")
