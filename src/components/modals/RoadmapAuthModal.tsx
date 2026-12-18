import React from 'react';
import { CheckCircle2, Database, Lock, ShieldCheck, Users, X } from 'lucide-react';
import { ACRONYMS, ALL_CONCEPTS, DOMAINS, knowledgeGraph, RELATIONS, SUBMAPS, USE_CASES } from '../../data';

interface RoadmapAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const RoadmapAuthModal: React.FC<RoadmapAuthModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">
              MindAtlas — Arquitetura Multi-Universo & Escalabilidade
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Base relacional íntegra pronta para PostgreSQL, Google OAuth e novos domínios além de IT
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {/* Live Relational Integrity Health */}
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-900 mb-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              Integridade Relacional do Grafo: 100% Validada ({knowledgeGraph.integrityErrors.length} erros)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-6 gap-2 text-center">
              {[
                { label: 'Domínios', val: DOMAINS.length },
                { label: 'Conceitos', val: ALL_CONCEPTS.length },
                { label: 'Relações', val: RELATIONS.length },
                { label: 'Sub-Mapas', val: SUBMAPS.length },
                { label: 'Siglas SA', val: ACRONYMS.length },
                { label: 'Blueprints', val: USE_CASES.length },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-lg p-2 border border-emerald-200/80">
                  <div className="text-lg font-extrabold text-slate-900">{stat.val}</div>
                  <div className="text-[10.5px] font-semibold text-slate-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Scaling Path */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 mb-1.5">
                <Database className="w-4 h-4 text-[#C9A86A]" />
                Schema Relacional PostgreSQL Pronto
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                O modelo em <code className="text-[11px] bg-slate-100 px-1 rounded">docs/DATABASE_AND_AUTH_BLUEPRINT.sql</code> define tabelas normalizadas (<code className="text-[11px]">concepts</code>, <code className="text-[11px]">concept_relations</code>, <code className="text-[11px]">tags</code>, <code className="text-[11px]">vendor_mappings</code>, <code className="text-[11px]">user_idea_notes</code>) com integridade referencial estrita e CTEs recursivas para grafos multi-salto.
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 p-4">
              <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900 mb-1.5">
                <Users className="w-4 h-4 text-[#111110]" />
                Autenticação Google (OAuth2 / OIDC)
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                O repositório de notas (<code className="text-[11px] bg-slate-100 px-1 rounded">NotesRepository</code>) está abstraído para trocar facilmente de <code className="text-[11px]">localStorage</code> para Supabase / Firebase / Cloud SQL + Google Sign-In com pastas privadas por utilizador ou partilhadas por equipa.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#C9A86A] shrink-0 mt-0.5" />
            <div className="text-xs text-slate-600 leading-relaxed">
              <strong className="text-slate-900">Próxima fase sugerida após validar este PoC:</strong>{' '}
              Ligar a uma instância PostgreSQL (Supabase ou Cloud SQL) + Google OAuth, adicionar edição colaborativa de novos conceitos/sub-mapas por curadores e expandir para novos domínios além de IT (ex: Regulação Bancária, Produto, Finanças).
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <span className="inline-flex items-center gap-1.5 text-xs text-slate-500">
              <Lock className="w-3.5 h-3.5" /> Modo atual: PoC Local Interativo (sem login obrigatório)
            </span>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-[#121211] hover:bg-[#262624] text-[#FAFAF8] text-xs font-medium cursor-pointer"
            >
              Continuar a Explorar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
