import React from 'react';
import { Compass, Cpu, Sparkles } from 'lucide-react';
import type { SeniorityLens } from '../../types/schema';

interface SeniorityLensSwitchProps {
  lens: SeniorityLens;
  onChange: (next: SeniorityLens) => void;
  compact?: boolean;
}

const LENS_OPTIONS: {
  id: SeniorityLens;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'essential', label: 'Essencial', sublabel: 'Júnior / PM', icon: Sparkles },
  { id: 'engineering', label: 'Engenharia', sublabel: 'Mid / Sénior', icon: Cpu },
  { id: 'architecture', label: 'Arquitetura', sublabel: 'Staff / CTO', icon: Compass },
];

export const SeniorityLensSwitch: React.FC<SeniorityLensSwitchProps> = ({
  lens,
  onChange,
  compact = false,
}) => {
  return (
    <div
      className={`inline-flex items-center gap-0.5 bg-black/[0.04] p-0.5 rounded-xl border border-black/[0.07] ${
        compact ? 'w-full' : ''
      }`}
      role="tablist"
      aria-label="Lente de profundidade por senioridade"
    >
      {LENS_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const isActive = lens === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(opt.id)}
            className={`${
              compact ? 'flex-1 justify-center px-2 py-1.5' : 'px-3 py-1.5'
            } inline-flex items-center gap-1.5 rounded-lg text-[11px] font-medium transition-all cursor-pointer ${
              isActive
                ? 'bg-[#121211] text-[#FAFAF8] shadow-xs'
                : 'text-[#63625C] hover:text-[#111110]'
            }`}
          >
            <Icon className={`w-3 h-3 shrink-0 ${isActive ? 'text-[#C9A86A]' : ''}`} />
            <span>{opt.label}</span>
            {!compact && (
              <span
                className={`hidden sm:inline font-mono text-[9.5px] ${
                  isActive ? 'text-[#A8A69E]' : 'text-[#8C8A82]'
                }`}
              >
                · {opt.sublabel}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
