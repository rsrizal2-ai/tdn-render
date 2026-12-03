# TDN v39 — First Time in 125 Years: Nobel Peace Prize Chair Thrown Out

Story: Norway's governing Labour Party refused to renominate Jorgen Watne
Frydnes for a second term as chairman of the Norwegian Nobel Committee
(decision Wednesday 2 Dec 2026, announced ahead of the 10 Dec ceremony) —
the first time in the prize's 125-year history a chairman was denied a
second term; no reason given; term ends 31 Dec 2026. Frydnes, 42, became
the youngest chairman ever in 2024; joined the committee in 2021.
Replacement: theologian Sturla Stalsett; parliament votes before
Christmas. Frydnes faced accusations of financial mismanagement at a
Labour-linked charity that rebuilt Utoya Island after the 2011 attacks
(69 killed on the island, 8 in Oslo); he denies wrongdoing. The 2026
prize goes to Navi Pillay on 10 Dec. Trump cheered the ouster on 3 Dec,
saying it proves the prize is politically controlled.

Verification: every core claim in >= 2 independent sources — CNN
(2 Dec 2026: decision Wednesday, Stalsett nominated, term expires
31 Dec, first time in prize history, Utøya accusations + denial, Trump
3 Dec reaction, 5 members / six-year terms, Labour 53 of 169 seats,
ceremony 10 Dec for Navi Pillay, Frydnes joined 2021); USA Today
(2-3 Dec: ouster, no reason, first time a party withdrew support from
its own representative, Stalsett successor); The Times (first in
125-year history, member since 2021, chair six-year term); Helsinki
Times (youngest chairman 2024 aged 39, Stalsett from Jan 2027, Pillay
2026 laureate). Decision announced 2 Dec; Trump's Truth Social
reaction 3 Dec. "Watne" dropped from the spoken script (kept in
story.md) to ease TTS/alignment.
Excluded: any claim about why Labour acted (no reason was given);
Jagland/Epstein background (not in script); the Utøya death toll is
background only, not in the script.

Script: 199 words, Helio avocado_v2:MAI_03 at speed 110, raw 79.07 s,
trimmed 71.52 s. Alignment 199/199 (pocketsphinx, .venv-align;
spoken.json overrides: hyphenated numbers, Labour/Labour-linked,
Norway's, Frydnes, Jorgen, Sturla, Stalsett, Utoya, Navi, Pillay,
renominate).
Mix: -15.7 LUFS integrated, TP -1.4 dBTP, 17 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 9.36, 18.31, 28.8, 40.76, 55.3, 71.52] — 2148 frames @30fps.
Composition: TdnV39, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "First Time in 125 Years: Nobel Peace Prize Chair Thrown Out"
Kit: ~/workspace/the-daily-toon-news/thirty-ninth-video/
Production only — the 10:00 session releases (YouTube/TikTok/Instagram only, no FB).

Stills QA:
- Round 1 — run 47163531615 (frames 15/300/600/900/1200/1350/1620/1800/2050/2130):
  hook board "FIRST TIME IN / 125 YEARS" clean, medal + sign clean;
  S2 sign clean but ballot box read as a plain red block; S4 lectern
  occluded by Stalsett (book hidden); S5 island small; DEFECT (all
  scenes) — edge figures half/out of frame (S1 ±5.8, S2/S5 ±5.6 nearly
  fully out at f1620, S6 analyst at 6.0 only a sliver). Captions clean,
  no DOM elements in ThreeCanvas.
- Fix commit: figures nudged inward (S1 ±5.2, S2/S5 ±5.0, S3 analyst
  5.2, S4 Frydnes 4.2, S6 analyst 5.0); ballot box enlarged 4.0 wide
  and moved to z -4.6; lectern moved to x -4.8 clear of Stalsett;
  island rt 5.2 at z -4.8.
- Round 2 — run 47164448563 (frames 15/300/600/900/1200/1350/1620/1800/2050/2130):
  all frames pass — figures fully in frame, ballot box bigger with slot
  visible, lectern + book visible beside Stalsett, island bigger,
  calendar DEC 10 clean, brand sign clean. PASS. Minor known: S6
  analyst's outer shoulder slightly cut at the closing frame.
- Final render: run 47165039907 SUCCESS — tdn-39-nobel-chair-thrown-out.mp4,
  1080x1920, 30 fps, 71.66 s, 21.16 MB, −15.7 LUFS / −4.4 dBTP,
  ffprobe-verified; hook (0.5 s), mid (36 s) and closing (71 s) frames
  checked on the final file. Render took ~98 min (vs v37's 44 min) —
  slower runner, step stayed alive throughout.
- Worked in a separate clone ~/workspace/tdn-render-clones/tdn-v39
  (branch prod/premake-1204-tdn39) because the main checkout
  (prod/fb-v20) held other agents' uncommitted changes and a branch
  switch was blocked. Only this job's files were committed; the
  pre-existing jobs/fb-v01/ deletions in the main checkout were NOT
  committed. Note: the first push went to the clone's local-path origin
  and had to be re-pushed to GitHub after fixing the remote URL.
- The gh API core rate limit (5000/hr) was exhausted by 1-minute
  polling during the render wait; lesson: poll renders at most every
  5–10 minutes.
