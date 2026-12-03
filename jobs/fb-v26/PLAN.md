# FB REEL #26 — $21.95 Billion. The Rebuild Bill.

Story: On 3 Dec 2026 Venezuela put the recovery bill for the twin
earthquakes at $21.95 billion (government + UN estimate, Reuters 3 Dec).
The twin quakes (7.2 and 7.5, 39 seconds apart) struck the northern
coast on 24 June 2026, killing at least 6,500 people (official figures).
Housing needs are $17 billion — nearly 8 in every 10 dollars of the
bill. The quakes will cut expected 2026 GDP growth by 0.38 points, from
7% to 6.62%. The figure is a technical benchmark, not approved budgets
or financing commitments. FRAMING: the quakes happened in JUNE — the
news is the December bill; the script makes the timeline explicit
(June quake → December bill).

Verification: every core claim in >= 2 independent sources — Reuters
(3 Dec 2026: $21.95B, government + UN, housing 77% / $17B, transport
$1.27B, healthcare $936M, tourism $808M, education/sports $592M, GDP
7% → 6.62%, 7.2/7.5, 39 seconds, June 24, at least 6,500 dead,
technical benchmark not approved budgets); The Daily Journal (UNDP PDNA
presented in Caracas, ~US$21B, June 24 quakes, death toll 6,438 per
Delcy Rodriguez administration — Reuters' "at least 6,500" official
figure used in script); International Medical Corps three-month update
(June 24, 7.2/7.5, >6,500 deaths, ~226,700 injured, ~70,000 buildings
damaged/destroyed); UN News (UNDRR $37B direct-damage estimate, 39
seconds apart, 24 June). Excluded: the earlier $37B UNDRR direct-damage
estimate and the World Bank GRADE $19.6B figure (different measures
from the $21.95B recovery bill — not in script); the 226,700 injured
figure (not needed in a 125-word script); the 36-second variant from
one secondary source (Reuters' 39 seconds used).

Script: 125 words, Helio avocado_v2:MAI_03 speed 110, trimmed 42.73 s,
125/125 aligned (spoken overrides: twenty-one -> "twenty one",
twenty-fourth -> "twenty fourth", thirty-nine -> "thirty nine").
Mix: -15.6 LUFS integrated, TP -1.2 dBTP, 14 SFX events (mix_sfx.py --lufs -15).
Composition: FbV26, 1284 frames. CUTS = [0, 5.88, 13.34, 15.97, 25.09, 30.20, 35.23, 42.73].
Title: "$21.95 Billion. The Rebuild Bill."
Kit: ~/workspace/the-daily-toon-news/fb-26-video/
Production only — the FB 23:00 session releases (parent).

Stills QA: round 1 run 47163099592 — defect found: S7 brand sign
"THE DAILY TOON NEWS" bisected by the crane mast (frame 1260); all other
frames pass (hook "$21.95 BILLION" readable, JUNE 24 sign, candles,
$17B homes board, UN board, 7%→6.62% chart all clean). Fixed: brand sign
y 3.2 → 8.2, commit 2423854. Round 1.5 run 47163983923 FAILED on bundle
error (sibling FbV24 commit had landed on this branch with Root.tsx
referencing uncommitted TdnV37/MarketWireV20 — fixed in 26b06d6, Root
restored + FbV24 kept). Round 2 run 47164680060 PASS — brand sign clear
(frame 1260), toll board (frame 420), 7.2/7.5 board (frame 250) all
verified.
Final render: run 47165232688 dispatched; outcome NOT verified — GitHub
API rate limit 403 (user ID 355400911) blocked status/download calls
from ~18:07 UTC 3 Dec. Resume: check run, download artifact
`fb-v26-render`, verify 1080x1920 / ~42.8 s / loudness / hook+mid+closing
frames, place MP4 in ~/workspace/the-daily-toon-news/fb-26-video/,
update story.md + upload-metadata.txt, flip
premade-2026-12-04-fb26.md to SELESAI. Do NOT re-render.
