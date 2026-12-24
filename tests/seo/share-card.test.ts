import { describe, expect, it } from 'vitest';
import { metadata as homeMetadata } from '@/app/page';
import { metadata as shopMetadata } from '@/app/shop/page';
import { generateMetadata as generateCollectionMetadata } from '@/app/collections/[slug]/page';
import { PRODUCT_PRESENTATIONS } from '@/data/productPresentation';
import { fallbackListingMockups, isPrintfulCatalogPhoto, listingShareImage, productShareImage, shareMockupForSlug } from '@/lib/seo/shareCard';

const SHOP_SLUGS = [
  '2027-same-shit-higher-prices',
  'bad-influence-worse-fucking-ideas',
  'black-friday-blacker-mood',
  'burn-the-rulebook-keep-the-lighter',
  'campaign-promises-batteries-not-included',
  'champagne-at-midnight-regret-by-12-05',
  'check-engine-fuck-my-life',
  'childhood-paid-my-therapists-mortgage',
  'christmas-trees-up-thanksgiving-skipped',
  'corporate-family-pay-my-bills',
  'cover-ups-cost-extra-regret-is-free',
  'elected-not-housebroken',
  'elf-on-the-shelf-me-on-the-floor',
  'family-dinner-hazard-pay-required',
  'first-snow-last-nerve',
  'fuck-around-keep-the-receipts',
  'gilded-ballroom-trailer-park-economy',
  'holiday-flash-special-your-ex-s-name-half-off',
  'i-don-t-tattoo-pinterest',
  'i-return-gifts-not-calls',
  'live-laugh-fuck-the-landlord',
  'love-is-blind-divorce-is-expensive',
  'minimum-wage-maximum-fuck-you',
  'motel-misery-no-vacancy-for-your-bullshit',
  'my-ex-was-a-warning-label',
  'my-year-wrapped-top-genre-bad-choices',
  'new-congress-same-assholes',
  'new-year-s-resolution-lower-expectations',
  'no-kings-no-bosses-no-bullshit',
  'office-party-survivor-hr-has-questions',
  'online-strangers-half-my-family',
  'raised-wrong-still-your-problem',
  'rent-is-due-so-is-the-revolution',
  'retirement-plan-haunt-this-place',
  'secret-santa-budget-20-grudge-lifetime',
  'shitbox-financial-hostage',
  'shop-heater-died-my-mood-did-too',
  'shortest-day-of-the-year-still-too-long',
  'snow-season-back-pain',
  'thankful-my-family-lives-two-hours-away',
  'turkeys-get-pardoned-i-don-t',
  'ugly-sweater-contest-winner-personality-still-ugly',
  'working-christmas-eve-holiday-pay-zero-joy',
  'year-end-review-showed-up-mostly',
];

describe('share cards', () => {
  it('rejects Printful catalog stock photos as share mockups', () => {
    expect(isPrintfulCatalogPhoto('https://files.cdn.printful.com/products/71/9527_1787127099.jpg')).toBe(true);
    expect(isPrintfulCatalogPhoto('https://files.cdn.printful.com/files/2ab/2ab9ca3145516d8eac2256774fce8e8c_preview.png')).toBe(false);
  });

  it('uses the black New Congress mockup and the black Burn the Rulebook mockup', () => {
    expect(shareMockupForSlug('new-congress-same-assholes')).toBe(
      'https://files.cdn.printful.com/files/2ab/2ab9ca3145516d8eac2256774fce8e8c_preview.png',
    );
    expect(shareMockupForSlug('burn-the-rulebook-keep-the-lighter')).toBe(
      'https://files.cdn.printful.com/files/e98/e98bfa5f2c232150da70e740e17e229c_preview.png',
    );
  });

  it('finds a design mockup for every current shop listing', () => {
    expect(SHOP_SLUGS).toHaveLength(44);
    for (const slug of SHOP_SLUGS) {
      const mockup = shareMockupForSlug(slug);
      expect(mockup, slug).toBeTruthy();
      expect(isPrintfulCatalogPhoto(mockup)).toBe(false);
    }
  });

  it('builds listing share mockups from real black design previews', () => {
    const mockups = fallbackListingMockups();
    expect(mockups.length).toBeGreaterThan(0);
    expect(mockups.every((src) => !isPrintfulCatalogPhoto(src))).toBe(true);
  });

  it('falls back to a light mockup only when no black presentation exists', () => {
    const lightOnly = PRODUCT_PRESENTATIONS.find((item) => item.slug === 'love-is-blind-divorce-is-expensive');
    expect(shareMockupForSlug('love-is-blind-divorce-is-expensive')).toBe(lightOnly?.frontImage);
  });

  it('points product, shop, collection, and homepage shares at 1200x630 PNG routes', async () => {
    expect(productShareImage('new-congress-same-assholes', 'New Congress. Same Assholes.')).toEqual({
      url: 'https://shittytees.com/shop/new-congress-same-assholes/opengraph-image',
      width: 1200,
      height: 630,
      type: 'image/png',
      alt: 'New Congress. Same Assholes.',
    });
    expect(homeMetadata.openGraph?.images).toEqual([
      listingShareImage('/', 'Shitty Tees. Terrible ideas. Excellent shirts.'),
    ]);
    expect(shopMetadata.openGraph?.images).toEqual([
      listingShareImage('/shop', 'The Shirts | Shitty Tees'),
    ]);
    const collection = await generateCollectionMetadata({ params: Promise.resolve({ slug: 'shitty-politics' }) });
    expect(collection.openGraph?.images).toEqual([
      listingShareImage('/collections/shitty-politics', String(collection.title)),
    ]);
  });
});
