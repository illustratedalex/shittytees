const CATALOG_PHOTO = /(?:^|\/\/)(?:files\.cdn\.)?printful\.com\/products\//i;

export function isPrintfulCatalogPhoto(src?: string): boolean {
  return Boolean(src && CATALOG_PHOTO.test(src));
}
