/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * Navgrow Copilot chat — ask about orders, RFQs, stock, enquiries and sales in
 * plain English. Answers come from live data through read-only tools on the
 * server. The conversation is kept for this browser tab, so the slide-over and
 * the full Copilot page continue the same thread.
 */
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Sparkles, Send, Loader2, RotateCcw, Bot, User, Wrench } from 'lucide-react';
import { adminAiApi } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import MiniMarkdown from '@/lib/miniMarkdown';

const STORE = 'ng_copilot_thread_v1';

const load = () => {
  try {
    const v = JSON.parse(sessionStorage.getItem(STORE) || '[]');
    return Array.isArray(v) ? v.slice(-30) : [];
  } catch { return []; }
};

export const COPILOT_EVENT = 'navgrow:copilot';

/** Ask Copilot from anywhere in the admin console: opens the panel and sends the prompt. */
export const askCopilot = (prompt) => {
  try { window.dispatchEvent(new CustomEvent(COPILOT_EVENT, { detail: { prompt } })); } catch { /* old browser */ }
};

function suggestions(can) {
  const s = ['Give me today’s overview'];
  if (can('RFQS')) s.push('Which RFQs are waiting for a quote?');
  if (can('ORDERS')) s.push('Orders waiting to be shipped', 'Sales this month vs last month');
  if (can('PRODUCTS')) s.push('What is low or out of stock?', 'Find cement products');
  if (can('MESSAGES')) s.push('Show unread enquiries');
  return s.slice(0, 6);
}

export default function AiCopilot({ compact = false, pendingPrompt, onPromptConsumed, onNavigate }) {
  const { can } = useAuth();
  const [messages, setMessages] = useState(load);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState(null);
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => { adminAiApi.status().then(({ data }) => setStatus(data)).catch(() => setStatus(null)); }, []);
  useEffect(() => { try { sessionStorage.setItem(STORE, JSON.stringify(messages.slice(-30))); } catch { /* full */ } }, [messages]);
  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' }); }, [messages, busy]);

  const send = useCallback(async (text) => {
    const q = String(text ?? '').trim();
    if (!q || busy) return;
    const next = [...messages, { role: 'user', content: q }];
    setMessages(next);
    setInput('');
    setBusy(true);
    try {
      const history = next.slice(-12).map(({ role, content }) => ({ role, content: String(content).slice(0, 4000) }));
      const { data } = await adminAiApi.chat(history);
      setMessages((m) => [...m, { role: 'assistant', content: data?.reply || 'No answer.', mode: data?.mode, tools: data?.toolsUsed || [] }]);
    } catch (e) {
      const msg = e?.response?.status === 429
        ? 'Copilot is getting a lot of questions — try again in a minute.'
        : (e?.response?.data?.message || 'I couldn’t reach the server. Check your connection and try again.');
      setMessages((m) => [...m, { role: 'assistant', content: msg, mode: 'error' }]);
    } finally {
      setBusy(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [messages, busy]);

  // On the full Copilot page, "Ask Copilot" buttons send straight into this chat.
  useEffect(() => {
    if (compact) return undefined;
    const onAsk = (e) => { if (e?.detail?.prompt) send(e.detail.prompt); };
    window.addEventListener(COPILOT_EVENT, onAsk);
    return () => window.removeEventListener(COPILOT_EVENT, onAsk);
  }, [compact, send]);

  // A prompt handed over by "Ask Copilot" buttons elsewhere in the console.
  useEffect(() => {
    if (pendingPrompt && !busy) {
      send(pendingPrompt);
      onPromptConsumed?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingPrompt]);

  const llm = status?.llm === true;

  return (
    <div className={`flex flex-col min-h-0 ${compact ? 'h-full' : 'h-[calc(100vh-11rem)] min-h-[520px]'}`}>
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-gray-700/70">
        <div className="flex items-center gap-2 min-w-0">
          <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center shrink-0">
            <Sparkles className="h-4 w-4 text-gray-900" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white leading-tight">Navgrow Copilot</p>
            <p className="text-[11px] text-gray-400 truncate">
              {status ? (llm ? 'AI answers from your live data' : 'Built-in analyst · add an Anthropic API key for full AI')
                : 'Answers from your live data'}
            </p>
          </div>
        </div>
        {messages.length > 0 && (
          <button type="button" onClick={() => setMessages([])} title="New conversation"
            className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-700">
            <RotateCcw className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto py-4 space-y-4 min-h-0" aria-live="polite">
        {messages.length === 0 && (
          <div className="text-center px-2 pt-4">
            <p className="text-white font-bold">What would you like to know?</p>
            <p className="text-xs text-gray-400 mt-1 mb-4">I can read orders, RFQs, stock, enquiries and sales you have access to. I never change anything.</p>
            <div className="flex flex-wrap justify-center gap-2">
              {suggestions(can).map((s) => (
                <button key={s} type="button" onClick={() => send(s)}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold border border-gray-600 text-gray-200 hover:border-amber-400 hover:text-amber-300">
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-2.5 ${m.role === 'user' ? 'justify-end' : ''}`}>
            {m.role !== 'user' && (
              <span className="w-7 h-7 rounded-lg bg-gray-700 flex items-center justify-center shrink-0 mt-0.5"><Bot className="h-4 w-4 text-amber-300" /></span>
            )}
            <div className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${m.role === 'user'
              ? 'bg-blue-600 text-white rounded-br-md text-sm'
              : m.mode === 'error' ? 'bg-red-950/50 border border-red-800 text-red-200 rounded-bl-md text-sm'
              : 'bg-gray-900/70 border border-gray-700 text-gray-200 rounded-bl-md'}`}>
              {m.role === 'user' ? m.content : <MiniMarkdown text={m.content} onNavigate={onNavigate} />}
              {m.role !== 'user' && m.tools?.length > 0 && (
                <p className="mt-2 text-[10px] text-gray-500 flex items-center gap-1">
                  <Wrench className="h-3 w-3" /> Checked: {[...new Set(m.tools)].map((t) => t.replace(/_/g, ' ')).join(', ')}
                </p>
              )}
            </div>
            {m.role === 'user' && (
              <span className="w-7 h-7 rounded-lg bg-blue-900 flex items-center justify-center shrink-0 mt-0.5"><User className="h-4 w-4 text-blue-200" /></span>
            )}
          </div>
        ))}
        {busy && (
          <div className="flex items-center gap-2 text-xs text-gray-400 pl-9">
            <Loader2 className="h-3.5 w-3.5 animate-spin" /> Looking at your data…
          </div>
        )}
        <div ref={endRef} />
      </div>

      <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="pt-3 border-t border-gray-700/70">
        <div className="flex items-end gap-2 bg-gray-900 border border-gray-700 rounded-2xl px-3 py-2 focus-within:border-amber-500">
          <textarea ref={inputRef} rows={1} value={input} maxLength={2000}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(input); } }}
            placeholder="Ask about orders, RFQs, stock, sales…"
            aria-label="Ask Copilot"
            className="flex-1 bg-transparent resize-none text-sm text-white placeholder-gray-500 focus:outline-none max-h-32 py-1" />
          <button type="submit" disabled={!input.trim() || busy} aria-label="Send"
            className="p-2 rounded-xl bg-amber-500 text-gray-900 disabled:opacity-40 hover:bg-amber-400 transition-colors">
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
          </button>
        </div>
        <p className="text-[10px] text-gray-500 mt-1.5 text-center">Copilot can be wrong — check important numbers on the page it links to.</p>
      </form>
    </div>
  );
}
