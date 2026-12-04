# TDN v42 — Papua Riots: 62 Dead, One Lie

Story: Riots across Indonesian Papua, 1–4 Dec 2026. Police (spokesman Johnny
Eddizon Isir, Jayapura presser Fri 4 Dec, 13:50 WIT) report 62 dead, 69
injured (54 civilians, 2 TNI, 13 police), 11,111 displaced (8,722 in Wamena),
39 dead in Wamena alone. Spark: 1 Dec pro-independence student march in
Kendari, Sulawesi (1961 declaration anniversary); clash with police; that
night a mob stormed the Papuan student dormitory and set it alight — 1
student killed, dozens hurt. A false rumour that 18 students were killed
spread on social media and fuelled riots in Wamena, Jayapura, Sorong, Timika
and Nduga. President Prabowo ordered security forces to restore calm,
protect civilians, and investigate every killing, arson, and the false
reports. Figures are the police count throughout ("police say"); no
independent count exists yet (noted in coverage). Tone: sober, no graphic
violence depicted — boards, map, shelter scenes only.

Verification: every core claim in >= 2 independent sources — Reuters
(4 Dec 2026, "At least 62 killed in Indonesia's Papua riots, police says");
The Guardian (via vocemundi, 4 Dec); jawawa.id (4 Dec, police presser
detail: 62/69/11,111, Wamena 39); Wikipedia "2026 Papua riots"; Jakarta
Post (Prabowo orders, 3 Dec); Antara via newsy-today (cities). Excluded:
Amnesty's earlier 38-dead figure (superseded by the 4 Dec police count);
the breakdown of the 62 dead by identity (not published); who attacked the
dormitory (unidentified per reports). Verified 5 Dec 2026.

Script: 193 words, Helio avocado_v2:MAI_03 at speed 110, raw 79.72 s,
trimmed 71.08 s (35 cuts). Alignment 193/193: forced alignment on the raw
audio (pocketsphinx, .venv-align) then mapped to trimmed times via cuts.json
— the trimmed-audio align dropped the final word "Papua", the raw align
caught all 193; mapped last word ends 71.08 s, max inter-word gap 0.229 s.
spoken.json overrides: hyphenated numbers, Kendari/Wamena/Jayapura/Sorong/
Timika/Papuan/non-Papuan/Prabowo (dictionary respellings).
Mix: -15.6 LUFS integrated, TP -1.4 dBTP, 17 SFX events (mix_sfx.py --lufs -15).
Cuts: [0, 6.75, 22.70, 31.19, 44.95, 52.79, 71.08] — 2135 frames @30fps.
Composition: TdnV42, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Papua Riots: 62 Dead, One Lie"
Kit: ~/workspace/the-daily-toon-news/forty-second-video/ (pending — home
filesystem quota-blocked at premake time; kit staged in /var/tmp, move in
once quota clears). Production only — the 04:00 session releases.

Stills QA:
- Round 1 — run 47389014474 (frames 15/270/750/1150/1420/1900/2100): hook board + sign clean; S3 phone clean; S4 city panel + 39 DEAD board clean; S6 closing board + brand sign clean. Defects: S2 Morning Star flag clipped at the left edge (pole x -6.3); S4 bar numbers 62/69 drawn on the bar ends, low contrast / half-obscured; S5 shelter building too dark, blends into the wall; S6 desk a big white slab dominating the frame.
- Fix commit (next): flag pole -6.3 -> -5.8, flag centre -5.55 -> -5.05; S4 bars shortened (x1 W-40 -> W-120), numbers right-aligned white at W-40; S5 floor/wall/building lightened (#12201a/#16281e/#2e3a2c -> #1a2e22/#223626/#4a5a44) + lighter roof strip; S6 desk w 5.2 -> 4.4, top #7a8698.
- Round 2 — run 47391090197 (frames 15/270/750/1150/1420/1900/2100): PASS. Flag fully in frame; bar numbers 62/69 clean white right-aligned; shelter reads (lighter building + roof strip); desk grey-blue and narrower. No further defects.
Final render: run 47392623981 — SUCCESS (1h12m13s). MP4 verified: 1080x1920, 30 fps, 71.17 s, 22,461,084 bytes, -15.6 LUFS / -4.43 dBTP. Frame grabs: hook (0.5 s) 62 DEAD clean; closing (70.5 s) brand sign clean. DEFECT found in mid grab (30 s): the rumour phone covers the middle of the "THE LIE TRAVELLED / FASTER THAN FACTS" board (27.5-31.19 s) — board text unreadable in that window; stamp NOT TRUE still readable. Fix: hide phone + dots at t>=27.5, board y 10.2 -> 9.4. Stills round 3 — run 47406960749: PASS (see below). Final render round 2: run 47408523153 — SUCCESS (1h37m44s). MP4: 1080x1920, 30 fps, 71.17 s (2135 frames), 22,175,378 bytes (21.1 MiB), -15.6 LUFS integrated / -4.43 dBTP. Frame grabs from the final MP4: hook (0.5 s) "62 DEAD" clean; mid (30 s) "THE LIE TRAVELLED / FASTER THAN FACTS" fully readable, NOT TRUE stamp clear; closing (70.5 s) brand board clean. MP4 swapped into the kit folder, replacing v1. Kit SELESAI.
- Round 3 — run 47406960749 (frames 15/270/750/900/1150/1420/1900/2100): PASS. Frame 900 (30 s): phone + dots gone, "THE LIE TRAVELLED / FASTER THAN FACTS" fully readable, NOT TRUE stamp clear above it.
NOTE: the v1 MP4 (run 47392623981) sat in the kit folder as the on-time fallback for the 04:00 session; the fixed file replaced it at ~05:06 WITA, after the 04:00 slot.

NOTE — environment: /home/hatch writes failed with "Disk quota exceeded"
from ~17:06 UTC 4 Dec (btrfs subvolume quota; 45G free filesystem-wide).
All work done in /var/tmp (clone --shared from the local repo, branch
prod/premake-1205-tdn42). The ~/workspace kit folder + goal detail file
could NOT be created; they must be moved in from /var/tmp/tdn42-kit/
after the quota clears. Nothing was deleted to work around the quota.
