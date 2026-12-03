# Clean-code audit + per-function split plan — plugga portals

**v2 (this commit) SUPERSEDES v1 = `1b4e3475089e945045c883e665e691b8027c4027`** — git history is the
archive; do not execute v1. MC 13056, cycle 2. Measured 2026-12-03 against HEAD `285f826`
(product tree clean). The adversarial review that forced this revision is
`.audits/20261203-1955-da-clean-code/DA-verdict.md` (FIX, 0.72); §8 maps each finding to its closure.

Owner scope ruling (verbatim, after reading v1's numbers — this is the binding granularity):
> **"Full split. 1 file =1 function"**

Orchestrator implementation constraint (already ruled, designed for below, not re-litigated): pages
call code from markup (`onclick="flipCard()"`); ES modules are invisible to attributes, so extracted
functions load as **classic deferred `<script>` files in document order**, each defining its
function at top level.

Kept as one document (~390 lines, over the 300 split line) on purpose: v1's failure mode was exactly
a stage plan separated from the safety argument that measured it. A builder must read rules (§2),
stage contract (§4) and gate (§5) together; splitting them would re-create the unenforced claim.

# CONFIDENCE: 0.82
# VERDICT: FIX

---

## 1. Measured findings (re-run at `285f826`; parses quoted for knut)

No P0/P1: v1 found no dead function (all 167 defs referenced) and no logic-vs-UI contradiction, and
nothing since `745fbb6` changes that (portal files untouched by `1b4e347`/`285f826`).

**P2-1 — every portal busts the line ceilings.** `wc -l`: atomfysik 1 175, ljud 1 405, ljus 2 034,
rorelse-och-kraft 1 702, tryck 1 749, universum 977, brak1 945, skala 1 027, vinklar1 926 — 9/9 over
the 400 ceiling and the 600 hard gate. Index layer clean (index.html 104, fysik/ 186, matte/ 129).

**P2-2 — Inter is downloaded and never rendered (still true at `285f826`).**
`grep -c 'family=Inter' fysik/*/index.html matte/*/index.html` → 1 on all 9; 7 portals also carry an
inline `body { font-family:'Inter'… }`. Dead: `assets/portal.css` pins
`font-family: var(--font-body) !important`, `--font-body` = Nunito (`assets/plugga.css:56`).
Removing the Google-Fonts link + dead rule is a hygiene card, not the split (R-NO_TOUCH, §2).

**P2-3 — inline CSS duplication: 45 of 86 occurrences (52 %) belong to rules defined on ≥2
portals** (`.rotate-y-180` ×6, Inter-body ×6, `backface-hidden` ×4+×2 variants, `transform-style-3d`
×4+×2, `.no-scrollbar` ×3, range-slider ×3–4, `.slider-amber` ×2, `.grid-bg` ×2). **Owned by
MC 13055** (hoist → `assets/portal.css`, in flight now, 111 lines at `b34c933` and moving); the
split runs strictly after it (§6). Extracted per-page CSS therefore contains only the residual.

**P2-4 — duplicated JS is thin.** 167 defs / 132 distinct; 17 names on ≥2 pages, 10 on ≥3
(switchTab ×6, …). Brace-matched whitespace-normalised body hashing: **only
`generateQuizQuestion` + `checkQuizAnswer` byte-identical** (brak1/skala/vinklar1). The other 15
repeated names are parallel-evolved variants — hoisting them would change behaviour. Shared code in
this plan = exactly those 2 functions (S1).

**P2-5 — README contract drift** (predates the portal layer; omits matte/brak1, portal.css,
tailwind-theme.js, kort-*.png). Rides a hygiene card.

**P3** — dead per-portal `tailwind.config` blocks (atomfysik, rorelse: overwritten by
`assets/tailwind-theme.js`, last-assignment-wins; they stay inline per R5, their deadness is a
hygiene decision) · dead `body{background-color:#f8fafc}` rules ×7 (masked by `!important` — the
same `!important` layer is why a resting screenshot cannot see cascade breakage: F-1).
**P4** — icon-font mix (FA ×7, lucide ×1, none ×1); copy-paste CSS variant spellings prove drift.

**Cycle-2 structural facts (new; they make the owner's granularity mechanical, measured by the
brace-depth parser in `.tmp/measure_fn.py`, re-runnable):**
- All **167 named function defs are at script top level; 0 are nested** (parser total == raw grep
  total per portal). No `use strict`, no within-portal duplicate names → a name uniquely names a
  file, and every def becomes a `window` property in classic-script semantics — exactly what
  `onclick` needs.
- **No function exceeds 223 lines** (max: ljus `drawOpticsScene`); 0 functions over 250.
- Top-level glue (data tables, listener registrations, init calls) is 79–358 lines per portal.
- Markup exposure: 220 `on*` attributes across the 9 pages (14–31 each) — the interaction
  inventory §5-G5 drives is generated from these, never hand-typed.

## 2. Target layout and rules (R1–R8 bind every stage)

**R1 — served tree.** Verified against `/home/claudecode/agent-town/infra/vm106/repo-visibility-hosting/mirror.py`:
`DEFAULT_STATIC_INCLUDE` (line 58) contains `assets/**` (line 59, `**` crosses dirs) → everything
below is served. **`hosting.yaml` stays byte-identical** (probe `grep -c assets hosting.yaml` → 0).
Layout (served `assets/` root = repo `assets/`):

```
assets/pages/<slug>.css              one CSS file per portal (residual after MC 13055)
assets/pages/<slug>/<fn-name>.js     ONE FILE = ONE FUNCTION (owner ruling), verbatim span
assets/pages/<slug>/_page.js         the page's top-level glue (see R2 exception)
assets/core/<fn-name>.js             shared functions, only the 2 from P2-4 (stage S1)
```

**R2 — one file = one function.** Each file is one brace-matched `function NAME(…){…}` span moved
**verbatim** (no reformat/dedupe/rename — that would violate the owner's verbatim-publish doctrine),
plus a first-line header comment, and nothing else.
*Honest exception, stated once:* a page's **top-level glue** (const data tables like `quizBank`,
`let` state, `addEventListener` registrations, init calls, `lucide.createIcons()`) is not functions
and cannot be one — it moves verbatim, in original relative order, to `assets/pages/<slug>/_page.js`
(measured 79–358 lines; max is atomfysik's 358 < the 400 ceiling). CSS is not functions either: it
stays one file per portal (§3 sizes ≤65 lines). These two are the complete deviation list.
Header format (first line of every function/glue/core file — machine-checked by §5-G4b):
`/* page:<slug> fn:<NAME> deps:<a,b,c|-> src:<slug>/index.html:app-block L<a>-L<b> MC 13056 */`

**R3 — verbatim move.** JS spans byte-for-byte; nothing merged or "improved" in a split stage.

**R4 — do-not-touch:** `assets/portal.css` (MC 13055's file until it lands), `assets/plugga.css`,
`assets/tailwind-theme.js`, `hosting.yaml`, any other portal's files.

**R5 — what stays inline in markup:** the `<head>` CDN links (cdn.tailwindcss.com, Google Fonts,
font-awesome, lucide, unpkg), and the inline `tailwind.config` blocks on atomfysik and rorelse
(config against CDN load order; keep inline verbatim). **These two portals extract exactly ONE app
block** — F-4 is closed by this sentence plus the corrected §3 sizes and the deletion of v1's
"same block count / two script tags" wording (the order claim is now *measured*, G4a, not asserted).

**R6 — load rule (the orchestrator constraint, made mechanical).** Replacement tags are
`<script defer src="../../assets/pages/<slug>/<fn>.js"></script>`:
- classic, not `type=module` (module scope is invisible to `onclick` attributes — ruled);
- `defer` keeps **document-order execution** and runs before `DOMContentLoaded`, so glue that
  registers `DOMContentLoaded` listeners or calls `addEventListener` still fires — and no user can
  click a button before deferred scripts have run, so attribute handlers always resolve;
- all function files contain only a (side-effect-free) declaration, so no cross-file *execution*
  dependency exists among them; page order = **original block-line order** (mechanical from the
  stage-0 inventory), `_page.js` — the only executing file — goes **last**, after every definition;
- S1 core files sit in each page's original slot for those functions (original order again).
The inline app block sits at end-of-body today; deferred-at-same-position is the timing-equivalent
classic form, and §5-G5/G3 measure behaviour, not just text.

**R7 — helper-dependency declaration.** `deps:` in the R2 header lists, mechanically (computed by
the stage-0 call-graph pass, not typed), every page/core function name this file's body calls.
G4b checks every declared dep is actually loaded on the page (a file whose dep was dropped from the
page → gate RED). Load correctness itself is runtime-checked by G3 (`typeof` probes) + G5
(coverage: a mis-ordered page fails the click it can no longer perform).

**R8 — no dead weight.** A page's script list is **derived, not chosen**: it equals the page's own
stage-0 function inventory (its own spans, its own `on*` set) + core files only on the pages whose
inventory contains them. The builder cannot add a tag (G4b compares against the mechanically
computed expected sequence), and G5 coverage makes any loaded-but-unexercisable script a gate RED.
30 scripts where 20 are dead is therefore a red gate, not a taste judgement.

**F-5 line (cache-bust):** the vm106 mirror regenerates `?v=` itself (`mirror.py`
`DEFAULT_CACHEBUST = "all"`, regen pass on publish) — **builders must never hand-add `?v=`**, and
`url(…)` inside extracted CSS is not rewritten, so `split.py` (stage 0) fails loudly if any extracted
CSS contains `url(`.

## 3. Per-portal measured sizes and post-split inventory (base `285f826`)

Sizes are measured now, pre-MC-13055; stage 0 re-measures on the landed post-13055 tree and the
CSS/markup columns shrink by whatever 13055 hoisted. `wc -l` convention.

| # | Portal | total | markup after | css | app JS | fn files | _page.js | largest fn (name, lines) |
|---|--------|-------|--------------|-----|--------|----------|----------|--------------------------|
| 1 | matte/brak1 | 945 | 446 | 49 | 451 | 18 → 16 | 99 | updateFractionLab, 61 |
| 2 | matte/vinklar1 | 926 | 479 | 46 | 402 | 12 → 10 | 79 | updateAngleExplorer, 88 |
| 3 | fysik/universum | 977 | 593 | 43 | 342 | 12 | 174 | selectAnswer, 41 |
| 4 | fysik/atomfysik | 1175 | 528 | 33 | 615 (config block stays inline, R5) | 12 | 358 | renderQuiz, 50 |
| 5 | matte/skala | 1 027 | 471 | 46 | 511 | 13 → 11 | 136 | updateExplorer, 80 |
| 6 | fysik/ljud | 1 405 | 715 | 28 | 663 | 18 | 264 | drawWave, 97 |
| 7 | fysik/rorelse-och-kraft | 1 702 | 753 | 28 | 922 (config stays inline, R5) | 30 | 218 | gradeExam, 75 |
| 8 | fysik/ljus | 2 034 | 757 | 65 | 1 213 | 27 | 208 | drawOpticsScene, 223 |
| 9 | fysik/tryck | 1 749 | 775 | 37 | 938 | 25 | 291 | updateLiquidSim, 104 |

(`→` = after S1 dedupe moves 2 functions to `assets/core/`.) **Post-split totals: 161 page function
files + 2 core + 9 `_page.js` = 172 JS files, + 9 CSS = 181 new files.** The v1 table's JS columns
double-counted the config block for portals 4/7 (636/943); corrected to measured 615/922 (F-4).

## 4. Stage plan (a crew executes this without inventing anything)

**Stage 0 — baseline + inventory + tooling (serial, in the main checkout; read-only on product).**
After MC 13055 has landed, at base commit `B`:
1. Per portal, emit `.audits/<run>/inventory/<slug>.json`: the ordered list of top-level function
   spans (name, lines, deps via call-reference pass), the top-level glue span boundaries, css lines,
   the full `on*` attribute inventory (tag, id, attribute, value) and `addEventListener` pairs, and
   the head-sequence capture (G4a entries). Asserts inside stage 0: 0 duplicate names per portal
   (measured: true at `285f826`), all deps resolvable within page ∪ core.
2. Emit `.audits/<run>/drivers/<slug>.py` — the interaction driver **generated from the inventory**
   (every `on*` value parsed into the call it is, every listener target into a dispatched event).
3. Capture the *before* run of every §5 leg (including the G5 coverage run — the before run must
   itself reach every function, else the driver is extended until it does: the contract is fixed
   before any builder touches code).
4. `split.py` (throwaway in `.audits/`, never committed to product): mechanical cutter driven by the
   inventory — writes `assets/pages/<slug>/…` + `_page.js` + css + rewrites the markup block into the
   expected defer sequence. Builders do not hand-cut spans.
5. Prove the gate goes RED: planted-bad trio (§5).
6. Create all nine worktrees (§6 mechanics) at `B`.
Done: 9 × (inventory + driver + before-captures) exist; planted-bad run output attached; worktrees listed.

**Stages 1–9 — one portal each (parallel wave; disjoint by R4 + worktree).** Common contract v2:

> **Stage <N> — <Portal>.** You work ONLY in `/home/claudecode/plugga-wt/<slug>` (branch
> `stage/13056-<slug>`); never in the main checkout. Run `split.py <slug>`; run every §5 leg
> against a local static server of your worktree; store outputs under
> `.audits/<run>/parity/<slug>/` (outside the product tree). One commit, explicit pathspecs only —
> `git add assets/pages/<slug>.css assets/pages/<slug> <portal>/index.html` (never `-A`, never `.`):
> `git -c user.name="code (13056.<N>)" -c user.email=code@agent-town.local commit -m
> "<Portal>: 1 fil = 1 funktion (MC 13056)"`. Do not dedupe/reformat (R3), do not touch R4 files, do
> not add `?v=` (F-5). **Done** = all eight legs byte-identical-to-contract for this portal.
> **Return** = pointer (worktree path, commit sha, leg outputs) — the *integrator* lands and pushes.
> Markup files ≥600 lines carry the reason comment
> `<!-- hygiene: markup-only portal file, verbatim owner content (MC 13056) -->` (4 portals, §8).
> **Rollback** = the stage was never pushed by you; integrator `git revert <landed sha>` undoes one
> stage without touching any other (disjoint files).

**Stage S1 — shared quiz core (serial, after stages 1+2+5 have landed).** Create
`assets/core/generateQuizQuestion.js` and `assets/core/checkQuizAnswer.js` (the 2 byte-identical
functions, headers as R2); delete the 6 page files; swap the 6 tags for 2 core tags at each page's
original slots in brak1/skala/vinklar1 markup. **Portability precondition (verified by measurement,
not assumption):** the two bodies' only free identifiers are `quizBank` and `currentQuizIndex`
(body-inspected at `285f826`); all three pages declare both at top level (brak1 L849/L888,
skala L931/L970, vinklar1 L828/L867) → classic scripts share the global lexical environment, and
`_page.js` (which declares them) executes before any click. S1 DoD adds: per consumer page, assert
both identifiers declared in its `_page.js`, then §5 for all three pages. One commit; one worktree
branched from the post-wave main.

## 5. Behavioural-parity gate v2 — every leg measures its own stated risk (F-1 closed)

Per portal, headless Chromium 1280×900, against a local static server of the exact commit. Before
run defines the contract at stage 0; after run must match **byte-identically**. "Compare
screenshots" alone is not a leg; each leg below is an instrument with an output file.

| Leg | Risk it measures | Instrument (exact) | Proof output |
|-----|------------------|--------------------|--------------|
| G1 ids | markup structure lost | `querySelectorAll('[id]')` → sorted list | `ids.json` diff = ∅ |
| G2 handlers | `on*` rewired/lost | sorted `TAG#id\|attr\|value` over DOM attributes | `handlers.json` diff = ∅ |
| G3 resolution | load order / scope broke a global (this plan's own new risk) | stage-0 inventory names → `typeof window[NAME]==='function'` on the live page | `resolve.json` all true, list identical |
| G4a head preservation | **cascade/CDN/config reordering** (v1's unmeasured claim; `!important` masks it from pixels, so measure the order itself) | ordered walk of `<head>`: `pos\|link|script-src|inline-sha256` per entry | `head-seq.json` before == after byte-identical |
| G4b script sequence | app-block replacement wrong: missing/duplicated/extra/dead script, deps not loaded | `document.querySelectorAll('script[src*="/assets/"]')` ordered src+defer vs **expected sequence computed from the inventory** (R6/R8) | `seq-diff.txt` empty |
| G5 interactions + coverage | behaviour; no-op clicks passing v1's leg-4 | driver **generated from the page's own inventory** (§4/3): every `on*` and listener exercised; after each, record `id\|action\|state-after` (visible `[id]` sections, readout `textContent`, `className` of touched element). Simultaneously: CDP `Coverage.startPreciseCoverage` → `takePreciseCoverage` | `interactions.json` before == after byte-identical AND `coverage.json`: hit count > 0 for **every** inventory function of the page; any exemption needs a mechanical `probe:` line (typed call + recorded output) in the same file. Extra pins (orchestrator-held, restated for the log): tryck solid sim 60 N / 0.10 m² → `solid-pressure-val` = **600 Pa**; skala 2 cm : 8 m → **1 : 400**; brak1 6/8 → **3/4** and förläng → **15/20**; brak1 `currentQuizIndex` **0 → 1** on first question. The flip control is NOT hand-named: the inventory supplies it — `flipAllCards(true/false)` on atomfysik, `flipFlashcard()` on rorelse, `flipCard` on ljud/ljus/tryck/universum — and coverage proves it fired |
| G6 | visual cascade/box regression desktop | full-page screenshot, 1280-wide, pixel compare | zero diff, else describe-image text attached — not waved away |
| G7 | mobile regression | full-page screenshot, 375×812, pixel compare | as G6 (portals carry 0 `@media` rules — measured — so both widths must stay identical anyway) |

A stage failing any leg is **REVERTED**, not "mostly fine". **Gate trust** (fleet rule: prove RED):
stage 0 planted-bad trio — (a) mutate one id → G1/G2/G5 red; (b) swap two script tags in a scratch
copy → G4a/G4b red (and, if swapped files carry runtime deps, G5 red); (c) delete one function file
from the page → G3/G4b/G5 red. Red outputs stored beside the green baselines.

## 6. Waves, worktrees, landing (F-2 closed — the mechanic is chosen: per-stage worktree, one
commit per stage, landed sequentially; serial-only was rejected for latency: 9 serial lanes)

```
serial:   MC 13055 lands → MC 13054 already landed (tooling, blocks nothing)
serial:   Stage 0 at base B = post-13055 HEAD. For each slug:
            git worktree add /home/claudecode/plugga-wt/<slug> -b stage/13056-<slug> B
          (created centrally — parallel `worktree add` is the only shared-.git write this plan has)
parallel: Stages 1–9 — builders commit ONLY in their own worktree (their own index → no
          index.lock race, no `git add -A` sweep; disjoint paths by R4). ≤4 concurrent.
serial:   Integration by the orchestrator seat, per stage in wave order:
            git -C /home/claudecode/plugga-wt/<slug> rebase main    # no-op: paths disjoint
            git merge --ff-only stage/13056-<slug>                  # from the main checkout
            git push origin main                                    # publish per stage
            <live spot-check: fetch the portal URL + one G5 pin readout>
            git worktree remove /home/claudecode/plugga-wt/<slug> && git branch -d stage/13056-<slug>
serial:   Stage S1 from post-wave main (own worktree, same contract, then lands the same way).
rollback: per stage, integrator: git revert <landed sha> && git push   (touches one portal only)
```

Builders never run `merge`/`push`/`worktree` commands — that is the integrator's serialized job.

## 7. Queued cards

- **MC 13055 (CSS hoist → `assets/portal.css`) lands FIRST and is IN FLIGHT right now** — another
  child is editing portal CSS and `assets/portal.css` as of this writing; §3 sizes re-measure at its
  landing (stage 0). Running any split stage before it lands re-duplicates the 45 hoisted occurrences
  into per-page files — strictly worse than today; the G6/G7 baselines are captured post-13055 only.
- **MC 13054 (palette pipeline)** landed `285f826`; tooling only, blocks no stage.
- MC 13056 = this document. Implementation = one card per stage, opened in wave order.

## 8. What the owner actually buys — honest outcome + dissent (F-3 closed)

**Recomputed under per-function granularity (measured, this session):**
- BEFORE: 9 files over the 600 hard gate, none waived → 9 red.
- v1's plan: **9 files over 600 after** (4 markup + 5 JS: atomfysik.js 615, ljud.js 663,
  rorelse.js 922, ljus.js 1 213, tryck.js 938) all waived — the gate went green by reason comments.
  The DA was right, and my v1 dissent calling it "4" was wrong.
- **v2 (this plan): files >600 after = 4** — the four markup-only `index.html` (ljud 715, rorelse
  753, ljus 757, tryck 775), owner content, reason-commented. **Zero JS files over 600 because the
  JS genuinely splits**: largest file 223 lines (under even the 250 hygiene target for all 161
  function files); largest `_page.js` 358 (3 of 9 above the 250 target — glue holding owner data
  tables — under the 400 ceiling). CSS max 65. So the 600 gate goes red→green on all code by real
  size, and on 4 markup files by declared waiver.
- Visible outcome the owner can check: repo passes the hard gate with 4 declared, labelled markup
  exceptions; every script file is ≤223 lines and named after its one function; `ljus.js` 1 213 does
  not exist in any form.

**Costs, stated as losses, not fine print:** per page 13–31 deferred script requests (byte payload
unchanged, request count real — fine over HTTP/2 from the same origin, h2 on the served host is
INFERRED not measured); a downloaded `index.html` no longer works offline **and is now worse than
v1's layout** — it needs ~20–40 same-origin files, not 2; the "shared core" that motivated *modular
split* is still exactly 2 functions / 4 fewer files, because 15 of 17 repeated names are behaviour
variants (measured, twice); 181 new files means 181 paths to review in any future change. The owner
chose this granularity knowingly ("Full split. 1 file =1 function") — none of it reverses the
verdict, but these sentences are his to own, not ours.

## 9. Finding closures (adversarial review → v2)

- **F-1 (P1) closed:** the safety claim is now an instrument — G4a measures ordered head/CDN/config
  sequence directly (`!important` cannot mask an ordered list), G7 adds mobile, G5's coverage leg is
  derived from the page's own `on*`/listener inventory and makes a no-op click gate-RED; the wrong
  hand-typed flip seeds are gone (atomfysik=`flipAllCards`, rorelse=`flipFlashcard` come from markup;
  coverage proves execution); every leg has a planted-bad red proof (§5).
- **F-2 (P2) closed:** chosen mechanic = per-stage `git worktree` + explicit-pathspec add + single
  integrator landing `--ff-only` sequentially, push per stage, `git revert` per stage (§6). Builders
  never touch the shared checkout's git state.
- **F-3 (P2) closed:** re-counted above with re-measured numbers — 4 markup-waived files (not 9, not
  v1's 4-as-dissented), zero JS >600 by real split (max 223), losses stated (offline single-file now
  deeper loss; per-page script count).
- **F-4 (P2) closed:** no rule contradicts another any more — atomfysik/rorelse extract exactly one
  app block, `tailwind.config` stays inline (R5), v1's "same block count / two script tags" wording
  is **deleted** and replaced by measured G4a/G4b, and §3 carries the corrected sizes (615/922,
  the −21 config block no longer double-counted).
- F-5 (minor) closed by §2's cache-bust line.
- DA's confirmed-safe claims (served path `assets/**`, `../../assets/` convention, hosting.yaml
  untouched, verbatim numbers) are inherited, re-verified this session against `mirror.py` + repo.

## 10. Re-measurement commands (knut)

```
wc -l index.html fysik/index.html matte/index.html fysik/*/index.html matte/*/index.html
for f in fysik/*/index.html matte/*/index.html; do grep -oE 'function [A-Za-z_$][A-Za-z0-9_$]*\(' $f; done | sort | uniq -c | sort -rn   # 167 defs
grep -c 'family=Inter' fysik/*/index.html matte/*/index.html                     # 1 on all 9 (P2-2 open)
grep -n 'font-family' assets/portal.css assets/plugga.css | head                 # !important pin
grep -n 'const quizBank\|let currentQuizIndex' matte/brak1/index.html matte/skala/index.html matte/vinklar1/index.html
grep -c 'function flipAllCards' fysik/atomfysik/index.html                       # 1
grep -c 'function flipFlashcard' fysik/rorelse-och-kraft/index.html              # 1
grep -n -A2 'DEFAULT_STATIC_INCLUDE' /home/claudecode/agent-town/infra/vm106/repo-visibility-hosting/mirror.py | head
grep -c assets hosting.yaml                                                      # must stay 0
git -C /home/claudecode/plugga worktree list                                     # 1 after stage 0 creation: 9 + main
```
