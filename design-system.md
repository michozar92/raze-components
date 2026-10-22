# Raze Finance design system

The single source of truth for building on the Raze Finance Webflow site. **Written in reverse (phase 4, 2026-10-22) from the live site**: section 1 to 3 record what exists today, then each section ends with a **Proposed tidy-up**. Nothing proposed has been applied yet. When the Webflow Variables panel and this file disagree, the Webflow panel wins and this file gets updated.

**Rule for this project: approved visuals do not change.** Every tidy-up must render identically (same colour, size, spacing). Variables are added or renamed, never re-valued, unless the user says otherwise. Check each batch with before/after screenshots in the Designer before moving on.

Breakpoints follow Webflow: **Desktop** (base) / **Tablet** ≤991px / **Mobile landscape** ≤767px / **Mobile portrait** ≤479px. The live CSS also has a few `min-width` rules for 1440px and 1920px.

---

## 1. Variables

### Colours (renamed 2026-10-22, values unchanged), collection "Base collection" (`collection-a25e05aa-0aba-520f-f9ae-bfe3ebc8002d`), one mode
Renaming changed the CSS names, e.g. `--dark-grey` is now `--brand--navy`. Class bindings follow by ID (checked). Do not use the old CSS names in embeds or custom code. The site's custom code (Typekit link and Google Tag Manager only) uses none.

| Variable | CSS name | Value | Was | Use |
|---|---|---|---|---|
| Brand/Navy | `--brand--navy` | `#0a0d1c` | Dark Grey | Page and dark section background |
| Brand/Purple | `--brand--purple` | `#2b0e5c` | Accent colour | Accent background, hover fills |
| Brand/Lavender white | `--brand--lavender-white` | `#f0edff` | off-white | Light text on dark |
| Neutral/White smoke | `--neutral--white-smoke` | `whitesmoke` | White Smoke | Light section background |
| Neutral/Charcoal | `--neutral--charcoal` | `#231f20` | Raze Grey | Dark text, dark cards |
| Neutral/Charcoal 55 | `--neutral--charcoal-55` | `#231f20` at 55% | Raze Grey 50% | Overlays |
| Neutral/White | `--neutral--white` | `#ffffff` | new | Not bound anywhere yet (live CSS uses raw `#fff` 60 times) |
| Neutral/Black | `--neutral--black` | `#000000` | new | Not bound anywhere yet (raw `#000` 14 times) |
| Accent/Coral | `--accent--coral` | `#f26d6d` | Raze Coral | Gradient card tint |
| Accent/Red | `--accent--red` | `#ee312e` | Raze Light Red | Highlights |
| Accent/Dark red | `--accent--dark-red` | `#cd2026` | Raze Dark Red | Unused in published CSS: keep or remove (ask) |
| Accent/Orange | `--accent--orange` | `#f3702b` | Raze Dark Orange | Stat cards |
| Accent/Light orange | `--accent--light-orange` | `#f8982d` | Raze Light Orange | Stat cards |

The collection is still called "Base collection": the MCP cannot rename a collection. Rename it to `Colours` by hand in the Variables panel (double-click the name).

Old reference (before the rename), usage counts in the published CSS on 2026-10-22: Dark Grey 27, Accent colour 13, White Smoke 8, Raze Dark Orange 8, off-white 6, Raze Light Orange 5, Raze Grey 4, Raze Grey 50% 3, Raze Light Red 2, Raze Coral 1, Raze Dark Red 0.

Colours still typed as raw values in the live CSS (counts from the published stylesheet, 2026-10-22): `#fff` 60, `#000` 14, `#ddd` 6, `#222` 6, `#333` 4, `#ccc` 4, `#161616` 4, `#4a3aff` 4 (likely template leftovers), `#160042` 3, `#0a0d1c` 3 (a variable already exists), plus about 30 other one-offs. Gradients use raw stops such as `#180831`, `#5a00bb`, `#2c0d5e`, `#f3e4d5`.

### Still to add (proposed)
Gradients and shadows containing variables get mangled by the API, so gradients stay in the Global Styles embed (section 3). Greys (`#ddd`, `#ccc`, `#333`, `#222`, `#161616`): add once we see where each is used. `#4a3aff` and `#3898ec` look like Webflow template leftovers: check on canvas before binding or removing.

