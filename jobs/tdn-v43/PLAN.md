# TDN v43 — Five Dead at Russia's Top Nuclear Weapons Lab

Story: Explosion + fire at the Russian Federal Nuclear Centre in Sarov on
Thursday evening 3 Dec 2026 killed five workers. Officials say a gunpowder
charge self-detonated at a conventional-munitions workshop; no radiation
leak, readings normal, fire quickly contained. Sarov is a closed city
(code name Arzamas-16), home of the first Soviet atomic bomb (1946), run
by state company Rosatom. The IAEA is asking Moscow for more answers.

Verification: every core claim in >= 2 independent sources — AP (via
reflector.com, 4 Dec 2026: 5 killed, explosion + fire, conventional
weapons shop, no radiation, centre since 1946, ~350 km east of Moscow);
Reuters (4 Dec 2026: 5 staff killed, no fissile materials present,
radiation normal, ~400 km east, Arzamas-16, founded 1946-47, VNIIEF under
Rosatom); CNN (4 Dec 2026: gunpowder charge spontaneously detonated,
fire contained, no threat, radiation normal, Finland detected nothing,
closed city, Los Alamos equivalent, first Soviet bomb, IAEA asking for
more info, not a drone attack per Mediazona); WSJ (4 Dec 2026: 5 killed,
gunpowder charge, fire quickly put out, radiation normal, IAEA contacted
Russia, Finland no abnormal levels, Arzamas-16, since 1946); BBC via
People (4 Dec 2026: evening of Thu 3 Dec, non-nuclear production site,
Rosatom statement, Peskov confirmed, victims not identified); The Times
(4 Dec 2026: experimental assembly area, isolated, fire promptly
contained, no threat). Excluded: any claim about what exactly was being
assembled (not disclosed — script says so); casualty figures beyond the
confirmed five (other casualties "being verified" — not in script).
Verified 5 Dec 2026.

Script: 199 words, Helio avocado_v2:MAI_03 at speed 110, raw 80.74 s,
trimmed 73.92 s. Alignment 199/199 (pocketsphinx, .venv-align;
spoken.json overrides: Arzamas-16 -> "arzamas sixteen", Centre ->
"center", Rosatom -> "ross atom", Sarov -> "suh rove", forty-six ->
"forty six", kilometres -> "kilometers").
Mix: -15.6 LUFS integrated, TP -1.3 dBTP, 26 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 9.42, 21.9, 37.99, 43.95, 55.41, 73.92] — 2220 frames @30fps.
Composition: TdnV43, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Five Dead at Russia's Top Nuclear Weapons Lab"
Kit: ~/workspace/the-daily-toon-news/forty-third-video/
Production only — SESI 10:00, Short bersama (YouTube/Instagram; no TikTok).
Branch: prod/premake-1205-tdn43 (sparse worktree ~/workspace/tdn-render-wt-tdn43 —
home disk quota flaps; full checkout failed, sparse checkout engine + .github + jobs/tdn-v43 only).

Stills QA:
- Round 1 — run 47387132434 (frames 15/470/898/1260/1485/1940/2205): PASS.
  f15 hook "5 DEAD / RUSSIA'S NUCLEAR LAB" + "SAROV — DECEMBER 4" sign
  clean, both characters in frame; f470 map + "GUNPOWDER CHARGE BLEW UP"
  clean; f898 fence + "CODE NAME: ARZAMAS-16" clean; f1260 "WAS ANYTHING
  RADIOACTIVE?" + big "?" + monitor clean; f1485 gauge NORMAL + needle in
  green + "CONVENTIONAL MUNITIONS ONLY" board clean; f1940 "CAUSE STILL
  UNKNOWN" + sealed file clean; f2205 brand sign clean. Minor known: S1
  fire reads as three floating glow balls (stylised); S3 mid-scene dark;
  S5 needle passes near the gauge label (readable). No blocking defects.

Final render: run 47388914010 — SUCCESS (~60 min) BUT verification of the
MP4 itself found 2 defects, so this render is SUPERSEDED (do not use):
1080x1920, 30 fps, 74.05 s, 21,963,002 bytes, -15.6 LUFS / -4.36 dBTP.
(a) Persons at x +-4.6 are half-cut at every scene push-in end (grab
37.0s S3 end + grab 73.5s closing: faces half out of frame; half-width at
z 13.5/fov 57 is ~4.92, person outer edge ~5.1). Same defect class as
TdnV41 round 1. (b) S3 "ROSATOM RUNS IT" stamp at y 10.2 is occluded by
the dark block (top y 11.0, front face z -9.0 in front of the stamp at
z -10) — only a sliver shows at 36.2s/37.0s. Hook (0.5s), S1 end (9.3s,
ghost dissolve), S2 end (21.8s, flash) and closing board all otherwise
clean; loudness/specs pass.
- Fix commit (pending): all persons +-4.6 -> +-4.0; S3 stamp y 10.2 ->
  13.0 (above block, board hides at 36.0 when it pops); S5 stamp z -10.2
  -> -10.0 (off the wall face); S5 sign y 17.4 -> 16.8 (margin at push-in
  end). Stills round 2 frames moved to push-in ends: [15, 280, 650, 1095,
  1310, 1650, 2205].

