# TDN v51 — The Richest Man Died Quietly.

Story: Warren Buffett died peacefully Tue 1 Dec 2026, age 96; buried Thu 3 Dec
in Omaha in a small ceremony attended only by his three children (Susie,
Howard, Peter) and his surviving sister. No state funeral, no crowds, no
cameras. He built Berkshire Hathaway from a failing New England textile mill
into a global empire; fortune ~$157 billion (Forbes) at death. By Nov 2026 he
had already given away ~62% of his Berkshire shares; his last gift, $5.5
billion in stock on 16 Nov 2026, came two weeks before he died. His three
children must give every remaining share to charity by 31 Dec 2034, and every
gift needs all three to agree unanimously. He still lived in the same Omaha
house he bought in 1958 for $31,500. A celebration of life with his friends
is planned later, plus a public tribute at next year's Berkshire annual
meeting.

Verification: every core claim in >= 2 independent sources — AP (via WVLT /
AccessNorthGA / Reflector / WPTF) 4 Dec 2026 (died Tue age 96, buried Thu,
small ceremony, 3 children + sister, celebration of life later, public
tribute at next year's annual meeting, house bought 1958, textile mill);
Seoul Economic Daily 5 Dec 2026 (Forest Lawn Memorial Park, Omaha; shares to
be donated in full by end of 2034; fortune $157.5B per Forbes); JKN 5 Dec 2026
(same core); Fox Business 3 Dec 2026 (remaining stake ~$156.6B, 99.5% of
wealth, 2034 deadline, unanimous vote, Nov 16 gift 6,150 A shares /
9.225M B shares); B17 News / Berkshire releases (62% of Berkshire stock
donated; Nov 16 gift $5.5B). Verified 7 Dec 2026. No swap needed.
CORRECTION vs brief: burial was Thursday 3 Dec, not 4 Dec — AP reported it
on Friday 4 Dec; the script says "two days later" (Tue 1 Dec -> Thu 3 Dec).
Excluded: the AP's first-wife cemetery detail (AP itself corrected it — Susie
Buffett said her mother is NOT at Forest Lawn, so the script only says
"buried in Omaha"); the "richest man" title is kept as assigned but the
script says "the richest investor on Earth" / "one of the richest" framing is
avoided — he was 7th/8th richest at death, not #1; the script never claims
he was the single richest person.

Script: 194 words, Helio avocado_v2:MAI_03 at speed 110, raw 66.41 s,
trimmed 60.83 s (23 cuts). Full-text TTS succeeded in one pass (no chunk
split needed). Alignment 194/194 (pocketsphinx, .venv-align; spoken.json
overrides: fifty-seven -> "fifty seven", fifty-eight -> "fifty eight",
thirty-one -> "thirty one", thirty-four -> "thirty four", ninety-six ->
"ninety six", sixty-two -> "sixty two" — all real dictionary words).
NOTE: the shared skill public/ dir is raced by concurrent kit agents — the
job's own out/words.json + trimmed wav were copied into jobs/tdn-v51/public/
before mixing; the render workflow stages from jobs/tdn-v51/public/ only.
NOTE 2: raw split() counts 197 tokens (3 standalone em-dashes); the aligner's
display tokens are 194 — script.json holds the 194 display words.
Mix: -15.8 LUFS integrated, TP -2.1 dBTP, 23 SFX events (mix_sfx.py
--lufs -15 --tp -2.0).
SRTs: captions.en_US.srt + captions.id_ID.srt, 29 chunks each, timings taken
directly from words.json boundaries. script.json tokens = the 194 aligned
display words.
Cuts: [0, 4.25, 13.31, 16.06, 23.21, 32.33, 41.68, 60.83] — 1827 frames @30fps.
Composition: TdnV51, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Stills frames: [15, 190, 445, 540, 795, 1070, 1340] — every frame lands <3 s
after its board pops (hook board 0.25 s, death board 4.87 s, funeral board
13.56 s, Berkshire board 16.46 s, 62% board 25.01 s, deadline board 34.1 s,
house board 43.07 s).
Title: "The Richest Man Died Quietly."
Kit: ~/workspace/the-daily-toon-news/fifty-first-video/
Production only — SHORT 10:00 releases YouTube + Instagram (no TikTok;
permanently suspended).

