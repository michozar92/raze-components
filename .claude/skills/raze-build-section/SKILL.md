---
name: raze-build-section
description: Build or change a section, page or component on the Raze Finance Webflow site so it stays on brand. Use whenever creating or editing anything visual for Raze Finance in Webflow (elements, components, classes, variables, interactions), or when turning a section of the local prototype into Webflow.
---

# Build a Raze Finance section on brand

The rules are in `CLAUDE.md` and `shared-rules.md`; the values are in `design-system.md`; the copy rules are in `BRAND.md`.

## 1. Before touching Webflow
1. Read `design-system.md` and the Raze Finance rules in `CLAUDE.md`.
2. Read the section in the prototype (`design/index.html`, `design/styles.css`). Translate BEM names to Client-First with the table in `design-system.md`.
3. New design or redesign: build it in the prototype first, keep the current version, offer about three options with the switcher, wait for the user to pick. Don't design in Webflow.
4. List every text, link and image the section shows: these become component properties.

## 2. In Webflow
1. **Variables first.** If a needed value has no variable, stop and propose one.
2. **Reuse utility classes**; create `folder_element` classes only for what's unique; `is-` combos for variants. Set tablet, mobile landscape and mobile portrait overrides on the same classes.
3. **Structure:** `section_[name]` > `padding-global` > `container-large` > `padding-section-large` > content, with semantic tags.
4. **Reuse the basic components** for buttons, links and pills. Repeated pieces (cards, rows, tiles) become their own components with properties.
5. **Make the section a component** (group "Raze Finance Sections") with grouped properties (Content, Links, Images, Settings), approved copy as defaults, and nested instances bound to the section's properties.
6. **Code components** only where `CLAUDE.md` lists them: drop them into their slot, never rebuild natively.
7. **Motion:** add the section's blocks to the scroll reveal interaction; hover states on every link and button.
8. Update `design-system.md`.

## 3. Check before handing over
- [ ] No raw hex values or one-off sizes; every style uses a variable.
- [ ] No auto-named classes or unnamed wrappers.
- [ ] Raze Finance brand rules in `CLAUDE.md` respected.
- [ ] No em dashes; copy per `BRAND.md`; no invented facts; placeholders listed.
- [ ] Looks right at 1440, 991, 767, 479 and 360px.
- [ ] Hover and visible focus on every link and button.
- [ ] Nothing published.

## 4. Tell the user
In plain Designer terms: which component to drag in, which properties to edit, what's still placeholder, and anything you couldn't check.
