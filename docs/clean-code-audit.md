# Clean-code audit + modular-split plan — plugga portals

MC 13056 · read-only audit (no product code changed by this card) · measured 2026-12-03 against
HEAD `745fbb6` (working tree identical to HEAD for all measured files).

Owner ruling (verbatim, basis for the plan below): asked whether a clean-code refactor was needed
and given three scopes with the middle one recommended, he chose **"Audit + full modular split"** —
every portal split into separate markup / style / script files with a shared core.

# CONFIDENCE: 0.80
# VERDICT: FIX

FIX = the repo needs remediation and the chosen split is the right shape to execute (sequenced
behind MC 13055); no finding says the split itself is wrong, and the dissent section is honest
about what the split does not buy. Confidence is 0.80, not higher, because two sibling cards
(MC 13054/13055) are landing under this plan and every number here re-measures the post-13055
world only after that card lands.

---

## 1. Measured findings, ranked P0–P4

All rows below were re-run in this session on `745fbb6`; parses are quoted so knut can replay
them. **No P0 and no P1 finding exists**: no dead function was found (every `function NAME(` on
every portal is referenced at least once beyond its definition — regex
`(?<![\w$.])NAME(?![\w$])` over the full page, 0 uncalled across all 167 defs), and no interaction
logic contradicts its UI. Everything below is quality/perf/contract debt.

### P2 findings

**P2-1 — Every portal busts the fleet's line ceilings.**
`wc -l`: atomfysik 1175, ljud 1405, ljus 2034, rorelse-och-kraft 1702, tryck 1749, universum 977,
brak1 945, skala 1027, vinklar1 926 — **9/9 over the 400-line ceiling and past the 600-line hard
gate**. The index layer is clean (index.html 104, fysik/ 186, matte/ 129). Cause is structural:
each portal is one file with inline `<style>` + 1–2 inline `<script>` blocks (inline JS alone:
18 478–62 709 B, 342–1 213 lines per portal).

**P2-2 — The Inter font is downloaded and never rendered on all nine portals.**
`grep -c 'family=Inter' fysik/*/index.html matte/*/index.html` → 1 on every portal (render-blocking
Google-Fonts `<link>` in `<head>`); seven portals additionally carry an inline
`body { font-family: 'Inter', sans-serif }` rule. Both are **dead**: `assets/portal.css:25` pins
`body { font-family: var(--font-body) !important }` and `--font-body` is Nunito
(`assets/plugga.css:56`), which each page also loads. So nine pages ship a third-party stylesheet +
font download that cannot affect a single glyph — measurable page-weight cost on school
connections, plus a standing contradiction of DESIGN.md's "Ett enda familjebeslut: Nunito".

**P2-3 — Inline CSS duplication across portals: 52 % of occurrences.**
Nine inline `<style>` blocks total **12 190 B / 86 rules** (re-measure; card text said 11 585 B —
same file set, minor byte-accounting delta, rule count 86 matches). **45 of 86 occurrences (52 %)**
belong to one of 14 rules defined on ≥2 portals: `.rotate-y-180` ×6, `body{font-family:'Inter'…}`
×6, `backface-hidden` ×4+×2 (two variant spellings), `transform-style-3d` ×4+×2, `.no-scrollbar` ×3,
range-slider styling ×3–4, `.slider-amber` ×2, `.grid-bg` ×2.
**Assignment: MC 13055 already owns hoisting these into `assets/portal.css`. This plan does NOT
duplicate it — the split runs strictly after it lands (§5).**

**P2-4 — Duplicated JS is real but far smaller than the name counts suggest.**
Re-run: **167 `function NAME(` definitions, 132 distinct; 17 names on ≥2 pages, 10 on ≥3**
(switchTab ×6, flipCard/nextCard/prevCard/gradeExam/resetExam ×4, restartQuiz/
shuffleFlashcards/generateQuizQuestion/checkQuizAnswer ×3). But brace-matched, whitespace-normalized
body hashing shows **only 2 of the 17 (generateQuizQuestion, checkQuizAnswer — on brak1/skala/
vinklar1) are byte-identical**. The other 15 are *parallel-evolved variants*: e.g. `switchTab` ×6
has 6 distinct bodies (different DOM conventions `sec-<t>` vs `tab-<t>`, different active-class
palettes, per-page side hooks like stopping audio or redrawing canvases). Hoisting those would
*change behaviour* and violates "publish verbatim" — see plan rule R3 (§2).

