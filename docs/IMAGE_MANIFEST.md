# Image manifest

Every image the site uses, where it appears, and what should replace it. Updated November 2026 for the visual spec (`docs/VISUAL_SPEC.md` section 8): real artifacts carry the visuals, and abstract art appears only where no real artifact exists.

Work entries set `image`, `imageAlt`, `imageWidth`, `imageHeight`, and `imageType` (`art` or `screenshot`) in their frontmatter in `src/content/work/`. `ArtImage` adds a small-screen `srcset` automatically when a `-800.webp` copy sits beside the file; it isn't required.

## Abstract art kept (three pieces)

| File | Appears on | Treatment |
|---|---|---|
| `art/schwab-martech.webp` (converging strands) | MEDAL entry (Home, Work) and case study; source of `og.png` | 4:3, square corners, no border |
| `art/sentinel-insights.webp` (nodes linked by gold lines) | Sentinel Insights entry (Home, Work) and case study | Same |
| `art/gloto.webp` (ribbons through circles) | Gloto entry (Work only) and case study | Same |

All three have alt text that says what the piece represents. Sources are in `assets/img/`.

## Dropped (November 2026)

The Hello Again, ShopHappens, Inside Out, and photographer art; the two Home "What I do" images; the About and Contact decorative pieces; and the Home closing art. Files removed from `public/` and `assets/img/`; they remain in git history. No gold suns anywhere.

## Photos

| File | Appears on | Notes |
|---|---|---|
| `headshot-hero.webp` (800 x 1000) and `-400.webp` | Home hero, right side, 360px wide | 4:5 crop of `assets/headshot-original.png` (1254 square), centered on the face. The source can't reach the spec's 1440 x 1800. |
| `art/hero-work.webp` (1184 x 666) | Work page intro | Sticky-note planning session, 16:9. |
| `work/presenting.webp` (1080 x 720) and `-800.webp` | About page intro | Erin at a podium during an internal presentation. 3:2 crop of the uploaded photo; the slide was already blurred, and its confidentiality footer was painted out before publishing (approved by Erin). Source in `assets/img/presenting-original.jpg`. |
| `work/tealium-digital-velocity-panel-clean.*` | Sentinel Insights case study body | Unchanged. |
| `og.png` (1200 x 630) | Social sharing | Charcoal panel with name and gold connector rule, converging-strands art on the right. |
| `favicon.svg` | Browser tab | Charcoal square, white "ea", gold connector rule. |

## Screenshots still needed (visual spec section 10)

Save them in `public/images/work/` (the spec says `/public/img/work/`; the site's existing images live under `images/`, so use that). Each work entry's frontmatter has a commented block showing exactly what to add.

| File | Wire into |
|---|---|
| `hello-again-desktop.webp` (1600 x 1000) | `hello-again-properties.md` |
| `shophappens-desktop.webp` (1600 x 1000) | `shophappens.md` |
| `blb-renovations-desktop.webp` (1600 x 1000) | `blb-renovations.md` |
| `inside-out-artifact.webp` (1200 x 900), if one exists | `inside-out-home-inspector.md` |
| `photographer-desktop.webp`, after launch and his OK | `photographer-site.md` |

Never use Sentinel's product UI or client data, anything from Red Hat, or anything internal to TD Ameritrade or Schwab.
