# Market Wire v21 — Salesforce Beat Everything — and Lost 11%

Story: Salesforce beat every Q3 number Wall Street set (revenue +13% to
$11.63B vs ~$11.45-11.47B est.; adj EPS $4.14 vs $3.44 est.) yet the stock
lost ~11% in extended trading. The payoff (MIDDLE of the video): the Q4
guide missed — revenue guided $12.14-12.29B vs $12.34B consensus, adj EPS
guide $3.39-3.41 vs $3.55. Free cash flow fell 33% to $1.47B (vs $1.94B
forecast). Wednesday close $192 (-1.12%) before the after-hours plunge
dragged Nasdaq futures lower across Asia; stock ~-28% YTD as investors
ask whether AI is eating the software business Salesforce built. The
quarter was a win; the outlook was the warning. Not financial advice.

Verification: facts supplied verified in the production brief — Reuters
2 Dec 2026 + COINOTAG/CoinStats/TradingKey 3 Dec 2026 (Q3 revenue +13%
$11.63B; adj EPS $4.14 vs $3.44; Q4 guide $12.14-12.29B vs $12.34B;
EPS guide $3.39-3.41 vs $3.55; -11% extended trading; Wed close $192
-1.12%; FCF -33% $1.47B; YTD -27/28%). Script uses -28% YTD per brief.

Script: 156 words (verbatim, supplied final), Helio avocado_v2:MAI_03
at speed 110, raw 57.36 s, trimmed 53.36 s. Alignment 156/156
(pocketsphinx, .venv-align; spoken.json overrides for hyphenated
numbers: third-quarter, fourth-quarter, thirty-three, forty-four,
ninety-two, twenty-eight, after-hours).
Mix: -15.7 LUFS integrated, TP -1.5 dBTP, 19 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 5.93, 16.70, 29.41, 41.67, 49.37, 53.36] — 1603 frames @30fps.
Composition: MarketWireV21, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Salesforce Beat Everything — and Lost 11%"
Kit: ~/workspace/market-wire/twenty-first-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.
NO DOM chips/overlays (MW #18/#20 lesson) — all text on in-world boards.

Beat plan:
- S1 hook (0-5.93) — board "-11%" huge red / "BEAT EVERYTHING"; sign
  SALESFORCE · Q3 EARNINGS; bull points.
- S2 the beat (5.93-16.70) — sign Q3: BEAT ON EVERY LINE; tile Q3
  REVENUE $11.63B ▲13%; tile PROFIT/SHARE $4.14 vs EST $3.44.
- S3 THE PAYOFF, MIDDLE (16.70-29.41) — sign WHY DID TRADERS RUN?;
  board THE FUTURE: / THE Q4 GUIDE; tiles Q4 GUIDE $12.14-12.29B MISS
  vs ANALYSTS WANTED $12.34B; sign PROFIT GUIDE MISSED TOO.
- S4 (29.41-41.67) — tile FREE CASH FLOW $1.47B ▼33%; board WED CLOSE
  $192 / DOWN 1%; sign AFTER-HOURS PLUNGE · NASDAQ FUTURES DOWN.
- S5 (41.67-49.37) — board -28% THIS YEAR / SALESFORCE YTD; sign IS AI
  EATING SOFTWARE?
- S6 closing (49.37-53.36) — signs THE QUARTER WAS A WIN / THE OUTLOOK
  WAS THE WARNING; board NOT FINANCIAL / ADVICE big and centred, bull
  stepped far left and small.

Stills QA:
- Run 47047794015 (frames 15/45/300/690/840/960/1350/1590): all clean in ONE round — hook "-11% / BEAT EVERYTHING" fully readable, S2 revenue tile clean, S3 guide tiles "$12.14-12.29B MISS" vs "$12.34B EST" clean, S4 FCF tile clean, S5 "-28% THIS YEAR" clean, S6 NFA board big and NOT covered by the bull. No DOM chips anywhere, so no MW20-style stills/final mismatch risk.
Final render: run 47048426684 — SUCCESS (first final render). 1080x1920, 30 fps, 53.48 s, 14.96 MB, -15.6 LUFS (ebur128). Frame grabs from the final MP4: hook 0.5 s clean, mid 23.0 s guide tiles clean, final 52.9 s NFA board big and uncovered by the bull — mandatory check PASS.
