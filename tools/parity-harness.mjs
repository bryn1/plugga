#!/usr/bin/env node
/*
  parity-harness.mjs — MC 13066 Stage 0 (plan docs/clean-code-audit.md §5-D).
  Determinism harness + baseline capture for the nine plugga portals: every later
  split stage is measured by re-running THIS file against a portal URL and diffing
  the baseline JSON it emits. NEVER shipped into a page: lives in tools/ only, and
  tools/ is not served (mirror.py DEFAULT_STATIC_INCLUDE has no tools/ glob —
  verified). One file = the harness + its capture legs (one concern: portal parity
  measurement).

  DETERMINISM ROUTE SHIPPED (orchestrator-binding, DA F-c3-1 "simpler route"):
    1. the cdn.tailwindcss.com request is ABORTED (page.route) — the CDN consumed
       the shared Math.random stream at timing-dependent counts (§5-D D-2, the
       naive-seed trap); with it aborted, the only Math.random consumer left is
       the page's own same-origin code.
    2. window.tailwind is stubbed so inline `tailwind.config = {…}` assignments
       (atomfysik, rorelse) still execute verbatim.
    3. ONE seeded Math.random stream (mulberry32) installed via addInitScript.
    NO error-stack origin classification (the document's fallback) — the double
    run proves this route sufficient; §5-D D-3's variant stays the fallback.
    4. rAF + setTimeout + performance.now are driven by a synthetic clock stepped
       by the harness (__harnessStep) — needed for the 4 rAF portals (rorelse also
       hits performance.now); wall-clock frame counts would make their transcripts
       diverge. Fixed step counts, so still fully deterministic.
  The addInitScript Promise is AWAITED before page.goto (DA F-c3-2/3: racing it
  produced a measured false divergence). Seed: 13056 (captures) / 99991
  (sensitivity). Exit 1 = gate RED (uncovered function or invariant violation) —
  a gate that has never gone red is not a gate.
*/
import { createRequire } from "node:module";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";

const SEED_CAPTURE = 13056;

function resolvePw() {
  if (process.env.PLAYWRIGHT_CORE_DIR) return process.env.PLAYWRIGHT_CORE_DIR;
  const roots = ["/home/claudecode/opt/deepseek-harness", "/home/hermes/deepseek-harness"];
  for (const r of roots) {
    const pnpm = path.join(r, "node_modules/.pnpm");
    try {
      const hit = fs.readdirSync(pnpm).find((d) => d.startsWith("playwright-core@"));
      if (hit) return path.join(pnpm, hit, "node_modules/playwright-core");
    } catch { /* root absent */ }
  }
  throw new Error("playwright-core not resolvable; set PLAYWRIGHT_CORE_DIR. BLOCKED.");
}

// ── page-side shim: runs before ANY page script (addInitScript), never committed to a page ──
function SHIM(seed) {
  // one seeded Math.random stream — mulberry32
  const mulberry32 = (a) => () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  Math.random = mulberry32(seed >>> 0);
  window.tailwind = {}; // inline `tailwind.config = {…}` keeps executing; CDN request is aborted
  // synthetic clock: page timers + rAF advance only when the harness steps
  let vClock = 1000, tid = 1;
  const timers = [], raf = new Map();
  window.setTimeout = (fn, d = 0) => { const id = tid++; timers.push({ id, at: vClock + Math.max(0, +d || 0), fn }); return id; };
  window.clearTimeout = (id) => { const i = timers.findIndex((t) => t.id === id); if (i >= 0) timers.splice(i, 1); };
  window.requestAnimationFrame = (fn) => { const id = tid++; raf.set(id, fn); return id; };
  window.cancelAnimationFrame = (id) => raf.delete(id);
  Object.defineProperty(window.performance, "now", { value: () => vClock, configurable: true, writable: true });
  window.__harnessErrors = [];
  const safe = (fn, arg) => { try { fn(arg); } catch (e) { window.__harnessErrors.push(String(e && e.message || e)); } };
  window.__harnessStep = (ms) => {
    vClock += ms;
    for (let guard = 0; guard < 10000; guard++) {
      const due = timers.filter((t) => t.at <= vClock).sort((a, b) => a.at - b.at || a.id - b.id)[0];
      if (!due) break;
      timers.splice(timers.indexOf(due), 1);
      safe(due.fn);
    }
    const batch = [...raf.entries()].sort((a, b) => a[0] - b[0]);
    raf.clear();
    for (const [, fn] of batch) safe(fn, vClock);
  };
  window.__baseWinFns = Object.getOwnPropertyNames(window); // taken AFTER the shim: excludes it
}