Stills QA round 2 — run 47400935653 (frames 15/280/650/1095/1310/1650/2205):
PASS. f1095 "ROSATOM RUNS IT" stamp fully visible above the block, both
persons in frame; f2205 closing brand sign + both persons in frame; f280
S1 end stamp readable, persons in frame (mid ghost dissolve, expected);
f650 "5 WORKERS KILLED" stamp + map clean; f1310 "WAS ANYTHING
RADIOACTIVE?" + "?" clean; f1650 "FINLAND: NOTHING UNUSUAL" sign +
"RADIATION: NORMAL" board + gauge clean, persons in frame. Both round-1
defects fixed.

Final render (round 2): run 47402517179 — SUCCESS (~100 min) BUT MP4
grabs found 1 remaining defect class, so this render is SUPERSEDED (do
not use): 1080x1920, 30 fps, 74.05 s, 22,092,768 bytes, -15.6 LUFS.
All three w=12.2 stamps overflow horizontally in the FINAL MP4 (the
stills at scale 0.4 showed them fitting — the final render's framing is
tighter than the stills'; MP4 grabs are authoritative): S1 "STRANGEST
DETAIL COMING" (8.0s, right edge + "COMING" cut, overlaps the board
edge), S2 "5 WORKERS KILLED" (21.0s, box right edge cut), S3 "ROSATOM
RUNS IT" (36.5s + 37.2s, right edge + "IT" cut). The w=11.6 S5 stamp
"OFFICIALS SAY NO" (45.5s) fits, as do the w 12.0–12.4 Sign/Board
elements (29.0s, 32.0s). Persons fix VERIFIED in this MP4 (hook 0.5s,
mid 36.5s, closing 73.5s all fully in frame); hook/mid/closing boards
clean; loudness/specs pass.
- Fix commit (pending): all three w=12.2 stamps -> w=10.5; S1 stamp y
  9.2 -> 8.4 (clears the board bottom edge). Stills round 3 frames:
  [15, 240, 630, 1095, 2205] (the three stamp moments + hook + closing).

Stills QA round 3 — run 47420605076 (frames 15/240/630/1095/2205):
PARTIAL — S2 "5 WORKERS KILLED" and S3 "ROSATOM RUNS IT" stamps now fit
fully with margins; but the S1 stamp (lowered to y 8.4) is now occluded
by the S1 fire balls: the balls (tops y ~7.3) cover the middle of the
"STRANGEST DETAIL COMING" text. New fix: lower the three S1 fire balls
by 1.2 (y 5.2/6.2/4.2 -> 4.0/5.0/3.0) so their tops (<= 6.1) clear the
stamp text (bottom edge ~6.8 at centre).

Stills QA round 4 — run 47422230145 (frames 15/240/630/1095/2205):
PARTIAL — balls no longer cover the stamp, but the S1 stamp text is
still washed out in the middle: the big fire Glow at [0, 7.5, -9.0] sits
IN FRONT of the stamp (z -10.2) and its bright centre washes out the
red text. New fix: move the S1 stamp forward to z -8.5 (in front of the
glow at z -9.0), so the text draws over the glow. Balls (z -7.5/-7.0,
tops <= 6.1) stay clear of the text (bottom edge ~6.8 at centre).

Stills QA round 5 — run 47423712336 (frames 15/240/630/1095/2205): PASS.
f240 "STRANGEST DETAIL COMING" fully readable, fits, clear of the board
and the balls; f630 + f1095 stamps fit; f15 hook + f2205 closing clean.
All defects from rounds 1–4 fixed.

Final render (round 3): run 47425157044 — FAILED after ~60 min: SwiftShader
timeout flake, "Timeout (30000ms) exceeded rendering the component at
frame 1136" (S3→S4 flash boundary); the runner was abnormally slow
(~0.5 fps, 2h44m remaining at frame 1136). Same failure class as
FbV21/TDN #38 first attempts — retried with no code change.
Final render (round 3 retry): run 47435049892 — SUCCESS (~60 min).
MP4 VERIFIED from the file itself: 1080x1920, h264, 30 fps, 74.05 s,
21,894,186 bytes (20.88 MiB), -15.6 LUFS, LRA 2.0 LU, TP -4.4 dBTP.
Frame grabs: 0.5s hook clean; 8.0s "STRANGEST DETAIL COMING" fully
readable + fits; 21.0s "5 WORKERS KILLED" fits, map clean; 36.5s
"ROSATOM RUNS IT" fits; 73.5s closing brand board clean, both persons
fully in frame at every grab. All round-1/2 defects fixed. MP4 copied
to the kit folder; story.md + upload-metadata.txt filled with real specs.
KIT COMPLETE — production only, nothing released.
