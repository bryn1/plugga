# Clean-code audit + per-function split plan — plugga portals

**v3 (this commit) SUPERSEDES v2 = `f3682d608d88c84f1fa08434ca7c6dd07596607c`** (which superseded
v1 = `1b4e3475089e945045c883e665e691b8027c4027`) — git history is the archive; do not execute v1
or v2. MC 13056, cycle 3. v3 closes the two findings of the second adversarial round
(`.audits/20261203-2110-da-split-plan-c2/DA-verdict-c2.md`, FIX, 0.84): **N-1** (G5's byte-identical
interaction contract was unsatisfiable on the 8 `Math.random` portals + one false pin) and **N-2**
(the §3/§8 size residual was undercounted again — by the plan's own tag lines). Everything round 2
confirmed safe is carried forward unchanged.

Measurement bases are **named commits, extracted with `git archive`** (not the working tree, which
carried other children's in-flight work mid-cycle): `285f826` (the round-1/2 pinned base, kept for
cross-check — every §1/§3 span reproduces there) and `6986143` (HEAD since MC 13055 landed: CSS
hoist to `assets/portal.css` 191 lines + partial Inter drop — the tree stages will actually run on).

Owner scope ruling (verbatim, after reading v1's numbers — this is the binding granularity):
> **"Full split. 1 file =1 function"**

Orchestrator implementation constraint (already ruled, designed for below, not re-litigated): pages
call code from markup (`onclick="flipCard()"`); ES modules are invisible to attributes, so extracted
functions load as **classic deferred `<script>` files in document order**, each defining its
function at top level.

Kept as one document (452 lines, over the 300 split line) on purpose: v1's failure mode was exactly
a stage plan separated from the safety argument that measured it. A builder must read rules (§2),
stage contract (§4), gate (§5) and the determinism harness (§5-D) together; splitting them would
re-create the unenforced claim.

# CONFIDENCE: 0.88
# VERDICT: SHIP
(self-assessment of v3; the gate is the third adversarial round, not this line)

---

## 1. Measured findings (re-runnable parses quoted in §10; bases as above)

No P0/P1: v1 found no dead function (all 167 defs referenced) and no logic-vs-UI contradiction, and
nothing since `745fbb6` changes that.

**P2-1 — every portal busts the line ceilings** (at `285f826`; post-13055 totals in §3): 9/9 over
the 400 ceiling and the 600 hard gate. Index layer clean (index.html 104, fysik/ 186, matte/ 129).

**P2-2 — dead Inter font request: PARTIALLY closed by MC 13055 (`6986143`).** `grep -c
'family=Inter'` → 0 on brak1, vinklar1, universum, atomfysik, skala; still 1 on ljud, ljus,
rorelse-och-kraft, tryck. The residual 4 are a hygiene card, not the split (R-NO_TOUCH, §2).

**P2-3 — inline CSS duplication. Owned by MC 13055 — LANDED at `6986143`** (`assets/portal.css`
111 → 191 lines). Extracted per-page CSS is only the residual (measured per portal, §3: 5–40 lines).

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

**Structural facts (measured identically on BOTH bases; parsers in §10 and the evidence dir):**
- All **167 named function defs are at script top level; 0 are nested** (parser total == raw grep
  total per portal). No `use strict`, no within-portal duplicate names → a name uniquely names a
  file, and every def becomes a `window` property in classic-script semantics — exactly what
  `onclick` needs.
- **No function exceeds 223 lines** (max: ljus `drawOpticsScene`); 0 functions over 250.
- Top-level glue (data tables, listener registrations, init calls) is 79–358 lines per portal.
- Markup exposure: **210 `on*` attributes** across the 9 pages (**11–31** each; universum 11) —
  v2's "220 (14–31)" was wrong (N-4, re-measured here; the instrument-generated G5 driver is
  unaffected: it was always generated from the live inventory, never from this claim line).
- **Entropy inventory (N-1 foundation):** the only entropy source in the whole corpus is
  `Math.random` — 8 of 9 portals (tryck 14 uses, the other 7 one each; atomfysik 0);
  **0 `crypto`/`getRandomValues`, 0 `Date.now`/`new Date`** in any portal (`grep` in §10).
  ⇒ a seeded `Math.random` interception is sufficient to make every page deterministic.

## 2. Target layout and rules (R1–R8 bind every stage — unchanged from v2)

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
stays one file per portal (§3 css column ≤40 lines post-13055). These two are the complete deviation
list. Header format (first line of every function/glue/core file — machine-checked by §5-G4b):
`/* page:<slug> fn:<NAME> deps:<a,b,c|-> src:<slug>/index.html:app-block L<a>-L<b> MC 13056 */`

**R3 — verbatim move.** JS spans byte-for-byte; nothing merged or "improved" in a split stage.
R3 is machine-proven per stage by the stage-0 reassembly-hash assert (§4/5), not by builder promise.

**R4 — do-not-touch:** `assets/portal.css`, `assets/plugga.css`, `assets/tailwind-theme.js`,
`hosting.yaml`, any other portal's files.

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
classic form, and §5-G5/G3 measure behaviour, not just text. **Every R6 tag line is counted in §3's
markup-after — the omission of exactly these lines was N-2.**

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

## 3. Per-portal measured sizes and post-split inventory (base `6986143`; v2-method cross-check at `285f826`)

**METHOD (N-2 fix — this is the law for every after-count in this document):**

```
markup_after(file) = total
                   − inline_css_span            (all <style>…</style> lines, inclusive)
                   − app_JS_block_lines         (inline function-bearing blocks; tailwind.config
                                                 blocks stay inline per R5 and are NOT subtracted)
                   + 1                          (the single <link rel="stylesheet"> for extracted CSS)
                   + (fn_files_on_page + 1)     (the R6 <script defer> replacement tags:
                                                 one per function file (+2 core where S1 applies,
                                                 counted on-page) + one for _page.js)
                   + 1 if result ≥ 600          (the reason-comment line THIS plan adds, §4)
```

Every line a stage ADDS is included: css link line, each defer tag, the reason comment. `wc -l`
convention. Instrument: `.audits/20261203-2246-clean-code-audit-v3/scratch/measure_after.py`
(gitignored evidence dir; re-derivable from repo alone via §10). v2's table omitted the tag lines —
that is why it said 4 over-600 files; with its own R6 tags added the true set is **5** (N-2).

| # | Portal | total | markup after (v3) | css | app JS | fn files | tags | _page.js | largest fn (name, lines) | >600 |
|---|--------|-------|-------------------|-----|--------|----------|------|----------|--------------------------|------|
| 1 | matte/brak1 | 900 | 463 | 6 | 451 | 18 → 16 | 19 | 99 | updateFractionLab, 61 | |
| 2 | matte/vinklar1 | 883 | 490 | 5 | 402 | 12 → 10 | 13 | 79 | updateAngleExplorer, 88 | |
| 3 | fysik/universum | 962 | **606** | 29 | 342 | 12 | 13 | 174 | selectAnswer, 41 | **YES** |
| 4 | fysik/atomfysik | 1153 | 539 | 13 | 615 (config inline, R5) | 12 | 13 | 358 | renderQuiz, 50 | |
| 5 | matte/skala | 985 | 483 | 6 | 511 | 13 → 11 | 14 | 136 | updateExplorer, 80 | |
| 6 | fysik/ljud | 1391 | **735** | 14 | 663 | 18 | 19 | 264 | drawWave, 97 | **YES** |
| 7 | fysik/rorelse-och-kraft | 1680 | **785** | 6 | 922 (config inline, R5) | 30 | 31 | 218 | gradeExam, 75 | **YES** |
| 8 | fysik/ljus | 2009 | **786** | 40 | 1 213 | 27 | 28 | 208 | drawOpticsScene, 223 | **YES** |
| 9 | fysik/tryck | 1723 | **802** | 11 | 938 | 25 | 26 | 291 | updateLiquidSim, 104 | **YES** |

(`→` = after S1 dedupe moves 2 functions to `assets/core/`; the 2 core tags stay on-page, so `tags`
is unchanged by S1. js spans, fn counts, `_page.js` and largest-fn figures are identical at
`285f826` — MC 13055 touched CSS and the Inter link only; the v2 table's spans all reproduce
name-for-name under an independent acorn parser, DA round-2.) **The same METHOD at `285f826` gives
universum 607, ljud 735, rorelse 785, ljus 786, tryck 802 — the same 5 files, so the over-600 set
is stable across the hoist.** Post-split totals: 161 page function files + 2 core + 9 `_page.js` =
172 JS files, + 9 CSS = 181 new files. **5 markup files remain >600 and are declared exceptions,
not shrunk — §8 states this plainly as dissent.**

## 4. Stage plan (a crew executes this without inventing anything)

**Stage 0 — baseline + inventory + tooling + determinism harness (serial, in the main checkout;
read-only on product).** After MC 13055 (landed `6986143`), at base commit `B` = HEAD at stage-0
start:
1. Per portal, emit `.audits/<run>/inventory/<slug>.json`: the ordered list of top-level function
   spans (name, lines, deps via call-reference pass), the top-level glue span boundaries, css lines,
   the full `on*` attribute inventory (tag, id, attribute, value) and `addEventListener` pairs, the
   head-sequence capture (G4a entries), **and the §3 METHOD line for its `markup_after`** — the
   emitted over-600 set at base `B` is the authoritative waiver list (if it differs from §3, the
   inventory governs and §8's sentence is amended in the same commit, never silently).
2. Emit `.audits/<run>/drivers/<slug>.py` — the interaction driver **generated from the inventory**
   (every `on*` value parsed into the call it is, every listener target into a dispatched event).
2b. **Build the §5-D determinism harness** (shim + seed constants + driver wrapper), record
    `sha256(shim)`, `sha256(driver)`, seed per portal. **Prove determinism BEFORE any capture:**
    two fresh loads of the same commit, same seed → `interactions.json` byte-identical (paste both
    sha256s); one run seed-changed → transcript MUST differ on the 8 `Math.random` portals (proves
    the leg exercises the real random draw; atomfysik: identical is the expected result, record it).
3. Capture the *before* run of every §5 leg (including the G5 coverage run — the before run must
   itself reach every function, else the driver is extended until it does: the contract is fixed
   before any builder touches code).
4. `split.py` (throwaway in `.audits/`, never committed to product): mechanical cutter driven by the
   inventory — writes `assets/pages/<slug>/…` + `_page.js` + css + rewrites the markup block into the
   expected defer sequence. Builders do not hand-cut spans.
5. **Reassembly proof (R3 machine-checked):** after cutting, assert per portal
   `sha256(original app-block bytes) == sha256(concat(function spans + glue span, document order))` —
   a span that silently changed while behaving identically on driver inputs cannot slip through
   (closes the N-4 green-but-corrupted-corpus door; same fail-loud precedent as the `url(` rule).
6. Prove the gate goes RED: planted-bad five (§5): (a)(b)(c) + N-1's (d)(e). Red outputs stored.
7. Create all nine worktrees (§6 mechanics) at `B`.
Done: 9 × (inventory + driver + §5-D double-run/sha pair + seed-sensitivity + before-captures)
exist; planted-bad five outputs attached; worktrees listed.

**Stages 1–9 — one portal each (parallel wave; disjoint by R4 + worktree). Common contract v3:**

> **Stage <N> — <Portal>.** You work ONLY in `/home/claudecode/plugga-wt/<slug>` (branch
> `stage/13056-<slug>`); never in the main checkout. Run `split.py <slug>`; run every §5 leg
> (with the §5-D harness, seed S1) against a local static server of your worktree; store outputs
> under `.audits/<run>/parity/<slug>/` (outside the product tree). One commit, explicit pathspecs
> only — `git add assets/pages/<slug>.css assets/pages/<slug> <portal>/index.html` (never `-A`,
> never `.`): `git -c user.name="code (13056.<N>)" -c user.email=code@agent-town.local commit -m
> "<Portal>: 1 fil = 1 funktion (MC 13056)"`. Do not dedupe/reformat (R3), do not touch R4 files,
> do not add `?v=` (F-5), do not modify or reseed the §5-D harness (its hash is fixed at stage 0).
> **Done** = all eight legs green for this portal, `interactions.json` byte-identical to the
> stage-0 baseline **under the §5-D harness**. **Return** = pointer (worktree path, commit sha, leg
> outputs) — the *integrator* lands and pushes.
> A post-split `index.html` that is ≥600 lines by the §3 METHOD carries the reason comment
> `<!-- hygiene: markup-only portal file, verbatim owner content (MC 13056) -->`
> **The waiver covers exactly the over-600 set emitted by stage 0 for base B — at the measured
> bases those are five files, named: `fysik/universum`, `fysik/ljud`, `fysik/rorelse-och-kraft`,
> `fysik/ljus`, `fysik/tryck`** (§3, §8).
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

## 5. Behavioural-parity gate v3 — every leg measures its own stated risk

Per portal, headless Chromium 1280×900, against a local static server of the exact commit. Before
run defines the contract at stage 0; after run must match **byte-identically — for G5, under the
§5-D determinism harness** (without it the byte-identical contract is unsatisfiable on 8 of 9
portals: N-1, demonstrated live in the evidence dir). "Compare screenshots" alone is not a leg;
each leg below is an instrument with an output file.

| Leg | Risk it measures | Instrument (exact) | Proof output |
|-----|------------------|--------------------|--------------|
| G1 ids | markup structure lost | `querySelectorAll('[id]')` → sorted list | `ids.json` diff = ∅ |
| G2 handlers | `on*` rewired/lost | sorted `TAG#id\|attr\|value` over DOM attributes | `handlers.json` diff = ∅ |
| G3 resolution | load order / scope broke a global (this plan's own new risk) | stage-0 inventory names → `typeof window[NAME]==='function'` on the live page | `resolve.json` all true, list identical |
| G4a head preservation | **cascade/CDN/config reordering** (v1's unmeasured claim; `!important` masks it from pixels, so measure the order itself) | ordered walk of `<head>`: `pos\|link\|script-src\|inline-sha256` per entry | `head-seq.json` before == after: **same position, same order, exactly one `style`→`link` substitution permitted at the pinned slot; any other head delta is gate RED** (amended 2026-12-04, MC 13073 — replaces the literal all-entries byte-identity leg, does not sit beside it; amendment note below). G5's byte-identical seeded interaction transcript remains the behavioural authority that the substitution is harmless |
| G4b script sequence | app-block replacement wrong: missing/duplicated/extra/dead script, deps not loaded | `document.querySelectorAll('script[src*="/assets/"]')` ordered src+defer vs **expected sequence computed from the inventory** (R6/R8) | `seq-diff.txt` empty |
| G5 interactions + coverage | behaviour; no-op clicks passing v1's leg-4 | driver **generated from the page's own inventory** (§4/2), executed under the §5-D harness; after each action record `id\|action\|state-after` (visible `[id]` sections, readout `textContent`, `className` of touched element); simultaneously CDP `Coverage.startPreciseCoverage` → `takePreciseCoverage`; then run the §5-D invariant pins | `interactions.json` before == after byte-identical (same shim/driver/seed hashes on both sides) AND invariants green AND `coverage.json`: hit count > 0 for **every** inventory function of the page; any exemption needs a mechanical `probe:` line (typed call + recorded output) in the same file. Deterministic pins (orchestrator-held): tryck solid sim 60 N / 0.10 m² → `solid-pressure-val` = **600 Pa**; skala 2 cm : 8 m → **1 : 400**; brak1 6/8 → **3/4** and förläng → **15/20**. **v2's "brak1 `currentQuizIndex` 0 → 1" pin is DELETED (N-1): that transition does not exist — `checkQuizAnswer` never touches the index; the real transition is the §5-D-I do/while pin.** The flip control is NOT hand-named: the inventory supplies it — `flipAllCards(true/false)` on atomfysik, `flipFlashcard()` on rorelse, `flipCard` on ljud/ljus/tryck/universum — and coverage proves it fired |
| G6 | visual cascade/box regression desktop | full-page screenshot, 1280-wide, pixel compare | zero diff, else describe-image text attached — not waved away |
| G7 | mobile regression | full-page screenshot, 375×812, pixel compare | as G6 (portals carry 0 `@media` rules — measured — so both widths must stay identical anyway) |

**G4a amendment — 2026-12-04 (MC 13073; owner scope ruling verbatim: *"Full split. 1 file =1 function"*).** v3's literal for this leg — `head-seq.json` before == after **byte-identical** — was self-contradictory with §2/§3/§8, which **require** the page's leftover `<style>` block to be extracted to `assets/pages/<slug>.css` (§3's after-count is computed on that basis): extraction necessarily turns one head entry from `style` into `link`, so no instrument passes both. Measured in one build wave, three builders on the same plan, two readings: **extracted** — `vinklar1` commit `c86bff4673a4a25916203fc67f32af79819fb6aa` (exactly one head-entry diff at the pinned slot, `5|style|448a175ff874dc04` → `5|link|../../assets/pages/vinklar1.css`; G5 byte-identical) and `brak1` commit `78021c515e4c2bcf30b537ba50436220040fc41f` (9/10 head entries byte-equal; the literal leg left declared RED in its log); **inline** — `skala` commit `86a8fc054f611863e108e83b12be4f05f4364e83` kept the css inline to satisfy the literal leg. **Ruling: extraction wins.** G4a now reads, in the row above: same position, same order, exactly one `style`→`link` substitution permitted at the pinned slot; any other head delta is gate RED. G5 (byte-identical seeded interaction transcript) remains the behavioural authority that the substitution is harmless. **This replaces the literal byte-identity leg of the head walk** — it is deleted from the contract, not kept beside the amendment; planted-bad (b) still holds (a head swap reorders → RED). No other gate leg, no §3 METHOD line, no stage-list text is changed by this amendment.

A stage failing any leg is **REVERTED**, not "mostly fine". **Gate trust** (fleet rule: prove RED) —
stage-0 **planted-bad five**, each planted in a scratch copy, red output stored beside the green
baseline: (a) mutate one id → G1/G2/G5 red; (b) swap two function-file tags **in `<head>`** → G4a AND
G4b red; swap two in **body** → G4b red (G4a walks `<head>` only — leg attribution pinned so a
builder never "fixes" a gate that was never tripped); (c) delete one function file from the page →
G3/G4b/G5 red; (d) flip `checkQuizAnswer`'s classification (`=== userRaw` → `!== userRaw`) →
G5 invariant pins red (measured: 6 violations on brak1, cycles 0–2 both branches — evidence
`n1-bad-run1.json`) and the byte-leg red against the frozen baseline, while the same checker is
green on clean code (`n1-clean-invariants.json`: `violations: []`) — non-vacuous on both sides;
(e) stub `Math.random` to a constant in a scratch driver → the §5-D seed-sensitivity check goes
RED, proving a dead/bypassed RNG cannot pass stage 0.

### §5-D — the determinism harness (N-1 closure)

**D-1 Facts (measured, §1 + §10):** quiz/flashcard content is `Math.random`-driven on 8/9 portals;
the ONLY entropy source in the corpus is `Math.random` (0 crypto, 0 Date). Therefore seeding exactly
that one function, before the portal's own scripts run, is sufficient for full determinism.

**D-2 Why a plain seed-at-load is NOT enough (measured live, this session, unchanged brak1):**
`cdn.tailwindcss.com` consumes the shared `Math.random` stream at timing-dependent counts (30 draws
captured in one load by the instrumented shim). Same seed, two fresh loads, naive shim →
transcripts **diverged at byte 745** (`n1-runB.json` vs `n1-runC.json`, kept in the evidence dir).
So the harness gives the portal its **own stream**:

**D-3 Mechanism (pinned — a builder may not choose a weaker version).** A test-harness shim,
**never shipped in the product** (lives in `.audits/` scratch / init-script; no stage commit
contains it; product tree unchanged):
- installed on **every navigation before any page script** via Playwright
  `page.add_init_script()` (CDP `Page.addScriptToEvaluateOnNewDocument`); for browser-MCP-only runs
  without an init-script API, the documented equivalent: serve the portal copy with the same shim
  as the **first `<script>` in `<head>`** — never a committed file;
- the shim (body pinned at stage 0, hash recorded): replaces `Math.random` with
  **mulberry32** on two streams classified by the call-site script URL from the error stack —
  **same-origin** (the portal page + future `assets/pages/…` files) consumes the seeded
  **PORTAL stream** (seed `S1 = 13056` for captures; sensitivity check uses `S2 = 99991`);
  **cross-origin** (CDN) consumes a separate fixed stream (seed 777) and can never shift the
  portal stream. Headless Chromium is already §5's pinned environment, so stack-format
  assumptions are bounded;
- **determinism proven at stage 0** (step 2b) before any capture, re-provable by knut: seed S1,
  fresh loads → byte-identical transcripts (measured on brak1: two loads, sha256
  `cccca7a22b7a85c240b90801e13a442a7651aa79f5abac6867cc66f90a5f813b` **equal**); seed S2 →
  transcript differs (first draw `idx 2` → `idx 1`), so the leg demonstrably exercises the real
  random draws, not a bypassed path.

**D-4 The before/after contract and what a "legitimate diff" is.** Before == after byte-identical
under identical `sha256(shim)+sha256(driver)+seed` — recorded beside both captures. **A legitimate
non-empty diff does not exist:** R3 makes the code byte-identical, D-3 makes the inputs identical,
so any diff is a real behaviour break (revert the stage) or a harness mismatch — and a
harness-mismatch claim must be *proven* by showing the double-run precondition (§4/2b) going red on
the disputed harness itself. Loosening the capture (dropping readouts, excluding quiz elements,
unpinning the seed) is forbidden — that is precisely the F-1 self-scoping hole.

**D-5 Invariant pins (seed-independent second layer, computed from live page state, never
hand-typed values):**
- quiz portals (brak1 / skala / vinklar1 — the S1 trio): after a real `generateQuizQuestion()`
  click: `currentQuizIndex ∈ [0, quizBank.length)` ∧ `≠ before` (the do/while at brak1:892-894
  guarantees a *change* — this replaces the false 0→1 pin) ∧ readout `textContent ==
  quizBank[currentQuizIndex].question` (non-empty); classification: accepted answer →
  emerald feedback branch; wrong sentinel `acceptedAnswers[0] + 'ÿ'` → rose branch; empty input →
  amber early-return branch. (`checkQuizAnswer` has no score — correctly, no score pin here.)
- universum: clicking the option at `quizData[currentQuizIndex].correct` advances
  `quiz-score-text` by **exactly one** (measured `Poäng: 0→1`); re-click does not advance
  (answered-lock); a wrong option does not advance; `shuffleCards()` conserves
  `flashcards.length` (measured 15 before/after across shuffle+next+flip+prev) and resets
  `currentCardIndex` to 0.
- deck portals (ljud / ljus / rorelse / tryck): a full flip cycle conserves deck length; the
  flip toggles the card's face class; values come from the stage-0 inventory.
- tryck generated quiz: generated `F ∈ {200…900}` step 100 ∧ `A ∈ {0.2, 0.5, 2, 4}` ∧ the shown
  pressure arithmetic is consistent with the displayed F/A (range/consistency check, seed-free).

**D-6 Why this still catches real breaks:** the byte-leg compares full transcripts under frozen
inputs (any behavioural drift shifts a readout); the invariant layer classifies correct/wrong/empty
inputs against the page's own bank — planted-bad (d) turns it red while clean code is green; the
seed-sensitivity check (stage 0, precondition for every capture) proves the harness cannot silently
degenerate into a bypassed RNG (planted-bad (e)).

## 6. Waves, worktrees, landing (unchanged from v2; F-2 closure holds per DA round 2)

```
serial:   MC 13055 landed (6986143) → MC 13054 already landed (tooling, blocks nothing)
serial:   Stage 0 at base B = HEAD at stage-0 start. For each slug:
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

- **MC 13055 (CSS hoist → `assets/portal.css`) — LANDED `6986143`** (hoist + partial Inter drop;
  Inter remains on ljud/ljus/rorelse/tryck → residual hygiene card per P2-2). Stage 0 re-measures
  §3 at its own base `B` (this table already IS `6986143`); any later base-move is handled by the
  pre-merge rebase (paths disjoint → no-op) and the stage-0 waiver re-derivation (§4/1).
- **MC 13054 (palette pipeline)** landed `285f826`; tooling only, blocks no stage.
- MC 13056 = this document. Implementation = one card per stage, opened in wave order.

## 8. What the owner actually buys — honest outcome + dissent (F-3 / N-2 closed)

**Recomputed under per-function granularity with the §3 METHOD (measured this session, both bases):**
- BEFORE: 9 files over the 600 hard gate, none waived → 9 red.
- v1's plan: **9 files over 600 after** (4 markup + 5 JS) all waived — the gate went green by
  reason comments. The DA was right, and v1's dissent calling it "4" was wrong.
- v2 (superseded): said "4 markup files >600 after" while its own R6 defer tags were missing from
  its own arithmetic — the same undercount disease one size smaller (N-2). v3 fixes the **method**
  (§3 METHOD: every added line counted), and re-derived every figure: **files >600 after = 5** —
  `universum 606, ljud 735, rorelse-och-kraft 785, ljus 786, tryck 802` (base `6986143`; at
  `285f826` the same 5 at 607/735/785/786/802 — the set is stable across the CSS hoist). Owner
  content, each carrying the labelled reason comment.
- **Zero JS files over 600 because the JS genuinely splits**: largest file 223 lines (under even
  the 250 hygiene target for all 161 function files); largest `_page.js` 358 (3 of 9 above the 250
  target — glue holding owner data tables — under the 400 ceiling). CSS max 40 post-hoist. So the
  600 gate goes red→green on all code by real size, and on **5** markup files by declared waiver.
- **Plain dissent, as losses not fine print: five `index.html` files REMAIN oversized after the full
  split — they are WAIVED, not shrunk.** Their size is owner markup the split only *adds* request
  lines to (the split cannot shrink a portal's content without violating the verbatim rule).
  The honest ceiling this plan delivers is therefore "repo passes the hard gate with **5** declared,
  labelled markup exceptions", not zero. Every other claim re-derives: repo passes the hard gate on
  172 JS + 9 CSS new files with zero waivers; every script file ≤223 lines named after its one
  function; `ljus.js` 1 213 does not exist in any form.
- Costs: per page 13–31 deferred script requests (byte payload unchanged, request count real —
  fine over HTTP/2 from the same origin, h2 on the served host is INFERRED not measured); a
  downloaded `index.html` no longer works offline and is worse than v1's layout — it needs ~20–40
  same-origin files, not 2; the "shared core" is still exactly 2 functions / 4 fewer files, because
  15 of 17 repeated names are behaviour variants (measured, twice); 181 new files means 181 paths
  to review in any future change. The owner chose this granularity knowingly ("Full split. 1 file
  =1 function") — none of it reverses the verdict, but these sentences are his to own, not ours.

## 9. Finding closures (adversarial round 1 → v2; adversarial round 2 → v3)

Round-1 findings (closures unchanged from v2, all confirmed by DA round 2 with evidence):
- **F-1 (P1) closed** (mechanism): G4a ordered-head measure, G7 mobile, inventory-derived coverage,
  planted-bad proofs. v2's *unsatisfiable byte-identical G5* was the hole N-1 named; closed by §5-D.
- **F-2 (P2) closed:** per-stage worktree + explicit pathspecs + single integrator (§6).
- **F-3 (P2) closed with corrected arithmetic in v3:** see §8 (the v2 closure carried N-2's wrong
  residual; the METHOD statement in §3 is what replaces hand-arithmetic).
- **F-4 (P2) closed:** R5 + measured G4a/G4b, corrected 615/922 spans, deleted wording.
- **F-5 (minor) closed:** mirror-regenerated `?v=`; `url(` fails loud in `split.py`.

Round-2 findings (this cycle):
- **N-1 (P1) closed — §5-D.** Determinism by seeded origin-classified `Math.random` (the corpus's
  only entropy source, measured); mechanism pinned incl. the naive-seed trap that round 2's own
  suggestion (plain seed) would still have hit (tailwind CDN stream pollution, measured); false
  `currentQuizIndex 0→1` pin deleted and replaced with the do/while transition that exists;
  invariants computed from live page state; double-run determinism proof + seed-sensitivity proof +
  planted-bad (d)/(e) red proofs in `.audits/20261203-2246-clean-code-audit-v3/`.
- **N-2 (P2) closed — §3 METHOD + recomputed §8:** 5 files >600, named individually on both bases,
  waiver scoped to exactly that set with the stage-0 re-derivation rule.
- **Round-2 N-3 (P3, reconciler tick vs spot-check) and N-4 (P4 list): not adopted this cycle, by
  orchestrator scope (this cycle closes N-1/N-2 only); recorded here so they stay visible.**
  Exception: N-4's reassembly-hash item IS adopted (it is a stage-0 line, §4/5) because R3 without
  it is a promise; the rest (N-3's mirrored-sha wait, N-4's `window.onload` sentence + G4b
  self-reference sentence) stays as DA-noted debt for the stage cards.

## 10. Re-measurement commands (knut)

```
wc -l index.html fysik/index.html matte/index.html fysik/*/index.html matte/*/index.html
for f in fysik/*/index.html matte/*/index.html; do grep -oE 'function [A-Za-z_$][A-Za-z0-9_$]*\(' $f; done | sort | uniq -c | sort -rn   # 167 defs
for f in fysik/*/index.html matte/*/index.html; do echo "$f $(grep -oE '\son[a-z]+=' $f | wc -l)"; done   # 210 total, 11–31
for f in fysik/*/index.html matte/*/index.html; do grep -c 'Math\.random\|crypto\.\|getRandomValues\|Date\.now\|new Date' $f; done   # entropy: 14,1,1,1,1,1,1,1,0 and NO crypto/Date hits
grep -c 'family=Inter' fysik/*/index.html matte/*/index.html                     # 0 on 5, 1 on ljud/ljus/rorelse/tryck (P2-2 residual)
grep -n 'const quizBank\|let currentQuizIndex' matte/brak1/index.html matte/skala/index.html matte/vinklar1/index.html
grep -n -A2 'DEFAULT_STATIC_INCLUDE' /home/claudecode/agent-town/infra/vm106/repo-visibility-hosting/mirror.py | head
grep -c assets hosting.yaml                                                      # must stay 0
# §3 METHOD re-derivation (markup-after incl. every added line) — instrument at
# .audits/20261203-2246-clean-code-audit-v3/scratch/measure_after.py; from repo alone:
#   base = wc -l − style-block lines − app-script lines + 1; final = base + (fn_tags+1) + (1 if ≥600)
git -C /home/claudecode/plugga worktree list                                     # 9 + main after stage 0 creation
```
