import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import ProductDetailClient, { ProductViewModel } from '@/app/shop/[slug]/ProductDetailClient';
import { CartProvider } from '@/lib/hooks/useCart';

const light: ProductViewModel = {
  id: 'light-id',
  slug: 'new-congress-same-assholes',
  name: 'New Congress. Same Assholes.',
  description: 'A finished graphic shirt.',
  shortDescription: 'Same assholes.',
  category: 'T-Shirts',
  collectionSlug: 'shitty-politics',
  retailPrice: 28,
  currency: 'USD',
  images: [{ id: 'light', src: 'https://files.cdn.printful.com/files/cef/cefe5538b58a6a37e5eabfd33f54ea4d_preview.png', alt: 'light' }],
  variants: [{
    id: 'light-m',
    printfulVariantId: 'light-printful-m',
    size: 'M',
    color: 'White',
    retailPrice: 28,
    available: true,
  }],
  blackSibling: {
    id: 'black-id',
    slug: 'new-congress-same-assholes-black',
    name: 'New Congress. Same Assholes. (Black)',
    description: 'A finished graphic shirt.',
    shortDescription: 'Same assholes.',
    category: 'T-Shirts',
    collectionSlug: 'shitty-politics',
    retailPrice: 30,
    currency: 'USD',
    images: [{ id: 'black', src: 'https://files.cdn.printful.com/files/2ab/2ab9ca3145516d8eac2256774fce8e8c_preview.png', alt: 'black' }],
    variants: [{
      id: 'black-m',
      printfulVariantId: 'black-printful-m',
      size: 'M',
      color: 'Black',
      retailPrice: 30,
      available: true,
    }],
  },
  initialColor: 'Black',
};

describe('black color option', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('opens on Black and adds the black sibling variant, then a light color uses the light variant', async () => {
    render(
      <CartProvider>
        <ProductDetailClient product={light} relatedProducts={[]} />
      </CartProvider>,
    );

    expect(screen.getByRole('button', { name: 'Black' })).toHaveClass('bg-[#f2e8d5]');
    expect(screen.getByRole('button', { name: 'White' })).toBeInTheDocument();
    expect(screen.getByText('$30.00')).toBeInTheDocument();

    await waitFor(() => {
      expect(localStorage.getItem('shittytees_cart')).toBeTruthy();
    });
    fireEvent.click(screen.getByRole('button', { name: 'ADD TO CART' }));
    await waitFor(() => {
      const cart = JSON.parse(localStorage.getItem('shittytees_cart') || '{}');
      expect(cart.items[0]).toMatchObject({
        productId: 'black-id',
        variantId: 'black-m',
        color: 'Black',
        unitPrice: 30,
        printfulVariantId: 'black-printful-m',
      });
    });

    fireEvent.click(screen.getByRole('button', { name: 'White' }));
    expect(screen.getByText('$28.00')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /front flat mockup/i })).toHaveAttribute(
      'src',
      'https://files.cdn.printful.com/files/cef/cefe5538b58a6a37e5eabfd33f54ea4d_preview.png',
    );
    fireEvent.click(screen.getByRole('button', { name: /ADD TO CART|Added to Cart/ }));
    await waitFor(() => {
      const cart = JSON.parse(localStorage.getItem('shittytees_cart') || '{}');
      expect(cart.items).toEqual(expect.arrayContaining([
        expect.objectContaining({
          productId: 'light-id',
          variantId: 'light-m',
          color: 'White',
          unitPrice: 28,
          printfulVariantId: 'light-printful-m',
        }),
      ]));
    });
  });
});
