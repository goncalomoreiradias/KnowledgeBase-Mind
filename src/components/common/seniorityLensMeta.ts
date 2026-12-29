import type React from 'react';
import { Compass, Cpu, Sparkles } from 'lucide-react';
import type { SeniorityLens } from '../../types/schema';

export interface LensMeta {
  id: SeniorityLens;
  label: string;
  sublabel: string;
  headline: string;
  description: string;
  accentHex: string;
  activeTabClass: string;
  activeIconClass: string;
  ribbonClass: string;
  badgeClass: string;
  icon: React.ComponentType<{ className?: string }>;
}

export const LENS_META: Record<SeniorityLens, LensMeta> = {
  essential: {
    id: 'essential',
    label: 'Essencial',
    sublabel: 'Júnior / PM',
    headline: 'Lente Essencial · Compreensão Clara',
    description: 'Foco em clareza sem jargão: o que é, analogia do mundo real, porquê e passo a passo.',
    accentHex: '#0F6B4E',
    activeTabClass: 'bg-[#0F6B4E] text-[#FAFAF8] shadow-xs',
    activeIconClass: 'text-[#A7F3D0]',
    ribbonClass: 'bg-emerald-50/85 border-emerald-200/90 text-emerald-950',
    badgeClass: 'bg-emerald-600/12 text-emerald-900 border-emerald-300/80',
    icon: Sparkles,
  },
  engineering: {
    id: 'engineering',
    label: 'Engenharia',
    sublabel: 'Mid / Sénior',
    headline: 'Lente Engenharia · Produção & Internals',
    description: 'Foco técnico: raio-x wire-level, falhas reais em produção, métricas e debugging.',
    accentHex: '#1D4ED8',
    activeTabClass: 'bg-[#172554] text-[#FAFAF8] shadow-xs',
    activeIconClass: 'text-[#93C5FD]',
    ribbonClass: 'bg-blue-50/85 border-blue-200/90 text-blue-950',
    badgeClass: 'bg-blue-600/10 text-blue-900 border-blue-300/80',
    icon: Cpu,
  },
  architecture: {
    id: 'architecture',
    label: 'Arquitetura',
    sublabel: 'Staff / CTO',
    headline: 'Lente Arquitetura · Decisão & Sistema',
    description: 'Foco em trade-offs: comparações diretas, vendors reais, fronteiras de sistema e escala.',
    accentHex: '#9A6E24',
    activeTabClass: 'bg-[#121211] text-[#FAFAF8] shadow-xs',
    activeIconClass: 'text-[#C9A86A]',
    ribbonClass: 'bg-[#FBF8F1] border-[#C9A86A]/45 text-[#3B2C10]',
    badgeClass: 'bg-[#C9A86A]/18 text-[#7D5B1C] border-[#C9A86A]/45',
    icon: Compass,
  },
};

export const LENS_ORDER: SeniorityLens[] = ['essential', 'engineering', 'architecture'];
