import { BRAND_NAME } from './site';

/** New Arrivals lists the same public shirts as /shop, so it should not be a second indexable URL. */
export const SHOP_DUPLICATE_COLLECTION = 'new-arrivals';

export type CollectionSeoCopy = {
  title: string;
  description: string;
  intro: string;
};

const COLLECTION_SEO: Record<string, CollectionSeoCopy> = {
  'shitty-politics': {
    title: `Shitty Politics: Funny Political Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny political graphic tees. Empty promises, questionable leadership, and shirts for people with zero faith and decent taste.',
    intro:
      'Empty promises. Questionable leadership. Excellent shirts. Funny political graphic tees for campaign season and every other disappointment.',
  },
  'shitty-childhoods': {
    title: `Shitty Childhoods: Funny Childhood Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny childhood graphic tees. Dysfunctional nostalgia, feral beginnings, and expensive coping skills, printed loud.',
    intro:
      'Dysfunctional nostalgia, feral beginnings, and expensive coping skills. Funny childhood graphic tees for people who survived snack time and worse.',
  },
  'shitty-cars': {
    title: `Shitty Cars: Funny Car Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny car graphic tees. Rust buckets, warning lights, and financial hostage situations for people who still turn the key.',
    intro:
      'Rust buckets, warning lights, and financial hostage situations. Funny car graphic tees for drivers whose check-engine light pays rent.',
  },
  'shitty-housing': {
    title: `Shitty Housing: Funny Landlord Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny landlord and housing graphic tees. Premium rent, discount repairs, and absolutely no landlord appreciation.',
    intro:
      'Premium rent. Discount repairs. Absolutely no landlord appreciation. Funny housing graphic tees for tenants keeping the receipts.',
  },
  'shitty-jobs': {
    title: `Shitty Jobs: Funny Work & Coworker Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny work and coworker graphic tees. Tiny paychecks, corporate bullshit, and impressive levels of burnout.',
    intro:
      'Tiny paychecks, corporate bullshit, and impressive levels of burnout. Funny work and coworker graphic tees for the shift that never quite ends.',
  },
  'shitty-relationships': {
    title: `Shitty Relationships: Funny Relationship Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny relationship graphic tees. Red flags, terrible exes, and love with a very expensive exit fee.',
    intro:
      'Red flags, terrible exes, and love with a very expensive exit fee. Funny relationship graphic tees for people who already know better.',
  },
  'shitty-decisions': {
    title: `Shitty Decisions: Funny Bad Decision Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny graphic tees for bad decisions. Bad influences, worse ideas, and receipts you probably should have burned.',
    intro:
      'Bad influences, worse ideas, and receipts you probably should have burned. Funny graphic tees for decisions that felt excellent at the time.',
  },
  'dark-humor': {
    title: `Dark Humor: Funny Dark Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny dark humor graphic tees. Dry delivery, clean print execution, and premium blanks for questionable timing.',
    intro: 'Dry delivery, clean print execution, premium blanks. Funny dark humor graphic tees for people who laugh at the wrong time.',
  },
  'blue-collar': {
    title: `Blue Collar: Funny Work Shift Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop funny blue collar graphic tees. Work-shift energy, after-hours honesty, and shirts that already know the overtime speech.',
    intro: 'Work-shift energy and after-hours honesty. Funny work-shift graphic tees for night crews, shop floors, and the ride home.',
  },
  'tattoo-culture': {
    title: `Tattoo Culture: Tattoo Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop tattoo graphic tees with linework-driven graphics, grit, and restraint. Built for shops, collectors, and people who sit still.',
    intro: 'Linework-driven graphics with grit and restraint. Tattoo graphic tees for shops, collectors, and people who sit still on purpose.',
  },
  'artists-bench': {
    title: `Artist's Bench: Artist Graphic Tees | ${BRAND_NAME}`,
    description:
      'Shop artist graphic tees inspired by sketchbooks, tattoo shops, late nights, and the people who make things by hand.',
    intro:
      'Built from the same place good tattoos start: a rough idea, a sharp eye, too much coffee, and a workbench covered in evidence. Artist graphic tees for people who make things by hand.',
  },
  archive: {
    title: `Archive: Earlier Shitty Tees Graphic Designs | ${BRAND_NAME}`,
    description: 'Browse earlier Shitty Tees graphic shirt designs and questionable decisions from the vault.',
    intro: 'Earlier Shitty Tees designs and questionable decisions from the vault.',
  },
  'new-arrivals': {
    title: `New Arrivals: New Funny Graphic Tees | ${BRAND_NAME}`,
    description: 'Shop new funny graphic tees from Shitty Tees. Fresh prints, same questionable taste.',
    intro: 'Fresh graphics, cut for everyday chaos. New funny graphic tees while the ink is still a bad idea.',
  },
  'best-sellers': {
    title: `Best Sellers: Popular Funny Graphic Tees | ${BRAND_NAME}`,
    description: 'Shop the most popular funny graphic tees from Shitty Tees. The pieces people keep reaching for.',
    intro: 'The pieces people keep reaching for. Popular funny graphic tees with a proven record of poor judgment.',
  },
  'drop-001': {
    title: `Drop 001: Funny Graphic Tee Capsule | ${BRAND_NAME}`,
    description: 'Shop Drop 001 funny graphic tees. Professionally Unsupervised, the launch capsule.',
    intro: 'Professionally Unsupervised. The launch capsule of funny graphic tees.',
  },
  'limited-runs': {
    title: `Limited Runs: Limited Funny Graphic Tees | ${BRAND_NAME}`,
    description: 'Shop limited-run funny graphic tees. Short-window graphics and one-off experiments.',
    intro: 'Short-window graphics and one-off experiments. Limited funny graphic tees before they disappear.',
  },
  'holiday-damage': {
    title: `Holiday Damage: Funny Holiday Graphic Tees | ${BRAND_NAME}`,
    description: 'Shop funny holiday graphic tees. Seasonal releases for people who avoid polite small talk.',
    intro: 'Seasonal releases for people who avoid polite small talk. Funny holiday graphic tees with no interest in matching pajamas.',
  },
};

export function collectionCanonicalPath(slug: string): string {
  return slug === SHOP_DUPLICATE_COLLECTION ? '/shop' : `/collections/${slug}`;
}

export function collectionIsIndexable(productCount: number): boolean {
  return productCount > 0;
}

export function includeCollectionInSitemap(slug: string, productCount: number): boolean {
  return collectionIsIndexable(productCount) && slug !== SHOP_DUPLICATE_COLLECTION;
}

export function collectionSeoCopy(slug: string, fallbackName: string, fallbackDescription: string): CollectionSeoCopy {
  return (
    COLLECTION_SEO[slug] || {
      title: `${fallbackName} | ${BRAND_NAME}`,
      description: fallbackDescription,
      intro: fallbackDescription,
    }
  );
}
