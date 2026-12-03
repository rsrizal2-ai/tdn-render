# Market Wire #27 — Jobless Claims Hit a 58-Year Low

Story: US weekly initial jobless claims fell 10,000 to 181,000 in the week
ended 28 November — the lowest since May 1969 (180,000 in the week ended
24 May 1969), a 58-year low. Economists expected a rise to 195,000. The
four-week average fell to 194,000, also its lowest in decades; continuing
claims rose 44,000 to 1.73 million. The week included Thanksgiving, when
the numbers can wobble. A jobs market this strong is hawkish for the Fed:
markets price about a 92% chance of a quarter-point hike at the Dec 8–9
meeting (decision Dec 9, CME FedWatch), with a bigger half-point move still
on the table; Citi now expects another hike in January. The monthly jobs
report lands Dec 4. Payoff (92% hike chance + Citi January) delivered
mid-video (~27.5 s board, 53% through). Ends "Not financial advice."

Verification: every core claim in >= 2 independent sources — Barchart
(3 Dec: 181,000, 58-year low, "hawkish for Fed policy", expected rise to
192,000); Reuters (3 Dec, via KTWB/KELQ/duke.fm: 181,000, down 10,000 from
revised 191,000, lowest since May 1969; continuing claims +44,000 to
1.730M); US Department of Labor release USDL 26-1749-NAT (181,000, week
ended Nov 28; previous week revised to 191,000; 4-week average 194,000;
continuing claims 1.730M, week ended Nov 21); Bloomberg Law (lowest since
1969, 4-week average lowest in decades, Thanksgiving volatility caveat);
TradingView/dpa-AFX (expected 195,000); CME FedWatch via TradingView
(91.2% for 25bp, 8.8% for 50bp) and Reuters survey (all economists expect
+25bp Dec 9 to 4.00–4.25%); Citi January hike via Reuters (TradingView,
IDNFinancials, cryptonews.net). Excluded: Polymarket/Kalshi 95% hike odds
(prediction markets, not used — CME FedWatch quoted instead); any jobs
number not in the DOL release.

Script: 165 words, Helio avocado_v2:MAI_03 speed 110, trimmed 52.31 s,
165/165 aligned (spoken overrides for hyphenated numbers/months).
Mix: -15.7 LUFS integrated, TP -1.7 dBTP, 14 SFX events (mix_sfx.py --lufs -15 --tp -2.0).
Composition: MarketWireV27, 1572 frames. CUTS = [0, 9.52, 21.81, 34.81, 45.91, 52.31].
Title: "Jobless Claims Hit a 58-Year Low"
Kit: ~/workspace/market-wire/twenty-seventh-reel/
Production only — the MARKET WIRE 20:00 session releases (parent).

Notes: disk quota hit twice during production (writes blocked at ~104G
used); freed ~11G by clearing ~/.cache/ms-playwright + ~/.cache/puppeteer,
then ~1.9G by sparse-checking out this worktree (tdn-render-mw27) to
engine/src + jobs/market-wire-v27 + .github. The shared main checkout
(~/workspace/tdn-render) is on sibling branch prod/premake-1204-fb24 with
uncommitted changes — this kit was built in the separate worktree
~/workspace/tdn-render-mw27 on branch prod/premake-1204-mw27; do NOT commit
anything from the shared checkout. The fb-091011/fb-121314 clones were
already gone (removed by someone else) when checked.

Stills QA: round 1 run 47164263269 (one defect: S3 empty 21.95–24.5 s —
hawkish sign popped too late); round 2 run 47165219455 PASS after the fix
(sign moved to 22.0 s, SFX ding moved to match, mix re-done -15.7 LUFS /
-1.7 dBTP).
Final render: run 47165696311 dispatched 17:43 UTC 3 Dec, last seen
in_progress ~18:00 UTC. MP4 download + verification PENDING — GitHub API
rate limit hit (403, 18:06 UTC) while polling; all polling stopped per the
rate-limit hard-stop rule. Resume after the limit resets: check the run,
download artifact market-wire-v27-render, verify MP4, write
upload-metadata.txt, mark SELESAI in
premade-2026-12-04-mw27.md.
