import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { PRODUCT_PRESENTATIONS, getProductPresentation, isRealProductImage } from '@/data/productPresentation';
import { blackSlugForMainProduct, mainSlugForBlackProduct } from '@/lib/catalog/blackSibling';
import { isPrintfulCatalogPhoto } from '@/lib/products/printfulCatalogPhoto';
import { siteOrigin } from '@/lib/seo/site';

export const SHARE_CARD_WIDTH = 1200;
export const SHARE_CARD_HEIGHT = 630;
export const SHARE_CARD_BACKGROUND = '#0b0b0b';
export const SHARE_CARD_CONTENT_TYPE = 'image/png';

export { isPrintfulCatalogPhoto };

export function isShareMockup(src?: string): boolean {
  return isRealProductImage(src) && !isPrintfulCatalogPhoto(src);
}

function presentationFrontImage(slug: string): string | undefined {
  const frontImage = getProductPresentation(slug)?.frontImage;
  return isShareMockup(frontImage) ? frontImage : undefined;
}

export function shareMockupForSlug(slug: string): string | undefined {
  const mainSlug = mainSlugForBlackProduct(slug) || slug;
  return presentationFrontImage(blackSlugForMainProduct(mainSlug))
    || presentationFrontImage(mainSlug)
    || presentationFrontImage(slug);
}

export function shareMockupForProduct(product: { slug: string; images: Array<{ src: string }> }): string | undefined {
  return shareMockupForSlug(product.slug)
    || product.images.map((image) => image.src).find((src) => isShareMockup(src));
}

export function fallbackListingMockups(limit = 4): string[] {
  const urls: string[] = [];
  const ranked = [
    ...PRODUCT_PRESENTATIONS.filter((presentation) => presentation.slug.endsWith('-black')),
    ...PRODUCT_PRESENTATIONS.filter((presentation) => !presentation.slug.endsWith('-black')),
  ];
  for (const presentation of ranked) {
    const mockup = shareMockupForSlug(presentation.slug);
    if (mockup && !urls.includes(mockup)) urls.push(mockup);
    if (urls.length >= limit) break;
  }
  return urls;
}

export function listingShareMockups(
  products: Array<{ slug: string; imageSlug?: string; images: Array<{ src: string }> }>,
  limit = 4,
): string[] {
  const urls: string[] = [];
  for (const product of products) {
    const mockup = shareMockupForProduct({
      slug: product.imageSlug || product.slug,
      images: product.images,
    });
    if (mockup && !urls.includes(mockup)) urls.push(mockup);
    if (urls.length >= limit) return urls;
  }
  for (const mockup of fallbackListingMockups(limit)) {
    if (!urls.includes(mockup)) urls.push(mockup);
    if (urls.length >= limit) break;
  }
  return urls;
}

export function productShareImagePath(slug: string): string {
  const mainSlug = mainSlugForBlackProduct(slug) || slug;
  return `/shop/${mainSlug}/opengraph-image`;
}

export function productShareImage(slug: string, name: string, origin = siteOrigin()) {
  return {
    url: `${origin}${productShareImagePath(slug)}`,
    width: SHARE_CARD_WIDTH,
    height: SHARE_CARD_HEIGHT,
    type: SHARE_CARD_CONTENT_TYPE,
    alt: name,
  };
}

export function listingShareImage(path: string, alt: string, origin = siteOrigin()) {
  const normalized = path === '/' ? '/opengraph-image' : `${path.replace(/\/+$/, '')}/opengraph-image`;
  return {
    url: `${origin}${normalized}`,
    width: SHARE_CARD_WIDTH,
    height: SHARE_CARD_HEIGHT,
    type: SHARE_CARD_CONTENT_TYPE,
    alt,
  };
}

function mimeForPath(src: string, contentType?: string | null): string {
  if (contentType?.startsWith('image/')) return contentType.split(';')[0];
  if (src.endsWith('.jpg') || src.endsWith('.jpeg')) return 'image/jpeg';
  if (src.endsWith('.webp')) return 'image/webp';
  return 'image/png';
}

export async function loadShareImageSrc(src: string): Promise<string | undefined> {
  if (!isShareMockup(src)) return undefined;

  try {
    if (src.startsWith('/')) {
      const file = await readFile(path.join(process.cwd(), 'public', src));
      return `data:${mimeForPath(src)};base64,${file.toString('base64')}`;
    }

    const response = await fetch(src);
    if (!response.ok) return undefined;
    const buffer = Buffer.from(await response.arrayBuffer());
    return `data:${mimeForPath(src, response.headers.get('content-type'))};base64,${buffer.toString('base64')}`;
  } catch {
    return undefined;
  }
}
