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

| Roll | Mörkt |
|---|---|
| Grund `--bg` | `#0b1220` |
| Panel `--bg-lift` | `#0f1a2e` |
| Text `--text` | `#eaf1fb` |
| Dämpad `--muted` | `#a7b8d2` |
| Svag `--faint` (små etiketter, ≥AA) | `#8a9bbb` |
| Accent **sky** (länkar/aktiv) `--sky` | `#57b1f6` |
| Sky stark `--sky-bright` | `#86cbff` |
| Accent **amber** (lampa/highlight) `--amber` | `#f4b761` |
| Amber stark `--amber-bright` | `#ffcf88` |
| På accent `--on-accent` | `#10182a` |
| Focus `--focus` | `#86cbff` |
| Korrekt `--ok` / Fel `--danger` | `#6ee7b7` / `#fda4af` |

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
