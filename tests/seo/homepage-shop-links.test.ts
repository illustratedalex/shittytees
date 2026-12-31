import { readFileSync } from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

describe('homepage design links', () => {
  it('sends published politics shirts straight to /shop instead of the /designs redirect', () => {
    const showcase = readFileSync(path.join(process.cwd(), 'components/product/DesignShowcase.tsx'), 'utf8');
    const homepage = readFileSync(path.join(process.cwd(), 'app/page.tsx'), 'utf8');

    expect(homepage).toContain('DesignShowcase');
    expect(showcase).toContain("/shop/' + design.slug");
    expect(showcase).not.toContain("/designs/' + design.slug");
  });
});
