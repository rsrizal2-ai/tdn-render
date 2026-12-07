import json, os
JOB=os.path.expanduser("~/workspace/tdn-render-wt-tdn54/jobs/tdn-v54")
w=json.load(open(f"{JOB}/words.json"))
C=[
("Vincent Bolloré offered a handshake.","Vincent Bolloré mengulurkan tangan untuk berjabat tangan.",0,5),
("He got a slap in the face, and the real trial had not even started.","Ia justru ditampar, dan sidang sebenarnya bahkan belum dimulai.",5,20),
("Outside a Paris courtroom on Monday, December seventh,","Di luar ruang sidang Paris pada Senin, 7 Desember,",20,28),
("an unidentified white-haired man in a suit approached the French billionaire.","seorang pria berambut putih tak dikenal berjas mendekati miliarder Prancis itu.",28,39),
("Bolloré held out his hand to shake.","Bolloré mengulurkan tangannya untuk berjabat tangan.",39,46),
("Instead, the man slapped him, pointed his finger, and shouted, \"You are a thief.\"","Sebaliknya, pria itu menamparnya, menunjuk, dan berteriak, \"Kau pencuri.\"",46,60),
("He also shouted that Bolloré had stolen from Michel Rocard,","Ia juga berteriak bahwa Bolloré telah mencuri dari Michel Rocard,",60,70),
("the former French prime minister who died in twenty sixteen.","mantan perdana menteri Prancis yang meninggal pada 2016.",70,80),
("Police restrained the man and took him into custody.","Polisi menahan pria itu dan membawanya ke tahanan.",80,89),
("Paris prosecutors opened a preliminary investigation into premeditated assault.","Jaksa Paris membuka penyelidikan awal atas dugaan penyerangan berencana.",89,98),
("A shaken Bolloré then walked into court.","Bolloré yang terguncang lalu masuk ke pengadilan.",98,105),
("Inside, the seventy-four-year-old media tycoon faces corruption and breach-of-trust charges","Di dalam, taipan media berusia 74 tahun itu menghadapi dakwaan korupsi dan pelanggaran kepercayaan",105,115),
("alongside two former executives.","bersama dua mantan eksekutif.",115,119),
("His empire spans media, including France's CNews channel, plus plantations and logistics interests.","Imperiumnya mencakup media, termasuk saluran CNews Prancis, serta perkebunan dan logistik.",119,132),
("Prosecutors allege they supported candidates in Togo and Guinea","Jaksa menduga mereka mendukung kandidat di Togo dan Guinea",132,141),
("who later granted lucrative port concessions to Bolloré's group.","yang kemudian memberi konsesi pelabuhan menguntungkan kepada grup Bolloré.",141,150),
("Bolloré denies wrongdoing.","Bolloré membantah melakukan kesalahan.",150,153),
("The trial is scheduled to run until December seventeenth,","Sidang dijadwalkan berlangsung hingga 17 Desember,",153,162),
("and he faces up to ten years in prison if convicted.","dan ia menghadapi hingga sepuluh tahun penjara jika terbukti bersalah.",162,173),
("One slap before the hearing.","Satu tamparan sebelum sidang.",173,178),
("Now the court decides the far bigger accusation.","Kini pengadilan memutuskan tuduhan yang jauh lebih besar.",178,186),
("The Daily Toon News.","The Daily Toon News.",186,190),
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
