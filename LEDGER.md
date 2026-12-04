# LEDGER — plugga

Owner's study portals, published at `https://sibbamala.com/plugga/…`. Repo public; owner content is
published **verbatim** except where he rules otherwise. Paths lowercase ASCII. This file is the only
project ledger; it moves with every commit that closes a card.

## Goal
Nine subject portals (Fysik 6, Matematik 3) on one shared design system, restyled from generated
artwork, kept behaviourally frozen while the code is cleaned. Owner scope ruling on the refactor,
verbatim: **"Full split. 1 file =1 function"**.

## Acceptance (with evidence level, 2026-12-04)
- Frontend restyle across hub + subject pages + nine portals — **VERIFIED** (live, screenshots read back)
- Palette provably derived from the generated artwork, zero hard-coded hexes in the extractor — **VERIFIED** (grep)
- One shared CSS, zero duplicated rules (83 → 27 rules, 55 duplicates → 0) — **VERIFIED** (measured)
- Dark-panel contrast readable, 0 text nodes below WCAG on all twelve views — **VERIFIED** (instrument, all panels opened)
- No year-level labels anywhere, including index pages — **VERIFIED** (grep)
- Full modular split of all nine portals: 11 678 → 5 681 page lines, 176 one-function files + shared
  `assets/core/` quiz pair — **VERIFIED** (landed, mirrored)
- Behaviour unchanged by the split: 10 406 replayed student actions on the published site, transcripts
  byte-identical to pre-split baselines, zero uncovered functions, zero violations — **TESTED**
  (`tools/parity-harness.mjs`, seeded RNG + synthetic clock; planted-bad RED shown per portal)
- Docs (this ledger, `DESIGN.md`, `docs/`) consistent with the product — **INFERRED** for `README.md`
  wording beyond the split; nothing contradicted
- Universum word list behind a toggle, 20 owner-approved sentences verbatim, searchable while collapsed
  — **VERIFIED** (live: find-in-page hits panel-only sentences with the panel closed)
- Maths quizzes now end: ≤20 questions or bank exhausted, score, result panel, "Försök igen" replaying
  the same series — **TESTED** (live, driven through the real buttons on all three pages; cap observed
  binding at exactly 20 on Skala; one question the driver answered wrongly scored 4 of 5 rather than
  inflating to 5 of 5, so the score is measured and one-point-per-question-per-run holds)

## Method note (why the parity claim is worth anything)
The portals draw on `Math.random` (quizzes, shuffled cards) and the Tailwind CDN draws on it 36–42×
per load, so naive replay diverged. The harness aborts the CDN in the test browser, stubs its global,
seeds one stream (mulberry32) via an awaited `addInitScript`, and steps a synthetic clock for the four
animated portals. Determinism was proven before any baseline was trusted: same seed twice byte-identical,
different seed differs, and a planted wrong answer-checker turns the gate RED. Never shipped into a page.

## Quiz behaviour, settled 2026-12-04 (was: an open question)
Driven to their real ends, **all six endable quizzes and all four exam panels already ship a visible
restart**; there is no dead end anywhere. The maths trio (Bråk, Skala, Vinklar) ran an **endless** random
question generator — that ended with the owner's MC 13087 ruling, verbatim: **"1 rec 2. Do 20
questions as max"**: a run stops at `quizLimit = 20` questions **or** when every question in its bank
has been shown, whichever happens first, keeps score (the first correction per question counts), shows
a result panel (`role="status"`, "Du fick X av Y rätt!") and offers the owner-worded "Försök igen"
restart, which replays the SAME series in the SAME order — no re-shuffle on these pages. Run state and
the restart live in `assets/core/` (`quizRunState.js`, `restartQuiz.js`).
**A run is longer than the supply, and the cap is what usually binds.** Each bank held 6 questions until
MC 13107 added the 24 the owner approved (8 per portal → **14 each**). The generator draws randomly until
every question has been *seen*, so a run repeats on the way. Measured live with the 6-question banks on
2026-12-04: Bråk ended after **12** questions (6 unique, 6 av 6), Vinklar after **9** (6 unique), Skala
after **exactly 20** — the page where the owner's cap, not the supply, was binding. After the expansion,
driven runs end at **the cap on all three**: 20 questions shown, 12 / 11 / 13 distinct, scores
12 av 12 / 11 av 11 / 13 av 13. "20 as max" is a ceiling that actually binds, not a target the banks are
padded to: nothing is invented, and a run stops at 20 even while unseen questions remain.
Tryck's restart **re-shuffles** the same ten questions. Owner ruling, verbatim:
**"Change nothing — the re-shuffle is intentional"** — so position-memorisation is the point, and the
behaviour is annotated in `assets/pages/tryck/restartQuiz.js`. Nobody may "fix" it toward the fixed-order
restarts that Universum and Ljus use; those are correct for those pages and wrong for this one.