// ── generated interaction driver: built from the page's OWN markup, nothing hand-typed ──
function DRIVER() {
  const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
  // fnv1a-64 in two Math.imul lanes (no BigInt: this runs over ~200KB per step):
  // cheap deterministic state hash (evidence shas are sha256 over the transcript, node-side)
  const hash = (s) => {
    let h1 = 0x811c9dc5, h2 = 0x01000193;
    for (let i = 0; i < s.length; i++) {
      const c = s.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193);
      h2 = Math.imul(h2 + c, 0x85ebca6b) ^ (h2 >>> 13);
    }
    return (h1 >>> 0).toString(16).padStart(8, "0") + (h2 >>> 0).toString(16).padStart(8, "0");
  };
  const state = () => {
    const parts = [];
    for (const el of document.querySelectorAll("[id]"))
      parts.push(`${el.id}|${[...el.classList].sort().join(" ")}|${norm(el.textContent)}`);
    return hash(parts.join("\n"));
  };
  const FIRE = {
    onclick: (el) => el.click(),
    oninput: (el) => el.dispatchEvent(new Event("input", { bubbles: true })),
    onchange: (el) => el.dispatchEvent(new Event("change", { bubbles: true })),
    onkeydown: (el) => el.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true })),
    onsubmit: (el) => (el.requestSubmit ? el.requestSubmit() : el.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }))),
  };
  const ATTRS = Object.keys(FIRE);
  const BUDGET_ATTR = 14, BUDGET_PROP = 16, CAP = 3000;
  // Candidate inventory, regenerated from the LIVE DOM every step (never hand-typed):
  //  - every on* attribute value in the DOM;
  //  - every JS-PROPERTY handler (measured: btn.onclick = () => selectAnswer/selectQuizOption
  //    re-rendered options + atomfysik card wrappers — invisible to attribute scans).
  // Selection: FIFO queue, document order, each key drained to its budget before the
  // next key, keys re-rendered into existence enqueue at the tail. (Round-robin was
  // tried first and LIVELOCKED the universum quiz: restartQuiz fires every cycle and
  // resets the index, so a fair policy never reaches the last question — FIFO passes
  // the quiz to its end while restarts ride at the tail.) Deterministic + terminating:
  // finite deterministic states × finite per-key budget + CAP.
  const candidates = () => {
    const out = [];
    const all = document.querySelectorAll("*");
    for (let i = 0; i < all.length; i++) {
      const el = all[i];
      for (const a of ATTRS) {
        if (!el.hasAttribute(a)) continue;
        out.push({ key: `A|${a}|${norm(el.getAttribute(a))}`, el, fire: FIRE[a], budget: BUDGET_ATTR });
      }
      for (const p of ["onclick", "oninput", "onchange"]) {
        if (typeof el[p] !== "function") continue;
        const par = el.parentElement;
        const pos = par ? [...par.children].indexOf(el) : -1;
        // parent-text signature: JS re-renders (quiz questions) surface as NEW keys
        // with fresh budget; a static card grid keeps one key and stops at budget.
        const parSig = par ? par.id || par.tagName || "" : "";
        const renderSig = hash(parSig + "~" + norm(par ? par.textContent : ""));
        out.push({ key: `P|${parSig}|${pos}|${p}|${renderSig}`, el, fire: (e) => e.click(), budget: BUDGET_PROP });
      }
    }
    return out;
  };
  const counts = new Map();
  const queue = [];
  const seen = new Set();
  const lines = [];
  // pass 1a: generated input fill — fill every EMPTY text input/textarea with the
  // sentinel 'x' (non-empty wrong-answer for quiz portals; deterministic). This runs
  // BEFORE the handler queue so the drained onkeydown Enter reaches the answer
  // classification with 'x' — without it the classification branch never runs in
  // the driver, and planted-bad (d) (flipped === in checkQuizAnswer) could not
  // turn the BYTE leg red (§5).
  const fills = () => document.querySelectorAll("input[type=text],input[type=tel],input[type=search],input:not([type]),textarea");
  for (let pos = 0; pos < fills().length; pos++) {
    const el = fills()[pos];
    if (el.value !== "") continue;
    el.value = "x";
    lines.push(`F|${el.tagName.toLowerCase()}#${el.id || ""}|${pos}|${state()}`);
  }
  // Handlers clear fields (generateQuizQuestion resets the input) — keep empty text
  // fields filled with the sentinel so the classification branch runs on EVERY
  // Enter/submit fire, deterministically, in both clean and mutated runs.
  const fillAll = () => {
    const els = fills();
    for (let i = 0; i < els.length; i++) if (els[i].value === "") els[i].value = "x";
  };
  for (let iter = 0; iter < CAP; iter++) {
    const cands = candidates();
    for (const c of cands) if (!seen.has(c.key)) { seen.add(c.key); queue.push(c.key); }
    let head = -1;
    for (let i = 0; i < queue.length; i++) {
      const n = counts.get(queue[i]) || 0;
      const budget = queue[i].startsWith("P|") ? BUDGET_PROP : BUDGET_ATTR;
      if (n >= budget) { queue.splice(i--, 1); continue; }
      head = i; break;
    }
    if (head === -1) break;
    const key = queue[head];
    const cand = cands.find((c) => c.key === key);
    if (!cand) { queue.splice(head, 1); continue; } // key's element vanished: drop
    counts.set(key, (counts.get(key) || 0) + 1);
    fillAll();
    try { cand.fire(cand.el); } catch (e) { window.__harnessErrors.push("driver:" + String(e && e.message || e)); }
    window.__harnessStep(50);
    lines.push(`${key}|${counts.get(key)}|${state()}`);
  }
  // pass 2: registered addEventListener handlers (measured: 'input' on ljus/rorelse
  // sliders, none else) — fire input+change on every form control by position.
  fillAll();
  const controls = () => document.querySelectorAll("input,select,textarea");
  for (let pos = 0; pos < controls().length; pos++) {
    const el = controls()[pos];
    try {
      el.dispatchEvent(new Event("input", { bubbles: true }));
      el.dispatchEvent(new Event("change", { bubbles: true }));
    } catch (e) { window.__harnessErrors.push("listener:" + String(e && e.message || e)); }
    window.__harnessStep(50);
    lines.push(`L|${el.tagName.toLowerCase()}#${el.id || ""}|${pos}|${state()}`);
  }
  // pass 3: window resize (measured: resize listeners on ljud/ljus/rorelse/tryck).
  window.dispatchEvent(new Event("resize"));
  window.__harnessStep(50);
  lines.push(`R|window|resize|${state()}`);
  return lines;
}

