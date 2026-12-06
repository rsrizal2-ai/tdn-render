# FB #48 — PLAN (FB 08:00 slot, premake 7 Dec 2026)

**Story:** Reko Diq copper-gold mine, Balochistan — final official count:
8 hostages dead (1 Australian, 2 South Africans, 5 Pakistanis) after the
siege; attack Sat 5 Dec 2026 with a 2,000 kg car bomb; 19 hostages freed
alive in the rescue; a soldier also died and all 7 attackers were killed;
1,000+ workers evacuated; owner Barrick suspended all operations; the
mine holds one of the world's largest untapped copper-gold deposits; the
Balochistan Liberation Front claimed the attack and said foreign workers
were among the hostages. This is the NEW development vs FB #35 (batch
6 Dec, "5 dead during the operation") — the angle is the final count +
the foreign victims.
**Why it qualifies:** the starkest possible hook (8 dead, 3 foreigners),
a concrete payoff (the 1 / 2 / 5 breakdown), an open question (what
happens to the mine and the families?).
**Verification (7 Dec 2026):** Reuters 6 Dec (2,000 kg car bomb, 23
hostages taken / 19 freed, 347 foreigners + 1,356 Pakistanis in camp);
BBC (8 killed: 1 Australian, 2 South Africans, 5 Pakistanis; 7 attackers
killed; 14 wounded; Barrick: 4 employees + 4 contractors killed);
CNN (9 total dead incl. 1 soldier; Naqvi: 23 hostages, 19 freed, 4
killed; BLF claimed; Barrick suspended operations); AP via TBS News
(8 hostages incl. 3 foreigners; 7 attackers dead; 1 soldier killed);
Pakistan Foreign Office via Daily Jagran (8 hostages: 5 Pakistani,
1 Australian, 2 South African; 7 militants dead; 1,000+ evacuated).
DROPPED: the "23 hostages taken" figure — it does not add up with
19 freed + 8 killed across briefings, so the script states no total
hostage count. No BLF casualty claims used. No fallback needed; the
story passed the verification gate.
**Not today's other stories:** different from all other 7 Dec kits
(FB #46 Nvidia, FB #47 — checked against marker + log).

**Script:** 136 words, 47.20 s aligned (136/136), voiceover avocado_v2:MAI_03 @110.
spoken.json overrides (all real-word fragments): Reko → "wreck oh",
Diq → "dee k", Balochistan → "bah low cheese tan".
**Scenes (8):** S1 hook board 8 HOSTAGES DEAD / 3 WERE FOREIGNERS over a
dusk desert camp, headframe + miners + soldier · S2 gunmen + explosion
glow, boards GUNMEN STORMED THE MINE → 2,000 KG CAR BOMB · S3 soldier
escorting miners, boards 19 FREED ALIVE → 8 WERE KILLED · S4 payoff
board 1 AUSTRALIAN / 2 SOUTH AFRICANS / 5 PAKISTANIS · S5 1 SOLDIER
LOST / 7 ATTACKERS KILLED · S6 1,000+ EVACUATED → OPERATIONS SUSPENDED ·
S7 headframes + gold glow, ONE OF THE WORLD'S LARGEST COPPER-GOLD
DEPOSITS · S8 BLF CLAIMED THE ATTACK → 3 FAMILIES WAITING FOR ANSWERS
signs → brand sign THE DAILY TOON NEWS high at y=8.2.
**CUTS:** [0, 6.48, 13.66, 19.16, 22.54, 26.75, 32.98, 37.38, 47.20] — from
words.json sentence starts.
**SFX:** 12 sparse events; mix normalised −15 LUFS (−15.8 measured, −1.5 dBTP).
**Release slot:** FB 08:00 (batch 7 Dec 2026, FB Page The Daily Toon News only).

**Stills QA:** run 47686876876 (round 1) — all 16 frames read; defects: (1)
S8 signs text too small (sizes 130/110/100 on a 2904px canvas); (2) frame
480 caught the "19 FREED ALIVE" board mid-pop. Fixed: S8 sign sizes
130/110/100 -> 170/160/130, stills frames 480 -> 510, 1140 -> 1160 (full
pop). Run 47688658291 (round 2) PASS, all 16 frames read.
**Render:** run 47690231765 — SUCCESS (~50 min). MP4 verified locally:
1080x1920, 30 fps, 47.36 s, 26.7 MB, −15.7 LUFS integrated, −4.47 dBTP.
MP4 frame grabs (0.5s hook / 23.5s mid / 46.5s closing) all PASS — hook
board big and clear, mid board readable, brand sign high and clear.
Minor cosmetic note (not re-rendered): the S5 mid scene is dark (night
palette) with a large empty upper half.
**Captions:** 24 cues each, built from words.json timings; ID track is the
display track per the FB Page route.
