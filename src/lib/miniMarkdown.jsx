/**
 * © 2024–2026 Navgrow Engineering Service Pvt. Ltd. All rights reserved.
 *
 * A tiny, safe Markdown renderer for Copilot answers. It builds React elements
 * (never raw HTML), so nothing in a reply can inject markup or scripts.
 * Supports paragraphs, "- " / "1. " lists, ### headings, **bold**, `code`
 * and [links](/admin/…) — internal paths open in the app, https links in a new tab.
 */
import React from 'react';
import { Link } from 'react-router-dom';

const INLINE = /(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)\s]+\))/g;

function safeHref(href) {
  const h = String(href || '').trim();
  if (/^\/(?!\/)/.test(h)) return { internal: true, href: h };
  if (/^https:\/\//i.test(h)) return { internal: false, href: h };
  return null;
}

export function renderInline(text, keyBase = 'i', onNavigate) {
  const parts = String(text || '').split(INLINE).filter((p) => p !== '');
  return parts.map((part, i) => {
    const key = `${keyBase}-${i}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return <strong key={key} className="font-bold text-white">{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return <code key={key} className="px-1 py-0.5 rounded bg-gray-900 text-amber-200 text-[0.85em]">{part.slice(1, -1)}</code>;
    }
    const m = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (m) {
      const link = safeHref(m[2]);
      if (!link) return <span key={key}>{m[1]}</span>;
      return link.internal
        ? <Link key={key} to={link.href} onClick={onNavigate} className="font-semibold text-amber-300 underline decoration-dotted hover:text-amber-200">{m[1]}</Link>
        : <a key={key} href={link.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-amber-300 underline">{m[1]}</a>;
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

/** Renders a reply as blocks. `onNavigate` runs when an internal link is clicked (e.g. to close a panel). */
export default function MiniMarkdown({ text, onNavigate }) {
  const lines = String(text || '').replace(/\r\n/g, '\n').split('\n');
  const blocks = [];
  let list = null;
  const flush = () => { if (list) { blocks.push(list); list = null; } };
  lines.forEach((raw) => {
    const line = raw.trimEnd();
    const bullet = line.match(/^\s*[-•*]\s+(.*)$/);
    const numbered = line.match(/^\s*(\d+)[.)]\s+(.*)$/);
    if (bullet || numbered) {
      const ordered = !!numbered;
      if (!list || list.ordered !== ordered) { flush(); list = { type: 'list', ordered, items: [] }; }
      list.items.push(bullet ? bullet[1] : numbered[2]);
      return;
    }
    flush();
    if (!line.trim()) { blocks.push({ type: 'gap' }); return; }
    const h = line.match(/^#{1,4}\s+(.*)$/);
    blocks.push(h ? { type: 'h', text: h[1] } : { type: 'p', text: line });
  });
  flush();
  return (
    <div className="space-y-1.5 text-sm leading-relaxed">
      {blocks.map((b, i) => {
        if (b.type === 'gap') return <div key={i} className="h-1" />;
        if (b.type === 'h') return <p key={i} className="font-bold text-white mt-2">{renderInline(b.text, `h${i}`, onNavigate)}</p>;
        if (b.type === 'p') return <p key={i}>{renderInline(b.text, `p${i}`, onNavigate)}</p>;
        const Tag = b.ordered ? 'ol' : 'ul';
        return (
          <Tag key={i} className={`${b.ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-1 marker:text-amber-400`}>
            {b.items.map((it, j) => <li key={j}>{renderInline(it, `l${i}-${j}`, onNavigate)}</li>)}
          </Tag>
        );
      })}
    </div>
  );
}
