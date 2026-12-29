import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  HelpCircle,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_BANKING_QUESTIONS,
  BANKING_PILLARS,
  findBankingQuestion,
} from '../../data/banking';
import { normalizeText } from '../../engine/graphEngine';
import type { BankingPillarId, QuestionCategory } from '../../types/banking';
import { RichText } from '../common/RichText';

interface BankingQuestionsBankViewProps {
  initialQuestionId?: string | null;
  onOpenContextInPanorama: (pillarId: BankingPillarId, topicId: string, questionId: string) => void;
}

const QUESTION_CATEGORIES: (QuestionCategory | 'Todas')[] = [
  'Todas',
  'Como funciona',
  'Diferença',
  'Números & Fórmula',
  'Crise & Risco',
];

export const BankingQuestionsBankView: React.FC<BankingQuestionsBankViewProps> = ({
  initialQuestionId,
  onOpenContextInPanorama,
}) => {
  const [query, setQuery] = useState('');
  const [pillarFilter, setPillarFilter] = useState<BankingPillarId | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<QuestionCategory | 'Todas'>('Todas');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    initialQuestionId && ALL_BANKING_QUESTIONS.some((q) => q.question.id === initialQuestionId)
      ? initialQuestionId
      : ALL_BANKING_QUESTIONS[0].question.id
  );

  const filtered = useMemo(() => {
    const q = normalizeText(query);
    return ALL_BANKING_QUESTIONS.filter(({ pillar, topic, question }) => {
      if (pillarFilter !== 'all' && pillar.id !== pillarFilter) return false;
      if (categoryFilter !== 'Todas' && question.category !== categoryFilter) return false;
      if (!q) return true;
      return normalizeText(
        `${question.question} ${question.shortAnswer} ${question.detailedExplanation} ${topic.title} ${pillar.name}`
      ).includes(q);
    });
  }, [query, pillarFilter, categoryFilter]);

  const activeItem =
    filtered.find((item) => item.question.id === selectedQuestionId) ??
    ALL_BANKING_QUESTIONS.find((item) => item.question.id === selectedQuestionId) ??
    filtered[0] ??
    ALL_BANKING_QUESTIONS[0];

  return (
    <div className="flex-1 overflow-y-auto banking-ledger-surface">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8 py-6 sm:py-9 space-y-6">
        {/* Header + Search */}
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 border-b border-[#0B1F1A]/[0.1]">
            <div className="space-y-1.5">
              <div className="text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#0F4C3A] flex items-center gap-2">
                <HelpCircle className="w-3.5 h-3.5 text-[#B8924A]" />
                <span>Nível 4 Direto · {ALL_BANKING_QUESTIONS.length} Dúvidas ao Detalhe</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-[40px] leading-[1.08] text-[#10201B] font-normal">
                Banco de Dúvidas{' '}
                <span className="italic text-[#0F4C3A]">sem rodeios nem jargão vazio.</span>
              </h1>
              <p className="text-[13px] sm:text-[14px] text-[#4C5B55] max-w-2xl">
                Vai direto às perguntas concretas que surgem quando descemos ao detalhe — com
                resposta curta, explicação completa, fórmulas, casos reais e retorno imediato à
                Visão de Todo.
              </p>
            </div>

            <div className="relative w-full md:w-80 shrink-0">
              <Search className="w-4 h-4 text-[#74827C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Pesquisar dúvida (Euribor, SVB, AT1)..."
                className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-white border border-[#0B1F1A]/[0.12] focus:border-[#0F4C3A] text-xs text-[#10201B] outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#74827C] hover:text-[#10201B] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Pillar + Category Filters (2 clean rows so no pillar is ever clipped!) */}
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPillarFilter('all')}
                className={`text-xs font-medium px-3 py-1.5 rounded-lg border shrink-0 cursor-pointer transition-colors ${
                  pillarFilter === 'all'
                    ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A]'
                    : 'bg-white hover:bg-[#FDFCF9] text-[#4C5B55] border-[#0B1F1A]/[0.1]'
                }`}
              >
                Todos os Pilares
              </button>
              {BANKING_PILLARS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPillarFilter(p.id)}
                  className={`text-xs font-medium px-3 py-1.5 rounded-lg border shrink-0 cursor-pointer transition-colors ${
                    pillarFilter === p.id
                      ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A]'
                      : 'bg-white hover:bg-[#FDFCF9] text-[#4C5B55] border-[#0B1F1A]/[0.1]'
                  }`}
                >
                  {p.roman}. {p.shortName}
                </button>
              ))}
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 bg-white/80 p-1 rounded-xl border border-[#0B1F1A]/[0.09]">
              {QUESTION_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategoryFilter(cat)}
                  className={`text-[11px] font-medium px-2.5 py-1 rounded-lg shrink-0 cursor-pointer transition-colors ${
                    categoryFilter === cat
                      ? 'bg-[#0F4C3A] text-[#F6F3EC]'
                      : 'text-[#4C5B55] hover:text-[#10201B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Master-Detail Split */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#0B1F1A]/[0.1] p-10 text-center space-y-2">
            <p className="text-sm font-medium text-[#10201B]">
              Nenhuma dúvida encontrada para estes filtros.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setPillarFilter('all');
                setCategoryFilter('Todas');
              }}
              className="text-xs font-semibold text-[#0F4C3A] underline cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Question Index */}
            <div className="lg:col-span-5 space-y-2 max-h-[70vh] overflow-y-auto pr-1">
              {filtered.map(({ pillar, topic, question }) => {
                const isSelected = question.id === activeItem.question.id;
                return (
                  <button
                    key={question.id}
                    type="button"
                    onClick={() => setSelectedQuestionId(question.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer space-y-1.5 ${
                      isSelected
                        ? 'bg-[#0B1F1A] text-[#F6F3EC] border-[#0B1F1A] shadow-[0_14px_30px_-14px_rgba(11,31,26,0.45)]'
                        : 'bg-[#FDFCF9] hover:bg-white text-[#10201B] border-[#0B1F1A]/[0.09]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-[0.12em]">
                      <span className={isSelected ? 'text-[#D4B475]' : 'text-[#0F4C3A]'}>
                        {pillar.roman}. {pillar.shortName} · {topic.code}
                      </span>
                      <span className={isSelected ? 'text-[#9CB5AC]' : 'text-[#74827C]'}>
                        {question.category}
                      </span>
                    </div>
                    <div className="text-[13.5px] font-semibold leading-snug">
                      {question.question}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Deep Answer Monograph */}
            <div className="lg:col-span-7 bg-white rounded-[22px] border border-[#0B1F1A]/[0.12] shadow-[0_12px_36px_-18px_rgba(11,31,26,0.16)] overflow-hidden lg:sticky lg:top-6">
              <div className="p-6 bg-[#0B1F1A] text-[#F6F3EC] space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#D4B475]">
                    {activeItem.pillar.roman}. {activeItem.pillar.name} · {activeItem.topic.code}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/10 text-[#E8D2A2]">
                    {activeItem.question.level} · {activeItem.question.category}
                  </span>
                </div>
                <h2 className="font-editorial text-2xl sm:text-[28px] leading-[1.15] font-normal text-[#F6F3EC]">
                  {activeItem.question.question}
                </h2>
              </div>

              <div className="p-6 space-y-5">
                {/* Direct Answer */}
                <div className="rounded-xl bg-[#0F4C3A]/[0.07] border border-[#0F4C3A]/15 p-4 space-y-1">
                  <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#0F4C3A]">
                    Resposta Direta
                  </div>
                  <p className="text-[14px] font-medium text-[#10201B] leading-[1.6]">
                    {activeItem.question.shortAnswer}
                  </p>
                </div>

                {/* Detailed Breakdown */}
                <div className="text-[13.5px] text-[#283631] leading-[1.75]">
                  <RichText text={activeItem.question.detailedExplanation} />
                </div>

                {/* Formula Plate */}
                {activeItem.question.formulaOrRule && (
                  <div className="rounded-xl bg-[#0B1F1A] text-[#F6F3EC] p-4 space-y-1.5">
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#D4B475]">
                      {activeItem.question.formulaOrRule.label}
                    </div>
                    <pre className="font-mono text-xs sm:text-[13px] whitespace-pre-wrap leading-relaxed">
                      {activeItem.question.formulaOrRule.expression}
                    </pre>
                    <p className="text-[11.5px] text-[#A8BCB5] pt-1 border-t border-white/10">
                      {activeItem.question.formulaOrRule.interpretation}
                    </p>
                  </div>
                )}

                {/* Real World Case */}
                {activeItem.question.realWorldCase && (
                  <div className="rounded-xl bg-[#FAF5EC] border border-[#B8924A]/30 p-4 space-y-1">
                    <div className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#7A541C]">
                      Caso Real · {activeItem.question.realWorldCase.title}
                    </div>
                    <p className="text-[12.5px] text-[#3F3525] leading-[1.6]">
                      {activeItem.question.realWorldCase.summary}
                    </p>
                  </div>
                )}

                {/* Follow-up questions */}
                {activeItem.question.followUpQuestionIds &&
                  activeItem.question.followUpQuestionIds.length > 0 && (
                    <div className="space-y-1.5">
                      <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#74827C]">
                        Dúvidas relacionadas:
                      </div>
                      {activeItem.question.followUpQuestionIds.map((fid) => {
                        const target = findBankingQuestion(fid);
                        if (!target) return null;
                        return (
                          <button
                            key={fid}
                            type="button"
                            onClick={() => setSelectedQuestionId(fid)}
                            className="w-full flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#F6F3EC] hover:bg-[#0B1F1A] text-[#10201B] hover:text-[#F6F3EC] border border-[#0B1F1A]/[0.09] text-left text-xs font-medium transition-colors cursor-pointer"
                          >
                            <span className="truncate">{target.question.question}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#B8924A] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                  )}

                {/* Climb Up to Big Picture Context */}
                <div className="pt-3 border-t border-[#0B1F1A]/[0.09]">
                  <button
                    type="button"
                    onClick={() =>
                      onOpenContextInPanorama(
                        activeItem.pillar.id,
                        activeItem.topic.id,
                        activeItem.question.id
                      )
                    }
                    className="w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#0F4C3A]/[0.08] hover:bg-[#0F4C3A] text-[#0F4C3A] hover:text-[#F6F3EC] border border-[#0F4C3A]/20 transition-all cursor-pointer"
                  >
                    <div className="text-left">
                      <div className="text-[10px] font-mono uppercase tracking-[0.14em] opacity-80">
                        Subir ao contexto na Visão de Todo
                      </div>
                      <div className="text-xs font-semibold">
                        Abrir "{activeItem.topic.title}" ({activeItem.topic.code})
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