**P2-5 — README contract drift.**
`README.md` (last touched `fb76329`) predates the portal layer: its Struktur list omits
`matte/brak1/index.html` (added `0577b2f`), `assets/portal.css`, `assets/tailwind-theme.js` and the
ten `assets/img/kort-*.png` (added `b34c933`). Docs-vs-repo disagreement; fix rides a hygiene card,
not this one (read-only ruling).

### P3 findings

**P3-1 — Dead per-portal `tailwind.config` blocks.** atomfysik:13 and rorelse:13 each set an inline
`tailwind.config = {…}` that is wholesale overwritten by `assets/tailwind-theme.js` (later sync
script; last assignment wins). Dead config on 2/9 pages.

**P3-2 — Dead light-background rules fighting the committed dark identity.** The same seven inline
`body{…background-color:#f8fafc}` declarations are dead the same way P2-2's font rule is
(portal.css pins `var(--bg) !important`). Harmless today; a divergence trap during the split —
the !important layer must survive verbatim.

### P4 findings

**P4-1 — Icon-font inconsistency:** font-awesome ×7 portals, lucide (unpkg) ×1 (ljud), none ×1
(universum). **P4-2** — the variant spellings in P2-3 (`transform-style-3d` with/without
transition, `backface-hidden` with/without `-webkit-` prefix) prove hand-copied CSS drifts on
every paste.

---

## 2. The split plan (the owner's chosen scope)

### Design rules (bind every stage)

* **R1 — served-tree constraint.** The reconciler include allowlist is `*.html`, `js/**`, `css/**`,
  `static/**`, `assets/**`, `img/**`, `images/**`, `fonts/**`, `media/**`, `favicon.*`,
  `*.webmanifest`, `robots.txt`. A split file under a portal dir (`fysik/tryck/tryck.css`) would
  404. All extracted files therefore live under **`assets/`** (proven served: the hero PNGs are
  live today). Layout: `assets/pages/<slug>.css`, `assets/pages/<slug>.js`; shared core
  `assets/core/quiz.js`. **`hosting.yaml` must stay byte-identical** — probe on this card enforces
  `grep -c assets hosting.yaml == 0`, so no config change is proposed anywhere in this plan.
* **R2 — position-preserving extraction.** Inline `<style>` is replaced by
  `<link rel="stylesheet" href="../../assets/pages/<slug>.css">` **at the exact same `<head>`
  position**; the inline `<script>` (and its 2nd block on atomfysik/rorelse) by
  `<script src="../../assets/pages/<slug>.js"></script>` at the exact same position, same block
  count. External-at-same-position is cascade- and execution-order-identical — this is the whole
  parity argument, so any stage that reorders head is auto-REVERTED.
* **R3 — JS moves verbatim.** Page JS moves byte-for-byte; **no variant function is hoisted or
  merged** (P2-4). Shared-file extraction in this plan happens exactly once, for the two
  byte-identical functions (stage S1).
* **R4 — one shared file, one stage at a time** (fleet collision rule). Stage-owned files are
  disjoint; `assets/core/quiz.js` is created and edited by exactly one stage (S1), which runs
  serially after its three consumers. No stage touches `assets/portal.css` (MC 13055's file until
  it lands), `assets/plugga.css`, `assets/tailwind-theme.js`, `hosting.yaml`, or another portal's
  three files.
* **R5 — what must NOT move:** owner markup (all elements/ids/classes/onclicks verbatim), the
  `<head>` CDN links (`cdn.tailwindcss.com`, Google Fonts, font-awesome, lucide, unpkg), the inline
  `tailwind.config` blocks (they are *config against CDN load order*, keep them inline; their
  deadness is P3-1, a separate hygiene decision), the year-label exception already applied, and
  head order generally.

### Common stage contract (copy-paste header for stages 1–9)

