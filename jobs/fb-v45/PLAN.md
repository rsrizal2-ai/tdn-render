# FB #45 — PLAN (FB 02:00 slot, premake 6 Dec 2026)

**Story:** Cristiano Ronaldo, 41, scored career goal No. 988 on Fri 4 Dec 2026
— a 61st-minute header from João Félix's corner — as Al-Nassr beat
Al-Qadsiah 1-0 in the Saudi Pro League at Al-Awwal Park, Riyadh. He is now
just 12 goals short of 1,000, a milestone no player in football history has
reached. Career breakdown: 842 club + 146 Portugal; Real Madrid 450,
Manchester United 145, Al-Nassr 141, Juventus 101, Sporting CP 5. 988 goals
in 1,347 appearances (~0.73 per game). Closest pursuer Lionel Messi on 937
(51 behind). The win took Al-Nassr to 34 points, 2nd, 2 behind leaders
Al-Hilal, and ended a five-match losing streak against Al-Qadsiah. Ronaldo
after the match: "Twelve goals to reach 1,000. Step by step" — reaching
1,000 is a goal "but not as an obsession. I want it to happen naturally."
Next chances: AFC Champions League Elite vs Al-Gharafa Tue 8 Dec, then
Al-Shabab 12 Dec.
**Why it qualifies:** the most famous footballer alive, 12 goals from a
number no one has ever reached; a single extreme number (988) as the hook;
a built-in countdown (12 to go) and an open question (when will No. 1,000
come?); a concrete first frame (the header) and a next date (Tuesday).
**Verification (6 Dec 2026):** The Daily Jagran (5 Dec — 988, 12 short,
61st-minute Félix header, 842+146, full club breakdown, 1,347 apps, 0.73,
quote); USA Today (4 Dec — 61st-minute header, 988th goal, quote, Al-Gharafa
8 Dec, Al-Shabab 12 Dec); Livescore (4 Dec — 988 top of all-time list,
Messi 937, gap 51); corroborated by Livescore/Rodgers piece (five-match
losing streak ended, 34 pts, 2 behind Al-Hilal), Sportstiger (10 league
goals this season, 12 across all competitions), IBC World News (34 pts,
2nd, 2 behind Al-Hilal). DROPPED as unverified: "12 goals in 16
appearances" (only "12 across all competitions" confirmed) and the league
scoring-chart rank (outlets disagree: 2nd vs joint-2nd, 6 vs 8 behind
Toney) — the script says nothing about the chart.
**Not today's other stories:** different from all other 6 Dec kits
(checked against marker + log: El Niño, data breaches, and the rest of
the FB/Short/Market Wire batch).

**Script:** 139 words, 47.18 s aligned (139/139), voiceover avocado_v2:MAI_03 @110.
spoken.json overrides (all real-word fragments): sixty-first → "sixty first",
forty-one → "forty one", forty-one-year-old → "forty one year old",
forty-seven → "forty seven", forty-six → "forty six", fifty-one → "fifty one",
eighty-eight → "eighty eight", Qadsiah → "cod see ah", Gharafa → "gar rah far",
footballer → "foot baller", Messi → "messy", Nassr → "nasser",
Juventus → "you vent us". ("fa" is NOT in the CMU dictionary — use "far".)
**Scenes (8):** S1 hook board 988 GOALS / 12 TO GO over a night stadium ·
S2 the corner arc + Ronaldo's jumping header — 61ST MINUTE / THE HEADER ·
S3 AL NASSR 1-0 / FIVE DEFEATS ENDED · S4 career scoreboard, two boards
(REAL MADRID 450 / MAN UTD 145 / AL NASSR 141 → JUVENTUS 101 / SPORTING 5 /
PORTUGAL 146) · S5 988 GOALS / 1,347 GAMES · S6 MESSI: 937 / 51 BEHIND ·
S7 quote board TWELVE GOALS TO 1,000 / STEP BY STEP · S8 NEXT: TUESDAY vs
AL GHARAFA sign → brand sign THE DAILY TOON NEWS high at y=8.2.
**CUTS:** [0, 7.92, 14.94, 18.92, 31.56, 35.57, 38.85, 43.04, 47.18] — from
words.json sentence starts.
**SFX:** 12 sparse events; mix normalised −15 LUFS (−15.7 measured, −1.6 dBTP).
**Release slot:** FB 02:00 (batch 6 Dec 2026, FB Page The Daily Toon News only).

**Render:** run 47597338586 — SUCCESS (~65 min). MP4 verified locally:
1080x1920, 30 fps, 47.27 s, 15.7 MB, −15.74 LUFS integrated, −4.62 dBTP.
MP4 frame grabs (0.5s hook / 23.5s mid / 46.5s closing) all PASS.
Minor cosmetic note: in S4 the gold columns sit directly behind the two
persons and read as pillars rising from behind their heads (accepted, no
re-render). Worktree deleted after verification.

**Stills QA:** run 47596066906 (round 1) — all 15 frames read; S8 Tuesday sign
not visible in chosen frames (1300 just before pop, 1400 after hide).
Run 47596540191 (round 2, +frame 1350) — defect: Tuesday sign text too
small (size 56 on a 2904px canvas ≈30% fill). Fixed: size 130.
Run 47596945412 (round 3) — PASS, all 16 frames read: hook board, header,
1-0, both scoreboards, 988/1,347, Messi 51 behind, quote, Tuesday sign,
brand sign high and clear. No clipping, no out-of-frame persons, no
z-fighting observed.
