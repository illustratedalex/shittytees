import { getPublicProducts } from '@/lib/catalog/service';
import { storefrontImageProduct } from '@/lib/catalog/blackSibling';
import { SHARE_CARD_CONTENT_TYPE, SHARE_CARD_HEIGHT, SHARE_CARD_WIDTH, shareMockupForProduct } from '@/lib/seo/shareCard';
import { renderListingShareCard } from '@/lib/seo/shareCardImage';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const alt = 'Shitty Tees. Terrible ideas. Excellent shirts.';
export const size = { width: SHARE_CARD_WIDTH, height: SHARE_CARD_HEIGHT };
export const contentType = SHARE_CARD_CONTENT_TYPE;

export default async function Image() {
  const products = await getPublicProducts();
  const mockups = products
    .map((product) => shareMockupForProduct(storefrontImageProduct(product)))
    .filter((src): src is string => Boolean(src));

  return renderListingShareCard('Shitty Tees', mockups);
}
