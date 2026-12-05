# Market Wire v38 — $1.5 Trillion. The Biggest Military Budget Ever.

Story: Trump pushes his $1.5 trillion FY2027 defense budget at the Reagan
National Defense Forum, Fri 4 Dec 2026 — first sitting president ever to
address the forum. The request: $1.15 trillion regular base funding +
$350 billion for the defense industrial base, ~42% more than FY26 (~$445B
more). It would fund the Golden Dome missile shield, a Golden Fleet led by
a new Trump-class battleship, and a troop pay raise. The twist: Trump
claims China spends "over $4 trillion" on its military; China's official
2026 budget is ~$277 billion. Democrats, who won both houses on 3 Nov,
say they will block it; Politico (29 Oct) reported the Pentagon is
quietly planning for a ~$400 billion cut (fallback ~$1.1T). Twenty top
military leaders signed a letter (3 Dec, the "80 Star Letter") urging
Congress to fund it in full. Same Reagan Forum speech as the tariffs
story (FB #37) — different topic, different numbers; no tariff figures
used. The "$4 trillion" line is Trump's CLAIM, never stated as fact.

Verification: every core claim in >= 2 independent sources — Military.com
(4 Dec: $1.5T push, $1.15T+$350B, floated 7 Jan 2026, OMB 3 Apr 2026,
House ~$1.15T NDAA +28% from $900.6B, Dems to reject, China official
~$277B); Reuters via Devdiscourse (5 Dec: first sitting president at the
forum, largest in dollar terms, behind Reagan as % of GDP); Fox News
(4 Dec: 20 leaders, letter dated 3 Dec, ~42% increase); Politico 29 Oct
via Yahoo Finance / QNC News / ActiveInvestorMag (~$400B cut, ~$1.1T
fallback); WSJ + The Times (Golden Dome / Golden Fleet / Trump-class
battleship in the request; CBO: ~$18B per battleship). Verified 6 Dec 2026.

Script: 158 words, Helio avocado_v2:MAI_03 speed 110, raw 57.80 s,
trimmed 54.33 s. Alignment 158/158 (pocketsphinx, .venv-align;
spoken.json overrides: forty-two, seventy-seven).
Mix: -15.6 LUFS integrated, TP -1.4 dBTP (mix_sfx.py --lufs -15),
18 SFX events.
Cuts: [0, 6.92, 30.08, 39.19, 50.13, 54.33] — 1632 frames @30fps.
Composition: MarketWireV38, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "$1.5 Trillion. The Biggest Military Budget Ever."
Kit: ~/workspace/market-wire/thirty-eighth-reel/
Production only — the 17:00 session releases. NFA final-frame check mandatory.

## QA record
- Stills QA round 1 — run 47578493993 (frames 15/210/450/750/950/1100/
  1250/1560/1620): hook $1.5 TRILLION clean; $1.15 TRILLION, GOLDEN DOME /
  GOLDEN FLEET, TRUMP CLAIMS $4 TRILLION, OFFICIAL $277 BILLION,
  DEMOCRATS BLOCK, SURVIVE OR / DIE IN CONGRESS?, NFA board big with bull
  far left — all clean. One defect: frame 210 caught S2's first board at
  scale 0 (it pops at 7.0s, exactly frame 210).
  Fix: stills frame 210 -> 240 (commit 1af77a7).
- Stills QA round 2 — run 47578912284: frame 240 "FIRST SITTING /
  PRESIDENT" clean and fully visible; all other frames unchanged. PASS.
- Final render — run 47579171781 (SUCCESS, ~45 min): 1080x1920, 30 fps,
  54.40 s, 1632 frames, 14.5 MB, -15.66 LUFS / -4.43 dBTP. Frame grabs
  from the FINAL MP4: hook f15 "$1.5 TRILLION" clean; mid f950 "TRUMP
  CLAIMS / CHINA: $4 TRILLION" clean; f1250 "DEMOCRATS SAY / THEY WILL
  BLOCK IT" clean; f1560 "SURVIVE OR / DIE IN CONGRESS?" clean; final
  frame f1631 NOT FINANCIAL ADVICE board big and NOT covered by the bull
  (bull far left, small) — mandatory check PASS. FINAL.
