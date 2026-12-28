import { describe, it, expect } from 'vitest';
import React from 'react';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { isQuoteOnly, parseQuoteOptions, quoteSpecification, quoteLineKey } from '@/lib/quoteOnly';
import { BUILDING_MATERIALS } from '@/lib/buildingMaterials';
import { ALL_PRODUCTS } from '@/lib/productData';
import { toCartItem } from '@/lib/cartItem';
import { unitPlural } from '@/lib/variants';
import MiniMarkdown from '@/lib/miniMarkdown';

describe('quote-only products', () => {
  it('parses enquiry options into groups', () => {
    const g = parseQuoteOptions('Grade: M20, M25, M25 , M30\nPlacement: Pump, Chute\n\nno colon, a, b');
    expect(g).toEqual([
      { name: 'Grade', values: ['M20', 'M25', 'M30'] },
      { name: 'Placement', values: ['Pump', 'Chute'] },
      { name: 'Option', values: ['no colon', 'a', 'b'] },
    ]);
    expect(parseQuoteOptions('')).toEqual([]);
  });

  it('builds the specification sent with the RFQ', () => {
    const groups = parseQuoteOptions('Grade: M20, M25\nPlacement: Pump, Chute');
    expect(quoteSpecification(groups, { Grade: 'M25' }, { note: '  site at  Matigara ' }))
      .toBe('Grade: M25 · site at Matigara');
    expect(quoteSpecification(groups, { Grade: 'M25', Placement: 'Pump' }, { requiredBy: '2027-01-12' }))
      .toMatch(/^Grade: M25 · Placement: Pump · Required by 12 Jan 2027$/);
  });

  it('keeps different grades as separate quote lines', () => {
    expect(quoteLineKey('p1', { Grade: 'M20' })).not.toBe(quoteLineKey('p1', { Grade: 'M25' }));
    expect(quoteLineKey('p1', {})).toBe('p1');
  });

  it('treats a product with no price as price-on-request, but not one still loading', () => {
    expect(isQuoteOnly({ price: 0 })).toBe(true);
    expect(isQuoteOnly({ price: 0, variants: [{ price: 380 }] })).toBe(false);
    expect(isQuoteOnly({ price: 480 })).toBe(false);
    expect(isQuoteOnly({ price: undefined })).toBe(false);
    expect(isQuoteOnly(null)).toBe(false);
  });

  it('marks cart lines so the cart refuses them', () => {
    const rmc = BUILDING_MATERIALS[0];
    expect(isQuoteOnly(rmc)).toBe(true);
    expect(toCartItem(rmc).quoteOnly).toBe(true);
  });

  it('ships ten priced-on-request materials in the built-in catalogue', () => {
    expect(BUILDING_MATERIALS).toHaveLength(10);
    const slugs = new Set(ALL_PRODUCTS.map((p) => p.slug));
    expect(slugs.size).toBe(ALL_PRODUCTS.length);
    BUILDING_MATERIALS.forEach((m) => {
      expect(m.quoteOnly).toBe(true);
      expect(m.price).toBe(0);
      expect(m.cat).toBe('Building Materials');
      expect(m.image).toMatch(/^\/images\/materials\/.+\.jpg$/);
      expect(parseQuoteOptions(m.quoteOptions).length).toBeGreaterThan(0);
      expect(ALL_PRODUCTS.some((p) => p.slug === m.slug)).toBe(true);
    });
  });

  it('writes building-material units the way the server does', () => {
    expect(unitPlural('m³', 24)).toBe('m³');
    expect(unitPlural('cft', 300)).toBe('cft');
    expect(unitPlural('brass', 6)).toBe('brass');
    expect(unitPlural('piece', 2000)).toBe('pieces');
  });
});

describe('Copilot markdown', () => {
  const renderMd = (text) => render(<MemoryRouter><MiniMarkdown text={text} /></MemoryRouter>).container;

  it('renders lists, bold and internal links', () => {
    const c = renderMd('**3 RFQs** waiting:\n- RFQ-1\n- RFQ-2\n\n[Price RFQs](/admin/rfqs)');
    expect(c.querySelector('strong').textContent).toBe('3 RFQs');
    expect(c.querySelectorAll('li')).toHaveLength(2);
    expect(c.querySelector('a').getAttribute('href')).toBe('/admin/rfqs');
  });

  it('never renders raw HTML or unsafe links', () => {
    const c = renderMd('<img src=x onerror=alert(1)> [x](javascript:alert(1)) [y](//evil.com)');
    expect(c.querySelector('img')).toBeNull();
    expect(c.querySelectorAll('a')).toHaveLength(0);
    expect(c.textContent).toContain('<img src=x onerror=alert(1)>');
  });
});
