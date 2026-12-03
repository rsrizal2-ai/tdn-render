# Market Wire #26 — Huang Admits the Chips Were Smuggled

Story: Nvidia CEO Jensen Huang's first PUBLIC Senate Banking Committee
hearing, 3 Dec 2026 — grilled over his affair with Alice Huang (former
Megaspeed executive; senators call her a suspected Chinese spy) and, under
oath, admitted "Regretfully, I do believe that computers are being smuggled
with our chips in it". He denied lying and denied ever giving her sensitive
information. DOJ has sent Nvidia subpoenas (Nvidia a witness, not a target
— AG Blanche); the SEC is investigating Nvidia's accounting after $23.7B of
Singapore-billed sales vanished from its reports (Warren & Wyden letter,
reply due 14 Dec). Trump defended Huang during the hearing. Nvidia slipped
2% on the day after falling 3% on Wednesday (close $151.72). Distinct from
MW #18 (closed-door House hearing 2 Dec): this is the new public Senate
hearing with the on-the-record admission.

Verification: every core claim in >= 2 independent sources — USA Today live
updates 3 Dec (hearing 10 a.m., Warren quote, admission quote, denied lying,
Trump defended Huang, $25M ballroom); AP via Western Investor (conceded
smuggling, Warren "deliberate strategy", Alice Huang reportedly linked to
Chinese intelligence, 12-hour closed-door House session Tue); NY Post 3 Dec
(story change Tue->Thu, "I never provided sensitive or confidential
information to her", pressed by Sen. Tim Scott); Reuters via TradingView
(DOJ subpoenas, Nvidia as witness; Megaspeed $13.3B contracts); WhatIfNews
(SEC investigating accounting per NYT Nov; DOJ subpoenas per Bloomberg;
Singapore sales $23.7B, 18% of revenue FY ended Jan 2025, line removed;
Warren/Wyden letter due Dec 14); WSJ live coverage (Nvidia "slipped 2%");
Equiti/TradingKey (Dec 2 close -3.00% to $151.72). Day-move note: WSJ
reported -2% intraday Thu; Equiti reported -3.16% following testimony —
script uses the WSJ -2% figure. The affair is framed only as reported
context; the spy link is "suspected"/"reportedly" throughout.

Script: 160 words, Helio avocado_v2:MAI_03 speed 110, raw 60.81 s,
trimmed 56.0 s, 160/160 aligned (spoken overrides: Nvidia's->nvidia,
Huang->wong, Megaspeed->mega speed, twenty-three->twenty three).
Mix: -15.6 LUFS integrated, TP -1.5 dBTP, 14 SFX events (mix_sfx.py --lufs -15).
Composition: MarketWireV26, 1683 frames. CUTS = [0, 7.0, 13.19, 22.98, 35.53, 46.98, 56.1].
Pacing note: the admission receipt (verbatim quote board) lands at ~14.9 s
by voiceover timing; the second payoff ($23.7B Singapore sales vanished)
lands mid-late at ~42.1 s. Hook-first kept throughout.
Title: "Huang Admits the Chips Were Smuggled"
Kit: ~/workspace/market-wire/twenty-sixth-reel/
Production only — the MARKET WIRE 17:00 session releases (parent).
Branch: prod/premake-1204-mw26, worktree ~/workspace/tdn-render-wt-mw26.

Stills QA: round 1 run 47163605727 — hook/mid/payoff/NFA clean; one defect:
tile pills "HEARING DAY"/"DAY BEFORE" clipped at the pill edges (same class
as V19/V22). Round 2 run 47165197145 (pills shortened to DOWN) — pill reads
"▼ DOWN" fully. PASS.
Final render: run 47165635532 — success. MP4 downloaded + verified 4 Dec
2026: 1080x1920, 30 fps, 56.15 s, 17.27 MB, −15.5 LUFS; hook/mid payoff
quote board/closing NFA frame grabs PASS (NFA board NOT covered by the
bull). Kit story.md + upload-metadata.txt FILE lines filled.
