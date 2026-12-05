# TDN v47 — One Man Just Rewrote a Country's Constitution

Story: Ethiopia's parliament approved constitutional amendments on Thursday
3 Dec 2026. Prime Minister Abiy Ahmed, in office since 2018, will be sworn in
as President on 9 April 2027 for a six-year term, eligible for one re-election
— so he could stay in power until 2039. The 1995 constitution split the top
jobs: a largely ceremonial president as head of state, a prime minister
running the government. The amendment merges head of state and head of
government in one office. The package also deletes the explicit constitutional
right for regions to secede (Article 39), loosens land ownership rules, and
expands federal working languages from 1 to 5. Eleven of twelve regional
councils approved it; Tigray, with no functioning council, did not vote.
Critics say the changes weaken regional self-rule and stretch one man's time
in power; supporters call the update overdue. Parliament still elects the
president and can remove him with a vote of no confidence.

Verification: every core claim in >= 2 independent sources — CNBC Africa
(Reuters) 3 Dec 2026 (approved 3 Dec, sworn in 9 Apr 2027, six-year term +
one re-election, 1995 ceremonial president, land + languages, national
dialogue concluded August); AP via Reflector 4 Dec 2026 (scraps PM post,
sworn in 9 Apr 2027, could stay until 2039, Article 39 secession removal,
11 regional councils, Tigray no functioning council, no-confidence removal);
Addis Standard 3 Dec 2026 (merges head of state + government, six-year term,
PM since 2 Apr 2018, Prosperity Party 438 seats June 2026). Verified 6 Dec
2026. No swap needed.
Excluded: Abiy's age (50 — not in the three sources, left out of the script);
the "4,000+ delegates" dialogue figure (not in the three sources, left out);
the Reuters/AP nuance on "retaining the parliamentary system" vs "replacing
it" (script says only "merge both jobs into one office", which all three
sources support); the Oromo Liberation Army accusation (attributed claim,
left out — script says only "critics say", per AP).

Script: 196 words, Helio avocado_v2:MAI_03 at speed 110. Full-text TTS worked
(no chunking needed this time). Raw 73.25 s, trimmed 67.16 s. Alignment
196/196 (pocketsphinx, .venv-align; spoken.json overrides: Abiy, Tigray,
ninety-five, re-elected, self-rule, six-year, thirty-nine, twenty-seven —
keys are case-sensitive, must match script tokens). NOTE: prep_voice must be
run with the .venv-align python (system python3 has no pocketsphinx).
Mix: -15.7 LUFS integrated, TP -1.7 dBTP, 26 SFX events (mix_sfx.py --lufs -15
--tp -2.0; sfx dir ~/workspace/custom-skills/toon-shorts-pack/sfx).
Cuts: [0, 9.83, 20.34, 32.01, 42.24, 53.38, 63.83, 67.16] — 2017 frames @30fps.
Composition: TdnV47, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Stills frames: [15, 330, 650, 1000, 1300, 1640, 2000] — every frame lands <3 s
after its overlay pops (hook board 0.25 s, vote board 10.08 s, two-jobs board
20.59 s, term board 32.26 s, package board 42.49 s, councils board 53.63 s,
brand sign 66.30 s).
Title: "One Man Just Rewrote a Country's Constitution"
Kit: ~/workspace/the-daily-toon-news/forty-seventh-video/
Production only — SHORT 10:00 releases YouTube + Instagram (IG on the 10:00
Short; TikTok permanently suspended, not included).

## Production status (6 Dec 2026)

- Voice, alignment, SFX mix, SRTs (en_US + id_ID, 55 cues each), job.json,
  cuts.json, PLAN.md — DONE in jobs/tdn-v47 (+ public/ staged).
- Composition TdnV47.tsx — WRITTEN in engine/src/videos + registered in Root.tsx.
- Stills QA: round 1 run 47557219958 SUCCEEDED, 2 defects found + fixed
  (tall podium hid the speaker; empty mid-wall void) — commit d582af5
  (podium lowered to 1.5 high + moved to z=-2.9; gold parliament seal on wall).
  Round 2 run 47558096082 SUCCEEDED, QA PASS (7/7 frames).
- Final render run 47558663673 SUCCEEDED. MP4 verified + placed in kit:
  tdn-47-ethiopia-abiy-president-until-2039.mp4 — 1080x1920, 30 fps,
  2017 frames, 67.29 s, 21.9 MB, H.264 + AAC, −15.7 LUFS integrated
  (loudnorm on the MP4), TP −4.7 dBTP. Frame grabs from the MP4: hook 0.5 s,
  mid 33 s, closing 66.6 s — all PASS. Worktree deleted after verification.
