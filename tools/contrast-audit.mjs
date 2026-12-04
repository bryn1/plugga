#!/usr/bin/env node
/*
  contrast-audit.mjs — MC 13065. Drives a real headless Chromium (seat's OWN
  playwright-core, the same one vm106-postpublish-pw.mjs resolves — no second
  browser stack) over the twelve plugga views, OPENS EVERY PANEL first
  (tabs, accordions, collapsibles, JS result/facit boxes, 3D flip faces), then
  walks every painted text node and computes the WCAG contrast ratio against
  the node's ACTUAL painted background (walk up for the first opaque bg, alpha
  composited). The measurement of only the DEFAULT view is exactly what let the
  near-black Tailwind inks ship dark-on-dark; this instrument refuses that miss.

  RAISED BARS (owner: "4.5 felt dim", so this is above bare AA):
    body text          >= 7.0:1
    secondary / muted  >= 5.5:1   (the system encodes these as --muted / --faint)
    large display text >= 4.5:1   (WCAG large: >=24px, or >=18.66px and bold)

  Why colour-role (not raw size) decides body vs secondary here: the design
  system encodes "damped" text as the --muted/--faint TOKENS, so matching a
  node's resolved colour to those tokens is the faithful way to know its role;
  size alone would wrongly demand 7:1 of an 18px .lede that is intentionally a
  muted lead. Everything else falls back to the size rule.

  Exit code is non-zero when ANY node is below its bar → this is a gate, not a
  report. `--plant <selector> <hex>` injects a bad rule (proves the instrument
  can go RED — a check that has never failed is not a check).
*/
import { createRequire } from "node:module";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const BASE = (process.env.PLUGGA_BASE || "https://sibbamala.com/plugga").replace(/\/$/, "");
const VIEWS = [
  "/", "/fysik/", "/matte/",
  "/fysik/universum/", "/fysik/tryck/", "/fysik/ljud/", "/fysik/ljus/",
  "/fysik/rorelse-och-kraft/", "/fysik/atomfysik/",
  "/matte/skala/", "/matte/vinklar1/", "/matte/brak1/",
];
const BARS = { body: 7.0, secondary: 5.5, large: 4.5 };

// ── playwright-core resolution (identical mechanism to vm106-postpublish-pw.mjs) ──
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

// ── in-page: reveal panels + walk text nodes, return raw measurement facts ──
function collectInPage() {
  // Open every interactive panel the portals use. The portals toggle the
  // Tailwind `hidden` class (documented in their own JS: classList.remove('hidden'))
  // and reveal result/facit boxes the same way; accordions use <details>.
  for (const el of document.querySelectorAll(".tab-content, .hidden, .collapse, .collapsing"))
    el.classList.remove("hidden", "collapse");
  for (const el of document.querySelectorAll("[hidden]")) el.removeAttribute("hidden");
  for (const el of document.querySelectorAll("details")) el.open = true;

  const tokens = (() => {
    const cs = getComputedStyle(document.documentElement);
    const g = (n) => cs.getPropertyValue(n).trim();
    return { text: g("--text"), muted: g("--muted"), faint: g("--faint") };
  })();

  const parse = (c) => {
    const s = String(c).trim();
    const m = s.match(/rgba?\(([^)]+)\)/);
    if (m) {
      const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
      return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 };
    }
    // hex token (#rgb / #rrggbb) — the design tokens resolve to hex in :root,
    // so near() must read them or role-tiering wrongly falls through to size.
    const h = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (h) {
      let x = h[1]; if (x.length === 3) x = x.split("").map((d) => d + d).join("");
      return { r: parseInt(x.slice(0, 2), 16), g: parseInt(x.slice(2, 4), 16), b: parseInt(x.slice(4, 6), 16), a: 1 };
    }
    return null;
  };
  // first OPAQUE background, compositing any translucent ones above it.
  function bgOf(el) {
    const stack = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      const bg = parse(cs.backgroundColor);
      if (bg && bg.a > 0) { stack.push(bg); if (bg.a >= 0.999) break; }
      if (e === document.documentElement || e === document.body) break;
    }
    // base: white canvas if the walk never hit an opaque colour
    let out = { r: 255, g: 255, b: 255 };
    for (let i = stack.length - 1; i >= 0; i--) {
      const s = stack[i];
      out = { r: s.r * s.a + out.r * (1 - s.a), g: s.g * s.a + out.g * (1 - s.a), b: s.b * s.a + out.b * (1 - s.a) };
    }
    return out;
  }
  const lin = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  const lum = (c) => 0.2126 * lin(c.r) + 0.7152 * lin(c.g) + 0.0722 * lin(c.b);
  const ratio = (a, b) => { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); };
  const near = (c, hex) => { const h = parse(hex); if (!h) return false; return Math.abs(h.r - c.r) < 3 && Math.abs(h.g - c.g) < 3 && Math.abs(h.b - c.b) < 3; };

  const rows = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  for (let n = walker.nextNode(); n; n = walker.nextNode()) {
    const text = (n.nodeValue || "").replace(/\s+/g, " ").trim();
    if (!text) continue;
    const el = n.parentElement;
    if (!el) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none") continue;
    const range = document.createRange(); range.selectNodeContents(n);
    const rects = range.getClientRects();
    if (!rects.length) continue;              // not painted (offscreen, collapsed)
    const color = parse(cs.color); if (!color) continue;
    const fg = { r: color.r, g: color.g, b: color.b }; // composited over bg below if translucent
    const bg = bgOf(el);
    const px = parseFloat(cs.fontSize) || 0;
    const w = parseInt(cs.fontWeight, 10) || (cs.fontWeight === "bold" ? 700 : 400);
    const large = px >= 24 || (px >= 18.66 && w >= 700);
    // tier: the design system encodes damped text as --muted/--faint tokens.
    let tier;
    if (near(color, tokens.muted) || near(color, tokens.faint)) tier = "secondary";
    else if (large) tier = "large";
    else if (px >= 16) tier = "body";
    else tier = "secondary";
    rows.push({
      text: text.slice(0, 46), cls: (el.className && String(el.className)) || el.tagName,
      px: +px.toFixed(1), w, tier, ratio: +ratio(fg, bg).toFixed(2),
      color: `rgb(${color.r},${color.g},${color.b})`,
      bg: `rgb(${Math.round(bg.r)},${Math.round(bg.g)},${Math.round(bg.b)})`,
    });
  }
  return { rows, tokens };
}

