# FB REEL #27 — Minus 6,000 Jobs. Nobody Saw It Coming.

Story: US November 2026 payrolls FELL 6,000 vs +90,000 expected (BLS,
4 Dec 2026) — a shock one week before the Fed's next rate decision.
October revised 165K -> 144K, September 60K -> 3K, two-month net
revision -78K. Unemployment fell to 4.0% from 4.1% because the labour
force shrank by 178K — people stopped looking, not found work. Wage
growth 3% YoY; private payrolls +6K vs +159K expected. FRAMING: the
hook is the miss itself (-6,000 vs +90,000); the mid-video payoff is
the 4.0% paradox (178K left the workforce). No rate-direction claim:
the script says only "decides on rates next week".

Verification: every core claim in >= 2 independent sources — Reuters
(4 Dec 2026: -6,000, +90K forecast, Oct 144K revised from 165K,
unemployment 4.0%, "rate-increase plans" context); WSJ (lost 6,000,
expected ~90,000, unemployment 4.0% vs 4.1%); CNN (shed 6,000, second
time in five months, Oct 144K, unemployment 4.0% as people dropped
out, wage growth 3%); CoinDesk (-6,000 vs +90K, Oct 144K, Sep 3K,
unemployment 4.0% vs 4.1% expected); FXStreet (-6K vs +90K, Sep
revised -57K to +3K, Oct revised -21K to +144K); USA Today (shed
6,000, forecast 86–90K, last major data before the Fed's next rate
decision); Seeking Alpha (labour force contracted by 178K); Investing
Live (private payrolls +6K vs +159K expected, two-month revision
-78K). Excluded: ADP's +76K private print (different survey, not
needed in a 135-word script); the unadjusted +97K figure (seasonally
adjusted -6K is the headline).

Script: 135 words, Helio avocado_v2:MAI_03 speed 110, trimmed 47.67 s,
135/135 aligned (spoken overrides: forty-four -> "forty four",
seventy-eight -> "seventy eight", Seventy-eight -> "seventy eight").
Mix: -15.6 LUFS integrated, TP -1.3 dBTP, 14 SFX events (mix_sfx.py --lufs -15).
Composition: FbV27, 1433 frames. CUTS = [0, 6.01, 15.04, 23.78, 33.8, 39.89, 45.58, 47.67].
Title: "Minus 6,000 Jobs. Nobody Saw It Coming."
Kit: ~/workspace/the-daily-toon-news/fb-27-video/
Production only — the FB 04:00 session releases (parent).

Notes: disk quota on /home/hatch oscillated during production (EDQUOT
blocking writes intermittently 01:0x–01:2x WITA 5 Dec); work staged in
/dev/shm/fb27 where needed and copied in when writes succeeded. Local
branch prod/premake-1205-fb27 created from HEAD bfefb3b; Root.tsx in
the working tree was dirty with sibling agents' TdnV37/MarketWireV20
refs — backed up to /tmp/Root-dirty-20261205-fb27.tsx, base restored
from HEAD + FbV27 registered, dirty copy to be restored after commit
so sibling work is untouched.

Stills QA: round 1 run 47386834357 SUCCESS (bundle OK, 11/11 frames).
Defects found: (1) S2 green bar grows too late — frame 200 (6.67 s)
shows an almost empty black scene; (2) S3 "-78,000 WIPED FROM THE
RECORD" Sign text unreadably small; (3) workers at x=±5.2–7.6 sit half
out of frame in S2/S4/S5/S6/S7; (4) S3 red pencil reads as a stray
vertical line; (5) S7 still frame 1400 is before the brand pop
(46.9 s). Fixes: S2 bars grow from scene start (green 6.01–7.6, red
9.3–10.6), boards pop earlier (6.2 / 9.3); S3 stamp rebuilt as a Board
(2 lines), desk/workers moved closer (desk z -4.6, workers ±4.8),
pencil laid flat, camera closer; all edge workers moved to ±4.8–6.0;
S7 still frame 1400 -> 1420; S2 still frame 200 -> 240. Round 2 run
47388674688 SUCCESS — all 11 frames pass: hook board readable
(15/75), green bar + board + workers in frame (240/320), S3 boards +
desk + flat pencil + workers in frame (480/660), S4 walker at door +
worker in frame (780/900), S5 wages board + bars (1050), S6 Fed
building + officials in frame (1230), S7 question board + brand sign
clear (1420).
Final render: run 47389756346 SUCCESS (~70 min). MP4 verified:
1080x1920, 30 fps, 1433 frames, 47.77 s, 12.1 MB, H.264 + AAC,
-15.60 LUFS / -4.39 dBTP. Frame grabs from the MP4: hook 2.5 s
("-6,000 JOBS / IN NOVEMBER" big + readable), mid 26.0 s
("UNEMPLOYMENT: 4.0% / IT FELL. BUT WHY?" + walker to the door),
closing 47.2 s ("CUT, HOLD, OR HIKE?" + brand sign, clear).
Kit complete in ~/workspace/the-daily-toon-news/fb-27-video/.
