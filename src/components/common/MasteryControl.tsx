import React from 'react';
import { Bookmark, Check, RotateCcw } from 'lucide-react';
import type { MasteryStatus } from '../../engine/learningRepository';

interface MasteryControlProps {
  status: MasteryStatus;
  onChangeStatus: (next: MasteryStatus) => void;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  compact?: boolean;
}

const OPTIONS: { id: MasteryStatus; label: string; shortLabel: string }[] = [
  { id: 'unexplored', label: 'Por explorar', shortLabel: 'Novo' },
  { id: 'review', label: 'A rever', shortLabel: 'A rever' },
  { id: 'mastered', label: 'Dominado', shortLabel: 'Dominado' },
];

export const MasteryControl: React.FC<MasteryControlProps> = ({
  status,
  onChangeStatus,
  isBookmarked,
  onToggleBookmark,
  compact = false,
}) => {
  return (
    <div className="flex items-center justify-between gap-2 flex-wrap">
      <div
        className="inline-flex items-center p-0.5 rounded-lg bg-black/[0.04] border border-black/[0.07]"
        role="group"
        aria-label="Estado de domínio do conceito"
      >
        {OPTIONS.map((opt) => {
          const active = status === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => onChangeStatus(opt.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-all duration-200 cursor-pointer ${
                active
                  ? opt.id === 'mastered'
                    ? 'bg-[#111110] text-[#FAFAF8] shadow-[0_1px_2px_rgba(17,17,16,0.18)]'
                    : opt.id === 'review'
                    ? 'bg-[#C9A86A]/20 text-[#6B4E16] border border-[#C9A86A]/45'
                    : 'bg-white text-[#111110] shadow-[0_1px_2px_rgba(17,17,16,0.06)]'
                  : 'text-[#63625C] hover:text-[#111110]'
              }`}
            >
              {opt.id === 'mastered' && active && <Check className="w-3 h-3 text-[#C9A86A]" />}
              {opt.id === 'review' && active && <RotateCcw className="w-2.5 h-2.5" />}
              <span>{compact ? opt.shortLabel : opt.label}</span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onToggleBookmark}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-[11px] font-medium transition-all duration-200 cursor-pointer ${
          isBookmarked
            ? 'bg-[#111110] text-[#FAFAF8] border-[#111110]'
            : 'bg-white hover:bg-black/[0.03] text-[#63625C] hover:text-[#111110] border-black/[0.09]'
        }`}
        title={isBookmarked ? 'Remover do Caderno de Projeto' : 'Guardar no Caderno de Projeto'}
      >
        <Bookmark
          className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-[#C9A86A] text-[#C9A86A]' : ''}`}
        />
        <span>{isBookmarked ? 'Guardado' : 'Guardar'}</span>
      </button>
    </div>
  );
};
