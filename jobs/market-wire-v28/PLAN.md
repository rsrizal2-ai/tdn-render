# Market Wire v28 — Trump Media Handed Over Its Bitcoin

Story: Trump Media borrowed $450M against its bitcoin to retire $883.5M
of convertible notes (CoinDesk 1 Dec 2026; CoinTelegraph; TheStreet).
The Dec 3 CoinDesk follow-up: Blockchain.com's BVI arm lent $200M at
8.15% and took OWNERSHIP of the pledged bitcoin ("absolute property" —
it can sell, lend or stake the coins without telling Trump Media; Trump
Media keeps only an unsecured claim for the same bitcoin). Coinbase
Credit lent the other $250M as a normal secured loan (Fed funds ceiling
+ 1.5pp, matures 27 Sep 2027). Trump Media still holds 15,649 BTC
(end-Sep, ~$930M); interim CEO Kevin McGurn says it will sell
unpledged bitcoin to fund operations. Payoff (only a promise /
unsecured claim) delivered mid-video (~31.4 s board). Ends "Not
financial advice."
Verified 4 Dec 2026 (CoinDesk 1 + 3 Dec 2026; CoinTelegraph 1 Dec 2026;
TheStreet 1 Dec 2026). The exact amount of bitcoin pledged to the two
new lenders was NOT disclosed in the filings — the script does not state
one (CoinDesk's implied ~$627M / ~10,600 BTC estimate is logged in
story.md only, not narrated).

Script: 165 words, Helio avocado_v2:MAI_03 speed 110, trimmed 55.65 s.
Alignment 165/165 tokens (pocketsphinx, .venv-align; spoken.json
overrides: forty-nine, eighty-three, unpledged, Coinbase, Social's,
Blockchain's).
Mix: -15.7 LUFS integrated, TP -1.4 dBTP, 15 SFX events (mix_sfx.py
--lufs -15).
CUTS = [0, 17.32, 31.25, 44.38, 48.55, 55.65] — 1672 frames @30fps.
Composition: MarketWireV28, 720x1280, render scale 1.5, gl swangle,
concurrency 3.
Hook frame 1: board "$450 MILLION / TRUMP MEDIA'S BITCOIN LOAN" big
text, NO chip/overlay over the hook board (MW #18/#20 lesson).
Payoff mid-video: S3 opens (~31.4 s) with board "ONLY A PROMISE /
UNSECURED CLAIM" — the ownership transfer + Coinbase contrast delivered
mid-video.
Title: "Trump Media Handed Over Its Bitcoin"
Kit: ~/workspace/market-wire/twenty-eighth-reel/
Production only — DO NOT RELEASE. NFA final-frame check mandatory.
Branch: prod/premake-1204-mw28 (sparse worktree
~/workspace/tdn-render-wt-mw28; full checkout hits disk quota).

Stills QA:
- Round 1 — run 47163697938: hook "$450 MILLION" clean, no overlay;
  "THE PRICE: KEYS TO THE VAULT", "ABSOLUTE PROPERTY", Coinbase
  $250M tile, "WILL SELL UNPLEDGED BITCOIN", "THE DEBT IS GONE",
  NFA board big and NOT covered by the bull — all clean. Three boards
  caught only at pop-in start (frames 345/940/1210) — re-checked in
  round 2. No defects found. S4 red arrow reads abstract (pillar-like)
  but covers nothing — left as is.
- Round 2 — run 47164470578 (frames 375/975/1245): "$883.5 MILLION /
  DUE ALL AT ONCE", mid-payoff "ONLY A PROMISE / UNSECURED CLAIM",
  "STILL HOLDS 15,649 BTC" — all full-size and clean. PASS.

Final render: run 47164968909 dispatched — at 18:05 UTC the job was in
post-run steps (all steps incl. artifact upload finished), but `gh run
watch` died on GitHub API rate limit (HTTP 403) before confirming
conclusion, and the MP4 was NOT downloaded/verified. NEXT: after the
rate limit resets, 1x `gh run view` to confirm success, download the
market-wire-v28-render artifact, verify MP4 (ffprobe/loudness/frames),
copy to kit, write upload-metadata.txt, mark SELESAI. Do NOT re-render
without checking first — the artifact almost certainly exists.
