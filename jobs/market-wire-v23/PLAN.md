# Market Wire v23 — Bitcoin Crashes to $50,700 — Its Worst Day Since the FTX Collapse

Story: Bitcoin plunged 13.66% on Thursday 3 Dec 2026 to ~$50,700 (Coinbase low
$50,730), its biggest one-day drop since the FTX collapse (Nov 2022) and lowest
price since August 2024 — nearly 60% below the October 2025 record high of
$126,080. More than $2B in leveraged crypto positions liquidated in 24h
(CoinGlass via The Block; ~90% longs; largest single liquidation $42.1M BTC-USD
long on Hyperliquid; 247,000+ traders wiped out). Ethereum fell ~10%; the whole
crypto market lost ~$200B in a day, below $2T. Twist: US spot Bitcoin ETFs took
in $190.2M on Wednesday 2 Dec, ending a 10-session outflow streak ($4.18B
drained) — the money came back, the price crashed anyway. Trigger (background
only, not the angle): NSA/CISA/White House joint call 2 Dec to move to
post-quantum cryptography after AI companies disclosed discoveries; Cloudflare
CEO warning. Ends "Not financial advice."
Verified per parent brief 4 Dec 2026 (TradingView/CryptoBriefing; The Block;
CoinDesk; Babypips/Yahoo Finance; TheStreet; CoinGlass; Fool) + re-check by
this run 4 Dec 2026 (same sources confirmed live).

Script: 168 words (parent brief counted 163 — actual count 168), Helio
avocado_v2:MAI_03 speed 110, raw 63.94 s, trimmed 59.53 s. Alignment 168/168
tokens (pocketsphinx, .venv-align; spoken.json overrides: Ethereum, FTX,
ETFs, one-day, forty-two).
Mix: -15.5 LUFS integrated, TP -1.4 dBTP, 21 SFX events (mix_sfx.py --lufs -15).
CUTS = [0, 9.12, 22.11, 36.66, 53.29, 59.53] — 1786 frames @30fps.
Composition: MarketWireV23, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Hook frame 1: board "$50,700 / BITCOIN'S WORST DAY" big text, NO chip/overlay
over the hook board (MW #18/#20 lesson).
Payoff mid-video: S3 opens (~22.3 s) with board "$2B LIQUIDATED / IN 24 HOURS"
— the liquidation wipeout delivered mid-video; S4 carries the second twist
(ETF +$190M inflow) before the closing question.
Title: "Bitcoin Crashes to $50,700 — Its Worst Day Since the FTX Collapse"
Kit: ~/workspace/market-wire/twenty-third-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.

Workspace note: built in a fresh partial clone
~/workspace/tdn-render-clones/market-wire-v23 (branch prod/premake-1204-mw23),
NOT in ~/workspace/tdn-render — the main repo is occupied by the live MW27
sibling (branch prod/premake-1204-mw27, uncommitted Root.tsx changes; a branch
switch there would fail on Root.tsx and strand its work), and a full clone
failed on the disk quota (branch working tree 2.03 GB vs ~1.5 GB headroom).
Only engine/ + .github/ + jobs/market-wire-v22 (+ this job) are checked out;
commit adds ONLY MarketWireV23.tsx, the Root.tsx registration, and
jobs/market-wire-v23/ — the mass "D" entries in git status are files never
checked out in this clone, NOT deletions.

Stills QA:
- Round 1 — run 47167766854: hook "$50,700 / BITCOIN'S WORST DAY" clean, no
  overlay; $2B board clean; BTC tile -13.66% clean, pill "▼ DOWN" full;
  payoff board "$2B LIQUIDATED / IN 24 HOURS" clean; 90% board clean;
  $42.1M board clean; ETH board clean; twist board clean; +$190M green board
  clean; floor board + THE MARKET WIRE sign clean; NFA board big and NOT
  covered by the bull — mandatory check PASS. One gap: frame 460 caught
  tile2 mid pop-in (scale ~0.03), so its full-size state was unverified.
- Round 2 — run 47168409330 (frames 510, 645): tile2 "LOWEST SINCE /
  AUG 2024 / ▼ LOW" fully readable, pill not clipped; tile3 -60% + sign
  "BIGGEST ONE-DAY DROP SINCE NOV 2022" clean. PASS — no code changes.
Final render: run 47168939225 — success. MP4 downloaded + verified 4 Dec 2026: 1080x1920, 30 fps, 59.58 s, 18.56 MB, −15.5 LUFS; hook/mid payoff/closing NFA frame grabs PASS (NFA board NOT covered by the bull).
