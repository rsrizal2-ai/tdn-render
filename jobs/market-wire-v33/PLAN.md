# Market Wire v33 — Fifty Basis Points. Stocks Rallied Anyway.

Story: RBI hiked the repo rate 50 bps to 6.00% from 5.50% on Fri 4 Dec 2026
— double the 25 bps most economists expected; MPC 5-1, second hike in a
row, biggest single move since 30 Sep 2022. Inflation: October CPI 6.1%,
a two-year high, breaching the 6% upper tolerance. The rally: RBI also
raised its FY27 GDP growth forecast to 7.5% (from 7.1%). Banks led: Nifty
Bank surged ~800 pts intraday; Sensex closed +429.57 (+0.52%) at
83,796.94, Nifty +50.40 (+0.20%) at 25,698.90 — snapping a three-session
losing streak. Payoff (growth forecast 7.5%) delivered mid-video (~27.9 s
board). Ends "Not financial advice."
Verified 5 Dec 2026 (The Hindu BusinessLine; Moneycontrol via TradingView;
Reuters via TradingView; Outlook Money; Upstox — all 4 Dec 2026).

Script: 165 words, Helio avocado_v2:MAI_03 speed 110, raw 57.69 s, trimmed
53.18 s. Alignment 165/165 tokens (pocketsphinx, .venv-align; spoken.json
overrides: eighty-three, ninety-seven, twenty-five, ninety-nine,
twenty-two, India's, bank's, Sensex).
Mix: -15.6 LUFS integrated, TP -1.2 dBTP, 19 SFX events (mix_sfx.py
--lufs -15).
CUTS = [0, 6.15, 17.48, 32.66, 46.47, 53.18] — 1596 frames @30fps.
Composition: MarketWireV33, 720x1280, render scale 1.5, gl swangle,
concurrency 3.
Hook frame 1: board "50 BASIS POINTS / RBI HIKED — STOCKS RALLIED" big
text, NO chip/overlay over the hook board (MW #18/#20 lesson).
Payoff mid-video: S3 board "GROWTH FORECAST 7.5% / UP FROM 7.1%" at
~27.9 s — the growth-forecast raise + banks' rally delivered mid-video.
Title: "Fifty Basis Points. Stocks Rallied Anyway."
Kit: ~/workspace/market-wire/thirty-third-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.
Branch: prod/premake-1205-mw33 (sparse worktree
~/workspace/tdn-render-wt-mw33; full checkout hits disk quota).
Disk-quota notes: this VM's /home/hatch quota flaps at the edge — several
writes failed with EDQUOT and succeeded on retry after a short wait
(worktree add needed --no-checkout + sparse checkout; trim.py's first
ffmpeg run aborted and succeeded on retry). Nothing was deleted to make
room; the main tdn-render repo's uncommitted FB #26 changes were left
untouched (this kit lives in its own worktree/branch).

Stills QA:
- Round 1 — run 47386635843: hook "50 BASIS POINTS" clean, no overlay;
  "SECOND HIKE IN A ROW", "OCTOBER CPI 6.1%", mid-payoff "GROWTH FORECAST
  7.5% / UP FROM 7.1%", "SENSEX +430", "NIFTY +50", NFA board big and NOT
  covered by the bull — all clean. ONE defect: S2 rate dial overlapped the
  "MOST EXPECTED HALF THAT" sign, and the long signs rendered small (Sign
  does not auto-fit; size 56 on a 12.2-wide sign fills ~36% of the bar).
  Fixed: dial lowered to y=4.6 + shrunk (rt 1.7→1.45), sign raised to
  y=8.0, sign type enlarged (DOUBLE 56→88, STOCKS RALLIED 88→110, MOST
  EXPECTED 68→92, SO WHY 60→88, SNAPPED 56→88). S4 green up-arrow reads
  abstract (T-shaped, pillar-like) but covers nothing — left as is, same
  call as MW28's red arrow.
- Round 2 — run 47388601210 (frames 100/165/330/750/1410): all five fixed
  frames clean — dial clear of the sign, all signs legible. PASS.

Final render: run 47390054907 — success (~72 min). MP4 downloaded + verified
5 Dec 2026: 1080x1920, 30 fps, 53.25 s, 17.10 MB, −15.5 LUFS (ebur128);
hook/mid-payoff "GROWTH FORECAST 7.5%"/SENSEX +430 (38.0 s)/NIFTY +50
(44.0 s)/closing NFA frame grabs PASS (NFA board NOT covered by the bull).
Kit story.md updated + upload-metadata.txt written.
