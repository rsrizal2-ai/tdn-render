# TDN v22 — Myanmar Airstrikes Kill 70+

Story: Myanmar military airstrikes Thu 26 – Sat 28 Nov 2026. Wedding in Moe
Bye (Sat 28 Nov): at least 21 killed incl. five children. Mrauk-U market +
residential wards (Sat 28 Nov): at least nine reported killed, rescuers say
at least 24. School + monastery in In Yon, Sinbaungwe, Magway (Thu 26 Nov):
at least 30 killed incl. students, young monks, teachers. Total: more than
70 killed in two days, per opposition groups/rescuers. ICJ ruled 19 Nov 2026
(9–6) Myanmar committed genocide against the Rohingya. All casualty figures
attributed in the script; Reuters/AP note they could not verify them.

Verification: every core claim in >= 2 independent sources — AP, Reuters,
BBC, AFP (strikes); UN News, Le Monde, ReliefWeb (ICJ ruling). Verified
30 Nov 2026.

Script: 200 words, Helio avocado_v2:MAI_03, raw 74.09 s, trimmed 62.86 s,
200/200 words aligned (pocketsphinx; spoken overrides: Mrauk-U "mow you",
Magway "mag way", Rohingya "ro hing ya"). Alignment note: first TTS pass
dropped the final word "them" (202/203 segments); script ending changed to
"Who will stop the bombing?" and re-rendered — alignment then clean.
Mix: -14.9 LUFS / -1.6 dBTP, 19 SFX events.
Composition: TdnV22, 1888 frames. CUTS = [0, 6.22, 17.54, 26.94, 41.77, 53.35, 62.86].
Title: "Myanmar Airstrikes Kill 70+"
Kit: ~/workspace/the-daily-toon-news/twenty-second-video/
Production only — the 04:00 session releases.

## Render log
- Stills run 46294283730 FAILED — main was broken by my own commit c28f4a4,
  which accidentally included a sibling MW7 agent's uncommitted Root.tsx
  lines (MW7 file not on main). Fixed with revert commit 8570cd5 (removed
  the two MW7 lines only; TdnV22 intact). Lesson: before `git add
  engine/src/Root.tsx`, diff it and confirm it holds ONLY my lines — the
  shared tree carries siblings' uncommitted Root.tsx edits.
- Stills run 46294576693 SUCCEEDED but captions were wrong (Quiboloy Bedah
  Indonesian text): jobs/tdn-v22/public/script.json had been copied from
  tdn-render/engine/public/script.json, which held a sibling's stale Bedah
  file — prep_voice.py writes script.json to the SKILL's engine/public, not
  the repo's. Fixed in 6f41a5f: script.json rebuilt as the 200 real tokens,
  1:1 with words.json (em-dashes excluded, per the v20 pattern).
- Stills run 46295110266 SUCCEEDED, captions correct. One defect: S1
  "A WEDDING"/"A SCHOOL" boards overlapped. Fixed in 2f3cf25 (boards
  narrowed to 7.6, spread to ±4.0).
- Stills run 46295346602 SUCCEEDED — hook frame verified clean.
- Final render run 46295510867 SUCCEEDED (~48 min). Artifact downloaded to
  the kit folder. Final MP4 verified: 1080x1920, 30 fps, 62.98 s, 21.3 MB,
  H.264 + AAC, -14.98 LUFS / -4.58 dBTP. Frame grabs from the final file
  (hook 2.5 s, mid 38 s, closing 62.2 s) all verified: boards/signs readable,
  captions correct, no clipping. Kit COMPLETE for the 04:00 session.
