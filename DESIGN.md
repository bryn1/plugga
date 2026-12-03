# DESIGN.md — Plugga design system

**Källsanning för designsystemet.** Portalerna och de övriga vyerna ska återanvända
detta — inte hitta på ett andra system. Ändras token eller komponent, ändras de
**i `assets/plugga.css`** och i den här filen, i samma commit.

Kortlöst kort för nästa kort (portal-restyling): återanvänd klasserna och token
nedan, bygg inte ny CSS från noll. Källan är `assets/plugga.css`.

---

## Världen (art direction)

**"Ett studiebord under en varm lampa på kvällen."** Djup marinblå grund, varmt
bärnstensljus, himmelsblå interaktiva accenter, och **vänliga läroboksillustrationer**
som platåer (de genererade hjältarna). Världen är *committerad*: färgen bär ytan,
inte en accent på neutralt.

- Mörkt är valt för **användningsscenen** (plugga hemma på kvällen), inte för kategorin.
- Världen är **committerad mörk**: `color-scheme: dark`, ingen ljus-variant. De nio
  portalerna är mörka från grunden, så en ljus hub som lämnar över till mörka portaler
  vore en trasig värld. (Den tidigare graciösa dagsvarianten togs bort av ägarbeslut.)
- Illustrationarna är **rikta plattor**, inte bakgrundsmönster. Text står alltid på
  solid yta bredvid en bild — aldrig ovanpå en bild.

**Förbjudet att hitta på:** årskurs/"Åk …" någonstans ( stående ägarbeslut — vyerna
har bara ämnesnamn, t.ex. "Fysik"). Inga `<eyebrow>`-kickers ovanför en rubrik.

## Typografi

