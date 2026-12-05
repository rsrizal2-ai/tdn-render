# Market Wire v37 — 80% of Tesla's Future Is a Robot

Story: At Tesla's 2026 annual shareholder meeting (Austin, Thursday 3 Dec
2026), Elon Musk said Optimus could eventually account for roughly 80% of
Tesla's long-term revenue. Robotaxis about 15%; everything else (cars,
batteries, chargers) just 5%. Musk called the figures "rough guesses".
Tesla began Optimus production at its Fremont factory in Oct 2026; the line
is designed for 1 million robots a year. Musk expects a "very useful" robot
made at scale around Q4 2027, powered by a new AI5 chip in volume production
in Q2 2027; consumers could get one "in about a year". Scaling production is
"at least 10x harder" than designing it. Tesla currently reports zero
Optimus revenue; Q3 2026 revenue was ~$28 billion, flat year-on-year, while
R&D costs jumped ~69%. Model S and Model X production has ended. No price
prediction, no financial advice beyond the closing board.

Verification: every core claim in >= 2 independent sources — Motley Fool
(80/15/5, "rough guesses", Fremont 1M/yr line, 10x harder, Q3 $28B flat +
R&D +69%); Inc. (80/15/5, Q3 ~73% auto sales, volume production Q2 next
year, "very useful" Q4, "about a year", Model S/X ended); Not a Tesla App
(80/15/5, Fremont Oct start, 1M/yr, AI5 Q2 2027, "very useful" Q4 2027,
"about a year", 10x harder); Electrek/GlobalData (Q3 revenue $28.05B flat,
R&D +69% to $2.76B). Verified 6 Dec 2026.
Excluded: Tesla shares closed 3 Dec at $424.76 / ~$1.68T market value (in
the brief, not needed for the script — dropped); Cybercab sales starting
"this month" (in the brief, not needed — dropped).

Script: 165 words, Helio avocado_v2:MAI_03 speed 110, raw 59.76 s,
trimmed 54.96 s. Alignment 165/165 (pocketsphinx, .venv-align;
spoken.json overrides: AI5, Tesla's, company's, twenty-seven,
twenty-eight, sixty-nine, Elon). Mix: -15.7 LUFS integrated, TP -1.5 dBTP,
19 SFX events (mix_sfx.py --lufs -15).
Cuts: [0, 8.04, 23.94, 40.36, 50.88, 54.96] — 1651 frames @30fps.
Composition: MarketWireV37, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "80% of Tesla's Future Is a Robot"
Kit: ~/workspace/market-wire/thirty-seventh-reel/
Stills QA round 1 — run 47570148614 (frames 15/320/620/950/1250/1620):
hook f15 "80% / OF TESLA'S FUTURE" big and clean; S2 "OPTIMUS / 80% OF
REVENUE" clean; S2 "ROUGH GUESSES / BUT THE BET IS REAL" clean; S3
"USEFUL ROBOT / END OF 2027" clean; S4 "10x HARDER / TO MAKE THAN
DESIGN" clean; final f1620 NOT FINANCIAL ADVICE board big, bull far left
and small, board clear — mandatory check PASS (stills; re-verify from
the final MP4). No defects found — straight to final render.
Final render — run 47570634974 (SUCCESS, ~34 min):
https://github.com/rsrizal2-ai/tdn-render/actions/runs/47570634974
MP4: 1080x1920, 30 fps, H.264 + AAC, 55.08 s, 14.8 MB, -15.65 LUFS
integrated / -4.51 dBTP (mix target -15 LUFS).
Frame grabs from the FINAL MP4 (authoritative, not stills): hook f15
"80% / OF TESLA'S FUTURE" big and clean; mid f950 "USEFUL ROBOT /
END OF 2027" clean; f1250 "10x HARDER / TO MAKE THAN DESIGN" clean;
final frame f1650 NOT FINANCIAL ADVICE board big and centred, NOT
covered by the bull (bull far left, small) — mandatory check PASS.
Kit: ~/workspace/market-wire/thirty-seventh-reel/ (MP4 + script-en.txt +
captions.en_US.srt + captions.id_ID.srt + upload-metadata.txt +
story.md + voiceover-raw.mp3). Production only — the 13:00 session releases.