// ── baseline capture legs (field names mirror plan §5) ──
function INVENTORY() {
  const norm = (s) => (s || "").replace(/\s+/g, " ").trim();
  const ids = [...document.querySelectorAll("[id]")].map((e) => e.id).sort();
  const handlers = [];
  const seen = new Set(window.__baseWinFns); // shim's pre-page-script snapshot
  for (const el of document.querySelectorAll("*"))
    for (const at of el.attributes)
      if (/^on[a-z]+$/i.test(at.name))
        handlers.push(`${el.tagName.toUpperCase()}${el.id ? "#" + el.id : ""}|${at.name.toLowerCase()}|${norm(at.value)}`);
  const windowFnNames = Object.getOwnPropertyNames(window)
    .filter((n) => !seen.has(n) && typeof window[n] === "function").sort();
  const sha = (s) => { // head-seq inline hashes (D-3 pin: deterministic content hash)
    let h = 0xcbf29ce484222325n;
    for (let i = 0; i < s.length; i++) { h ^= BigInt(s.charCodeAt(i)); h = (h * 0x100000001b3n) & 0xffffffffffffffffn; }
    return h.toString(16);
  };
  const headSeq = [...document.head.children].map((el, pos) => {
    if (el.tagName === "LINK") return `${pos}|link|${el.getAttribute("href") || ""}`;
    if (el.tagName === "SCRIPT")
      return el.src ? `${pos}|script-src|${el.getAttribute("src")}` : `${pos}|script-inline|${sha(el.textContent)}`;
    if (el.tagName === "STYLE") return `${pos}|style|${sha(el.textContent)}`;
    return `${pos}|${el.tagName.toLowerCase()}`;
  });
  return {
    ids, handlers: handlers.sort(), windowFnNames, headSeq,
    harnessErrors: [...new Set(window.__harnessErrors || [])].sort(),
  };
}