## Universum word list, live 2026-12-04 (MC 13090)
Owner rulings, verbatim: **"1 rec"** (the list) and **"Behind a Visa textlista toggle (Recommended)"**
(placement). 20 terms, every sentence shipped **byte-for-byte as the owner approved it** (per-row sha256,
file-level and in the rendered DOM), draft source citations stripped so nothing reaches a student. The
list **collapses by squeezing height, not by switching off**, which is the property the card existed
for: with the panel closed, Chromium's own find-in-page engine finds panel-only sentences and the panel
holds 2 495 characters of inner text in a 1-pixel box — verified on production, not just in the build.
`assets/pages/universum/toggleTextlista.js` (11 lines), `aria-expanded` + resolving `aria-controls`,
0 console errors, contrast green on all 12 views (definitions ≥7.0, terms ≥7.95).

## Open questions for the owner (no work authorised)
1. ~~Universum: add a plain-text word list?~~ CLOSED and shipped (MC 13089 draft, MC 13090 build).
2. ~~The maths trio's quiz has no ending.~~ CLOSED by the owner (MC 13087): "1 rec 2. Do 20
   questions as max" — built as described in the Quiz-behaviour section above.
3. ~~Question banks are small.~~ CLOSED (MC 13107): the owner approved 24 drafted questions verbatim
   ("Add all 24 (Recommended)") — each bank now holds 14. Draft, checker and the orchestrator's own
   arithmetic pass are in `.audits/20261204-1938-quiz-bank-draft/`.
4. Four portal files remain >600 lines **as markup** (Universum, Tryck, Ljud, Rörelse & Kraft) with the
   labelled reason comment. Content stays verbatim; widening the exception needs a new ruling.

## Card trail (this project, Mission Control parent 12995)
13042 13044 13048 13049 13051 13053 13054 13056 13064 13065 13066 13069 13070 13071 13073
13074 13075 13076 13077 13078 13079 13080 13083 13087 13089 13090 13103 13107 — all knut-verified. (13086 was
cancelled by the orchestrator: its fourth DoD row asserted a zero count on a token its own row
contained, so no artifact could satisfy it — refilled as 13089 with the pattern rewritten.)

## Baselines for the NEXT refactor (read this before re-running the harness)
`.audits/20261204-0221-split-stage0/baselines/` is the **pre-split**
reference and is now intentionally WRONG for the three maths portals: those transcripts predate the quiz
ending, so they diverge at the terminal state by design. The current reference for Bråk, Skala and
Vinklar is `.audits/20261204-2150-post-bank-baselines/` (seeded, live, captured after MC 13107 landed;
the earlier `20261204-1733-post-quiz-baselines/` is SUPERSEDED — the bank size feeds the draw order, so its
transcripts diverge by design, not by defect; 0 uncovered, 0 violations in both). The six Fysik portals are unchanged by MC 13087 and still match the
stage-0 baselines.

## Reproducing the verification
```
python3 ~/agent-town/infra/vm106/repo-visibility-hosting/validate-hosting.py /home/claudecode/plugga
node tools/parity-harness.mjs --url https://sibbamala.com/plugga/fysik/tryck/ --slug tryck --seed 13056
node tools/contrast-audit.mjs            # opens every tab/collapsible before measuring
python3 tools/extract-palette.py         # prints the ramp the CSS actually carries
```
Baselines: `.audits/20261204-0221-split-stage0/baselines/`. `.audits/` is gitignored evidence, never
product surface; `hosting.yaml` is the publish contract and stays byte-identical unless the owner
changes it.
