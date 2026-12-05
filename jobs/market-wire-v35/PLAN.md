# Market Wire v35 — Friday Wiped the Week Out

Story: Wall Street closed Friday 4 Dec 2026 sharply lower at INDEX level:
Nasdaq -2.37% to 24,186.78, Dow -396.08 points (-0.77%) to 50,760.79,
S&P 500 -1.47% to 7,297.07; Philadelphia Semiconductor Index -6.40% to
9,362.48, losing the 10,000 level. Broadcom and AMD each fell about 8%,
CoreWeave -12.23%. November payrolls unexpectedly fell 6,000 (vs +86,000
expected); October revised down to +144,000. Fed still seen hiking 25 bps
on 9 Dec (CME FedWatch >94%); traders pared bets on further hikes next
year. The week's gains were erased: Nasdaq ended the week only +0.2%, S&P
and Dow roughly flat. Framed at index level — NOT the Nvidia -8% / 10-Q
delay angle, which is MW #29's. No price prediction, no financial advice
beyond the closing board. Differs from MW #34 (SpaceX below IPO price):
this is the Friday close wiping out the week.

Verification: every core claim in >= 2 independent sources — Reuters via
Devdiscourse (S&P -1.47% / 7,297.07, Nasdaq -2.37% / 24,186.78, Dow
-0.77% / 50,760.79, PHLX -6.4%, week flat/+0.2%, Fed 25bp, pared hike
bets); Dimsum Daily (Dow -396.08, payrolls -6,000 vs +86,000, FedWatch
>94%, Broadcom/AMD ~8%, CoreWeave -12%, Micron -4%); Techflow Post
(index table incl. PHLX 9,362.48 -6.40%, Nasdaq -586.24, payrolls -6,000,
October +144,000, Fed >94%). Verified 6 Dec 2026. Correction vs the
scout brief: Micron fell 4.47%, NOT 8-12% — excluded from the 8% group.
The 2-year yield claim from the brief was dropped (not in the opened
sources, not needed).

Script: 162 words, Helio avocado_v2:MAI_03 speed 110, raw 57.65 s,
trimmed 53.38 s. Alignment 162/162 (pocketsphinx, .venv-align;
spoken.json overrides: ninety-six, Broadcom, sixty-two, eighty-six,
ninety-four, CoreWeave). Mix: -15.6 LUFS integrated, TP -1.4 dBTP
(mix_sfx.py --lufs -15, 22 SFX events).
Cuts: [0, 12.76, 23.9, 34.95, 48.33, 53.38] — 1604 frames @30fps.
Composition: MarketWireV35, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Tile gains a local `flat` prop (amber frame, "— WEEK" pill) for the DOW FLAT tile.
Title: "Friday Wiped the Week Out"
Kit: ~/workspace/market-wire/thirty-fifth-reel/
Production only — the 05:00 session releases. NFA final-frame check mandatory.

Stills QA round 1 — run 47548110570 (frames 15/450/620/900/1350/1590):
hook clean; S2 tiles clean, pills fully inside; S3 payrolls board clean;
S4 week-flat sign + tiles clean (amber FLAT tile renders correctly);
S5 NFA board big, bull far left, not covered. PASS, no fixes needed.
Final render — run 47548451978 (SUCCESS, ~48 min):
https://github.com/rsrizal2-ai/tdn-render/actions/runs/47548451978
1080x1920, 30 fps, 1604 frames, 53.53 s, 15.5 MB, -15.59 LUFS / -4.45
dBTP. Frame grabs from the FINAL MP4: hook f15 "NASDAQ -2.37% /
ON FRIDAY" clean; mid f900 "PAYROLLS -6,000 / IN NOVEMBER" clean;
f1350 "THE WEEK ENDED FLAT" + tiles NASDAQ +0.2% / DOW FLAT fully
inside; final frame f1603 NOT FINANCIAL ADVICE board big and NOT
covered by the bull — mandatory check PASS. FINAL.
Kit: ~/workspace/market-wire/thirty-fifth-reel/ (MP4 + script-en.txt +
captions.en_US.srt + captions.id_ID.srt + upload-metadata.txt +
story.md). Production only — the 05:00 session releases.
