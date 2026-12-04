# Market Wire v29 — Nvidia Down 8% as Its 10-Q Slips a Second Time

Story: Nvidia fell ~8% on Fri 4 Dec 2026 after Semafor (Rohan Goswami, citing
sources) reported it was expected to miss its 10-Q filing deadline a second
time; Nvidia had not confirmed. Earnings 17 Nov 2026: $115.8B revenue, +103%
(double last year) — but the 10-Q never came, breaking five straight quarters
of same-day filing, even though CFO Colette Kress said earlier in the week
(UBS conference) it was nearly complete / well advanced / on track. The 10-Q
carries the risk factors and legal proceedings the earnings release does not.
CEO Jensen Huang testified Thu 3 Dec before the Senate Banking Committee
(grilled on chip smuggling to China; conceded advanced chips have likely been
smuggled) — that testimony handed the filing's drafters new material. Payoff
(delivered mid-video, ~38 s): the market is not pricing the earnings (public
since 17 Nov), it is pricing what the late filing might say. D.A. Davidson's
Gil Luria: delay most likely added disclosure; the concern is a possible
restatement. Stock down ~40% in three months. Ends "Not financial advice."
Verified 5 Dec 2026 (Barron's, WSJ live coverage, The Inference, Reuters via
MSN, Motley Fool, Barchart, Seeking Alpha/TradingView, NY Post, Coinpaper).
"Reported SEC accounting probe" and "S&P credit watch" are REPORTED, not
confirmed — the script does not state them.

Script: 164 words, Helio avocado_v2:MAI_03 speed 110, raw 61.25 s, trimmed
55.75 s. Alignment 164/164 tokens (pocketsphinx, .venv-align; spoken.json
override: filing's -> filing ess). Mix: -15.8 LUFS integrated, TP -1.4 dBTP,
24 SFX events (mix_sfx.py --lufs -15).
CUTS = [0, 8.09, 26.83, 37.51, 46.33, 55.75] — 1675 frames @30fps.
Composition: MarketWireV29 (modelled on MarketWireV28), 720x1280, render
scale 1.5, gl swangle, concurrency 3.
Hook frame 1: board "-8% / IN ONE DAY" big text, NO chip/overlay over the
hook board (MW #18/#20 lesson). NVIDIA tile $138 -8.0% at 2.9 s.
Payoff mid-video: S4 opens (~37.7 s) with board "THE PAYOFF / NOT THE
EARNINGS" — the market prices the late filing, not the earnings.
Title: "Nvidia Down 8% as Its 10-Q Slips a Second Time"
Kit: ~/workspace/market-wire/twenty-ninth-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.
Branch: prod/premake-1205-mw29 (sparse worktree ~/workspace/tdn-render-wt-mw29).

Stills QA:
- Round 1 — run 47415857963: hook "-8% / IN ONE DAY" clean, no overlay;
  NVIDIA $138 -8.0% tile clean; "SECOND MISSED / 10-Q DEADLINE",
  "$115.8 BILLION / DOUBLE LAST YEAR", "SOME LIKELY / SMUGGLED",
  "THE PAYOFF / NOT THE EARNINGS" (mid payoff), "THE FEAR: / A
  RESTATEMENT", "DOWN 40% / IN THREE MONTHS" — all full-size and clean.
  TWO DEFECTS: (1) the four story Sign strips ("BUT THE TEN Q NEVER
  CAME", "THIS TIME: NOTHING", "NEW MATERIAL FOR THE DRAFTERS",
  "PUBLIC SINCE NOVEMBER 17") rendered too small at s=[12.2,0.9];
  (2) the S5 bull drifted half out of frame by the NFA frame (camera
  dolly). NFA board itself big and NOT covered by the bull.
- Round 2 — run 47417327048 (frames 500/670/1055/1255/1650): all four
  signs enlarged to s=[12.2,1.8] size 130 — big and readable; S5 bull
  moved x -4.85 -> -4.2, fully in frame at the NFA frame; NFA board
  big and NOT covered. PASS.

Final render: run 47417911979 — success (1h11m40s). MP4 downloaded + verified
5 Dec 2026: 1080x1920, 30 fps, 55.89 s, 16.25 MB, −15.7 LUFS, TP −4.43 dBTP;
hook/mid payoff/NFA frame grabs PASS (NFA board NOT covered by the bull).
Kit story.md updated + upload-metadata.txt written.
