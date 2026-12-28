/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * Signed keys that let this browser open a quotation (with prices) without
 * signing in. The server sends one with every new RFQ and in quote emails;
 * the RFQ number alone only shows the status.
 */
const STORE = 'ng_quote_keys';

const read = () => {
  try {
    const v = JSON.parse(localStorage.getItem(STORE) || '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch { return {}; }
};

export function quoteKeyFor(number) {
  if (!number) return undefined;
  return read()[String(number).toUpperCase()] || undefined;
}

export function rememberQuoteKey(number, key) {
  if (!number || !key || !/^[A-Za-z0-9_-]{8,64}$/.test(String(key))) return;
  try {
    const all = read();
    all[String(number).toUpperCase()] = String(key);
    // Keep the newest 100 so storage can't grow without limit.
    const entries = Object.entries(all).slice(-100);
    localStorage.setItem(STORE, JSON.stringify(Object.fromEntries(entries)));
  } catch { /* storage full or blocked */ }
}
