# FB REEL #30 — $2.8 Billion. The Gap Between Life and Death.

Story: On 2 Dec 2026 UN Secretary-General Antonio Guterres warned the famine
warning signs are "flashing red" across Sudan, South Sudan and Somalia, and
appealed to donors to close a $2.8 billion funding gap: the three countries'
life-saving humanitarian plans are not even half funded. The UN has allocated
$118M from its emergency fund (CERF) and $640M more via OCHA country funds.
Sudan: 19M+ face acute food insecurity. South Sudan: more than half the
population in crisis hunger or worse. Somalia: 1.5M at emergency levels.
FAO/WFP Hunger Hotspots: 13 areas of North Darfur and South Kordofan at
famine risk through January. In 2017 early warnings saved lives; Guterres:
"The world must act before it is too late." FRAMING: the warning is 2 Dec
(the seed's "4 Dec" was the assignment date); famine RISK, not a declared
famine; no death tolls claimed.

Verification: every core claim in >= 2 independent sources — UN News
(2 Dec 2026: $2.8B gap, "not even half funded", $118M CERF, $640M OCHA,
19M Sudan, half of South Sudan, 1.5M Somalia); AP (2 Dec 2026 via
WCIA/Reflector: $2.8B appeal, "The world must act before it is too late",
13 areas at famine risk through January, 2017 precedent); People Daily
(3 Dec 2026: three-front call — funding, access/protection, long-term
investment; Hunger Hotspots context). Excluded: drivers list (conflict,
climate shocks, food prices, falling funding) — not in the 139-word script;
any death toll (none in sources).

Script: 139 words, Helio avocado_v2:MAI_03 speed 110, trimmed 46.22 s,
139/139 aligned (spoken override: life-saving -> "life saving"; "Guterres"
avoided in favour of "the United Nations chief" so every token is in the
pocketsphinx dictionary). Mix: -15.5 LUFS integrated, TP -1.5 dBTP,
15 SFX events (mix_sfx.py --lufs -15).
Composition: FbV30, 1389 frames. CUTS = [0, 6.19, 13.12, 17.49, 24.7, 32.62, 40.29, 46.22].
Title: "$2.8 Billion. The Gap Between Life and Death."
Kit: ~/workspace/the-daily-toon-news/fb-30-video/ (TARGET — see workspace-quota note below)
Production only — the FB 17:00 session releases (parent).

WORKSPACE QUOTA NOTE (5 Dec 2026): ~/workspace is on a btrfs volume whose
quota is exhausted — writes to ANY path under ~/workspace fail with "Disk
quota exceeded" (verified repeatedly 01:0x–01:2x WITA; /home/hatch itself
still accepts writes, intermittently). The tdn-render working tree could not
be stashed or branched in place, so this kit was built from a bare clone at
~/fb30-render.git (base bfefb3b, clean HEAD of prod/premake-1204-fb26) and
all kit files live at ~/fb30-work/ (job/ + kit/). The dirty working tree in
~/workspace/tdn-render was left EXACTLY as found (559-file uncommitted
deletion set from FB #26/sibling work — NOT stashed, NOT committed, NOT
clobbered). To finish: once the workspace quota is freed, copy
~/fb30-work/kit/* -> ~/workspace/the-daily-toon-news/fb-30-video/,
~/fb30-work/job/* (minus FbV30.tsx/Root.tsx, which are already in the repo
branch) -> ~/workspace/tdn-render/jobs/fb-v30/, and
~/fb30-work/detail/premade-2026-12-05-fb30.md ->
~/workspace/goals/the-daily-toon-news-facebook-income/hidden_files/.

Stills QA: round 1 run 47386994238 — PASS: hook $2.8B board (frame 15),
BETWEEN LIFE AND DEATH (90), 19 MILLION (440), 2017 board (1250), brand
sign clear (1360). DEFECTS: (1) S2 "FLASHING RED" Sign rendered as a thin
strip, too small for a key beat; (2) S6 figures at x=±7.6 clipped out of
frame at the K6 camera; (3) stills frames 560/780/1020 landed exactly at
board-pop starts, showing empty scenes. FIXED: (1) FLASHING RED is now a
full Board; S2 official pose point->up (arm visible above the podium desk)
+ two UN-blue flags break the empty wall; (2) S6 figures moved to ±5.8;
(3) stills frames 560->580, 780->800, 1020->1040 (mid-pop, boards at full
scale). Round 2 stills run 47388381919 PASS — all 11 frames verified,
including the fixed FLASHING RED board (300), MORE THAN HALF (580),
$118M (800), NOT EVEN HALF FUNDED (1040), $2.8B GAP + figures in frame (1100).
Final render: run 47389348446 SUCCEEDED (~50 min).
https://github.com/rsrizal2-ai/tdn-render/actions/runs/47389348446
MP4 verified: 1080x1920, 30 fps, 1389 frames, 46.36 s, 16.6 MB, H.264 + AAC;
loudness −15.58 LUFS / −4.50 dBTP. Frame grabs from the MP4 itself: hook
2.5 s, mid 23.0 s, closing 45.5 s — all boards/signs readable, brand clear.
