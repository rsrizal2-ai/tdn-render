# TDN v37 — Europe Bought More Electrics Than Petrol, For a Full Year

Story: Battery-electric cars outsold petrol-only cars across the EU for
the first time over a 12-month period ending October 2026 (Ember EV Sales
Data Tracker, published 2 Dec 2026): 2.6M BEVs vs 2.5M petrol; BEV +49%,
petrol -20%; shares 23% vs 22%. Electrics led every month June-October;
from August they outsold petrol and diesel combined. October share 29.6%;
September record 29.7%. ACEA Jan-Oct 2026: BEV 2,211,071 (+50.0%) vs
petrol 1,962,607 (-20.1%), a gap of 248,464. Germany and France drove 61%
of BEV growth; electrics outsold petrol in 12 of 27 member states; Denmark
BEV share 81.3%. Hybrids still the biggest segment (36% Jan-Oct) but they
burn petrol. Twist: battery cars are still under 3% of all cars on
European roads.

Verification: every core claim in >= 2 independent sources — Ember EV
Sales Data Tracker (2 Dec 2026, via Softonic + baba-int: 2.6M vs 2.5M,
23% vs 22%, +49% vs -20%, Jun-Oct lead, Aug petrol+diesel combined,
29.6% Oct, 29.7% Sep record, 12 countries, Denmark 81.3%, Germany+France
61%); ACEA release 24 Nov 2026 (via baba-int: Jan-Oct BEV 2,211,071
+50.0%, petrol 1,962,607 -20.1%, hybrids 36%). The December 2025 monthly
first (217,898 vs 216,492) is background only — the script uses the
12-month milestone. Verified 3 Dec 2026.
Excluded: the "less than half the cost per km vs diesel when charged at
home" claim (single-source, not needed); any claim about the 2035 ICE ban
(background, not in script).

Script: 190 words, Helio avocado_v2:MAI_03 at speed 110, raw 73.03 s,
trimmed 66.25 s. Alignment 190/190 (pocketsphinx, .venv-align;
spoken.json overrides: twenty-three, twenty-two, twenty-nine,
twenty-seven, thirty-six, electrics).
Mix: -15.6 LUFS integrated, TP -1.4 dBTP, 17 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 8.88, 18.63, 33.15, 46.10, 56.54, 66.25] — 1990 frames @30fps.
Composition: TdnV37, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Europe Bought More Electrics Than Petrol, For a Full Year"
Kit: ~/workspace/the-daily-toon-news/thirty-seventh-video/
Production only — the 23:00 session releases (YouTube/TikTok only, no IG).

Stills QA:
- Round 1 — run 46933756694 (frames 15/300/600/1050/1450/1750/1930): hook board clean; S2 bars not yet grown at f300 (timing); S3 OK; S4 DEFECT — month tiles overflow frame edges (5 tiles x -8.4..8.4, w 3.6 cut both sides); S5 "12 OF 27" board not yet up at f1450 (timing, pops 48.6s); S6 minor — leftmost grey car (x -4.6) cut at edge; closing board clean, brand sign not yet up at f1930 (pops 64.8s).
- Fix commit 6ae9419: S4 tiles shrunk (x -6.4..6.4, w 2.9, fonts 56/72); S6 cars nudged in (-4.2/-1.0/2.2/4.6), characters to ±5.4.
- Round 2 — run 46934966263 (frames 15/510/1200/1500/1970): f510 bars grown, 23% vs 22% clean; f1200 all 5 month tiles + checkmarks fit, board clean; f1500 "12 OF 27 COUNTRIES" board + map clean; f1970 brand sign up, all 4 cars in frame. PASS. Minor known: S4/S2 edge characters' outer shoulders slightly cut (faces fully readable).
Final render: run 46935275989 (pending) — SUCCESS. 1080x1920, 30 fps, 66.39 s, 21.05 MB, −15.7 LUFS. Frame grabs verified: hook "2.6M ELECTRIC / 2.5M PETROL" readable, mid "HYBRIDS BURN PETROL TOO" + stacks clean, closing brand sign + 4 cars in frame.
