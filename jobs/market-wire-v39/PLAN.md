# Market Wire v39 — Three Tankers Hit in 24 Hours

Story: Three tankers were struck by unknown projectiles off Fujairah, UAE,
in 24 hours (UKMTO warnings 230-26, 231-26, 232-26), 4–5 Dec 2026. First:
Fri 4 Dec ~11:00 UTC, Panama-flagged tanker anchored 9 nm east of
Fujairah — engine-room fire, 3 crew injured and evacuated. Second: Sat
5 Dec 04:56 UTC, Indian-flagged crude tanker MT Desh Viraat, 18 nm east
of Fujairah — fire extinguished, all 33 Indian seafarers safe (India's
shipping minister Sarbananda Sonowal). Third: Sat 5 Dec, tanker at anchor
nearby — condition unknown. No group has claimed responsibility; UKMTO
names no perpetrator or weapon type. Earlier in the week: LNG carrier MT
Glasgow hit by a projectile on 2 Dec; crude tanker MT Leader hit by a
drone on 1 Dec. Context: 30+ confirmed attacks on vessels in the Strait
of Hormuz and surrounding waters in November alone; tanker traffic
through the strait has collapsed to about 1% of normal (IMF PortWatch);
Kpler put Hormuz oil clearance at ~9 million barrels a day, roughly half
the pre-conflict level. Brent settled at $91.63 a barrel on Friday, down
from above $102 earlier in the week. No price prediction, no financial
advice beyond the closing board.

Verification: every core claim in >= 2 independent sources — Reuters
(18 nm strike, fire out, crew safe; separate incident at anchor,
condition unknown; Friday engine-room fire 9 nm, crew injured);
Marine Insight (Fri ~11:00 UTC, 9 nm, Panama-flagged, engine-room fire,
3 crew hurt and evacuated, 30+ attacks in November, Glasgow 2 Dec,
Leader 1 Dec); The Apex Wire (warnings 230-26/231-26/232-26, Desh Viraat
04:56 UTC, 33 safe per Sonowal, Brent $91.63, PortWatch 0.4 vs 40.4
tankers/day, Kpler ~9 mbd); The Hindu BusinessLine / IANS (Desh Viraat,
33 Indian seafarers safe, Sonowal); OilPrice / Reuters Clyde Russell
(Kpler 9.02 mbd late Nov, down from 23.29 mbd mid-Oct); Rigzone / Reuters
(Brent $91.63 Fri settle, down 1.4%). Verified 6 Dec 2026.
Dropped/softened: third-tanker distance — Reuters says 10 nm east of
Fujairah, Apex Wire says 15 nm east of Dibba; the script says "anchored
nearby" and names no distance. Gold ($3,783.3) not used — not needed.

Script: 161 words, Helio avocado_v2:MAI_03 speed 110, raw 60.12 s,
trimmed 55.14 s. Alignment 161/161 (pocketsphinx, .venv-align;
spoken.json overrides: Panama-flagged, sixty-three, Fujairah,
ninety-one, Viraat, thirty-three, Desh — keys are CASE-SENSITIVE and
must match script tokens exactly). Mix: -15.7 LUFS integrated, TP -1.4
dBTP (mix_sfx.py --lufs -15, 20 SFX events; TP 0.1 dB over the -1.5
ceiling — marginal, final MP4 loudness to be verified after render).
Cuts: [0, 10.14, 31.12, 42.03, 50.10, 55.14] — 1657 frames @30fps.
Composition: MarketWireV39, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Three Tankers Hit in 24 Hours"
Kit: ~/workspace/market-wire/thirty-ninth-reel/
Stills QA round 1 — run 47587446642 (frames 15/320/620/950/1130/1280/1400/
1560/1630): hook clean; S2 first-hit board clean; S3 sign "NOT ONE / BAD
DAY" small but legible (same geometry as MW34's accepted fix, two lines
size 92); S3 Hormuz board clean; S4 boards clean; S5 question board
clean; NFA board big, bull far left, not covered. One defect: frame 620
caught the DESH VIRAAT board mid-pop (pops at 20.6s, frame 620 = 20.67s).
Fix: stills frame 620 -> 660 (job.json).
Stills QA round 2 — run 47587902789: frame 660 "DESH VIRAAT / 18 MILES
OUT" big and clean at full size — PASS. All other frames unchanged.
Final render — run 47588391734 — SUCCESS, ~40 min
https://github.com/rsrizal2-ai/tdn-render/actions/runs/47588391734
1080x1920, 30 fps, 55.30 s (1657 frames), 15.0 MB, -15.69 LUFS /
-4.44 dBTP. Frame grabs from the FINAL MP4: hook f15 "THREE TANKERS /
IN 24 HOURS" clean; f660 "DESH VIRAAT / 18 MILES OUT" clean; f1080
"MORE THAN 30 / VESSELS HIT" clean; f1400 "BRENT $91.63 / ON FRIDAY"
clean; final frame f1656 NOT FINANCIAL ADVICE board big and centred,
NOT covered by the bull — mandatory check PASS. FINAL.
Production only — the 21:00 session releases. NFA final-frame check mandatory.
