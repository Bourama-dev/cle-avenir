import React from 'react';
import { Link } from 'react-router-dom';

/**
 * A simple markdown parser for basic formatting without external heavy libraries.
 * Handles: # headings, **bold**, *italic*, bullet and numbered lists (one
 * nested level), [links](url), and line breaks.
 */
const LIST_LINE = /^(\s*)([-*•]|(\d{1,2})[.)])\s+(.*)$/;

const parseBlocks = (text) => {
  const blocks = [];
  let open = null; // paragraph or list still accepting lines
  let afterBlank = false;

  for (const line of text.split('\n')) {
    if (!line.trim()) { afterBlank = true; continue; }

    const heading = line.match(/^\s*#{1,6}\s+(.*?)\s*#*$/);
    const item = line.match(LIST_LINE);

    if (/^\s*([-*_])(\s*\1){2,}\s*$/.test(line)) {
      open = null;
    } else if (heading) {
      blocks.push({ type: 'heading', text: heading[1] });
      open = null;
    } else if (item) {
      const [, indent, , number, content] = item;
      const ordered = number !== undefined;
      const entry = { text: content, children: [] };
      const isList = open?.type === 'list';
      const parent = isList ? open.items[open.items.length - 1] : null;
      // "1. Title" directly followed by "- detail" is a detail of the item,
      // even when the model forgets to indent it.
      const nested = isList && (indent.length > open.indent + 1 || (open.ordered && !ordered && !afterBlank));
      if (nested) {
        if (!parent.children.length) parent.childrenOrdered = ordered;
        parent.children.push(entry);
      } else if (isList && open.ordered === ordered) {
        open.items.push(entry);
      } else {
        open = { type: 'list', ordered, start: ordered ? Number(number) : undefined, indent: indent.length, items: [entry] };
        blocks.push(open);
      }
    } else if (open?.type === 'list' && (!afterBlank || /^\s{2,}/.test(line))) {
      // Wrapped continuation of the last item
      const last = open.items[open.items.length - 1];
      const target = last.children[last.children.length - 1] || last;
      target.text += ` ${line.trim()}`;
    } else if (open?.type === 'paragraph' && !afterBlank) {
      open.lines.push(line.trim());
    } else {
      open = { type: 'paragraph', lines: [line.trim()] };
      blocks.push(open);
    }
    afterBlank = false;
  }
  return blocks;
};

const renderList = ({ ordered, start, items }, key, nested = false) => {
  const Tag = ordered ? 'ol' : 'ul';
  return (
    <Tag
      key={key}
      start={ordered ? start : undefined}
      className={`${ordered ? 'list-decimal' : 'list-disc'} pl-5 space-y-1 ${nested ? 'mt-1' : 'mb-4'}`}
    >
      {items.map((item, i) => (
        <li key={i}>
          {parseInline(item.text)}
          {item.children.length > 0 && renderList({ ordered: item.childrenOrdered, items: item.children }, 'children', true)}
        </li>
      ))}
    </Tag>
  );
};

export const renderMarkdown = (text) => {
  if (!text) return null;

  // Some models wrap a long line right between `]` and `(` in a link — stitch
  // it back onto one line first so it isn't mistaken for a new list item or
  // missed by the link regex below.
  const normalized = text.replace(/\r\n/g, '\n').replace(/\]\s*\n+\s*\(/g, '](');

  return parseBlocks(normalized).map((block, i) => {
    if (block.type === 'list') return renderList(block, i);
    if (block.type === 'heading') {
      return <p key={i} className="mt-4 first:mt-0 mb-2 font-bold text-slate-900">{parseInline(block.text)}</p>;
    }
    return (
      <p key={i} className="mb-3 leading-relaxed text-slate-700">
        {block.lines.map((line, l) => (
          <React.Fragment key={l}>{l > 0 && <br />}{parseInline(line)}</React.Fragment>
        ))}
      </p>
    );
  });
};

/** Same text without the markdown signs, e.g. to read it aloud. */
export const plainText = (text) => String(text || '')
  .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
  .replace(/^\s*#{1,6}\s+/gm, '')
  .replace(/^\s*[-*•]\s+/gm, '')
  .replace(/\*+/g, '');

// Only these origins are trusted for a rendered link — internal CléAvenir
// routes, or genuinely external targets we intentionally support elsewhere
// (mailto/tel). Anything else (a model hallucinating an external job-board
// URL, for instance) renders as plain text instead of a clickable link.
const isTrustedHref = (href) =>
  (href.startsWith('/') && !href.startsWith('//')) || href.startsWith('mailto:') || href.startsWith('tel:');

const parseInline = (text) => {
  // Links first: [texte](url) — so bold/italic below only ever sees plain text
  const linkParts = text.split(/(\[[^\]]+\]\([^)\s]+\))/g);
  return linkParts.map((part, index) => {
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (linkMatch) {
      const [, label, href] = linkMatch;
      if (!isTrustedHref(href)) return label;
      const className = 'text-violet-600 underline decoration-violet-300 hover:text-violet-800 font-medium';
      // Internal pages open without reloading the app
      if (href.startsWith('/')) return <Link key={index} to={href} className={className}>{label}</Link>;
      return (
        <a
          key={index}
          href={href}
          className={className}
        >
          {label}
        </a>
      );
    }
    return parseBoldItalic(part, index);
  });
};

const parseBoldItalic = (text, index) => {
  // Regex for bold: **text**
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, subIndex) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={`${index}-${subIndex}`} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>;
    }
    // Simple italic: *text* (basic support)
    const italicParts = part.split(/(\*.*?\*)/g);
    return italicParts.map((subPart, italicIndex) => {
        if (subPart.startsWith('*') && subPart.endsWith('*') && subPart.length > 2) {
            return <em key={`${index}-${subIndex}-${italicIndex}`} className="italic">{subPart.slice(1, -1)}</em>;
        }
        return subPart;
    });
  });
};
