# TDN v38 — Thirteen Million People Under a Level Four Flood Warning

Story: A powerful El Niño storm slammed Southern California on Tuesday,
December 1, 2026. The National Weather Service put more than 13 million
people under a rare Level 4 of 4 excessive-rainfall risk. Thousand Oaks got
more than 10 inches of rain, shattering records. A debris flow hit a home
in Lake Sherwood; a 72-year-old man is missing, presumed dead (Ventura
County Sheriff). In Camarillo, floodwater swamped nearly 200 homes;
firefighters pulled 16 people and 11 pets from the water; five people and
a dog were pulled from the Santa Clara River. LA Mayor Karen Bass declared
a local emergency; Governor Newsom declared a state of emergency for LA
and Ventura counties; 217 properties near burn scars were ordered to
evacuate. Universal Studios, the LA Zoo and the Getty closed; 388 flights
delayed at LAX. Twist: the hills that burned in the January 2025 wildfires
could no longer hold the rain.

STORY SWAP (4 Dec 2026): the assigned Gaza story (20,000+ tents flooded)
was NOT used — the figure comes from a single party (the Hamas-run Gaza
Government Media Office), relayed by Reuters/AP but explicitly flagged as
not independently verifiable, with a conflicting Civil Defence tally; per
the task gate it failed the 2-independent-source standard, so the fallback
Southern California storm story was used instead.

Verification: every core claim in >= 2 independent sources — NWS Level 4
of 4 / 13M people (Insurance Business Mag citing NWS WPC; Fox News; Ulysse;
Global Weather); local emergency declared by Mayor Bass Mon 30 Nov
(mayor.lacity.gov; USA Today; NPR); 72-year-old presumed dead, Lake
Sherwood debris flow (Bloomberg Law; People/NBC; Particle; NewsOne USA);
Thousand Oaks 10+ inches, records back to 1925 (Bloomberg Law; People/NWS;
NewsOne USA); Camarillo ~190 homes flooded (KTLA via Bloomberg Law);
16 people + 11 pets rescued in Camarillo (NewsOne USA; Global Weather);
5 people + a dog from the Santa Clara River (People/NBC); Newsom state of
emergency for LA + Ventura counties (Climate Cosmos; Particle); 217
properties evacuated in burn scars (mayor.lacity.gov); Universal/Zoo/Getty
closed (The Climate Watch; People; Ulysse); 388 flights delayed, 27
cancelled at LAX (FlightAware via The Climate Watch). Burn-scar danger:
denuded hillsides cannot hold the rain (Realtor/CNN; The Climate Watch).
Excluded: the second body from a submerged car near Camarillo
(single-source, Particle only); Death Valley wettest-day record
(single-source); the "first Level 4 for LA since Dec 24, 2025" line
(single-source, Fox). Verified 4 Dec 2026.

Script: 196 words, Helio avocado_v2:MAI_03 at speed 110, raw 72.09 s,
trimmed 67.02 s. Alignment 196/196 (pocketsphinx, .venv-align;
spoken.json override: seventy-two-year-old; script spells "El Nino" for
the aligner — TTS audio pronounces "El Niño").
Mix: -15.5 LUFS integrated, TP -1.2 dBTP, 19 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 6.91, 18.45, 26.74, 38.01, 56.59, 67.02] — 2013 frames @30fps.
Composition: TdnV38, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Thirteen Million People Under a Level Four Flood Warning"
Kit: ~/workspace/the-daily-toon-news/thirty-eighth-video/
Production only — the 04:00 session releases (YouTube/TikTok/Instagram;
NOT Facebook).

Stills QA:
- Round 1 — run 47163173624 (frames 15/400/700/1110/1530/1990): S1 hook board + NWS sign clean; S2 gauge + "10+ INCHES / THOUSAND OAKS" board clean; S4 rescue boards clean; DEFECTS — S5 boards occluded by city hall facade (wall at z -8.6 in front of boards at z -10); S6 nearly black (hill #1c1410, trunks #0e0a08, no light); S3 slope too dominant/empty, side characters nearly cut.
- Fix commit (pending): S5 facade wall + trim moved back to z -11.5/-11.4; S6 hill lightened to #4a3423 + moon glow + lighter floor/trunks; S3 slope shrunk + mud mounds/rocks added, characters nudged in to ±4.9; S1/S4/S6 side characters nudged to ±5.2.
- Round 2 — run 47164140965 (frames 15/400/700/1110/1560/1990): PASS. S5
  closures board fully visible with the 217-properties sign; S6 hill +
  trunks + brand sign now read; S3 slope + mud + tilted house read;
  S1/S2/S4 boards clean. Minor known: edge characters' outer shoulders
  slightly cut (faces readable), same as v37.
- Round 1 — run 47163173624 (frames 15/400/700/1110/1530/1990): S1 hook board + NWS sign clean; S2 gauge + "10+ INCHES / THOUSAND OAKS" board clean; S4 rescue boards clean; DEFECTS — S5 boards occluded by city hall facade (wall at z -8.6 in front of boards at z -10); S6 nearly black (hill #1c1410, trunks #0e0a08, no light); S3 slope too dominant/empty, side characters nearly cut.
- Fix commit 6e5f59a: S5 facade wall + trim moved back to z -11.5/-11.4; S6 hill lightened to #4a3423 + moon glow + lighter floor/trunks; S3 slope shrunk + mud mounds/rocks added, characters nudged in to ±4.9; S1/S4/S6 side characters nudged to ±5.2.

Final render: run 47164561280 FAILED at 18:57 WITA — "Error: Timeout
(30000ms) exceeded rendering the component at frame 1694" (S5/S6 boundary,
1692/2013 frames done, ~80 min in). Cause: a single frame exceeded
Remotion's 30 s render timeout on the shared SwiftShader runner, at a
scene-boundary frame with two ThreeCanvas scenes mounted — a known flake
on this lane, not a composition defect (all stills passed).
Retry: run 47179801315 SUCCESS (concurrency 1, commit 30e92e8) —
tdn-38-socal-storm-level-four-flood-warning.mp4, 1080x1920, 30 fps,
67.10 s, 23.07 MB, -15.56 LUFS / -4.23 dBTP, ffprobe-verified; hook/mid/
closing frames checked, no black frames.