> **Stage <N> — <Portal>.** Touches ONLY `fysik/<slug>/index.html` (or `matte/<slug>/index.html`)
> and creates `assets/pages/<slug>.css` + `assets/pages/<slug>.js`. One commit, message
> `"<Portal>: extractera CSS och JS till assetfiler (MC …)"`. Do: per R2, cut the single inline
> `<style>` block → the new css file; cut the inline `<script>` block(s) → the new js file(s),
> verbatim, at the same head positions. Do not dedupe, rename, reformat or "improve" anything
> (that is MC 13055's job for CSS and explicitly out of scope for JS).
> **Done** = the §3 parity gate passes for this portal, before/after captures stored in
> `.audits/<run>/parity/<slug>/`, and `wc -l` of the three files each < 600 *or* the file carries a
> one-line `<!-- hygiene: markup-only portal file, verbatim owner content (MC …) -->` reason
> comment. **Rollback** = `git revert <stage-commit>` (touches only this portal's files → reverting
> cannot break any other stage).

### Stage 0 — baseline capture (prerequisite, read-only)

Script `capture.sh <slug>` (throwaway, lives in `.audits/`, never committed to product): serves the
repo tree statically, drives headless Chromium at **1280×900**, and writes the five captures of §3.
Run for all 9 portals at the post-MC-13055 HEAD → these are the *before* files every stage compares
against. Done: 9 × 5 artifacts exist and a planted-bad run (mutate one id in a scratch copy) proves
the comparator goes RED.

### Stages 1–9 — one per portal

| # | Portal | Files after split | Expected sizes (markup / css / js) |
|---|--------|-------------------|-------------------------------------|
| 1 | matte/brak1 | `index.html`, `assets/pages/brak1.css`, `brak1.js` | ≈ 448 / 49 / 451 |
| 2 | matte/vinklar1 | same shape | ≈ 481 / 46 / 402 |
| 3 | fysik/universum | same shape | ≈ 595 / 43 / 342 (keep its 1 block) |
| 4 | fysik/atomfysik | same shape | ≈ 509 / 33 / 636 — **keep inline tailwind.config block in place (R5); two inline JS blocks → two script tags** |
| 5 | matte/skala | same shape | ≈ 473 / 46 / 511 |
| 6 | fysik/ljud | same shape | ≈ 717 / 28 / 663 — markup > 600 → reason comment per R2/Done |
| 7 | fysik/rorelse-och-kraft | same shape | ≈ 734 / 28 / 943 — reason comment; tailwind.config stays inline |
| 8 | fysik/ljus | same shape | ≈ 759 / 65 / 1 213 — reason comment |
| 9 | fysik/tryck | same shape | ≈ 777 / 37 / 938 — reason comment |

Honest residual, stated up front (the split does not fix markup): **four portals' markup-only
`index.html` stays over the 600-line hard gate** because the owner publishes content verbatim;
they carry reason comments, and shrinking markup further is a *content* decision above this plan.
Where a rule was already hoisted by MC 13055, the stage extracts only what *remains* inline —
expected sizes shrink accordingly.

### Stage S1 — shared quiz core (serial, last)

Create `assets/core/quiz.js` holding **only** `generateQuizQuestion` and `checkQuizAnswer`
(the 2 byte-identical, normalized-whitespace, functions from P2-4), loaded by brak1, skala and
vinklar1 via `<script src="../../assets/core/quiz.js"></script>` inserted at the position each page
previously defined them, then delete the duplicate definitions from the three
`assets/pages/*.js`. This is the plan's entire shared-core JS; it is one stage touching 4 files so
R4's collision rule holds. Done = §3 parity for all three portals (function-union set must still
contain both names; live `typeof` probe confirms both resolve). Rollback = revert the one commit.

---

## 3. Behavioural-parity gate (the builder cannot cheat it)

Per portal, captured at 1280×900 headless Chromium against a local static server of the exact
commit, from a clean checkout, **before and after** the stage; all five artifacts must compare
identically:

1. **id inventory** — `document.querySelectorAll('[id]')` → sorted id list. Byte-identical.
2. **handler inventory** — sorted set of every `on*` attribute as `TAG#id|attr|value` plus every
   `addEventListener` target/type pair found by scanning markup + page JS + shared JS as loaded.
   Byte-identical.