// ── §5-D invariant pins, quiz trio (planted-bad target leg: classification branches) ──
function PINS() {
  const fb = document.getElementById("quizFeedback");
  const input = document.getElementById("quizUserInput");
  if (!fb || !input || typeof checkQuizAnswer !== "function" ||
      typeof generateQuizQuestion !== "function" || typeof quizBank === "undefined")
    return { applicable: false, violations: [] };
  const v = [];
  const cls = () => String(fb.className || "");
  const before = currentQuizIndex;
  generateQuizQuestion();
  const after = currentQuizIndex, q = quizBank[after];
  if (!(after >= 0 && after < quizBank.length)) v.push(`idx-range:${after}`);
  if (after === before && quizBank.length > 1) v.push(`idx-no-change:do-while-pin:${after}`); // N-1 pin
  if (!q || !q.question || document.getElementById("quizQuestionText").textContent !== q.question)
    v.push("readout-mismatch");
  const check = (value, want, label) => {
    input.value = value;
    checkQuizAnswer();
    if (!cls().includes(want)) v.push(`${label}-not-${want}:${cls().slice(0, 80)}`);
  };
  check("", "bg-amber-50", "empty");
  const accepted = (q && q.acceptedAnswers && q.acceptedAnswers[0]) || "0";
  check(accepted, "bg-emerald-50", "accepted");
  check(accepted + "ÿ", "bg-rose-50", "wrong-sentinel");
  return { applicable: true, violations: v };
}

function arg(name, dflt) {
  const i = process.argv.indexOf(name);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : dflt;
}

async function main() {
  const url = arg("--url", null);
  if (!url) { console.error("usage: parity-harness.mjs --url URL [--slug S] [--seed N] [--out f.json]"); process.exit(2); }
  const slug = arg("--slug", url.replace(/\/+$/, "").split("/").pop() || "portal");
  const seed = Number(arg("--seed", String(SEED_CAPTURE)));
  const out = arg("--out", null);
  const pw = createRequire(path.join(resolvePw(), "package.json"))(resolvePw());
  const browser = await pw.chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  // simple route step 1: abort the Tailwind CDN (its Math.random draws were the measured
  // stream-polluter); nothing else is aborted — fonts/icons/unpkg are not entropy sources.
  await page.route("**/*cdn.tailwindcss.com**", (r) => r.abort());
  // V8 precise JS coverage via Playwright's API (this chromium build exposes the
  // Coverage CDP domain only through it — raw Coverage.startPreciseCoverage 404s)
  await page.coverage.startJSCoverage({ resetOnNavigation: false });
  // AWAIT the init script before goto (DA F-c3-2/3: racing it produced a false divergence)
  await page.addInitScript(SHIM, seed);
  await page.goto(url, { waitUntil: "load", timeout: 45000 });
  for (let i = 0; i < 8; i++) await page.evaluate(() => window.__harnessStep(50)); // fixed settle
  const transcript = await page.evaluate(DRIVER);
  const inv = await page.evaluate(INVENTORY);
  const pins = await page.evaluate(PINS);
  const html = await page.content();
  const sourceFnNames = [...new Set([...html.matchAll(/function\s+([A-Za-z_$][\w$]*)\s*\(/g)].map((m) => m[1]))].sort();
  const cov = await page.coverage.stopJSCoverage();
  await browser.close();

  const hits = {};
  for (const s of cov || [])
    for (const f of s.functions || [])
      if (f.functionName && (inv.windowFnNames.includes(f.functionName) || sourceFnNames.includes(f.functionName))) {
        const c = (f.ranges && f.ranges[0] && f.ranges[0].count) || 0;
        hits[f.functionName] = Math.max(hits[f.functionName] || 0, c);
      }
  const uncovered = inv.windowFnNames.filter((n) => !(hits[n] > 0));
  const transcriptText = transcript.join("\n");
  const record = {
    meta: { url, slug, seed, chromium: browser.version(), harnessSha256: sha256File(new URL(import.meta.url).pathname) },
    ids: inv.ids,
    sourceFnNames,
    windowFnNames: inv.windowFnNames,
    handlers: inv.handlers,
    headSeq: inv.headSeq,
    transcriptSha256: sha256Str(transcriptText),
    transcript,
    coverageHits: hits,
    uncovered,
    violations: pins.violations,
    pinsApplicable: pins.applicable,
    harnessErrors: inv.harnessErrors,
  };
  if (out) fs.writeFileSync(out, JSON.stringify(record, null, 1) + "\n");
  const red = uncovered.length > 0 || pins.violations.length > 0;
  console.log(`PARITY ${slug}: seed=${seed} steps=${transcript.length} fns=${inv.windowFnNames.length} ` +
    `uncovered=${uncovered.length} violations=${pins.violations.length} transcript-sha=${record.transcriptSha256}` +
    (out ? ` -> ${out}` : ""));
  if (uncovered.length) console.log(`  RED uncovered: ${uncovered.join(", ")}`);
  if (pins.violations.length) for (const x of pins.violations) console.log(`  RED violation: ${x}`);
  process.exit(red ? 1 : 0);
}
const sha256Str = (s) => crypto.createHash("sha256").update(s).digest("hex");
const sha256File = (p) => sha256Str(fs.readFileSync(p));
main().catch((e) => { console.error("harness error:", e); process.exit(2); });
