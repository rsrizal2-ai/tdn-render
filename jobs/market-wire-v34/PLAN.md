# Market Wire v34 — SpaceX Just Fell Below Its IPO Price

Story: SpaceX (SPCX) fell 5.4% in early trading on Friday 4 Dec 2026 to
$131.21, below its $135 June IPO price — hit by the OpenAI slowdown. The
Wall Street Journal reported Thursday evening that OpenAI's annualised
revenue stalled at about $50 billion in November, flat for two months and
nearly 20% below its internal outlook, after the lacklustre debut of
GPT-6.2. The Nasdaq opened down 1.4%; SpaceX is now more than 40% below
its June peak above $225. Contrast: Anthropic just closed at a record
high — so this is not all of AI slowing down, it is OpenAI losing ground.
Differs from MW #9 (the $3.4 trillion merger news): this is the share
price falling below the IPO line. No price prediction, no financial
advice beyond the closing board.

Verification: every core claim in >= 2 independent sources — Barron's
(5.4% early trading to $131.21, below $135 June IPO price; Nasdaq -1.4%
at the open; Anthropic closed at a record high); Wall Street Journal
(OpenAI ARR ~$50B in November, flat vs two months earlier, ~20% below
internal outlook, GPT-6.2 lacklustre debut); Reuters (SpaceX fell 2.9%
premarket, OpenAI behind Q4 internal targets); Finnhub quote snapshot
(prev close $138.74, low $130.69, 52-week high $225.64); Motley Fool
(more than 40% below its 52-week high). Verified 5 Dec 2026.
Excluded: the Tesla-SpaceX merger speculation (no deal yet, per Barron's
— not needed); the ~$1T value-erased figure (secondary sources only,
not needed).

Script: 160 words, Helio avocado_v2:MAI_03 speed 110, raw 59.61 s,
trimmed 55.39 s. Alignment 160/160 (pocketsphinx, .venv-align;
spoken.json overrides: SpaceX, OpenAI, OpenAI's, GPT-6.2, Anthropic,
thirty-one, twenty-one, thirty-five, twenty-five, IPO).
Note: job script.txt drops the two standalone em-dash tokens so
script.json tokens (160) match words.json (160) 1:1 for the Captions
indexing in Main.tsx; the kit script-en.txt keeps the dashes.
Mix: -15.6 LUFS integrated, TP -1.5 dBTP, 21 SFX events (mix_sfx.py --lufs -15).
Cuts: [0, 8.09, 25.71, 39.15, 47.96, 55.39] — 1665 frames @30fps.
Composition: MarketWireV34, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "SpaceX Just Fell Below Its IPO Price"
Kit: ~/workspace/market-wire/thirty-fourth-reel/
Production only — the 23:00 session releases. NFA final-frame check mandatory.

Disk-quota note (5 Dec 2026): the /home/hatch btrfs quota is at its cap —
`git worktree add` full checkout fails with "Disk quota exceeded" (~200
files in) and even small-file creation intermittently fails. Worked
around it: no new worktree; job + composition files created directly in
the main worktree (branch prod/premake-1205-mw34, HEAD bfefb3b), commit
built with a temp index (GIT_INDEX_FILE=/tmp) so the shared main
worktree's branch (prod/premake-1205-fb27, fb27's uncommitted work) was
never switched and Root.tsx was staged index-only (HEAD version +
MarketWireV34 registration) without touching the working-tree file.
Voice/SFX/SRT work done in /tmp/mw34 (tmpfs) and copied in.

Stills QA round 1 — run 47388111641 (frames 15/320/620/950/1250/1620):
hook clean; S2 boards clean; S3 warning sign text too small (single
line, 32 chars at size 60).
Fix: S3 sign two lines, size 68, then 92 (commits a485c45, 7a166cd).
Stills QA round 2 — run 47389531434: S3 sign legible; all other frames
unchanged and clean.
Final render 1 — run 47390596717 (SUCCESS, ~40 min): 1080x1920, 30 fps,
55.55 s, 14.9 MB, -15.59 LUFS / -4.49 dBTP. Frame grabs: hook f15
"SPACEX -5.4%" clean; S3 sign legible; S4 "ANTHROPIC RECORD HIGH"
clean; final frame f1664 NOT FINANCIAL ADVICE board big and NOT
covered by the bull — mandatory check PASS. BUT defect: S3 tile pills
overflow — "▼ AT OPEN" clips the ▼ and N, "▼ FROM PEAK" clips the ▼
and K (Tile pill is fixed 300px; MW20's pills were shorter strings).
Fix: tile pcts shortened to OPEN / PEAK (commit 5365c8c).
Final render 2 — run 47398318956 (SUCCESS, ~55 min): 1080x1920, 30 fps,
55.55 s, 14.9 MB, -15.59 LUFS / -4.49 dBTP. Frame grabs: hook f15
clean; S3 tiles f1080 "▼ OPEN" / "▼ PEAK" fully inside the pills —
overflow fixed; final frame f1664 NOT FINANCIAL ADVICE board big and
NOT covered by the bull — mandatory check PASS. FINAL.
Kit: ~/workspace/market-wire/thirty-fourth-reel/ (MP4 + script-en.txt +
captions.en_US.srt + captions.id_ID.srt + upload-metadata.txt +
story.md). Production only — the 23:00 session releases.
