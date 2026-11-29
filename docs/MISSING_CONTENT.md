# Open questions for Erin

The October 2026 content brief resolved every placeholder. The site carries no visible editorial markers. What remains is a short list of facts where the brief and earlier notes disagreed, or where an assumption was made.

## Dates that differ from what Erin said earlier

The brief's dates were used on the site because it is sourced from uploaded records. Confirm them, and the timeline in `src/pages/about.astro` is a one-line change each.

| Role | Erin said earlier | Brief says (now on site) |
|---|---|---|
| Humana, agile coach | 2023 to 2024 | January 2024 to April 2025 |
| Raytheon Solipsys | 2007 to 2011 | July 2006 to March 2011 |

## Assumptions made

- **Bayer Crop Science** has no dates in the brief and is described as consulting work. It appears as an engagement note under Project 3 Consulting on the About timeline, not as its own entry. Move it if it was a separate contract.
- **TD Ameritrade "more than 100 digital properties" and OneTrust.** The brief says to keep the 100-plus figure only if existing project material supports it. It came from the copy Erin wrote for the previous version of the site, so it stays, with OneTrust alongside Tealium as before. Say the word to drop either.
- **Date style.** The brief writes ranges with an en dash (2021–2026). The site uses "2021 to 2026" throughout, matching BRAND.md's no-dash rule and the existing voice.
- **Page titles** follow the brief's capitalization ("Program & Operations Leadership") in the browser tab and search results only. Visible headings stay in sentence case per BRAND.md.

## Still to do when ready

- **Photographer site.** Launch date and URL, then set `status: 'complete'` and add `link` in `src/content/work/photographer-site.md`.
- **Contact form delivery.** Send a test message on the deployed site and confirm it arrives. Form detection may need enabling in the Netlify dashboard.

## November 2026 visual spec: copy Erin needs to write

Search the repo for `TODO(Erin)` to find each one. Visible placeholders render in a dashed red box so they can't ship unnoticed.

- **Home hero headline.** The spec asks for a new line from Erin's throughline. The approved October headline stays until then (comment in `src/pages/index.astro`).
- **Home, How I work (03).** One short story, five to seven sentences, about a stalled project. Visible placeholder. The colleague quote below it is now in (René Morales).
- **About, Technology and AI.** Confirm the three projects named (this site, the Watercooler Arcade, a portfolio prototype), say what the Arcade is, and add one thing decided or rewritten by hand. Visible placeholder.
- **Hello Again title.** Confirm the number of properties so the title can say "two Wisconsin rentals" or similar. Add a stat only if verified.
- **BLB Renovations summary.** One or two sentences on the site.

## Assumptions made in the November 2026 pass

- **Home stat row** has a section label, "At a glance," so it can carry the `01` numeral. Rename freely.
- **Stats used** (each from existing site copy): 20+ years; 100+ digital properties at MEDAL; 1st employee at Sentinel; 2007 for ShopHappens. Per entry: MEDAL 100+, Sentinel 3 CEOs, Inside Out 7 years, ShopHappens 2007.
- **About approach** is cut to two items, each with an example taken from the MEDAL and Sentinel case studies.
- **About timeline** shows years only; month-level dates remain in the case studies.
- **Hero support line** is now the spec's single line ("More than 20 years across enterprise technology, startups, and small business."). The October lede sentence was dropped to match.
- **Footer description**: "Program and operations leader in Columbia, Maryland," taken from the spec's hero eyebrow.
- **Light gray band** (`#F4F4F4`) is not used: red and gray-mid text both fail AA on it (4.33 and 4.19).
- **The marginalia aside** on About was removed; its paragraph stays.

## Colleague quotes (added November 2026)

Verbatim excerpts from public LinkedIn recommendations Erin shared. Spec section 9 asks for permission before using a colleague's words, so check with each person.

| Quote from | Where | Recommendation date |
|---|---|---|
| René Morales | Home, How I work | August 2022 (Bayer Crop Science program) |
| Hannah Wohlfert | MEDAL case study, end | December 2019 |
| Paul Shaklan | Gloto case study, end | June 2016 |

Not used yet:
- **Adam Y. (2025, agile coaching).** Strong fit for About, but only the initial shows in the screenshot. Needs his full name and which engagement it was.
- **Stephanie Lawson (2014).** The text was cut off in the screenshot.
- Paul's recommendation names NBC, YouTube, Turner Sports, and Wyndham as Gloto clients. The site lists Marvel, the NBA, NBCUniversal, Wyndham Worldwide, and Google, from the October brief. Both can be true; nothing was changed.
