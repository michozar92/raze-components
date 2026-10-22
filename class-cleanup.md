# Class clean-up proposal (step 4): SHELVED

**Decision 2026-10-22: the user chose to keep all existing classes as they are. No renames, no deletions.** The Client-First naming convention applies only to new things we build. This file is kept as a reference: the audit findings (what each auto-named class is) may help when working in an existing section.

Written 2026-10-22. **Nothing in this file has been applied.** Renaming a class changes only its name; every element using it keeps its styles, and all pages and components update together. Names below are the Designer names (with spaces and capitals); the published CSS shows them lowercased.

**How I got this:** read the element trees of Home, About us, Privacy and all 9 components in full (Businesses, Partners, Contact, 404 and Password read as a whole but not scripted), and the full list of 428 base classes plus 205 combo classes. The Testimonials template page is empty. Counts are uses on those pages and components.

**Safety notes**
- Renames are reversible (rename back) and do not change how anything looks.
- Deleting a class is not as easy to reverse, so deletion is a separate approval and only for classes with zero uses.
- A rename of a class used inside a component (Footer, FAQs, CTA banners, Testimonials) updates the component too.
- The published site keeps the old class names until you publish.

## A. Renames I'm confident about (role is clear from where it sits)
| Current name | Proposed | Where used (count) | Why this name |
|---|---|---|---|
| Div Block 2 | `hero_text` | Home hero (1) | Wraps the hero paragraph |
| Div Block 2 Mob | `hero_text-mob` | Home hero, mobile copy (1) | Mobile twin of the above |
| Button Wrap Mob | `hero_button-wrap-mob` | Home hero, mobile (1) | Mobile button wrapper in the hero |
| hero_UI-1 Copy | `hero_ui-map` | Home hero (1) | Holds the map image and pins |
| Div Block 6 | `cta-card_bg` | Home, both CTA cards (2) | Holds the card's background image |
| Div Block 22 | `business_image-link` | Home (1) | Link wrapping one image |
| Image 13 | `business_image` | Home (1) | The image inside that link |
| Image (the plain one) | `stat_bg-lines-image` | Home, About us, Businesses, Partners (4) | Image inside `stat__bg-lines` |
| Div Block 9 | `fake-button_inner` | Home, both CTA cards (2) | Text and arrow row inside the fake button |
| Div Block 8 | `button_inner` | Businesses, Partners hero buttons (2) | Same job on the real button (check whether its styles match `fake-button_inner`; if identical, merge) |
| Primary Btn Txt Copy | `primary-btn-txt-arrow` | Home (2), Businesses, Partners | Button text that sits beside an arrow |
| Div Block 10 | `cta_button-wrap` | CTA banner v2 and v2 purple (2) | Wraps the banner button |
| Div Block 3 | `footer_offer-inner` | Footer (1) | Wraps the footer heading offer |
| Text Block 2 | `footer_brand-text` | Footer (2) | The "Raze Finance®" line |
| Text Span 7 | `footer_heading-dot` | Footer (1) | Accent full stop in the heading |
| Image 3 | `footer_logo` | Footer (2) | Logo image in the footer |
| Image 4 | `testimonials_bg-image` | Testimonials, Testimonials V2 (2) | Background image in the section |
| List | `legal_list` | Privacy Policy (7) | Bulleted lists on the legal page |

## B. Need a look on the canvas before naming (role unclear from the tree)
| Current name | Where used (count) | What I need to check |
|---|---|---|
| Div Block 7, Image 5, Image 6 | Home purple features section (1 each) | Two decorative images: which is left or right |
| Div Block 12, Div Block 21 | Contact (1 each) | Layout wrappers around FAQs and the diagonal shape |
| Div Block 20 | Home, empty block above the footer (1) | Is it a spacer that is needed? Possibly removable |
| Div Block 3 Copy, Div Block 4, Section 2, footer__offer-btn-wrap Copy | CTA banner (1 each) | Compare with the Footer offer block: the same pattern copied twice |
| Div Block 13, 14, 16, 19 | About us (2, 2, 1, 13) | Div Block 19 is used 13 times: probably a stat or card row |
| Image 11, Image 12, Image 12 Copy | About us (2, 10, 10) | Likely team photos or icons |
| Paragraph 3, 100%, Container, CTA Image 4 Copy, stat-paragraph Copy, stats-tag Copy | About us | Names look like template copies |
| Image 7, 8, 9, 10 | Businesses, Partners hero (1 each) | Hero decorative images, positions unknown |
| Section 4, Heading 2, Paragraph 2, Text Block | Contact (and Partners for Heading 2) | Contact page layout pieces |
| 1-column | Footer, as a combo on `footer__list` | Probably `is-single-column` |

## C. Misspelt names to fix (safe renames)
| Current | Proposed | Used |
|---|---|---|
| Prouducts Section | `testimonials_section` | Testimonials, Testimonials V2 (2) |
| container-whoweworthwih | `container-who-we-work-with` | Home (1) |
| title-wrappe-logos | `logos_title-wrapper` | Logos section (1) |
| Contact-section | `contact_section` | Contact (1, shown 0 in the scripted pages) |
| image-backgroud (combo) | `is-image-background` | Businesses, Partners |
| margin-negcative (combo) | `is-margin-negative` | Businesses, Partners |
| oposite (combo) | `is-opposite` | Home |

Combo classes are renamed together with their parent class in the API, so I'll do each one separately and check it.

## D. Removal candidates (zero uses found)
Nothing is deleted without your say-so. These base classes were not found on any page, component or the CMS template:
- **Testimonial template leftovers (16):** the `F / ...` set (Avatar Image, Container Regular, Icon Regular, Margin Bottom 16, Paragraph Regular, Paragraph Small, Slide Nav Hidden, Testimonial Author, Avatar Small, Card, Left A, Right A, Slide, Slider Cards, Slider Grid Large, Text Weight Medium).
- **Others:** CTA Card Outline (the base; `CTA Card Outline 1` and `2` are used), Grid, Heading, Link, Section Top Heading, footer__drop, max-ch-80, name-testimonial-wrapper, slider-grid, testimonials-title-wrapper, timeline3_circle.
- **My own:** the empty duplicate `sg_sample` combos on the style guide page (cleaned up at the end).
- **Checked before listing:** the Testimonials CMS template is empty. Interactions and custom code could still reference a class by name, so I'll check interactions before any deletion.

## E. Not touching
- Webflow's own `w-*` classes, all tag styles (body, h1 to h6, p, ul).
- Template-style names that are readable and consistent (`Feature Card`, `Primary Btn`, `Heading H2`, `Container Large`, and so on): Client-First would prefer lowercase with hyphens, but renaming those has no payoff yet.
- Any class already following `folder_element` (`hero_section`, `hero_left-wrap`, and so on).

## Order of work once approved
1. Section C (typos) and section A, in batches of about 5, re-reading the class list after each batch.
2. You look at section B on the canvas (or I do with the Designer open), then I rename those.
3. Removal (section D) only after the interactions check and your OK.
