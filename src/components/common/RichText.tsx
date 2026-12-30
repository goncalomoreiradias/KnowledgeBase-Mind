import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
  /** Set true when rendering over dark surfaces (Obsidian / Dark Emerald plates). */
  inverted?: boolean;
}

/**
 * Lightweight safe inline-Markdown renderer supporting:
 * - **bold**
 * - *italic*
 * - `inline code`
 * - multi-line paragraphs & bullet lines (• ...)
 */
function renderCodeTokens(segment: string, keyPrefix: string, inverted: boolean): React.ReactNode[] {
  const codeRegex = /(`[^`]+`)/g;
  return segment.split(codeRegex).map((sub, i) => {
    const key = `${keyPrefix}-c-${i}`;
    if (sub.startsWith('`') && sub.endsWith('`') && sub.length > 2) {
      return (
        <code
          key={key}
          className={
            inverted
              ? 'font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-white/12 text-[#FAFAF8] border border-white/20'
              : 'font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-black/[0.05] text-[#111110] border border-black/[0.08]'
          }
        >
          {sub.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={key}>{sub}</React.Fragment>;
  });
}

function renderInlineTokens(
  line: string,
  keyPrefix: string,
  inverted: boolean
): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={key}
          className={inverted ? 'font-semibold text-white' : 'font-semibold text-current'}
        >
          {renderCodeTokens(part.slice(2, -2), key, inverted)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={key}
          className={
            inverted
              ? 'font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-white/12 text-[#FAFAF8] border border-white/20'
              : 'font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-black/[0.05] text-[#111110] border border-black/[0.08]'
          }
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={key} className="italic">
          {part.slice(1, -1)}
        </em>
      );
    }
    return <React.Fragment key={key}>{part}</React.Fragment>;
  });
}

export const RichText: React.FC<RichTextProps> = ({
  text,
  className = '',
  inverted = false,
}) => {
  if (!text) return null;

  const lines = text.split('\n').filter((l) => l.trim().length > 0);

  if (lines.length <= 1) {
    return <span className={className}>{renderInlineTokens(text, 'rt', inverted)}</span>;
  }

  return (
    <div className={`space-y-1.5 ${className}`}>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        const isBullet = trimmed.startsWith('• ');
        if (isBullet) {
          return (
            <div key={i} className="flex items-start gap-2 pl-0.5">
              <span className="text-[#C9A86A] font-bold shrink-0">·</span>
              <span>{renderInlineTokens(trimmed.slice(2), `b-${i}`, inverted)}</span>
            </div>
          );
        }
        return (
          <p key={i} className="m-0">
            {renderInlineTokens(trimmed, `p-${i}`, inverted)}
          </p>
        );
      })}
    </div>
  );
};
