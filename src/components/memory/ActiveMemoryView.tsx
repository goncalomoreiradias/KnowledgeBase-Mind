import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  Check,
  GitBranch,
  LayoutGrid,
  Trash2,
  Zap,
} from 'lucide-react';
import { ACRONYMS, ALL_CONCEPTS, knowledgeGraph, SUBMAPS, USE_CASES } from '../../data';
import { ARCHITECTURE_CHALLENGES } from '../../data/architectureChallenges';
import { getArchitectRank } from '../../engine/learningRepository';
import { useLearningState } from '../../hooks/useLearningState';
import type { Concept } from '../../types/schema';
import { RichText } from '../common/RichText';
import { ArchitectureBuilderChallenge } from './ArchitectureBuilderChallenge';
import { VisualCardMatchGame } from './VisualCardMatchGame';

type ArenaMode = 'builder' | 'match' | 'quiz';
type QuizDeck = 'incidents' | 'mixed' | 'acronyms' | 'integration' | 'data';

interface QuizQuestion {
  id: string;
  conceptId?: string;
  eyebrow: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

const SENIOR_INCIDENT_BANK: QuizQuestion[] = [
  {
    id: 'inc-pg-pool',
    conceptId: 'postgresql',
    eyebrow: 'INCIDENTE SÉNIOR · BASE DE DADOS',
    prompt:
      'Durante a Black Friday, o HPA escala a tua API de 8 para 60 pods. De repente surgem erros `FATAL: sorry, too many clients already` no PostgreSQL. Qual é a remediação arquitetural certa?',
    options: [
      'Aumentar `max_connections` do PostgreSQL para 5.000 imediatamente',
      'Introduzir PgBouncer (Transaction Pooling) à frente do Postgres e limitar a pool por pod',
      'Trocar todas as queries para `SELECT *` sem transações',
      'Desativar o autoscaling do Kubernetes permanentemente',
    ],
    correctIndex: 1,
    rationale:
      'Cada ligação direta no PostgreSQL cria um processo dedicado (~5–10 MB RAM + context switching). PgBouncer multiplexa milhares de ligações de apps sobre dezenas de ligações reais saudáveis.',
  },
  {
    id: 'inc-k8s-liveness',
    conceptId: 'k8s-scheduling-autoscaling',
    eyebrow: 'INCIDENTE SÉNIOR · KUBERNETES',
    prompt:
      'A base de dados teve um soluço de 12 segundos, mas o serviço ficou em baixo 15 minutos porque todos os 40 pods entraram em `CrashLoopBackOff`. Qual foi o erro de desenho?',
    options: [
      'Usar `readinessProbe` com porta HTTP',
      'Verificar a conectividade da base de dados dentro da `livenessProbe`',
      'Definir `PodDisruptionBudget` a 80%',
      'Ter um `preStop: sleep 5` no Deployment',
    ],
    correctIndex: 1,
    rationale:
      'A `livenessProbe` MATA o contentor quando falha! Nunca deve depender de sistemas externos (BD/APIs), senão um soluço na BD reinicia toda a frota em simultâneo (Thundering Herd).',
  },
  {
    id: 'inc-cache-stampede',
    conceptId: 'caching-patterns-stampede',
    eyebrow: 'INCIDENTE STAFF · CACHE & ESCALA',
    prompt:
      'Todos os dias à hora certa (10h00, 11h00, 12h00) a CPU da base de dados dispara para 100% durante 40 segundos e depois volta a 15%. Qual é a causa mais provável?',
    options: [
      'O DNS expirou à hora certa',
      'Milhares de chaves de cache carregadas em batch com TTL fixo de 3600s sem Jitter expiraram todas no mesmo segundo (Cache Stampede)',
      'O TLS 1.3 faz re-handshake de hora a hora',
      'O Garbage Collector do Redis corre apenas às horas certas',
    ],
    correctIndex: 1,
    rationale:
      'TTLs idênticos provocam expirações sincronizadas. Adiciona sempre **TTL com Jitter (±15%)** e protege chaves quentes com **Singleflight** ou *Stale-While-Revalidate*.',
  },
  {
    id: 'inc-raft-2dc',
    conceptId: 'distributed-consensus-raft',
    eyebrow: 'ARQUITETURA STAFF · SISTEMAS DISTRIBUÍDOS',
    prompt:
      'Queres failover automático sem Split-Brain para um cluster `etcd` / Kafka KRaft. Porque é que distribuir 4 nós por 2 datacenters (2 no DC-A + 2 no DC-B) NÃO funciona?',
    options: [
      'Porque o Raft só aceita no máximo 3 nós no total',
      'Porque se 1 DC cair sobram apenas 2 nós, abaixo do quórum de 3 em 4 — o cluster congela para evitar Split-Brain',
      'Porque o Raft exige replicação assíncrona entre datacenters',
      'Porque redes entre datacenters bloqueiam pacotes TCP',
    ],
    correctIndex: 1,
    rationale:
      'Quórum de 4 nós é `⌊4/2⌋ + 1 = 3`. Failover automático seguro em consenso exige número ímpar de nós (3 ou 5) espalhados por **3 zonas de falha** (ex: 2 + 2 + 1 tie-breaker).',
  },
  {
    id: 'inc-kafka-poison',
    conceptId: 'event-streaming',
    eyebrow: 'INCIDENTE SÉNIOR · EVENT STREAMING',
    prompt:
      'Num tópico Kafka com 6 partições, o lag na partição #3 cresce sem parar há 2 horas enquanto as outras 5 partições estão a zero lag e o consumer está a 100% CPU. O que está a acontecer?',
    options: [
      'Uma *Poison Pill* (mensagem malformada) causa exceção e retry infinito bloqueando o offset da partição #3',
      'O Kafka perdeu o disco da partição #3',
      'É necessário aumentar para 60 partições imediatamente',
      'O Schema Registry desligou o consumer group',
    ],
    correctIndex: 0,
    rationale:
      'Numa partição Kafka o processamento é sequencial por offset. Erros não-recuperáveis (desserialização/schema) têm de ser encaminhados após N tentativas para um **Dead-Letter Topic (DLQ)**.',
  },
  {
    id: 'inc-k8s-502',
    conceptId: 'k8s-scheduling-autoscaling',
    eyebrow: 'INCIDENTE SÉNIOR · ZERO-DOWNTIME',
    prompt:
      'Cada vez que fazes deploy de uma nova versão em Kubernetes, 0,2% dos utilizadores recebem `502 Bad Gateway` durante 2 segundos. Qual é a correção cirúrgica?',
    options: [
      'Desligar o Load Balancer durante o deploy',
      'Adicionar `lifecycle.preStop: sleep 5` + handler de `SIGTERM` para drenar pedidos enquanto os endpoints propagam',
      'Aumentar a memória RAM do pod para 8 GiB',
      'Mudar o protocolo de HTTP/2 para HTTP/1.0',
    ],
    correctIndex: 1,
    rationale:
      'O `SIGTERM` chega ao pod em paralelo com a remoção do IP no Ingress/kube-proxy. O `preStop` dá margem de segurança para deixar de receber tráfego novo antes de fechar a porta.',
  },
  {
    id: 'inc-uuidv4-btree',
    conceptId: 'db-indexes-mvcc-locks',
    eyebrow: 'ENGENHARIA SÉNIOR · BASE DE DADOS',
    prompt:
      'Uma tabela de eventos financeiros com 80M linhas usa `UUIDv4` como Primary Key e as escritas estão cada vez mais lentas com I/O de disco altíssimo. Porquê?',
    options: [
      'UUIDs ocupam 1 MB por linha no PostgreSQL',
      'UUIDv4 é aleatório, fragmentando páginas B-Tree por todo o disco e expulsando páginas quentes da RAM (Buffer Pool) — UUIDv7 resolve',
      'B-Trees não suportam chaves primárias alfanuméricas',
      'O MVCC desativa índices quando há mais de 50M linhas',
    ],
    correctIndex: 1,
    rationale:
      'Chaves aleatórias forçam *random I/O* e *page splits* em toda a árvore B-Tree. **UUIDv7** (com prefixo temporal ordenado) mantém inserções sequenciais no fim da árvore.',
  },
  {
    id: 'inc-cloud-egress',
    conceptId: 'cloud-egress-networking-costs',
    eyebrow: 'FINOPS STAFF · CLOUD',
    prompt:
      'A fatura Cloud subiu €22.000/mês em rede sem aumento de utilizadores externos. A equipa descobriu terabytes de tráfego diário entre pods K8s e Object Storage (S3/GCS). Qual foi a causa?',
    options: [
      'O tráfego para S3/GCS está a passar por NAT Gateway pago em vez de VPC Gateway Endpoint / Private Google Access gratuito',
      'O TLS 1.3 duplica o tamanho de todos os ficheiros',
      'O Kubernetes cobra por cada pacote TCP interno no mesmo nó',
      'O DNS está a transferir os ficheiros em base64',
    ],
    correctIndex: 0,
    rationale:
      'Passar terabytes por NAT Gateways paga processamento por GB + tráfego Cross-AZ! Configurar **VPC Gateway Endpoints / Private Google Access** encaminha tráfego diretamente para S3/GCS a custo zero.',
  },
];

interface ActiveMemoryViewProps {
  onSelectConcept: (conceptId: string) => void;
  onOpenDeepDive: (concept: Concept) => void;
  onOpenSubmap: (submapId: string) => void;
  onOpenBlueprint: (blueprintId: string) => void;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function generateQuiz(deck: QuizDeck): QuizQuestion[] {
  if (deck === 'incidents') {
    return shuffle(SENIOR_INCIDENT_BANK).slice(0, 5);
  }
  const questions: QuizQuestion[] = [];
  if (deck === 'acronyms') {
    const picked = shuffle(ACRONYMS).slice(0, 5);
    for (const ac of picked) {
      const distractors = shuffle(ACRONYMS.filter((x) => x.acronym !== ac.acronym))
        .slice(0, 3)
        .map((x) => `${x.fullNameEn} — ${x.meaningPt}`);
      const correctText = `${ac.fullNameEn} — ${ac.meaningPt}`;
      const opts = shuffle([correctText, ...distractors]);
      questions.push({
        id: `q-ac-${ac.acronym}`,
        conceptId: ac.conceptId,
        eyebrow: `SIGLA · ${ac.category.toUpperCase()}`,
        prompt: `O que significa a sigla "${ac.acronym}" em Arquitetura de Soluções?`,
        options: opts,
        correctIndex: opts.indexOf(correctText),
        rationale: ac.explanation,
      });
    }
    return questions;
  }

  let pool = ALL_CONCEPTS;
  if (deck === 'integration') {
    pool = ALL_CONCEPTS.filter(
      (c) => c.domainId === 'integration-messaging' || c.domainId === 'networking'
    );
  } else if (deck === 'data') {
    pool = ALL_CONCEPTS.filter(
      (c) => c.domainId === 'databases' || c.domainId === 'data-architecture'
    );
  }

  for (const c of shuffle(pool).slice(0, 5)) {
    const distractors = shuffle(ALL_CONCEPTS.filter((x) => x.id !== c.id))
      .slice(0, 3)
      .map((x) => x.name);
    const opts = shuffle([c.name, ...distractors]);
    questions.push({
      id: `q-c-${c.id}`,
      conceptId: c.id,
      eyebrow: `CONCEITO · ${knowledgeGraph.getDomain(c.domainId)?.shortName.toUpperCase() ?? 'IT'}`,
      prompt: `Qual destes conceitos corresponde à definição: "${c.oneLiner}"`,
      options: opts,
      correctIndex: opts.indexOf(c.name),
      rationale: c.keyTakeaway || c.whyItExists,
    });
  }
  return questions;
}

export const ActiveMemoryView: React.FC<ActiveMemoryViewProps> = ({
  onSelectConcept,
  onOpenSubmap,
  onOpenBlueprint,
}) => {
  const {
    state,
    getMastery,
    setConceptMastery,
    toggleConceptBookmark,
    toggleBlueprintBookmark,
    recordSessionResult,
  } = useLearningState();

  // Default to the innovative Visual Draw.io Architecture Builder!
  const [arenaMode, setArenaMode] = useState<ArenaMode>('builder');

  // Rapid Quiz state
  const [quizDeck, setQuizDeck] = useState<QuizDeck>('acronyms');
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(() =>
    generateQuiz('acronyms')
  );
  const [quizIdx, setQuizIdx] = useState(0);
  const [pickedOption, setPickedOption] = useState<number | null>(null);
  const [quizCorrect, setQuizCorrect] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const rank = useMemo(() => getArchitectRank(state.xp), [state.xp]);
  const rankProgressPct = useMemo(() => {
    if (rank.nextXp === null) return 100;
    const span = rank.nextXp - rank.minXp;
    const current = state.xp - rank.minXp;
    return Math.min(100, Math.max(4, Math.round((current / span) * 100)));
  }, [rank, state.xp]);

  const stats = useMemo(() => {
    let mastered = 0;
    let review = 0;
    for (const c of ALL_CONCEPTS) {
      const m = state.conceptMastery[c.id];
      if (m === 'mastered') mastered++;
      else if (m === 'review') review++;
    }
    const scenariosPassed = Object.values(state.scenarioResults).filter(
      (r) => r.bestScore >= 75
    ).length;
    const accuracy =
      state.totalAnswered > 0
        ? Math.round((state.totalCorrect / state.totalAnswered) * 100)
        : null;
    return { mastered, review, scenariosPassed, accuracy };
  }, [state]);

  const submapProgress = useMemo(() => {
    return SUBMAPS.map((sm) => {
      const total = sm.conceptIds.length;
      const mastered = sm.conceptIds.filter(
        (id) => state.conceptMastery[id] === 'mastered'
      ).length;
      const review = sm.conceptIds.filter(
        (id) => state.conceptMastery[id] === 'review'
      ).length;
      return {
        submap: sm,
        total,
        mastered,
        review,
        pct: total > 0 ? Math.round((mastered / total) * 100) : 0,
      };
    });
  }, [state.conceptMastery]);

  const bookmarkedConcepts = useMemo(
    () =>
      state.bookmarkedConceptIds
        .map((id) => knowledgeGraph.getConcept(id))
        .filter((c): c is Concept => Boolean(c)),
    [state.bookmarkedConceptIds]
  );

  const bookmarkedBlueprints = useMemo(
    () => USE_CASES.filter((bp) => state.bookmarkedBlueprintIds.includes(bp.id)),
    [state.bookmarkedBlueprintIds]
  );

  const startQuiz = (deck: QuizDeck = quizDeck) => {
    setQuizDeck(deck);
    setQuizQuestions(generateQuiz(deck));
    setQuizIdx(0);
    setPickedOption(null);
    setQuizCorrect(0);
    setQuizDone(false);
  };

  const handleQuizPick = (optIdx: number) => {
    if (pickedOption !== null) return;
    const q = quizQuestions[quizIdx];
    if (!q) return;
    setPickedOption(optIdx);
    const isCorrect = optIdx === q.correctIndex;
    if (isCorrect) {
      setQuizCorrect((n) => n + 1);
      if (q.conceptId && getMastery(q.conceptId) === 'review') {
        setConceptMastery(q.conceptId, 'mastered');
      }
    } else if (q.conceptId) {
      setConceptMastery(q.conceptId, 'review');
    }
  };

  const handleQuizNext = () => {
    if (quizIdx + 1 >= quizQuestions.length) {
      recordSessionResult(quizCorrect, quizQuestions.length, quizCorrect === 5 ? 25 : 0);
      setQuizDone(true);
    } else {
      setQuizIdx((i) => i + 1);
      setPickedOption(null);
    }
  };

  const currentQuiz = quizQuestions[quizIdx];

  return (
    <div className="flex-1 overflow-y-auto atlas-paper-grid">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 lg:px-10 py-6 sm:py-10 space-y-10 sm:space-y-12">
        {/* 1. OBSIDIAN ARCHITECT RANK & GAMIFICATION PLATE */}
        <section className="atlas-reveal rounded-[24px] bg-[#121211] text-[#FAFAF8] border border-black/10 shadow-[0_24px_64px_-22px_rgba(17,17,16,0.34)] p-6 sm:p-9 space-y-6 relative overflow-hidden">
          <div
            className="pointer-events-none absolute -top-20 right-10 w-80 h-56 rounded-full opacity-20 blur-3xl"
            style={{
              background:
                'radial-gradient(circle, rgba(201,168,106,0.55) 0%, rgba(18,18,17,0) 70%)',
            }}
          />

          <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2.5 text-[10.5px] font-mono uppercase tracking-[0.18em] text-[#A8A69E]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C9A86A]" />
                <span>Laboratório Visual de Memória &amp; Pareceres</span>
              </div>
              <h1 className="font-editorial text-3xl sm:text-[40px] leading-[1.08] font-normal text-[#FAFAF8]">
                Treina como arquiteto,{' '}
                <span className="italic text-[#B8B5AC]">desenhando soluções reais.</span>
              </h1>
              <p className="text-[13.5px] text-[#9E9C94] leading-relaxed">
                Em vez de decorar texto, monta diagramas de arquitetura a partir de premissas reais,
                liga sistemas com os protocolos certos e recebe validação imediata de Arquiteto
                Principal.
              </p>
            </div>

            {/* Quiet-Luxury Rank Seal */}
            <div className="rounded-2xl bg-white/[0.04] border border-white/[0.1] px-5 py-4 min-w-[235px] space-y-2 shrink-0">
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#A8A69E]">
                  Nível {rank.tier}
                </span>
                <span className="font-mono text-xs text-[#C9A86A] tabular-nums">
                  {state.xp} XP
                </span>
              </div>
              <div className="font-editorial text-xl text-[#FAFAF8] leading-none">
                {rank.title}
              </div>
              <div className="h-1 w-full rounded-full bg-white/[0.1] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#C9A86A] to-[#E8D2A6] transition-all duration-700"
                  style={{ width: `${rankProgressPct}%` }}
                />
              </div>
              <div className="text-[10px] font-mono text-[#8E8C84]">
                {rank.nextXp !== null
                  ? `Faltam ${Math.max(0, rank.nextXp - state.xp)} XP para o próximo nível`
                  : 'Nível máximo atingido'}
              </div>
            </div>
          </div>

          {/* Swiss Telemetry Metrics Strip */}
          <div className="relative grid grid-cols-2 sm:grid-cols-5 gap-4 pt-4 border-t border-white/[0.08]">
            {[
              {
                value: `${stats.scenariosPassed}/${ARCHITECTURE_CHALLENGES.length}`,
                label: 'Pareceres',
                accent: true,
              },
              {
                value: `${stats.mastered}/${ALL_CONCEPTS.length}`,
                label: 'Dominados',
                accent: false,
              },
              { value: stats.review, label: 'A Rever', accent: false },
              {
                value: stats.accuracy !== null ? `${stats.accuracy}%` : '—',
                label: 'Precisão',
                accent: false,
              },
              {
                value: `${state.streakDays}d`,
                label: 'Sequência',
                accent: false,
              },
            ].map((m) => (
              <div key={m.label}>
                <div
                  className={`font-mono text-lg sm:text-xl font-medium tabular-nums ${
                    m.accent ? 'text-[#C9A86A]' : 'text-[#FAFAF8]'
                  }`}
                >
                  {m.value}
                </div>
                <div className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8E8C84] mt-0.5">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 2. MODE SWITCHER — 3 Visual Gamified Training Modes */}
        <section className="atlas-reveal-1 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                id: 'builder' as ArenaMode,
                index: '01',
                title: 'Montar a Solução',
                desc: 'Estilo Draw.io: lê as premissas, encaixa blocos e define a ligação certa',
                icon: GitBranch,
              },
              {
                id: 'match' as ArenaMode,
                index: '02',
                title: 'Associação Visual (4×4)',
                desc: 'Sprint visual rápido: liga 4 cenários/siglas aos 4 cartões corretos',
                icon: LayoutGrid,
              },
              {
                id: 'quiz' as ArenaMode,
                index: '03',
                title: 'Desafio Rápido (Quiz)',
                desc: '5 perguntas relâmpago sobre siglas de Solution Architect e conceitos',
                icon: Zap,
              },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = arenaMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setArenaMode(tab.id)}
                  className={`text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-[#121211] text-[#FAFAF8] border-[#121211] shadow-[0_12px_30px_-14px_rgba(17,17,16,0.35)]'
                      : 'bg-white hover:bg-black/[0.02] text-[#111110] border-black/[0.08]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span
                      className={`font-mono text-[10px] tracking-[0.16em] ${
                        active ? 'text-[#C9A86A]' : 'text-[#8C8A82]'
                      }`}
                    >
                      {tab.index}
                    </span>
                    <Icon
                      className={`w-4 h-4 ${active ? 'text-[#C9A86A]' : 'text-[#8C8A82]'}`}
                    />
                  </div>
                  <div className="text-[14px] font-semibold">{tab.title}</div>
                  <p
                    className={`text-[11.5px] mt-1 leading-snug ${
                      active ? 'text-[#A8A69E]' : 'text-[#63625C]'
                    }`}
                  >
                    {tab.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {/* MODE 1: DRAW.IO VISUAL ARCHITECTURE BUILDER */}
          {arenaMode === 'builder' && (
            <ArchitectureBuilderChallenge
              onSelectConcept={onSelectConcept}
              onOpenBlueprint={onOpenBlueprint}
            />
          )}

          {/* MODE 2: 4x4 VISUAL CARD MATCH */}
          {arenaMode === 'match' && (
            <VisualCardMatchGame onSelectConcept={onSelectConcept} />
          )}

          {/* MODE 3: RAPID QUIZ */}
          {arenaMode === 'quiz' && (
            <div className="atlas-fade rounded-2xl bg-white border border-black/[0.09] shadow-[0_6px_28px_-14px_rgba(17,17,16,0.08)] p-5 sm:p-7 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-black/[0.07]">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                  Desafio Rápido · 5 Perguntas
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'incidents' as QuizDeck, label: 'Incidentes Sénior/Staff' },
                    { id: 'acronyms' as QuizDeck, label: 'Siglas SA' },
                    { id: 'integration' as QuizDeck, label: 'Integração & Rede' },
                    { id: 'data' as QuizDeck, label: 'Dados & BD' },
                    { id: 'mixed' as QuizDeck, label: 'Geral' },
                  ].map((d) => (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => startQuiz(d.id)}
                      className={`px-2.5 py-1 rounded-lg border text-xs font-medium cursor-pointer ${
                        quizDeck === d.id
                          ? 'bg-[#121211] text-[#FAFAF8] border-[#121211]'
                          : 'bg-[#FAFAF8] text-[#4A4944] border-black/[0.08]'
                      }`}
                    >
                      {d.label}
                    </button>
                  ))}
                </div>
              </div>

              {quizDone ? (
                <div className="text-center max-w-md mx-auto py-6 space-y-4">
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C9A86A]">
                    Resultado · +{quizCorrect * 15 + (quizCorrect === 5 ? 25 : 0)} XP
                  </div>
                  <h3 className="font-editorial text-3xl text-[#111110] font-normal">
                    {quizCorrect} em {quizQuestions.length} respostas certas
                  </h3>
                  <p className="text-xs text-[#63625C] leading-relaxed">
                    Os conceitos em que falhaste foram marcados como "A rever".
                  </p>
                  <button
                    type="button"
                    onClick={() => startQuiz(quizDeck)}
                    className="px-5 py-2.5 rounded-xl bg-[#111110] text-[#FAFAF8] text-xs font-medium cursor-pointer"
                  >
                    Novo desafio
                  </button>
                </div>
              ) : currentQuiz ? (
                <div className="space-y-5">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#8C8A82]">
                    <span>
                      PERGUNTA {quizIdx + 1} DE {quizQuestions.length} · {currentQuiz.eyebrow}
                    </span>
                    <span>
                      CERTAS: {quizCorrect}/{quizIdx + (pickedOption !== null ? 1 : 0)}
                    </span>
                  </div>

                  <h3 className="font-editorial text-xl sm:text-2xl text-[#111110] font-normal leading-snug">
                    <RichText text={currentQuiz.prompt} />
                  </h3>

                  <div className="grid grid-cols-1 gap-2.5">
                    {currentQuiz.options.map((opt, i) => {
                      const letter = String.fromCharCode(65 + i);
                      const isPicked = pickedOption === i;
                      const isCorrect = i === currentQuiz.correctIndex;
                      let style =
                        'bg-[#FAFAF8] hover:bg-black/[0.04] border-black/[0.08] text-[#111110]';
                      if (pickedOption !== null) {
                        if (isCorrect) {
                          style = 'bg-[#121211] border-[#121211] text-[#FAFAF8]';
                        } else if (isPicked) {
                          style = 'bg-rose-50 border-rose-300 text-rose-900';
                        } else {
                          style = 'bg-[#FAFAF8] border-black/[0.06] text-[#8C8A82] opacity-60';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={pickedOption !== null}
                          onClick={() => handleQuizPick(i)}
                          className={`text-left px-4 py-3 rounded-xl border text-[13px] transition-all duration-200 flex items-start gap-3 ${style} ${
                            pickedOption === null ? 'cursor-pointer' : 'cursor-default'
                          }`}
                        >
                          <span className="font-mono text-[11px] font-semibold opacity-70 mt-0.5 shrink-0">
                            {letter}
                          </span>
                          <span className="flex-1 leading-snug">
                            <RichText text={opt} />
                          </span>
                          {pickedOption !== null && isCorrect && (
                            <Check className="w-4 h-4 text-[#C9A86A] shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {pickedOption !== null && (
                    <div className="atlas-fade rounded-xl bg-[#FAFAF8] border border-black/[0.08] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-xs text-[#3F3E3A] leading-relaxed">
                        <span className="font-mono uppercase tracking-wider text-[10px] text-[#8C8A82] block mb-1">
                          Nota de Arquitetura
                        </span>
                        <RichText text={currentQuiz.rationale} />
                      </div>
                      <button
                        type="button"
                        onClick={handleQuizNext}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#111110] text-[#FAFAF8] text-xs font-medium shrink-0 cursor-pointer self-end sm:self-center"
                      >
                        <span>
                          {quizIdx + 1 >= quizQuestions.length ? 'Ver Resultado' : 'Seguinte'}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ) : null}
            </div>
          )}
        </section>

        {/* 3. PROGRESS BY SUB-MAP (14 Percursos) */}
        <section className="atlas-reveal-2 space-y-4">
          <div className="pb-3 border-b border-black/[0.09]">
            <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
              Mapa de Domínio
            </div>
            <h2 className="font-editorial text-2xl sm:text-[26px] text-[#111110] font-normal mt-0.5">
              Progresso pelos {SUBMAPS.length} sub-mapas
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10">
            {submapProgress.map(({ submap, total, mastered, review, pct }, i) => (
              <button
                key={submap.id}
                type="button"
                onClick={() => onOpenSubmap(submap.id)}
                className="group text-left py-4 px-3 -mx-3 rounded-xl border-b border-black/[0.07] hover:bg-black/[0.025] transition-all duration-200 cursor-pointer space-y-2"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span className="font-mono text-[11px] text-[#9A9890]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <span className="text-[13.5px] font-semibold text-[#111110] truncate group-hover:translate-x-0.5 transition-transform">
                      {submap.shortTitle}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 font-mono text-[11px] tabular-nums">
                    {review > 0 && <span className="text-[#9A742B]">{review} a rever</span>}
                    <span className="text-[#63625C]">
                      {mastered}/{total}
                    </span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-black/25 group-hover:text-[#111110] transition-colors" />
                  </div>
                </div>
                <div className="h-1 w-full rounded-full bg-black/[0.06] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[#111110] transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* 4. PERSONAL PROJECT NOTEBOOK (BOOKMARKED CONCEPTS & BLUEPRINTS) */}
        <section className="atlas-reveal-3 space-y-4">
          <div className="pb-3 border-b border-black/[0.09] flex items-end justify-between gap-3">
            <div>
              <div className="text-[10.5px] font-mono uppercase tracking-[0.16em] text-[#8C8A82]">
                Caderno de Projeto
              </div>
              <h2 className="font-editorial text-2xl sm:text-[26px] text-[#111110] font-normal mt-0.5">
                Conceitos &amp; Blueprints guardados
              </h2>
            </div>
            <span className="font-mono text-xs text-[#8C8A82]">
              {bookmarkedConcepts.length} conceitos · {bookmarkedBlueprints.length} blueprints
            </span>
          </div>

          {bookmarkedConcepts.length === 0 && bookmarkedBlueprints.length === 0 ? (
            <div className="rounded-2xl bg-white border border-black/[0.07] p-8 text-center space-y-2">
              <Bookmark className="w-5 h-5 text-[#9A9890] mx-auto" />
              <div className="text-sm font-medium text-[#111110]">
                O teu Caderno de Projeto ainda está vazio
              </div>
              <p className="text-xs text-[#63625C] max-w-md mx-auto leading-relaxed">
                Clica em <strong>"Guardar"</strong> em qualquer conceito ou Blueprint para criares
                uma lista rápida de referência para os projetos em que estás a trabalhar.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                  Conceitos Guardados ({bookmarkedConcepts.length})
                </div>
                {bookmarkedConcepts.length === 0 ? (
                  <p className="text-xs text-[#8C8A82] py-3">Nenhum conceito guardado.</p>
                ) : (
                  <div className="divide-y divide-black/[0.07] border-t border-black/[0.07]">
                    {bookmarkedConcepts.map((c) => (
                      <div
                        key={c.id}
                        className="py-3 flex items-center justify-between gap-3 group"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectConcept(c.id)}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="text-[13px] font-semibold text-[#111110] group-hover:underline truncate">
                            {c.name}
                          </div>
                          <div className="text-[11.5px] text-[#63625C] truncate">{c.oneLiner}</div>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleConceptBookmark(c.id)}
                          className="p-1.5 rounded-lg text-[#9A9890] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Remover dos guardados"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <div className="text-[10.5px] font-mono uppercase tracking-[0.14em] text-[#8C8A82]">
                  Blueprints Guardados ({bookmarkedBlueprints.length})
                </div>
                {bookmarkedBlueprints.length === 0 ? (
                  <p className="text-xs text-[#8C8A82] py-3">Nenhum Blueprint guardado.</p>
                ) : (
                  <div className="divide-y divide-black/[0.07] border-t border-black/[0.07]">
                    {bookmarkedBlueprints.map((bp) => (
                      <div
                        key={bp.id}
                        className="py-3 flex items-center justify-between gap-3 group"
                      >
                        <button
                          type="button"
                          onClick={() => onOpenBlueprint(bp.id)}
                          className="text-left min-w-0 flex-1 cursor-pointer"
                        >
                          <div className="text-[10px] font-mono uppercase tracking-wider text-[#8C8A82]">
                            {bp.folder}
                          </div>
                          <div className="text-[13px] font-semibold text-[#111110] group-hover:underline truncate">
                            {bp.title}
                          </div>
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleBlueprintBookmark(bp.id)}
                          className="p-1.5 rounded-lg text-[#9A9890] hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="Remover dos guardados"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
