# TDN v45 — South Korea Cuts Ex-President Yoon's Drone Case Sentence: 30 Years to 23

Story: Seoul High Court, Friday 4 Dec 2026, cut former President Yoon Suk Yeol's
sentence from 30 years to 23 years in the Pyongyang drone case. Court found he
ordered military drones over Pyongyang in October 2024 to provoke North Korea and
create a pretext for the 3 Dec 2024 martial law declaration. NOT cleared: the scheme
harmed South Korea's military interests. Cut because abuse of power + aiding the
enemy count as ONE offence, and the drones never triggered the armed clash they were
meant to provoke. Prosecutors wanted 30 kept, warning of localised clash to all-out
war. Co-defendants: ex-defence minister Kim Yong-hyun 30 -> 23; intel chief
Yeo In-hyung 15 -> 10; drone commander Kim Yong-dae 2.5 years suspended 4 years.
Conviction stands; other martial-law trials still ongoing.

Verification: every core claim in >= 2 independent sources — Reuters (Yonhap)
4 Dec 2026 (30 -> 23, pretext for martial law, one-offence reasoning, prosecutors
wanted 30, Kim 23 / Yeo 10); Xinhua 4 Dec 2026 (same, incl. drone op ~Oct 2024,
martial law pretext, Yeo 15 -> 10); SBS/KBS 4 Dec 2026 (30 -> 23, 7-year cut,
court: no armed conflict resulted, martial-law illegality not weighed as other
trials ongoing, Kim Yong-dae 2.5y suspended 4y); Aju Press 4 Dec 2026
(Seoul High Court Criminal Division 1, general treason guilt maintained).
Verified 5 Dec 2026. No swap needed.
Excluded: the separate insurrection/martial-law trial itself (only referenced as
"other trials still going on", per SBS); Yoon's removal-from-office date (not
needed); the drone commander's suspended sentence is in story.md, not the script.

Script: 200 words, Helio avocado_v2:MAI_03 at speed 110, raw 70.20 s,
trimmed 64.59 s (24 cuts). Alignment 200/200 (pocketsphinx, .venv-align;
spoken.json overrides: Yeol's, localised, offence, Yong-hyun, twenty-three,
twenty-four, all-out — keys are case-sensitive, must match script tokens).
Mix: -15.7 LUFS integrated, TP -1.5 dBTP, 18 SFX events (mix_sfx.py --lufs -15).
Cuts: [0, 7.71, 21.93, 29.55, 39.95, 47.07, 56.43, 64.59] — 1940 frames @30fps.
Composition: TdnV45, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Stills frames: [15, 450, 700, 1050, 1500, 1925] — every frame lands <3 s after its
overlay pops (hook board 0.25 s, Pyongyang board 14.37 s, NOT CLEARED 22.81 s,
ONE OFFENCE board 34.83 s, KIM board 49.90 s, brand sign 63.18 s).
Title: "South Korea Cuts Ex-President Yoon's Sentence: 30 Years to 23"
Kit: ~/workspace/the-daily-toon-news/forty-fifth-video/
Production only — SESI 23:00 releases YouTube-only (IG skips 23:00, TikTok suspended).

## Production status (5 Dec 2026, ~01:30 WITA)

- Voice, alignment, SFX mix, SRTs (en_US + id_ID, 22 chunks each), job.json,
  cuts.json, PLAN.md — DONE in jobs/tdn-v45 (+ public/ staged).
- Composition TdnV45.tsx — WRITTEN as a draft at
  ~/workspace/goals/the-daily-toon-news-facebook-income/hidden_files/TdnV45.tsx.draft
  (NOT yet placed in engine/src/videos — see blockers below).
- Stills QA / final render / MP4 download / frame verification — NOT DONE (blocked).

## Blockers (see detail file premade-2026-12-05-tdn45.md for full record)

1. Disk quota on /home/hatch hit EDQUOT mid-production (~01:10 WITA). Freed ~375 MB
   by deleting regenerable npm caches (~/.npm/_npx + _cacache); writes work again,
   but headroom is thin and other agents are writing concurrently.
2. The shared ~/workspace/tdn-render checkout is concurrently used by other kit
   agents (branch switched under me to prod/premake-1205-fb27); a git stash there
   failed to run. Own branch prod/premake-1205-tdn45 exists at bfefb3b.
3. Sparse worktree ~/workspace/tdn-render-tdn45 was created (branch
   prod/premake-1205-tdn45 @ bfefb3b) but its checkout is unpopulated; a system
   execution-risk notice then halted all git operations inside that worktree.
   NO git commands were run inside it after the notice.
4. RESUME STEPS (need a go-ahead on the notice): in ~/workspace/tdn-render-tdn45,
   populate the sparse checkout (engine + .github), copy jobs/tdn-v45 in, place
   TdnV45.tsx.draft as engine/src/videos/TdnV45.tsx, register TdnV45 in
   engine/src/Root.tsx (import + <Composition id="TdnV45" ... durationInFrames={1940} />),
   commit ONLY TdnV45.tsx + Root.tsx + jobs/tdn-v45, push -u origin
   prod/premake-1205-tdn45, then `gh workflow run render.yml --ref
   prod/premake-1205-tdn45 -f job=tdn-v45 -f mode=stills` → QA stills →
   mode=render → download artifact → verify → kit MP4. Poll at most every 5–10 min;
   on GH API 403 rate limit, STOP polling (hard stop).

Stills QA: (pending)
Final render: (pending — no run yet)
