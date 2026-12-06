import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

// Safely renders inline `code` wrapped in backticks without dangerouslySetInnerHTML
export function RichText({ text, className }: RichTextProps) {
  const parts = text.split(/(`[^`]+`)/g);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code
              key={idx}
              className="font-mono text-[0.88em] bg-[#e9f1f8] text-navy2 px-1.5 py-0.5 rounded-[5px] border border-[#d4e1ee]"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
}

interface FormattedEssayTextProps {
  text: string;
}

const CODE_LINE_RE =
  /^(?: {2,}|\t|def |for |while |if |elif |else:|return\b|import |from |global |try:|except\b|print\(|#\s|[a-zA-Z_][a-zA-Z0-9_,\s]*\s*=\s*[^=]|[a-zA-Z_][a-zA-Z0-9_]*\.[a-zA-Z_]+\()/;

function isLikelyCodeLine(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('- ') || /^\d+\.\s/.test(trimmed)) return false;
  if (/\s(là|của|trong|với|bằng|giúp|cho|khi)\s/.test(trimmed) && !trimmed.startsWith('#') && !trimmed.includes('print(') && !trimmed.includes('input(')) {
    return false;
  }
  return CODE_LINE_RE.test(line);
}

export function FormattedEssayText({ text }: FormattedEssayTextProps) {
  const lines = text.split('\n');
  const blocks: Array<{ kind: 'text' | 'code'; lines: string[] }> = [];

  for (const line of lines) {
    const kind = isLikelyCodeLine(line) ? 'code' : 'text';
    const last = blocks[blocks.length - 1];
    if (last && last.kind === kind) {
      last.lines.push(line);
    } else {
      blocks.push({ kind, lines: [line] });
    }
  }

  return (
    <div className="space-y-2">
      {blocks.map((blk, bi) => {
        if (blk.kind === 'code') {
          return (
            <pre
              key={bi}
              className="font-mono text-[13.5px] leading-[1.6] bg-[#0b203a] text-[#eef6ff] px-3.5 py-3 rounded-[10px] border border-[#1d3b60] overflow-x-auto whitespace-pre"
            >
              {blk.lines.join('\n')}
            </pre>
          );
        }
        return (
          <div key={bi} className="space-y-1.5">
            {blk.lines.map((ln, li) => (
              <p key={li} className="text-[15.5px] leading-[1.65] text-ink">
                <RichText text={ln} />
              </p>
            ))}
          </div>
        );
      })}
    </div>
  );
}
