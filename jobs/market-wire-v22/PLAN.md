# Market Wire v22 — America's Oil Reserve Is at Its Lowest Since 1982

Story: The US Strategic Petroleum Reserve fell to 270.5M barrels at the
end of November — lowest since August 1982 (Reuters/EIA) — even as tanker
attacks near the Strait of Hormuz pushed oil higher for a third straight
day (every day of December). Brent $95.53, intraday high $96.55; WTI
$87.16 (Reuters 0205 GMT; Ainance). IRGC: several tankers caught fire
after striking naval mines near the strait. Hormuz flows back above 80%
of pre-war levels; November attacks near October's record. US commercial
stockpiles +3.3M barrels to 422.2M (EIA via SMM). ANZ: refilling the SPR
over the next 12-18 months will itself support demand and prices.
Verified per parent brief 3 Dec 2026 (Reuters; SMM; Ainance; EIA; ANZ).

Script: 159 whitespace tokens (parent brief counts 158 words), Helio
avocado_v2:MAI_03 speed 110, raw 61.65 s, trimmed 57.54 s. Alignment
159/159 tokens (pocketsphinx, .venv-align; spoken.json overrides:
America's, Iran's, November's, October's, world's, eighty-two,
ninety-five, fifty-three, ninety-six, fifty-five, eighty-seven,
pre-war, refilling).
Mix: -15.5 LUFS integrated, TP -1.6 dBTP, 15 SFX events (mix_sfx.py --lufs -15).
CUTS = [0, 16.72, 31.31, 44.45, 52.07, 57.54] — 1729 frames @30fps.
Composition: MarketWireV22, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Hook frame 1: board "LOWEST SINCE 1982 / AMERICA'S OIL RESERVE" big text,
NO chip/overlay over the hook board (MW #18/#20 lesson).
Payoff mid-video: S3 opens (~31.5 s) with board "270.5M BARRELS /
LOWEST SINCE 1982" — the SPR number + Hormuz context delivered mid-video.
Title: "America's Oil Reserve Is at Its Lowest Since 1982"
Kit: ~/workspace/market-wire/twenty-second-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.

Stills QA:
- Round 1 — run 47047850502: hook "LOWEST SINCE 1982" clean, no overlay;
  mid payoff board clean; NFA board clear. Defect: Brent/WTI tile pill
  "DAY 3 UP" clipped at pill edge.
- Fix: pill text shortened (RISING / HIGH). Round 2 — run 47048224815:
  pill reads fully. PASS.
Final render: run 47048479301 — SUCCESS (37m52s). 1080x1920, 30 fps,
57.69 s, 17.57 MB, −15.4 LUFS (ebur128). Final-MP4 frame grabs: hook
fully readable, mid payoff board clean, final-frame NFA board big and
NOT covered by the bull — mandatory check PASS.
