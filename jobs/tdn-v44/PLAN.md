# TDN v44 — One Painted Flag in GTA VI: 46 Million Views of Backlash

Story: A painted Taiwan flag on the wall of Emilio's Auto Center, a
fictional auto shop in GTA VI's Leonida, has sparked a backlash in China.
Screenshots spread on Chinese social media on the evening of 3 Dec 2026;
a Weibo hashtag about the flag passed 46 million views; some players
called for a boycott. State media piled in: the Global Times said the
image touches the accurate representation of China's national sovereignty;
Beijing Radio & Television Station called on Rockstar to recognize its
error and take prompt corrective action. Douyin and Bilibili reportedly
tightened GTA 6 livestream checks (Lianhe Zaobao). The game is not
officially released in mainland China — fans play via gray-market
consoles and overseas stores. Rockstar and parent Take-Two have not
commented. GTA VI did $3.79B in worldwide sales on day one (19 Nov),
the biggest entertainment launch in history. The flag is background art
in a fictional shop — not a mission, not dialogue, no established intent.

Verification: every core claim in >= 2 independent sources — Bloomberg
(3-4 Dec 2026, via Business Standard / aihustlehq reprint: 46M Weibo
views, Global Times quote, Beijing TV demand, $3.79B day one, not
officially released in China, no Rockstar/Take-Two comment); The Straits
Times (4 Dec 2026, seed source); Lianhe Zaobao (Douyin/Bilibili checks);
New York Post (14h, same facts). Excluded: the 47M Weibo figure (one
outlet; 46M used, per Bloomberg); any claim about Rockstar's intent
(none established — script says only what the art is); the 2004 Football
Manager ban (background only, not in script). Verified 5 Dec 2026.

Script: 200 words, Helio avocado_v2:MAI_03 at speed 110, raw 73.29 s,
trimmed 66.62 s. Alignment 200/200 (pocketsphinx, .venv-align;
spoken.json overrides: Take-Two -> "take two", Forty-six/forty-six ->
"forty six", Leonida -> "lee oh nee dah", gray-market -> "gray market",
Weibo -> "wee bow", Emilio's -> "eh me lee oh"). script.json fixed to
200 tokens (6 em-dash tokens dropped so SCRIPT matches words.json 1:1).
Mix: -15.6 LUFS integrated, TP -1.3 dBTP, 23 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 3.77, 15.14, 27.22, 36.81, 47.33, 56.35, 66.62] — 2001 frames @30fps.
Composition: TdnV44, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "One Painted Flag in GTA VI: 46 Million Views of Backlash"
Kit: ~/workspace/the-daily-toon-news/forty-fourth-video/
Production only — the 17:00 session releases (YouTube/IG/FB per schedule).

Stills QA:
- Round 1 — run 47387927610 (frames 15/300/700/1000/1300/1600/1990): hook board + sign + flag wall clean; S2 board + stamp clean but gold coin stacks invisible (x ±6.4 out of frame); S3 wall + sign clean, board/ring pop just after f700 (24.40s = f732); S4 board clean but side phones at x ±5.6 half-cut; S5 board clean, newspaper left edge cut (x -4.4, w 4.6); S6 board clean, gray-market consoles invisible (x ±6.6 out of frame); closing board + brand sign + Taiwan ring clean. Persons edge-tight at push-in ends (faces fully readable — accepted per v41 precedent).
- Fix commit d7a50cc: coins to x ±5.0, z -3.8; phones to x ±4.3; newspaper/TV to x ∓3.8, w 4.2; consoles to x ±5.0, z -3.8; still frames retimed to pops [15, 300, 780, 1000, 1350, 1650, 1990].
- Round 2 — run 47389691171 (frames 15/300/780/1000/1350/1650/1990): PASS except one item — S3 board "TAIWAN: IN / CHINA: NOT THERE" + "NO CHINA FLAG" stamp + gold ring all clean; S2 coins now visible; S4 all three phones fully visible; S5 newspaper + TV fully visible, "ADMIT IT — FIX IT" stamp clean; S6 board + "GRAY MARKET" stamp clean but consoles still occluded by the persons at x ±5.0; closing clean.
- Fix commit 7dd8c79: consoles to x ±3.0, z -4.4, flanking the chair.
- Round 3 — run 47391225961 (frames 15/300/780/1000/1350/1650/1990): PASS (verified 5 Dec ~01:55 WITA). Consoles visible flanking the chair; all boards, stamps, signs and captions clean.

Final render: run 47392558407 — SUCCESS (completed; verified 5 Dec ~03:05 WITA). Artifact tdn-v44-render downloaded; MP4 tdn-44-gta-vi-taiwan-flag-46-million.mp4: 1080x1920, 30 fps, 66.75 s (2001 frames), 23,934,495 bytes (22.8 MiB), −15.6 LUFS integrated (mix −15.6 LUFS / −1.3 dBTP, LRA 1.8 LU). Frame grabs verified from the MP4 itself: hook (0.5 s) "46 MILLION VIEWS" clean, both characters in frame; mid (33 s) "46,000,000 VIEWS ON WEIBO" + all three phones clean; closing (66 s) "WILL ROCKSTAR ANSWER?" + THE DAILY TOON NEWS brand sign + gold-ringed Taiwan flag clean. MP4 copied into the kit folder. Kit SELESAI — ready for the 17:00 session.
