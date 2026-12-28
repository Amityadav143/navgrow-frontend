/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * Admin › Copilot — the AI assistant on a full page: every insight on the left,
 * the conversation on the right.
 */
import React from 'react';
import { Sparkles } from 'lucide-react';
import AiCopilot from '@/components/admin/AiCopilot';
import AiInsightsCard from '@/components/admin/AiInsightsCard';

export default function AdminAssistant() {
  return (
    <div className="p-4 sm:p-6">
      <div className="mb-5">
        <h1 className="text-xl sm:text-2xl font-extrabold text-white flex items-center gap-2">
          <Sparkles className="h-6 w-6 text-amber-400" /> Copilot
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Ask questions about your business in plain English, and see what needs attention today. Copilot reads live data
          you have access to and drafts replies — it never changes anything on its own.
        </p>
      </div>
      <div className="grid xl:grid-cols-[minmax(0,420px)_1fr] gap-5 items-start">
        <AiInsightsCard full />
        <div className="bg-gray-800 border border-gray-700 rounded-2xl p-4">
          <AiCopilot />
        </div>
      </div>
    </div>
  );
}
