import React from 'react';
import type { SeniorityLens } from '../../types/schema';
import { LENS_META, LENS_ORDER } from './seniorityLensMeta';

interface SeniorityLensSwitchProps {
  lens: SeniorityLens;
  onChange: (next: SeniorityLens) => void;
  compact?: boolean;
}

export const SeniorityLensSwitch: React.FC<SeniorityLensSwitchProps> = ({
  lens,
  onChange,
  compact = false,
}) => {
  return (
    <div
      className={`inline-flex items-center gap-1 bg-black/[0.045] p-1 rounded-xl border border-black/[0.08] ${
        compact ? 'w-full' : ''
      }`}
      role="tablist"
      aria-label="Lente de profundidade por senioridade"
    >
      {LENS_ORDER.map((id) => {
        const opt = LENS_META[id];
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
            } inline-flex items-center gap-1.5 rounded-lg text-[11px] font-medium transition-all duration-200 cursor-pointer ${
              isActive
                ? opt.activeTabClass
                : 'text-[#575650] hover:text-[#111110] hover:bg-white/70'
            }`}
          >
            <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? opt.activeIconClass : 'opacity-70'}`} />
            <span>{opt.label}</span>
            {!compact && (
              <span
                className={`hidden sm:inline font-mono text-[9.5px] ${
                  isActive ? 'text-white/75' : 'text-[#8C8A82]'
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
