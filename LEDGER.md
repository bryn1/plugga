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
questions as max"**: a run now shows at most `quizLimit = 20` questions or ends when its bank is
exhausted (all three banks hold 6 questions, so on these pages the set ends at 6), keeps score (the
first correction per question counts), shows a result panel (`role="status"`, "Du fick X av Y rätt!")
and offers the owner-worded "Försök igen" restart, which replays the SAME set in the SAME order — no
re-shuffle on these pages. Run state and the restart live in `assets/core/` (`quizRunState.js`,
`restartQuiz.js`).
Tryck's restart **re-shuffles** the same ten questions. Owner ruling, verbatim:
**"Change nothing — the re-shuffle is intentional"** — so position-memorisation is the point, and the
behaviour is annotated in `assets/pages/tryck/restartQuiz.js`. Nobody may "fix" it toward the fixed-order
restarts that Universum and Ljus use; those are correct for those pages and wrong for this one.

## Open questions for the owner (no work authorised)
1. Universum: add a plain-text word list alongside the diagrams?
2. ~~The maths trio's quiz has no ending.~~ CLOSED by the owner (MC 13087): "1 rec 2. Do 20
   questions as max" — built as described in the Quiz-behaviour section above.
3. Four portal files remain >600 lines **as markup** (Universum, Tryck, Ljud, Rörelse & Kraft) with the
   labelled reason comment. Content stays verbatim; widening the exception needs a new ruling.

## Card trail (this project, Mission Control parent 12995)
13042 13044 13048 13049 13051 13053 13054 13056 13064 13065 13066 13069 13070 13071 13073
13074 13075 13076 13077 13078 13079 13080 13083 — all knut-verified. 13087 (quiz ending) lands
with the commit that appends this line; knut verifies it at close.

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
