# FB REEL #25 — Four Injured in the Heart of Riyadh

Story: Early on Thursday 3 Dec 2026, debris from an intercepted Houthi
cruise missile fell on an office tower in Riyadh's central Olaya
district, injuring four people — two Saudis and two Egyptians, injuries
minor to moderate. The Saudi-led coalition said it intercepted and
destroyed the missile fired toward Riyadh. A Reuters reporter heard a
loud boom just before 2 a.m. and saw smoke rising from a tower in Olaya;
the damaged building sits a few blocks from the Faisaliah Tower
landmark (over 250 m, topped with a glass orb). The strike followed a
day of attacks: on Wednesday the coalition said it shot down three
Houthi drones and two more missiles aimed at the kingdom. Distinct from
all previous TDN/FB/MW stories.

Verification: every core claim in >= 2 independent sources — Reuters
(3 Dec 2026: 4 injured, 2 Saudis + 2 Egyptians, minor to moderate,
1:59 a.m. response, boom just before 2 a.m., smoke over Olaya, a few
blocks from Faisaliah Tower, coalition intercepted/destroyed the cruise
missile, Wednesday's 3 drones + cruise + ballistic missile); Al Jazeera
(3 Dec 2026: four hurt, two Saudis + two Egyptians, debris hit tower
after interception); Arab News (3 Dec 2026: same core, via AFP
witnesses in Olaya). Excluded: Houthi claims about Saudi strikes and
other one-sided casualty figures from the same live blogs (unverified,
not in the script); the tower was never officially named (script says
only "an office tower", "the damaged tower").

Script: 134 words, Helio avocado_v2:MAI_03 speed 110, trimmed 42.34 s,
134/134 aligned (spoken overrides: Riyadh -> "ree odd", Olaya ->
"oh lie ah", Faisaliah -> "fay sal lee ah", Saudis -> "sow dees").
Mix: -15.6 LUFS integrated, TP -1.6 dBTP, 9 SFX events (mix_sfx.py --lufs -15).
Composition: FbV25, 1273 frames. CUTS = [0, 4.45, 11.83, 19.60, 24.60, 31.45, 38.24, 42.34].
Title: "Four Injured in the Heart of Riyadh"
Kit: ~/workspace/the-daily-toon-news/fb-25-video/
Production only — the FB 20:00 session releases (parent).

Stills QA: round 1 run 47162572073 — defects found: S2 sign "JUST BEFORE 2 AM" hidden behind smoke balls; S5 board "A FEW BLOCKS / AWAY" hidden behind the Faisaliah Tower front face (and its sign would be too); stray debris boxes visible in S3 before the burst. Fixed (sign y 13.4 → 15.0; S5 board/sign z → -8.6; debris hidden until t > 17.95; commit de8eea1). Round 2 run 47163773503 — all three fixes verified, all frames pass.
Final render: run 47164268526 SUCCESS — fb-25-riyadh-missile-debris.mp4, 1080x1920, 30 fps, 1273 frames, 42.50 s, 13.94 MB, -15.62 LUFS / -4.60 dBTP, ffprobe-verified; hook (0.5 s), mid (20 s) and closing (42.3 s) frames checked on the final file.

Notes:
- Worktree ~/workspace/tdn-render-wt-fb25, branch prod/premake-1204-fb25,
  based on 93382f6. The shared ~/workspace/tdn-render tree was on sibling
  branch prod/premake-1204-mw27 with a dirty tree (557 files changed) at
  production time, so this kit was built in its own worktree instead.
- Transient "Disk quota exceeded" on workspace writes ~17:10 WITA,
  cleared by itself after ~1 min (overlay upperdir burst); no data lost.
