# Raze Finance: what's still outstanding

The one list of everything not finished. It covers content we're waiting for, things to check, decisions to make and technical follow-ups. `PROJECT-HISTORY.md` records what happened; this file records what's left.

**Rules for the agent** (agency rules, section 2b):
- At the start of every session, and again before QA and before any publish, tell the user in one line how many items are open and the most urgent ones.
- **Add an item the moment it comes up:** a placeholder you wrote, a fact you couldn't confirm, a photo or link that's missing, something you couldn't check yourself, a decision the user hasn't made.
- **What an item says:**
  - put it under the right heading, with the date it was added;
  - say where it is (page, section, component, file);
  - say exactly what is needed.
- **When something is done,** tick it (`[x]`) with the date. Move it to "Done" at the bottom, and clear "Done" out when it gets long.
- **When the user asks to "check what's still missing":**
  - re-scan the site and files for placeholders (`{{`, `[TO CONFIRM`, lorem ipsum, "Placeholder", `#` links, empty images);
  - update this list;
  - report it.

Moved here from the "Still open" list in `PROJECT-HISTORY.md` on 2 Dec 2026.

## From the client
- [ ] **Brand material** (logo files, guidelines, fonts) not supplied. `BRAND.md` is derived from the live site and needs corrections.
- [ ] **`BRAND.md` approval, and its open questions:**
  - founding year;
  - legal entity;
  - regulatory wording;
  - how fresh the proof points are;
  - logo files;
  - duplicate testimonials;
  - Lorem ipsum in the case studies;
  - copyright year.
- [ ] **New hero figures:** once they are confirmed and published, update `BRAND.md` and the Webflow tone skill. They still list the old proof points: 119 businesses, £100m+, 250+ partners, 1,000+ connections.

## To check
- [ ] **Navbar** re-added to Home on 3 Nov 2026: check it sits correctly over the hero in the Designer. Also check Partners, Privacy Policy, 404 and Password for a missing Navbar.
- [ ] **Hero stats:** check the three new cards and the hover tilt in Preview at desktop, tablet and 360px.
- [ ] **Style guide page:** the user reviews it in the Designer. Still to add: buttons, cards, radii and spacing sections.

## To decide
- [ ] **Equity and investor wording.** The 5 Nov 2026 changes aren't live until the site is published. `BRAND.md` and the Webflow tone skill still describe Raze as raising "debt, equity or alternative finance" and list investors in the Partners audience: update them?
- [ ] **Hero headline:** replace "perfect match" (the user to choose the wording).

## Technical follow-ups
- [ ] The 5 Nov 2026 em dash fix in the Testimonials component isn't live until the site is published. The Testimonials CMS still has em dashes (the user chose to leave the CMS alone).
- [ ] Rename "Base collection" to `Colours` by hand in the Variables panel.
- [ ] Run `npm install` and `npx webflow auth login --force` only if we ever need a code component.

## Done
