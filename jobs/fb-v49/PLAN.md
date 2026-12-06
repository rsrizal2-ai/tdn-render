# FB #49 — PLAN (FB 10:00 slot, premake 7 Dec 2026)

**Story:** British businessmen Ryan Cornelius, 72, and his business partner
Charles Ridley were freed after 18 years detained in Dubai and returned to
the UK on Saturday 5 Dec 2026. Cornelius was arrested at Dubai airport in
May 2008 while changing planes on his way home to Bahrain; both were jailed
over fraud linked to a $501 million loan from Dubai Islamic Bank (£372m per
BBC). They received 10-year sentences in 2011, completed them in 2018 —
but instead of walking free, their detention was extended by 20 more years
over alleged unpaid debt. The UN Working Group on Arbitrary Detention ruled
the detention arbitrary in 2022 and called for release. The breakthrough
came after personal interventions by Foreign Secretary Ed Miliband and
special envoy Alistair Burt. Cornelius landed at Heathrow at 8.20pm on
Saturday and was reunited with his wife Heather — first Christmas with his
family in 18 years.
**Why it qualifies:** a single extreme number (18 years) as the hook; a
twist in the middle (sentence done, then +20 years); a UN ruling; a
diplomatic payoff and a warm Christmas-home ending; an open question (was
18 years justice?).
**Verification (7 Dec 2026):** PA via Glasgow Times (18 years, 2008 fraud
allegations, 10-year sentences done 2018, +20-year extension, Miliband +
Burt interventions, Heathrow Saturday evening, first Christmas in 18
years); The Times (2008 arrest, $501m DIB loan, 10-year sentences 2011,
extension 2018, UN 2022 arbitrary ruling, Heathrow Saturday); LADbible
citing BBC / The Independent (£372m loan, UAE Embassy statement, brother-
in-law on son growing up without his dad); ITV/Energy Radio (landed
Heathrow 8.20pm Sat 5 Dec, wife Heather waiting); FCDO spokesperson
confirmed both men's return. Sober tone throughout — a wrongful-detention
story; no jokes, no comedic framing.
**Not today's other stories:** different from all other 7 Dec kits
(checked against marker + log).

**Script:** 140 words, 47.62 s aligned (140/140), voiceover avocado_v2:MAI_03 @110.
spoken.json overrides (all real-word fragments): Miliband → "millie band",
seventy-two → "seventy two". NOTE: the shared skill engine/public was
found holding ANOTHER agent's script.json (Reko Diq mine siege) — my own
script.json was written by hand from my script tokens (minus the two
em-dash tokens) so it aligns 1:1 with words.json; words.json + voice.wav
were copied from my own job workdir into jobs/fb-v49/public/.
**Scenes (7):** S1 hook board 18 YEARS / IN A DUBAI PRISON over a prison
cell, Ryan + Charles behind bars · S2 MAY 2008 / ARRESTED AT DUBAI AIRPORT,
Ryan between two officers with suitcases · S3 $501M LOAN / DUBAI ISLAMIC
BANK, desk + paper stacks, banker pointing · S4 10 YEARS SERVED /
SENTENCE DONE — 2018 → +20 MORE YEARS / INSTEAD OF FREEDOM, cell again ·
S5 UN: ARBITRARY / DETENTION, UN-blue room with flags, diplomat pointing ·
S6 DIPLOMACY WON → LANDED AT HEATHROW / SATURDAY 5 DECEMBER, arrivals
hall, Ryan + Charles walk to Heather · S7 FIRST CHRISTMAS · HOME IN 18
YEARS sign over a Christmas tree + family → brand sign THE DAILY TOON
NEWS high at y=8.2.
**CUTS:** [0, 6.64, 11.25, 19.06, 27.54, 31.74, 40.34, 47.62] — from
words.json sentence starts.
**SFX:** 12 sparse events; mix normalised −15 LUFS.
**Release slot:** FB 10:00 (batch 7 Dec 2026, FB Page The Daily Toon News only).

**Stills QA:** run 47686756927 (round 1, 16 frames) — all read; defects: (1)
S1/S4 cell persons heads-only (dark bodies lost on near-black floor); (2)
S3 banker heads-only behind the desk (only his head showed); (3) S5 UN
flags clipped at the frame edges (poles at x=±8.4); (4) S7 Christmas tree
overlapped Heather (tree centred behind her) and the closing sign text
"FIRST CHRISTMAS · HOME IN 18 YEARS" (36 chars) rendered small. Fixed:
cell floors lightened (S1 #333a4a/#262b38, S4 #332a4a/#262038), cell
persons moved to z=-2.8; banker moved out from behind the desk to
[5.8, 0, -2.8] pointing, Ryan/Charles to z=-2.8; flags to x=±6.8 with the
flag box centred on the pole; S2 officers pulled in to ±4.9; tree moved to
the side and closing sign shortened to "FIRST CHRISTMAS AT HOME". Run
47688367445 (round 2, 8 frames) — S1/S3/S4/S5 all PASS, but the tree at
x=-7.6 was clipped out of frame (only a sliver at the left edge). Fixed:
tree to x=-6.2 and tiers shrunk ~15%. Run 47689593987 (round 3, frames
1260/1380/1420) — PASS: tree fully visible with star, closing sign and
brand sign both readable. Minor cosmetic (accepted): Ryan stands in front
of the tree's lower tier; the tree reads as a flat green cone silhouette.
**Render:** run 47690308671 — SUCCESS (~57 min; created 03:15 WITA, done
04:12 WITA). MP4 verified locally: 1080x1920, 30 fps, 47.74 s, 17.8 MB,
−15.67 LUFS integrated, −4.53 dBTP. MP4 frame grabs (0.5s hook / 23.5s
mid / 46.5s closing) all PASS — hook board "18 YEARS / IN A DUBAI
PRISON" big and clear, mid board "+20 MORE YEARS / INSTEAD OF FREEDOM"
readable, brand sign high and clear. Minor cosmetic (accepted): the
Christmas tree reads as a flat green cone silhouette and Ryan stands in
front of its lower tier.
