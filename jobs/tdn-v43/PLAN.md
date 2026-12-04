# TDN v43 — Five Dead at Russia's Top Nuclear Weapons Lab

Story: Explosion + fire at the Russian Federal Nuclear Centre in Sarov on
Thursday evening 3 Dec 2026 killed five workers. Officials say a gunpowder
charge self-detonated at a conventional-munitions workshop; no radiation
leak, readings normal, fire quickly contained. Sarov is a closed city
(code name Arzamas-16), home of the first Soviet atomic bomb (1946), run
by state company Rosatom. The IAEA is asking Moscow for more answers.

Verification: every core claim in >= 2 independent sources — AP (via
reflector.com, 4 Dec 2026: 5 killed, explosion + fire, conventional
weapons shop, no radiation, centre since 1946, ~350 km east of Moscow);
Reuters (4 Dec 2026: 5 staff killed, no fissile materials present,
radiation normal, ~400 km east, Arzamas-16, founded 1946-47, VNIIEF under
Rosatom); CNN (4 Dec 2026: gunpowder charge spontaneously detonated,
fire contained, no threat, radiation normal, Finland detected nothing,
closed city, Los Alamos equivalent, first Soviet bomb, IAEA asking for
more info, not a drone attack per Mediazona); WSJ (4 Dec 2026: 5 killed,
gunpowder charge, fire quickly put out, radiation normal, IAEA contacted
Russia, Finland no abnormal levels, Arzamas-16, since 1946); BBC via
People (4 Dec 2026: evening of Thu 3 Dec, non-nuclear production site,
Rosatom statement, Peskov confirmed, victims not identified); The Times
(4 Dec 2026: experimental assembly area, isolated, fire promptly
contained, no threat). Excluded: any claim about what exactly was being
assembled (not disclosed — script says so); casualty figures beyond the
confirmed five (other casualties "being verified" — not in script).
Verified 5 Dec 2026.

Script: 199 words, Helio avocado_v2:MAI_03 at speed 110, raw 80.74 s,
trimmed 73.92 s. Alignment 199/199 (pocketsphinx, .venv-align;
spoken.json overrides: Arzamas-16 -> "arzamas sixteen", Centre ->
"center", Rosatom -> "ross atom", Sarov -> "suh rove", forty-six ->
"forty six", kilometres -> "kilometers").
Mix: -15.6 LUFS integrated, TP -1.3 dBTP, 26 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 9.42, 21.9, 37.99, 43.95, 55.41, 73.92] — 2220 frames @30fps.
Composition: TdnV43, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Five Dead at Russia's Top Nuclear Weapons Lab"
Kit: ~/workspace/the-daily-toon-news/forty-third-video/
Production only — SESI 10:00, Short bersama (YouTube/Instagram; no TikTok).
Branch: prod/premake-1205-tdn43 (sparse worktree ~/workspace/tdn-render-wt-tdn43 —
home disk quota flaps; full checkout failed, sparse checkout engine + .github + jobs/tdn-v43 only).

Stills QA:
- Round 1 — run 47387132434 (frames 15/470/898/1260/1485/1940/2205): PASS.
  f15 hook "5 DEAD / RUSSIA'S NUCLEAR LAB" + "SAROV — DECEMBER 4" sign
  clean, both characters in frame; f470 map + "GUNPOWDER CHARGE BLEW UP"
  clean; f898 fence + "CODE NAME: ARZAMAS-16" clean; f1260 "WAS ANYTHING
  RADIOACTIVE?" + big "?" + monitor clean; f1485 gauge NORMAL + needle in
  green + "CONVENTIONAL MUNITIONS ONLY" board clean; f1940 "CAUSE STILL
  UNKNOWN" + sealed file clean; f2205 brand sign clean. Minor known: S1
  fire reads as three floating glow balls (stylised); S3 mid-scene dark;
  S5 needle passes near the gauge label (readable). No blocking defects.

Final render: run (pending)
