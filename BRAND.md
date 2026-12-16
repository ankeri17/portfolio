# BRAND.md

Brand and design guide for **erinankeny.com**.

Read this file before starting any work in this repo. Every color, typeface, and spacing decision comes from here. If something isn't covered, ask rather than inventing a new token.

Status: working draft. Hero copy was approved by Erin in November 2026 and the two areas in October 2026. Other copy on the site is draft until she signs it off.

---

> **November 2026: visual sections superseded.** `docs/VISUAL_SPEC.md` (Erin's visual spec and punch list) now governs color, background, typography, layout, signature elements, components, and imagery. Where it conflicts with sections 4 through 7, 10, or 11 below, the visual spec wins. Positioning, voice, and the never-invent-facts rule in this file still apply.

## 1. What this site is

A personal site for Erin Ankeny. It is a supplement to her LinkedIn profile, not a lead-generation page for any single service.

LinkedIn holds a chronological list of jobs in a format someone else controls. This site does what that can't: it names the throughline across twenty years, shows the work in depth, and reads in her own voice.

**Audiences, in order:**

1. Hiring managers and contract clients evaluating her for program and operations work
2. People arriving from a link on her LinkedIn, in an email signature, or after a conversation
3. Small-business owners who might hire her to build a site, including referral traffic from a photographer's site footer

**The site is also a work sample.** Visitors from the footer link are people who liked a website enough to wonder who built it. The site itself has to demonstrate the craft it describes. Templated output fails the brief.

---

## 2. Positioning

**Primary positioning (October 2026 content brief):** an experienced leader who brings clarity, structure, sound judgment, and practical execution to complex organizations and initiatives. Technical program and operations leadership, startup executive leadership.

**Secondary positioning:** a versatile digital practitioner who also designs websites, manages marketing initiatives, and builds independent businesses.

**Throughline, used sparingly:** she makes complex work understandable and manageable. Her career started in technical writing and that skill runs through everything since. Do not repeat the "different vocabularies, same page" framing across pages; it appears once, on About, and that is enough.

**Verified background.** Titles and dates on the site come from Erin's October 2026 content brief. Red Hat (July 2026 to present), Sentinel Insights EVP and founding team (July 2021 to June 2026), Project 3 Consulting (August 2021 to March 2025), Humana (January 2024 to April 2025), Charles Schwab (June to August 2021), TD Ameritrade (July 2018 to June 2021), Oracle (July 2017 to July 2018), Gloto (January 2012 to June 2016, two roles), Inside Out Home Inspector (January 2017 to September 2024). Change these only with a new source from Erin.

**Hero copy (approved by Erin, December 2026):**

> Most teams want the same thing. They just need a translator.
>
> I'm a technical program manager at Red Hat, working on web platforms, tag management, and AI adoption. I also build websites for small businesses.

The November headline, "Twenty years translating between teams that don't think alike," is retired.

The October headline, "Making complex work easier to move forward," is retired.

The earlier line, "I help people who don't speak the same language build things together," is retired from the hero but the idea stays in the Home and Case Studies copy as the throughline.

**Ways to work with her (two areas, one house):**

1. Programs and operations: enterprise delivery, cross-functional leadership, MarTech governance (including data, privacy, and consent), organizational change, and operational improvement
2. Websites and marketing: website development, digital experiences, marketing strategy, and practical support for small businesses, with property and home services as the area she knows best

MarTech governance used to be its own door. It now sits inside programs and operations, per Erin's October 2026 brief.

Writing is not a door. It's the first job she held and part of why the translation claim holds up, so it belongs in the About page narrative. Her Substack, Inside Ops, is **not linked from this site for now** at her request. Do not add it, reference it, or build a writing page until she says otherwise.

**AI is a point of view, not a service.** Do not build a services page or offer around AI consulting. It shows up instead on the About page and in how this site was made. She planned this project by deciding which work belonged to a human and which to a model, and that judgment is the story. Never write copy that positions her as an "AI enthusiast" or "AI expert." Show the practice, don't claim the title.

**Do not use the phrase "Swiss Army knife" in site copy.** It is true of her and it converts nobody, because a stranger reads it as "no specialty." Her range is a selling point only when the throughline is stated sharply enough that breadth reads as range instead of scatter.

---

## 3. Voice

Direct, warm, understated. She writes like a person talking, not a brand.

**Rules, all enforced:**

- No em dashes anywhere. Use a comma, a period, or a rewrite.
- Never use the word "quietly."
- No corporate jargon or hollow buzzwords. Banned: leverage, seamless, unlock, empower, synergy, best-in-class, passionate about, cutting-edge, solutions (as a noun for work).
- No exclamation points in interface or body copy.
- Sentence case for all headings, buttons, labels, and navigation. Never Title Case.
- Serial comma, always. This is a stated preference.
- Contractions are fine and preferred.
- Active voice, verb first. "Start a project," not "Project inquiry."
- Specific beats clever. Concrete outcomes beat adjectives.
- No "click here." Link text names the destination.
- Don't lead with tenure. No year counts for the whole career, no "throughout my career." Lead with current work. Dates belong in the timeline and case studies.

**Length:** short paragraphs, two to four sentences. No walls of text. If a section needs more than four paragraphs, it probably needs a subhead or a cut.

---

## 4. Color

> Superseded by `docs/VISUAL_SPEC.md` section 2: the University of Maryland palette on white, with charcoal bands. The values below are the retired October 2026 palette, kept for history.

Direction: **Editorial ivory with the artwork's palette.** Warm ivory page, charcoal type, crimson used with restraint, gold for small marks. Inspired by the University of Maryland colors, as an independent brand; never reproduce the university's logos or marks. Approved by Erin, October 2026, replacing the earlier plum palette.

```css
:root {
  --paper:         #FAF6EE;  /* page background, warm ivory */
  --panel:         #F2ECE1;  /* section tint, cards, secondary surfaces */
  --border:        #D8C9B7;  /* hairline rules, taupe */
  --ink:           #1D1D1D;  /* headings, charcoal */
  --text:          #292522;  /* body copy */
  --muted:         #6B625A;  /* secondary text, captions, metadata */
  --crimson:       #C8102E;  /* accent: links, primary button, marks */
  --crimson-deep:  #8E1022;  /* accent hover and active */
  --crimson-tint:  #F6E4E3;  /* accent wash, used rarely */
  --gold:          #E6B43C;  /* small accents, dividers, decorative marks */
  --gold-tint:     #F7ECD2;  /* gold wash, used rarely */
}
```

**Rules:**

- Crimson is for links, one primary button per view, and small editorial marks. It is not a background color for large areas. The artwork already carries the strong color; sections stay ivory or panel.
- Gold is never used for text. Dividers, the hero rule, and small marks only.
- No gradients, drop shadows, glows, or blur effects anywhere.
- Borders are hairlines. `1px solid var(--border)`.
- Contrast floor is WCAG AA. `--muted` on `--paper` passes for body text; do not lighten it further. `--crimson` on `--paper` passes for link and button text.
- Never place `--muted` text on `--crimson`. `--paper` only.
- No dark mode for v1. Revisit after launch.

**Artwork.** The custom illustration set in `public/images/art/` (crimson, charcoal, gold, ivory, taupe, organic forms, fine gold lines, paper texture) is the primary source of visual personality. Every work entry now uses a piece from that set. `docs/IMAGE_MANIFEST.md` lists every image and where it appears.

---

## 5. Typography

Two families, both from Google Fonts. Self-host or preload; do not add a third family.

- **Display: Newsreader.** Headlines, page titles, pull quotes, and italic asides. Weights 400 and 500 only. Never 600 or 700, the serif gets muddy.
- **Body and UI: Instrument Sans.** Body copy, navigation, buttons, labels, captions. Weights 400 and 500 only.

```css
--font-display: 'Newsreader', Georgia, serif;
--font-body:    'Instrument Sans', system-ui, sans-serif;
```

**Type scale:**

| Role | Family | Size (desktop) | Weight | Line height | Tracking |
|---|---|---|---|---|---|
| Hero headline | Display | 64px | 400 | 1.08 | -0.015em |
| Page title | Display | 40px | 400 | 1.15 | -0.01em |
| Section heading | Display | 28px | 400 | 1.25 | 0 |
| Subheading | Body | 18px | 500 | 1.4 | 0 |
| Body | Body | 17px | 400 | 1.65 | 0 |
| Small / caption | Body | 14px | 400 | 1.5 | 0 |
| Eyebrow / aside | Display italic | 15px | 400 | 1.4 | 0 |

Mobile: hero drops to 40px, page title to 28px, section heading to 22px. Body stays 17px. Nothing below 14px anywhere.

**Rules:**

- The serif is for display only. Never set body paragraphs in Newsreader.
- Measure: body copy caps at 68 characters. Wide-open lines are the fastest way to make an editorial site look unedited.
- Newsreader italic is the accent voice, used for eyebrows, asides, and marginalia. Do not italicize whole paragraphs.
- No all-caps anywhere, including eyebrows and labels.

---

## 6. Layout

A single-column editorial page with a margin column for asides at wide viewports.

- Content column: 680px max width, centered.
- Total canvas with margin column: 1040px max.
- Page gutters: 24px mobile, 48px tablet, 64px desktop.
- Spacing scale, use these values only: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 (px).
- Vertical rhythm between major sections: 96px desktop, 64px mobile.
- Corner radius: 4px for buttons and inputs, 8px for cards. Nothing more rounded. No pills except the primary button.

**Signature element: marginalia.** Short asides set in Newsreader italic, in `--muted`, sitting in the left margin column beside the paragraph they annotate. At viewports under 1040px they collapse inline above the paragraph, indented with a left hairline rule. This is the one memorable device on the site and it is earned: her career started in technical writing, and an annotated page is the honest visual for someone whose job is making things legible.

Use marginalia sparingly. Two or three per page at most. If everything is annotated, nothing is.

---

## 7. Components

**Links.** Two cases, and the distinction is deliberate.

- *In body text:* `--plum` with a resting underline in a softened plum, going full strength on hover, 2px offset. The underline is required. Color alone cannot be the only thing distinguishing a link from surrounding text, and WCAG AA is the floor for this site. Do not remove it.
- *Navigation, buttons, and work cards:* `--plum` with no underline at rest, underline on hover with a 2px offset. These are unambiguous as interactive elements from position and treatment, so the underline isn't needed.

External links get no icon.

**Primary button.** `--plum` fill, `--paper` text, 999px radius, 10px by 20px padding, Instrument Sans 500 at 15px. Hover goes to `--plum-hover`. One per view.

**Secondary button.** Transparent fill, 1px `--border`, `--ink` text, 4px radius. Hover fills `--panel`.

**Cards.** Only for work entries. `--paper` background, 1px `--border`, 8px radius, 24px padding. No shadow. Hover raises the border to `--ink` at 20 percent, nothing else moves. The image frame is 4:3 with `object-fit: cover`, through the `ArtImage` component.

**Artwork placement.** The Home hero is type only, so the first artwork a visitor sees is in What I do. Standalone artwork (page intros, sections, About, Contact) uses `ArtImage` at its natural ratio with the card radius and no border or shadow. Text never sits on top of artwork. Decorative artwork gets `alt=""`; artwork that stands for a project gets descriptive alt.

**Navigation.** Text links, Instrument Sans 500 at 15px, no background, no border. Current page marked with a 2px `--plum` underline. Mobile collapses to a plain stacked menu, not a slide-out drawer.

**Footer.** Hairline rule, then contact and links in `--muted` at 14px. No social icon row.

**Rules:**

- No icons unless one does real work. No decorative icon grids.
- No numbered markers (01 / 02 / 03) unless the content is an actual sequence.
- No stat cards, no big-number-with-small-label hero blocks.
- No stock photography. Real photos only, from the shoot, plus the custom illustration set.

---

## 8. Motion

Restrained. Motion should feel like paper settling, not like a product demo.

- Transitions: 150ms ease-out on hover states. That's the default and usually the whole budget.
- One page-load reveal is allowed: hero text fading up 8px over 400ms. Nothing else animates on load.
- No scroll-triggered animation, parallax, counters, or typewriter effects.
- Respect `prefers-reduced-motion: reduce` by disabling all transitions and reveals.

---

## 9. Quality floor

Non-negotiable, and not worth announcing on the site.

- Responsive from 320px up. Test at 320, 768, 1024, 1440.
- Visible keyboard focus on every interactive element. Use a 2px `--plum` outline with 2px offset. Never remove outlines without a replacement.
- Semantic HTML. One `h1` per page, headings in order, real landmarks (`header`, `nav`, `main`, `footer`).
- All images have meaningful alt text. Decorative images get `alt=""`.
- Lighthouse: 95+ on performance and accessibility before launch.
- Fonts preloaded, `font-display: swap`, no layout shift on load.
- Works without JavaScript for all content. JS is progressive enhancement only.

---

## 10. Anti-patterns

Things that would make this site look like every other AI-built site. Avoid all of them.

- Terracotta or clay accents on cream. The ivory here is tied to the artwork's paper tone and pairs with crimson and gold, not clay.
- Near-black page with one acid-bright accent.
- Gradient text, gradient buttons, gradient anything.
- Glassmorphism, frosted panels, heavy blur.
- Three-column feature grids with an icon, a bold heading, and two lines of filler.
- Testimonial carousels, especially with placeholder quotes.
- Emoji in headings or body copy.
- "Let's build something amazing together" and its relatives.
- Bolded phrases scattered mid-sentence for emphasis.

---

## 11. Pages

Four pages for v1. The fuller project plan lives alongside this file.

| Page | Job |
|---|---|
| Home | Type-only hero, the two areas, three featured case studies, how I work, closing call to action. |
| About | Introduction, how she approaches the work, a scannable career timeline, and a short note on technology and AI. |
| Case Studies | Proof, in two sections matching the two areas. Cards link to case study pages at `/case-studies/<id>/`. |
| Case study pages | One page per completed entry: Overview, Challenge, My role, Approach, Outcome, plus a facts block and the highlight line. |
| Contact | What she's open to, one simple form with an optional topic, and an email fallback. |

**Case study structure.** Each case study's markdown body uses the five headings in order: Overview, Challenge, My role, Approach, Outcome. Emphasize ownership and actual contributions. Where a measurable outcome isn't available, describe verifiable deliverables and qualitative outcomes. Never fabricate; leave a visible placeholder. In-progress work sorts below completed work and is labeled, and it does not get a case study page until it ships.

ShopHappens, her affiliate content site, belongs as an entry on the Case Studies page rather than as a page of its own. It is proof that she builds and runs something end to end, and it shares the values thread that runs through her career: helping people navigate complicated systems. Frame it that way. Do not list it as a bare credential.

**Case Studies page curation.** Feature the work that carries real weight, not everything she has ever touched. Quantity dilutes proof. Current entries:

Programs and operations: TD Ameritrade and Charles Schwab, Gloto, Sentinel Insights. These three are also the featured work on Home, in that order. Humana and Project 3 Consulting appear on the About timeline only, until there is verified content for a case study.

Websites and marketing: Inside Out Home Inspector (the full marketing function over seven years, the strongest small-business entry), Hello Again Properties, ShopHappens, and the photographer's site (in progress, labeled, no case study page yet).

Weaker material, which may be named in a short "also build and maintain" line but should not be featured: blbrenovations.com (a single-page contact site) and her Etsy shop (a platform storefront, so it demonstrates no build craft). A thin entry sitting next to a strong one lowers the read on both.

A writing page may return later. Leave room for it in the navigation structure, but do not build or stub it now.

**Real estate.** Erin has been a licensed realtor since 2016 and works as a relocation specialist through a nationwide referral network. This is not a fourth door and does not belong on the Home page or as a featured case study entry. It goes in two places: one line in the About narrative with a link, and a link in the footer. Her referral page and her real estate Facebook page are both platform-controlled, so they demonstrate no build craft and should never be presented as portfolio pieces.

It does earn a mention in the framing of her small-business work, though. The property thread runs deep and covers most of the life of a house. She sold residential real estate and still handles relocation referrals, ran branding, social media, and marketing for a family-owned home inspection business for roughly seven years (now closed), and built sites for a renovation company and a vacation rental business. That makes property and home services a real niche rather than a coincidence.

Two things follow from that, and both should shape how the small-business work is described:

- She has worked inside these businesses, not only built pages for them. She is credible with this kind of client before the first meeting.
- The home inspection engagement was the full marketing function over years, not a website. That is a stronger offer than web design, because a small business owner wants customers rather than a site. Describe the work at that level.

Present the home inspection work accurately: consulting for a small family-owned business, past tense, with the years attached. Do not inflate it into arm's-length agency work, and do not name the family member involved. Do not overclaim the niche as a specialization she actively markets, because she has not marketed it that way before.

---

## 12. Working in this repo

- Read this file at the start of every session.
- Derive every color and type value from sections 4 and 5. Do not introduce new hex values or font families.
- When a copy decision comes up that isn't covered here, draft it and flag it rather than shipping it. Copy is Erin's call.
- Do not add analytics, tracking, or third-party embeds without asking.
- Keep the dependency list short. This site should be maintainable by one person a year from now.

**Never invent facts about Erin.** This is the most important rule in the file. Do not write job titles, dates, employers, project outcomes, metrics, percentages, client names, testimonials, or quotes unless they appear in a source she has provided. A plausible-sounding invented number on a credibility site is worse than an empty section, because a serious reader will probe it.

Where real content is missing, leave the detail out and write a complete, appropriately scoped qualitative description instead. Record the gap in `docs/MISSING_CONTENT.md` as a question for Erin. Do not fill gaps with generic filler that reads like finished copy, and do not leave bracketed editorial instructions visible on the site.