## Production status (7 Dec 2026)

- Voice, alignment, SFX mix, SRTs (en_US + id_ID, 29 chunks each), job.json,
  cuts.json, PLAN.md — DONE in jobs/tdn-v51 (+ public/ staged).
- Composition TdnV51.tsx — WRITTEN in the worktree at
  engine/src/videos/TdnV51.tsx, registered in engine/src/Root.tsx.
- Branch prod/premake-1207-tdn51 (from origin/prod/premake-1207-fb46),
  worktree ~/workspace/tdn-render-wt-tdn51 (sparse: engine + .github + jobs).

## Next steps
1. Commit ONLY: engine/src/videos/TdnV51.tsx, engine/src/Root.tsx,
   jobs/tdn-v51. Push: `git push -u origin prod/premake-1207-tdn51`
   (no force-push; own branch only). `git pull --rebase` before push.
2. Trigger stills: `gh workflow run render.yml --ref prod/premake-1207-tdn51
   -f job=tdn-v51 -f mode=stills`. QA the stills (frames
   15/190/445/540/795/1070/1340): boards readable, no clipping, no
   z-fighting, overlays <3 s old at each frame. Fix + re-run stills if
   defects; log rounds.
3. Trigger render (mode=render), poll AT MOST once per ~15 min (GitHub API
   rate limit — wave 1 on 7 Dec hit 403s from tight polling), download the
   artifact (job tdn-v51-render), verify with ffprobe (1080x1920, >=60 s,
   ~-15 LUFS via loudnorm), grab hook/middle/closing frames from the MP4
   itself and check them, then copy the MP4 + kit files into
   ~/workspace/the-daily-toon-news/fifty-first-video/ and update the detail
   file + the kit story.md with the run ID/URL and verified specs.
4. Delete the worktree ~/workspace/tdn-render-wt-tdn51 after the MP4 is
   verified. Do NOT edit the main marker file premade-2026-12-07.md
   (coordinator merges it).

## Stills QA log
- Round 1 (run 47686983048, SUCCESS) — PASS 7/7 frames: hook $157 BILLION
  board + header clean; S2 DIED TUESDAY / AGE 96 board + 4 family figures +
  headstone; S3 NO STATE FUNERAL board + NO CROWDS stamp + 3 empty chairs;
  S4 BERKSHIRE HATHAWAY board + mill/tower + Buffett pointing; S5 62% GIVEN
  AWAY board + 4 foundation tiles (SUSAN/SHERWOOD/HOWARD/NOVO) + coin stack;
  S6 DEADLINE: 2034 board + 2034/DEC 31 tile + 3 children; S7 SAME HOUSE
  SINCE 1958 board + house + smiling family. No framing defects, no
  clipping, no z-fighting, captions synced at every frame.
- Final render: run 47688355617 — first attempt FAILED at frame 1245
  ("Timeout (30000ms) exceeded rendering the component", S6->S7 scene mount,
  slow runner); re-ran failed job, SUCCEEDED in 1h25m7s
  (https://github.com/rsrizal2-ai/tdn-render/actions/runs/47688355617).
  MP4 downloaded + verified: 1080x1920, 30 fps, 1827 frames, 60.95 s,
  20.0 MB, H.264 + AAC, -15.83 LUFS integrated / -5.13 dBTP (loudnorm on the
  MP4 itself). Frame grabs from the MP4: hook 0.5 s ("$157 BILLION" +
  "WARREN BUFFETT — OMAHA, NEBRASKA" clean), mid 30 s ("$5.5 BILLION — LAST
  GIFT" stamp + 4 foundation tiles, caption synced), closing 60.2 s (THE
  DAILY TOON NEWS brand sign fully visible) — all PASS. MP4 + kit files
  placed in ~/workspace/the-daily-toon-news/fifty-first-video/. Worktree
  ~/workspace/tdn-render-wt-tdn51 DELETED after verification.
