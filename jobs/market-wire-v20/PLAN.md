# Market Wire v20 — BlackRock Flips Back to Overweight in Seven Weeks

Story: BlackRock Investment Institute upgraded US equities from neutral
to overweight on 1 Dec 2026 in its 2027 outlook, reversing its
mid-October downgrade (~7 weeks earlier). Reason: the next AI phase is
adoption, not building — early adopters could grow earnings faster than
the market expects, and November's tech selloff made valuations more
attractive. Tactical view, 6-12 month horizon. Hyperscaler AI capex
projected at ~$1.25 trillion by 2030. But the payoff is not guaranteed:
ADP private payrolls added just 76,000 jobs in November (vs 80,000
expected); October revised down from 86,000 to 67,000. Next tests: the
official BLS payrolls report on Friday, then the Fed meets December 8-9.
No price prediction, no financial advice beyond the closing board.

Verification: every core claim in >= 2 independent sources — Barron's
(upgrade 1 Dec, reversal of mid-Oct downgrade, AI selloff valuations);
Funds Europe (neutral to overweight, AI adoption shift, 2027 outlook
themes); CryptoBriefing (tactical overweight, 6-12 month horizon, Oct
12-13 downgrade); ADP release 2 Dec 2026 (76,000 Nov; Oct revised 86K to
67K; services +73K, goods +3K; base pay +3.3%); Reuters via TradingView
(76K vs 80K expected, BLS report Friday); FXStreet (76K vs 80K expected,
Oct revised to 67K). Fed meets Dec 8-9 per MW #16 verification. Verified
3 Dec 2026.
Excluded: EM stocks/local-bond overweight (also in the outlook — not
needed); the $1.25T figure's midyear revision detail (single-source
context, not in script).

Script: 161 words, Helio avocado_v2:MAI_03 at speed 110, raw 58.89 s,
trimmed 54.00 s. Alignment 161/161 (pocketsphinx, .venv-align;
spoken.json overrides: BlackRock's, BlackRock, world's, Wednesday's,
seventy-six).
Mix: -15.5 LUFS integrated, TP -1.4 dBTP, 18 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 11.43, 21.59, 29.57, 39.11, 46.36, 54.00] — 1623 frames @30fps.
Composition: MarketWireV20, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "BlackRock Flips Back to Overweight in Seven Weeks"
Kit: ~/workspace/market-wire/twentieth-reel/
Production only — the 23:00 session releases. NFA final-frame check mandatory.

Stills QA:
- Round 1 — run 46933769906 (frames 15/350/650/900/1150/1400/1580): hook DEFECT — S1 chip "1 DEC 2026 · BLACKROCK 2027 OUTLOOK" (top 260) overlapped the "7 WEEKS / OF DOUBT" board through its scale-in; S2 "EARLY ADOPTERS" clean, chart label "USE IT" partly behind purple bars (minor, readable); S3 towers dark, windows low-contrast; S4 ADP sign visible at f900 (30s), tiles not yet up (pop 33.0s); S5 "DECEMBER 4 / PAYROLLS" clean; S6 NFA board "NOT FINANCIAL ADVICE" visible and NOT covered by the bull (bull far left, small) — mandatory check PASS.
- Fix commit 6ae9419: chip top 260 → 70; S3 towers #16233a → #22314e.
- Round 2 — run 46934980307 (frames 15/570/750/1020/1260/1580): f750 towers lighter, windows visible, "$1.25 TRILLION BY 2030" clean; f1020 ADP tiles "+76K / 4K SHORT" + "+80K / MISS" clean (S4 sign hides at 33.0s by design, tiles carry the labels); f1260 "DECEMBER 4" clean; f1580 NFA board clear. BUT f15: chip at top 70 now overlaps the "THE MARKET WIRE" brand sign — fix moved the collision, did not clear it.
- Fix commit e86d7db: chip top 70 → 180 (clear gap between brand sign bottom ~115px and hook board top ~275px).
- Round 3 — run 46935293545 (frames 15/570/750/1020/1260/1580): f15 chip now clear of both brand sign and hook board (tight ~15px gap to board top during scale-in, no overlap — better than MW16's accepted transient). Other scenes unchanged from round 2. PASS — stills QA complete (3 rounds).
- Final render 1 — run 46935568470 (success): 1080x1920, 30 fps, 54.14 s, 15.67 MB, −15.6 LUFS. Frame grabs: mid "$1.25 TRILLION BY 2030" clean; final-frame NFA board big and NOT covered by the bull — mandatory check PASS. BUT hook defect: the S1 chip overlaps the "7 WEEKS" board line at f15/f30 (chip band covers the top half of "7 WEEKS" for its whole 0.4–2.3s window). The round-3 still did NOT reproduce this — stills render the DOM overlay ~10% higher than the final render, so stills QA cannot be trusted for overlay positioning; final-render grabs are authoritative for the hook.
- Fix commit 5167560: S1 date chip removed entirely (hook board + "THE MARKET WIRE — DECEMBER" sign carry the scene).
Final render: run 46949802954 (re-render after chip removal) — SUCCESS. 1080x1920, 30 fps, 54.14 s, 15.71 MB, −15.6 LUFS. Frame grabs verified: hook f15/f30 "7 WEEKS / OF DOUBT" clean with no chip; final-frame NFA board big and uncovered by the bull — mandatory check PASS.
