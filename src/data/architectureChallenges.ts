import type { ConceptIconName } from '../types/schema';
import { EXTRA_ARCHITECTURE_CHALLENGES } from './architectureChallengesExtra';

export interface ChallengeAnchor {
  title: string;
  subtitle: string;
  icon: ConceptIconName;
  paradigm: 'On-Prem' | 'Cloud' | 'Híbrido' | 'Canal';
}

export interface ChallengeCard {
  id: string;
  label: string;
  category: string;
  oneLiner: string;
  icon: ConceptIconName;
  conceptId?: string;
  isDistractor?: boolean;
  /** Sharp Principal Architect critique if the user places this card in the wrong slot or picks an anti-pattern */
  critique: string;
}

export interface ChallengeSlot {
  id: string;
  stepNumber: number;
  roleLabel: string;
  requirement: string;
  correctCardId: string;
  hint: string;
  successNote: string;
}

export interface ChallengeLinkOption {
  id: string;
  label: string;
  isCorrect: boolean;
  feedback: string;
}

export interface ChallengeLinkDecision {
  /** Appears on the arrow immediately after this slot index (0 = between startAnchor and slot 0, 1 = between slot 0 and slot 1, 2 = between slot 1 and slot 2) */
  afterSlotIndex: 0 | 1 | 2;
  question: string;
  options: ChallengeLinkOption[];
}

export interface ArchitectureChallenge {
  id: string;
  code: string;
  title: string;
  sector: string;
  difficulty: 'Fundamental' | 'Intermédio' | 'Avançado';
  estimatedTime: string;
  premise: string;
  constraints: string[];
  startAnchor: ChallengeAnchor;
  endAnchor: ChallengeAnchor;
  slots: [ChallengeSlot, ChallengeSlot, ChallengeSlot];
  linkDecision: ChallengeLinkDecision;
  deck: ChallengeCard[];
  linkedBlueprintId: string;
  linkedConceptIds: string[];
}

