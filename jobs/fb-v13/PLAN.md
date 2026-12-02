# FB REEL #13 — 125,000 Files Stolen

Story: Hackers using AI-enabled tools breached Canadian government data. PM
Mark Carney confirmed Tue 1 Dec 2026 some government data was compromised.
At least 125,000 files containing military and commercial information were
stolen from the export-control system NEXCOL (Foreign Affairs Minister Anita
Anand; CBC sources). ~4,600 individuals/organisations affected, all being
contacted. Breach discovered 25 Nov; NEXCOL offline, services restored 28
Nov. Numerous ministries affected, websites shut incl. a National Defence
recruitment site (Defence Minister David McGuinty). Attackers NOT
identified, exact data taken not specified — the script says so.

Verification: every core claim in >= 2 independent sources — Reuters
(Carney confirmation, AI-enabled tools, Anand statement: 125,000 files,
4,600 affected, permit site suspended then restored, McGuinty: numerous
ministries, Defence recruitment site shut); Al Jazeera (same core facts,
NEXCOL taken offline, all services restored 28 Nov, attackers unidentified);
Global Affairs Canada statement 30 Nov 2026 (breach discovered 25 Nov,
AI-enabled tools, services restored 28 Nov). Verified 2 Dec 2026. Excluded:
any attribution of the attackers (none given); any claim recruitment data
was taken (officials have not said so); the 5,700/3,500 permit figures
(background, not needed).

Script: 138 words, Helio avocado_v2:MAI_03 at speed 120, trimmed 44.65 s,
138/138 aligned (spoken override: NEXCOL -> "nex coal").
Mix: -15.7 LUFS integrated, TP -1.3 dBTP, 13 SFX events (mix_sfx.py --lufs -15).
Composition: FbV13, 1342 frames. CUTS = [0, 3.31, 8.25, 13.26, 19.56, 24.28, 29.57, 36.26, 44.65].
Title: "125,000 Files Stolen"
Kit: ~/workspace/the-daily-toon-news/fb-13-video/
Production only — the 20:00 session releases (parent).

Stills QA: 2 rounds (46824943374, 46825977642) — round 2 grounded the floating
monitors/file stacks (desk top is y=1.1, not 1.9) and enlarged sign text.
Final render: run 46826492904 SUCCESS (62 min) but the final-MP4 frame check
found the closing brand sign hidden behind the shadow figure — brand sign
raised to y=5.4 and re-rendered as run 46836631007.

Re-render run 46836631007 SUCCESS but its closing frame showed the brand sign
overlapping the "NOBODY KNOWS" board — the board had no t < 43.42 cutoff, so
it stayed up under the raised brand sign. Fixed: board now leaves at 43.42
when the brand arrives. Re-rendered as run (see below).

Final render: run 46845549697 SUCCESS (3rd attempt; 2nd attempt 46836631007
also succeeded but its closing frame had the brand sign overlapping the
"NOBODY KNOWS" board — fixed by the 43.42 cutoff) — 1080x1920, 30 fps,
1342 frames, 44.78 s, 16.1 MB, -15.72 LUFS / -4.47 dBTP, ffprobe-verified;
hook/mid/closing frames checked, brand sign fully visible, no stacking.
