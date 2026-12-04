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

Stills QA: (runs recorded here as they happen)
Final render: (run id recorded here)

NOTE — environment: /home/hatch writes failed with "Disk quota exceeded"
from ~17:06 UTC 4 Dec (btrfs subvolume quota; 45G free filesystem-wide).
All work done in /var/tmp (clone --shared from the local repo, branch
prod/premake-1205-tdn42). The ~/workspace kit folder + goal detail file
could NOT be created; they must be moved in from /var/tmp/tdn42-kit/
after the quota clears. Nothing was deleted to work around the quota.