3. **function inventory** — sorted `function NAME(` union over that same JS union (a name moving
   from page JS to core JS still passes; a name lost fails), **plus** live probe on the rendered
   page: `typeof window[NAME] === 'function'` for every name in the union.
4. **live interactions with concrete numbers** — drive each, record exact result strings, after ==
   before byte-for-byte. Seeds (verified present in code):
   * tryck: solid sim 60 N on 0.10 m² → **600 Pa**; quiz answer graded → score readout text.
   * skala: bild 2 cm : verklighet 8 m → ratio **1 : 400**.
   * brak1: `setSimplifyExample(6,8)` → `calculateSimplify()` → **3/4**; förläng 3/4 → 20 → 15/20.
   * flashcard portals (atomfysik, ljud, ljus, rorelse, tryck, universum): flip a card → the
     `.rotate-y-180`/transform class string on the inner element, before and after the click.
   * tab portals: click each tab → the sorted list of visible `section[id]`s.
   * ljud: wave slider at a set value → the numeric frequency/period readout text.
   Whatever else a portal exposes, the stage-0 *before* capture is the contract: **the gate is
   "the numbers you recorded before are the numbers you get after", not a taste judgement.**
5. **1280-wide full-page screenshot**, pixel-compared to baseline; any diff gets described
   (describe-image), not waved away.

**A stage that cannot show parity on all five legs is REVERTED, not "mostly fine".** The gate
itself is trusted only after one planted-bad run (§0).

## 4. Where the queued cards fit

* **MC 13055 (CSS hoist → `assets/portal.css`)** lands FIRST — the split consumes its result
  (stages extract only residual CSS). Running a stage before 13055 lands re-introduces the 45
  duplicated occurrences into per-page files, which is strictly worse than today.
* **MC 13054 (palette pipeline, landing this hour)** is tooling under `tools/`; it must land before
  the plan is executed (its output may rename token sources) but blocks no stage after it lands.
* This audit card (13056) is the document you are reading; implementation stages are separate
  cards, one per stage below, opened in wave order.

## 5. Ordering and wave safety

```
serial:  MC 13055 → Stage 0 (baselines)
parallel (disjoint files): Stages 1–9  — each owns fysik/X|matte/X/index.html +
           assets/pages/X.{css,js}; ≤4 concurrent per the lane pre-flight
serial:  Stage S1 (assets/core/quiz.js + brak1/skala/vinklar1 JS) — after 1, 2, 5 pass
```
Parallel children must never share a file: R4 makes every stage's file set disjoint by
construction; the only shared files in the whole plan are created or owned by exactly one serial
stage (S1) or by MC 13055 before the wave opens.

## 6. Dissent (fairly, since it was overridden)

The split trades single-file portability — today an owner can download one HTML file and it works
offline — for a served site whose pages already hard-depend on CDNs and shared assets, so the loss
is smaller than it sounds, but it is real (portability card: a copied `index.html` alone now breaks).
Verification surface multiplies: nine parity-gated stages, ~30 file moves, each a chance to break a
canvas/tab/quiz interaction that no type-checker covers, guarded only by the §3 gate. The measured
duplication that motivated "shared core" turned out thin: 2 of 17 repeated names are actually
copy-paste, so the shared core shrinks to one ~46-line file (S1) unless later cards take on
behaviour-changing merges. Four portals stay over the 600 hard gate even after the split (markup),
so the ceiling compliance the word "refactor" implies is not fully delivered by this scope. None of
this reverses the verdict — FIX with this plan — but the owner should own these four sentences.

## 7. Re-measurement commands (for knut)

```
wc -l index.html fysik/index.html matte/index.html fysik/*/index.html matte/*/index.html
for f in fysik/*/index.html matte/*/index.html; do grep -oE 'function [A-Za-z_$][A-Za-z0-9_$]*\(' $f; done | sort | uniq -c | sort -rn
grep -c 'family=Inter' fysik/*/index.html matte/*/index.html
grep -n 'font-family' assets/portal.css assets/plugga.css
grep -c assets hosting.yaml          # must stay 0
```
