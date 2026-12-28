/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * "Needs your attention" — Copilot's proactive insights on the dashboard:
 * late RFQs, quotes about to expire, stock-outs with buyers waiting, unread
 * enquiries… each with a link to the page that fixes it.
 */
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, ChevronRight, CheckCircle2, Loader2, MessageSquare } from 'lucide-react';
import { adminAiApi } from '@/lib/api';
import { askCopilot } from '@/components/admin/AiCopilot';

const DOT = {
  high: 'bg-red-500', medium: 'bg-amber-400', low: 'bg-sky-400', info: 'bg-emerald-400',
};
const LABEL = { high: 'Urgent', medium: 'Soon', low: 'When you can', info: 'FYI' };

export default function AiInsightsCard({ limit = 5, full = false }) {
  const [items, setItems] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    adminAiApi.insights()
      .then(({ data }) => { if (!cancelled) setItems(Array.isArray(data) ? data : []); })
      .catch(() => { if (!cancelled) { setError(true); setItems([]); } });
    return () => { cancelled = true; };
  }, []);

  const shown = (items || []).slice(0, full ? 50 : limit);

  return (
    <section className="bg-gray-800 border border-gray-700 rounded-2xl p-5 mb-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-amber-400" /> Needs your attention
          {items && items.length > 0 && <span className="text-xs font-semibold text-gray-400">({items.length})</span>}
        </h2>
        <button type="button" onClick={() => askCopilot('Give me today’s overview and what to do first')}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200">
          <MessageSquare className="h-3.5 w-3.5" /> Ask Copilot
        </button>
      </div>

      {items === null ? (
        <p className="text-sm text-gray-400 flex items-center gap-2"><Loader2 className="h-4 w-4 animate-spin" /> Checking orders, RFQs and stock…</p>
      ) : error ? (
        <p className="text-sm text-gray-400">Insights are unavailable right now.</p>
      ) : shown.length === 0 ? (
        <p className="text-sm text-emerald-300 flex items-center gap-2"><CheckCircle2 className="h-4 w-4" /> All clear — nothing needs attention right now.</p>
      ) : (
        <ul className="divide-y divide-gray-700/70">
          {shown.map((i) => (
            <li key={i.id} className="py-3 first:pt-0 last:pb-0 flex items-start gap-3">
              <span className={`mt-1.5 w-2.5 h-2.5 rounded-full shrink-0 ${DOT[i.severity] || 'bg-gray-500'}`} title={LABEL[i.severity] || ''} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white">{i.title}</p>
                <p className="text-xs text-gray-400 mt-0.5">{i.detail}</p>
              </div>
              {i.href && (
                <Link to={i.href} className="shrink-0 inline-flex items-center gap-0.5 text-xs font-bold text-blue-300 hover:text-blue-200 mt-0.5">
                  {i.actionLabel || 'Open'} <ChevronRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </li>
          ))}
        </ul>
      )}
      {!full && items && items.length > limit && (
        <Link to="/admin/assistant" className="block mt-3 text-xs font-bold text-gray-300 hover:text-white">
          See all {items.length} in Copilot →
        </Link>
      )}
    </section>
  );
}
