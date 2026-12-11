# Open questions for Erin

Everything from the October brief, the November 2026 visual spec, and the December 2026 visual refresh is resolved except the items below.

## Still to do when ready

- **49th Parallel Photography.** When the site is live, set `status: 'complete'` and add `link` in `src/content/work/photographer-site.md`. This is the only `TODO(Erin)` left in the code. If the photographer objects to the screenshot, remove the `image` fields.
- **Humana toolkit hero.** The current composite hides step 3 under the playbook card. Replace `public/images/work/humana-toolkit-hero.webp` (and its `-800` copy) with a corrected version at the same size.
- **Contact form delivery.** Send a test message on the deployed site and confirm it arrives in the Netlify dashboard and by email. Enable form detection in Netlify if it doesn't.

## Colleague quotes

Verbatim excerpts from LinkedIn recommendations, anonymized at Erin's request: no names, only the relationship and year. Keep any future quotes the same way.

| Quote | Where | Caption |
|---|---|---|
| "I've witnessed her turn a disjointed mess of a team into..." | Home, How I work | Colleague on a digital marketing program at Bayer Crop Science, 2022 |
| "She has a rare talent for communication..." | About, after How I approach the work | Product owner at Humana, 2025 |
| "She communicates clearly..." | MEDAL case study, end | Teammate, 2019 |
| "Erin earned the trust of her coworkers..." | Gloto case study, end | Colleague at Gloto, 2016 |
| "Erin is a top-notch communicator and organizer" | Not shown since the Gloto card got its photo (kept in `gloto.md`) | VP of Engineering, Gloto |
| "Erin clearly defined employee responsibilities..." | Gloto case study, panel after the lead photo | VP of Engineering, Gloto |

## Testimonials (December 2026)

From a CEO recommendation letter and a Humana farewell card. Stored in `src/data/testimonials.json` (`quote`, `role`, `org`, `placement`) and rendered by `src/components/Testimonial.astro`. Verbatim, role and organization only, never names, and each quote on one page only (the build fails on a duplicate). The full letter and card are not posted.

| Quote | Where | Caption |
|---|---|---|
| "What sets Erin apart is her ability to create structure..." | Home, below the hero | CEO, Sentinel Insights |
| "She was not focused on titles..." | About, What colleagues say | CEO, Sentinel Insights |
| "You've left the team and org in a better place..." | About, What colleagues say | Colleague, Humana |
| "Your partnership helped shape our new strategy..." | About, What colleagues say | Colleague, Humana |
| "I could tell from the moment you arrived..." | About, What colleagues say | Colleague, Humana |
| "Her deep understanding of our platform..." | Sentinel Insights case study, end | CEO, Sentinel Insights |
| "I appreciate your ability to combine candor and tact." | Contact, under the intro | Colleague, Humana |
