/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * Products sold on quotation only (ready-mix concrete, sand, aggregates,
 * bricks…). They carry no online price: the shop shows "Price on request" and
 * the buyer sends an enquiry (RFQ) with the grade / size they need. The server
 * refuses them at checkout, so a stale cart can't buy one at ₹0.
 */

/**
 * True for enquiry-only products. A product with no options and a price of
 * exactly 0 counts too: the server refuses ₹0 lines at checkout, so the shop
 * shows "Price on request" instead of "₹0".
 */
export const isQuoteOnly = (p) => {
  if (!p) return false;
  if (p.quoteOnly === true) return true;
  const hasOpts = p.hasVariants === true || (Array.isArray(p.variants) && p.variants.length > 0);
  return !hasOpts && p.price !== null && p.price !== undefined && p.price !== '' && Number(p.price) === 0;
};

/**
 * The choices a buyer picks when enquiring, from the admin's text:
 * "Grade: M20, M25\nPlacement: Pump, Chute" →
 * [{ name: 'Grade', values: ['M20', 'M25'] }, { name: 'Placement', values: ['Pump', 'Chute'] }]
 * A line without "Name:" becomes an unnamed group ("Option").
 */
export function parseQuoteOptions(text) {
  return String(text || '')
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const i = line.indexOf(':');
      const name = (i > 0 ? line.slice(0, i) : 'Option').trim().slice(0, 40);
      const values = [...new Set((i > 0 ? line.slice(i + 1) : line)
        .split(',').map((v) => v.trim()).filter(Boolean))].slice(0, 20);
      return { name, values };
    })
    .filter((g) => g.values.length > 0)
    .slice(0, 6);
}

/**
 * The specification line sent with the RFQ:
 * "Grade: M25 · Placement: Pump · Required by 12 Jan 2027 · Site at Matigara".
 */
export function quoteSpecification(groups, choices, { requiredBy, note } = {}) {
  const parts = [];
  for (const g of groups || []) {
    const v = choices?.[g.name];
    if (v) parts.push(`${g.name}: ${v}`);
  }
  if (requiredBy) {
    const d = new Date(`${requiredBy}T00:00:00`);
    parts.push(`Required by ${Number.isNaN(d.getTime()) ? requiredBy
      : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`);
  }
  const extra = String(note || '').replace(/\s+/g, ' ').trim();
  if (extra) parts.push(extra);
  return parts.join(' · ').slice(0, 2000);
}

/**
 * Quote-list key for an enquiry line, so M20 and M25 of the same product stay
 * separate lines instead of merging into one.
 */
export function quoteLineKey(productId, choices) {
  const sig = Object.entries(choices || {})
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}=${v}`)
    .sort()
    .join('|')
    .toLowerCase()
    .replace(/[^a-z0-9=|]+/g, '-')
    .slice(0, 80);
  return sig ? `${productId}::q:${sig}` : String(productId ?? '');
}