### New collections (created 2026-10-22, step 3). Not bound to any class yet, so nothing on the site changed
Modes: Typography has Tablet, Mobile landscape and Mobile portrait attached to the Webflow breakpoints. Layout has the same three modes but they are plain modes (the breakpoint auto-attach was rejected for a second collection). To use them, set the Layout modes per breakpoint on the wrapper class once we bind anything (field note: Typography modes go on `body`, Layout modes on the page wrapper class).

**Typography** (`collection-db33b826-d243-9983-4816-a370c5c036db`)
| Variable | CSS name | Desktop | Tablet | Mobile landscape | Mobile portrait | Matches live |
|---|---|---|---|---|---|---|
| Font/Heading | `--_typography---font--heading` | tt-commons-pro | | | | headings, buttons, tags |
| Font/Body | `--_typography---font--body` | Arial | | | | body text |
| Type/Display | `--_typography---type--display` | 120px | 90px | 75px | 66px | `heading-style-xxlarge` |
| Type/H1 | `--_typography---type--h1` | 65px | same | same | same | H1 tag |
| Type/H2 | `--_typography---type--h2` | 50px | same | same | same | H2 tag |
| Type/H3 | `--_typography---type--h3` | 40px | same | same | same | H3 tag |
| Type/H4 | `--_typography---type--h4` | 22px | same | same | same | H4 tag |
| Type/H4 large | `--_typography---type--h4-large` | 30px | 28px | 24px | 24px | `heading-style-h4` |
| Type/H6 | `--_typography---type--h6` | 25px | same | same | same | H6 tag |
| Type/Body | `--_typography---type--body` | 16px | same | same | same | `p` (the live CSS has a 14px body size at some breakpoint; not confirmed which, so not modelled) |

**Layout** (`collection-9efb12ee-aa31-4dca-2f38-221c140c83cb`)
| Variable | CSS name | Desktop | Tablet | Mobile landscape | Mobile portrait | Matches live |
|---|---|---|---|---|---|---|
| Space/Global gutter | `--_layout---space--global-gutter` | 5% | 5% | 5% | 5% | `padding-global` |
| Space/Section large | `--_layout---space--section-large` | 125px | 80px | 64px | 64px | `padding-section-large` (4rem = 64px) |

**Shape** (`collection-00809b97-a84f-4212-12dd-909008032578`, no modes)
| Variable | CSS name | Value | Matches live |
|---|---|---|---|
| Radius/Small | `--_shape---radius--small` | 10px | cards, stat cards, `btn` |
| Radius/Medium | `--_shape---radius--medium` | 12px | `frosted-glass` |
| Radius/Large | `--_shape---radius--large` | 16px | seen 11 times in live CSS |
| Radius/Pill | `--_shape---radius--pill` | 100px | `primary-btn` |

Collections `Typography`, `Layout` and `Shape` follow the playbook names; the colours are still in "Base collection" (rename to `Colours` by hand).

### Fonts
Today: **TT Commons Pro** via Adobe Fonts (Typekit kit `qqp6dmf`, loaded from `https://use.typekit.net/qqp6dmf.css`) for headings, buttons and tags. Body text is **Arial / Helvetica Neue / Helvetica**. No fonts are uploaded to the Webflow font manager (checked 2026-10-22).

Proposed (collection `Typography`, font-family variables need static values):
| Variable | Family | Weights in use | Use |
|---|---|---|---|
| `Font/Heading` | tt-commons-pro, sans-serif | 400, 600, 700 | Headings, buttons, tags |
| `Font/Body` | Arial, Helvetica Neue, Helvetica, sans-serif | 400 | Body text |

Keep the Adobe kit as the font source (we have no font files). Open question: who owns the Adobe Fonts account.

### Type sizes (today, from global tag and utility styles)
| Style | Desktop | Tablet | Mobile landscape | Mobile portrait | Line height |
|---|---|---|---|---|---|
| H1 | 65px | n/a (not overridden) | | | 0.95 |
| H2 | 50px | | | | 1 |
| H3 | 40px (white) | | | | 30px |
| H4 | 22px, weight 600 | | | | 1 |
| H6 | 25px, weight 600 (white) | | | | 1.1 |
| Body `p` | 16px | | 14px at some breakpoint (not confirmed which) | | 1.3 |
| `heading-style-xxlarge` | 120px, weight 600 | 90px | 75px | 66px | 100%, 0.9 at mobile portrait |
| `heading-style-h4` | 30px, weight 700 | 1.75rem | 1.5rem | | 0.9, 1.4 at mobile landscape |

