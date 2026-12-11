// Testimonials from a CEO recommendation letter (Sentinel Insights), a
// farewell card from Humana colleagues, and farewell emails from TD
// Ameritrade and Red Hat colleagues. Quotes are verbatim, trims are
// marked with an ellipsis, and attributions are role and organization only:
// never add a name. Each quote appears on exactly one page, set by
// `placement`: 'home', 'about', 'contact', or 'work/<entry id>' for a case
// study. The build fails if a quote is listed twice.
import data from './testimonials.json';

export interface Testimonial {
  quote: string;
  role: string;
  org: string;
  placement: string;
}

const testimonials: Testimonial[] = data;

const seen = new Set<string>();
for (const t of testimonials) {
  if (seen.has(t.quote)) throw new Error(`Testimonial used twice: ${t.quote}`);
  seen.add(t.quote);
  if (/[—"']/.test(t.quote)) throw new Error(`Use curly quotes and no em dashes: ${t.quote}`);
}

export function testimonialsFor(placement: string): Testimonial[] {
  return testimonials.filter((t) => t.placement === placement);
}
