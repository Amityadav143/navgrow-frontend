/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * "Write with AI" for the product form: Copilot drafts the tagline, summary,
 * description, features and applications from the name, category and specs.
 * Empty fields are filled; filled ones are replaced with an Undo in the toast.
 */
import React, { useState } from 'react';
import { Sparkles, Loader2 } from 'lucide-react';
import { adminAiApi } from '@/lib/api';
import { useToast } from '@/components/ui/use-toast';
import { ToastAction } from '@/components/ui/toast';

const FIELDS = ['tagline', 'summary', 'description', 'features', 'applications'];

export default function AiProductCopyButton({ form, onChange }) {
  const { toast } = useToast();
  const [busy, setBusy] = useState(false);

  const run = async () => {
    if (!String(form?.name || '').trim()) {
      toast({ title: 'Add the product name first', description: 'Copilot writes from the name, category and specifications.', variant: 'destructive' });
      return;
    }
    setBusy(true);
    try {
      const { data } = await adminAiApi.draft('product_copy', {
        name: form.name || '', category: form.category || '', unitLabel: form.unitLabel || '',
        specifications: form.specifications || '', features: form.features || '', quoteOnly: String(Boolean(form.quoteOnly)),
      });
      const drafted = data?.fields || {};
      const before = {};
      const changed = [];
      FIELDS.forEach((k) => {
        const v = drafted[k];
        if (typeof v !== 'string' || !v.trim()) return;
        // Keep the admin's own feature list; only fill it when empty.
        if ((k === 'features' || k === 'applications') && String(form[k] || '').trim()) return;
        before[k] = form[k] ?? '';
        onChange(k, v.trim());
        changed.push(k);
      });
      toast({
        title: changed.length ? 'Copy drafted — review before saving' : 'Nothing to add',
        description: changed.length ? `Updated: ${changed.join(', ')}.${data?.mode === 'builtin' ? ' (Built-in writer — add an Anthropic API key for richer copy.)' : ''}` : 'All fields already have text.',
        action: changed.length ? (
          <ToastAction altText="Undo" onClick={() => Object.entries(before).forEach(([k, v]) => onChange(k, v))}>Undo</ToastAction>
        ) : undefined,
      });
    } catch (e) {
      toast({ title: 'Couldn’t draft the copy', description: e?.response?.data?.message || 'Try again in a moment.', variant: 'destructive' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <button type="button" onClick={run} disabled={busy}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-bold text-amber-300 border border-amber-500/40 hover:bg-amber-500/10 disabled:opacity-50">
      {busy ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Sparkles className="h-3.5 w-3.5" />}
      {busy ? 'Writing…' : 'Write with AI'}
    </button>
  );
}
