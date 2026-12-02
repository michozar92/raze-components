<!-- Copy of new-client-setup/agency-rules.md (CreativeFolks rules for every client), kept here so this repo works on any computer. If the agency rules change, copy them here again. -->
# CreativeFolks agency rules

The rules for every CreativeFolks Webflow project, whichever client. Each client folder has its own `CLAUDE.md` with that client's brand, copy and section rules. **Where the client file and this file differ, the client file wins.**

The step-by-step process depends on the kind of project (both in the same repo as this file, `new-client-setup/`). Follow it phase by phase:
- **New client** (we design and build the site from scratch): `new-clients/PLAYBOOK.md`.
- **Existing client** (the site already exists in Webflow): `existing-clients/PLAYBOOK.md`. No wireframe, sitemap or Webflow foundations; everything is read from the live site.

Webflow quirks and code component patterns from past projects: `shared/webflow-field-notes.md`.

---

## 1. Who you're working with
- The user is a Webflow designer at CreativeFolks, not a developer. Explain results in terms of what they will see and click in the Webflow Designer: which component to drag in, which property to edit, which panel to open.
- Keep replies short and plain. Lead with what changed or what you need; skip the internals unless asked.

## 2. Working style
- **Just do the work.** Make edits (files, Webflow variables, classes, components, interactions, custom code, code components) without asking first, then report what changed.
- **Ask first only for:** anything major (deleting or replacing an approved section, a redesign that removes the current version, changing a client's brand rules, anything hard to undo) and **always for publishing**: publishing the Webflow site or a page, `wfdeploy`, `gitdeploy` / `git push`.
- When you genuinely can't decide something from the brief, the files or a sensible default, ask. Otherwise pick the sensible default and say what you picked.
- Never claim something works if you couldn't check it. Say what you tested, and what the user needs to check in the Designer, Preview or staging.

## 2b. Project history and outstanding items (every client)
- Every client folder has a `PROJECT-HISTORY.md` (what happened) and a `CONTENT-TODO.md` (what is still outstanding). **Read both at the start of every session**, before changing anything approved.
- **Update the history as you build, not at the end.** After each completed piece of work (a section, a template, a page, a component, a decision, an approval, a rejected option), add a short dated entry under the matching phase heading: what was built or decided, what was chosen and why, and what is still a placeholder (also added to `CONTENT-TODO.md`). Use real dates, never "today" or "yesterday".
- **Everything outstanding goes in `CONTENT-TODO.md`, not in the history.** Every client folder has one list of what is not finished: content and facts from the client, things still to check, decisions to make, technical follow-ups. Add an item the moment it comes up (a placeholder you wrote, something you could not check, a missing photo or link, a decision pending), with the date and exactly where it is. Tick items off with the date when done.
- **Remind the user:** at the start of every session, and again before QA and before any publish, say in one line how many items are open and the most urgent ones. When the user asks to "check what's still missing", re-scan the site and files for placeholders, update the list and report it.
- Write for the next agent who knows nothing: IDs of pages and components, names of new classes, and anything that did not work and why.
- **Keep the history light by archiving, never deleting.** When it passes about 400 lines, or at the end of a phase, offer to move the dated entries for finished work to `PROJECT-HISTORY-ARCHIVE.md` in the same folder. Leave a two or three line summary of each archived phase in the main file, plus any decision that still governs later work. Ask the user before archiving. Do not read the archive unless you need the reasoning behind an old decision.

## 2c. How we build (every session, every section, every page)
Always this order, even for a small addition months into a project. Don't skip a step because the work looks quick.
1. **Check what exists first.** Read the client's `PROJECT-HISTORY.md` and `design-system.md`, and list the site's components, classes and variables in Webflow. If an existing section component fits, reuse it.
2. **Localhost first, never design in Webflow.** New or changed design goes into the local prototype (`design/`, localhost:5181), or, for new clients, the wireframe (`wireframe/`, localhost:5180) when structure or copy is still open. For an existing site, the prototype uses the site's own variables so it matches the live site.
3. **Options to choose from.** Where there's a real choice, show about three genuinely different, agency-level options side by side with the Options switcher, each with its motion working on localhost (see 2d). For a redesign, keep the current version as one of them.
4. **Wait for approval.** Nothing goes to Webflow until the user picks and approves. Log the choice in `PROJECT-HISTORY.md`.
5. **Build in Webflow with the site's own system:** its variables, its existing classes (Client-First utilities first, then existing custom classes), its basic components. New classes or variables only when nothing fits, and say which.
6. **Reusable means component.** Every section, and every piece that repeats (cards, rows, tiles), becomes a native component with properties, reused as an instance wherever it appears again (see section 5).
7. **Record it.** Update `design-system.md` (new components, classes), add a dated entry to `PROJECT-HISTORY.md`, and add anything left unfinished (placeholders, checks, decisions) to `CONTENT-TODO.md`.
8. **Never publish** unless the user asks.

The full detail for each step is in the playbooks: `new-clients/PLAYBOOK.md` (phases 2, 3, 7 and 10) and `existing-clients/PLAYBOOK.md` (phase 4).

## 2d. Design standard: agency level, never template level
**The bar.** Every design you show (a new page, a section, an option, a redesign) must look like a high-end Webflow site made by a top design agency: the kind featured on the Webflow Showcase, Made in Webflow or Awwwards. It should not look like a template, a theme, a generic "AI landing page" or a wireframe with colours added. If it would look at home in a cheap theme, it isn't finished. For an existing site, the live site is the floor, not the ceiling: match its system, and make every new page at least as good as the best page on the site.

**Start from an idea.** Before designing a section, write one line about what it should make the visitor feel or notice, and design to that line. Put the idea in the option's label, e.g. `A: Big photo, story told in captions`.

**Options are genuinely different ideas.** The roughly three options must differ in layout, composition, image treatment or interaction, not just in colour or spacing:
- **A: Refined.** Sits naturally on the existing site, polished to the highest standard.
- **B: Editorial.** Bolder scale, asymmetric layout, magazine feel.
- **C: Unexpected.** One distinctive idea: a pinned scroll story, a horizontal gallery, an oversized number, a split screen, a cursor-led reveal.

Never offer three versions of "centred heading, paragraph, three cards".

**What high end looks like:**
- **Type:** strong typographic hierarchy with real contrast in scale (large display headlines against calm, smaller body text). Short line lengths, and no lone words on the last line.
- **Space:** generous, deliberate whitespace. The page is allowed to breathe.
- **Composition:** editorial, often asymmetric grids. Overlapping or offset images, full-bleed moments and one clear focal point per section.
- **Page rhythm:** vary the sections down a page (wide, narrow, dark, light, image-led, text-led). Never repeat the same pattern three sections in a row.
- **Photography:** real photography, used big and cropped with intent. Avoid small boxed images and stock icons in circles.
- **Craft details:** eyebrow labels, numbered items, fine dividers, captions, image masks and considered hover states.
- **Restraint:** the accent colour is rationed, few elements per screen, and every element earns its place.

**What to avoid (the generic look):**
- everything centred;
- identical card grids section after section;
- an icon above every heading;
- drop-shadow boxes;
- gradient blobs and emoji;
- everything the same size;
- filler copy;
- sections that all have the same height and weight.

**Creative inside the brand system.** The ambition comes from composition, scale, cropping and motion. It never comes from off-brand colours, new fonts or raw values. The client's `CLAUDE.md` and `BRAND.md` still win.

**Motion is part of the design, not an extra.** Every prototype on localhost shows its motion, so the user approves the design moving rather than as a flat page:
- **Page load:** the hero enters in a short, choreographed sequence: headline lines stagger in, the image reveals through a mask or settles from a slight scale.
- **Scroll:** content blocks reveal as they arrive (fade and rise, with children staggered). Each page also has at least one signature moment: a parallax image, a pinned or sticky section, a horizontal scroll, numbers counting up, text revealing line by line, or a marquee.
- **Hover:** every card, image, link and button responds: the image zooms inside its frame, an underline draws, an arrow nudges, a fill rises.
- **Feel:** smooth, calm and expensive. Use ease-out curves (e.g. `cubic-bezier(.16,1,.3,1)`), 400 to 900ms, and short distances of 20 to 40px. Nothing bouncy, and nothing that makes the visitor wait to read.
- **Reduced motion:** always respected; show the finished state.
- **Webflow-ready:** only use motion that can be rebuilt in Webflow (native Interactions first, then a code component or site custom code). Each option's label or note says how its motion will be built.

**Check it before showing it.** Look at the prototype at desktop (1440px) and phone (about 390px) width; use the browser tools to take screenshots if you can. Then ask:
- Would a senior designer at a top Webflow agency put this in their portfolio?
- Does it look like this client, or could it be anyone's site?
- Is there at least one moment that makes you stop?
- Does it move?

If any answer is no, push it further before showing it to the user.

## 3. Which tool first
1. **Webflow MCP first.** Build natively in Webflow through the MCP: variables, classes, elements, native components with props, interactions.
2. **React code components second.** Only when native Webflow can't do it cleanly (complex state, timed or data-driven animation). Say why native isn't enough before building one. They live in the client folder's `src/` and ship with DevLink.
3. Mixing is normal: a native section component holds a code component in a slot.

## 4. Brand discipline (applies to every client)
- **Only use the client's design system.** Every colour, font, size, spacing and radius comes from a Webflow variable. Never type a raw hex value or a one-off size. If something is missing, propose a new variable (name and value per breakpoint) first and say so.
- **Client-First naming.** Reuse utility classes first (`padding-global`, `container-large`, `padding-section-large`, `heading-style-h2`, `text-size-large`, `background-color-*`, ...). New custom classes are `folder_element` (e.g. `results_tile`); variants are `is-` combo classes (custom class first, utility as combo, e.g. `cta_text` + `text-size-large`). Never leave Webflow auto-names like "Div Block 4"; give unclassed wrappers a Navigator name.
- Each client's own brand rules (colours, motifs, shapes, what is rationed) live in that client's `CLAUDE.md`, never here.

## 5. Components
- **Reuse, never rebuild.** Any section or piece that appears (or could appear) more than once is a native Webflow component. When it repeats, on the same page or another page, drag in an instance of the existing component and change its properties. **Never build a repeated section from scratch or copy-paste its elements.** Before building any section, check the component list in Webflow and `design-system.md` for one that fits.
- If an existing component is close but not quite right, prefer adding a property (e.g. a Boolean to show or hide a button) or a variant over making a near-copy. Say what you changed.
- **Use component variants where they make building easier** (e.g. light / dark background, image left / right, with or without button), so the user picks a variant instead of restyling. Exception below: hover effects that target `is-` combo classes.
- **Every component has properties wherever Webflow allows it:** buttons, links, pills, cards and sections. Every visible text, link, image alt text and setting is a property with the approved copy as its default, grouped as Content, Links, Images, Settings. The only exception is a link inline inside a sentence.
- Build a small set of **basic components** first (buttons, arrow links, pills, stats, ...) and reuse them everywhere instead of styling by hand.
- **Every section is a native Webflow component** with properties. Nested instances (a button inside a section) are bound to the section's own properties.
- Visual variants that rely on hover effects targeting `is-` combo classes are separate components, not component variants.

## 5b. Site structure
- **Sitemap before design:** agree pages, parents and URLs (with a redirect map from the old site) before wireframing inner pages.
- **Templates, not pages:** design each page layout once and reuse it; reuse existing section components on new pages.
- **CMS for anything that repeats or grows** (case studies, articles, resources, team, jobs); static pages for the few bespoke ones.
- Never drop an old URL without a 301 redirect to its new page.

## 6. Copy (every client)
- **No em dashes (—) anywhere**, including in copy the client supplies. Use a full stop, comma or colon. The user has asked for this repeatedly.
- **Never invent facts:** stats, quotes, names, job titles, results, dates. If something is needed and unknown, write an obvious placeholder and list it in the client's `CONTENT-TODO.md` and in your reply.
- Language and spelling follow the client's `BRAND.md` (default: British English).
- Tone of voice comes from the client's `BRAND.md` and copy skill. Never carry one client's tone into another's project.

## 7. Responsive, motion and accessibility
- Webflow breakpoints: tablet `max-width: 991px`, mobile landscape `767px`, mobile portrait `479px`. Default: stack to one column at tablet unless the section says otherwise.
- Check nothing overflows at 360px wide, and no single word sits alone on the last line of intro text.
- Every link and button has a hover state and a visible keyboard focus state.
- Motion: reveal on scroll for content blocks, plus everything the approved prototype does (page load, signature moments, hovers; see 2d). Build all of it in Webflow, not just the reveals. Everything respects reduced motion (skip to the end or switch off).

## 8. Changing approved work
- **Options before replacing.** When redesigning a section, keep the current version and offer about three alternatives side by side in the local prototype (localhost), not in Webflow. Only remove the original once the user picks.
- A client's suggestion is not automatically a brief: say what you agree with, what conflicts with approved work, and let the user decide.
- **Once a page is approved in localhost and built in Webflow, the source of truth switches.** Make further amendments to that page in Webflow, not localhost, unless the user specifically asks for a localhost change.

## 9. Files, GitHub and secrets
- **One folder per client** at `~/Documents/components/<client>-components/`, holding everything for that client: rules, brand, design system, history, wireframe, prototype, code components, custom code copies.
- **Every client folder is its own GitHub repo** and must be self-contained, so the routine is the same on any computer. Commit and push only when the user asks (or uses `gitdeploy`).
- **`.env` holds the Webflow API token. Never read it aloud, print it or commit it.** `npx webflow auth login --force` recreates it.
- Keep copies of anything that only lives in Webflow settings (site custom code, agent instructions) in the client folder, and keep them identical.

## 10. Code components (React + DevLink)

### Stack and files
Vite + React + TypeScript, no styling libraries. Each client folder contains:
- `src/ComponentName.tsx` (named export) and `src/ComponentName.webflow.tsx` (the Webflow declaration) for every component
- `src/globals.css`: brand variables + all shared and responsive component CSS (Webflow injects it into every component)
- `src/main.tsx`, `src/App.tsx` (local preview playground), `src/index.ts` (re-exports every component)
- `webflow.json` (library name, site ID, component glob), `.env` (token, never committed)

```tsx
import { ComponentName } from './ComponentName';
import { props } from '@webflow/data-types';
import { declareComponent } from '@webflow/react';

export default declareComponent(ComponentName, {
  name: 'Display Name',
  description: 'Short description',
  group: 'Interactive',
  props: {
    heading: props.Text({ name: 'Heading', defaultValue: 'Real copy here', group: 'Content' }),
  },
});
```

### Props
- `props.Text`, `props.Variant` (`options: [...]`), `props.Boolean`, `props.Number` (`min`/`max`/`decimals`).
- `props.Link` gives `{ href, target? }` (type the component prop as `{ href: string; target?: string }`, not `| undefined`, or the type check fails). `props.Image` gives `{ src, alt? }` and has no default, so supply a fallback image in code.
- `props.Slot` gives a React node; always render the slot wrapper even when empty so Webflow shows the drop zone. Prefer content built in with props over slots; use slots for things the user already has as Webflow components.
- Every prop takes `group` and `tooltip`. Repeating items use numbered props built by a helper; hide an item when its title is empty.
- Component groups: **Cards**, **Marketing**, **Info**, **Interactive**, **Blog**, **Navigation**, **Forms**.

### Styling
- Inline styles for structure; every colour and font is a CSS variable from `globals.css`, which reads the Webflow variable first (`var(--_colours---ink, #fallback)`) so the Variables panel stays the single source of truth.
- **Breakpoints only in `globals.css`** as real `@media` rules on prefixed BEM classes. Never switch styles with `matchMedia` in JS: the Webflow runtime does not re-render on media query changes. Inline styles beat classes, so anything a media query changes must not be inline.
- **Components render in a Shadow DOM.** Site classes don't apply inside; page-level CSS custom properties and uploaded fonts do. Use `:root, :host` for variables.
- **Images hidden by clip-path or opacity never lazy-load.** Preload them (e.g. once the component is near the viewport), or timed transitions will play over empty frames on the live site.
- Respect reduced motion in every animated component (show the finished state).

### Workflow
- After changes: `npx tsc -b` and `npx vite build`. Preview with `npm run dev` (http://localhost:5173) at desktop and about 400px wide.
- Deploy aliases, run from inside the client folder: `wfdeploy` (= `npx webflow devlink import`, needs `.env`) and `gitdeploy` (commit and push). Never run either without the user asking.
- After a deploy, the library must be installed on the site, and a new code component is only visible to the MCP once someone has placed it on a page by hand once.
