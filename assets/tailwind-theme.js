/*
  Plugga — Tailwind theme override for the portals.

  WHY: each uploaded portal drives its look with Tailwind utility classes and the
  Play CDN (`cdn.tailwindcss.com`). The Play CDN reads `tailwind.config` and can be
  retargeted AFTER it loads. Overriding the COLOUR SCALES here — with concrete hexes,
  so Tailwind still computes every `bg-x-50/70`-style opacity variant — retargets the
  WHOLE incumbent world onto plugga's navy identity in one mechanism. It replaces a
  per-utility re-mapping, which could not cover the long tail of opacity variants and
  every colour family. The portal JS only toggles utility names (classList.add('bg-…')),
  never their colour, so re-aiming the palette changes how the world paints while every
  id, class-attribute, element and script stays untouched.

  Loaded by the portals AFTER `cdn.tailwindcss.com` and AFTER `assets/plugga.css`.
  No colours here are new to the design system: they are plugga's navy surfaces and
  sky/amber accents, plus two semantic states (green correct / red wrong). `white`/
  `black` are intentionally left alone; assets/portal.css handles those few tokens.
*/
tailwind.config = {
  theme: {
    extend: {
      colors: {
        // Neutral scale → navy SURFACES only (every step is a panel; steps never go
        // light). The portals use text-slate-900/600/500… as ink, which the palette
        // cannot disambiguate from bg-slate-900, so all neutral TEXT is re-tinted
        // light-on-navy in assets/portal.css instead.
        //
        // The top steps (700–900) sat at #22365a/#28406a/#2e4a78 — a brighter blue than
        // the committed navy ramp's brightest token (--navy-700 #273648). A body-size ink
        // cannot reach 7:1 on #2e4a78 while staying in a warm/cool family (it would have to
        // go near-white), and the owner raised the internal bar to 7:1 body / 5.5 secondary.
        // So the surface ceiling is pulled back onto the ramp itself: the lightest panel a
        // neutral card resolves to is now --bg-lift (--navy-800 #17283a), with --navy-700
        // reserved for the hover/raised state and --navy-950 for sunken wells. This is a
        // surface correction, not an ink change — the ink lift lives in plugga.css tokens.
        slate:   { 50:'#17283a',100:'#17283a',200:'#14243c',300:'#14243c',400:'#15263d',500:'#16273e',600:'#17283a',700:'#223049',800:'#17283a',900:'#17283a',950:'#0b1220' },
        gray:    { 50:'#17283a',100:'#17283a',200:'#14243c',300:'#14243c',400:'#15263d',500:'#16273e',600:'#17283a',700:'#223049',800:'#17283a',900:'#17283a',950:'#0b1220' },
        zinc:    { 50:'#17283a',100:'#17283a',200:'#14243c',300:'#14243c',400:'#15263d',500:'#16273e',600:'#17283a',700:'#223049',800:'#17283a',900:'#17283a',950:'#0b1220' },
        neutral: { 50:'#17283a',100:'#17283a',200:'#14243c',300:'#14243c',400:'#15263d',500:'#16273e',600:'#17283a',700:'#223049',800:'#17283a',900:'#17283a',950:'#0b1220' },
        stone:   { 50:'#17283a',100:'#17283a',200:'#14243c',300:'#14243c',400:'#15263d',500:'#16273e',600:'#17283a',700:'#223049',800:'#17283a',900:'#17283a',950:'#0b1220' },

        // Info accent family → sky. Surfaces are navy with a faint cool cast; the
        // text steps read as sky-bright on the navy world.
        blue:   { 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },
        indigo: { 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },
        sky:    { 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },
        cyan:   { 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },
        teal:   { 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },
        violet: { 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },
        purple: { 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },
        fuchsia:{ 50:'#0e2233',100:'#10283c',200:'#123049',300:'#173c5c',400:'#1e4d75',500:'#86cbff',600:'#57b1f6',700:'#86cbff',800:'#bfe0ff',900:'#e2f1ff',950:'#0e2233' },

        // Warm accent → amber (lamp highlight). Text steps are amber-bright.
        amber:  { 50:'#241a0d',100:'#2b200f',200:'#3a2a12',300:'#4a3617',400:'#5f461d',500:'#f4b761',600:'#f4b761',700:'#ffcf88',800:'#ffe1b3',900:'#fff0d6',950:'#241a0d' },
        orange: { 50:'#241a0d',100:'#2b200f',200:'#3a2a12',300:'#4a3617',400:'#5f461d',500:'#f4b761',600:'#f4b761',700:'#ffcf88',800:'#ffe1b3',900:'#fff0d6',950:'#241a0d' },

        // Semantic state: correct → green (kept green on purpose).
        emerald:{ 50:'#0e2a24',100:'#0e2f27',200:'#12362d',300:'#17453a',400:'#1e5a4b',500:'#6ee7b7',600:'#34d399',700:'#6ee7b7',800:'#a7f3d0',900:'#d1fae5',950:'#081f1a' },
        green:  { 50:'#0e2a24',100:'#0e2f27',200:'#12362d',300:'#17453a',400:'#1e5a4b',500:'#6ee7b7',600:'#34d399',700:'#6ee7b7',800:'#a7f3d0',900:'#d1fae5',950:'#081f1a' },
        lime:   { 50:'#0e2a24',100:'#0e2f27',200:'#12362d',300:'#17453a',400:'#1e5a4b',500:'#6ee7b7',600:'#34d399',700:'#6ee7b7',800:'#a7f3d0',900:'#d1fae5',950:'#081f1a' },

        // Semantic state: wrong → red (kept red on purpose).
        rose:   { 50:'#2a0f14',100:'#310f16',200:'#40131c',300:'#521722',400:'#6d1f2d',500:'#fda4af',600:'#fc8290',700:'#fda4af',800:'#fecdd3',900:'#ffe4e6',950:'#2a0f14' },
        red:    { 50:'#2a0f14',100:'#310f16',200:'#40131c',300:'#521722',400:'#6d1f2d',500:'#fda4af',600:'#fc8290',700:'#fda4af',800:'#fecdd3',900:'#ffe4e6',950:'#2a0f14' },
        pink:   { 50:'#2a0f14',100:'#310f16',200:'#40131c',300:'#521722',400:'#6d1f2d',500:'#fda4af',600:'#fc8290',700:'#fda4af',800:'#fecdd3',900:'#ffe4e6',950:'#2a0f14' },
      },
    },
  },
};
