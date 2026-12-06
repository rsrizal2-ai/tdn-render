# TDN v49 — Four Deputies Down. One Body Vest Saved a Fifth.

Story: Hostage standoff shooting, Conroe, Texas, Friday 4 Dec 2026. Buck
Caples, 45, a parolee (aggravated kidnapping, pleaded guilty 2015, 15-year
sentence, served 10 years, paroled Dec 2025), broke into the home of a
34-year-old woman in the Artavia neighborhood (~25 miles north of Houston)
and held her and three children (ages 9, 11, 18) hostage. Deputies answered
a family-violence call at 6:45 am, waited ~2 hours, entered after hearing
what they believed was a gunshot. Caples fired a 9mm handgun and was killed
in the shootout inside the house. Four deputies shot: two seriously (back,
abdomen) needed surgery; two hit in the hand and forearm. A fifth deputy's
body armor stopped a round. The 18-year-old son suffered a minor shrapnel
injury. All four hostages rescued; eight people taken to two hospitals; no
continuing danger to the public.

Verification: every core claim in >= 2 independent sources — AP (via
Acadiana News First) 4 Dec 2026 (4 deputies shot, suspect dead, child hurt,
5th officer hit in body armor, Caples 45, previous relationship, broke in,
kidnapping history, hostages 34yo woman + 3 children, Artavia ~25 mi north
of Houston, no remaining danger); NY Post 4 Dec 2026 (same core + 6:45 am
call, ~2-hour wait, 9/11/18 ages, 2 serious needing surgery, parole Dec
2025, 15-year sentence, 8 people to hospitals); Police1 (AP) 5 Dec 2026
(same core + back/abdomen, hand/forearm, 9mm, 18yo shrapnel, 10 years
served, DPS records). Verified 6 Dec 2026. No swap needed.
Excluded: the family's names (not published); Caples' 2000 forgery charge
(not needed for the arc); the "8 people injured" headline phrasing — script
says "taken to hospital", per the sources.

Script: 199 words, Helio avocado_v2:MAI_03 at speed 110, raw 70.38 s,
trimmed 62.83 s (29 cuts). Full-text TTS succeeded in one pass (no chunk
split needed). Alignment 199/199 (pocketsphinx, .venv-align; spoken.json
overrides: Caples -> "cables", Conroe -> "con row", forty-five -> "forty
five", family-violence -> "family violence", nine-millimeter -> "nine
millimeter", eighteen-year-old -> "eighteen year old" — keys case-sensitive,
must match script tokens; all overrides are real dictionary words).
NOTE: the shared skill public/ dir is raced by concurrent kit agents — the
job's own out/words.json + trimmed wav were copied into jobs/tdn-v49/public/
before mixing; the render workflow stages from jobs/tdn-v49/public/ only.
Mix: -15.8 LUFS integrated, TP -2.0 dBTP, 20 SFX events (mix_sfx.py
--lufs -15 --tp -2.0).
SRTs: captions.en_US.srt + captions.id_ID.srt, 31 chunks each, timings taken
directly from words.json boundaries. script.json tokens = the 199 aligned
display words.
Cuts: [0, 7.49, 17.50, 26.87, 31.21, 42.12, 52.47, 62.83] — 1888 frames @30fps.
Composition: TdnV49, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Stills frames: [15, 380, 640, 900, 1200, 1500, 1860] — every frame lands <3 s
after its overlay pops (hook board 0.25 s, ages board 11.48 s, parole stamp
20.15 s, gunshot stamp 28.74 s, surgery stamp 38.92 s, alive stamp 48.83 s,
brand sign 61.27 s).
Title: "Four Deputies Down. One Body Vest Saved a Fifth."
Kit: ~/workspace/the-daily-toon-news/forty-ninth-video/
Production only — SHORT 22:00 releases YouTube ONLY (no Instagram on this
one; TikTok permanently suspended).

## Production status (6 Dec 2026)

- Voice, alignment, SFX mix, SRTs (en_US + id_ID, 31 chunks each), job.json,
  cuts.json, PLAN.md — DONE in jobs/tdn-v49 (+ public/ staged).
- Composition TdnV49.tsx — WRITTEN in the worktree at
  engine/src/videos/TdnV49.tsx, registered in engine/src/Root.tsx.
- Branch prod/premake-1206-tdn49 (from origin/prod/premake-1206-fb42),
  worktree ~/workspace/tdn-render-wt-tdn49 (sparse: engine + .github).

## Next steps
1. Commit ONLY: engine/src/videos/TdnV49.tsx, engine/src/Root.tsx,
   jobs/tdn-v49. Push: `git push -u origin prod/premake-1206-tdn49`
   (no force-push; own branch only).
2. Trigger stills: `gh workflow run render.yml --ref prod/premake-1206-tdn49
   -f job=tdn-v49 -f mode=stills`. QA the stills (frames
   15/380/640/900/1200/1500/1860): boards readable, no clipping, no
   z-fighting, overlays <3 s old at each frame. Fix + re-run stills if
   defects; log rounds.
3. Trigger render (mode=render), poll at most every 5–10 min, download the
   artifact (job tdn-v49-render), verify with ffprobe (1080x1920, >=60 s,
   ~-15 LUFS via loudnorm), grab hook/middle/closing frames from the MP4
   itself and check them, then copy the MP4 + kit files into
   ~/workspace/the-daily-toon-news/forty-ninth-video/ and update the detail
   file + the kit story.md with the run ID/URL and verified specs.
4. Delete the worktree ~/workspace/tdn-render-wt-tdn49 after the MP4 is
   verified. Do NOT edit the main marker file premade-2026-12-06.md
   (coordinator merges it).

Stills QA: round 1 (run 47587660384, SUCCESS) — FAIL, framing defects:
boards/stamps all readable, no z-fighting, no text clipping, but characters
at |x| >= 5.4 are cut off or invisible (visible half-width at character
depth is ~5.8 units, so a character at 5.8 is half out of frame): S1
deputies +/-5.8 half-cut; S2 Caples 6.4 invisible; S3 deputies +/-5.8
half-cut; S4 police car + both deputies at/beyond the edges; S5 sheriff
-6.8 invisible, Caples 5.8 half-cut; S6 mother -5.6 / kid3 5.6 half-cut,
deputy2 7.6 invisible, AND the vest plate sat at head height (y 2.4)
covering the central deputy's face; S7 sheriff/deputy +/-5.4 half-cut.
Fixes (round 2): all characters pulled inside |x| <= 5.0 (S1/S3/S7 +/-4.6;
S2 Caples 4.9; S4 car -3.0, deputies +/-4.6; S5 sheriff -5.0, deputies
-2.8/1.0, Caples 4.6; S6 mother -4.6, kids -2.8/2.6/4.0, deputy2 removed);
vest plate lowered to chest height (y 1.7, s [1.2, 0.7, 0.1]).
Final render: (pending — no run yet)
