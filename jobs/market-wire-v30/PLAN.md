# Market Wire v30 — OpenAI's $50 Billion Stall

Story: OpenAI ended November at ~$50B annualized revenue, flat for two
months and ~20% below its internal Q4 target (WSJ 4 Dec 2026, citing
people familiar with the matter). Blamed in part on the lukewarm debut
of GPT-6.2; consumer + enterprise spending both below expectations.
Market reaction: Nasdaq futures ~-2%, Nvidia ~-3%, SoftBank gave up a
+15% gain to close -7% in Tokyo. Payoff (the market verdict: Nasdaq /
Nvidia / SoftBank tiles) delivered mid-video (~29.9–37.1 s). Ends "Not
financial advice."
Verified 5 Dec 2026 (WSJ 4 Dec 2026; TipRanks 4 Dec 2026; Barron's
4 Dec 2026; Investor's Business Daily 4 Dec 2026; Barchart 4 Dec 2026).
All script numbers match the sources; "reportedly" frames the GPT-6.2
cause (WSJ attributes it to people familiar with the matter). The
Nvidia -8% / 10-Q delay story is MW #29's angle, NOT used here.
SoftBank's -7% is the Tokyo close (WSJ); the intraday +15%-to-negative
swing is corroborated by AInvest/Barchart.

Script: 164 words, Helio avocado_v2:MAI_03 speed 110, raw 62.16 s,
trimmed 57.57 s. Alignment 164/164 tokens (pocketsphinx, .venv-align;
spoken.json overrides: OpenAI, OpenAI's, ChatGPT, GPT-6.2). script.json
tokens fixed to 164 (em-dash tokens dropped so Captions indices align).
Mix: -15.5 LUFS integrated, TP -1.3 dBTP, 16 SFX events (mix_sfx.py
--lufs -15).
CUTS = [0, 18.2, 29.7, 43.4, 53.3, 57.57] — 1728 frames @30fps.
Composition: MarketWireV30, 720x1280, render scale 1.5, gl swangle,
concurrency 3.
Hook frame 1: board "$50 BILLION / FLAT FOR TWO MONTHS" big text, NO
chip/overlay over the hook board (MW #18/#20 lesson).
Payoff mid-video: S3 opens (~29.9 s) with tiles NASDAQ -2%, NVIDIA
-3%, SOFTBANK -7% — the market verdict delivered mid-video.
Title: "OpenAI's $50 Billion Stall"
Kit: ~/workspace/market-wire/thirtieth-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.
Branch: prod/premake-1205-mw30 (sparse worktree
~/workspace/tdn-render-wt-mw30; full checkout hits disk quota).

Disk note: home quota was full at 01:0x WITA (mkdir failed). Freed
~70 MB by deleting MP4s of already-released TDN #38/#39/#40 per the
standing delete-after-release order (scripts/captions/metadata kept).
Quota is shared with ~15 parallel premake agents; if the final MP4
download fails on quota, that is the blocker to report.

Stills QA:
- Round 1 — run 47386328875: hook "$50 BILLION / FLAT FOR TWO
  MONTHS" clean; "20% BELOW TARGET" clean; GPT-6.2 board clean;
  question board "CAN'T GROW ITS SALES? / WHAT ABOUT THE CHIPS?"
  clean; "THE AI TRADE'S / BIGGEST WARNING YET" clean; NFA board big
  and NOT covered by the bull — PASS. DEFECTS (4): (1) FlatLine red
  chart line read as a random red scratch across S1 (frames 30/240/
  470) — removed; (2) "THE WALL STREET JOURNAL REPORTS" Sign far too
  small to read (frame 240) — replaced with a two-line Board;
  (3) "SPENDING FELL SHORT" Sign small (frame 730) — replaced with a
  two-line Board; (4) S3 red down-arrow read as an abstract red "T"/
  pillar (frames 920/1000/1140) — removed, tiles enlarged 4.6 -> 5.8
  and a second coin stack added to fill the scene.
- Round 2 — run 47387596213: "WALL STREET JOURNAL / REPORTS" board
  big and readable, FlatLine scratch gone (frames 240/470);
  "SPENDING / FELL SHORT" board big and clean (frame 730); Nasdaq
  and SoftBank tiles bigger, red arrow gone, second coin stack fills
  S3 (frames 920/1140). All round-1 defects fixed. PASS.

Final render:
- Run 47388616932 — FAILURE (completed/failure). Rendered 1296/1728
  frames (~55 min) then died: "Error: Timeout (30000ms) exceeded
  rendering the component at frame 1298" (t≈43.3 s, S3→S4 overlap).
  No page crash; single-frame timeout under swangle at concurrency 3
  on the GH runner — treated as transient, retrying the same job
  unchanged.
- Retry run 47398655844 — SUCCESS (completed/success, ~45 min).
  MP4 downloaded + verified 5 Dec 2026: 1080x1920, 30 fps, 57.64 s,
  18.78 MB, -15.4 LUFS (ebur128). Final-MP4 frame grabs: hook "$50
  BILLION / FLAT FOR TWO MONTHS" clean; mid payoff "NASDAQ FUTURES
  -2%" tile clean; closing NOT FINANCIAL ADVICE board big and NOT
  covered by the bull — PASS. Kit story.md updated +
  upload-metadata.txt written. MP4 copied to kit.
