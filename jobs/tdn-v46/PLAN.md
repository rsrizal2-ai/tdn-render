# TDN v46 — 23 Dead. Four of Them Children.

Story: Migrant boat sinks off Tunisia's eastern coast, Friday 4 Dec 2026. At
least 23 migrants from sub-Saharan Africa died; four children among the bodies
recovered (Mostafa Abdelkebir, head of the Tunisian Observatory for Human
Rights, via Reuters; also AFP). At least 14 rescued alive (AFP: 14; Reuters:
15 — script uses "at least 14"); search operations continued into the night.
Boat departed from Maloulch, near Mahdia; all aboard heading for Italy across
the Mediterranean. Total aboard unknown; more may be missing. Context (IOM via
Al Jazeera): 2,000+ dead or missing in the Mediterranean this year; 1,133 on
the central route. Tunisia ~145 km from Lampedusa. Departures fallen sharply
in the past two years after a crackdown backed by European funding (Reuters;
2023 EU deal 255M euro, Al Jazeera). Distinct event from FB #22 (Mauritania
boat, 4 Dec) — different sea, different country. Tragedy: straight reporting,
no comedic framing, no graphic description of bodies.

Verification: every core claim in >= 2 independent sources — Reuters (via MWC)
4 Dec 2026 (23 dead, 4 children, 15 rescued, Maloulch/Mahdia, search ongoing,
departures fallen, European funding); Al Jazeera (AFP) 4 Dec 2026 (23 dead incl.
4 children, at least 14 rescued, sub-Saharan origin, Walid Chatbri/Mahdia,
search into the night, 2,000+ / 1,133 IOM figures, 145 km Lampedusa, 255M euro
EU deal); NAMPA/AFP 4 Dec 2026 (23 incl. 4 children, 14 rescued, sub-Saharan
origin, search late Friday, 145 km). Verified 6 Dec 2026. No swap needed.
Excluded: Reuters' 15-rescued figure (script uses AFP's "at least 14" to stay
conservative); total aboard (unknown); EU deal details beyond "backed by
European funding".

Script: 190 words, Helio avocado_v2:MAI_03 at speed 110. Full-text TTS failed
partway (backend stopped after ~90 KB), so the script was split into 3 chunks
(p1/p2/p3), each synthesized separately and concatenated with ffmpeg; raw
66.37 s, trimmed 61.41 s (20 cuts). Alignment 190/190 (pocketsphinx,
.venv-align; spoken.json overrides: Maloulch→"mah loose", Mahdia→"mah dee ah",
Tunisia's→"tunisia", thirty-three→"thirty three", Lampedusa→"lam pa doo sa",
sub-Saharan→"sub saharan" — keys are case-sensitive, must match script tokens).
NOTE: "twenty-three" IS in the pocketsphinx dictionary (unlike "thirty-three"),
so no override was needed for it.
Mix: -15.8 LUFS integrated, TP -1.9 dBTP, 21 SFX events (mix_sfx.py --lufs -15
--tp -2.0; first pass hit -1.4 dBTP, re-run with --tp -2.0 to hold the ceiling).
Cuts: [0, 7.85, 17.15, 24.20, 34.14, 43.10, 55.64, 61.41] — 1845 frames @30fps.
Composition: TdnV46, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Stills frames: [15, 560, 780, 1100, 1350, 1830] — every frame lands <3 s after its
overlay pops (hook board 0.25 s, rescue board 17.40 s, map board 24.45 s,
scale board 34.39 s, distance board 43.35 s, brand sign 60.11 s).
Title: "23 Dead. Four of Them Children."
Kit: ~/workspace/the-daily-toon-news/forty-sixth-video/
Production only — SHORT 04:00 releases YouTube + Instagram (IG on the 04:00
Short; TikTok permanently suspended, not included).

## Production status (6 Dec 2026)

- Voice, alignment, SFX mix, SRTs (en_US + id_ID, 21 chunks each), job.json,
  cuts.json, PLAN.md — DONE in jobs/tdn-v46 (+ public/ staged).
- Composition TdnV46.tsx — WRITTEN in engine/src/videos + registered in Root.tsx.
- Stills QA: round 1 run 47548305238 (3 defects found + fixed), round 2 run
  47549060353 PASS (6/6 frames).
- Final render run 47549581182 SUCCEEDED. MP4 verified + placed in kit:
  tdn-46-migrant-boat-tunisia-23-dead.mp4 — 1080x1920, 30 fps, 61.55 s,
  20.7 MB, H.264 + AAC, −15.8 LUFS integrated (loudnorm on the MP4), TP −4.9 dBTP.
  Frame grabs from the MP4: hook 0.5 s, mid 30 s, closing 60.8 s — all PASS.
  Worktree deleted after verification.
