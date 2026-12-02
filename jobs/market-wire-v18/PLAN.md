# Market Wire v18 — Nvidia Is Down. The CEO's Own Words Did It

Story: Nvidia slid about 3% in early trading Wed 2 Dec 2026 after CEO
Jensen Huang's closed-door House Foreign Affairs hearing (nearly 12
hours). Lawmakers said he answered "I do not recall" again and again;
Rep. Brian Mast called it "willful blindness". Rep. Gregory Meeks said
Huang admitted under oath that some Nvidia chips had been diverted to
China. Huang's prepared remarks: he complied with all export laws and
gave Alice Huang no confidential information. Alice Huang is a data-centre
executive US intelligence reportedly suspects of working for China.
Nasdaq-100 futures slid ~0.7%; the 10-year Treasury yield sat near 5.06%
(from 4.93%). Huang testifies in public before the Senate Banking
Committee on Thu 3 Dec, 10 a.m. ET.

Verification: Barron's 2 Dec 2026 (-3.2% to $151.40; Tue close $156.67,
+2.7%); Investors.com 2 Dec 2026 (fell more than 3% to $150.93); etf.net
2 Dec 2026 (Bloomberg: Nasdaq-100 futures -0.7%); Investopedia 2 Dec 2026
(10Y 5.052%); Stocktwits (DOJ subpoena, Nvidia a witness). Verified
3 Dec 2026. No price prediction; NFA board closes the reel.

Script: 165 words, Helio avocado_v2:MAI_03 speed 110, raw 63.58 s, trimmed
58.18 s. Alignment 165/165 (pocketsphinx, .venv-align; spoken.json
override: wilful -> willful).
Mix: -15.8 LUFS integrated, TP -1.3 dBTP, 13 SFX events (mix_sfx.py
--lufs -15).
Cuts: [0, 8.16, 25.67, 38.59, 50.28, 55.69, 58.18] — 1748 frames @30fps.
Composition: MarketWireV18, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Nvidia Is Down. The CEO's Own Words Did It"
Kit: ~/workspace/market-wire/eighteenth-reel/
Production only — the 10:00 session releases. NFA final-frame check mandatory.

## Final render (run 46934994585, triggered 3 Dec 2026 ~01:54 WITA)
- Stills QA round 1: PASS (run 46934586063). Note: stills frames 840/1590 landed just before their boards appeared (timing misses); verify "CHIPS DIVERTED TO CHINA" and "WHAT ELSE DID HE FORGET?" boards from final MP4 grabs.
- Pending.

## Final MP4 check — render 1 (run 46934994585, completed/success)
- Specs: 1080x1920, 30 fps, H.264, 58.27 s, 14.16 MB; loudnorm -15.77 LUFS / -4.39 dBTP.
- Frame grabs verified: "CHIPS DIVERTED TO CHINA" board (30 s) ✓, "WHAT ELSE DID HE FORGET?" board (53.5 s) ✓, NFA final frame big + NOT covered by the bull ✓.
- DEFECT found in hook: the "2 DEC 2026 · BARRON'S" overlay chip (top:260, t 0.4–2.3) overlaps the hook board's "-3%" line during t 1.0–2.3. Stills frame 90 (t=3.0 s) missed it because the chip is gone by then.
- FIX: moved the chip to top:460 (below the board; board bottom ≈427 even at back-ease overshoot). Re-running stills round 2 (frame 60 = t 2.0 s, the exact overlap moment) to verify, then re-rendering.

## Stills QA — round 2 (run 46941707574, completed/success)
- NOTE: round 2 stills used the old frame list [90,390,840,1260,1590,1710] — frame 60 (t=2.0 s, the chip/board overlap moment) was NOT captured, so the fix is still unverified.
- Added frame 60 to job.json stills frames; round 3 will capture it.

## Stills QA — round 3 (run 46942946134, completed/success)
- Frame 60 (t=2.0 s, the exact overlap moment): hook board "-3% / NVIDIA DOWN" fully visible AND the "2 DEC 2026 · BARRON'S" chip sits cleanly BELOW the board with clear separation. FIX VERIFIED — PASS.
- Triggering final re-render (render 2).

## Final render 2 (run 46943609595, triggered 3 Dec 2026 ~02:45 WITA)
- Stills QA round 3 PASS (run 46942946134) — chip fix verified.
- Pending.

## Final MP4 check — render 2 (run 46943609595, completed/success)
- Specs: 1080x1920, 30 fps, H.264, 58.33 s, 14.18 MB; loudnorm -15.77 LUFS / -4.39 dBTP.
- Frame grabs verified: hook at 2.0 s — "-3% / NVIDIA DOWN" fully readable, "2 DEC 2026 · BARRON'S" chip cleanly BELOW the board (fix confirmed in the final render) ✓; "CHIPS DIVERTED TO CHINA" (30 s) ✓; market tiles NVDA $151 ▼ -3% / TUESDAY $156.67 ▲ +2.7% (42 s) ✓; NFA final frame (57.5 s) big + NOT covered by the bull ✓ (mandatory check passed).
- Kit assembled in ~/workspace/market-wire/eighteenth-reel/ (MP4 + SRTs + metadata + story.md). Status file: premade-2026-12-03-mw18.md — SELESAI.
- Render 1 (run 46934994585) was REJECTED (hook chip overlap) and is NOT in the kit folder.
