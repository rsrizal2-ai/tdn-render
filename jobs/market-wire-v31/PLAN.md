# Market Wire v31 — Asia Follows the Rout (Kospi -5%, 4 Dec 2026)

Story: Korea's Kospi fell 5.01% on Friday 4 Dec 2026, wiping out a
six-session winning streak, after a Wall Street Journal report that
OpenAI ended November with about $50B in annualised revenue — nearly
20% below its own Q4 target. Samsung -6.07%, SK Hynix -6.28%; the
Korea Exchange halted program trading for five minutes (sidecar).
Nikkei -2.70% to 59,944.73, first close below 60,000 since 27 Nov.
SoftBank surged as much as +15% in the morning, then reversed to down
7.5%. Shanghai -1.24%, Hang Seng -1.17%. Angle differs from MW #10
(the Korea +6.2% rally): this is the rout — one weak number cracking
the AI trade across an entire continent. Payoff (the trigger: OpenAI's
$50B miss, 20% below target) delivered mid-video (~24.8 s board).
Ends "Not financial advice."
Verified 5 Dec 2026 (Reuters 4 Dec 2026 via Euronext; dpa-AFX via
TradingView; MarketWatch; businessnews.com.my; AInvest for the WSJ
figures). Excluded: the "record intraday high" for the Kospi (not
confirmed in the sources used — script says only "opened higher");
SoftBank's close is given as the Reuters "last down 7.5%" figure, not
the -8.2% in one secondary write-up.

Script: 155 words, Helio avocado_v2:MAI_03 speed 110, raw 55.65 s,
trimmed 51.90 s. Alignment 155/155 tokens (pocketsphinx,
.venv-align; spoken.json overrides: Kospi, Hynix, SK, OpenAI,
six-day). NOTE: the script uses two standalone em-dashes; the
aligner's display-word list drops them, so public/script.json is
built from words.json (155 tokens, exact caption sync) instead of
prep_voice.py's whitespace split (which would give 157 tokens and
shift every caption after the first dash by one). No re-record
needed — the spoken audio is unchanged.
Mix: -15.6 LUFS integrated, TP -1.5 dBTP, 18 SFX events (mix_sfx.py
--lufs -15).
CUTS = [0, 8.43, 17.24, 26.75, 42.76, 51.9] — 1559 frames @30fps.
Composition: MarketWireV31, 720x1280, render scale 1.5, gl swangle,
concurrency 3.
Hook frame 1: board "DOWN 5% / IN ONE DAY" big text, NO chip/overlay
over the hook board (MW #18/#20 lesson).
Payoff mid-video: S3 opens (~17.3 s) with sign "THE TRIGGER", then
board "OPENAI'S $50 BILLION / REVENUE MISS" (~19.3 s) and "NEARLY
20% BELOW / ITS OWN TARGET" (~24.8 s).
Title: "Asia Follows the Rout"
Kit: ~/workspace/market-wire/thirty-first-reel/ (PENDING: /home/hatch
disk quota exceeded at production time — kit files staged at
/var/tmp/mw31/kit until the quota frees; see the detail file)
Production only — DO NOT RELEASE. NFA final-frame check mandatory.
Branch: prod/premake-1205-mw31 (clone in /var/tmp/mw31/repo; the
usual sparse worktree under ~/workspace could not be created —
/home/hatch writes fail with "Disk quota exceeded").

Stills QA:
- Round 1 — run 47386033424: hook "DOWN 5% / IN ONE DAY" clean, no
  overlay; KOSPI board clean; Samsung tile clean; payoff board
  "NEARLY 20% BELOW / ITS OWN TARGET" clean; NFA board big and NOT
  covered by the bull. Three defects: (1) ChartScreen big "-5.01%"
  struck through by the descending line (f345/f480); (2) the
  "PROGRAM TRADING HALTED 5 MINUTES" sign at y 7.5 covered the
  chart's big text (f480); (3) message signs (s=[12.2,0.9]) rendered
  as thin strips with small text — worst the Shanghai sign (size 46,
  light blue on navy, f1230) and the WSJ sign (f640).
- Fix commit 4bfaf6d: chart big text dropped; halted sign moved to
  y 12.2 (the vacated tile slot — tiles hide at 14.7 when it pops);
  all 9 message signs widened to s=[12.2,1.3] with ~1.5x text
  (brand sign untouched).
- Round 2 — run 47388292212 (frames 345/480/640/1230/1450): chart
  line clean, halted sign on top and legible, WSJ + Shanghai +
  wobble signs all readable. PASS — stills QA complete (2 rounds).

Final render: run 47389336344 — success. MP4 downloaded + verified
5 Dec 2026: 1080x1920, 30 fps, 51.97 s, 16.6 MB, −15.6 LUFS
(ebur128), TP −4.56 dBTP. Frame grabs from the final MP4: hook f15
"DOWN 5% / IN ONE DAY" clean with no chip; mid payoff f780 "NEARLY
20% BELOW / ITS OWN TARGET" clean; final frame f1558 NFA board big
and NOT covered by the bull — mandatory check PASS.
