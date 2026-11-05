# Raze Finance: project history

Why things are the way they are. Read before proposing changes to anything approved. Dated entries, newest phase at the bottom. Convert relative dates ("yesterday") to real dates.

**For agents:** read this file at the start of every session. After each completed piece of work, add a dated entry under the right phase heading: what was built or decided, what was chosen and why, page/component IDs, new classes, what did not work, and what is still a placeholder. Keep "Still open" at the bottom current.

**Archiving:** past about 400 lines, or at the end of a phase, offer to move the dated entries of finished work to `PROJECT-HISTORY-ARCHIVE.md` (never delete). Leave a 2 to 3 line summary per archived phase here, plus any decision that still governs later work. "Still open" never moves. Ask the user first.

## 0. Kick-off (2026-10-22)
- **This is an existing, already-built site.** Approved work is not redesigned. Goal: give it the same structure as a new project (brand guide, design system, rules) and tidy it to our style guide without changing how it looks: colour swatches on a style guide page, variables, Client-First classes, components.
- Copy source: the live site (nothing is drafted new unless we add sections or pages).
- Pages in scope: whole existing site for the audit; new sections and pages added later.
- Inputs received: site name only. No brand PDF, logos or fonts supplied: everything is derived from the live site and the Webflow project.
- Webflow site: Raze Finance, ID 67b5a789d4287a9e92d81b21, domains www.raze-finance.com and raze-finance.com, last published 2026-10-15.
- Folder created with new-client.sh (slug raze, CSS prefix raze). The original empty Raze-components folder was removed and recreated lowercase.
- Playbook adaptations agreed: skip phases 2 and 3 (wireframe, prototype); Phase 1 reversed; Phase 5 is an audit and tidy-up; nothing published without asking.
- GitHub repo: https://github.com/michozar92/raze-components (added as origin, nothing pushed yet). Staging URL confirmed: https://raze-finance.webflow.io.