- **Ett enda familjebeslut: Nunito** (vänlig, rund, humanistisk — passar "vänlig
  lärobok"), laddas via Google Fonts i varje vy:s `<head>`. `--font-display` och
  `--font-body` pekar båda på Nunito. Stödjer å ä ö Å Ä Ö.
  *Notering:* i produktion bör typsnittet självhostas bredvid sidan (`@font-face`);
  Google Fonts länken är den mekanism som redan finns — behåll den, byt inte till
  en annan leverantör.
- Skala (rem): `--step--1 .8125 · 0:1 · 1:1.125 · 2:1.35 · 3:1.85`; `--display`
  `clamp(2.1rem, 5.2vw, 4.1rem)`. Rubrik `text-wrap: balance`, `letter-spacing -0.02em`.
- Brödtextens mått `--measure: 62ch`.

## Tokens (från `:root`; världen är mörk, ingen ljus overlay)

Färgvärdena i `:root` är **uppmätta ur konstnärerna**, inte valda av tycke —
se avsnittet `extracted-palette` nedan. Tabellens värden är de **tillämpade**
(clampade där contrast krävde det; samplet står bredvid).

| Roll | Mörkt |
|---|---|
| Grund `--bg` | `#091b2f` |
| Panel `--bg-lift` | `#17283a` |
| Text `--text` | `#aa9f8c` |
| Dämpad `--muted` | `#89827f` |
| Svag `--faint` (små etiketter, ≥AA) | `#808286` |
| Accent **sky** (länkar/aktiv) `--sky` | `#699aaf` |
| Sky stark `--sky-bright` | `#a2c0cd` |
| Accent **amber** (lampa/highlight) `--amber` | `#b88455` |
| Amber stark `--amber-bright` | `#d6b89c` |
| På accent `--on-accent` | `#071626` |
| Focus `--focus` | `var(--sky-bright)` |
| Korrekt `--ok` / Fel `--danger` | `#6ee7b7` / `#fda4af` (semantiska tillstånd, ej ur rampen) |

## extracted-palette — paletten mäts i konsten, inte väljs av tycke

**Regeln som gäller framtiden:** genereras konstnärerna om, körs
`python3 tools/extract-palette.py` om — **inte** handplockas hexar i CSS.
Skriptet (stdlib + Pillow, ingen nätverksaccess) kvantiserar varje PNG i
`assets/img/` (12 bilder: `plugga-hero`, `fysik-hero`, `matte-hero`, `kort-*`)
till 24 dominerande färger, väger rollförslag per pixeltäthet och klustrar
rollen över alla filer. `--json` ger maskintabellen, `--css` ger `:root`-blocket.
Ingen färg är hårdkodad i skriptet; alla tal kommer ut ur PNG:erna.

### Uppmätt — fil → hex → token

| Roll | Token | Samplat (uppmätt) | Tillämpat | Varför | Största källorna (andel av filen) |
|---|---|---|---|---|---|
| background | `--bg`/`--navy-900` | `#091b2f` | `#091b2f` | oförändrat | alla 12 Navy-grunder 57–70 % (kort-rorelse 69,9 · kort-ljud 62,0 · kort-tryck 60,8 · fysik-hero 60,4 …) |
| ink | `--text` | `#aa9f8c` | `#aa9f8c` | 6,65:1 mot grunden, AA utan clamp | plugga-hero 7,7 · kort-skala 5,5 · kort-universum 4,4 (papper/mässing i lampa) |
| muted | `--muted` | `#645a57` | **`#89827f`** | samplat 2,6:1 → **oläsbart**; ljust mot vitt tills 4,6:1 | kort-vinklar 9,6 · matte-hero 6,3 · kort-universum 6,3 |
| faint | `--faint` | `#3b3e45` | **`#808286`** | samplat (muted 45 % mot grunden) 1,62:1 → clampat till 4,51:1 | samma källor som muted |
| accent (kall) | `--sky` | `#699aaf` | `#699aaf` | 5,66:1, AA utan clamp | kort-ljus 7,8 (prismat) · kort-tryck 7,1 (ballongerna) · kort-skala 3,3 (kartvattnet) |
| warm (lampa) | `--amber` | `#b88455` | `#b88455` | 5,35:1 för stor text, AA utan clamp | kort-tryck 6,4 · kort-skala 5,7 · kort-vinklar 5,6 · kort-brak 5,1 (mässing/ljus) |
| på accent | `--on-accent` | `#071626` | `#071626` | 80 % av grunden; 5,62:1 på amber, 5,94:1 på sky | grundens källor |

Härledda rampmedlemmar räknas ur samplet, aldrig ur gammal CSS:
`--navy-950` = 0,55× grunden, `--navy-800` = grunden + 5,5 % vitt,
`--navy-700` = +12 %, `--sky-bright` = sky + 38 % vitt,
`--amber-bright` = amber + 42 % vitt, `--focus` = `var(--sky-bright)`.

### Contrastbesluten (samma par sida vid sida)

Två rollvärden kunde inte användas som de mättes, eftersom konsten månar
om sina mellantoners *skuggsida*: `--muted` samplat `#645a57` (2,6:1) och
`--faint` samplat `#3b3e45` (1,62:1) hamnade under AA 4,5:1 mot grunden.
Skriptet klämmer dem mot vitt till minsta läsvärda steg — tillämpat
`#89827f` (4,6:1) respektive `#808286` (4,51:1). Alla övriga applicationer
är samplet rakt av. Mörk text på accentytorna (`--on-accent`) kläms mot det
mörkare av de två accentfärgerna (den bindande begränsningen).

### Vad som står kvar som det är medvetet

Alfaytor (`--panel*`, `--line*`), semantiska tillståndsfärger (`--ok`,
`--danger` med ytor/streck), skugggeometri (`--shadow-*`) och vita
insetshöjningar är **transparens-/beteendetokens, inte rampnyanser** — de
följer inte extractionen. Graderingen i `body`-bakgrunden, `::selection`,
`.plate::after` och kortartens scrim räknas däremot från token via
`color-mix`, så den gamla paletten lever inte kvar i literals.

**Om konsten regenereras:** kör om `tools/extract-palette.py`, klistra
`--css`-blocket in i `:root`, uppdatera tabellerna i den här filen i samma
commit. Att handställa en färg för att "den var fin förut" bryter motregeln.

Radier `--radius 22px` / `--radius-sm 14px`. Skuggor är **neutral höjd** med offset
+ mjuk blur (`--shadow-1`, `--shadow-2`) — **inga färgade glödskuggor** (detektorn
flaggar dem som AI-slop). Accentfärger får leva som *färg* (bakgrund, rubrikaccent,
understrykning), inte som utglödande skugga.

## Komponenter (klasser i `assets/plugga.css`)

- `.masthead` + `.brand`/`.brand__mark`/`.brand__name`/`.brand__tag`; `.backlink`.
- `.hero` + `.hero__grid` (1.05fr / 1fr → en kolumn < 900px), `.hero__title`
  (`.display`), `.hero__underline`, `.hero__actions`, `.hero__art`.
- `.plate` — inramad illustration med lamsken-`::after` och bild `object-fit: cover`.
  Bildlänken är ett `<img>` med `width/height` och beskrivande `alt` (alt-text krävs).
- `.band` + `.band__head` (rubrik `--step-3` + lede). `.switch` **ämnesväljare**:
  `.switch__label`, `.switch__link`, aktiv = `.switch__link[aria-current="page"]`,
  tillbaka = `.switch__link.switch__all` (streckad).
- `.btn` `.btn--primary` (amber, neutral skugga) / `.btn--ghost` / `.btn--sm`.
- `.grid`/`.grid--wide` → 2 kolumner, en kolumn < 680px.
- **`.card`** — portal-/ämneskort. Bygg av: `.card__art` (valfritt bildband),
  `.card__top > .card__emoji + .card__head > .card__title + .card__sub`,
  `.card__desc`, `.card__cta` (pil `.arrow`). Hover: `translateY(-4px)` + pilen glider.
  Amber variant via `.card--accent-amber`.
- `.eyebrow` — **meta-etikett med egen mening**, ALDRIG en dekorativ kicker ovanför
  en rubrik (rubriken bär sin egen vikt).
- `.skip-link`, `.footer__in`.

## Kort — två hårda regler (bevisade kort probe-ar på dem)

1. **Varje portal- och ämneskort behåller klass-token:et `rounded-2xl`** på `<a>`:et
   (redan verifierade kort söker på det). Radien sätts även i `.card`, så den håller
   även om CDN:n är sen — men strängen `rounded-2xl` får inte försvinna.
2. **Kortkonst på ämnessidorna är en genererad tumnagel** (`assets/img/kort-*.png`)
   i ett `.card__art`-band (`.card--subject`), **inte** ovanpå rubriktexten. Emojin
   (`.card__emoji`) finns kvar i `.card__top` som komplement. Varje `<img>` bär
   `width/height` och en ärlig `alt`. (Tumnaglarna levererades av portal-kortet.)

## Tillstånd & tillgänglighet

`focus-visible`-ring global (`--focus`, offset 3px); `::selection` och skrollbar
temade från token; hopplänk (`.skip-link`); en `h1` per vy; `aria-current="page"` på
aktivt ämne; beskrivande `alt` på plattor. `@media (prefers-reduced-motion: reduce)`
stänger entréanimationen (`.rise`) — innehåll är synligt som standard.

## Rörelse

**En** arrangerad entré (`@keyframes rise`, fördröjning `.rise--1..4`) — inte samma
entré på varje sektion. Interaktion: kort-höjning + pil-glid. Inga spridda effekter.

## Ansvarig

- `assets/plugga.css` hålls **≤ 400 rader** (mål ~250–320). Dela om den växer.
- Portal-adaptern `assets/portal.css` är den tillåtna delningen: den bär **inga egna
  tokens**, bara regler som översätter portalernas Tailwind-nyttja till token ovan.
  Portalerna laddar `plugga.css` **före** `portal.css`. Lägg ny portalsemantik där,
  inte i `plugga.css`.
- Ladda inte in nya typsnitt/färgsystem — återanvänd token.
- `hosting.yaml` ändras ej; `assets/**` serveras redan av allowlist-mekanismen.
- Korta relativ-`href`:na till portalerna är orörda (`universum/ … tryck/`,
  `skala/ vinklar1/ brak1/`, hub: `fysik/ matte/`).
