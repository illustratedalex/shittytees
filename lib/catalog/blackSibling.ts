import type { Product } from '@/lib/types/product';

export const BLACK_COLOR = 'Black';
const BLACK_SUFFIX = '-black';

export type StorefrontProduct = Product & {
  imageSlug?: string;
};

export function mainSlugForBlackProduct(slug: string): string | null {
  if (!slug.endsWith(BLACK_SUFFIX) || slug.length <= BLACK_SUFFIX.length) return null;
  return slug.slice(0, -BLACK_SUFFIX.length);
}

export function blackSlugForMainProduct(slug: string): string {
  return `${slug}${BLACK_SUFFIX}`;
}

export function blackSiblingRedirectPath(slug: string, mainIsPublic: boolean): string | null {
  const mainSlug = mainSlugForBlackProduct(slug);
  if (!mainSlug || !mainIsPublic) return null;
  return `/shop/${mainSlug}?color=${BLACK_COLOR}`;
}

export function collapseBlackSiblingListings(products: Product[]): StorefrontProduct[] {
  const bySlug = new Map(products.map((product) => [product.slug, product]));

  return products.flatMap((product) => {
    const mainSlug = mainSlugForBlackProduct(product.slug);
    if (mainSlug && bySlug.has(mainSlug)) return [];

    const blackSibling = bySlug.get(blackSlugForMainProduct(product.slug));
    if (!blackSibling) return [product];

    return [{
      ...product,
      imageSlug: blackSibling.slug,
      retailPrice: blackSibling.retailPrice,
    }];
  });
}

export function storefrontImageProduct<T extends { slug: string; imageSlug?: string }>(product: T): T {
  if (!product.imageSlug || product.imageSlug === product.slug) return product;
  return { ...product, slug: product.imageSlug };
}
