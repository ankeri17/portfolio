# erinankeny.com: visual spec and punch list

For Claude Code. Goal: make the site read as Erin's, not as a default AI build. Brand voice rules still apply to all copy: no em dashes, no "quietly," sentence case, serial comma, no editorial verdicts, no invented facts.

---

## 1. Direction in one paragraph

Editorial, confident, Maryland. Think a well-set magazine page, not a SaaS landing page. Mostly black type on a white page, with a few full-width dark charcoal bands carrying gold accents. Red is the single accent color on light sections. Real work artifacts (screenshots, photos) carry the visuals. The abstract AI art appears only where no real artifact exists. Left-aligned, asymmetric layouts. No card grids of equal boxes.

---

## 2. Color (University of Maryland palette)

Source: brand.umd.edu/colors and designsystem.umd.edu/foundation/color. The UMD design system itself treats red and gold as accents, not fills, because red on screen reads as an alert. Follow that.

| Token | Hex | Use |
|---|---|---|
| `--red` | `#E21833` | Maryland Red. Links, active nav, small labels, section numbers, focus ring, primary button fill. Never large fills. |
| `--red-dark` | `#B3122A` | Hover/pressed state for red (derived shade). |
| `--gold` | `#FFD200` | Maryland Gold. Only on dark bands: rules, tick marks, highlighted numerals, button text on dark. **Never on white** (fails contrast). |
| `--black` | `#000000` | Display headings. |
| `--ink` | `#242424` | UMD Darker Gray. Body text on light; background of dark bands. |
| `--gray-dark` | `#454545` | UMD Dark Gray. Secondary text, captions, dates. |
| `--gray-mid` | `#757575` | UMD Medium Gray. Meta text only (passes AA on white at body size, barely; don't go lighter). |
| `--rule` | `#E6E6E6` | UMD Light Gray. Hairline borders, screenshot frames. |
| `--paper` | `#FFFFFF` | Page background. Replaces `#FDFDFD`. |
| `--paper-alt` | `#F4F4F4` | Alternate light band (UMD "lightest gray" family). Cool, not beige. |

Contrast checks (WCAG):
- Red on white: ~4.8:1. OK for body text and links.
- Red on `#242424`: ~3.2:1. Large text only (24px+ or 19px bold). Prefer gold on dark.
- Gold on `#242424`: ~10.6:1. Good.
- Gold on white: ~1.5:1. Forbidden.

Remove the plum `#6B2049` everywhere. Update `theme-color` meta to `#FFFFFF`.

Proportions per page: roughly 75% white/light gray, 20% charcoal bands, 5% red and gold combined.

---

## 3. Background

- Base page: pure white `#FFFFFF`.
- Alternating light band: `#F4F4F4`, used for at most one section per page.
- Dark bands: `#242424`, full-bleed. Use exactly two on Home (the hero and the closing call to action) and one on About and Work (the closing call to action).
- No gradients, no noise textures, no beige, no glass effects.

---

## 4. Typography

Keep the current pairing. It is not one of the known AI-default fonts, and it suits an editorial direction.

- Display: **Newsreader** (Google Fonts, self-hosted). Use weights 500 and 600, optical size high. Tighter tracking on big sizes: `letter-spacing: -0.015em`.
- Body and UI: **Instrument Sans** 400, 500, 600.
- Numerals: Instrument Sans with `font-variant-numeric: tabular-nums` for dates and stats.

Scale (desktop / mobile):

| Role | Font | Size | Line height |
|---|---|---|---|
| Hero headline | Newsreader 500 | 72 / 44px | 1.05 |
| H1 (page title) | Newsreader 500 | 56 / 38px | 1.1 |
| H2 (section) | Newsreader 500 | 36 / 28px | 1.15 |
| H3 (entry title) | Newsreader 600 | 24 / 21px | 1.25 |
| Stat numeral | Newsreader 500 | 56 / 40px | 1 |
| Body | Instrument Sans 400 | 18 / 17px | 1.6 |
| Small / meta | Instrument Sans 500 | 14px | 1.4 |
| Eyebrow label | Instrument Sans 600, uppercase, `letter-spacing: 0.08em` | 13px | 1.2 |

Max line length for body: 66ch. Headlines are left-aligned. Nothing is centered except the footer copyright.

---

## 5. Layout and grid

- 12-column grid, max content width 1200px, gutters 24px, page margin 24px mobile / 48px desktop.
- Spacing scale (px): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Section padding 96px desktop / 64px mobile.
- Default text block spans columns 1 to 8. Images and art span columns 6 to 12 or bleed right. This offset is what breaks the template look; don't recenter it.
- Mobile: single column, images after text, art cropped to 4:3.

---

## 6. Signature elements

These make it recognizably hers. Keep them consistent on every page.

1. **Numbered sections.** Each H2 on Home gets a red tabular numeral eyebrow: `01`, `02`, `03`. On dark bands the numeral is gold.
2. **The connector rule.** A 2px horizontal rule that runs from the left margin and ends in a small 8px filled circle (a node). Red on light, gold on dark. Sits above every H2. It ties back to her throughline (the connector between people and teams). Use it only above H2s, nowhere else.
3. **Plain-spoken stat row.** A row of 3 or 4 large numerals with one-line labels, set on a dark band, gold numerals. This replaces the "How I work" list on Home. Facts only, from the list in §9.

Do not add: icon sets, emoji, paint-stripe accents, three-word captions on images, pill badges, floating blobs, gradient text.

---

## 7. Components

**Header.** White, 72px tall, 1px `--rule` bottom border. Left: "Erin Ankeny" in Newsreader 600, 20px. Right: Home, About, Work, Contact in Instrument Sans 500, 15px, `--ink`. Active and hover state: red text with a 2px red underline offset 6px. Mobile: the same four links in a row (they fit), no hamburger.

**Buttons.**
- Primary: red fill, white text, 0 radius, 14px 22px padding, Instrument Sans 600, 15px. Hover `--red-dark`.
- On dark bands: gold fill, `#242424` text.
- Secondary: text link with an arrow (→), red, underline on hover. No outlined ghost buttons.
- One primary button per section, max.

**Links in body.** Red, underline 1px, offset 3px. Visited same color.

**Work entry (replaces the case study card).** Not a boxed card. A horizontal row:
- Left (columns 1 to 5): eyebrow (category, red), H3 title naming the real thing, date range in `--gray-dark` tabular numerals, 2 to 3 lines of summary, one stat if there is one, "Read the case study →".
- Right (columns 7 to 12): the screenshot or the art.
- 1px `--rule` divider between entries, 64px vertical padding.
- Alternate image side on Work page only (right, left, right). Home keeps images right.

**Screenshot frame.** 1px `--rule` border, 4px radius, `box-shadow: 0 1px 2px rgba(0,0,0,.06), 0 12px 32px rgba(0,0,0,.08)`. No fake browser chrome, no device mockups, no tilt.

**AI art treatment.** No border, no shadow, sharp corners, aspect 4:3, full bleed to the right edge of the grid on desktop. Always gets real alt text describing what it represents (e.g., "Abstract art: many strands converging into one flow, representing the merger work").

**Headshot.** On Home hero, right side, 4:5 crop, 360px wide desktop, no circle crop, no border. A 2px gold rule offset 12px behind it on the left edge is fine, nothing more.

**Footer.** `#242424` background, white text, gold connector rule at top. Columns: name and one-line description; links (LinkedIn, ShopHappens, Real estate referrals); copyright. 

---

## 8. AI art: keep these, drop these

Keep (no real artifact exists for confidential or older work):

| Keep | Where | Why |
|---|---|---|
| Strands converging into one flow | Home hero is the headshot, so use this on the **MEDAL / TD Ameritrade–Schwab** entry and as the OG/social image | Best match for her "glue" throughline. Strongest piece. |
| Circles linked by fine gold lines (nodes) | **Sentinel Insights** entry | Internal B2B work, nothing public to screenshot. |
| Ribbons weaving through circles and nodes | **Gloto** entry (Work page only) | 2012 to 2016 work, no live artifacts. |

Drop:

| Drop | Replace with |
|---|---|
| Ribbons toward a roofline under a gold sun (Inside Out Home Inspector) | A real artifact if she has one (old social post, logo, flyer). Otherwise no image; text-only entry. |
| Rooftop arches with a gold sun (Hello Again) | Screenshot of helloagainproperties.com |
| Ribbons past tags with a gold sun (ShopHappens) | Screenshot of shophappens.com |
| Ribbons curling into a circle with corner marks (photography site) | Screenshot of the photographer's site once it is live and he okays it. Until then, no image. |
| Services card images and `about.webp` decorative image | Remove. Services cards go away on Home (see §9). |

Rule: no gold suns anywhere. Max one art piece visible per screen.

---

## 9. Page-by-page

### Home

1. **Hero (dark band, `#242424`).** Left: gold `01` eyebrow is not needed here; instead eyebrow "Program and operations leader, Columbia, Maryland". Headline built from her own throughline, e.g. "I get people with different goals speaking the same language." (Erin to finalize wording.) One line of support: 20 years across enterprise tech, startups, and small business. Buttons: gold primary "See the work", text link "Get in touch →". Right: headshot.
2. **Stat row (light band `#F4F4F4`, or keep on dark directly under hero).** Facts only, confirm each before shipping:
   - `20+` years leading programs and operations
   - `100+` sites brought under tag and consent governance (MEDAL)
   - `1st` employee at Sentinel Insights, later EVP
   - `2007` year ShopHappens launched, still running
3. **`02` Selected work (white).** Three work entries in this order: Sentinel Insights (2021 to 2026), MEDAL at TD Ameritrade/Schwab (2018 to 2021), Hello Again Properties (screenshot). Titles name the real thing. Link "All the work →".
4. **`03` How I work (white).** Replace the four-virtue list with one short story (5 to 7 sentences, Erin's draft, not AI's) about a stalled project and what she did. Optional pull quote from a colleague if she has a real one with permission.
5. **Closing (dark band).** One sentence, gold primary button "Start a conversation".

Remove from Home: the two "What I do" service cards.

### About

- Move headshot to Home; About can reuse a different real photo (the sticky-note planning session photo).
- Keep career highlights list, but set as a two-column timeline: year range in red tabular numerals on the left, role and company on the right, `--rule` dividers.
- Replace the AI paragraph with specifics: what she built with AI (this site, the Watercooler Arcade, Tim's portfolio prototype), and one thing she decided or rewrote by hand.
- Fix the four "approach" bullets the same way as Home: fewer, concrete.

### Work

- Sticky-note photo stays as the page hero image.
- Two groups with connector rules: "Programs and operations" and "Websites and marketing".
- Entry titles name the real thing. Examples: "MEDAL: tag and consent governance through the TD Ameritrade and Schwab merger", "Sentinel Insights: first employee to EVP", "Hello Again Properties: booking site for two Wisconsin rentals" (confirm count), "ShopHappens: running a shopping site since 2007".
- Add a stat to each entry where one exists (100+ sites; 7 years; 5-star reviews; since 2007).
- blbrenovations.com: small entry with a screenshot, not a sentence at the bottom.

### Contact

- Light page, form on the left 6 columns, a short note and LinkedIn link on the right. Red primary button.

---

## 10. Screenshots Erin needs to take

I couldn't reach Chrome from here, so these are on you. Specs for all: Chrome at a **1440 × 900** window for desktop, DevTools device mode **iPhone 14 Pro (393 × 852)** for mobile, capture at 2x, crop out all browser chrome, export **WebP, quality 82**, put in `/public/img/work/`.

Fastest method: Chrome DevTools → Cmd+Shift+P → "Capture screenshot" (viewport) or "Capture full size screenshot".

| # | File name | What | Size to export |
|---|---|---|---|
| 1 | `hello-again-desktop.webp` | helloagainproperties.com home, top of page, viewport | 1600 × 1000 |
| 2 | `hello-again-mobile.webp` | Same, mobile viewport | 786 × 1704 |
| 3 | `shophappens-desktop.webp` | shophappens.com home, viewport | 1600 × 1000 |
| 4 | `shophappens-article.webp` | One representative article page, viewport | 1600 × 1000 |
| 5 | `blb-renovations-desktop.webp` | blbrenovations.com, viewport | 1600 × 1000 |
| 6 | `photographer-desktop.webp` | Photographer's site, **only after it's live and he okays it** | 1600 × 1000 |
| 7 | `inside-out-artifact.webp` | Any real artifact from the 7 years: logo, a social post, a flyer. Skip if none. | 1200 × 900 |
| 8 | `erinankeny-before-home.webp` | Your current homepage, full page. Keep for a before/after record and for running through deslopmydesign.com. | full size |

Photos (not screenshots):
- Headshot: already have it, need a 4:5 crop at 1440 × 1800.
- Sticky-note session photo: already on Work; need a 3:2 crop at 1800 × 1200 for About.
- Optional: one candid of you working (whiteboard, workshop, MeasureCamp DC). Adds a human without more AI art.

Never use: Sentinel's product UI or client data, anything from Red Hat, anything internal to TD Ameritrade/Schwab.

---

## 11. Punch list (in order)

**P1: biggest impact**
- [ ] Replace plum with the UMD palette in §2; set page background to `#FFFFFF`; add `#242424` dark bands per §3.
- [ ] Drop 4 of 7 AI art pieces and the decorative images per §8. Add real alt text to the 3 kept pieces.
- [ ] Take screenshots 1 to 5 (§10) and wire them into Hello Again, ShopHappens, BLB entries.
- [ ] Put the headshot in the Home hero.
- [ ] Rewrite the Home hero headline from Erin's own throughline. Erin drafts, AI only tightens.
- [ ] Rename all work entries to name the real thing (§9 Work).

**P2: layout**
- [ ] Remove the two "What I do" service cards from Home.
- [ ] Replace the "How I work" four-item list with the stat row and one short story.
- [ ] Reorder selected work: Sentinel, MEDAL, Hello Again.
- [ ] Switch work entries from boxed cards to the offset row component (§7).
- [ ] Add numbered section eyebrows and the connector rule (§6).
- [ ] Left-align everything except the copyright line.

**P3: copy**
- [ ] Add stats to each work entry (confirm every number first).
- [ ] Rewrite the About AI paragraph with specifics.
- [ ] Cut the four "approach" bullets on About to two, each with an example.
- [ ] Run the Jenga test on every paragraph: delete words until meaning breaks.

**P4: finish**
- [ ] Footer: dark band, add ShopHappens link.
- [ ] Update `theme-color` and regenerate the OG image from the converging-strands art.
- [ ] Re-run Lighthouse (keep 100s, especially contrast).
- [ ] Run the new homepage through deslopmydesign.com and the UXkin AI slop detector; fix anything they flag.
- [ ] Photographer entry: add name, link, and screenshot only after his site is live and he approves.

---

## 12. Prompt for Claude Code

> Apply `erinankeny-visual-spec-and-punchlist.md`. Work through the punch list P1 to P4 in order, one commit per item. Use only the tokens in §2, the type scale in §4, and the components in §7. Don't invent copy or facts: where copy is needed, leave a clearly marked `TODO(Erin):` placeholder. Don't add icons, emoji, gradients, or new AI art. Keep the Lighthouse scores at 100 and check every color pair against WCAG AA.
