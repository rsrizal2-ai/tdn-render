# PLAN — The Market Wire #42 "The Fed Hikes While Jobs Shrink"

Slot: MARKET WIRE 09:00, 7 Dec 2026. Production only — parent releases.
Composition: MarketWireV42 (template: MarketWireV41, same Scene/Board/Bull
pattern). Job: jobs/market-wire-v42. 1704 frames @30fps = 56.70 s.

## Verification gate (PASSED, 7 Dec 2026)
Every core claim in >= 2 independent sources; no fallback needed.
- FOMC meets Dec 8-9, decision Wed Dec 9; CME FedWatch 94.6% for a 25bp
  hike (5.4% for 50bp) — CME Group 4 Dec; Reuters 3 Dec (91%); Motley
  Fool 5 Dec (95.6% 25bp). Rate to 4.00-4.25% from 3.75-4.00%.
- Nov payrolls -6,000 vs +90,000 expected (Reuters poll; CNN) / +86,000
  (WSJ poll) — BLS via CNN, AP, USA Today, Investopedia, Morningstar,
  4 Dec. Unemployment 4.0% (from 4.1%) as 178,000 left the workforce;
  Sep+Oct revised down 78,000 combined; Oct +144,000; leisure and
  hospitality -31,000.
- Oct CPI +0.4% m/m (BLS via Barchart/Cranes week-ahead) — the payoff:
  inflation will not cool, so the Fed picks the inflation fight.
- Friday 4 Dec closes (AP/Barchart): S&P 500 7,297.07 (-1.47%), Nasdaq
  24,186.78 (-2.37%), Dow 50,760.79 (-0.77%).
- Nov CPI Thu Dec 10, 8:30 a.m. ET; federal funding expires end of Fri
  Dec 11, lapse from Sat Dec 12 if Congress does not act (P.L. 119-103)
  — week-ahead sources 6-7 Dec (AInvest, Cranes, FirstFeed, Kalkine).

## Script (163 words, hook-first)
S1 hook (0-7.03): "Minus six thousand jobs. And the Fed is about to raise
rates anyway." S2 jobs miss (7.03-19.86). S3 PAYOFF (19.86-28.85):
inflation will not cool — Oct CPI +0.4% — Fed picks the inflation fight.
S4 the hike (28.85-40.77): Dec 8-9, 94.6%, 4.00-4.25%. S5 Friday's fear
(40.77-48.11): S&P -1.47%, Nasdaq -2.37%, Dow -0.77%. S6 week ahead
(48.11-56.70): CPI Thursday, funding out Friday, three days three shocks,
NOT FINANCIAL ADVICE (bull far left, small — mandatory check).

## Voice / mix
Helio avocado_v2:MAI_03. First pass speed 115 gave trimmed 51.65 s (too
short); re-did at speed 105: raw 62.87 s, trimmed 56.70 s. Alignment
163/163 (pocketsphinx, .venv-align; spoken.json: ninety-four, thirty-one,
seventy-eight, quarter-point split). Mix -15.6 LUFS / -1.2 dBTP
(mix_sfx.py --lufs -15, 22 SFX events).

## CUTS
[0, 7.03, 19.86, 28.85, 40.77, 48.11, 56.70]

## Render
Branch prod/premake-1207-mw42 (base origin/prod/premake-1207-fb46).
Stills first (frames 15/320/640/950/1250/1690), fix framing defects, then
final render mode=render. Verify MP4: 1080x1920 30fps, ~56.7 s, loudness
~-15 LUFS on the MP4 itself, frame grabs hook/mid/final — final frame
NOT FINANCIAL ADVICE board big and NOT covered by the host.

## Stills QA round 1 — run 47686968058: PASS, no fix round needed
Frames 15/320/640/950/1250/1690: f15 "MINUS 6,000 JOBS" big and clean;
f320 "EXPECTED +90,000" clean; f640 "INFLATION WILL NOT COOL" (payoff)
clean; f950 "HIKE EXPECTED WEDNESDAY" clean; f1250 "FRIDAY'S FEAR"
clean; f1690 "NOT FINANCIAL ADVICE" big and centred, bull far left
small — mandatory NFA check PASS in stills. No clipping, no overlap.

## Final render — run 47687253408: SUCCESS (49m01s)
MP4 verified locally: 1080x1920, 30 fps, H.264 + AAC, 56.85 s, 15.8 MB,
-15.63 LUFS integrated / -4.20 dBTP (loudnorm on the MP4 itself).
Frame grabs from the FINAL MP4: hook 0.5 s "MINUS 6,000 JOBS" big and
clean; mid 21.5 s "INFLATION WILL NOT COOL" (payoff) clean; final
56.70 s NOT FINANCIAL ADVICE board big and centred, NOT covered by the
bull (bull far left, small) — mandatory check PASS.
