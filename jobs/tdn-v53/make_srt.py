import json, os
JOB=os.path.expanduser("~/workspace/tdn-render-wt-tdn53/jobs/tdn-v53")
w=json.load(open(f"{JOB}/words.json"))
# chunks: (en, id, start_idx, end_idx_exclusive)
C=[
("Five Hamas military chiefs killed in three years.","Lima kepala militer Hamas tewas dalam tiga tahun.",0,8),
("The fifth died before dawn on Sunday,","Yang kelima tewas sebelum fajar pada hari Minggu,",8,15),
("and his death now tests a ceasefire already under strain.","dan kematiannya kini menguji gencatan senjata yang sudah tegang.",15,25),
("An Israeli airstrike hit an apartment","Serangan udara Israel menghantam sebuah apartemen",25,31),
("in a residential building in Gaza City","di gedung permukiman di Kota Gaza",31,38),
("before dawn on December sixth.","sebelum fajar pada 6 Desember.",38,43),
("Among the dead was Nafiz Sobaih, fifty-two,","Di antara yang tewas adalah Nafiz Sobaih, 52 tahun,",43,50),
("the head of Hamas's military wing in Gaza.","kepala sayap militer Hamas di Gaza.",50,58),
("Hamas confirmed Sobaih and three other senior commanders were killed.","Hamas mengonfirmasi Sobaih dan tiga komandan senior lain tewas.",58,68),
("Gaza's Health Ministry said six Palestinians died in total,","Kementerian Kesehatan Gaza mengatakan enam warga Palestina tewas total,",68,77),
("including two children, and twelve others were wounded.","termasuk dua anak, dan dua belas orang lain terluka.",77,85),
("Sobaih had held the job for only about six months.","Sobaih baru menjabat sekitar enam bulan.",85,95),
("He took over after Israel killed his two predecessors,","Ia mengambil alih setelah Israel membunuh dua pendahulunya,",95,104),
("Mohammed Odeh and Izz al-Din al-Haddad, earlier this year.","Mohammed Odeh dan Izz al-Din al-Haddad, awal tahun ini.",104,113),
("He was the third Hamas military leader killed","Ia adalah pemimpin militer Hamas ketiga yang tewas",113,121),
("since Yahya Sinwar died in October twenty twenty-four.","sejak Yahya Sinwar tewas pada Oktober 2024.",121,129),
("Prime Minister Benjamin Netanyahu and Defense Minister Israel Katz","Perdana Menteri Benjamin Netanyahu dan Menteri Pertahanan Israel Katz",129,138),
("said they ordered the strike.","mengatakan mereka memerintahkan serangan itu.",138,143),
("Israel accused Hamas of rebuilding its military strength.","Israel menuduh Hamas membangun kembali kekuatan militernya.",143,151),
("Hamas accused Israel of breaking its commitments,","Hamas menuduh Israel melanggar komitmennya,",151,158),
("while saying it is prepared to disarm in stages under the agreement.","sambil mengatakan siap melucuti senjata bertahap sesuai kesepakatan.",158,170),
("A ceasefire has held since October twenty twenty-five,","Gencatan senjata berlaku sejak Oktober 2025,",170,178),
("but near-daily strikes continue.","tetapi serangan hampir setiap hari berlanjut.",178,182),
("Five chiefs in three years, and still no settled end.","Lima kepala dalam tiga tahun, dan masih belum ada akhir yang pasti.",182,192),
("The Daily Toon News.","The Daily Toon News.",192,196),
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
