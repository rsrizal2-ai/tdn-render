# TDN v48 — The Phone Call That Never Happened

Story: A purported transcript of a phone call between British PM Andy Burnham and
French President Emmanuel Macron, allegedly 16 Oct, circulated in Russian state
media this week. Both governments say the call never happened and the transcript
is fake. It first appeared ~1 Dec on Medium account "Well-wisher81", its only
post, in Japanese with an English translation; the account has since been
suspended. In the fake text the leaders supposedly discuss keeping Ukraine
fighting until 2029 and blockading/annexing Kaliningrad and Crimea. Russia
summoned the UK and French ambassadors (each ~30 min, per Interfax); FM Sergey
Lavrov called it a "confession of guilt"; Kremlin spokesman Dmitry Peskov said
Moscow has "no doubt" about its authenticity. The French Foreign Ministry mocked
it on X: the document is dated 16 Oct 2008, when Nicolas Sarkozy was France's
president and Gordon Brown was Britain's PM ("time travel exists"). Downing
Street and the Elysee issued a joint statement calling it "a new low for the
Kremlin"; UK Foreign Secretary Ed Miliband called it "transparent and
ridiculous nonsense."

Verification: every core claim in >= 2 independent sources — CNN 4 Dec 2026
(Medium/Well-wisher81 ~1 Dec, Japanese, only post, suspended; 2029 + Kaliningrad/
Crimea contents; Lavrov "confession of guilt"; Peskov "no doubt"; Miliband
"transparent and ridiculous nonsense"; joint statement "new low"; ambassadors
summoned, Casey "It's a fake, of course"); AP (via Barchart) 4-5 Dec 2026
(same core + Interfax ~30 min each + Barrot protest); Fox News / The Times via
search (French ministry X mock: dated 16 Oct 2008, Sarkozy/Brown, "Time travel
exists"). Verified 6 Dec 2026. No swap needed.
Excluded: the added social-media claim about cancelling elections (not in the
document per fact-checkers); Medvedev/Tolstoy threats (not needed for the arc).

Script: 199 words, Helio avocado_v2:MAI_03 at speed 110, raw 76.60 s,
trimmed 69.87 s. Full-text TTS succeeded in one pass (no chunk split needed).
Alignment 199/199 (pocketsphinx, .venv-align; spoken.json overrides: Lavrov ->
"lava rough", Peskov -> "pest cough", Miliband -> "millie band", Sarkozy ->
"sar koh zee", twenty-nine -> "twenty nine" — keys case-sensitive, must match
script tokens; first attempt failed because "lav rov"/"pes kov" are not
dictionary words).
NOTE: the shared skill public/ dir (toon-shorts-pack/engine/public) is raced by
concurrent kit agents — prep_voice output there was another agent's 139-word
voice (45.16 s). Fixed by copying the job's own out/words.json + trimmed wav
into jobs/tdn-v48/public/ and re-running the mix from those.
Mix: -15.8 LUFS integrated, TP -1.8 dBTP, 15 SFX events (mix_sfx.py --lufs -15
--tp -2.0).
SRTs: captions.en_US.srt + captions.id_ID.srt, 25 chunks each, timings taken
directly from words.json boundaries. script.json tokens = the 199 aligned display
words.
Cuts: [0, 11.99, 20.22, 30.41, 40.94, 52.67, 63.78, 69.87] — 2099 frames @30fps.
Composition: TdnV48, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Stills frames: [15, 430, 750, 1080, 1470, 1710, 2060] — every frame lands <3 s
after its overlay pops (hook board 0.25 s, Medium board 14.2 s, 2029 board
24.6 s, Lavrov stamp 35.32 s, Miliband stamp 48.84 s, 2008 board 56.78 s,
brand sign 68.33 s).
Title: "The Phone Call That Never Happened"
Kit: ~/workspace/the-daily-toon-news/forty-eighth-video/
Production only — SHORT 16:00 releases YouTube + Instagram (IG on the 16:00
Short; TikTok permanently suspended).
