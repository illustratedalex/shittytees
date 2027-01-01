import { describe, expect, it } from 'vitest';
import {
  blackSiblingRedirectPath,
  collapseBlackSiblingListings,
  storefrontImageProduct,
} from '@/lib/catalog/blackSibling';
import type { Product } from '@/lib/types/product';

function product(slug: string, retailPrice: number): Product {
  return {
    id: slug,
    slug,
    name: slug,
    description: 'A finished shirt.',
    shortDescription: 'A finished shirt.',
    category: 'T-Shirts',
    collectionSlug: 'holiday-damage',
    active: true,
    publishStatus: 'published',
    featured: false,
    images: [],
    basePrice: 8,
    retailPrice,
    currency: 'USD',
    variants: [],
    tags: [],
    createdAt: new Date('2026-12-01T00:00:00Z'),
    updatedAt: new Date('2026-12-01T00:00:00Z'),
  };
}

describe('black sibling storefront listings', () => {
  it('keeps one listing per design and points the card image at the black sibling', () => {
    const listings = collapseBlackSiblingListings([
      product('new-congress-same-assholes', 28),
      product('new-congress-same-assholes-black', 30),
      product('love-is-blind-divorce-is-expensive', 32),
      product('orphan-black', 26),
    ]);

    expect(listings.map((item) => item.slug)).toEqual([
      'new-congress-same-assholes',
      'love-is-blind-divorce-is-expensive',
      'orphan-black',
    ]);
    expect(listings[0].imageSlug).toBe('new-congress-same-assholes-black');
    expect(listings[0].retailPrice).toBe(30);
    expect(storefrontImageProduct(listings[0]).slug).toBe('new-congress-same-assholes-black');
    expect(listings[1].imageSlug).toBeUndefined();
  });

  it('uses the default variant price rather than a stale product base price', () => {
    const main = product('new-year', 19.5);
    const black = product('new-year-black', 19.5);
    const variant = {id:'m',printfulVariantId:'123',name:'Black M',size:'M',color:'Black',colorHex:'#000',sku:'m',retailPrice:22,available:true};
    black.variants = [variant];
    expect(collapseBlackSiblingListings([main,black])[0].retailPrice).toBe(22);
    main.variants = [variant];
    expect(collapseBlackSiblingListings([main])[0].retailPrice).toBe(22);
  });

  it('redirects a black sibling URL to the main listing with Black selected', () => {
    expect(blackSiblingRedirectPath('new-congress-same-assholes-black', true)).toBe(
      '/shop/new-congress-same-assholes?color=Black',
    );
    expect(blackSiblingRedirectPath('new-congress-same-assholes-black', false)).toBeNull();
    expect(blackSiblingRedirectPath('new-congress-same-assholes', true)).toBeNull();
  });
});
