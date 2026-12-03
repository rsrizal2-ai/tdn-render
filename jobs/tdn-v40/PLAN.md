# TDN v40 — Gambia Votes With Marbles, Not Ballots

Story: The Gambia picks its president on Saturday 5 December 2026 by
dropping a single glass marble into a sealed drum — no paper ballots.
1,146,474 registered voters; 1,773 polling stations; 53 constituencies;
7 candidates. The marble system has been in use since the 1960s; the marble
strikes a bicycle bell inside the drum; marbles are counted on hole boards
in public. Incumbent Adama Barrow, 61, seeks a third term after ending
22 years of dictatorship in 2016 on a one-term promise. Main challengers
Ousainou Darboe, 78, and Talib Bensouda, 40. One recent poll (Gambia
Participates, Round 3, 18 Nov) has the top three within 4 points
(28/25/24). Twist: single round, first past the post — most marbles wins,
no runoff, no 50% needed; results the day after.

Verification: every core claim in >= 2 independent sources — AP (via
reflector.com, 3 Dec 2026: election Sat 5 Dec, marble system, 1,773
stations, Barrow third term, 6 challengers, results day after); Wikipedia
2026 Gambian presidential election (5 Dec 2026, marble + bell + hole-board
count, 9 candidates cleared, 2 withdrew, Barrow/Darboe/Bensouda);
TalkAfrica (1,146,474 voters, 53 constituencies, 1,773 stations, system
since 1965, 200–500 hole boards); The African Mirror (5 Dec, marble
system, main contenders); The Times (world's last marble system, began in
the 1960s, Barrow 61, third term since 2017, promised term limits if
re-elected). Poll 28/25/24: Gambia Participates Round 3 (18 Nov) via On
The Ground ep. 25. Conflicting Voice poll (38/24/11) NOT used — script
says only "within four points". Verified 4 Dec 2026.
Excluded: any claim about who will win (polls are snapshots, not
results); the Jammeh-era details beyond "22 years of dictatorship".

Script: 200 words, Helio avocado_v2:MAI_03 at speed 110, raw 81.29 s,
trimmed 73.69 s. Alignment 200/200 (pocketsphinx, .venv-align;
spoken.json overrides: Adama, Bensouda, Darboe, Ousainou, Talib,
Fifty-three, seventy-three, seventy-eight, sixty-one, twenty-two).
Mix: -15.6 LUFS integrated, TP -1.4 dBTP, 23 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 9.30, 15.98, 26.94, 42.67, 58.59, 62.05, 73.69] — 2213 frames @30fps.
Composition: TdnV40, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Gambia Votes With Marbles, Not Ballots"
Kit: ~/workspace/the-daily-toon-news/fortieth-video/
Production only — the 17:00 session releases (YouTube/TikTok/Instagram;
NOT Facebook).

Stills QA:
- Round 1 — run 47164461387 (frames 75/420/660/780/1230/1680/1830/2190):
  DEFECTS — S3 stamp "ONE RING, ONE VOTE" text fragmented/cut at both
  edges (CanvasPlane measureText font race); S4 board "53 CONSTITUENCIES /
  7 CANDIDATES" 2nd line clipped by counting panel; S1 stamp "WITH
  MARBLES" top clipped by hook board; S2/S4/S5/S6 side persons out of
  frame; S5 drums cut at edges.
- Fix commit cac58bf: deterministic stamp font size (no measureText);
  S1 stamp y 9.2 -> 8.2; S4 counting panel y 6.4 -> 4.8; S5 drums
  +-4.4 -> +-4.0; persons +-5.6 -> +-4.8 (S2/S4/S5/S6); S4 drum -4.4 -> -3.6.
- Round 2 — run 47166171007: S4 FIXED (board + panel + persons clean);
  S6 stamp correct size; S1 stamp clear; S5/S2 persons in frame. STILL
  BROKEN — S3 gold stamp still fragmented (same as round 1).
- Fix commit 5190dbd: S3 + S5 gold stamps replaced by Boards (proven
  component); added still frame 1520 (S5 board check).
- Round 3 — run 47168129140 (frames +1520): S5 board "HE PROMISED / ONE
  TERM" PERFECT; S2/S4/S6/S7 clean; S3 board "ONE RING, / ONE VOTE"
  both lines legible BUT a dark rectangle overlays the board's
  center-top, dimming the middle letters of "ONE RING," (no frame
  visible on that board).
- Final render run 47172519812 SUCCESS (1080x1920, 30 fps, 73.81 s,
  27.10 MB, -15.7 LUFS / -4.5 dBTP). Frame grabs: hook + closing clean.
  BUT the S3 dark rectangle is CONFIRMED REAL in the final MP4 (frame
  780 grab) — not a stills-only artifact. Root cause unknown (suspected
  Board->Board swap at the same tree position reusing a stale
  CanvasPlane texture; S4's identical-pattern swap renders clean, so
  not fully explained).
- Fix commit (pending): S3 second beat Board -> Sign "ONE RING, ONE
  VOTE" (different component, signs render clean everywhere). Re-run
  stills f780, then final render again.
Final render: run (pending — re-render after S3 Sign fix)
