# TDN v34 — RD-250: The Engine That Could Put America in Range

Story: Western officials tell the Wall Street Journal (2 Dec 2026) that
Russian missile experts are helping Iran build key components of
intercontinental ballistic missiles. Engineers from Roscosmos, its
rocket-making units and the arms-export agency work with Iranian officials
on longer-range rocket engines. At the centre: the RD-250, a Soviet-designed
engine powering some Russian ICBMs. Iran got the design from North Korea in
2011; with help from NPO Energomash, the Roscosmos unit that designed it,
Iran first tested the engine in March 2025. In late June 2026 Iranian
officials travelled to Russia to work with NPO Technomash on the Simorgh
launcher and its successor Sarir; officials say RD-250 + Sarir is the
fastest path to a missile that could threaten the US. Caveats kept in the
script: Iran is still years away; no evidence of help with guidance tech.

Verification: WSJ 2 Dec 2026 ("Russian Experts Are Helping Iran With ICBM
Technologies", citing Western officials); JFeed, Clash Report, EuropeSays,
WarfarePress summaries of the WSJ report, 2 Dec 2026 (all confirm RD-250,
Energomash, March 2025 first test, Technomash/Simorgh/Sarir, years away, no
guidance help). Verified 3 Dec 2026.
CAUTION applied: claims rest on unnamed Western officials; neither Moscow
nor Tehran has confirmed them — script says "officials tell"/"officials
say" throughout; no claim Iran HAS an ICBM; the Hormuz "fifth of the
world's oil" line follows the WSJ article's own context.

Script: 201 words, Helio avocado_v2:MAI_03 speed 110, raw 77.21 s, trimmed
72.35 s. Alignment 201/201 (pocketsphinx, .venv-align; spoken.json
overrides: RD-250, NPO, Energomash, Technomash, Roscosmos, Simorgh, Sarir,
Hormuz, Soviet-designed, arms-export, longer-range, space-launch).
Mix: -15.5 LUFS integrated, TP -1.5 dBTP, 13 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 7.16, 14.72, 22.62, 32.87, 40.27, 56.66, 72.35] — 2173 frames @30fps.
Composition: TdnV34, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "RD-250: The Engine That Could Put America in Range"
Kit: ~/workspace/the-daily-toon-news/thirty-fourth-video/
Production only — the 04:00 session releases (YouTube/TikTok/Instagram).

## Beat plan
- S1 hook (0–7.16) — night test stand, glowing engine nozzle; board RD-250
  (0.25); board COULD PUT AMERICA / IN RANGE (4.3); sign THE STORY STARTS
  IN MOSCOW (5.5).
- S2 the report (7.16–14.72) — giant WSJ front page; sign WESTERN OFFICIALS
  SAY (7.4); board RUSSIAN EXPERTS / HELPING IRAN (9.5); board KEY
  COMPONENTS OF / INTERCONTINENTAL MISSILES (12.1).
- S3 the engineers (14.72–22.62) — factory floor, crane lifts an engine;
  board ROSCOSMOS / + ARMS-EXPORT AGENCY (15.1); sign ENGINES FOR
  LONGER-RANGE ROCKETS (19.6).
- S4 the engine (22.62–32.87) — nozzle close-up, flame; board
  SOVIET-DESIGNED ENGINE / POWERS RUSSIA'S ICBMS (23.6); sign THE DESIGN
  CAME FROM NORTH KOREA · 2011 (30.6).
- S5 Energomash + first test (32.87–40.27) — control room, March 2025
  calendar; sign NPO ENERGOMASH (33.6); board FIRST TEST / MARCH 2025
  (37.6).
- S6 June trip + fastest path (40.27–56.66) — Simorgh rocket vs Sarir
  blueprint; board JUNE: IRANIAN OFFICIALS / IN RUSSIA (41.0); sign NPO
  TECHNOMASH · SIMORGH → SARIR (44.6); board FASTEST PATH / TO A MISSILE
  (50.5) — payoff.
- S7 years away + closing (56.66–72.35) — Strait of Hormuz map with ships;
  board STILL YEARS AWAY (57.1); board NO GUIDANCE / TECHNOLOGY (60.6);
  board A NEW LEVEL / OF RUSSIAN SUPPORT (65.0); brand sign THE DAILY
  TOON NEWS (71.0).

## Stills QA
- Round 1 run 46933142142 — side figures half-cut at frame edges; S5 calendar day
  "2025" clipped by red X; S6 sign overlapping rocket panels; S3 blueprint box
  clipped at left edge; crane support pillar floating. Round 2 run 46933406663 —
  figures inward (±4.6), calendar day 2025→25, S6 sign moved to top slot, crane leg
  to floor, TEST box inward; remaining: TEST 1 prop still half-clipped at left edge.
  Round 3 run 46933625872 — TEST 1 prop dropped; frame 1100 verified clean.
  STILLS QA PASSED (3 rounds).
- Final render: run 46933854652 — SUCCESS. MP4 1080x1920, 30 fps, 72.49 s,
  -15.50 LUFS / -4.54 dBTP. Hook/mid/closing frame grabs verified clean (brand sign
  verified in stills frame 2150).
