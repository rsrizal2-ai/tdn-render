# FB REEL #29 — Three Life Sentences. Justice for Abby Choi.

Story: On 4 Dec 2026 a Hong Kong High Court jury convicted Abby Choi's
ex-husband Alex Kwong (32), his father Kwong Kau (69) and his brother
Anthony Kwong (35) of her murder; Deputy High Court Judge Brian Keith
sentenced all three to mandatory life imprisonment, calling the killing
"not just murder, it is slaughter" and naming Kwong Kau the driving
force behind the plot. Trial lasted more than 51 days; eight-person jury:
unanimous for the father and brother, 7-1 for the ex-husband. Choi, 28,
a model and influencer, was killed in February 2023; the killing left
four children without a mother. FRAMING: justice/process news ONLY —
no depiction of the act, no graphic detail, no weapons, no victim
identification beyond her public identity.

Verification: every core claim in >= 2 independent sources — Reuters
(4 Dec 2026, via BusinessWorld/KRRO syndication: three found guilty,
life sentences, RTHK reporting; property-feud motive per prosecution);
AP (4 Dec 2026, via Reflector: jury found guilty Friday, life in prison,
judge's "four children without a mother, a family destroyed and Hong
Kong in shock"); The Times (4 Dec 2026: 7-1 / unanimous verdicts,
Kwong Kau main instigator, mandatory life terms, concurrent burial
terms); Dim Sum Daily court reporting (4 Dec 2026: 51+ day trial,
eight-member jury, verdict splits, concurrent terms 7y / 5y6m / 3y9m,
judge's "not just murder, it is slaughter" + condolences). Excluded:
the prosecution's alleged hammer detail and any dismemberment detail
(graphic — never in script); the concurrent burial terms (word budget);
Jenny Li / Lam Shun / Irene Pun side cases (not needed).

Script: 133 words, Helio avocado_v2:MAI_03 speed 110, trimmed 46.375 s,
133/133 aligned (spoken overrides: twenty-eight -> "twenty eight",
twenty-three -> "twenty three", fifty-one -> "fifty one",
eight-person -> "eight person", ex-husband -> "ex husband",
father-in-law -> "father in law", influencer -> "influence her").
Mix: -15.8 LUFS integrated, TP -1.5 dBTP, 16 SFX events (mix_sfx.py --lufs -15).
Composition: FbV29, 1394 frames. CUTS = [0, 2.79, 8.89, 14.81, 24.52, 32.18, 36.02, 46.375].
Title: "Three Life Sentences. Justice for Abby Choi."
Kit: ~/workspace/the-daily-toon-news/fb-29-video/ (STAGED in /tmp/tdn-fb29-kit
pending home disk-quota fix — see detail file).
Production only — the FB 10:00 session releases (parent).

Production notes (5 Dec 2026, kit agent):
- Home disk quota EXCEEDED: no writes possible under /home/hatch
  (verified: even `echo test > ~/.quota-test-home.txt` fails EDQUOT).
  All production done in a blobless partial clone at /tmp/tdn-fb29
  (branch prod/premake-1205-fb29, base bfefb3b = prod/premake-1204-fb26 tip).
  Shared checkout ~/workspace/tdn-render is on sibling branch
  prod/premake-1205-fb27 and was NOT touched; its working-tree Root.tsx
  (with TdnV37/MarketWireV20 refs) is preserved at
  /tmp/Root-with-tdn37-mw20.tsx. This branch's Root.tsx = HEAD bfefb3b +
  FbV29 registration ONLY.
- Kit folder + detail file cannot be written to ~/workspace until the
  quota is freed; staged under /tmp/tdn-fb29-kit/ instead.

Stills QA: round 1 run 47387748251 — defects found: S2/S3/S5 side
figures cropped at horizontal frame edges (reporter x 5.8, defendants
-6.4, juror -7.8), S2 judge too small/dark behind the bench. Hook
board verified in-frame via visual grounding (y 13-23.5%); S4/S6/S7 +
brand sign PASS in round 1. Fixed: figures pulled in from edges,
judge h up + closer, S2 wall brightened, S1 steps shifted. Round 2 run
47389770661 PASS — all 12 frames verified: hook board clean, S2 dock
trio + judge + reporter fully in frame, S3 side figures complete,
S4 jury + dock complete, S5 judge close-up + board clean, S6 candles +
board clean, S7 boards + brand sign THE DAILY TOON NEWS fully visible,
clear of the crane.
Final render: run 47390860283 SUCCESS (55m), MP4 downloaded + verified
5 Dec 2026: 1080x1920, 30 fps, 46.53 s, 14.3 MB, -15.7 LUFS (ebur128).
Frame grabs from the final MP4: hook board clean, mid board "NOT JUST
MURDER / IT IS SLAUGHTER" clean, closing brand sign fully visible,
clear of the crane. Kit placed at
~/workspace/the-daily-toon-news/fb-29-video/.
