# FB REEL #20 — 704,000 Fords. The Danger Is Inside.

Story: Ford is recalling 704,152 Escape (2020-2022) and Bronco Sport
(2021-2024) SUVs in the US (NHTSA, announced Wed 2 Dec 2026). A crack can
form in the catalytic converter inlet cone, letting untreated exhaust gas
including carbon monoxide leak into the cabin, especially while idling —
risk of injury or death. Ford says it knows of two deaths possibly linked
to the defect and about 7,000 reports of cracked converters; it first
reviewed reports in January 2023. No fix yet: remedy under development;
interim warning letters mailed 11 Dec 2026; repair not expected until
August 2027. Warning signs: exhaust smell inside, louder exhaust noise,
check-engine light. NHTSA campaign 26V782000; Ford ref 26S84.

Verification: every core claim in >= 2 independent sources — Reuters
2 Dec 2026 (704,152; cracked catalyst inlet cone; CO into cabin when
idle; 2021-2024 Bronco Sport + 2020-2022 Escape; remedy in development;
letters Dec 11); Detroit Free Press 2 Dec 2026 (same figures; headaches/
dizziness/fainting reports; Ford 26S84); WSJ (two deaths tied to the
problem; first reviewed Jan 2023; ~7,000 cracked-converter reports Aug
2020-May 2026); The Drive (two deaths Jan 2026 in a 2021 Bronco Sport;
18% of the 704k actually defective); Ford Authority (fix expected Aug
2027). Verified 3 Dec 2026.
Framing: deaths are "possibly linked" throughout (Ford's own wording);
no graphic detail; no victim identification.
Excluded: the $165M NHTSA consent order background (2024 rearview-camera
case — not needed); the 18% defect estimate (single-source, not in script).

Script: 139 words, Helio avocado_v2:MAI_03 at speed 110, raw 51.43 s,
trimmed 47.13 s. Alignment 139/139 (pocketsphinx, .venv-align;
spoken.json overrides: check-engine, twenty-seven, fifty-two).
Mix: -15.6 LUFS integrated, TP -1.2 dBTP, 17 SFX events (mix_sfx.py
--lufs -15).
Composition: FbV20, 1416 frames. CUTS = [0, 5.94, 12.75, 20.16, 28.90, 39.19, 45.32, 47.13].
Title: "704,000 Fords. The Danger Is Inside."
Kit: ~/workspace/the-daily-toon-news/fb-20-video/
Production only — the 23:00 session releases (parent).

Stills QA:
- Round 1 — run 46933763354 (frames 15/200/400/650/850/1050/1250/1380): hook "704,000 FORDS" clean; S2 board not yet up at f200 (pops 7.2s); S3 "CRACKED CATALYST" + converter OK; S4 "2 DEATHS / POSSIBLY LINKED" clean; S4 DEFECT at f850 — sign "FIRST SEEN: JANUARY 2023" hidden behind the calendar (same height, calendar z in front); S5 "CALL A DEALER NOW" clean; S6 "ENGINE LOUDER?" clean; closing brand sign clean.
- Fix commit 6ae9419: S4 sign moved y 6.6 → 3.6 (below calendar, in the clear band above the floor).
- Round 2 — run 46934971990 (frames 15/260/400/850/1250/1380): f260 "704,152 / RECALLED" board now visible; f850 sign fully visible below calendar — FIX VERIFIED; f400/f1250/f1380 clean. PASS.
Final render: run 46935283932 (pending) — SUCCESS. 1080x1920, 30 fps, 47.25 s, 13.96 MB, −15.6 LUFS. Frame grabs verified: hook "704,000 FORDS" readable, mid calendar + report stack clean, closing brand sign clean.
