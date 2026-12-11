# Image manifest

Every image the site uses and where it appears. Updated December 2026 for the visual refresh: the site uses only authentic photographs, real screenshots, prepared work samples, and live typography. There is no standalone AI artwork anywhere, including social previews.

Work entries set `image`, `imageAlt`, `imageWidth`, `imageHeight`, and `imageType` (`photo`, `screenshot`, or `composite`) in their frontmatter in `src/content/work/`; `detailImage` overrides the case study image, and `testimonial` gives a live-text quote panel to work with nothing to show. Every type keeps its natural proportions. Screenshots and composites are framed and never shown wider than their own pixels. `ArtImage` adds a small-screen `srcset` automatically when a `-800.webp` copy sits beside the file.

## Work samples (`public/images/work/`)

| File | Appears on | Notes |
|---|---|---|
| `tealium-digital-velocity-panel-clean.*` (1774 x 887) | Sentinel Insights card (Home, Case Studies) and case study | Event photo, Erin moderating. |
| `presenting.webp` (1080 x 720) and `-800.webp` | MEDAL card (Home, Case Studies) and case study | Erin at a podium at TD Ameritrade, around 2019. Formerly the About intro photo. The slide was already blurred, and its confidentiality footer was painted out (approved by Erin). Source in `assets/img/presenting-original.jpg`. |
| `work-tda-planning-session.webp` (824 x 535) | Case Studies page intro | Erin speaking at a sticky-note planning wall at a TD Ameritrade planning session. Uncropped. Source in `assets/img/work-tda-planning-session.jpg`. Replaced `td-ameritrade-planning.webp` (December 2026). |
| `gloto-booth.webp` (512 x 911) | Gloto case study body, after Overview, 360px max, captioned | Uncropped portrait. The Gloto card and case study lead stay live-text quotes. Source in `assets/img/gloto-booth.jpg`. |
| `minneanalytics-2025-sentinel.webp` (686 x 858) | Sentinel Insights case study, after Approach, captioned | 4:5 crop. The banner shows Northern branding; the caption explains the context. Source in `assets/img/minneanalytics-2025-sentinel.jpg`. |
| `umd-alum-testudo.webp` (540 x 675) | About, Education, shown small (320px max), captioned | 4:5 crop from the top, keeping the full shirt text and Testudo's head. The site's one casual photo. Source in `assets/img/umd-alum-testudo.jpg`. |
| `humana-toolkit-card.webp` (1600 x 1200) and `-800` | Humana card (Home, Case Studies) | Adapted toolkit composite. Do not crop away its labels. |
| `humana-toolkit-hero.webp` (1600 x 900) and `-800` | Humana case study, with the confidentiality caption | Same. Placeholder: card 3 hides step 3 ("Recalibration"); Erin will supply a fixed version. |
| `49th-parallel-photography-website.webp` (1089 x 786) | 49th Parallel card | Screenshot. |
| `shophappens-website.webp` (806 x 818) | ShopHappens card and case study | Screenshot; 60px of empty space under the header removed, nothing else. |
| `hello-again-properties-website.webp` (830 x 597) | Hello Again card and case study | Screenshot; shows one of the two properties. |
| `blb-renovations-website.webp` (982 x 791) | BLB card | Screenshot. |
| `inside-out-instagram.webp` (934 x 795) | Inside Out card and case study | Instagram grid cropped to the posts; login bar and tabs removed. |
| `inside-out-logo.webp` (235 x 137) | Inside Out case study header, native size | The client's own logo (not designed by Erin). |
| `measurecamp-dc-presenting.*` | About, Community and mentorship | Unchanged. |

## Community (`public/images/community/`)

| File | Appears on | Notes |
|---|---|---|
| `owl-iwd-2018.webp` (607 x 759) | About, Women in technology, Oracle card main photo | 4:5 crop. International Women's Day 2018. |
| `owl-iwd-2018-sign.webp` (480 x 354) | Oracle card, small secondary photo | Natural proportions. |
| `tda-wit-iwd-2020.webp` (676 x 845) | TD Ameritrade card main photo | 4:5 crop. International Women's Day 2020 event Erin organized. |
| `tda-wit-iwd-2019.webp` (480 x 474) | TD Ameritrade card, small secondary photo | Natural proportions. |

## Other

| File | Appears on | Notes |
|---|---|---|
| `headshot-hero.webp` (800 x 1000) and `-400.webp` | Home hero | 4:5 crop of `assets/headshot-original.png`. |
| `og.png` (1200 x 630) | Social sharing | Typography only: charcoal panel, name, gold connector rule, headline. |
| `favicon.svg` | Browser tab | Charcoal square, white "ea", gold connector rule. |

## Removed (December 2026)

`td-ameritrade-planning.webp` and its original, replaced by `work-tda-planning-session.webp`.

The three remaining abstract AI art pieces (MEDAL, Sentinel Insights, Gloto) and the AI-generated Work page photo (now the Case Studies page), from `public/images/art/` and `assets/img/`. They remain in git history.

Never use Sentinel's product UI or client data, anything from Red Hat, or anything internal to TD Ameritrade, Schwab, or Humana beyond the adapted toolkit.
