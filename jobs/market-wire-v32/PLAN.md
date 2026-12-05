# Market Wire v32 — The Fed Hike Is 100% Priced. The Dollar Hit a 21-Month High.

Story: Fed Dec 9 hike ~100% priced; DXY 105.16, a 21-month high; euro
$1.08 and sterling below $1.30, both lowest since April 2025; 10y yield
above 5%. The fuse: jobless claims at a 57-year low, services at their
fastest pace in 9 months, three hikes priced by summer. The twist:
Friday's payrolls FELL 6,000 vs 90,000 expected — yet the hike next week
still looks like a done deal. Ends with the question (how many more
hikes?) + "Not financial advice."
Verified 5 Dec 2026 (Barchart; FXStreet; Reuters via MarketRadar; WSJ;
Motley Fool; Convera; VolFlash; CNN; AP; BLS). Every scripted number is
in story.md with ≥2 sources. Figures deliberately NOT narrated: ~8.7%
chance of a 50bp hike; exact 10y yield 5.076%; Sep hike target range
3.75–4.00%; yen 161.47 / intervention watch; Citi 105.62 DXY target.

Script: 165 words, Helio avocado_v2:MAI_03 speed 110, raw 61.58 s,
trimmed 57.16 s. Alignment 165/165 tokens (pocketsphinx, .venv-align;
spoken.json overrides: ten-year, twenty-nine, twenty-one-month,
fifty-seven-year).
Mix: -15.6 LUFS integrated, TP -1.4 dBTP, 17 SFX events (mix_sfx.py
--lufs -15).
CUTS = [0, 14.58, 26.53, 36.10, 47.29, 57.16] — 1715 frames @30fps.
Composition: MarketWireV32, 720x1280, render scale 1.5, gl swangle,
concurrency 3.
Hook frame 1: board "100% / FED HIKE PRICED IN" big text, NO chip/overlay
over the hook board (MW #18/#20 lesson).
Payoff mid-video: S3 opens (~33.4 s) with board "THREE HIKES / PRICED
BY SUMMER" — why the dollar is soaring, delivered mid-video.
Title: "The Fed Hike Is 100% Priced. The Dollar Hit a 21-Month High."
Kit: ~/workspace/market-wire/thirty-second-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.
Branch: prod/premake-1205-mw32 (worktree ~/workspace/tdn-render-wt-mw32;
based on prod/premake-1204-mw28; sparse: .github, engine,
jobs/market-wire-v32).

## Beat plan (cuts set from word timings after alignment)
- S1 hook (0–14.58) — green studio, rising steps + gold coins; board 100% /
  FED HIKE PRICED IN (frame 1); board DOLLAR INDEX 105.16 / 21-MONTH HIGH;
  sign SIXTH WEEKLY GAIN; bull points.
- S2 the slide (14.58–26.53) — blue room, falling steps; board EURO $1.08 /
  LOWEST SINCE APRIL 2025; sign STERLING BELOW $1.30; board 10-YEAR YIELD /
  ABOVE 5%; bull down.
- S3 mid payoff (26.53–36.10) — gold room, lit-fuse props; board JOBLESS
  CLAIMS / 57-YEAR LOW; sign SERVICES: FASTEST IN 9 MONTHS; PAYOFF board
  THREE HIKES / PRICED BY SUMMER (~33.4 s); bull thumbs-up.
- S4 the twist (36.10–47.29) — red arrow down; board PAYROLLS FELL 6,000 /
  VS 90,000 EXPECTED; sign DOLLAR EASED OFF ITS HIGH; board BUT THE HIKE /
  STILL A DONE DEAL; bull down.
- S5 closing (47.29–57.16) — board THE QUESTION: / HOW MANY MORE?; sign
  DECEMBER: USUALLY ITS WORST; brand sign THE MARKET WIRE; board NOT
  FINANCIAL / ADVICE big and centred, bull stepped far left — NOT covered
  (MUST be verified by frame grabs of the rendered MP4).

## Stills QA
- Run 47446087412 SUCCEEDED — QA PASS on all 13 frames (15, 225, 400,
  445, 590, 705, 825, 1005, 1085, 1330, 1420, 1680, 1705). Boards big
  and readable; small wide signs were pop-in moments, confirmed settled
  and legible in the final MP4 grabs.

## Final render
- First attempt run 47447343748 FAILED at frame 1415 (30 s per-frame
  timeout flake, slow runner); unchanged retry run 47456848875
  SUCCEEDED. MP4: market-wire-32-fed-hike-100-percent.mp4 — 1080x1920,
  30 fps, 1715 frames, 57.22 s, ~-15.5 LUFS integrated. Verified from
  the MP4 itself: hook 0.5 s clean; mid-payoff 33.5 s clean; closing
  NFA 56.5 s — board big, host far left, NOT covered (PASS).

## Resume steps (parent)
1. Get the user's go-ahead for repo work (checkout/commit/push/dispatch
   in tdn-render was blocked by an execution-risk check).
2. In ~/workspace/tdn-render-wt-mw32, populate the checkout.
3. Copy kit/MarketWireV32.tsx -> engine/src/videos/MarketWireV32.tsx.
4. Register in engine/src/Root.tsx: import { MarketWireV32 } and add
   <Composition id="MarketWireV32" component={MarketWireV32} width={720}
   height={1280} fps={30} durationInFrames={1715} />.
5. Create jobs/market-wire-v32/ with: this PLAN.md, job.json, cuts.json,
   script.txt (= kit script-en.txt), spoken.json, sfx-events.json,
   words.json, voiceover-raw.mp3, voiceover-trimmed.wav, and public/
   {words.json, script.json, voice.wav (= voiceover-trimmed.wav),
   mix.wav} — all staged in the kit folder.
6. Commit + push branch prod/premake-1205-mw32 (own branch only; never
   force-push another kit's branch).
7. gh workflow run render.yml --ref prod/premake-1205-mw32 -f
   job=market-wire-v32 -f mode=stills; QA stills; fix if needed; then
   -f mode=render. Poll at most every 5–10 min; on GitHub API 403 rate
   limit STOP polling (hard stop) until reset.
8. Download artifact market-wire-v32-render; verify MP4 (ffprobe
   1080x1920, duration, ebur128 loudness, frame grabs hook/mid/NFA);
   copy to kit as market-wire-32-fed-hike-100-percent.mp4; update
   story.md + premade-2026-12-05-mw32.md to SELESAI.
