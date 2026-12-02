# Raze Finance: everything lives in this one folder

Agency rules (apply to every client): @shared-rules.md (a copy of `new-client-setup/agency-rules.md`, kept here so this repo works on any computer). Process: `~/Documents/components/new-client-setup/existing-clients/PLAYBOOK.md` (existing Webflow site). Phase numbers in `PROJECT-HISTORY.md` entries before 1 Dec 2026 refer to the old single playbook (now `new-clients/PLAYBOOK.md`). Webflow tips: `~/Documents/components/new-client-setup/shared/webflow-field-notes.md`. **Where this file and the agency rules differ, this file wins.**

- Client: Raze Finance. Current site: https://www.raze-finance.com (live, already built).
- Webflow site: Raze Finance, ID `67b5a789d4287a9e92d81b21`. Staging: https://raze-finance.webflow.io (confirmed 2026-10-22) (not published yet).
- GitHub: https://github.com/michozar92/raze-components
- Brand brief and tone of voice: **`BRAND.md`**. Read it before writing any copy.
- Design system (variables, classes, components): **`design-system.md`**. Read it before building or styling anything.
- Decisions and approvals: **`PROJECT-HISTORY.md`**. Read it at the start of every session and before changing anything approved. **Update it after each completed piece of work** with a dated entry (what was built or decided, why, what is still a placeholder). When it passes about 400 lines, offer to archive finished phases to `PROJECT-HISTORY-ARCHIVE.md` (ask first; keep a short summary and any still-binding decisions in the main file). Don't read the archive unless you need the reasoning behind an old decision.
- Everything still outstanding (content and facts from the client, things to check, decisions, technical follow-ups): **`CONTENT-TODO.md`**. Read it at the start of every session and remind the user in one line what's open (again before QA and before publishing). Add items as they come up; tick them off with the date.
- No wireframe or sitemap: pages and structure come from the live site. Prototype for new or changed design: `design/` (`npm run prototype`, http://localhost:5181).
- Webflow Agent Instructions record: `webflow-agent-instructions.md`. Site custom code copies: `webflow-custom-code/`.

## Current phase
Phase 1 reverse brand brief (BRAND.md) approved 2026-10-22. Phase 4 design-system.md drafted from the live site (awaiting approval). Existing-site project: phases 2 and 3 skipped; phase 5 is an audit and tidy-up, nothing already built changes visually. Tidy-up step 1 done (draft Style guide page, `/style-guide`, page ID 6ad9e67c7c97910d30c0ccb3, not published). Step 2 done (colour variables renamed to Brand/, Neutral/, Accent/ names, White and Black added). Step 3 done (Typography, Layout, Shape collections created, unbound). Step 4 closed: existing classes are NOT renamed or deleted (user decision); new naming only for new builds. Phase 6 done 2026-10-22: Agent Instructions published in Webflow, see `webflow-agent-instructions.md`. All other tidy-up steps skipped by the user. (see `PLAYBOOK.md`; update this line as the project moves on)

## What's in this folder
| Path | What it is |
|---|---|
| `CLAUDE.md`, `shared-rules.md` | Client rules, agency rules copy |
| `BRAND.md`, `design-system.md`, `PROJECT-HISTORY.md` | Brand brief, design system, decisions |
| `design/`, `serve.py` | Prototype for new or changed design (static, served by `serve.py`) |
| `.claude/skills/` | `/raze-build-section`, `/raze-copy` |
| `.claude/settings.json` | Permissions: edit freely, ask before publishing or deploying |
| `src/` + Vite/TS config, `webflow.json` | React code components (library **Raze Finance Components**, CSS prefix `raze`) |
| `webflow-agent-instructions.md`, `webflow-custom-code/` | Copies of what lives in Webflow settings |
| `.env` | `WEBFLOW_API_TOKEN=...` for deploys (never committed, never read aloud) |

## Raze Finance rules
Filled in as the project goes (phase 3 and 4). Keep each rule short and testable. Examples of the kind of rule that belongs here: which colour is accent only, which shape or motif is used and how often, how headlines are styled, what decorative elements are rationed, which facts are approved. **Nothing here may come from another client.**

### Brand
1. **Only use the design system** (agency rule): every value from a Webflow variable in `design-system.md`.
2. **Existing site: do not change how approved sections look.** Tidy-ups (renames, variables, properties, class clean-up) must render identically; check before/after in the Designer.
3. **Existing classes keep their names.** Never rename, merge or delete an existing class. New sections, components and pages use Client-First naming (`section_[name]`, `[name]_[element]`, `is-` combos, lowercase with hyphens), reusing existing utility classes where they fit. Reference for what existing auto-named classes are: `class-cleanup.md`.
4. Colours come from the `Colours` variables only. Gradients and effects live in the Global Styles embed.

### Copy
1. Tone of voice and spelling: see `BRAND.md` and `/raze-copy`.
2. Facts in use: listed in `BRAND.md`. Never invent others.
3. Facts, testimonials and numbers only as published on the live site (see `BRAND.md`); no fee figures, no guarantees. Keep the commission disclosure in the footer.

### Building
1. Every section is a native Webflow component with properties (agency rule).
2. Code components (only these, each with the reason native isn't enough): none so far (native Webflow covers everything seen).
3. Reuse the existing components (Navbar, Footer, FAQs, CTA banner, Testimonials, Logos section) on new pages before building anything new. Never publish without asking.

## Code components (`src/`)
| Component | Files | Webflow group | Notes |
|---|---|---|---|
| (none yet) | | | |

### Brand variables (`src/globals.css`)
Each `--raze-*` reads the Webflow variable first, then a fallback for the local preview. Never hard-code a hex in a component. Table filled in phase 5:

| Webflow variable | CSS variable | Fallback | Use |
|---|---|---|---|

## Workflow
- Prototype `npm run prototype` (5181), code components `npm run dev` (5173).
- Code components: after changes `npx tsc -b` and `npx vite build`; check desktop and about 400px wide.
- Deploy from this folder: `wfdeploy` (code components to Webflow, needs `.env`), `gitdeploy` (save to GitHub). Only when the user asks.

## Setting up on another computer
1. `git clone https://github.com/michozar92/raze-components` into `~/Documents/components/`.
2. `npm install`.
3. `npx webflow auth login --force` (recreates `.env`).
4. Check the claude.ai Webflow connector is signed in (`/mcp`), then open Claude Code inside this folder.
