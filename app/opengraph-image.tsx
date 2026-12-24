import { getPublicProducts } from '@/lib/catalog/service';
import { SHARE_CARD_CONTENT_TYPE, SHARE_CARD_HEIGHT, SHARE_CARD_WIDTH, listingShareMockups } from '@/lib/seo/shareCard';
import { renderListingShareCard } from '@/lib/seo/shareCardImage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Shitty Tees. Terrible ideas. Excellent shirts.';
export const size = { width: SHARE_CARD_WIDTH, height: SHARE_CARD_HEIGHT };
export const contentType = SHARE_CARD_CONTENT_TYPE;

export default async function Image() {
  const products = await getPublicProducts();
  return renderListingShareCard('Shitty Tees', listingShareMockups(products));
}
