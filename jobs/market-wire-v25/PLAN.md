# Market Wire #25 — Tesla's $3.4 Trillion Question Nobody Votes On

Story: Tesla's annual shareholder meeting, 3 Dec 2026, Gigafactory Texas.
The ballot carries only three items: re-elect Musk, Denholm and Straubel
as Class I directors; an advisory say-on-pay vote on Musk's 2025 pay
(reported $158B, up to $1T if Tesla hits every milestone); ratify PwC as
auditor. NO merger vote: the Tesla-SpaceX all-stock combination (~$3.4T
combined) is only in talks — no signed deal, no agreed price. A merger
would need more than half of ALL Tesla shares (~1.98B of 3.95B) at its
own special meeting. Denholm's re-election is the one contested item:
ISS and Glass Lewis recommend voting AGAINST her. Norway's $2.2T fund
NBIM votes no on the pay item but yes on all three directors.

Verification: every core claim in >= 2 independent sources — Tesla DEF
14A proxy (SEC, 19 Oct 2026) via multiple reports (ballot items, meeting
3 Dec 3pm CT Gigafactory Texas); WSJ 29 Nov via Tikr/AInvest (all-stock,
~$3.4T combined, SpaceX ~$1.81T / Tesla ~$1.58T, no agreement, no terms);
FT 24 Nov via Orbit Alpha (agreement not close); AInvest/financefeeds
(3,952,757,946 shares outstanding 15 Oct; merger needs >1.976B yes votes;
own special meeting); Electrek/Barron's/Tesla 18 Nov letter (ISS + Glass
Lewis against Denholm only; board insufficiently responsive to 2025
declassification vote); NBIM via Reuters/Investing.com/tradingdashboard
($2.2T fund votes against pay, backs all three directors + PwC).
Excluded: CLSA's 35% premium / 4 SpaceX shares per Tesla share (analyst
scenario, not a confirmed offer); any merger timetable (none announced).

Script: 162 words, Helio avocado_v2:MAI_03 speed 110, raw 60.05 s,
trimmed 55.76 s. Alignment 162/162 tokens (pocketsphinx, .venv-align;
spoken.json overrides: Tesla/tess la, SpaceX, Elon, Robyn, Denholm,
Straubel, JB, ISS, PwC, Musk's, Norway's, Tesla's, Re-electing,
fifty-eight). Mix: -15.6 LUFS integrated, TP -1.4 dBTP, 16 SFX events
(mix_sfx.py --lufs -15). CUTS = [0, 17.69, 33.16, 41.1, 52.07, 55.76] —
1675 frames @30fps. Composition: MarketWireV25, 720x1280, render scale
1.5, gl swangle, concurrency 3.
Hook frame 1: board "$3.4 TRILLION / NOBODY VOTES ON IT" big text,
visible from frame 0 (no scale-in), NO chip/overlay over the hook board
(MW #18/#20 lesson). Payoff mid-video: S3 opens (~33.5 s) with board
"1.98B YES VOTES / MORE THAN HALF OF ALL SHARES".
Title: "Tesla's $3.4 Trillion Question Nobody Votes On"
Kit: ~/workspace/market-wire/twenty-fifth-reel/
Production only — the MARKET WIRE 10:00 session releases (parent).

Stills QA: round 1 run 47162849758 — hook/mid/NFA clean; one defect:
ballot papers in S3 floated above the ballot box (fixed: lowered to the
slot) + three stills frames landed exactly on transitions (moved to
mid-board moments). Round 2 run 47163850337 — PASS on all frames.
Final render: run 47164459141 SUCCESS — market-wire-25-tesla-3-4-trillion-
no-vote.mp4, 1080x1920, 30 fps, 1675 frames, 55.89 s, 16.54 MB,
−15.5 LUFS (ebur128), ffprobe-verified; hook/mid/closing frames checked
from the final MP4, NFA board clear of the bull.