## 1. Research and brand brief
- 2026-10-22: Webflow MCP connected (read-only so far). Site "Raze Finance" has unpublished changes (last updated 2026-10-22, last published 2026-10-15).
  - Pages (9): Home `67b5a789d4287a9e92d81b39`, Businesses `67bdda2eab80451bf92192a8`, Partners `67d1747cec4bbad5f8f06a37`, About us `67ced4f4163736bdc3f65822`, Contact us `67c187f9d51f4a26f59d6af2`, Privacy Policy `67d8597531eb0f606318168c`, 404 `67d97fb2295bb67e5f802dc0`, Password `67d98088d425bb066057128a`, Testimonials CMS template `6989c0f0389af8ebeca62133` (collection `6989c0ef389af8ebeca6212d`).
  - Variables: one collection "Base collection" (`collection-a25e05aa-0aba-520f-f9ae-bfe3ebc8002d`), one mode, 11 colours only, no fonts, sizes or breakpoint modes. Names are inconsistent (Dark Grey #0a0d1c, Raze Coral #f26d6d, Accent colour hsla(263,74%,21%) deep purple, Raze Dark Orange #f3702b, off-white #f0edff, Raze Grey #231f20, Raze Grey 50%, Raze Light Red #ee312e, Raze Light Orange #f8982d, Raze Dark Red #cd2026, White Smoke).
  - Components (9): Navbar (6 instances), Footer (5), FAQs (4), CTA banner (1), CTA banner v2 (1), CTA banner v2 (purple) (2), Testimonials (3), Testimonials V2 (1), Logos section (2). Props not yet checked.
- 2026-10-22: read the live pages (Home, Businesses, Partners, About us, Contact) and the published CSS. Findings:
  - Fonts: TT Commons Pro via Adobe Fonts kit `qqp6dmf` for headings, Arial/Helvetica for body. No font variables in Webflow.
  - CSS: 488 custom class names, a mix of Client-First style (`padding-global`, `container-large`, `heading-style-h4`), template leftovers (`layout423_*`, `f-testimonial-*`) and auto-names (`div-block-*`, `image-*`, `text-block-*`, `section-2`, `section-4`).
  - Colours: variables are used in the CSS but 60+ places still use raw `#fff`, plus `#000`, `#ddd`, `#222`, `#4a3aff`, `#160042` and others. Tidy-up candidates, not to change visually.
  - `BRAND.md` written (draft) and `raze-copy` skill filled in. Awaiting approval. Testimonial and stats figures came from quick page reads: verify against the Webflow CMS before reuse.

## 2. Wireframe and content
- {{sitemap, section order, approved copy decisions}}

## 3. Visual design
- {{options shown, what was chosen and why, what was rejected}}

## 1b. Approval
- 2026-10-22: user said "continue" after reading BRAND.md; treated as approval. Open questions in BRAND.md remain open.

## 4. Design system
- 2026-10-22: `design-system.md` written in reverse from the live site: current variables (11 colours, single collection), fonts (Adobe kit, no uploaded fonts), type scale, spacing, radii, 488 classes grouped (Client-First, custom, template leftovers, auto-names), 9 components (no properties except one image), and a 7-step tidy-up order. Proposed names and variables only; nothing applied in Webflow. Not verified: unused classes, tag-level heading sizes at small breakpoints, interactions, existing custom code. Awaiting user approval.

## 5. Webflow foundations

## 5. Webflow foundations (existing-site audit and tidy-up)
- 2026-10-22: **Step 1 done: draft Style guide page.** Page `6ad9e67c7c97910d30c0ccb3`, slug `/style-guide`, set to draft (not published, not linked). Contains 11 colour swatches filled from the existing variables (each card shows current name, CSS name, value, proposed new name) and a type scale (H1, H2, H3, H4, H6, body). New classes, all prefixed `sg_` (sg_page, sg_wrap, sg_eyebrow, sg_title, sg_intro, sg_heading, sg_grid, sg_card, sg_swatch + `is-*` colour combos, sg_info, sg_name, sg_meta, sg_type, sg_label, sg_sample, sg_h1/h2/h3/h4/h6, sg_body). No existing page or class was touched.
  - Not yet on the page: buttons, cards, radii, spacing, components. Add once the button classes (`primary-btn` and combos) are inspected on canvas.
  - What went wrong and was fixed: the HTML builder bound the `is-red` swatch to a variable ID that does not exist; re-pointed it to Raze Light Red (`variable-07a9e486-...`). Always re-check variable bindings after using the builder. The builder also warned that font `tt-commons-pro` is "missing" (it comes from the Adobe kit, not uploaded fonts): harmless, the live site loads it from Typekit. It also left empty duplicate combo classes (`sg_sample` + `sg_h1` etc.) which can be removed later.
  - Not visually checked yet: needs the Designer open on the page (the snapshot tool). User to look at it.

- 2026-10-22: **Step 2 done: colour variables renamed, two added.** Checked first that nothing outside Webflow's own bindings references the old CSS names: no `var(--` in any live page HTML, and site custom code is only the Adobe Fonts link plus Google Tag Manager (copy saved to `webflow-custom-code/site-head.html`). Renamed all 11 (Brand/, Neutral/, Accent/ scheme, table in `design-system.md`), values unchanged. Re-queried existing classes (`purple-background`, `feature-card`): still bound to the same variable IDs. Added `Neutral/White` `#ffffff` (`variable-33d7f2b3-...`) and `Neutral/Black` `#000000` (`variable-31a0a8a4-...`), not bound anywhere yet. Style guide card labels updated to the new names.
  - Could not do: rename the collection "Base collection" to "Colours" (no MCP action): user does it by hand.
  - Note: the published CSS contains `stat-card` but the current Designer styles did not return it, so it may have been removed in the unpublished changes. Check when auditing classes.
  - Published site still serves the old CSS names until the next publish; the rendered colours are identical either way.

- 2026-10-22: **Step 3 done: new variable collections.** Created `Typography`, `Layout` and `Shape` and 16 variables (2 fonts, 8 type sizes, gutter, section padding, 4 radii) with values copied from the live CSS; full table in `design-system.md`. Tablet, Mobile landscape and Mobile portrait modes set where the live CSS differs (Display 120/90/75/66, H4 large 30/28/24/24, Section large 125/80/64/64). Nothing is bound to any class, so no visual change.
  - Did not work: creating the Layout modes with breakpoint auto-attach failed (conflict, one collection per breakpoint set); created them as plain modes instead.
  - Not modelled: body text 14px at an unconfirmed breakpoint; heading tag sizes have no responsive overrides in the live CSS (check on canvas).
  - New collections have prefixed CSS names (`--_typography---type--h1`), the colours do not (`--brand--navy`).

- 2026-10-22: **Step 4 started: class audit done, proposal written, nothing applied.** `class-cleanup.md` lists renames (A confident, B need canvas check, C typos) and removal candidates (D). Findings: 428 base classes and 205 combos exist (the 488 figure from the published CSS counted slugs, including combos and Webflow classes). Designer class names have spaces and capitals ("Div Block 2"); the CSS lowercases them. About 18 renames are clear from context, about 30 need a visual check, 7 are typos. About 28 base classes were found unused (16 are a testimonial-template set). The earlier note that `stat-card` was missing is resolved: it exists as "Stat Card".
  - Read in full: Home, About us, Privacy, all 9 components. Businesses, Partners, Contact, 404 and Password were read but not scripted. The Testimonials CMS template page is empty.
  - Not yet checked: interactions (a class could be a trigger target), so no deletions yet.
  - **Decision (same day): the user chose to keep all existing classes as they are.** No renames, merges or deletions. The new naming convention applies only to things we build from now on. `class-cleanup.md` is kept as reference (marked shelved). Step 4 closed.

## 6. Agent instructions
- 2026-10-22: **Agent Instructions approved and PUBLISHED in Webflow (3 items live); Webflow's two generated drafts deleted.** First saved as drafts, then published after the user said yes to all. The site had none. Webflow generated `brand-guidelines/SKILL.md` and `design-system/SKILL.md` (drafts, ours to keep or delete). We added three of our own, all drafts: rule `rules/raze-non-negotiables.md`, skills `raze-tone-of-voice/SKILL.md` and `raze-design-system/SKILL.md`. Final text and a comparison with Webflow's drafts are in `webflow-agent-instructions.md`. The rule says: do not change existing work, never rename existing classes, Client-First naming for new builds only.
  - Webflow's design draft would tell the agent to copy the old class naming, and its brand draft warns against "Simple" and "Smart" although the slogan uses them, so we should delete the two generated drafts once the user agrees.
  - The user chose to skip every other tidy-up step (style guide extension, component properties, Global Styles embed, binding classes). New naming and variables apply to new builds only.

## 7. Build
- 2026-10-22: **Home hero stat cards rebuilt as native components (not published).** The four stat images (UI-2 "£100M+ finance secured", UI-3 "119 businesses engaged", UI-4 "Over 1000 connections", UI-5 "250+ partners") were removed and replaced by three components in group "Hero", each with Content properties: `Hero stat card orange` (`225b2fde-ce50-bba0-f2c6-9a1a944d7949`: Value, Label; default "£150m+" / "Finance secured"), `Hero stat card pill` (`2d2d9068-561c-530c-8800-7de7e4ca3042`: "63" / "Deals completed"), `Hero stat card purple` (`a1141de6-291b-86a0-e8eb-55226150bc83`: Intro, Value, Label; "Across" / "13" / "Industry sectors"). Figures supplied by the user on 2026-10-22, not checked against any source.
  - They sit in the existing wrappers `hero_UI-2`, `hero_UI-3`, `hero_UI-4`, so the existing hover tilt (legacy interaction on `hero_right-wrap`, desktop only, targets those classes) should still run unchanged. The fourth wrapper `hero-UI-5` was deleted (its interaction targets are harmless leftovers). The tilt cannot be read or edited through the MCP: check it in Preview.
  - New classes: `hero-stat_card` (+ combos `is-orange`, `is-purple`, `is-pill`), `hero-stat_prefix`, `hero-stat_value` (+ `is-accent`), `hero-stat_label` (+ `is-dark`, `is-accent`). New variables: `Type/Caption` 12px, `Space/Card padding` 16px, `Space/Card gap` 4px.
  - Differences from the old images: backgrounds are solid variable colours, not the old gradients (gradients cannot hold variables); the orange card has no tick badge; label text is "Finance secured" (was "In finance secured").
  - Old image assets are still in the asset library, unused.
  - 2026-10-22: the "Across 13 industry sectors" card showed under the map, so the existing class `hero_UI-4` got `z-index` 3 (was 1; the map is 2). Mobile portrait already had 2 and was left alone.
  - 2026-10-22: client wording change applied (not published) to the "more than just a platform" paragraph on Home (`ba2f9a15-4e10-49ce-e387-e46ac0169619`) and About us (`8ddbd1e9-9cff-39fb-017e-fbcadfb96db8`): now "We’re more than just a finance broker, ... At Raze, we bridge the gap...". Other "Raze Finance" mentions (RAZE FINANCE tag on Businesses and Partners, footer, privacy page) were NOT changed: scope to confirm with the client. BRAND.md calls Raze an introducer, not a broker: check the client is happy with "broker".
  - 2026-10-22: mobile portrait (479px and below) card spread, existing classes edited at that breakpoint only: `hero_UI-2` left 14% bottom 70%; `hero_UI-3` left 52% bottom 50%; `hero_UI-4` left 20% top 62%, width 140px, height auto, z-index 3. Worked out from the CSS, not seen on screen: check at 360 and 414px. Tablet and mobile landscape untouched.
  - Open: hero headline "perfect match" wording (client wants it changed): suggested "funding that fits", awaiting the user's choice.
  - 2026-11-03: **Navbar was missing from Home** (page `67b5a789d4287a9e92d81b39`, last edited 2026-11-02 16:19; cause not visible through the MCP, so unknown who or what removed it). Businesses, About us and Contact us still had it. Re-inserted one `Navbar` instance (`f0d42c1e-0905-ff81-1fdf-14f1815f18c5`) as the first child of the Home body (new element `cd4e2827-8ddf-d1ba-ebb1-594bbc17aef1`). Not published. Position and look to be checked in the Designer against the other pages. Partners, Privacy Policy, 404 and Password pages were not checked.
  - 2026-11-05: **Em dash sweep, whole site (not published).** Searched every page (all 10, including draft Style guide and the Testimonials template), page titles and SEO descriptions, all 12 component definitions and all 16 Testimonials CMS items. Em dashes were only in two client quotes (M2M Direct, Billy Evans). Fixed in the `Testimonials` component only (`4e13e9c4-0ee3-6e07-30c0-292c474bb029`, both slides of each quote): "financial milestone—it was" became "financial milestone, it was", and "no jargon—just smart" became "no jargon: just smart".
    - CMS left untouched on purpose: the user said not to change anything in the Testimonials CMS. Five items were edited briefly and then restored to their exact original text the same day, so the em dashes in items `6989cacde39ef9de01dddf1b` and `6989cbf8f3f0b2972d8ac8cf` and the spaced en dashes in three names (Mike Battle, Stefy Calape) are still there. Only their "last updated" date changed.
  - 2026-11-05: **Equity and investor wording removed (user approved each change; not published).** Pages and components only; CMS not touched (user rule). Sat Bhandal's profile on About us kept as is ("mezzanine and equity finance", two mentions of "investors"), because there it means real estate lending. Changes:
    - Home intro (`276247fb-a253-14b5-8af3-ef8e912cb501`) and Businesses intro (`a6dff4af-3e22-0440-ea42-d27dd035ad21`): "investor partners" became "funding partners".
    - Businesses service heading: "Lender & Investor Introductions" became "Lender Introductions".
    - Partners intro: "advisors, lenders, and investors" became "advisors and lenders".
    - About us team bios exist twice: desktop section `section_layout423` (`f2ce21df-6dee-f9a8-c752-f303daf74a0d`) and a separate mobile-only section `section_layout423-mob` (`33af4d09-54a3-7790-1e7b-957224dda073`). Any bio edit must be made in both.
    - About us, both copies of each bio: Alex's network is now "entrepreneurs and industry leaders"; John's sectors are now "most notably Business Services" (Private Equity removed).
    - `FAQs` component (`7c1dad87-46a0-a631-5baf-52728aa777d7`, on 4 pages): "Should I raise debt or equity?" rewritten as "What type of finance is right for my business?" with the same layout (intro plus bold Control, Cost, Risk, Business stage points), all written without equity. Rejected option: deleting the FAQ.
    - Left on purpose (user decision): "investment opportunities" in the Partners intro, and "investment partners" / "investment opportunities" in the Businesses and Partners SEO descriptions.
    - How to edit text safely: set_text on a paragraph replaces everything inside it (bold, line breaks), so edit the individual String node instead. set_text on a Block (div) fails.

## 8. Motion

## 9. QA

## 10. Rest of the site
- {{scope, sitemap approval, templates approved, CMS, migration, redirects}}

## Still open
- Equity and investor wording changes of 2026-11-05 are not live until the site is published. BRAND.md (and the Webflow tone skill) still describe Raze as raising "debt, equity or alternative finance" and list investors in the Partners audience: confirm whether to update them.
- Em dash fix of 2026-11-05 in the Testimonials component is not live until the site is published. Testimonials CMS still has em dashes (user chose to leave the CMS alone).
- Navbar re-added to Home on 2026-11-03: check it sits correctly over the hero in the Designer, and check Partners, Privacy Policy, 404 and Password for a missing Navbar too.
- Hero stats: check the three new cards and the hover tilt in Preview at desktop, tablet and 360px. BRAND.md and the tone skill still list the old proof points (119 businesses, £100m+, 250+ partners, 1,000+ connections): update them and the Webflow skill once the new figures are confirmed and published.
- Hero headline: replace "perfect match" (user to choose wording).
- Rename "Base collection" to `Colours` by hand in the Variables panel.
- Style guide page: user to review in the Designer; add buttons, cards, radii and spacing sections.
- BRAND.md approval, and its open questions (founding year, legal entity, regulatory wording, proof point freshness, logo files, duplicate testimonials, Lorem ipsum in case studies, copyright year).
- Brand material (logo files, guidelines, fonts) not supplied: BRAND.md will be derived from the live site and needs your corrections.
- Run `npm install` and `npx webflow auth login --force` only if we ever need a code component.
