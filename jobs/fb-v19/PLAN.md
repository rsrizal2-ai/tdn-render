# FB REEL #19 — Fifteen Missing in the Dark

Story: Early on Wednesday 2 Dec 2026 the bulk carrier Darya-ye Morvarid
(Pearl of the Sea) capsized at anchor off the Iranian port of Anzali, on the
Caspian Sea, at about 2:30 a.m. local time. She was carrying 2,800 tonnes of
corn from Russia. A storm was raging, and the preliminary cause is the storm
plus technical problems on board. Fifteen crew were first reported missing;
the picture then changed — three sailors were pulled from the water alive,
while ten seafarers and one rescue worker are still missing (13 aboard in
total, per the later update). The search goes on. Distinct from all previous
TDN/FB/MW stories.

Verification: every core claim in >= 2 independent sources — Reuters (2 Dec,
via MarineLink/Northland News Radio: 2,800 metric tons of Russian corn,
capsized ~2:30 a.m. local, 15 initially reported missing, storm + technical
problems, Fars citing Gilan Ports and Maritime Organisation head); Xinhua
(2 Dec: same core, "bulk carrier", 2,800 tonnes, preliminary causes storm +
technical problems); Safety4Sea citing Reuters/Iranian state TV (updated
figures: 13 crew aboard, 3 rescued, 10 seafarers + 1 rescue worker missing;
same 2,800 tonnes, same 2:30 a.m. capsizing). The script uses the initial
"fifteen reported missing" framing AND the updated rescue figures, so both
reports are honoured. Excluded: the separate Strait of Hormuz tanker-mine
incident reported the same day (different event, not in the script); any
claim about the crew's nationalities (not reported).

Script: 122 words, Helio avocado_v2:MAI_03 speed 110, trimmed 40.72 s,
122/122 aligned (spoken overrides: Darya-ye -> "daria yay", Morvarid ->
"mor reed", Anzali -> "an sally" — pocketsphinx dictionary respellings).
Mix: -15.7 LUFS integrated, TP -1.4 dBTP, 13 SFX events (mix_sfx.py --lufs -15).
Composition: FbV19, 1224 frames. CUTS = [0, 4.22, 11.46, 18.59, 25.24, 29.74, 34.92, 40.71].
Title: "Fifteen Missing in the Dark"
Kit: ~/workspace/the-daily-toon-news/fb-19-video/
Production only — the FB 20:00 session releases (parent).

Stills QA: passed after 2 rounds (runs 46933894096, 46934177222; round 2 fixed
the harbour clock hands to 2:30, the rescue cabin behind the sailors, the S7
tally board clear of the wall, and the S1 sailors in frame — all verified on
round-2 stills).
Final render: run 46934745371 SUCCESS — fb-19-anzali-ship-sinks.mp4,
1080x1920, 30 fps, 1224 frames, 40.85 s, 16.2 MB, -15.7 LUFS / -4.5 dBTP,
ffprobe-verified; hook/mid/closing frames checked.
Minor deviation: S1 sailors stand partly behind the listing ship (hull depth
in front of them) — same accepted class as FB #2/#3's half-hidden-figure notes.
