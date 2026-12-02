# FB REEL v15 — One Satellite. One Shot.

Story: The Pentagon confirmed on Tue 1 Dec 2026 that China recently tested
a space-based weapon. Reuters first reported it: the test happened in late
October, in low Earth orbit a few hundred kilometres up; the weapon had been
launched into orbit several months earlier. One source described it as a
kinetic weapon system able to attack another satellite with a missile or a
physical projectile; it left no debris field. The Pentagon said the test
proves space is now treated as a warfighting domain and that China is
building weapons that threaten US national security. President Trump said
America is watching closely and that the US tests weapons in space too. Both
said the test shows why the Space Force was created.

Verification: AP via Military.com (Pentagon confirmed Tuesday; Reuters
first reported; late October; kinetic system; no debris; Trump quote);
Reuters via The War Zone (Pentagon aware; "warfighting domain" quote; US
has on-orbit weapons since September disclosure); The Hindu BusinessLine;
Korea JoongAng Daily. Verified 3 Dec 2026.
CAUTION applied: what exactly was tested is unclear — script says "one
source described it as" and "left no debris field", never claims a satellite
was hit; China has not confirmed the test (embassy: unaware); no claim about
which satellite carried the weapon.

Script: 140 words, Helio avocado_v2:MAI_03 speed 110, raw 49.80 s, trimmed
45.85 s. Alignment 140/140 (pocketsphinx, .venv-align; spoken.json
overrides: space-based, warfighting).
Mix: -15.5 LUFS integrated, TP -1.3 dBTP, 10 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 3.88, 10.02, 14.84, 22.24, 29.58, 35.27, 45.85] — 1378 frames @30fps.
Composition: FbV15, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "One Satellite. One Shot. — China Tested a Space Weapon"
Kit: ~/workspace/the-daily-toon-news/fb-15-video/
Production only — the FB 04:00 session releases (TDN Page only).

## Beat plan
- S1 hook (0–3.88) — orbit night, Earth below, two satellites, crosshair;
  board ONE SATELLITE (0.4); board ONE SHOT (1.3); board A WAR IN SPACE /
  JUST GOT REAL (2.6).
- S2 Pentagon confirms (3.88–10.02) — Pentagon building canvas; sign THE
  PENTAGON CONFIRMS (4.1); board CHINA TESTED / A SPACE WEAPON (5.6);
  board BUILT TO HUNT / OTHER SATELLITES (8.0).
- S3 Reuters (10.02–14.84) — satellite + starfield; sign REUTERS FIRST
  REPORTED IT (10.3); board LATE OCTOBER (12.0); sign A FEW HUNDRED KM
  UP (13.6).
- S4 kinetic weapon (14.84–22.24) — projectile travels from one satellite
  to the crosshaired target; board KINETIC WEAPON (15.5); board NO DEBRIS
  FIELD (19.4) — payoff part 1.
- S5 warfighting domain (22.24–29.58) — Earth/orbit map canvas, red world;
  board SPACE IS NOW A / WARFIGHTING DOMAIN (23.4); sign THREATENS
  AMERICAN SECURITY (27.0) — payoff part 2.
- S6 Trump (29.58–35.27) — president figure on a podium; board AMERICA IS
  WATCHING (30.0); board WE TEST WEAPONS / IN SPACE TOO (32.6).
- S7 Space Force + question (35.27–45.85) — starfield + satellite; board
  WHY THE SPACE FORCE / WAS CREATED (36.0); board WHO PROTECTS / THE SKY
  ABOVE US? (39.4); brand sign THE DAILY TOON NEWS (44.6).

## Stills QA
- Round 1 run 46933655886 — no code defects; frames 12/700/900 caught boards at
  scale-in start (scale 0). Round 2 run 46933908042 with frames
  [30, 180, 330, 500, 750, 930, 1100, 1330] — all boards visible ("ONE SATELLITE",
  "SPACE IS NOW A WARFIGHTING DOMAIN", "AMERICA IS WATCHING"). STILLS QA PASSED
  (2 rounds).
- Final render: run 46934080477 — SUCCESS. MP4 1080x1920, 30 fps, 45.99 s,
  -15.51 LUFS / -4.28 dBTP. Hook/mid/closing frame grabs verified clean.
