# FB REEL #17 — Six Soldiers Dead. Zero Warning.

Story: On 1 Mar 2026, an Iranian jet-powered Shahed drone hit a US outpost
at Port Shuaiba, Kuwait, killing six soldiers and wounding more than thirty
— the deadliest attack on American troops in the Iran war. A US Army
investigation has now found the drone evaded every defence system meant to
protect the base: "none of the sensors detected it". The dead belonged to
the 103rd Expeditionary Sustainment Command, an Iowa Army Reserve unit.
The investigation recommended no disciplinary action. The report has not
been released publicly yet.

Verification: AP 2 Dec 2026 (Army inquiry via a US official; Washington
Post first reported similar details); Military.com (AP syndication);
Clash Report (Post: "none of the sensors detected it"). Verified 3 Dec 2026.
Excluded: the whistleblower complaint and commanders' names (background,
not in the script).

Script: 140 words, Helio avocado_v2:MAI_03 speed 110, raw 51.87 s, trimmed
47.22 s. Alignment 140/140 (pocketsphinx, .venv-align; spoken.json
overrides: Shahed, Shuaiba, Sustainment).
Mix: -15.7 LUFS integrated, TP -1.4 dBTP, 14 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 6.41, 16.65, 21.31, 27.46, 32.16, 43.22, 47.22] — 1419 frames.
Composition: FbV17, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Six Soldiers Dead. Zero Warning."
Kit: ~/workspace/the-daily-toon-news/fb-17-video/
Production only — the FB 10:00 session releases (parent).

## Stills QA — round 1 (run 46934582345, completed/success, 3 Dec 2026)
- PASS: hook (frame 60 caught board→stamp handoff at t=2.0s, timing artifact), S2 March 1 + Shahed drone, S3 6 killed, S4 radar "AIR DEFENCE — NO CONTACT", S6 "103RD EXPEDITIONARY SUSTAINMENT COMMAND", S7 "SIX FAMILIES STILL WAITING".
- FAIL: S5 quote board "NONE OF THE SENSORS / DETECTED IT" — board at [0, 11.6, -10.6] sat behind the background wall (wall top y=11.6, front z=-10.2), so the wall occluded the bottom half (line 2 "DETECTED IT" invisible).
- FIX: moved board to [0, 13.4, -11] (same height/z as the other boards, above the wall top). Re-running stills round 2 to verify.

## Stills QA — round 2 (run 46934990619, triggered 3 Dec 2026 ~01:54 WITA, after S5 board fix)
- Pending check.
- Round 2 VERDICT: PASS — frame 915 shows "NONE OF THE SENSORS / DETECTED IT" fully, board entirely above the wall. Fix verified.

## Final render (run 46935326014, triggered 3 Dec 2026 ~02:00 WITA)
- Stills QA: round 1 FAIL (S5 board occluded) → fix → round 2 PASS (run 46934990619).
- Pending.

## Final MP4 check — render 46935326014 (completed/success)
- Specs: 1080x1920, 30 fps, H.264, 47.36 s, 13.8 MB; loudnorm -15.77 LUFS / -4.41 dBTP.
- Frame grabs verified: hook "6 SOLDIERS DEAD" (1 s) ✓, quote board "NONE OF THE SENSORS / DETECTED IT" (30.5 s) fully visible — fix confirmed in the final render ✓, closer "THE DAILY TOON NEWS" ✓. Kit assembled in ~/workspace/the-daily-toon-news/fb-17-video/ (MP4 + SRTs + metadata + story.md). Status file: premade-2026-12-03-fb17.md — SELESAI.
