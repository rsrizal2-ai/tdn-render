# Market Wire v40 — 21 Breaches in One Month

Story: Hong Kong recorded 21 named data breaches in November 2026 alone
(PTS Consulting tracker, updated 5 Dec). Biggest: URBTIX ticketing,
about 1.3 million users. OneDegree insurer: about 110,000 people, HKID
copies and photos taken; 429 complaints + 114 inquiries to the Privacy
Commissioner. Construction Industry Council app: about 500,000 workers.
Fresh 5 Dec: HKICPA, about 110,000 members and students. Police +
Privacy Commissioner, 27 Nov: 30 AI-assisted cyber incidents handled
since October (14 ransomware, 11 API exploits, 5 phishing). Breach
notifications to the Commissioner: 339 in 2026 as of 29 Nov, up 51%
year-on-year (225 in the same period of 2025). Government answered
30 Nov with 18 measures. Payoff, mid-video (S3): a password can be
reset in minutes, an ID number lasts a lifetime.

Verification: every core claim in >= 2 independent sources — PTS
Consulting tracker (21 Nov breaches, URBTIX 1.3M, CIC 500k, 339
notifications +51%, HKCPA 110k); NGlobe News 2 Dec (OneDegree 429
complaints + 114 inquiries, 110k, URBTIX 1.3M, 339 +51%); Dim Sum Daily
2 Dec (CIC 500k, OneDegree HKID copies/photos); Winzheng / ChinaTechNews
/ CLB / FutureCISO (30 AI incidents, 14 ransomware / 11 API / 5
phishing, disclosed 27 Nov); HKICPA own notice 5 Dec + HK Business Wire
(HKICPA 110k members/students, ID numbers). HKCPA flag CONFIRMED by
second source (HKICPA's own notice + HK Business Wire) — included.
Verified 6 Dec 2026.

Script: 164 words, Helio avocado_v2:MAI_03 speed 115, raw 60.75 s,
trimmed 57.46 s. Alignment 164/164 (pocketsphinx, .venv-align;
spoken.json overrides: AI-assisted, APIs, OneDegree, ransomware,
twenty-nine — case-sensitive keys matching the punctuation-stripped
script token). Script reordered once so the ID-number payoff lands
mid-video (S3, 25.75–34.98 s) per the Market Wire hook-first rule.
Note: job script.txt keeps the script as spoken; the kit script-en.txt
is the same text. First TTS pass at speed 110 gave 59.0 s; re-did at
115 for a 57.46 s cut (closer to the ~50 s MW target; MW34 was 55.55 s).
Mix: -15.7 LUFS integrated, TP -1.4 dBTP, 22 SFX events
(mix_sfx.py --lufs -15).
Cuts: [0, 8.76, 25.75, 34.98, 50.86, 57.45] — 1726 frames @30fps.
Composition: MarketWireV40, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "21 Breaches in One Month"
Kit: ~/workspace/market-wire/fortieth-reel/
Production only — the 01:00 session releases (Facebook as Sai Fu ONLY).

Stills QA round 1 — run 47596589765 (frames 15/320/620/950/1250/1620):
SUCCESS. Hook f15 "21 BREACHES" big and clean; f320 URBTIX / 1.3
MILLION USERS clean; f620 ONEDEGREE / 110,000 CUSTOMERS clean; f950
AN ID NUMBER / LASTS A LIFETIME (payoff) clean; f1250 ACCOUNTANTS /
110,000 MORE clean; f1620 18 NEW MEASURES / FROM THE GOVERNMENT +
THE MARKET WIRE sign clean. No clipping, no z-fighting, no defects —
no fix round needed; proceed to final render.

Final render — run 47597231861 (SUCCESS, ~50 min):
1080x1920, 30 fps, 57.58 s, 15.4 MB, -15.68 LUFS / -4.43 dBTP.
Frame grabs from the FINAL MP4: hook f15 "21 BREACHES" big and clean;
mid f950 "AN ID NUMBER / LASTS A LIFETIME" clean; final frame f1725
NOT FINANCIAL ADVICE board big and centred, NOT covered by the bull
(bull far left, small) — mandatory check PASS. FINAL.
https://github.com/rsrizal2-ai/tdn-render/actions/runs/47597231861
