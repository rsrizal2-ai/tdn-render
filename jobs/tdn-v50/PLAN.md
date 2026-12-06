# TDN v50 — 239 Souls. 12 Years. The Search Is Back.

Story: MH370 search resumes 6 Dec 2026. Ocean Infinity's robotic ship Armada
86 05 left Singapore 22 Nov, reached the search area 5 Dec, and restarted the
seabed hunt (phase 4) in the southern Indian Ocean on 6 Dec 2026. Flight MH370
vanished 8 Mar 2014, Kuala Lumpur to Beijing, with 227 passengers + 12 crew
(239 souls) on board. The deal authorises a 15,000 sq km zone; 7,428.54 sq km
of it has never been surveyed. Malaysia pays $70 million ONLY if the wreck is
found (no-find-no-fee). Families learned the news in a simple email from
Malaysia Airlines on 4 Dec 2026 (Kelvin Shim, whose wife was on the flight,
confirmed to Reuters). The search is the most expensive in aviation history
and MH370 the greatest mystery in aviation history — still nothing found.

Verification: every core claim in >= 2 independent sources — Reuters (via BBC
Bermuda) 6 Dec 2026 (resume 6 Dec, 227 + 12, email 4 Dec, 15,000 sq km,
$70M no-find-no-fee, contract extended June 2026); VOICE370 statement 4 Dec
2026 via Asia Daily / Terminair / Changing Times (Armada 86 05, left Singapore
22 Nov, arrive search area 5 Dec, phase 4, 7,428.54 sq km remaining, contract
to 30 June 2027); Wikipedia (239 = 227 + 12, 8 Mar 2014, KL–Beijing Boeing
777, most expensive search in aviation history). Verified 7 Dec 2026.
No swap needed.
Caveat (logged in story.md): at reporting time Ocean Infinity, Malaysia
Airlines and the Malaysian government had NOT themselves confirmed the
resumption — the news came via the families' group. The script says
"families say" and "the seabed hunt restarted" per Reuters' own wording
("was resuming on Sunday").
Excluded: the "billions spent" phrasing (wrong — the search cost $135–160M;
script says "most expensive search ever" instead); the exact unsurveyed
figure is given as "more than seven thousand" (7,428.54 sq km per the
ministry's March 2026 update).

Script: 186 words, Helio avocado_v2:MAI_03 at speed 110, raw 67.40 s,
trimmed 60.73 s (27 cuts). Full-text TTS succeeded in one pass (no chunk
split needed). Alignment 186/186 (pocketsphinx, .venv-align; spoken.json
overrides: MH370 -> "em h three seventy" ("aitch" is NOT in cmudict; the
letter name "h" is), thirty-nine -> "thirty nine", twenty-seven -> "twenty
seven", twenty-second -> "twenty second", eighty-six -> "eighty six",
Infinity's -> "infinity", kilometres -> "kilometers" — all real dictionary
words).
NOTE: the shared skill public/ dir is raced by concurrent kit agents — the
job's own out/words.json + trimmed wav were copied into jobs/tdn-v50/public/
before mixing; the render workflow stages from jobs/tdn-v50/public/ only.
Mix: -15.9 LUFS integrated, TP -2.0 dBTP, 20 SFX events (mix_sfx.py
--lufs -15 --tp -2.0).
SRTs: captions.en_US.srt + captions.id_ID.srt, 30 chunks each, timings taken
directly from words.json boundaries. script.json tokens = the 186 aligned
display words.
Cuts: [0, 4.77, 15.65, 23.98, 33.26, 41.81, 52.37, 60.73] — 1825 frames @30fps.
Composition: TdnV50, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Stills frames: [15, 250, 530, 800, 1030, 1330, 1680] — every frame lands <3 s
after its board pops (hook board 0.25 s, MH370 board 7.47 s, mystery board
16.66 s, Armada board 25.78 s, phase board 33.53 s, $70M board 43.36 s,
robots board 55.17 s).
Title: "239 Souls. 12 Years. The Search Is Back."
Kit: ~/workspace/the-daily-toon-news/fiftieth-video/
Production only — SHORT 04:00 releases YouTube + Instagram (no TikTok;
permanently suspended).

## Production status (7 Dec 2026)

- Voice, alignment, SFX mix, SRTs (en_US + id_ID, 30 chunks each), job.json,
  cuts.json, PLAN.md — DONE in jobs/tdn-v50 (+ public/ staged).
- Composition TdnV50.tsx — WRITTEN in the worktree at
  engine/src/videos/TdnV50.tsx, registered in engine/src/Root.tsx.
- Branch prod/premake-1207-tdn50 (from origin/prod/premake-1206-fb45),
  worktree ~/workspace/tdn-render-wt-tdn50 (sparse: engine + .github + jobs).

## Next steps
1. Commit ONLY: engine/src/videos/TdnV50.tsx, engine/src/Root.tsx,
   jobs/tdn-v50. Push: `git push -u origin prod/premake-1207-tdn50`
   (no force-push; own branch only).
2. Trigger stills: `gh workflow run render.yml --ref prod/premake-1207-tdn50
   -f job=tdn-v50 -f mode=stills`. QA the stills (frames
   15/250/530/800/1030/1330/1680): boards readable, no clipping, no
   z-fighting, overlays <3 s old at each frame. Fix + re-run stills if
   defects; log rounds.
3. Trigger render (mode=render), poll at most every 5–10 min, download the
   artifact (job tdn-v50-render), verify with ffprobe (1080x1920, >=60 s,
   ~-15 LUFS via loudnorm), grab hook/middle/closing frames from the MP4
   itself and check them, then copy the MP4 + kit files into
   ~/workspace/the-daily-toon-news/fiftieth-video/ and update the detail
   file + the kit story.md with the run ID/URL and verified specs.
4. Delete the worktree ~/workspace/tdn-render-wt-tdn50 after the MP4 is
   verified. Do NOT edit the main marker file premade-2026-12-07.md
   (coordinator merges it).
