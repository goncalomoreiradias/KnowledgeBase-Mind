import React, { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  HelpCircle,
  Scale,
  Workflow,
} from 'lucide-react';
import { BANKING_CIRCUITS, findBankingPillar } from '../../data/banking';
import type { BankingPillarId } from '../../types/banking';
import { RichText } from '../common/RichText';

interface BankingCircuitsViewProps {
  onOpenTopicInPanorama: (topicId: string, pillarId: BankingPillarId) => void;
}

export const BankingCircuitsView: React.FC<BankingCircuitsViewProps> = ({
  onOpenTopicInPanorama,
}) => {
  const [activeCircuitId, setActiveCircuitId] = useState(BANKING_CIRCUITS[0].id);
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  const circuit =
    BANKING_CIRCUITS.find((c) => c.id === activeCircuitId) ?? BANKING_CIRCUITS[0];
  const currentStep = circuit.steps[activeStepIdx] ?? circuit.steps[0];
  const stepPillar = findBankingPillar(currentStep.pillarId);

  const handleSelectCircuit = (id: string) => {
    setActiveCircuitId(id);
    setActiveStepIdx(0);
  };

  return (
    <div className="flex-1 overflow-y-auto banking-ledger-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-7">
        {/* Header */}
        <div className="pb-5 border-b border-[#0B1F1A]/[0.1] space-y-2">
          <div className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#0F4C3A] flex items-center gap-2">
            <Workflow className="w-3.5 h-3.5 text-[#B8924A]" />
            <span>Circuitos End-to-End · Dinheiro, Ordens &amp; Crises em Movimento</span>
          </div>
          <h1 className="font-editorial text-3xl sm:text-[40px] leading-[1.08] text-[#10201B] font-normal">
            Ver como as peças se ligam{' '}
            <span className="italic text-[#0F4C3A]">passo a passo.</span>
          </h1>
          <p className="text-[13.5px] text-[#4C5B55] max-w-2xl leading-relaxed">
            Escolhe um circuito real do sistema financeiro e clica em cada etapa para ver quem atua,
            o impacto exato nos balanços e a dúvida crítica em cada elo da cadeia.
          </p>
        </div>

        {/* Circuit Selector Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {BANKING_CIRCUITS.map((c) => {
            const isSelected = c.id === circuit.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleSelectCircuit(c.id)}
                className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2.5 ${
                  isSelected
                    ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A] shadow-[0_14px_30px_-14px_rgba(11,31,26,0.45)]'
                    : 'bg-[#FDFCF9] hover:bg-white text-[#10201B] border-[#0B1F1A]/[0.1]'
                }`}
              >
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] ${
                        isSelected ? 'text-[#D4B475]' : 'text-[#0F4C3A]'
                      }`}
                    >
                      {c.code}
                    </span>
                    <span
                      className={`font-mono text-[10px] ${
                        isSelected ? 'text-[#9CB5AC]' : 'text-[#74827C]'
                      }`}
                    >
                      {c.steps.length} etapas
                    </span>
                  </div>
                  <div className="text-[13.5px] font-semibold leading-snug">{c.title}</div>
                </div>
                <div
                  className={`text-[11px] leading-snug ${
                    isSelected ? 'text-[#B8C7C1]' : 'text-[#4C5B55]'
                  }`}
                >
                  {c.horizon}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Circuit Interactive Stage */}
        <div className="bg-white rounded-[24px] border border-[#0B1F1A]/[0.12] shadow-[0_12px_36px_-18px_rgba(11,31,26,0.16)] overflow-hidden">
          {/* Circuit Banner */}
          <div className="px-6 py-5 bg-[#0B1F1A] text-[#F6F3EC] flex flex-col lg:flex-row lg:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4B475]">
                {circuit.code} · {circuit.horizon}
              </div>
              <h2 className="font-editorial text-2xl sm:text-[28px] font-normal text-[#F6F3EC]">
                {circuit.title}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#B8C7C1] max-w-3xl">{circuit.summary}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={activeStepIdx === 0}
                onClick={() => setActiveStepIdx((i) => Math.max(0, i - 1))}
                className="px-3.5 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 disabled:bg-white/[0.06] border border-white/20 disabled:border-white/10 text-xs font-medium text-[#F6F3EC] disabled:text-[#8FA89F] transition-colors cursor-pointer disabled:cursor-default"
              >
                ← Anterior
              </button>
              <button
                type="button"
                disabled={activeStepIdx === circuit.steps.length - 1}
                onClick={() =>
                  setActiveStepIdx((i) => Math.min(circuit.steps.length - 1, i + 1))
                }
                className="px-3.5 py-1.5 rounded-lg bg-[#D4B475] hover:bg-[#E2C58B] disabled:bg-white/[0.06] disabled:text-[#8FA89F] text-xs font-semibold text-[#0B1F1A] transition-colors cursor-pointer disabled:cursor-default"
              >
                Próxima etapa →
              </button>
            </div>
          </div>

          {/* Interactive Step Grid (Fits cleanly without horizontal clipping on desktop!) */}
          <div className="px-5 sm:px-6 py-5 bg-[#F6F3EC]/70 border-b border-[#0B1F1A]/[0.08]">
            <div
              className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 ${
                circuit.steps.length >= 5 ? 'lg:grid-cols-5' : 'lg:grid-cols-4'
              }`}
            >
              {circuit.steps.map((step, idx) => {
                const isAct = idx === activeStepIdx;
                const p = findBankingPillar(step.pillarId);
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepIdx(idx)}
                    className={`text-left p-3.5 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                      isAct
                        ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A] shadow-md'
                        : 'bg-white hover:bg-[#FDFCF9] text-[#10201B] border-[#0B1F1A]/[0.1]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-1.5 mb-1.5">
                        <span
                          className={`font-mono text-[10px] font-semibold px-1.5 py-0.5 rounded shrink-0 ${
                            isAct
                              ? 'bg-[#D4B475]/20 text-[#D4B475]'
                              : 'bg-[#0B1F1A]/[0.06] text-[#4C5B55]'
                          }`}
                        >
                          0{step.order}
                        </span>
                        {p && (
                          <span
                            className="text-[9.5px] font-mono uppercase tracking-wider truncate"
                            style={{ color: isAct ? '#D4B475' : p.accentHex }}
                          >
                            {p.shortName}
                          </span>
                        )}
                      </div>
                      <div className="text-[12.5px] font-semibold leading-snug">{step.actor}</div>
                      <div
                        className={`text-[11px] mt-1 line-clamp-2 leading-snug ${
                          isAct ? 'text-[#B8C7C1]' : 'text-[#4C5B55]'
                        }`}
                      >
                        {step.actionTitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Focused Step Deep Inspector */}
          <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-[#0B1F1A] text-[#D4B475]">
                  Etapa {currentStep.order} de {circuit.steps.length}
                </span>
                <span className="text-xs font-semibold text-[#0F4C3A]">{currentStep.actor}</span>
                <span className="text-xs text-[#74827C]">· {currentStep.role}</span>
              </div>

              <h3 className="font-editorial text-2xl sm:text-[28px] text-[#10201B] font-normal leading-tight">
                {currentStep.actionTitle}
              </h3>

              <div className="text-[14px] text-[#283631] leading-[1.7]">
                <RichText text={currentStep.whatHappens} />
              </div>

              {/* Balance Sheet & Timing Plates */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl bg-[#F6F3EC] border border-[#0B1F1A]/[0.08] p-4 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#0F4C3A] flex items-center gap-1.5">
                    <Scale className="w-3.5 h-3.5" /> Impacto no Balanço / Conta
                  </div>
                  <p className="text-[12.5px] text-[#10201B] leading-relaxed">
                    {currentStep.balanceSheetImpact}
                  </p>
                </div>

                <div className="rounded-xl bg-[#F6F3EC] border border-[#0B1F1A]/[0.08] p-4 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#7A541C] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Tempo &amp; Custo
                  </div>
                  <p className="text-[12.5px] text-[#10201B] leading-relaxed font-mono">
                    {currentStep.timingAndCost}
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Critical Detail Question for this Step + Drill-Down Link */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4">
              <div className="rounded-2xl bg-[#0B1F1A] text-[#F6F3EC] p-5 space-y-2.5">
                <div className="text-[10px] font-mono uppercase tracking-[0.18em] text-[#D4B475] flex items-center gap-1.5">
                  <HelpCircle className="w-3.5 h-3.5" /> Dúvida Crítica nesta Etapa
                </div>
                <h4 className="text-[14.5px] font-semibold text-[#F6F3EC] leading-snug">
                  {currentStep.criticalDetailQuestion.question}
                </h4>
                <div className="text-[12.5px] text-[#C5D1CC] leading-[1.65] pt-1 border-t border-white/10">
                  <RichText text={currentStep.criticalDetailQuestion.answer} />
                </div>
              </div>

              {currentStep.linkedTopicId && stepPillar && (
                <button
                  type="button"
                  onClick={() =>
                    onOpenTopicInPanorama(currentStep.linkedTopicId!, stepPillar.id)
                  }
                  className="group w-full flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl bg-[#0F4C3A]/[0.08] hover:bg-[#0F4C3A] text-[#0F4C3A] hover:text-[#F6F3EC] border border-[#0F4C3A]/20 transition-all cursor-pointer"
                >
                  <div className="text-left">
                    <div className="text-[10px] font-mono uppercase tracking-[0.14em] opacity-80">
                      Descer ao detalhe na Visão de Todo
                    </div>
                    <div className="text-xs font-semibold">
                      Abrir mecanismo no Pilar {stepPillar.roman} ({stepPillar.shortName})
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </button>
              )}
            </div>
          </div>

          {/* Circuit Key Takeaway Footer */}
          <div className="px-6 py-3.5 bg-[#FAF5EC] border-t border-[#B8924A]/25 text-[12.5px] text-[#3F3525]">
            <strong className="text-[#7A541C]">Síntese do Circuito:</strong> {circuit.keyTakeaway}
          </div>
        </div>
      </div>
    </div>
  );
};
