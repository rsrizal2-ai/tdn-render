import json, os
JOB=os.path.expanduser("~/workspace/tdn-render-wt-tdn57/jobs/tdn-v57")
w=json.load(open(f"{JOB}/words.json"))
C=[
("Eleven life sentences.","Sebelas hukuman seumur hidup.",0,3),
("Now prosecutors want death,","Kini jaksa menuntut hukuman mati,",3,7),
("and the jury deciding it has no Black members.","dan juri yang memutuskannya tidak punya anggota kulit hitam.",7,16),
("Opening statements began Monday, December seventh, in Buffalo,","Pernyataan pembuka dimulai Senin, 7 Desember, di Buffalo,",16,24),
("in the federal trial of Payton Gendron, twenty-three.","dalam persidangan federal Payton Gendron, 23 tahun.",24,32),
("In twenty twenty-two, he killed ten Black people at a supermarket.","Pada 2022, ia membunuh sepuluh orang kulit hitam di sebuah supermarket.",32,43),
("Three other people were wounded and survived.","Tiga orang lain terluka dan selamat.",43,50),
("He later pleaded guilty under New York state law","Ia kemudian mengaku bersalah menurut hukum negara bagian New York",50,59),
("and is serving eleven life sentences running at the same time.","dan menjalani sebelas hukuman seumur hidup yang berjalan bersamaan.",59,70),
("New York has no death penalty.","New York tidak punya hukuman mati.",70,76),
("Federal prosecutors brought separate hate-crime charges","Jaksa federal mengajukan dakwaan kejahatan kebencian terpisah",76,82),
("that can carry execution,","yang bisa berujung eksekusi,",82,86),
("saying racial hatred drove the attack.","dengan mengatakan kebencian rasial mendorong serangan itu.",86,92),
("His lawyers have said he would plead guilty federally","Pengacaranya mengatakan ia bersedia mengaku bersalah di tingkat federal",92,101),
("if death were taken off the table.","jika hukuman mati dicabut dari meja.",101,108),
("But the twelve-person jury, chosen after months of screening,","Tetapi juri beranggotakan dua belas orang, dipilih setelah penyaringan berbulan-bulan,",108,117),
("has no Black jurors,","tidak memiliki juri kulit hitam,",117,121),
("drawing outrage from some victims' families.","memicu kemarahan sebagian keluarga korban.",121,127),
("The judge denied defense requests to move the trial to New York City","Hakim menolak permintaan pembela memindahkan persidangan ke Kota New York",127,140),
("and to dismiss the case over jury-pool representation.","dan membatalkan kasus soal representasi kelompok calon juri.",140,148),
("First, jurors decide guilt.","Pertama, juri memutuskan bersalah atau tidak.",148,152),
("If they convict, a separate penalty phase decides life or death,","Jika terbukti bersalah, fase hukuman terpisah memutuskan hidup atau mati,",152,163),
("and death requires all twelve to agree.","dan hukuman mati butuh persetujuan semua dua belas juri.",163,170),
("The trial could run into February twenty twenty-seven.","Persidangan bisa berjalan sampai Februari 2027.",170,178),
("Eleven life sentences were not the end.","Sebelas hukuman seumur hidup bukanlah akhir.",178,185),
("The Daily Toon News.","The Daily Toon News.",185,189),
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
