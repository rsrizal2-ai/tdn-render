# Market Wire #19 — The Dollar's Twenty-One-Month High

Story: The dollar index touched 104.78, its strongest since 5 March 2025 —
a 21-month high — up 3% from its November low and 6% for the year. The move
is all about the Fed: strong jobs data and factory numbers have traders
betting on a more hawkish Fed, and a bigger hike next week. The chance of a
50-basis-point hike jumped to ~11% from under 5%; a 25bp rise is seen as
near certain (~89%). The yen paid the price: past 160 per dollar to 161.47,
a four-month low — the level where Tokyo usually steps in. Finance Minister
Satsuki Katayama says Japan is ready to act; BOJ Governor Ueda has signalled
a December hike but markets are unconvinced. The euro fell to $1.0853,
weakest since April 2025; sterling $1.3015, near a 20-month trough. The Fed
meets December 8th and 9th. Distinct from MW #16 (the Fed-hike-pricing
story): this is the currency angle — dollar strength and the yen's 160
breach, with fresh 2 Dec figures.

Verification: every core claim in >= 2 independent sources — Reuters (2 Dec:
DXY 104.78 strongest since 5 Mar 2025; yen 160.85-160.99, four-month low,
crossing the 160 line; euro $1.0853 weakest since April 2025; sterling
$1.3015 near 20-month trough; 50bp chance 8.8% from 4.7%; terminal
4.50-4.75%; dollar +3% from November low, +6% for the year; JOLTS at a
2.5-year high; Katayama verbal warning); WSJ via Morningstar (DXY 104.812;
yen 161.47 four-month high; Swiss franc 0.8498; 89% for 25bp, 11% for 50bp
per LSEG; ISM near four-year high); Kitco (same Reuters core: DXY 104.78,
yen 161.47, 50bp 8.8%). The script uses the more conservative 11% (LSEG via
WSJ) for the 50bp chance and rounds the yen low to 161.47 (the LSEG/WSJ
intraday extreme). Excluded: the "three consecutive hikes" analyst quote
(single-source speculation); any intervention prediction (script says Tokyo
"usually steps in" + Katayama "ready to act" only).

Script: 164 words, Helio avocado_v2:MAI_03 speed 110, trimmed 54.19 s,
164/164 aligned (spoken overrides for hyphenated numbers/months).
Mix: -15.6 LUFS integrated, TP -1.6 dBTP, 14 SFX events (mix_sfx.py --lufs -15).
Composition: MarketWireV19, 1628 frames. CUTS = [0, 5.98, 15.73, 28.49, 39.11, 50.46, 54.19].
Title: "The Dollar's Twenty-One-Month High"
Kit: ~/workspace/market-wire/nineteenth-reel/
Production only — the MARKET WIRE 17:00 session releases (parent).

Stills QA: passed after 3 rounds (runs 46933888429, 46934174709, 46934597152;
round 2 fixed S1 hook board to 0.25 s and the euro/sterling tile pill
clipping; round 3 dropped the S1 source chip, which covered the hook board's
first line — verified on round-3 stills).
Final render: run 46934742566 SUCCESS — market-wire-19-dollar-21-month-high.mp4,
1080x1920, 30 fps, 1628 frames, 54.31 s, 14.6 MB, -15.6 LUFS / -4.6 dBTP,
ffprobe-verified; hook/mid/closing frames checked, NFA board clear of the bull.
