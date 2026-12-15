import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

/**
 * Lightweight safe inline-Markdown renderer supporting:
 * - **bold**
 * - *italic*
 * - `inline code`
 * - multi-line paragraphs & bullet lines (• ...)
 */
function renderInlineTokens(line: string, keyPrefix: string): React.ReactNode[] {
  const tokenRegex = /(\*\*[^*]+\*\*|`[^`]+`|\*[^*\n]+\*)/g;
  const parts = line.split(tokenRegex);

  return parts.map((part, idx) => {
    const key = `${keyPrefix}-${idx}`;
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={key} className="font-bold text-slate-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={key}
          className="font-mono text-[0.9em] px-1.5 py-0.5 rounded bg-slate-100/90 text-indigo-800 border border-slate-200/80"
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

export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  if (!text) return null;

  const lines = text.split('\n').filter((l) => l.trim().length > 0);

  if (lines.length <= 1) {
    return <span className={className}>{renderInlineTokens(text, 'rt')}</span>;
  }

  return (
    <div className={`space-y-1.5 ${className}`}>
      {lines.map((line, i) => {
        const trimmed = line.trim();
        const isBullet = trimmed.startsWith('• ');
        if (isBullet) {
          return (
            <div key={i} className="flex items-start gap-2 pl-0.5">
              <span className="text-indigo-500 font-bold shrink-0">•</span>
              <span>{renderInlineTokens(trimmed.slice(2), `b-${i}`)}</span>
            </div>
          );
        }
        return (
          <p key={i} className="m-0">
            {renderInlineTokens(trimmed, `p-${i}`)}
          </p>
        );
      })}
    </div>
  );
};