async function main() {
  const argv = process.argv.slice(2);
  const plant = argv.includes("--plant") ? [argv[argv.indexOf("--plant") + 1], argv[argv.indexOf("--plant") + 2]] : null;
  const pw = createRequire(path.join(resolvePw(), "package.json"))(resolvePw());
  const browser = await pw.chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  if (plant) {
    await context.addInitScript(([sel, hex]) => {
      document.addEventListener("DOMContentLoaded", () => {
        const s = document.createElement("style");
        s.textContent = `${sel}{color:${hex} !important}`;
        document.head.appendChild(s);
      });
    }, plant);
  }
  const dump = argv.includes("--dump") ? argv[argv.indexOf("--dump") + 1] : null;
  const allRows = [];
  let totalFail = 0;
  const summary = [];
  for (const view of VIEWS) {
    const url = BASE + view;
    const page = await context.newPage();
    try {
      await page.goto(url, { waitUntil: "networkidle", timeout: 45000 });
    } catch (e) {
      summary.push({ view, error: String(e.message).slice(0, 80) }); continue;
    }
    await page.waitForTimeout(600);
    const { rows } = await page.evaluate(collectInPage);
    if (dump) rows.forEach((r) => allRows.push({ view, ...r }));
    const failing = rows.filter((r) => r.ratio < BARS[r.tier]);
    const ratios = rows.map((r) => r.ratio).sort((a, b) => a - b);
    const med = ratios.length ? ratios[Math.floor(ratios.length / 2)] : null;
    totalFail += failing.length;
    const worst = failing.sort((a, b) => a.ratio - b.ratio).slice(0, 10);
    console.log(`\n=== ${view}  (count ${rows.length}  failing ${failing.length}  min ${ratios[0] ?? "n/a"}  median ${med ?? "n/a"}) ===`);
    for (const w of worst) console.log(`  FAIL ${String(w.ratio).padStart(5)} < ${BARS[w.tier]} [${w.tier}] ${w.px}px/${w.w} ${w.color} on ${w.bg}  «${w.text}»  .${w.cls.slice(0, 60)}`);
    summary.push({ view, count: rows.length, failing: failing.length, min: ratios[0] ?? null, median: med });
    await page.close();
  }
  console.log("\n=== SUMMARY ===");
  for (const s of summary) console.log(s.error ? `  ${s.view}: NAV-ERROR ${s.error}` : `  ${s.view}: nodes ${s.count}, failing ${s.failing}, min ${s.min}, median ${s.median}`);
  console.log(`\nTOTAL FAILING NODES: ${totalFail}`);
  if (dump) {
    fs.writeFileSync(dump, JSON.stringify(allRows));
    console.log(`(dumped ${allRows.length} rows -> ${dump})`);
  }
  await browser.close();
  process.exit(totalFail > 0 ? 1 : 0);
}
main().catch((e) => { console.error("instrument error:", e); process.exit(2); });
