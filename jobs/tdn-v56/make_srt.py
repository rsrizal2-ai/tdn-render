import json, os
JOB=os.path.expanduser("~/workspace/tdn-render-wt-tdn56/jobs/tdn-v56")
w=json.load(open(f"{JOB}/words.json"))
C=[
("More than two hundred buildings damaged or destroyed,","Lebih dari dua ratus bangunan rusak atau hancur,",0,8),
("and not one death.","dan tidak ada satu pun kematian.",8,12),
("That is the miracle Siloam Springs is counting","Itulah keajaiban yang dihitung Siloam Springs",12,20),
("after a midnight tornado.","setelah tornado tengah malam.",20,24),
("Just after midnight on Sunday, December sixth,","Tepat setelah tengah malam pada Minggu, 6 Desember,",24,31),
("an EF three tornado tore through Siloam Springs, Arkansas,","tornado EF3 menerjang Siloam Springs, Arkansas,",31,40),
("in about seven minutes.","dalam waktu sekitar tujuh menit.",40,44),
("The National Weather Service estimates winds","Layanan Cuaca Nasional memperkirakan angin",44,50),
("of one hundred thirty-five to one hundred forty-five miles per hour,","135 hingga 145 mil per jam,",50,61),
("along a five point four mile path up to nine hundred yards wide.","di jalur 5,4 mil selebar hingga 900 yard.",61,74),
("Officials say ten homes, seven businesses","Pejabat mengatakan sepuluh rumah, tujuh bisnis",74,80),
("and thirty-five multifamily residences were destroyed.","dan 35 hunian multifamily hancur.",80,86),
("Around fifty mobile homes were hit,","Sekitar lima puluh rumah mobil terkena,",86,92),
("a middle school was heavily damaged, and vehicles were flipped.","sebuah sekolah menengah rusak berat, dan kendaraan terbalik.",92,102),
("At least thirty-six people were injured,","Setidaknya 36 orang terluka,",102,108),
("with twenty-five to thirty taken to hospital.","dengan 25 hingga 30 dibawa ke rumah sakit.",108,115),
("Governor Sarah Huckabee Sanders declared a state of emergency.","Gubernur Sarah Huckabee Sanders menyatakan keadaan darurat.",115,124),
("More than nine thousand customers lost power,","Lebih dari sembilan ribu pelanggan kehilangan listrik,",124,131),
("and schools closed through December ninth.","dan sekolah ditutup hingga 9 Desember.",131,137),
("The tornado was part of an outbreak","Tornado ini bagian dari wabah badai",137,144),
("that prompted more than one hundred warnings across the South.","yang memicu lebih dari seratus peringatan di Selatan.",144,154),
("So how did a storm this violent kill no one?","Jadi bagaimana badai sekuat ini tidak membunuh siapa pun?",154,164),
("Officials call the town fortunate, and the mayor said it plainly:","Pejabat menyebut kota itu beruntung, dan wali kota berkata jelas:",164,175),
("devastation everywhere, but no loss of life.","kehancuran di mana-mana, tetapi tidak ada korban jiwa.",175,182),
("Two hundred buildings. Zero deaths.","Dua ratus bangunan. Nol kematian.",182,187),
("The Daily Toon News.","The Daily Toon News.",187,191),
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
