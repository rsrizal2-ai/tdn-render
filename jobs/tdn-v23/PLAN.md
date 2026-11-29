# TDN v23 — LA Magnitude 5.0 Earthquake

Story: magnitude 5.0 earthquake off Los Angeles, Sat 28 Nov 2026, 9:30 a.m. PT,
epicentre ~4 miles WSW of Manhattan Beach, depth ~7.6 miles (USGS final;
first estimates 5.2, then 4.7). Windows shattered at LAX, ceiling tiles fell,
travellers ducked; Delta flight 1972 ordered to go around on final approach
and landed safely later. 90+ aftershocks, largest M4.5 at 11:41 a.m., plus an
M4.0 off Hermosa Beach that evening. Chevron El Segundo showed SAFETY
FLARES, not a fire — no danger to the public. No serious injuries, no major
damage; biggest quake near Los Angeles since the 2014 La Habra 5.1.

Verification: every core claim in >= 2 independent sources — CNN, KTLA,
USA Today, AP, Fox News, Simple Flying, JFeed, NY Post, weather.com,
The Wrap. Verified 30 Nov 2026. Chevron flames corrected to safety flaring
(widely misreported as a refinery fire); 5.2 was a preliminary estimate only.

Script: 211 words, Helio avocado_v2:MAI_03, trimmed 62.15 s (raw 71.33 s).
First 185-word cut trimmed to 54.6 s, below the 60 s minimum, so 26 words of
verified claims were added (30-second shaking, evening M4.0, weekend
aftershock warning) and the voiceover regenerated. Standalone em-dashes
removed from the script (they broke the words/script token alignment the
Captions component relies on); alignment 211/211, tokens == words.
Composition: TdnV23, 1867 frames. CUTS = [0, 3.09, 14.82, 21.28, 30.55, 50.4, 62.15].
Title: "LA Magnitude 5.0 Earthquake"
Kit: ~/workspace/the-daily-toon-news/twenty-third-video/
Production only — the 10:00 session releases.

Stills QA round 1 (run 46294985369, 6 frames): 4 defects found.
Root cause for 3 of them: Box depth — a Box's front face sits half its depth
in front of its centre, so CanvasPlane boards/signs placed at the same z as a
Box centre end up BEHIND the Box's front face. Fixes: (1) S1 board/stamp
moved forward (z -11/-10.2 -> -10.0/-9.8) + DOM chip raised (top 150 -> 80);
(2) S4 plane path pulled into frame (x -9..3.5 -> -4.5..4.5), climb capped
at 5.5 so it stays below the tower-quote overlay, tower moved to x -6.2,
overlay raised to top 11% with smaller type; (3) S5 seismograph moved to
z -6.0, in front of the houses' front faces (-6.9); (4) S6 back wall moved
to z -12.5 (was occluding the skyline) + lit window strips added, palms
pulled in to x +/-7.2. S2/S3 passed unchanged. Round 2 stills (run
46297131305) passed all 6 frames. Final render run 46297351750.
