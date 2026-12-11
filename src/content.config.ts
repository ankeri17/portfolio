import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Work entries. Each markdown file in src/content/work/ becomes a card on
// the Case Studies page and, when `caseStudy` is true, a detail page at /case-studies/<id>/.
//
// `category` splits the Case Studies page into its two sections and matches the two
// areas on the Home page. `status` sorts complete work above in-progress
// work and labels it. `order` sorts within a category, lowest first.
// `featured` puts an entry in Selected work on the Home page, sorted by
// `featuredOrder`.
//
// `image` is the card image and, unless `detailImage` is set, the case
// study image too. `imageType` decides the treatment, and every type keeps
// the image's natural proportions (no forced crop):
//   'photo'      an authentic event photograph; square corners, no frame
//   'screenshot' a real website or social screenshot in the hairline frame,
//                never shown wider than its own pixels
//   'composite'  a prepared work-sample composition (Humana toolkit), framed
// There is no AI artwork on the site; work with nothing real to show gets
// a live-text treatment instead, such as `testimonial`.
//
// `detailImage` replaces `image` on the case study when the two need
// different compositions (a 4:3 card and a 16:9 hero). Its `caption` sits
// under it.
//
// `testimonial` is a verbatim, role-only quote set as live text. On the
// card it fills the image slot when there is no image; on the case study
// `detailQuote` (or `quote`) sits where the image would.
//
// `logo` shows the client's own logo at modest native size on the case
// study. `focus` is a short list of focus areas, shown on the card.
//
// `stat` is one large figure with a one-line label. Facts only.
//
// The markdown body is the case study. Use `## ` headings in this order:
// Overview, Challenge, My role, Approach, Outcome. Only verified facts go
// in; where an outcome can't be measured, describe it qualitatively
// (BRAND.md section 12).
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    category: z.enum(['programs', 'websites']),
    kind: z.string(),
    organization: z.string().optional(),
    role: z.string().optional(),
    years: z.string().optional(),
    status: z.enum(['complete', 'in-progress']).default('complete'),
    link: z.string().url().optional(),
    summary: z.string(),
    highlight: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().optional(),
    // Intrinsic size of `image`, for layout stability.
    imageWidth: z.number().default(1600),
    imageHeight: z.number().default(1000),
    imageType: z.enum(['photo', 'screenshot', 'composite']).default('screenshot'),
    detailImage: z
      .object({
        src: z.string(),
        alt: z.string(),
        width: z.number(),
        height: z.number(),
        caption: z.string().optional(),
      })
      .optional(),
    imageCaption: z.string().optional(),
    testimonial: z
      .object({
        quote: z.string(),
        detailQuote: z.string().optional(),
        attribution: z.string(),
      })
      .optional(),
    logo: z
      .object({ src: z.string(), alt: z.string(), width: z.number(), height: z.number() })
      .optional(),
    focus: z.string().optional(),
    stat: z.object({ value: z.string(), label: z.string() }).optional(),
    order: z.number(),
    featured: z.boolean().default(false),
    featuredOrder: z.number().optional(),
    caseStudy: z.boolean().default(true),
  }),
});

export const collections = { work };
