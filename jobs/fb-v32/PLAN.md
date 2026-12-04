# FB REEL #32 — 177 Votes. One Night That Could Change India.

Story: On Thursday 3 Dec 2026 India's Rajya Sabha passed the Constitution
(132nd Amendment) Bill 2026 — 33% reservation for women in the Lok Sabha
and state assemblies, tied to a fresh delimitation — by 177 votes to 65,
with 242 members present and voting, after 16+ hours of debate. The Lok
Sabha had cleared it on Tuesday 1 Dec, 363 to 166, with one abstention.
The package also raises the Lok Sabha ceiling from 550 to 850 seats (up to
815 from states + 35 from UTs) and state-assembly ceilings from 500 to
650, aiming for rollout in the 2029 general election. NOT yet law: it
must be ratified by at least half of the 28 state legislatures, then
receive the President's assent. The opposition calls the redraw
gerrymandering; the government denies it. FRAMING: the vote was
3 DECEMBER — never presented as happening now; the script says so.

Verification: every core claim in >= 2 independent sources — The Hindu
BusinessLine (3 Dec 2026: 177-65, 242 present, 16+ hours, 363-166 + 1
abstention, 550->850 with 815+35, 500->650, 2029 rollout, ratification by
half of 28 states + President's assent); Jagran Josh (177-65, 363-166,
Amit Shah rebuttal, DMK/BJD/BRS/YSRCP backing); TBS News (177-65,
50% seat expansion, 33% quota, 3 Dec); The Daily Jagran (177-65, no
abstentions in RS, 363-166 in LS, 550->850). Excluded: the April 2026
failed attempt (different vote, not needed in a 134-word script); the
UP-40-seats / TN-20 / Kerala-10 state-by-state estimates (proposals,
not final); PM Modi's "biggest empowerment step since independence"
quote (rhetoric, not needed).

Script: 134 words, Helio avocado_v2:MAI_03 speed 110, trimmed 46.97 s,
134/134 aligned (spoken overrides: seventy-seven -> "seventy seven",
sixty-five -> "sixty five", sixty-six -> "sixty six", sixty-three ->
"sixty three", thirty-three -> "thirty three", twenty-eight ->
"twenty eight", twenty-nine -> "twenty nine", delimitation ->
"the limitation").
Mix: -15.7 LUFS integrated, TP -1.4 dBTP, 11 SFX events (mix_sfx.py --lufs -15).
Composition: FbV32, 1412 frames. CUTS = [0, 4.54, 14.47, 18.55, 25.15, 29.87, 37.15, 41.26, 46.97].
Title: "177 Votes. One Night That Could Change India."
Kit: ~/workspace/the-daily-toon-news/fb-32-video/
Production only — the FB 23:00 session releases (parent).

Environment notes (5 Dec 2026, kit agent):
- Home disk quota was EXCEEDED at session start: `git stash` failed
  silently (exit 1, no output), `git fetch` / worktree creation failed
  with "Disk quota exceeded", even `touch` under ~ failed. Freed by
  `pip cache purge` (~64M) + deleting verify-v23/fb-23-kyiv-mall-strike.mp4
  (13.5M, FB #23 already released — standing cleanup order).
- The shared tree ~/workspace/tdn-render was DIRTY (582 files, fb26-era
  deletions + fb-v20/v23 mods + untracked FbV25/TdnV37/MarketWireV20 +
  jobs) and its branch had been switched to prod/premake-1205-fb27 by a
  sibling agent mid-session (17:06 UTC). A `git stash push` saved the
  dirty state to stash@{0} but the restore-to-HEAD failed partway on
  quota; `git stash pop` afterwards restored the tree to its dirty state
  (584 files — the +2 are the fb27 agent's new untracked jobs/fb-v27/
  and jobs/tdn-v45/) and dropped the stash. Shared tree left exactly as
  found, on prod/premake-1205-fb27 — DO NOT touch it.
- This kit was therefore built in a FRESH depth-1 clone at
  /var/tmp/tdn-fb32 (branch prod/premake-1204-fb26, own branch
  prod/premake-1205-fb32). /var/tmp is a 2G tmpfs — the clone is scratch;
  the durable artifacts are the pushed branch + the kit folder.

Stills QA: round 1 run 47389574756 PASS — all 10 frames verified (hook
board "177 VOTES / FOR INDIA'S WOMEN", Rajya Sabha tally bars, 363 board,
delimitation grid, 550/850 bars, "14 OF 28 STATES MUST RATIFY" sign,
"GERRYMANDERING?" board, brand sign clear of the parliament dome).
No defects found; no re-render needed.
Final render: run 47391373249 dispatched 17:50 UTC, completed/success
~18:55 UTC (~65 min, software GL). MP4 downloaded + verified 5 Dec:
1080x1920, 30 fps, 47.07 s, 16.38 MB, -15.7 LUFS (loudnorm), TP -4.4 dBTP.
Frame grabs from the final MP4 (hook 0.5s / mid 25.5s / closing 46.4s)
+ 1 fps contact sheet: all pass. Kit placed in
~/workspace/the-daily-toon-news/fb-32-video/.
