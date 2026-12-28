/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * EmailTemplateGallery — every email the platform sends, grouped by journey
 * (orders, quotations, enquiries…), with what triggers it, who receives it and
 * a live preview rendered by the server with sample data.
 */
import React, { useEffect, useMemo, useState } from 'react';
import { Mail, Users, User, Monitor, Smartphone, Loader2, FileText } from 'lucide-react';
import { notificationSettingsApi } from '@/lib/api';

const GROUP_ORDER = ['Orders', 'Quotations', 'Enquiries', 'Account', 'Stock alerts', 'Careers', 'Leads', 'System'];

export default function EmailTemplateGallery() {
  const [list, setList] = useState([]);
  const [active, setActive] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [width, setWidth] = useState('desktop');
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    notificationSettingsApi.emailTemplates()
      .then(({ data }) => {
        const rows = Array.isArray(data) ? data : [];
        setList(rows);
        if (rows.length) setActive(rows[0].key);
      })
      .catch(() => setError('Could not load the email templates.'));
  }, []);

  useEffect(() => {
    if (!active) return undefined;
    let cancelled = false;
    setLoading(true);
    notificationSettingsApi.emailTemplate(active)
      .then(({ data }) => { if (!cancelled) setPreview(data); })
      .catch(() => { if (!cancelled) setPreview(null); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [active]);

  const groups = useMemo(() => {
    const by = {};
    list.forEach((t) => { (by[t.group] = by[t.group] || []).push(t); });
    return Object.keys(by)
      .sort((a, b) => (GROUP_ORDER.indexOf(a) + 99) % 99 - (GROUP_ORDER.indexOf(b) + 99) % 99)
      .map((g) => ({ name: g, items: by[g] }));
  }, [list]);

  const current = list.find((t) => t.key === active);
  const customerCount = list.filter((t) => t.audience === 'Customer').length;

  return (
    <section className="bg-gray-800 rounded-2xl border border-gray-700 p-5">
      <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-bold text-white flex items-center gap-2"><Mail className="h-4 w-4 text-amber-400" /> Email templates</h2>
          <p className="text-xs text-gray-400 mt-1">
            {list.length ? `${list.length} branded emails · ${customerCount} to customers, ${list.length - customerCount} to your team.` : 'Every email the website sends.'}
            {' '}All share one layout, work in Gmail and Outlook, and include a plain-text version.
          </p>
        </div>
      </div>
      {error && <p className="text-sm text-red-400">{error}</p>}

      <div className="grid gap-4">
        <nav className="grid sm:grid-cols-2 gap-x-4 gap-y-3 max-h-[320px] overflow-y-auto pr-1 pb-1 border-b border-gray-700/70" aria-label="Email templates">
          {groups.map((g) => (
            <div key={g.name}>
              <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500 mb-1.5">{g.name}</p>
              <div className="space-y-1">
                {g.items.map((t) => (
                  <button key={t.key} type="button" onClick={() => { setActive(t.key); setShowText(false); }}
                    className={`w-full text-left px-3 py-2 rounded-xl border transition-colors ${
                      active === t.key ? 'border-amber-500/70 bg-amber-500/10' : 'border-transparent hover:bg-gray-700/60'}`}>
                    <span className="flex items-center gap-2 text-sm font-semibold text-white">
                      {t.audience === 'Team' ? <Users className="h-3.5 w-3.5 text-blue-300 shrink-0" /> : <User className="h-3.5 w-3.5 text-emerald-300 shrink-0" />}
                      <span className="truncate">{t.name}</span>
                    </span>
                    <span className="block text-[11px] text-gray-400 mt-0.5 line-clamp-1 pl-5">{t.trigger}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </nav>

        <div className="min-w-0">
          {current && (
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="min-w-0">
                <p className="text-sm text-white font-bold truncate">{preview?.subject || current.name}</p>
                <p className="text-[11px] text-gray-400">
                  <span className={current.audience === 'Team' ? 'text-blue-300' : 'text-emerald-300'}>{current.audience}</span>
                  {' · '}Sent to: {current.recipient}{' · '}When: {current.trigger}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-gray-900 rounded-xl p-1 border border-gray-700">
                {[['desktop', Monitor], ['mobile', Smartphone]].map(([w, Icon]) => (
                  <button key={w} type="button" onClick={() => { setWidth(w); setShowText(false); }} aria-label={`${w} preview`}
                    className={`p-1.5 rounded-lg ${width === w && !showText ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'}`}>
                    <Icon className="h-4 w-4" />
                  </button>
                ))}
                <button type="button" onClick={() => setShowText((v) => !v)} aria-label="Plain-text version"
                  className={`p-1.5 rounded-lg ${showText ? 'bg-gray-700 text-white' : 'text-gray-400 hover:text-white'}`}>
                  <FileText className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
          <div className="rounded-xl bg-[#EEF2F6] border border-gray-700 overflow-hidden relative min-h-[420px] flex justify-center">
            {loading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-900/30 z-10">
                <Loader2 className="h-6 w-6 animate-spin text-gray-600" />
              </div>
            )}
            {preview && (showText ? (
              <pre className="w-full p-5 text-xs text-gray-800 whitespace-pre-wrap font-mono max-h-[720px] overflow-auto">{preview.text}</pre>
            ) : (
              <iframe title="Email preview" srcDoc={preview.html} sandbox=""
                className="bg-[#EEF2F6] border-0 transition-all"
                style={{ width: width === 'mobile' ? 390 : '100%', height: 720 }} />
            ))}
          </div>
          <p className="text-[11px] text-gray-500 mt-2">
            Previews use sample data. Real emails carry the customer's own order, quote or message, and show your logo as an attached image.
          </p>
        </div>
      </div>
    </section>
  );
}
