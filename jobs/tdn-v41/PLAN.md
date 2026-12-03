# TDN v41 — Google's New AI Answers in 0.39 Seconds

Story: Google launched Gemini 4 Live + Gemini 4 Live Translate (Google
blog, 2 Dec 2026, Bo Li & Evan Crew, Gemini Audio Team): Gemini 4 Live
starts speaking in 0.39 seconds, more than 3x faster than Gemini 3.8 Live
(which took over a second); Tau Voice v2 79.6% vs 65.1% (Google's own
benchmark); it says hello instantly for hard questions while it thinks,
and watches a live camera feed, speaking up when the scene changes.
Gemini 4 Live Translate covers 70+ languages, starts in under 2 seconds
(1.83s, down from 3.2s); in the Gemini app now, smart glasses Dec 10.
Date note: the Google blog is dated 2 Dec 2026; widely reported 3 Dec.

Verification: every core claim in >= 2 independent sources — Google blog
(via SiliconANGLE + ppc.land: 0.39s, >3x, 70+ languages, 1.83s, Tau
Voice 79.6% vs 65.1%, proactive video, hello-first, Dec 10 glasses);
Neowin + The Hindu BusinessLine (same numbers, 3 Dec 2026). All figures
are Google's own, framed as such in the script ("On Google's own Tau
Voice test"). Excluded: the "2,000+ preset voices" claim (single source);
any Gemini 4 family pricing (not needed).
Verified 4 Dec 2026.

Script: 199 words, Helio avocado_v2:MAI_03 at speed 110, raw 66.89 s,
trimmed 60.95 s. Alignment 199/199 (pocketsphinx, .venv-align;
spoken.json overrides: 4 -> "four", seventy-nine -> "seventy nine",
sixty-five -> "sixty five", Tau -> "tow").
Mix: -15.6 LUFS integrated, TP -1.3 dBTP, 21 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 8.94, 20.36, 30.55, 41.10, 53.73, 60.95] — 1831 frames @30fps.
Composition: TdnV41, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Google's New AI Answers in 0.39 Seconds"
Kit: ~/workspace/the-daily-toon-news/forty-first-video/
Production only — the 23:00 session releases (YouTube/TikTok only, no IG).

Stills QA:
- Round 1 — run 47163718319 (frames 15/465/800/1000/1450/1700/1800): hook board + sign clean; race bars + board clean; S3 board overlapped the chart top and covered the SMARTER TOO stamp; S5 board covered the globe top; S4 eye pupil invisible (swallowed by the white ball's ink shell); persons drifted out of frame at push-in ends (x +-5.4 vs half-width ~5.3).
- Fix commit 6987970: persons to +-4.6; S3 board y 10.2 -> 13.6 (sign hides at 26.0 when it pops); S5 globe r 2.6 -> 2.3, y 6.0 -> 5.5; S4 eye rebuilt as a flat CanvasPlane (white circle + moving pupil).
- Round 2 — run 47165325836 (frames 15/465/800/1000/1450/1700/1800): persons in frame everywhere; eye pupil fixed (flat CanvasPlane eye); S5 globe clear of the board; hook + closing clean. Remaining: S3 SMARTER TOO stamp crossed the chart's top edge (both readable, crowded).
- Fix commit 3359717: S3 chart panel y 5.6 -> 4.6 so the stamp clears it.
- Round 3 — run 47165834152 (frames 15/465/800/1000/1450/1700/1800): PASS. f800 SMARTER TOO stamp now clear of both board and chart; all frames clean.

Final render: run 47166253103 — SUCCESS (completed; verified 4 Dec ~05:30 WITA). Artifact tdn-v41-render downloaded; MP4 tdn-41-google-gemini-4-live-039-seconds.mp4: 1080x1920, 30 fps, 61.03 s (1831 frames), 24,224,113 bytes (23.1 MiB), −15.5 LUFS integrated (mix −15.6 LUFS / −1.3 dBTP). Frame grabs verified: hook (0.5 s) "0.39 SECONDS TO TALK BACK" clean, both characters in frame; mid (30 s) Tau Voice chart 79.6% vs 65.1% + SMARTER TOO stamp fully visible; closing (60.5 s) THE DAILY TOON NEWS brand board clean. MP4 copied into the kit folder. Kit SELESAI — ready for the 23:00 session (YouTube/TikTok only, no IG).
