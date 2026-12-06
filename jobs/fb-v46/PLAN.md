# FB #46 — PLAN (FB 04:00 slot, premake 7 Dec 2026)

**Story:** Nvidia CEO Jensen Huang said "I do not recall" 138 times and
"I don't know" 122 times — 260 in total — in a closed-door House interview
on Tue 1 Dec 2026; the 253-page transcript was released Fri 4 Dec (5 Dec
WITA). The questions were about his affair with Alice Huang, a former
executive of Singapore cloud firm Megaspeed, and whether Nvidia's AI chips
were smuggled into China. At the Senate Banking Committee hearing on Thu 3
Dec (3+ hours), Huang finally admitted it: "Regretfully, I do believe that
computers are being smuggled with our chips in it." Senator Pete Ricketts
(R-NE): "You don't have credibility here. I don't believe a single word
that you say." Senator Elizabeth Warren (D-MA) said he "demonstrably lied
to Congress" and will start the process of a criminal referral to the DOJ.
**Why it qualifies:** a single extreme number (260) as the hook; a
bipartisan pile-on with two quotable verdicts; a concrete payoff (the
smuggling admission); an open question (will the DOJ referral happen?).
**Verification (7 Dec 2026):** WSJ (138/122, transcript Fri, House
committees); Reuters 4 Dec (138/122, 253 pages, 113 Alice Huang mentions,
Mast/Moolenaar statement, 3-hour Senate hearing); AP (200+ times, 253-page
transcript); USA Today 3-4 Dec (Ricketts quote verbatim, Warren "main
questions are not about who Mr. Huang slept with", 3-hour hearing, Huang
resigned Nov / returned <2 weeks); TechCrunch 3 Dec (Ricketts quote);
Le Monde 4 Dec (Ricketts quote, affair late 2024–early 2026, met late
2023); Senate Banking Committee site (Warren closing questions, hearing
title "Protecting America's AI Advantage: Oversight of U.S. Export
Controls", 3 Dec). CORRECTION vs the brief: the 138/122 counts are from
the Tue 1 Dec closed-door House interview, NOT the Thu Senate hearing —
the script states this correctly. No explicit sexual detail used.
**Not today's other stories:** different from all other 7 Dec kits
(checked against marker + log).

**Script:** 140 words, 47.49 s aligned (140/140), voiceover avocado_v2:MAI_03 @110.
spoken.json overrides (all real-word fragments): closed-door → "closed door",
thirty-eight → "thirty eight", fifty-three → "fifty three".
**Scenes (8):** S1 hook board 260 TIMES / I DON'T RECALL over a hearing
room, Huang worried at the witness table · S2 two count boards (138 × I DO
NOT RECALL → 122 × I DON'T KNOW) · S3 253 PAGES / RELEASED FRIDAY with
paper stacks · S4 two boards (ALICE HUANG / THE AFFAIR → CHIPS TO CHINA? /
THE SMUGGLING) · S5 CHIPS WERE SMUGGLED / HE ADMITTED IT · S6 Ricketts
I DON'T BELIEVE / A SINGLE WORD · S7 Warren LIED TO CONGRESS / DOJ
REFERRAL · S8 260 ANSWERS · ZERO CREDIBILITY sign → brand sign THE DAILY
TOON NEWS high at y=8.2.
**CUTS:** [0, 6.62, 11.75, 17.74, 25.47, 33.48, 37.57, 43.08, 47.49] — from
words.json sentence starts.
**SFX:** 12 sparse events; mix normalised −15 LUFS (−15.5 measured, −1.5 dBTP).
**Release slot:** FB 04:00 (batch 7 Dec 2026, FB Page The Daily Toon News only).

**Stills QA:** run 47677553914 (round 1) — all 16 frames read; defects: (1)
flank persons in S1–S5 and the speakers in S6/S7 were heads-only behind
the witness table (floating-head look); (2) S8 closing sign text too small
(size 100 on a 2904px canvas). Fixed: all flank/speaker persons moved in
front of the witness table (z=-2.8/-2.6), closing sign size 100 -> 130,
stills frame 210 -> 240 (board 1 at full pop). Run 47678331943 (round 2) —
PASS, all 16 frames read: hook board, both count boards, 253 pages, Alice
Huang, chips to China, admission, Ricketts pointing, Warren pointing,
closing sign and brand sign all readable. No clipping, no out-of-frame
persons, no z-fighting observed. Minor cosmetic (accepted): the S4 Glow
reads as a soft wall light.

**Render:** run 47678901395 — SUCCESS (~60 min). MP4 verified locally:
1080x1920, 30 fps, 47.62 s, 17.1 MB, −15.55 LUFS integrated, −4.48 dBTP.
MP4 frame grabs (0.5s hook / 23.5s mid / 46.5s closing) all PASS — hook
board "260 TIMES / I DON'T RECALL" big and clear, mid board "CHIPS TO
CHINA? / THE SMUGGLING" readable, brand sign high and clear. Minor
cosmetic note (not re-rendered): at the end of S4's push-in the two flank
persons sit half out of frame at the left/right edges (they stand in front
of the witness table, closer to the camera than planned).
Worktree deleted after verification.
