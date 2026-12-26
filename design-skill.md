# design-skill.md — Hallmark v2.0.0 System for CHAKRADHAR PATI

Derived from [`nutlope/hallmark`](https://github.com/nutlope/hallmark) (v2.0.0, **Grid** editorial material adapted strictly to the client's white + deep navy + royal/cobalt blue palette). This file locks the UI/UX design language across every route while preserving **100% of verified content, original images, logos, routes, and interactive wiring**.

---

## 1. Material & Posture

- **Source Skill:** Hallmark v2.0.0 (`Grid` base material — Swiss international editorial architecture)
- **Genre:** `editorial`
- **Posture:** `committed` (high-contrast white poster stock, deep navy blue-black ink, flat royal/cobalt fields, zero glow halos, zero purple-blue gradients)
- **Geometry:** Architectural square edges (`--radius-card: 0`, `--radius-control: 0`) where every section reads as a composed sheet hung on a 12-column grid. Supplied logos retain their exact native proportions and colors without distortion or recoloring.
- **Content Integrity:** **100% verbatim preservation** of all supplied facts, titles, captions, contact details, leadership roles, 9SFS 9-Step Method, all 99 communication domains, and all 10 original image assets in `public/assets/`.

---

## 2. Hallmark Floor Gates Enforced

1. **Tokenized Color & Type (Gate 48, 7a, 22):** Every color, surface, rule, and font family flows through OKLCH `:root` tokens declared in `src/index.css`. Zero literal hex values in JSX/CSS outside the token block.
2. **No `transition: all` (Gate 10a):** Only explicit GPU-friendly transitions (`transform`, `opacity`, `background-color`, `color`, `border-color`, `text-decoration-color`). Never animate `width`, `height`, `top`, or `left`.
3. **Clean Headings (Gate 38i, 38iii, 55a):** One weight, one style, and one color per heading. No single italic word or single colored word inside a roman heading. Stress comes from line breaks, scale jumps, or an accompanying secondary line.
4. **No Eyebrows or Tracked-Caps Labels (Gate 54, 67):** No small inert uppercase labels above headings. Labels, captions, table heads, tags, chips, and nav links use the body face (`Radio Canada`), sentence case, untracked.
5. **No Template Punctuation (Gate 63):** No middle-dot-joined meta strings (`A • B • C`), no decorative status dots, no arrows glued to inert text.
6. **Surface Ladder & No Nested Cards (Gate 4, 9, F24):** Sections separate by generous whitespace, a hairline rule, a flat paper step (`--color-paper-2`), or an edge-to-edge field (`--color-ink` or `--color-field`). Never a bordered card inside a card, never a hairline border under a wide soft shadow.
7. **Overflow & Grid Safety (Gate 34, 50, 44d):** `overflow-x: clip` on `html` and `body`. Never `100vw`. Image-bearing grid tracks use `minmax(0, 1fr)`. Containers capped at `1380px` (`max-w-[1380px]`) and centered.
8. **Accessibility & Focus (Gate 26a, 15, 27, 62):** Instant `:focus-visible` outlines at 3:1+ contrast, full `prefers-reduced-motion: reduce` support, content visible at rest without JavaScript dependency.
9. **Honesty & Real Material (Gate 46a, 70, 76):** Zero invented metrics, testimonials, dates, or social URLs. Contact form stays explicitly labeled as Demo Mode when `VITE_CONTACT_FORM_ENDPOINT` is unset. Local CMS explicitly states `localStorage` only (not cloud-synced).
10. **Copy & Hierarchy (Gate 25, F3, F6, F19, F26):** Running prose capped at `45–75ch`, `text-wrap: balance` on headings, `text-wrap: pretty` on body copy, `tabular-nums` on comparing numerals/codes, three weights in active use (`400`, `500`, `700`).

---

## 3. Token Specification (`OKLCH`)

```css
--color-paper: oklch(98.5% 0.004 252);       /* Poster white stock */
--color-paper-2: oklch(95.4% 0.008 252);     /* Subtle cool-silver well */
--color-paper-3: oklch(91.5% 0.012 252);     /* Deeper cool-grey surface */
--color-ink: oklch(18.5% 0.044 262);         /* Deep navy blue-black ink */
--color-ink-2: oklch(30% 0.032 260);         /* Secondary editorial ink */
--color-muted: oklch(46% 0.022 258);         /* Muted cool slate text (WCAG AA+) */
--color-rule: oklch(85.5% 0.014 254);        /* Crisp hairline rule */
--color-rule-strong: oklch(18.5% 0.044 262); /* Firm ink bar rule */
--color-field: oklch(43% 0.19 262);          /* Royal / Cobalt sheet field */
--color-field-2: oklch(36% 0.17 262);        /* Hover / deeper cobalt */
--color-field-ink: oklch(98.5% 0.004 252);   /* Crisp ink on cobalt/navy fields */
--color-accent: oklch(48% 0.2 262);          /* Electric cobalt signal */
--color-accent-ink: oklch(98.5% 0.004 252);  /* Text on accent fill */
--color-focus: oklch(48% 0.2 262);           /* High-contrast focus ring */
--color-notice-bg: oklch(96% 0.04 85);       /* Calm archival amber notice fill */
--color-notice-ink: oklch(28% 0.08 65);      /* Readable amber notice ink */
--color-notice-rule: oklch(80% 0.08 82);     /* Amber hairline rule */
--color-danger: oklch(48% 0.19 27);          /* Error text & edge */
--color-danger-bg: oklch(96.5% 0.025 27);    /* Error background */
--color-ok: oklch(44% 0.14 156);             /* Success icon/text */
--color-ok-bg: oklch(96% 0.03 156);          /* Success background */
```

---

## 4. Typography

- **Display:** `Radio Canada Big` (`400`, `700`) — tight tracking `-0.035em`, line-height `0.94–1.05`, sentence case, flush left.
- **Body / UI / Labels / Captions / Nav:** `Radio Canada` (`400`, `500`) — `16px–17px` body, line-height `1.55–1.65`, sentence case, untracked.
- **Outlier (Numerals & Codes only):** `JetBrains Mono` (`400`, `500`) — strictly for step numbers (`01`–`09`), domain codes (`01`–`99`), and key index figures with `tabular-nums`.

---

## 5. Layout & Section Language

- **Header:** Single-line architectural top bar (`72px`), crisp 2-line Grid wordmark (`CHAKRADHAR` / `PATI` beside a solid cobalt square mark), sentence-case nav links, restrained `CMS` action and primary square `Invite` button.
- **Hero (Stage / Poster Hybrid):** Flush-left display head (`CHAKRADHAR PATI`), crisp role row separated by clean whitespace/hairline rules (no middle dots), concise supplied intro, philosophy quote, two square actions (`Explore my journey` + `Invite for a session`), and the **unobstructed original keynote portrait (`01-chakradhar-hero.png`)** aligned squarely on column lines with a crisp caption beneath. Fits comfortably within `1280×800` without scrolling.
- **Section Transitions:** Alternate between **whitespace**, **full-bleed `--color-paper-2` wells**, **flat `--color-field` cobalt sheets**, **flat `--color-ink` navy sheets**, and **1px/2px horizontal hairline rules** — never repeating the exact same container treatment twice in a row.
- **Awards Gallery:** Curated museum-plate grid with crisp square frames, hairline rules, exact original photographs, exact captions, hover color shift on the frame (never zooming/cropping faces), and keyboard-accessible Lightbox (`Esc`, `←`, `→`).
- **9SFS EDUPRO:** Editorial sheet header on cobalt field, crisp ruled **9-Step Method** strip (`01`–`09`) with instant state swap panel, searchable **11-Category / 99-Domain** ruled catalogue (no colored rainbow gradient cards — clean category header bar in exact category key color from the infographic, hairline-ruled list beneath!), zoomable **Original Infographic Modal**, and ruled offerings ledger.
- **Footer:** Flat deep-navy mast sheet with wordmark, guiding philosophy, confirmed Instagram links (`@9sfs_edupro`, `@chakri_talks`), clean route lists, verified contact details, and utility actions (`Replay intro`, `Local CMS`).

---

## 6. Motion Rules

- **Preloader:** Short (`~1.8s`), architectural navy sheet reveal for `CHAKRADHAR PATI` using `transform` + `opacity` + one restrained white light bar sweep. Skippable via button or `Escape`, skipped immediately under `prefers-reduced-motion: reduce`, plays once per session.
- **UI States:** Instant focus rings (`transition: none` on outline). Controls shift color on `--dur-micro` (`120ms`) / `--dur-short` (`220ms`) using `--ease-out`. No bounce, no parallax, no infinite decorative loops, no hidden-by-default JS reveals.

---

## 7. Preserved Route & Content Inventory

All 9 routes stay intact: `/`, `/about`, `/awards`, `/ventures`, `/ventures/9sfs`, `/ventures/chakri-talks`, `/ventures/checkmate-ops`, `/school`, `/contact`.
All 10 images in `public/assets/`, all 4 awards & exact captions, all 7 leadership roles, all 6 expertise areas, all 11 9SFS categories & 99 domain items, all 9 steps, all 4 offerings, verified phone/email/address, business card, confirmed Instagram links, Chakri Talks placeholders, Checkmate Ops draft shell, Harshateja School profile, and Local CMS remain 100% intact.

