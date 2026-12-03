# FB REEL #22 — 100+ Feared Dead. The Sea Is Still Counting

Story: On 1–2 Dec 2026 a migrant boat from Bargny, Senegal, heading for
Spain's Canary Islands, ran out of food and water six days after departure
and capsized off Mauritania near Nouadhibou. More than 100 people are
feared dead; the exact toll is still being verified. 176 people were on
board when it arrived in Nouadhibou; a two-year-old child died upon arrival
and another survivor later died in hospital. IOM: at least 13 shipwrecks
and more than 870 deaths and disappearances on the Western African
Atlantic route in 2026. Distinct from all previous TDN/FB/MW stories.

Verification: IOM press release 2 Dec 2026 (more than 100 feared dead;
ran out of food and water six days after departure; reached Mauritania
with 176 on board; two-year-old died upon arrival, another survivor later
died in hospital; 13 shipwrecks / 870+ deaths in 2026; toll still being
verified); UN News 2 Dec 2026 (same core facts); Reuters via The Times /
Sowetan / Sudan Times / Baird Maritime 1–2 Dec 2026 (left Bargny, capsized
near Nouadhibou, at least 100 dead, toll could rise). The single-source
224 figure (Bargny official via BBC, unconfirmed by IOM) is NOT in the
script. Departure date 19 Nov is single-source — NOT in the script.

Script: 126 words, Helio avocado_v2:MAI_03 speed 110, trimmed 39.69 s,
126/126 aligned (spoken overrides: Bargny -> "bar nee", Nouadhibou ->
"new ah dee boo", seventy-six -> "seventy six", two-year-old ->
"two year old").
Mix: -15.6 LUFS integrated, TP -1.4 dBTP, 17 SFX events (mix_sfx.py
--lufs -15).
Composition: FbV22, 1193 frames. CUTS = [0, 4.16, 11.92, 18.26, 23.58, 27.61, 35.70, 39.69].
Title: "100+ Feared Dead. The Sea Is Still Counting."
Kit: ~/workspace/the-daily-toon-news/fb-22-video/
Production only — the parent releases (FB 07:00 session).
Stills QA: round 1 run 47165275574 — 5 defects (S2 boat + figures cut off
left; capsized hull read as thin plank S1/S3; S5 desk half out of frame +
two floating papers; S6 thirteen hulls read as scattered sticks + red
arrows unreadable; S7 boat off-frame left). Fixed, commit f19145e (keel
strip on pirogue, sails start in frame, huts/lighthouse/blocks inward,
desk centered, floating papers removed, 13 hulls in two neat rows, arrows
removed). Round 2 run 47166954794 PASS — all 11 frames clean.
Final render: run 47167549935 SUCCESS — fb-22-migrant-boat-mauritania-100-
feared-dead.mp4, 1080x1920, 30 fps, 1193 frames, 39.77 s, 18.33 MB,
-15.69 LUFS / -4.47 dBTP, ffprobe-verified; hook (0.5 s), mid (20.0 s) and
closing (39.0 s) frame grabs checked on the final file. Known minor
artifact: faint striped shadow band under each big Board (boards stay
fully readable; accepted).
Kit complete: ~/workspace/the-daily-toon-news/fb-22-video/ (MP4, script-en,
captions EN+ID, upload-metadata, story.md).