export const ARCHITECTURE_CHALLENGES: ArchitectureChallenge[] = [
  {
    id: 'ch-mainframe-mobile-odl',
    code: 'PAR-01',
    title: 'Mainframe On-Prem → App Mobile 24/7 sem esgotar MIPS',
    sector: 'Banca & Finanças',
    difficulty: 'Intermédio',
    estimatedTime: '2 min',
    premise:
      'O Core Bancário corre num Mainframe DB2 on-premises. A App Mobile precisa de consultar saldos e movimentos 24/7 em < 150ms, mesmo durante janelas batch noturnas — sem enviar consultas diretas ao Mainframe para não disparar custos de MIPS.',
    constraints: [
      'Latência de leitura < 150ms',
      'Zero queries diretas ao Mainframe',
      'Atualização em segundos (near real-time)',
    ],
    startAnchor: {
      title: 'Mainframe DB2',
      subtitle: 'Core Bancário On-Prem',
      icon: 'server',
      paradigm: 'On-Prem',
    },
    endAnchor: {
      title: 'App Mobile 24/7',
      subtitle: 'Milhões de consultas/dia',
      icon: 'smartphone',
      paradigm: 'Canal',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Captura de Alterações',
        requirement: 'Extrai cada movimento do DB2 sem fazer SELECTs pesados ao Core.',
        correctCardId: 'card-cdc',
        hint: 'Lê diretamente os logs de transação da base de dados em tempo real.',
        successNote:
          'Correto! O CDC lê os logs de transação (journal/redo log) com impacto mínimo no Mainframe, evitando scans pesados.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Camada de Leitura Rápida',
        requirement: 'Aloja uma réplica otimizada para responder 24/7 às APIs digitais.',
        correctCardId: 'card-odl',
        hint: 'Camada operacional criada precisamente para descarregar o Core (offload).',
        successNote:
          'Exato! A ODL (Operational Data Layer) absorve milhões de leituras em milissegundos, protegendo o Mainframe.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Exposição Segura ao Canal',
        requirement: 'Autentica a App, aplica rate-limiting e encaminha pedidos para a ODL.',
        correctCardId: 'card-apigw',
        hint: 'A porta de entrada gerida que valida tokens JWT/OAuth2 e protege os backends.',
        successNote:
          'Perfeito! O API Gateway garante OAuth2/JWT, throttling, auditoria e desacopla a App da topologia interna.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 1,
      question: 'Como transportas os eventos do CDC até à ODL de forma resiliente e desacoplada?',
      options: [
        {
          id: 'lnk-kafka',
          label: 'Event Streaming (Kafka)',
          isCorrect: true,
          feedback:
            'Correto! Kafka absorve picos, preserva a ordem por conta e permite alimentar simultaneamente a ODL, fraude e EDL.',
        },
        {
          id: 'lnk-sftp',
          label: 'Ficheiro CSV via SFTP às 02h',
          isCorrect: false,
          feedback:
            'Anti-padrão para saldos mobile: um batch noturno deixa o cliente com saldo desatualizado durante 24 horas.',
        },
        {
          id: 'lnk-jdbc',
          label: 'Ligação JDBC síncrona direta',
          isCorrect: false,
          feedback:
            'Perigoso: acopla a ODL à disponibilidade do Mainframe e cria bloqueios durante picos de tráfego.',
        },
      ],
    },
    deck: [
      {
        id: 'card-cdc',
        label: 'CDC (Change Data Capture)',
        category: 'Ingestão',
        oneLiner: 'Captura alterações pelos logs de transação em tempo real.',
        icon: 'activity',
        conceptId: 'cdc',
        critique:
          'O CDC serve para capturar alterações na origem (Mainframe), não para servir APIs nem armazenar réplicas finais.',
      },
      {
        id: 'card-odl',
        label: 'ODL (Operational Data Layer)',
        category: 'Dados Operacionais',
        oneLiner: 'Camada operacional de baixa latência para offload do Core.',
        icon: 'layers',
        conceptId: 'odl',
        critique:
          'A ODL é o repositório de leitura rápida que alimenta as APIs — precisa de receber dados via CDC/Streaming.',
      },
      {
        id: 'card-apigw',
        label: 'API Gateway',
        category: 'Exposição',
        oneLiner: 'Porta única com OAuth2, rate-limiting e encaminhamento.',
        icon: 'router',
        conceptId: 'api-gateway',
        critique:
          'O API Gateway fica na fronteira com os canais (App Mobile), não dentro da ingestão do Mainframe.',
      },
      {
        id: 'card-adl-wrong',
        label: 'ADL (Analytical Data Layer)',
        category: 'Analytics',
        oneLiner: 'Camada pesada de BI, Data Science e relatórios históricos.',
        icon: 'bar-chart',
        conceptId: 'adl',
        isDistractor: true,
        critique:
          'Armadilha clássica! A ADL é otimizada para queries analíticas pesadas (OLAP), não para servir saldos mobile em <150ms.',
      },
      {
        id: 'card-mft-wrong',
        label: 'MFT Batch Noturno',
        category: 'Ficheiros',
        oneLiner: 'Transferência agendada de ficheiros planos no fecho do dia.',
        icon: 'file-json',
        conceptId: 'mft-edi-file-integration',
        isDistractor: true,
        critique:
          'Batch noturno viola o requisito de atualização em segundos — os clientes não veriam transferências recentes.',
      },
      {
        id: 'card-rpa-wrong',
        label: 'Bot RPA (Screen Scraping)',
        category: 'Automação',
        oneLiner: 'Simula cliques humanos nos ecrãs verdes do Mainframe.',
        icon: 'bot',
        conceptId: 'bpm-lowcode-rpa',
        isDistractor: true,
        critique:
          'Anti-padrão severo à escala! RPA não aguenta milhões de consultas mobile e parte sempre que muda um ecrã.',
      },
    ],
    linkedBlueprintId: 'uc-mainframe-to-cloud',
    linkedConceptIds: ['mainframe', 'cdc', 'event-streaming', 'odl', 'api-gateway'],
  },

  {
    id: 'ch-secure-ai-pipeline',
    code: 'PAR-02',
    title: 'Blindar um Pedido Web até um Modelo LLM Corporativo',
    sector: 'Cibersegurança & IA',
    difficulty: 'Fundamental',
    estimatedTime: '2 min',
    premise:
      'Vais lançar um assistente de IA no portal de clientes. Precisas de bloquear ataques web (DDoS/SQLi), impedir Prompt Injection e fuga de dados PII antes de chegar ao modelo, e correr a aplicação de orquestração em contentores escaláveis.',
    constraints: [
      'Defesa perimetral contra DDoS e OWASP Top 10',
      'Filtragem obrigatória de Prompt Injection e PII',
      'Escala automática com alta disponibilidade',
    ],
    startAnchor: {
      title: 'Browser / App Cliente',
      subtitle: 'HTTPS (TLS 1.3)',
      icon: 'globe',
      paradigm: 'Canal',
    },
    endAnchor: {
      title: 'Modelo LLM',
      subtitle: 'Inferência em GPU',
      icon: 'sparkles',
      paradigm: 'Cloud',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Escudo Perimetral Web',
        requirement: 'Filtra tráfego malicioso, bots, DDoS e ataques HTTP na fronteira.',
        correctCardId: 'card-waf',
        hint: 'Primeira linha de defesa HTTP antes sequer do pedido tocar nos servidores.',
        successNote:
          'Correto! O WAF bloqueia bots, DDoS e injeções web na borda antes de consumirem recursos internos.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Blindagem de Prompts IA',
        requirement: 'Inspeciona o texto para bloquear Prompt Injection e mascarar NIF/IBAN.',
        correctCardId: 'card-armor',
        hint: 'Um firewall clássico não percebe linguagem natural — precisas de guardrails de IA.',
        successNote:
          'Exato! O Model Armor inspeciona prompts e respostas em tempo real contra jailbreaks e fugas de PII.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Orquestração & Execução',
        requirement: 'Corre e auto-escala os microserviços da app de IA em contentores.',
        correctCardId: 'card-k8s',
        hint: 'O padrão de mercado para orquestrar contentores com auto-healing (GKE/AKS/EKS).',
        successNote:
          'Excelente! Kubernetes garante auto-scaling, rolling updates sem downtime e isolamento de workloads.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 0,
      question: 'Como garante o Browser que ninguém lê ou altera a conversa no trajeto pela Internet?',
      options: [
        {
          id: 'lnk-tls',
          label: 'TLS 1.3 (HTTPS Cifrado)',
          isCorrect: true,
          feedback:
            'Correto! O TLS 1.3 cifra o tráfego ponta a ponta e valida a identidade do servidor via certificado PKI.',
        },
        {
          id: 'lnk-http',
          label: 'HTTP em texto limpo (porta 80)',
          isCorrect: false,
          feedback:
            'Inaceitável em produção: qualquer intermediário na rede consegue ler tokens e dados dos clientes.',
        },
        {
          id: 'lnk-dns',
          label: 'Resolução DNS sem cifra',
          isCorrect: false,
          feedback:
            'O DNS apenas traduz o nome de domínio para endereço IP — não cifra o tráfego da conversa.',
        },
      ],
    },
    deck: [
      {
        id: 'card-waf',
        label: 'Firewall / WAF',
        category: 'Segurança Web',
        oneLiner: 'Bloqueia DDoS, bots e ataques OWASP à entrada.',
        icon: 'shield',
        conceptId: 'firewall-waf',
        critique:
          'O WAF protege a camada HTTP/Web na entrada, mas não consegue detetar Prompt Injection semântico.',
      },
      {
        id: 'card-armor',
        label: 'Model Armor (AI Guardrails)',
        category: 'Segurança IA',
        oneLiner: 'Deteta Prompt Injection, jailbreaks e redacta PII.',
        icon: 'shield-alert',
        conceptId: 'model-armor',
        critique:
          'O Model Armor atua especificamente sobre prompts e respostas de IA, após a proteção web básica.',
      },
      {
        id: 'card-k8s',
        label: 'Kubernetes (GKE/AKS/EKS)',
        category: 'Compute',
        oneLiner: 'Orquestra e escala contentores com auto-recuperação.',
        icon: 'boxes',
        conceptId: 'kubernetes',
        critique:
          'Kubernetes orquestra os contentores da aplicação — não substitui o WAF nem os guardrails de IA.',
      },
      {
        id: 'card-redis-wrong',
        label: 'Cache Redis',
        category: 'Cache',
        oneLiner: 'Memória ultrarrápida chave-valor para reduzir latência.',
        icon: 'zap',
        conceptId: 'key-value-cache',
        isDistractor: true,
        critique:
          'Redis acelera leituras repetidas, mas não faz filtragem de segurança web nem protege contra Prompt Injection.',
      },
      {
        id: 'card-bi-wrong',
        label: 'Ferramenta de BI (Power BI)',
        category: 'Relatórios',
        oneLiner: 'Dashboards executivos para análise de negócio.',
        icon: 'bar-chart',
        conceptId: 'bi-analytics-tools',
        isDistractor: true,
        critique:
          'BI serve para visualização analítica, não participa no caminho crítico síncrono de segurança/execução de uma app.',
      },
      {
        id: 'card-ftp-wrong',
        label: 'Servidor FTP Legacy',
        category: 'Ficheiros',
        oneLiner: 'Transferência simples de ficheiros sem cifra nativa.',
        icon: 'box',
        conceptId: 'mft-edi-file-integration',
        isDistractor: true,
        critique:
          'FTP não tem qualquer papel num fluxo web/IA em tempo real e é inseguro por natureza.',
      },
    ],
    linkedBlueprintId: 'uc-e2e-secure-ai-request',
    linkedConceptIds: ['tls-encryption', 'firewall-waf', 'model-armor', 'kubernetes', 'llm-foundation-models'],
  },

  {
    id: 'ch-crm-cdp-customer360',
    code: 'PAR-03',
    title: 'CRM + E-Commerce → Visão 360º do Cliente & Ativação',
    sector: 'Negócio, CRM & Martech',
    difficulty: 'Intermédio',
    estimatedTime: '2 min',
    premise:
      'Tens um CRM (Salesforce) para a equipa comercial e um E-Commerce que gera milhões de cliques. O Marketing quer unificar a identidade de cada cliente, calcular a propensão de compra e devolver audiências atualizadas automaticamente ao CRM e campanhas.',
    constraints: [
      'Unificação de identidade (email, cookie, ID cliente)',
      'Separação entre operação comercial e analítica',
      'Devolução automática de scores ao CRM (sem CSV manual)',
    ],
    startAnchor: {
      title: 'CRM + E-Commerce',
      subtitle: 'Vendas, cliques e compras',
      icon: 'users',
      paradigm: 'Cloud',
    },
    endAnchor: {
      title: 'Campanhas & Gestor CRM',
      subtitle: 'Oferta personalizada 1-a-1',
      icon: 'gauge',
      paradigm: 'Canal',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Repositório Unificado',
        requirement: 'Consolida histórico de vendas, eventos web e transações numa única fonte.',
        correctCardId: 'card-dw',
        hint: 'A fundação analítica onde cruzas todos os dados da empresa antes de criar perfis.',
        successNote:
          'Correto! O Data Warehouse / Lakehouse centraliza o histórico completo sem sobrecarregar o CRM.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Perfil 360º & Audiências',
        requirement: 'Resolve identidades duplicadas e cria segmentos dinâmicos de clientes.',
        correctCardId: 'card-cdp',
        hint: 'A plataforma desenhada especificamente para Customer 360 e segmentação de marketing.',
        successNote:
          'Exato! A CDP (Customer Data Platform) unifica o perfil único do cliente e gere consentimentos RGPD.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Devolução Operacional',
        requirement: 'Sincroniza automaticamente os segmentos e scores de volta para o CRM/Ads.',
        correctCardId: 'card-ipaas',
        hint: 'Integra os resultados calculados de volta nas APIs das ferramentas SaaS sem trabalho manual.',
        successNote:
          'Perfeito! Reverse ETL / iPaaS injeta os scores diretamente no ecrã do gestor no CRM.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 0,
      question: 'Como deves ingerir eventos do E-Commerce e alterações do CRM para o Data Warehouse?',
      options: [
        {
          id: 'lnk-elt',
          label: 'Pipelines ELT / Eventos (Fivetran + Kafka)',
          isCorrect: true,
          feedback:
            'Correto! Conectores geridos (ELT) + eventos garantem dados frescos, auditáveis e com histórico completo.',
        },
        {
          id: 'lnk-excel',
          label: 'Exportação manual de Excel semanal',
          isCorrect: false,
          feedback:
            'Quebra a visão em tempo real, gera erros humanos e viola facilmente regras de consentimento RGPD.',
        },
        {
          id: 'lnk-p2p',
          label: 'Scripts ponto-a-ponto no servidor web',
          isCorrect: false,
          feedback:
            'Cria arquitetura "esparguete" frágil que falha silenciosamente quando a API do CRM muda.',
        },
      ],
    },
    deck: [
      {
        id: 'card-dw',
        label: 'Data Warehouse / Lakehouse',
        category: 'Dados',
        oneLiner: 'Consolida dados estruturados e eventos de toda a empresa.',
        icon: 'database',
        conceptId: 'data-lakehouse',
        critique:
          'O Data Warehouse consolida o histórico na base, mas não substitui a CDP na gestão de audiências.',
      },
      {
        id: 'card-cdp',
        label: 'CDP (Customer Data Platform)',
        category: 'Cliente 360º',
        oneLiner: 'Unifica identidades e cria segmentos acionáveis de clientes.',
        icon: 'users',
        conceptId: 'cdp',
        critique:
          'A CDP foca-se no perfil único do cliente e audiências — precisa dos dados consolidados primeiro.',
      },
      {
        id: 'card-ipaas',
        label: 'Reverse ETL / iPaaS',
        category: 'Ativação',
        oneLiner: 'Devolve scores e segmentos do Warehouse para o CRM/Ads.',
        icon: 'arrow-left-right',
        conceptId: 'ipaas-api-led',
        critique:
          'Reverse ETL / iPaaS atua na ativação final de volta para as ferramentas operacionais (CRM/Marketing).',
      },
      {
        id: 'card-erp-wrong',
        label: 'ERP Financeiro (SAP)',
        category: 'Backoffice',
        oneLiner: 'Contabilidade, faturação, tesouraria e inventário.',
        icon: 'building',
        conceptId: 'erp',
        isDistractor: true,
        critique:
          'O ERP gere contabilidade e operações financeiras — não foi desenhado para cliques web nem segmentação de marketing.',
      },
      {
        id: 'card-dns-wrong',
        label: 'Servidor DNS',
        category: 'Rede',
        oneLiner: 'Traduz domínios web em endereços IP.',
        icon: 'globe',
        conceptId: 'dns',
        isDistractor: true,
        critique:
          'O DNS é infraestrutura de rede pura — não tem qualquer função em integração de dados de clientes.',
      },
      {
        id: 'card-worm-wrong',
        label: 'Cofre WORM Air-Gapped',
        category: 'Backup',
        oneLiner: 'Backup imutável isolado contra ransomware.',
        icon: 'lock',
        conceptId: 'cyber-recovery-ransomware',
        isDistractor: true,
        critique:
          'Um cofre WORM serve para recuperação de desastres cibernéticos, não para ativação de marketing.',
      },
    ],
    linkedBlueprintId: 'uc-crm-cdp-customer360',
    linkedConceptIds: ['crm', 'cdp', 'data-lakehouse', 'etl-elt', 'ipaas-api-led'],
  },

  {
    id: 'ch-sepa-payments-saga',
    code: 'PAR-04',
    title: 'Pagamentos Instantâneos SEPA & Antifraude sem Duplicados',
    sector: 'Banca & Pagamentos',
    difficulty: 'Avançado',
    estimatedTime: '2 min',
    premise:
      'Um cliente confirma uma transferência SEPA Instantânea (máximo 10 segundos ponta a ponta). O fluxo tem de validar fraude, debitar a conta, enviar ao rail SEPA e — se o banco destino rejeitar — estornar automaticamente o débito sem nunca duplicar pagamentos.',
    constraints: [
      'Zero pagamentos duplicados (Idempotência)',
      'Compensação automática se um passo falhar',
      'Deteção de fraude em < 100ms',
    ],
    startAnchor: {
      title: 'Pedido de Transferência',
      subtitle: 'Idempotency-Key + SCA',
      icon: 'zap',
      paradigm: 'Canal',
    },
    endAnchor: {
      title: 'Rail SEPA Instant',
      subtitle: 'Liquidação ISO 20022',
      icon: 'building',
      paradigm: 'Híbrido',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Proteção de Chamadas',
        requirement: 'Evita que a lentidão do motor de fraude bloqueie todo o sistema bancário.',
        correctCardId: 'card-cb',
        hint: 'Padrão de resiliência que "abre o circuito" perante timeouts repetidos.',
        successNote:
          'Correto! Circuit Breaker + Timeout Budget impedem falhas em cascata se um serviço externo abrandar.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Coordenação & Estorno',
        requirement: 'Gere os passos distribuídos e executa compensação automática se falhar.',
        correctCardId: 'card-saga',
        hint: 'Padrão arquitetural para transações distribuídas com Outbox e compensação.',
        successNote:
          'Brilhante! O padrão Saga + Transactional Outbox garante consistência eventual e estorno automático fiável.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Filas de Comandos Fiáveis',
        requirement: 'Garante entrega ordenada e encaminha falhas persistentes para análise (DLQ).',
        correctCardId: 'card-queues',
        hint: 'Filas transacionais (ex: IBM MQ / SQS FIFO) com Dead-Letter Queue.',
        successNote:
          'Exato! Filas transacionais garantem entrega fiável ao rail SEPA e isolam mensagens venenosas numa DLQ.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 1,
      question: 'Como evitas gravar o débito na BD mas falhar ao publicar a mensagem na fila (Dual-Write Problem)?',
      options: [
        {
          id: 'lnk-outbox',
          label: 'Transactional Outbox + CDC',
          isCorrect: true,
          feedback:
            'Correto! Gravas o débito e o evento na mesma transação SQL e um relay/CDC publica garantidamente na fila.',
        },
        {
          id: 'lnk-trycatch',
          label: 'Dois comandos separados com try/catch',
          isCorrect: false,
          feedback:
            'Falha em produção: se o contentor cair entre o COMMIT na BD e o envio para a fila, o dinheiro desaparece do fluxo!',
        },
        {
          id: 'lnk-cron',
          label: 'Reconciliação manual no dia seguinte',
          isCorrect: false,
          feedback:
            'Viola o SLA de 10 segundos das transferências SEPA Instantâneas.',
        },
      ],
    },
    deck: [
      {
        id: 'card-cb',
        label: 'Circuit Breaker & Timeouts',
        category: 'Resiliência',
        oneLiner: 'Isola falhas de dependências lentas evitando efeito dominó.',
        icon: 'shield',
        conceptId: 'resilience-circuit-breaker',
        critique:
          'O Circuit Breaker protege chamadas síncronas contra lentidão/falhas — não coordena estornos distribuídos.',
      },
      {
        id: 'card-saga',
        label: 'Padrão Saga & Outbox',
        category: 'Transações',
        oneLiner: 'Coordena múltiplos sistemas com ações de compensação.',
        icon: 'git-branch',
        conceptId: 'saga-outbox-dlq',
        critique:
          'A Saga coordena os passos e estornos do fluxo financeiro — não substitui o transporte em fila.',
      },
      {
        id: 'card-queues',
        label: 'Filas Transacionais + DLQ',
        category: 'Mensageria',
        oneLiner: 'Entrega garantida ponto-a-ponto com fila de erros (DLQ).',
        icon: 'waves',
        conceptId: 'queues-vs-streams',
        critique:
          'As filas asseguram o transporte fiável e DLQ, mas precisam da Saga para gerir lógica de compensação.',
      },
      {
        id: 'card-2pc-wrong',
        label: 'Two-Phase Commit (2PC) Global',
        category: 'Anti-Padrão',
        oneLiner: 'Bloqueia tabelas em 5 bancos/sistemas até todos confirmarem.',
        icon: 'lock',
        conceptId: 'acid-base-cap',
        isDistractor: true,
        critique:
          'Anti-padrão em sistemas distribuídos! Locks distribuídos (2PC) destroem a latência e travam o banco inteiro.',
      },
      {
        id: 'card-cms-wrong',
        label: 'CMS / Portal de Conteúdos',
        category: 'Web',
        oneLiner: 'Gestão de páginas editoriais e campanhas web.',
        icon: 'blocks',
        conceptId: 'cms-dxp',
        isDistractor: true,
        critique:
          'Um CMS gere conteúdos editoriais, não processa transações financeiras nem liquidação SEPA.',
      },
      {
        id: 'card-dw-wrong',
        label: 'Data Warehouse OLAP',
        category: 'Analytics',
        oneLiner: 'Armazém analítico para relatórios históricos.',
        icon: 'bar-chart',
        conceptId: 'data-warehouse',
        isDistractor: true,
        critique:
          'Um Data Warehouse serve para análise histórica, nunca para executar transações financeiras em tempo real.',
      },
    ],
    linkedBlueprintId: 'bp-realtime-payments-antifraud',
    linkedConceptIds: ['payment-rails-openbanking', 'resilience-circuit-breaker', 'saga-outbox-dlq', 'queues-vs-streams'],
  },

  {
    id: 'ch-rag-private-docs',
    code: 'PAR-05',
    title: 'Assistente IA sobre Documentos Internos sem Alucinações',
    sector: 'IA Empresarial',
    difficulty: 'Intermédio',
    estimatedTime: '2 min',
    premise:
      'Queres que os colaboradores façam perguntas a 50.000 normativos internos e contratos em PDF. O modelo tem de responder citando a fonte exata, respeitar permissões (quem não pode ver RH não vê documentos de RH) e nunca treinar modelos públicos com dados do banco.',
    constraints: [
      'Citações verificáveis e zero alucinações',
      'Controlo de acessos por utilizador (RBAC)',
      'Privacidade total dos documentos internos',
    ],
    startAnchor: {
      title: 'Pergunta do Colaborador',
      subtitle: 'Identidade SSO / Entra ID',
      icon: 'users',
      paradigm: 'Canal',
    },
    endAnchor: {
      title: 'Resposta Fundamentada',
      subtitle: 'Com citação da página/normativo',
      icon: 'check-circle',
      paradigm: 'Cloud',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Pesquisa Semântica Privada',
        requirement: 'Encontra os excertos exatos dos PDFs filtrados pelas permissões do utilizador.',
        correctCardId: 'card-rag',
        hint: 'Usa embeddings e uma Base de Dados Vetorial com filtro de metadados ACL.',
        successNote:
          'Correto! RAG + Vector DB recuperam apenas os excertos autorizados para injetar no contexto do LLM.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Motor de Raciocínio Privado',
        requirement: 'Sintetiza a resposta usando um modelo alojado em VPC privada (sem treino externo).',
        correctCardId: 'card-llm-priv',
        hint: 'Modelo open-weight alojado internamente ou API empresarial com contrato zero-retention.',
        successNote:
          'Exato! Um modelo privado/empresarial garante que nenhum dado confidencial sai do perímetro nem treina modelos públicos.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Validação de Segurança & PII',
        requirement: 'Confirma que a resposta não expõe dados sensíveis nem cede a Prompt Injection.',
        correctCardId: 'card-armor-rag',
        hint: 'Camada de guardrails que audita entrada e saída antes de mostrar ao utilizador.',
        successNote:
          'Perfeito! Guardrails + auditoria garantem conformidade regulamentar (AI Act / DORA).',
      },
    ],
    linkDecision: {
      afterSlotIndex: 0,
      question: 'Porque deves usar RAG em vez de fazer Fine-Tuning do LLM cada vez que muda um normativo?',
      options: [
        {
          id: 'lnk-rag-why',
          label: 'RAG atualiza em minutos, cita fontes e aplica RBAC',
          isCorrect: true,
          feedback:
            'Exato! Fine-tuning é caro, demorado, não permite apagar/restringir documentos por utilizador e continua a alucinar.',
        },
        {
          id: 'lnk-ft-why',
          label: 'Fine-Tuning diário em todos os PDFs da empresa',
          isCorrect: false,
          feedback:
            'Anti-padrão caríssimo! Um modelo fine-tuned mistura permissões de RH com toda a empresa e fica obsoleto no dia seguinte.',
        },
        {
          id: 'lnk-paste',
          label: 'Colar os 50.000 PDFs inteiros em cada prompt',
          isCorrect: false,
          feedback:
            'Tecnicamente impossível e financeiramente ruinoso — excede qualquer janela de contexto e custa fortunas por pergunta.',
        },
      ],
    },
    deck: [
      {
        id: 'card-rag',
        label: 'RAG & Base de Dados Vetorial',
        category: 'Recuperação IA',
        oneLiner: 'Pesquisa semântica por embeddings com filtros de permissão.',
        icon: 'brain',
        conceptId: 'rag-vector-db',
        critique:
          'O RAG encontra os excertos relevantes dos documentos antes de os passar ao modelo LLM.',
      },
      {
        id: 'card-llm-priv',
        label: 'LLM Privado / Open-Weight',
        category: 'Modelo IA',
        oneLiner: 'Inferência isolada (Llama/Mistral ou Vertex/Azure privado).',
        icon: 'cpu',
        conceptId: 'open-source-vs-proprietary-ai',
        critique:
          'O LLM privado gera a resposta em linguagem natural com base nos excertos devolvidos pelo RAG.',
      },
      {
        id: 'card-armor-rag',
        label: 'Model Armor & Auditoria',
        category: 'Governação IA',
        oneLiner: 'Valida segurança, bloqueia fugas PII e regista logs.',
        icon: 'shield-alert',
        conceptId: 'model-armor',
        critique:
          'Os guardrails validam segurança e conformidade, mas não armazenam nem pesquisam documentos.',
      },
      {
        id: 'card-public-chat',
        label: 'ChatGPT Gratuito (Conta Pessoal)',
        category: 'Shadow AI',
        oneLiner: 'Envio direto de PDFs confidenciais para portal público.',
        icon: 'shield-alert',
        conceptId: 'pii-compliance',
        isDistractor: true,
        critique:
          'Violação grave de RGPD e confidencialidade bancária — risco imediato de fuga de propriedade intelectual.',
      },
      {
        id: 'card-cdn-wrong',
        label: 'CDN Pública (Cloudflare Cache)',
        category: 'Edge',
        oneLiner: 'Replica conteúdos estáticos públicos perto dos utilizadores.',
        icon: 'globe',
        conceptId: 'cdn-edge',
        isDistractor: true,
        critique:
          'Nunca faças cache de respostas privadas de documentos internos numa CDN pública!',
      },
      {
        id: 'card-sql-like',
        label: 'Pesquisa SQL LIKE "%palavra%"',
        category: 'BD Clássica',
        oneLiner: 'Procura exata de texto sem compreensão de sinónimos.',
        icon: 'database',
        conceptId: 'sql-language',
        isDistractor: true,
        critique:
          'SQL LIKE não entende significado nem sinónimos ("rescisão" vs "cancelamento de contrato") e é lento em PDFs.',
      },
    ],
    linkedBlueprintId: 'uc-enterprise-ai-agents',
    linkedConceptIds: ['rag-vector-db', 'open-source-vs-proprietary-ai', 'model-armor', 'pii-compliance'],
  },

  {
    id: 'ch-ransomware-worm',
    code: 'PAR-06',
    title: 'Sobrevivência Total a Ransomware (Regra 3-2-1-1-0)',
    sector: 'Resiliência & DORA',
    difficulty: 'Avançado',
    estimatedTime: '2 min',
    premise:
      'Um atacante comprometeu as credenciais de Administrador de Domínio (Active Directory), cifrou toda a Produção e tentou apagar os snapshots no Disaster Recovery. Desenha a cadeia de sobrevivência que garante recuperação limpa e auditável.',
    constraints: [
      'Impossível de apagar mesmo com conta Admin',
      'Isolamento de rede e identidade (Air-Gap)',
      'Validação forense antes de religar à rede',
    ],
    startAnchor: {
      title: 'Produção Comprometida',
      subtitle: 'Atacante com acesso Admin',
      icon: 'shield-alert',
      paradigm: 'Híbrido',
    },
    endAnchor: {
      title: 'Retoma Segura',
      subtitle: 'Dados íntegros e sem malware',
      icon: 'shield',
      paradigm: 'Cloud',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Deteção & Contenção',
        requirement: 'Identifica a intrusão lateral e isola segmentos comprometidos em minutos.',
        correctCardId: 'card-siem',
        hint: 'O centro nervoso que correlaciona alertas de segurança 24/7.',
        successNote:
          'Correto! O SIEM / SOC deteta comportamento anómalo (ex: cifra em massa) e dispara a contenção Zero Trust.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Cofre Inapagável',
        requirement: 'Guarda cópias imutáveis (WORM) numa conta isolada que nem o Admin consegue destruir.',
        correctCardId: 'card-worm',
        hint: 'Write-Once-Read-Many com Object Lock e identidade separada (Air-Gap).',
        successNote:
          'Essencial! O Cofre WORM Air-Gapped impede que o atacante apague os backups mesmo com privilégios de produção.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Identidade & Chaves Limpas',
        requirement: 'Roda todas as chaves de cifra e certificados antes de repor os serviços no Clean Room.',
        correctCardId: 'card-vault',
        hint: 'Gestão centralizada de segredos e chaves criptográficas (HSM/KMS).',
        successNote:
          'Excelente! Sem rodar segredos/chaves no KMS/Vault e validar num Clean Room, o atacante volta a entrar no minuto seguinte.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 1,
      question: 'Como deve ser feita a replicação para o Cofre Imutável para impedir que o ransomware chegue lá?',
      options: [
        {
          id: 'lnk-pull',
          label: 'Pull isolado (Cofre puxa dados; sem credenciais na Produção)',
          isCorrect: true,
          feedback:
            'Correto! A Produção nunca tem permissões de escrita/apagamento no Cofre — é o Cofre isolado que puxa os dados.',
        },
        {
          id: 'lnk-smb',
          label: 'Disco de rede partilhado (SMB/NFS) montado nos servidores',
          isCorrect: false,
          feedback:
            'Catástrofe garantida: qualquer ransomware cifra instantaneamente todos os discos partilhados montados!',
        },
        {
          id: 'lnk-sync',
          label: 'Replicação síncrona ativa-ativa apenas',
          isCorrect: false,
          feedback:
            'Replicação síncrona replica também a cifra do ransomware em milissegundos para o site secundário!',
        },
      ],
    },
    deck: [
      {
        id: 'card-siem',
        label: 'SIEM / SOC + Zero Trust',
        category: 'Deteção',
        oneLiner: 'Monitoriza intrusões 24/7 e contém movimentos laterais.',
        icon: 'eye',
        conceptId: 'siem-soc',
        critique:
          'O SIEM/SOC deteta e contém o ataque, mas não garante a preservação imutável dos backups.',
      },
      {
        id: 'card-worm',
        label: 'Cofre WORM Air-Gapped',
        category: 'Cyber Recovery',
        oneLiner: 'Backups imutáveis (Object Lock) + recuperação em Clean Room.',
        icon: 'lock',
        conceptId: 'cyber-recovery-ransomware',
        critique:
          'O Cofre WORM é o coração da sobrevivência dos dados — tem de ficar isolado da Produção.',
      },
      {
        id: 'card-vault',
        label: 'KMS / Vault (Rotação de Chaves)',
        category: 'Segredos',
        oneLiner: 'Revoga credenciais comprometidas e gera novas chaves.',
        icon: 'key',
        conceptId: 'secrets-kms-vault',
        critique:
          'O KMS/Vault assegura novas chaves e segredos limpos na fase de reconstrução.',
      },
      {
        id: 'card-raid-wrong',
        label: 'RAID de Discos Locais',
        category: 'Hardware',
        oneLiner: 'Protege apenas contra falha física de um disco SSD.',
        icon: 'hard-drive',
        conceptId: 'ram-storage-ssd',
        isDistractor: true,
        critique:
          'Mito perigoso: RAID não é backup! Se o ransomware cifrar um ficheiro, o RAID cifra-o em todos os discos ao mesmo tempo.',
      },
      {
        id: 'card-lb-wrong',
        label: 'Load Balancer HTTP',
        category: 'Rede',
        oneLiner: 'Distribui pedidos web por vários servidores.',
        icon: 'network',
        conceptId: 'load-balancer',
        isDistractor: true,
        critique:
          'Um Load Balancer serve para distribuir tráfego, não para deteção forense nem recuperação de ransomware.',
      },
      {
        id: 'card-cdp-wrong',
        label: 'CDP de Marketing',
        category: 'Negócio',
        oneLiner: 'Perfis unificados de clientes para campanhas.',
        icon: 'users',
        conceptId: 'cdp',
        isDistractor: true,
        critique:
          'A CDP é uma ferramenta comercial/marketing, completamente alheia a Cyber Recovery.',
      },
    ],
    linkedBlueprintId: 'bp-cyber-recovery-ransomware',
    linkedConceptIds: ['cyber-recovery-ransomware', 'siem-soc', 'zero-trust', 'secrets-kms-vault', 'dora-nis2-bcbs239'],
  },

  {
    id: 'ch-highscale-ecommerce',
    code: 'PAR-07',
    title: 'App & E-Commerce preparados para Picos de 20× (Black Friday)',
    sector: 'Retalho & Escala',
    difficulty: 'Fundamental',
    estimatedTime: '2 min',
    premise:
      'A loja web e mobile recebe 500 utilizadores/minuto num dia normal, mas às 00h da Black Friday dispara para 12.000 utilizadores/minuto a consultar o catálogo e finalizar compras. Precisas de absorver o pico sem derrubar a base de dados PostgreSQL.',
    constraints: [
      'Imagens e páginas servidas em < 50ms globalmente',
      'Catálogo lido da memória sem bater na BD',
      'Tráfego distribuído por múltiplas instâncias',
    ],
    startAnchor: {
      title: '12.000 Utilizadores/min',
      subtitle: 'Web + App iOS/Android',
      icon: 'smartphone',
      paradigm: 'Canal',
    },
    endAnchor: {
      title: 'PostgreSQL (Orders)',
      subtitle: 'Escritas transacionais ACID',
      icon: 'database',
      paradigm: 'Cloud',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Aceleração na Periferia',
        requirement: 'Entrega imagens, CSS e páginas estáticas a partir de servidores perto do utilizador.',
        correctCardId: 'card-cdn',
        hint: 'Retira 80% do tráfego estático antes sequer de chegar ao teu datacenter/Cloud.',
        successNote:
          'Correto! A CDN absorve todo o tráfego de imagens e assets na periferia (Edge) com latência mínima.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Distribuição de Carga',
        requirement: 'Reparte os pedidos de API pelas várias réplicas saudáveis da aplicação.',
        correctCardId: 'card-lb',
        hint: 'Monitoriza health-checks e distribui pedidos horizontalmente.',
        successNote:
          'Exato! O Load Balancer distribui a carga de forma uniforme e retira automaticamente instâncias em falha.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Cache em Memória RAM',
        requirement: 'Responde a milhões de leituras de catálogo/preços em sub-milissegundos.',
        correctCardId: 'card-redis',
        hint: 'Base de dados chave-valor em RAM (Cache-Aside) antes de tocar no PostgreSQL.',
        successNote:
          'Perfeito! Redis evita que 95% das leituras do catálogo cheguem ao PostgreSQL, preservando a BD para os pagamentos.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 2,
      question: 'E para processar a emissão de faturas e emails de confirmação sem atrasar o checkout?',
      options: [
        {
          id: 'lnk-async-q',
          label: 'Fila Assíncrona (SQS / RabbitMQ) em background',
          isCorrect: true,
          feedback:
            'Correto! O cliente recebe confirmação instantânea e os workers geram faturas e emails ao seu ritmo sem perder pedidos.',
        },
        {
          id: 'lnk-sync-pdf',
          label: 'Gerar PDF e enviar SMTP de forma síncrona no checkout',
          isCorrect: false,
          feedback:
            'Anti-padrão clássico: se o servidor de email abrandar, o checkout fica bloqueado e perdes vendas.',
        },
        {
          id: 'lnk-vertical',
          label: 'Reiniciar a BD para aumentar CPU durante o pico',
          isCorrect: false,
          feedback:
            'Reiniciar a base de dados à meia-noite da Black Friday causa downtime imediato no momento mais caro do ano.',
        },
      ],
    },
    deck: [
      {
        id: 'card-cdn',
        label: 'CDN / Edge Cache',
        category: 'Periferia',
        oneLiner: 'Serve imagens e conteúdos estáticos globalmente na borda.',
        icon: 'globe',
        conceptId: 'cdn-edge',
        critique:
          'A CDN atua na periferia antes do Load Balancer e dos servidores de aplicação.',
      },
      {
        id: 'card-lb',
        label: 'Load Balancer (L7)',
        category: 'Rede',
        oneLiner: 'Equilibra pedidos pelas múltiplas instâncias da aplicação.',
        icon: 'network',
        conceptId: 'load-balancer',
        critique:
          'O Load Balancer distribui o tráfego pelas instâncias de compute — não armazena cache de dados de catálogo.',
      },
      {
        id: 'card-redis',
        label: 'Cache em Memória (Redis)',
        category: 'Performance',
        oneLiner: 'Leituras de catálogo e sessões em < 1ms a partir da RAM.',
        icon: 'zap',
        conceptId: 'key-value-cache',
        critique:
          'Redis protege a base de dados com cache em RAM, ficando entre a aplicação e o PostgreSQL.',
      },
      {
        id: 'card-mainframe-wrong',
        label: 'Mainframe Batch',
        category: 'Legacy',
        oneLiner: 'Processamento batch centralizado de elevado custo por MIPS.',
        icon: 'server',
        conceptId: 'mainframe',
        isDistractor: true,
        critique:
          'Não faz sentido colocar um Mainframe na frente de um catálogo web elástico de E-Commerce.',
      },
      {
        id: 'card-mft-wrong2',
        label: 'Transferência SFTP/EDI',
        category: 'Ficheiros',
        oneLiner: 'Troca assíncrona de ficheiros B2B entre parceiros.',
        icon: 'file-json',
        conceptId: 'mft-edi-file-integration',
        isDistractor: true,
        critique:
          'SFTP/EDI serve para ficheiros B2B, não para acelerar pedidos HTTP de clientes num e-commerce.',
      },
      {
        id: 'card-siem-wrong',
        label: 'SIEM de Auditoria',
        category: 'Segurança',
        oneLiner: 'Recolha de logs de segurança para equipa SOC.',
        icon: 'eye',
        conceptId: 'siem-soc',
        isDistractor: true,
        critique:
          'O SIEM monitoriza alertas de segurança em paralelo, mas não distribui carga nem acelera o catálogo.',
      },
    ],
    linkedBlueprintId: 'bp-highscale-ecommerce-saas',
    linkedConceptIds: ['cdn-edge', 'load-balancer', 'key-value-cache', 'postgresql', 'queues-vs-streams'],
  },

  {
    id: 'ch-b2b-mft-edi',
    code: 'PAR-08',
    title: 'Integração B2B de Ficheiros Fiscais & Faturas (MFT/EDI)',
    sector: 'Integração B2B & ERP',
    difficulty: 'Intermédio',
    estimatedTime: '2 min',
    premise:
      'Dezenas de fornecedores e a Autoridade Tributária trocam diariamente ficheiros SAF-T, faturas EDIFACT e mapas de cobrança com o teu ERP (SAP). Precisas de receção cifrada, validação anti-duplicados e visibilidade total de erros antes de injetar no ERP.',
    constraints: [
      'Ficheiros cifrados em trânsito e conteúdo (PGP)',
      'Zero ingestão de ficheiros duplicados (SHA-256)',
      'Rastreabilidade auditável de ponta a ponta',
    ],
    startAnchor: {
      title: 'Parceiros Externos / AT',
      subtitle: 'Faturas EDIFACT & SAF-T',
      icon: 'building',
      paradigm: 'Híbrido',
    },
    endAnchor: {
      title: 'ERP Corporativo (SAP)',
      subtitle: 'Contabilidade & Faturação',
      icon: 'briefcase',
      paradigm: 'On-Prem',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Receção Segura B2B',
        requirement: 'Recebe ficheiros via SFTP/AS2 com recibo criptográfico e decifra PGP.',
        correctCardId: 'card-mft',
        hint: 'Plataforma gerida de transferência de ficheiros corporativos (MFT).',
        successNote:
          'Correto! Uma plataforma MFT/EDI gere chaves SFTP/AS2, recibos de entrega e auditoria regulatória.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Orquestração & Validação',
        requirement: 'Verifica hash SHA-256 anti-duplicados, valida esquema XML/CSV e transforma.',
        correctCardId: 'card-orch',
        hint: 'Motor de pipelines (Airflow/dbt ou ETL) com testes de qualidade antes de carregar.',
        successNote:
          'Exato! A camada de orquestração valida formato, integridade e rejeita ficheiros corrompidos antes de tocar no ERP.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Entrada Limpa no ERP',
        requirement: 'Mapeia para os contratos padronizados do SAP sem código customizado frágil.',
        correctCardId: 'card-ipaas-b2b',
        hint: 'Conector API-Led / iPaaS que isola o ERP (Clean Core) das variações dos parceiros.',
        successNote:
          'Perfeito! Um iPaaS / camada de integração protege o ERP (Clean Core) e trata retentativas controladas.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 1,
      question: 'O que deve acontecer se um fornecedor enviar um ficheiro corrompido com 3 linhas inválidas?',
      options: [
        {
          id: 'lnk-quarantine',
          label: 'Quarentena + Alerta de Observabilidade (sem poluir o ERP)',
          isCorrect: true,
          feedback:
            'Correto! Isolar em quarentena/DLQ com alerta imediato evita lançamentos contabilísticos corrompidos no SAP.',
        },
        {
          id: 'lnk-ignore',
          label: 'Ignorar as linhas com erro silenciosamente e avançar',
          isCorrect: false,
          feedback:
            'Grave em finanças: gera descasamento contabilístico e falhas de auditoria fiscal.',
        },
        {
          id: 'lnk-email',
          label: 'Enviar o ficheiro completo por anexo de email ao SAP',
          isCorrect: false,
          feedback:
            'Inseguro, sem rastreabilidade nem automação fiável.',
        },
      ],
    },
    deck: [
      {
        id: 'card-mft',
        label: 'MFT / EDI (SFTP · AS2 · PGP)',
        category: 'Integração B2B',
        oneLiner: 'Receção segura, recibos assinados e gestão de ficheiros.',
        icon: 'file-json',
        conceptId: 'mft-edi-file-integration',
        critique:
          'O MFT/EDI trata a receção segura e troca de ficheiros na fronteira com parceiros externos.',
      },
      {
        id: 'card-orch',
        label: 'Orquestração & Validação (ETL)',
        category: 'Pipelines',
        oneLiner: 'Valida esquema, SHA-256 anti-duplicados e transforma dados.',
        icon: 'workflow',
        conceptId: 'data-orchestration-airflow-dbt',
        critique:
          'A orquestração valida e transforma os ficheiros recebidos antes de os entregar ao destino.',
      },
      {
        id: 'card-ipaas-b2b',
        label: 'iPaaS / API-Led Connectors',
        category: 'Integração',
        oneLiner: 'Conecta e mapeia contratos para o ERP mantendo Clean Core.',
        icon: 'webhook',
        conceptId: 'ipaas-api-led',
        critique:
          'O iPaaS integra de forma governada no ERP final, abstraindo protocolos e retries.',
      },
      {
        id: 'card-graphql-wrong',
        label: 'GraphQL Federation',
        category: 'APIs Frontend',
        oneLiner: 'Agregação de queries flexíveis para apps móveis/web.',
        icon: 'git-merge',
        conceptId: 'graphql-webhooks',
        isDistractor: true,
        critique:
          'GraphQL é excelente para UIs e apps digitais, não para ingerir ficheiros batch SAF-T/EDIFACT de 500 MB.',
      },
      {
        id: 'card-gpu-wrong',
        label: 'Cluster de GPUs (AI)',
        category: 'Hardware IA',
        oneLiner: 'Aceleração matricial para treino e inferência de LLMs.',
        icon: 'cpu',
        conceptId: 'gpu-tpu-ai-chips',
        isDistractor: true,
        critique:
          'Não precisas de GPUs caríssimas para validar XML/EDIFACT determinístico e carregar faturas num ERP.',
      },
      {
        id: 'card-appstore-wrong',
        label: 'App Store / Google Play',
        category: 'Mobile',
        oneLiner: 'Distribuição de aplicações móveis para consumidores.',
        icon: 'smartphone',
        conceptId: 'app-stores-ios-android',
        isDistractor: true,
        critique:
          'Lojas de apps mobile não têm qualquer relação com integração B2B de ficheiros fiscais.',
      },
    ],
    linkedBlueprintId: 'bp-file-batch-mft-edi',
    linkedConceptIds: ['mft-edi-file-integration', 'data-orchestration-airflow-dbt', 'ipaas-api-led', 'erp'],
  },

  {
    id: 'ch-data-governance-edl-adl',
    code: 'PAR-09',
    title: 'Governação de Dados Ponta a Ponta (EDL → Catálogo → ADL)',
    sector: 'Dados, Banca & Compliance',
    difficulty: 'Intermédio',
    estimatedTime: '2 min',
    premise:
      'O regulador bancário (BCBS 239) exige saber exatamente de onde veio cada número num relatório de risco de crédito. Tens 15 sistemas fonte com formatos diferentes e equipas de BI/ML a criar tabelas duplicadas sem controlo.',
    constraints: [
      'Fonte única de verdade curada (Golden Record)',
      'Linhagem (Lineage) rastreável do relatório até à origem',
      'Separação entre camada curada (EDL) e consumo (ADL)',
    ],
    startAnchor: {
      title: '15 Sistemas Fonte',
      subtitle: 'Core, Cartões, Crédito, CRM',
      icon: 'database',
      paradigm: 'Híbrido',
    },
    endAnchor: {
      title: 'Relatórios BCE & Modelos ML',
      subtitle: 'Auditáveis e reproduzíveis',
      icon: 'bar-chart',
      paradigm: 'Cloud',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Repositório Empresarial Curado',
        requirement: 'Consolida, limpa e harmoniza os dados históricos de toda a organização.',
        correctCardId: 'card-edl',
        hint: 'A camada "Enterprise" central que estabelece a verdade corporativa governada.',
        successNote:
          'Correto! A EDL (Enterprise Data Layer) centraliza dados limpos, históricos e padronizados de toda a empresa.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Rastreabilidade & Qualidade',
        requirement: 'Mapeia linhagem coluna-a-coluna, donos de dados e etiquetas PII automaticamente.',
        correctCardId: 'card-catalog',
        hint: 'Sem este componente não consegues provar ao regulador de onde veio o indicador.',
        successNote:
          'Exato! O Catálogo & Data Lineage documenta a origem, transformações, qualidade e dono de cada dado (BCBS 239).',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Camada de Consumo Analítico',
        requirement: 'Expõe Data Marts e features otimizadas para BI executivo e Machine Learning.',
        correctCardId: 'card-adl-good',
        hint: 'A camada "Analytical" pronta para consumo rápido por analistas e cientistas de dados.',
        successNote:
          'Perfeito! A ADL entrega modelos dimensionais e datasets prontos para BI e ML sem cada equipa reinventar métricas.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 0,
      question: 'Como deves transformar e testar os dados entre a zona Raw, a EDL e a ADL?',
      options: [
        {
          id: 'lnk-dbt',
          label: 'Transformações versionadas em Git (dbt / Dataform + testes)',
          isCorrect: true,
          feedback:
            'Correto! Código SQL versionado com testes automáticos (não nulos, unicidade, integridade) e lineage automático.',
        },
        {
          id: 'lnk-manual-sql',
          label: 'Queries SQL manuais corridas localmente no portátil do analista',
          isCorrect: false,
          feedback:
            'Destrói a auditabilidade BCBS 239 — ninguém sabe que filtros foram usados ontem ou há 6 meses.',
        },
        {
          id: 'lnk-nosql-dump',
          label: 'Copiar tudo sem esquema nem validação diretamente para o BI',
          isCorrect: false,
          feedback:
            'Cria um "Data Swamp" (pântano de dados) com números contraditórios entre departamentos.',
        },
      ],
    },
    deck: [
      {
        id: 'card-edl',
        label: 'EDL (Enterprise Data Layer)',
        category: 'Camada Central',
        oneLiner: 'Verdade empresarial limpa, histórica e normalizada.',
        icon: 'layers',
        conceptId: 'edl',
        critique:
          'A EDL é a fundação empresarial curada, antes da exposição analítica na ADL.',
      },
      {
        id: 'card-catalog',
        label: 'Catálogo de Dados & Lineage',
        category: 'Governação',
        oneLiner: 'Linhagem fim-a-fim, glossário de negócio e etiquetas PII.',
        icon: 'book-open',
        conceptId: 'data-catalog-lineage',
        critique:
          'O Catálogo & Lineage governa e rastreia os dados entre a EDL e o consumo.',
      },
      {
        id: 'card-adl-good',
        label: 'ADL (Analytical Data Layer)',
        category: 'Consumo BI/ML',
        oneLiner: 'Data Marts e agregações prontas para BI e Ciência de Dados.',
        icon: 'bar-chart',
        conceptId: 'adl',
        critique:
          'A ADL é a camada final de consumo analítico — alimenta-se da EDL governada.',
      },
      {
        id: 'card-odl-wrong',
        label: 'ODL (Operational Data Layer)',
        category: 'Operacional',
        oneLiner: 'Réplica rápida para APIs mobile e canais 24/7.',
        icon: 'zap',
        conceptId: 'odl',
        isDistractor: true,
        critique:
          'Atenção à diferença! A ODL serve APIs operacionais em tempo real; relatórios históricos regulatórios vivem em EDL → ADL.',
      },
      {
        id: 'card-waf-wrong',
        label: 'WAF Perimetral',
        category: 'Segurança Web',
        oneLiner: 'Filtra tráfego HTTP da Internet pública.',
        icon: 'shield',
        conceptId: 'firewall-waf',
        isDistractor: true,
        critique:
          'Um WAF protege portais web públicos, não resolve linhagem nem governação de dados analíticos.',
      },
      {
        id: 'card-mesh-wrong',
        label: 'Service Mesh (Istio)',
        category: 'Microserviços',
        oneLiner: 'mTLS e encaminhamento de rede entre pods Kubernetes.',
        icon: 'network',
        conceptId: 'service-mesh-istio',
        isDistractor: true,
        critique:
          'Service Mesh gere tráfego de rede entre microserviços — não substitui EDL, Catálogo ou ADL.',
      },
    ],
    linkedBlueprintId: 'uc-data-layers-governance',
    linkedConceptIds: ['edl', 'data-catalog-lineage', 'adl', 'data-governance', 'dora-nis2-bcbs239'],
  },

  {
    id: 'ch-strangler-monolith',
    code: 'PAR-10',
    title: 'Modernizar um Monólito Legacy sem Parar o Negócio',
    sector: 'Modernização & Cloud',
    difficulty: 'Avançado',
    estimatedTime: '2 min',
    premise:
      'Tens um monólito Java/Oracle com 15 anos que demora 3 meses a lançar qualquer alteração. O conselho proibiu um "Big Bang Rewrite" por risco de paragem. Desenha a estratégia gradual (Strangler Fig) para extrair novos domínios com segurança.',
    constraints: [
      'Zero paragem (migração módulo a módulo)',
      'Clientes não podem sentir a mudança de backend',
      'Deploys independentes em minutos via automação',
    ],
    startAnchor: {
      title: 'Canais Web & Parceiros',
      subtitle: 'Tráfego em produção 24/7',
      icon: 'globe',
      paradigm: 'Canal',
    },
    endAnchor: {
      title: 'Monólito Legacy + Novos Serviços',
      subtitle: 'Coexistência controlada',
      icon: 'layers',
      paradigm: 'Híbrido',
    },
    slots: [
      {
        id: 's1',
        stepNumber: 1,
        roleLabel: '1. Fachada de Encaminhamento',
        requirement: 'Interceta 100% dos pedidos e redireciona gradualmente cada rota para o novo serviço.',
        correctCardId: 'card-gw-strang',
        hint: 'A peça essencial do padrão Strangler Fig que permite migrar rota a rota sem alterar clientes.',
        successNote:
          'Correto! O API Gateway / BFF permite desviar 5% → 50% → 100% do tráfego de cada domínio sem o cliente notar.',
      },
      {
        id: 's2',
        stepNumber: 2,
        roleLabel: '2. Domínios Extraídos',
        requirement: 'Implementa cada novo domínio de negócio (ex: Pagamentos) com a sua própria BD.',
        correctCardId: 'card-ms',
        hint: 'Serviços pequenos e autónomos desenhados por fronteiras de negócio (DDD).',
        successNote:
          'Exato! Microserviços por domínio (DDD) eliminam o acoplamento e permitem equipas independentes.',
      },
      {
        id: 's3',
        stepNumber: 3,
        roleLabel: '3. Entrega Contínua Segura',
        requirement: 'Compila, testa automaticamente e lança cada novo serviço em minutos sem passos manuais.',
        correctCardId: 'card-cicd',
        hint: 'Automação de pipelines + GitOps para sair do ciclo de 3 meses para deploys diários.',
        successNote:
          'Perfeito! CI/CD + GitOps garantem entregas frequentes, testes automatizados e rollback em segundos.',
      },
    ],
    linkDecision: {
      afterSlotIndex: 1,
      question: 'Como sincronizas os dados entre o Monólito Oracle antigo e o novo Microserviço durante a coexistência?',
      options: [
        {
          id: 'lnk-cdc-sync',
          label: 'CDC / Eventos de Domínio (cada serviço tem a sua BD)',
          isCorrect: true,
          feedback:
            'Correto! Eventos/CDC mantêm ambos os lados consistentes sem acoplar o novo serviço às tabelas antigas do Oracle.',
        },
        {
          id: 'lnk-shared-db',
          label: 'Ambos escrevem diretamente nas mesmas tabelas do Oracle',
          isCorrect: false,
          feedback:
            'Anti-padrão "Monólito Distribuído": ficas com o pior dos dois mundos — complexidade de microserviços com o acoplamento do monólito!',
        },
        {
          id: 'lnk-freeze',
          label: 'Congelar o negócio 6 meses enquanto se migra tudo',
          isCorrect: false,
          feedback:
            'Viola diretamente a premissa do negócio e o objetivo do padrão Strangler Fig.',
        },
      ],
    },
    deck: [
      {
        id: 'card-gw-strang',
        label: 'API Gateway / Fachada BFF',
        category: 'Strangler Fig',
        oneLiner: 'Encaminha rotas gradualmente entre Legacy e novos serviços.',
        icon: 'router',
        conceptId: 'soa-esb-bff-ddd',
        critique:
          'O API Gateway / Fachada é a primeira camada que interceta o tráfego dos canais.',
      },
      {
        id: 'card-ms',
        label: 'Microserviços por Domínio (DDD)',
        category: 'Arquitetura',
        oneLiner: 'Serviços autónomos com base de dados própria por domínio.',
        icon: 'boxes',
        conceptId: 'microservices',
        critique:
          'Os microserviços são os novos módulos extraídos atrás do Gateway.',
      },
      {
        id: 'card-cicd',
        label: 'Pipelines CI/CD & GitOps',
        category: 'Entrega',
        oneLiner: 'Testes automáticos e deploy contínuo com rollback rápido.',
        icon: 'rocket',
        conceptId: 'cicd-devops',
        critique:
          'CI/CD automatiza o ciclo de entrega dos novos serviços, resolvendo o bloqueio dos 3 meses.',
      },
      {
        id: 'card-esb-wrong',
        label: 'ESB Central Monolítico',
        category: 'Legacy',
        oneLiner: 'Concentra toda a lógica de negócio num único barramento pesado.',
        icon: 'server',
        conceptId: 'soa-esb-bff-ddd',
        isDistractor: true,
        critique:
          'Armadilha! Substituir um monólito por um ESB central cheio de lógica apenas move o gargalo para outro sítio.',
      },
      {
        id: 'card-pki-wrong',
        label: 'PKI / Certificados X.509',
        category: 'Criptografia',
        oneLiner: 'Emissão e renovação automática de certificados TLS.',
        icon: 'key',
        conceptId: 'pki-certificates-workload-id',
        isDistractor: true,
        critique:
          'PKI é boa prática de segurança, mas não resolve a decomposição arquitetural de um monólito.',
      },
      {
        id: 'card-bi-wrong2',
        label: 'Dashboard de BI',
        category: 'Analytics',
        oneLiner: 'Relatórios executivos sobre vendas e KPIs.',
        icon: 'bar-chart',
        conceptId: 'bi-analytics-tools',
        isDistractor: true,
        critique:
          'BI não faz parte do padrão arquitetural de modernização Strangler Fig.',
      },
    ],
    linkedBlueprintId: 'bp-strangler-fig-monolith',
    linkedConceptIds: ['soa-esb-bff-ddd', 'microservices', 'cicd-devops', 'api-gateway', 'cdc'],
  },
  ...EXTRA_ARCHITECTURE_CHALLENGES,
];
