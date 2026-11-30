# TDN v27 — Russia Is Freezing Ukraine in the Dark

Story: Overnight 30 Nov 2026 Russia struck Ukrainian energy facilities in six
regions, hitting high-voltage substations; outages in nine regions. About
600,000+ people in Dnipropetrovsk region lost power, ~250,000 more in Kharkiv
— roughly 850,000 combined. Ukraine's deputy energy minister said Russia
targeted the energy and oil-and-gas sectors 79 times in the past week alone.
Scheduled hourly power cuts are in effect across most of the country. An
overnight attack on Zaporizhzhia injured at least 9 people, including 2
children. Russia's defence ministry said it will continue strikes on fuel and
energy infrastructure it claims aids the Ukrainian military — attributed in
the script, not stated as fact.

Verification: every core claim in >= 2 independent sources — Reuters (30 Nov
2026), Al Jazeera (30 Nov 2026). Verified 1 Dec 2026. Casualty figures differ
slightly by outlet (9 vs 10 injured in Zaporizhzhia) — script uses "at least
nine". No real person is depicted.

Script: 200 words, Helio avocado_v2:MAI_03, raw 117.36 s (second TTS run came
back slow with a long trailing non-speech tail; trimmed wav truncated at
64.5 s after the last word ends at 63.74 s), trimmed 64.5 s.
Alignment 200/200 (pocketsphinx, .venv-align; spoken.json overrides:
Dnipropetrovsk, Kharkiv, Zaporizhzhia, seventy-nine, high-voltage,
substations). Mix: -15.6 LUFS integrated, TP -1.7 dBTP, 14 SFX events
(mix_sfx.py --lufs -15).
Cuts: [0, 12.85, 26.54, 38.53, 47.12, 53.42, 64.5] — 1938 frames @30fps.
Composition: TdnV27, 720x1280, render scale 1.5, gl swangle, concurrency 3.
Title: "Russia Is Freezing Ukraine in the Dark — 850,000 People Lose Power in One Night"
Kit: ~/workspace/the-daily-toon-news/twenty-seventh-video/
Production only — the 10:00 session releases.
