# Market Wire v41 — Bitcoin Bounced $6,000 in 48 Hours

Story: Bitcoin bounced from a Saturday low near $40,800 — its lowest
since January 2024 — to about $47,200 on Sunday 6 Dec 2026, a $6,000+
move in 48 hours. The crash: Friday $3.62B liquidated, Saturday $4.34B,
nearly 600,000 traders liquidated Saturday alone; spot BTC ETFs lost
about $1.25B in two sessions; Fear & Greed 9 (5 Dec) / 8 (6 Dec). The
trigger was a question about math, not a hack: on 2 Dec the NSA, CISA
and the White House cyber office warned AI advances could weaken some
cryptography; on 4 Dec a rumor (Martin Shkreli, citing unnamed sources)
claimed OpenAI had proved P = BQP — denied by OpenAI the same evening.
On Saturday 5 Dec OpenAI and Anthropic said together there is no
immediate threat; Bitcoin jumped about 3% in minutes. Sunday's short
squeeze peaked near $47,247 with $120M+ of shorts liquidated in an
hour. Even so, Standard Chartered cut its year-end target from $100,000
to $60,000. Payoff, mid-video (S3): no exchange failed, no one was
hacked — the trigger was a question about math.

Verification: every core claim in >= 2 independent sources —
TradingView/CryptoBriefing 6 Dec (low $40,700-40,900, recovery
$46,000-47,000, ETF outflows $1.25-1.80B, StanChart $100k->$60k);
SeekingAlpha 6 Dec (Sunday rebound above $46,336, low $40,833 on
Binance, StanChart cut); AskTraders 6 Dec (low ~$40,900, recovered
~$46,200); Bitcoin.com News 4-5 Dec (Coinglass $3.62B Fri / $4.34B
Sat, 497,530 / 591,214 traders, ETF -$1.25B over two sessions, Fear &
Greed 6 on 4 Dec); Kaupr 6 Dec ($3.62B Fri / $4.34B Sat); alternative.me
via CoinStats / BlockchainBubbles / Datawallet (Fear & Greed 9 on 5
Dec, 8 on 6 Dec); Briefly/Bitcoin Magazine 6 Dec (peak $47,247,
+$6,000 above $40,000, joint statement 12:21 p.m. ET, NSA 2 Dec
warning); AInvest / dev.to / Medium (Shkreli P=BQP rumor 4 Dec, denied
same evening by Dan Roberts and Mark Chen). Verified 7 Dec 2026.
Note: the joint statement was Saturday 5 Dec (not Friday) — script
says "Saturday, OpenAI and Anthropic said it together". The "almost
$8 billion in two days" line is the sum of the two reported Coinglass
daily totals ($3.62B + $4.34B = $7.96B); boards show the split.
Excluded: the "Fear & Greed hit 2" CoinMarketCap reading (alternative.me
is the cited index; 9/8 used); Strategy's $24.9B paper loss (not needed);
Kiyosaki "100% out of crypto" (single-source colour, not used).

Script: 165 words, Helio avocado_v2:MAI_03 speed 115, raw 60.81 s,
trimmed 55.61 s. Alignment 165/165 (pocketsphinx, .venv-align;
spoken.json overrides: AI, NSA, OpenAI, Anthropic ("an tropic"),
forty-eight, forty-seven — case-sensitive keys matching the
punctuation-stripped script token). Hook-first: "$6,000 in 48 hours"
is sentence one and the first frame; payoff (no hack, a question
about math) lands mid-video in S3 (20.18-32.56 s).
Mix: -15.5 LUFS integrated, TP -1.6 dBTP, 22 SFX events
(mix_sfx.py --lufs -15).
Cuts: [0, 7.10, 20.18, 32.56, 38.82, 51.64, 55.61] — 1671 frames @30fps.
Composition: MarketWireV41, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Bitcoin Bounced $6,000 in 48 Hours"
Kit: ~/workspace/market-wire/forty-first-reel/
Production only — the 05:00 session releases (Facebook as Sai Fu ONLY).

Stills QA round 1 — run 47677811690 (frames 15/320/640/950/1250/1660):
SUCCESS. Hook f15 "$6,000" big and clean; f320 "$40,800 / SATURDAY'S
LOW" clean; f640 "NO EXCHANGE FAILED / NO ONE WAS HACKED" (payoff)
clean; f950 "DENIED THE SAME EVENING" sign small but legible (same
pattern as MW40 signs); f1250 "$47,200 / SUNDAY PEAK" clean; f1660
"NOT FINANCIAL ADVICE" big and centred, NOT covered by the bull
(bull far left, small) — mandatory check PASS in stills. No clipping,
no z-fighting, no defects — no fix round needed; proceed to final render.
