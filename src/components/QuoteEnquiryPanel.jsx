/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * QuoteEnquiryPanel — replaces the price and "Add to cart" box on products sold
 * on quotation only (ready-mix concrete, sand, aggregates, bricks…). The buyer
 * picks the grade / size, quantity and date, and the line goes to the quote
 * list, where one form sends the whole enquiry (RFQ) to the sales team.
 */
import React, { useMemo, useState } from 'react';
import { CheckCircle, FileText, MessageCircle, Phone, CalendarDays, AlertCircle } from 'lucide-react';
import { useRfq } from '@/context/RfqContext';
import { parseQuoteOptions, quoteSpecification, quoteLineKey } from '@/lib/quoteOnly';
import { unitPlural } from '@/lib/variants';
import { moqOf } from '@/lib/stock';

const todayIso = () => new Date().toISOString().slice(0, 10);

export default function QuoteEnquiryPanel({ product }) {
  const { addToRfq, inRfq } = useRfq();
  const groups = useMemo(() => parseQuoteOptions(product?.quoteOptions), [product?.quoteOptions]);
  const moq = moqOf(product);
  const unit = product?.unitLabel || '';
  const [choices, setChoices] = useState({});
  const [qty, setQty] = useState(moq);
  const [requiredBy, setRequiredBy] = useState('');
  const [note, setNote] = useState('');
  const [added, setAdded] = useState(false);

  if (!product) return null;
  const productId = product.id;
  const key = quoteLineKey(productId, choices);
  const already = added || inRfq(key);
  const qtyNum = Math.max(1, parseInt(qty, 10) || 1);
  const belowMoq = qtyNum < moq;
  const spec = quoteSpecification(groups, choices, { requiredBy, note });

  const pick = (group, value) => {
    setAdded(false);
    setChoices((c) => ({ ...c, [group]: c[group] === value ? undefined : value }));
  };

  const submit = () => {
    addToRfq(product, qtyNum, null, { specification: spec, key, quoteOnly: true });
    setAdded(true);
  };

  const waText = `Hi Navgrow! Please quote for ${product.name}: ${qtyNum} ${unitPlural(unit, qtyNum)}`
    + (spec ? ` (${spec})` : '') + '.';

  return (
    <div id="quote-enquiry" className="rounded-2xl border-2 border-amber-300 bg-gradient-to-b from-amber-50/70 to-white p-5 mb-5 shadow-sm scroll-mt-24">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-amber-700">Sold on quotation</p>
          <p className="text-2xl font-extrabold text-gray-900 leading-tight mt-0.5">Price on request</p>
          <p className="text-sm text-gray-600 mt-1">
            Rates depend on {groups[0]?.name ? groups[0].name.toLowerCase() : 'specification'}, quantity and your site.
            Tell us what you need and get a formal quote within <strong>1 business day</strong>.
          </p>
        </div>
        <span className="w-11 h-11 rounded-xl brand-gradient flex items-center justify-center shrink-0 shadow">
          <FileText className="h-5 w-5 text-white" />
        </span>
      </div>

      {groups.map((g) => (
        <fieldset key={g.name} className="mb-3.5">
          <legend className="text-xs font-bold text-gray-700 mb-1.5">
            {g.name}{choices[g.name] ? <span className="font-semibold text-gray-500"> · {choices[g.name]}</span> : null}
          </legend>
          <div className="flex flex-wrap gap-2">
            {g.values.map((v) => {
              const on = choices[g.name] === v;
              return (
                <button key={v} type="button" aria-pressed={on} onClick={() => pick(g.name, v)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                    on ? 'border-blue-900 bg-blue-900 text-white shadow-sm'
                       : 'border-gray-200 bg-white text-gray-700 hover:border-blue-300 hover:text-blue-800'}`}>
                  {v}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}

      <div className="grid grid-cols-2 gap-3 mb-3">
        <label className="block">
          <span className="text-xs font-bold text-gray-700">Quantity{unit ? ` (${unitPlural(unit, 2)})` : ''}</span>
          <input type="number" inputMode="numeric" min={1} value={qty}
            onChange={(e) => { setAdded(false); setQty(e.target.value); }}
            onBlur={() => setQty(qtyNum)}
            className="mt-1 w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm font-bold" />
        </label>
        <label className="block">
          <span className="text-xs font-bold text-gray-700 flex items-center gap-1"><CalendarDays className="h-3.5 w-3.5" /> Required by</span>
          <input type="date" min={todayIso()} value={requiredBy}
            onChange={(e) => { setAdded(false); setRequiredBy(e.target.value); }}
            className="mt-1 w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm" />
        </label>
      </div>
      {belowMoq && (
        <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-700 mb-2">
          <AlertCircle className="h-3.5 w-3.5" /> Usual minimum is {moq} {unitPlural(unit, moq)} — we'll still quote what you need.
        </p>
      )}
      <textarea rows={2} value={note} maxLength={500}
        onChange={(e) => { setAdded(false); setNote(e.target.value); }}
        placeholder="Site location, unloading, anything else (optional)"
        className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-sm mb-3 resize-none" />

      <button type="button" onClick={submit}
        className={`w-full py-3.5 rounded-2xl font-extrabold text-base flex items-center justify-center gap-2 transition-all ${
          already ? 'bg-green-600 text-white' : 'btn-gold shadow-lg'}`}>
        {already ? <><CheckCircle className="h-5 w-5" /> Added — complete your enquiry</> : <><FileText className="h-5 w-5" /> Get a quote</>}
      </button>
      <p className="text-[11px] text-gray-500 text-center mt-1.5">
        Free, no-obligation quotation · add other materials to the same request
      </p>

      <div className="grid grid-cols-2 gap-2 mt-3">
        <a href={`https://wa.me/918927070972?text=${encodeURIComponent(waText)}`} target="_blank" rel="noopener noreferrer"
          className="py-2.5 rounded-xl font-bold text-sm border-2 border-[#25D366] text-[#1a9c4d] hover:bg-[#f0fff4] flex items-center justify-center gap-1.5">
          <MessageCircle className="h-4 w-4" /> WhatsApp
        </a>
        <a href="tel:+918927070972"
          className="py-2.5 rounded-xl font-bold text-sm border-2 border-blue-200 text-blue-800 hover:bg-blue-50 flex items-center justify-center gap-1.5">
          <Phone className="h-4 w-4" /> Call sales
        </a>
      </div>

      <ul className="mt-4 grid gap-1.5 text-xs text-gray-600">
        {['Itemised quote with GST and delivery to your site', 'IS-standard material with test certificates on request',
          'Accept online with one click — or talk to our team'].map((t) => (
          <li key={t} className="flex items-start gap-1.5"><CheckCircle className="h-3.5 w-3.5 text-emerald-600 mt-0.5 shrink-0" />{t}</li>
        ))}
      </ul>
    </div>
  );
}

/** Compact price line for cards: "Price on request · per m³". */
export function QuotePriceTag({ product, className = '' }) {
  const unit = product?.unitLabel;
  return (
    <div className={className}>
      <span className="block text-lg font-extrabold text-gray-900 leading-tight">Price on request</span>
      <span className="block text-[11px] font-semibold text-amber-700 mt-0.5">
        Sold on quotation{unit ? ` · per ${unitPlural(unit, 1)}` : ''} · quote in 1 business day
      </span>
    </div>
  );
}