H1 to H6 tag styles have no tablet or mobile overrides in the live CSS; check on canvas whether headings use utility classes at small sizes. Proposed: `Type/Size` size variables for these values, with Tablet and Mobile modes on `body`.

### Spacing and layout (today)
| Item | Desktop | Tablet | Mobile landscape | Mobile portrait |
|---|---|---|---|---|
| `padding-global` (left and right) | 5% | | | |
| `padding-section-large` (top and bottom) | 125px | 80px | 4rem | |
| `section` (top and bottom) | n/a | 104px | 64px | |
| `section-large` | 120px 5% | | 72px top and bottom | |
| `main-wrapper` top padding (under fixed nav) | | 62px | 70px | 62px |
| `hero_section` height | 85vh | 88vh | 930px | auto |

Proposed collection `Layout`: `Space/Global gutter`, `Space/Section large` with Tablet and Mobile modes, attached to `page-wrapper` (only if a `page-wrapper` exists or is added; today the wrapper is `main-wrapper`).

### Shape (today)
Radii in use: 10px (cards, stat cards, `btn`), 12px (frosted glass), 16px, 100px (pill buttons), 50% (circles), 0.5rem. Proposed `Shape` collection: `Radius/Small` 10px, `Radius/Medium` 12px, `Radius/Large` 16px, `Radius/Pill` 100px.

### Motion
Not yet audited. Classes suggest Lottie animations and hover transforms (`stat-card:hover` scales 1.05, `.2s`). Audit via the interactions tool in a later step.

---

## 2. Classes

### Today
428 base classes plus 205 combo classes (the published CSS shows 488 slugs because it counts combos and Webflow classes). Designer names have spaces and capitals ("Div Block 2"); the CSS lowercases them. Detailed rename and removal proposal: `class-cleanup.md`. A summary, grouped by what they are:
- **Client-First style, keep:** `padding-global`, `padding-section-large`, `container-large`, `main-wrapper`, `heading-style-h4`, `heading-style-xxlarge`, `text-color-white`, `text-color-muted`, `margin-*`, `max-ch-*`.
- **Raze custom, reasonably named:** `hero_section`, `hero_bg`, `hero_left-wrap`, `stat-card`, `stat-block`, `faq`, `faq-question`, `faq-answer`, `feature-card`, `frosted-glass`, `primary-btn`, `primary-btn-txt`, `arrow-button`, `tag`, `card`, `footer__*`, `business__*` (BEM with double underscore), `cta-*`.
- **Template leftovers (Relume/Flowbase style):** `layout423_*`, `f-testimonial-*`, `f-container-regular`, `section_layout423`, `hero-ui-*`, `timeline3_circle`.
- **Auto-named or unclear, rename candidates:** `div-block-2` to `div-block-22` (about 20), `image-3` to `image-13`, `text-block`, `text-block-2`, `text-span-7`, `section-2`, `section-4`, `container-large-2`, `container-x-small-2`, `heading-2`, `paragraph-2`, `paragraph-3`, `_1`, `_100`, `mod--1` to `mod--7`, `bg`, `com`, `prod`, `flex`, `grid`.
- **Modifier-like names used as plain classes:** `purple-background`, `darkpurple-background`, `purple-gradient-background`, `pink-gradient`, `orange`, `orange-2`, `red`, `black`, `gradient`, `white-gradient`, `mobile`.

### Key class rules (today)
| Class | What it does |
|---|---|
| `padding-global` | `padding-left/right: 5%` |
| `padding-section-large` | 125px top and bottom, 80px at tablet, 4rem at mobile landscape |
| `primary-btn` | Pill, 100px radius, uppercase, 3px letter-spacing, 1px border `#eff3f6`, transparent fill. Combos: `.gradient` (purple gradient, white text, TT Commons 12px) and `.white-gradient` (cream to white) |
| `btn` | Older button: `#4c4e8e` fill, 10px radius, min 165 x 60px |
| `stat-card` | `--raze-grey` fill, 10px radius, 10rem tall, scales 1.05 on hover. Combos `.orange` and `.orange-2` swap fill to the orange variables |
| `frosted-glass` | `backdrop-filter: blur(9px)`, `#2b0e5c` at about 41%, 12px radius |
| `feature-card.purple-background` | Navy fill, hover fills `--accent-colour` |
| `.large_section.gradient` | Vertical gradient `#180831` to navy at 81% |
| `.section.purple-gradient-background` | Navy with a purple glow at the bottom edge |

