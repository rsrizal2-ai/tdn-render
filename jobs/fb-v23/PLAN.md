# FB REEL #23 — Four Killed in a Mall

Story: On Thursday 3 Dec 2026 a Russian missile hit the roof of a shopping
centre in Obolon, northern Kyiv, killing four people and setting the
building on fire (Mayor Vitali Klitschko); at least seven people were
wounded. It was the third day in a row of heavy attacks on the capital.
The day before, a wave of Russian strikes killed at least 21 people across
Ukraine and damaged the German embassy and Kyiv's National Opera building.
US Secretary of State Marco Rubio warned on Wednesday that the war risks
spreading to other countries, in ways he called "almost unimaginable".
Distinct from all previous TDN/FB/MW stories.

Verification: every core claim in >= 2 independent sources — Reuters
(3 Dec 2026, via syndication: missile hit the roof of a shopping centre in
Obolon, 4 killed, building on fire, Klitschko; at least 7 wounded per Kyiv
City Military Administration; Wednesday wave killed at least 21, German
embassy + National Opera damaged); Al Jazeera (3 Dec 2026: same core, 4
killed, roof hit, fire, Klitschko; 20 taken for treatment; Rubio warning;
at least 24 killed across Ukraine on Wednesday — script uses Reuters' 21);
AP via Military.com (2 Dec: Rubio warned against the war spreading,
"almost unimaginable" dangers, NATO Brussels); CNN (2 Dec: same Rubio
warning). Excluded: mall name "Oasis" (Guardian only); "no air-raid
warning" (Guardian only); wounded counts 26 (city police) / 20 treated
(conflict with Reuters' 7 — script uses Reuters); "fifth person killed
elsewhere in Kyiv" (single source chain).

Script: 121 words, Helio avocado_v2:MAI_03 speed 110, trimmed 38.74 s,
121/121 aligned (spoken overrides: Kyiv -> "key eve", Kyiv's -> "key eve",
Obolon -> "oh bow lawn", Klitschko -> "clinch co", twenty-one -> "twenty
one", America's -> "america", city's -> "city").
Mix: -15.6 LUFS integrated, TP -1.5 dBTP, 14 SFX events (mix_sfx.py --lufs -15).
Composition: FbV23, 1165 frames. CUTS = [0, 4.41, 10.36, 15.21, 19.47, 22.89, 32.43, 38.74].
Title: "Four Killed in a Mall"
Kit: ~/workspace/the-daily-toon-news/fb-23-video/
Production only — the FB 10:00 session releases (parent).

Stills QA: round 1 run 47163447697 — 2 defects found: (1) S3 lectern label
"MAYOR" clipped to "AYO" (label plane 240px canvas, 92px font — 5 caps
overflow; fixed: label "KYIV"); (2) Smoke puffs rendered as giant solid
grey clouds dominating S1/S2/S7 frames (fixed: smaller radii, darker
colours, less drift; S7 flame enlarged 0.7 -> 1.0). Signs verified readable
at full still size (OBOLON, GERMAN EMBASSY, ALMOST UNIMAGINABLE).
Round 2 run 47164925747 PASS — lectern 'KYIV' verified, smoke small/dark, brand sign clean.
Final render: run 47165545515 SUCCESS — fb-23-kyiv-mall-strike.mp4, 1080x1920, 30 fps, 1165 frames, 38.89 s, 13.55 MB, -15.65 LUFS / -4.54 dBTP, ffprobe-verified; hook (0.5 s), mid (19.4 s) and closing (38.2 s) frames checked on the final file.
