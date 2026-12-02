# MW v17 — Bitcoin Lost Its Crown

Story: Bitcoin slipped back below $60,000 on Wednesday 2 Dec 2026, giving
up Tuesday's rebound (topped $61,400) as the 10-year yield held above 5%
(5.066%). ADP: private employers added 76,000 jobs in November, below the
80,000 forecast; October revised down to 67,000 from 86,000. Traders price
a December hike at 91% (CME FedWatch, Binance market update); the Fed meets
Dec 8-9, decision Dec 9. The twist: on the day Warren Buffett died,
Berkshire Hathaway's market value ($1.218T) passed Bitcoin's ($1.199T).
Gold rose past $3,640; Bitcoin funds lost $314.4M on Tuesday, a 10th
straight day of outflows. Friday brings the jobs report.

Verification: Binance Market Update 2 Dec 2026 (BTC range $59,500–$61,400;
ADP 76K vs 80K; 10Y above 5%; gold $3,643.66; FedWatch 91.2% pre-ADP;
Berkshire $1.218T vs BTC $1.199T via ChainCatcher/8marketcap); Bitcoin
Magazine 2 Dec 2026 (BTC $59,817.79 at 6:45am ET; 10Y 5.066%; ADP 76K,
Oct revised 67K; ETF outflows $314.4M, 10th day); CryptoDisrupt 2 Dec 2026
(ADP 76K; 10Y 5.066%; Friday payrolls 90K expected); NewsBTC 2 Dec 2026
(10Y 5.06% Dec 1; Fed range 3.75–4.00%). Verified 3 Dec 2026.
CAUTION applied: the 91% figure is the CME FedWatch reading in the Binance
update (pre-ADP); another source put post-ADP odds near 94% — the script
uses 91% and the story.md notes the other reading. Berkshire/Bitcoin values
are the 8marketcap snapshot on the day Buffett died, as cited by Binance.

Script: 165 words, Helio avocado_v2:MAI_03 speed 110, raw 60.49 s, trimmed
55.15 s. Alignment 165/165 (pocketsphinx, .venv-align; spoken.json
overrides: ADP, Buffett, Hathaway, seventy-six, ninety-one, sixty-seven,
ten-year).
Mix: -15.6 LUFS integrated, TP -1.3 dBTP, 15 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 5.13, 10.85, 18.81, 26.83, 39.33, 47.85, 55.15] — 1657 frames @30fps.
Composition: MarketWireV17, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Bitcoin Lost Its Crown"
Kit: ~/workspace/market-wire/seventeenth-reel/
Production only — the MARKET WIRE 04:00 session releases (Sai Fu profile).

## Beat plan
- S1 hook (0–5.13) — big Bitcoin coin, red world; board BELOW $60K /
  AGAIN. (0.5); sign BITCOIN LOST MORE THAN A PRICE LEVEL (2.6); chip
  2 DEC 2026 · BINANCE MARKET UPDATE (0.4–2.3).
- S2 the slip (5.13–10.85) — falling chart $61,400 → $59,600; board
  TUESDAY'S REBOUND / GIVEN UP (5.6); sign YIELDS HELD ABOVE 5% (8.2).
- S3 ADP jobs (10.85–18.81) — forecast vs actual bars; board ADP: 76,000
  JOBS (11.4); sign BELOW THE 80,000 FORECAST (14.2); sign OCTOBER
  REVISED DOWN TO 67,000 (16.5).
- S4 yield + hike odds (18.81–26.83) — board 10-YEAR YIELD / 5.06%
  (19.3); board DECEMBER HIKE: 91% (22.5); sign FED MEETS DECEMBER 8–9
  (24.9).
- S5 Berkshire passes Bitcoin (26.83–39.33) — payoff; board BERKSHIRE
  PASSED / BITCOIN (27.4); tiles BERKSHIRE $1.218T RANK 17 (30.0) /
  BITCOIN $1.199T RANK 18 (32.5); sign ON THE DAY BUFFETT DIED (35.6).
- S6 gold + ETF outflows (39.33–47.85) — tiles GOLD $3,644 +1.0% (40.0) /
  BTC FUNDS -$314M DAY 10 (42.5); sign TENTH STRAIGHT DAY OF OUTFLOWS
  (45.0).
- S7 Friday payrolls + NFA (47.85–55.15) — calendar DECEMBER 4 PAYROLLS
  (48.3, leaves 49.8); board IF IT COMES IN HOT / THE HIKE IS LOCKED IN
  (49.8); brand sign THE MARKET WIRE (52.4); board NOT FINANCIAL / ADVICE
  (54.2) — big, centred, bull far left at s=0.72, fully clear.

## Stills QA
- Round 1 run 46934454290 — S3 ADP bottom label overlapped the red bar; hook board
  not visible at frame 15 (scale-in at 0.5 s).
- Round 2 run 46934619248 — bars fixed, label clear; hook board still covered by
  the HTML source chip (top:260).
- Round 3 run 46934919359 — chip moved to top:700; frame 45 verified: hook board
  "BELOW $60K / AGAIN." fully visible. STILLS QA PASSED (3 rounds).
  Known minor defect: the S1 chip (0.4-2.3 s) crosses the bull host's head at the
  left edge for ~2 s.
- Final render: run 46935128314 — SUCCESS. MP4 1080x1920, 30 fps, 55.30 s, -15.66 LUFS / -4.34 dBTP. Hook + NFA frame grabs verified.