### Decision (2026-10-22): existing classes stay as they are
No renames, merges or deletions of existing classes. Client-First naming (`section_[name]`, `[name]_[element]`, `is-` combos) applies **only to new things we build**, reusing existing utility classes (`padding-global`, `container-large`, `padding-section-large`, `heading-style-*`, `text-color-*`) where they fit. Colour utilities for new work: add `background-color-*` and `text-color-*` classes bound to the colour variables when first needed. `class-cleanup.md` keeps the audit for reference.

---

## 3. Global Styles embed
Does not exist yet. Proposed first-child HTML Embed on every page (inside `main-wrapper`) holding effects classes cannot express: the navy to purple gradients (`#180831`, `#5a00bb`, `#2c0d5e`) rewritten with variable stops where Webflow allows it, focus-visible rings, selection colour, and a `prefers-reduced-motion` override. **Not built.** Check first what custom code the site already has (Site settings, page settings).

---

## 4. Components

### Today (9, none with properties except one image)
| Component | ID | Instances | Properties |
|---|---|---|---|
| Navbar | `f0d42c1e-0905-ff81-1fdf-14f1815f18c5` | 6 | none |
| Footer | `f6c24495-6c84-9da5-6519-f5955b5ddc12` | 5 | none |
| FAQs | `7c1dad87-46a0-a631-5baf-52728aa777d7` | 4 | none |
| CTA banner | `6205fb0f-9f5a-bb8a-e755-3ebb977859b0` | 1 | none |
| CTA banner v2 | `61582fd8-4dfa-9bab-2973-22ed544c0fd1` | 1 | none |
| CTA banner v2 (purple) | `eb6d48e7-7cfe-0b8a-c8f6-6ac3b4844382` | 2 | none |
| Testimonials | `4e13e9c4-0ee3-6e07-30c0-292c474bb029` | 3 | none |
| Testimonials V2 | `06db7226-6cd0-26e4-b277-902e693d2f7b` | 1 | one image (`Image`) |
| Logos section | `784f7183-5d1f-49e3-2c50-730dd6ae67a3` | 2 | none |

Not yet components: hero, "our approach", service pillars, process steps, stats/key figures, team, contact form, buttons, tags, stat cards.

### Proposed tidy-up
- **Basic components** (group "Raze Finance Basics"), new, reused in new sections: Primary button (`primary-btn` + `.gradient`), Light button (`.white-gradient`), Arrow link, Tag, Stat card, FAQ item.
- **Existing section components:** add grouped properties (Content, Links, Images, Settings) with the current live copy as defaults, one component at a time, checking the page looks identical after each.
- **CTA banner family:** three components (CTA banner, v2, v2 purple). Check which pages use which; probably merge into one component with a variant, unless the hover combos force separate components (agency rule).
- **Testimonials vs Testimonials V2:** same check. The repeated testimonials seen on pages suggest a hand-built list: consider a CMS collection (there is already a `Testimonials Template` CMS page `6989c0f0389af8ebeca62133`, collection `6989c0ef389af8ebeca6212d`).
- **New sections** will be built as native components with properties following phase 7 and `/raze-build-section`.

### Code components (React, DevLink)
None. Native Webflow is enough for everything seen so far.

---

## 5. Interactions
Not yet audited (use the interactions tool). Known from classes: Lottie animation, hover scale on stat cards, a 404 interaction (`_404-interaction`), a marquee (`products-marquee-wrapper`). Site footer custom code: none recorded in `webflow-custom-code/` yet (check the site settings).

---

## 6. Tidy-up order (updated 2026-10-22)
1. Done: draft Style guide page (colours, type).
2. Done: colour variables renamed, White and Black added.
3. Done: Typography, Layout and Shape variables created (unbound).
4. Closed: class clean-up. Existing classes are untouched (user decision).
5. Next options, each needs the user's OK: extend the style guide (buttons, cards, spacing, radii); add properties to existing components one at a time; build the Global Styles embed; Webflow Agent Instructions (phase 6); binding existing classes to the new variables (changes existing classes, so ask first).
