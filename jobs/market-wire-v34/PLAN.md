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
