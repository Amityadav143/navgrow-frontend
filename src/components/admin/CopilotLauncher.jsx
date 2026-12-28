/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * Floating "Ask Copilot" button on every admin page, opening Copilot in a
 * slide-over. Other screens open it with askCopilot("question").
 */
import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, X } from 'lucide-react';
import AiCopilot, { COPILOT_EVENT } from '@/components/admin/AiCopilot';

export default function CopilotLauncher() {
  const [open, setOpen] = useState(false);
  const [prompt, setPrompt] = useState(null);
  const { pathname } = useLocation();
  const onCopilotPage = pathname.startsWith('/admin/assistant');

  useEffect(() => {
    const onAsk = (e) => {
      if (window.location.pathname.startsWith('/admin/assistant')) return; // the page's own chat answers
      setPrompt(e?.detail?.prompt || null);
      setOpen(true);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
      if ((e.ctrlKey || e.metaKey) && e.key === '/') { e.preventDefault(); setOpen((o) => !o); }
    };
    window.addEventListener(COPILOT_EVENT, onAsk);
    window.addEventListener('keydown', onKey);
    return () => { window.removeEventListener(COPILOT_EVENT, onAsk); window.removeEventListener('keydown', onKey); };
  }, []);

  // The full Copilot page has its own chat; the panel would duplicate it.
  if (onCopilotPage) return null;

  return (
    <>
      {!open && (
        <button type="button" onClick={() => setOpen(true)} title="Ask Copilot (Ctrl + /)"
          className="fixed bottom-5 right-5 z-[80] inline-flex items-center gap-2 pl-3 pr-4 py-2.5 rounded-full shadow-2xl
                     bg-gradient-to-r from-amber-400 to-amber-500 text-gray-900 font-bold text-sm hover:from-amber-300 hover:to-amber-400">
          <Sparkles className="h-4 w-4" /> Ask Copilot
        </button>
      )}
      <AnimatePresence>
        {open && (
          <>
            <motion.div className="fixed inset-0 z-[85] bg-black/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)} />
            <motion.aside role="dialog" aria-label="Navgrow Copilot"
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="fixed top-0 right-0 bottom-0 z-[90] w-full sm:w-[440px] bg-gray-800 border-l border-gray-700 shadow-2xl p-4 flex flex-col">
              <button type="button" onClick={() => setOpen(false)} aria-label="Close Copilot"
                className="absolute top-4 right-14 sm:right-14 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700 z-10">
                <X className="h-4 w-4" />
              </button>
              <AiCopilot compact pendingPrompt={prompt} onPromptConsumed={() => setPrompt(null)} onNavigate={() => setOpen(false)} />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
