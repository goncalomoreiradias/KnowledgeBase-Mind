import type {
  Concept,
  ConceptDeepQuestion,
  ConceptFailureMode,
  ConceptMetric,
} from '../types/schema';

export interface ConceptProductionEnrichment {
  failureModes?: ConceptFailureMode[];
  deepQuestions?: ConceptDeepQuestion[];
  productionMetrics?: ConceptMetric[];
}

/**
 * Production survival notes (Failure Modes, Seniority-tagged Q&A, real-world latency/scale metrics)
 * enriching existing flagship IT concepts for Mid, Senior, and Staff engineers.
 */
export const PRODUCTION_ENRICHMENTS: Record<string, ConceptProductionEnrichment> = {
  kubernetes: {
    productionMetrics: [
      { label: 'Max Pods / Cluster (GKE/EKS)', value: '150k / 5k nós', note: 'Limite prático etcd/API' },
      { label: 'Startup Pod (imagem slim)', value: '2–8 seg', note: 'ImagePull + readiness' },
      { label: 'Overhead Control Plane', value: 'Gerido (GKE/AKS/EKS)', note: '~$73/mês por cluster' },
    ],
    failureModes: [
      {
        symptom: 'Pods entram em `CrashLoopBackOff` logo após deploy ou pico de tráfego.',
        rootCause: 'Erro de arranque/configuração (env/secret em falta), `OOMKilled (Exit 137)` ou `livenessProbe` demasiado agressiva.',
        mitigation: 'Correr `kubectl describe pod` e `kubectl logs --previous`; adicionar `startupProbe` e rever `limits.memory`.',
      },
      {
        symptom: 'Novos pods ficam presos em estado `Pending` durante picos.',
        rootCause: 'Nenhum nó satisfaz `requests.cpu`/`memory`, taints/affinity demasiado restritivos ou quota de IPs esgotada na subnet VPC.',
        mitigation: 'Verificar eventos do scheduler, validar CIDRs de pods e ativar Karpenter/Cluster Autoscaler.',
      },
    ],
    deepQuestions: [
      {
        question: 'Qual é a diferença real entre `requests` e `limits` em Kubernetes?',
        level: 'Júnior',
        answer:
          '`requests` é o recurso garantido que o scheduler usa para decidir em que nó colocar o pod. `limits` é o teto máximo no cgroup: ultrapassar `limits.memory` mata o pod (`OOMKilled`), enquanto ultrapassar `limits.cpu` aplica throttling (abrandamento).',
      },
      {
        question: 'Quando é que Kubernetes é over-engineering e deves preferir Cloud Run / ECS / PaaS?',
        level: 'Staff',
        answer:
          'Se tens menos de ~15–20 engenheiros sem equipa dedicada de Platform/SRE, operar clusters K8s (upgrades de versão a cada 4 meses, CNI, ingress, RBAC, cert-manager) consome 20%–30% da capacidade de engenharia sem retorno de negócio.',
      },
    ],
  },
  postgresql: {
    productionMetrics: [
      { label: 'Point Lookup Indexado', value: '0,5–2 ms', note: 'Em Shared Buffers (RAM)' },
      { label: 'Conexões diretas seguras', value: '100–300', note: 'Usa PgBouncer para >1.000 apps' },
      { label: 'Throughput escrita 1 nó', value: '10k–40k TPS', note: 'Limitado por WAL fsync' },
    ],
    failureModes: [
      {
        symptom: 'Erro `FATAL: sorry, too many clients already` em picos de autoscaling da API.',
        rootCause: 'Cada pod abre uma pool de 20 ligações; escalar para 50 pods pede 1.000 ligações diretas (cada processo Postgres consome ~5–10 MB RAM).',
        mitigation: 'Colocar **PgBouncer** em modo *Transaction Pooling* à frente do Postgres e limitar pool por pod.',
      },
      {
        symptom: 'Deploy de migração (`ALTER TABLE ADD COLUMN ... DEFAULT`) bloqueia a aplicação inteira.',
        rootCause: 'Em operações que exigem `ACCESS EXCLUSIVE LOCK`, uma query longa já em curso segura o lock e coloca todas as novas queries em fila atrás do `ALTER`.',
        mitigation: 'Definir sempre `SET lock_timeout = \'2s\'` nas migrações e usar `CREATE INDEX CONCURRENTLY`.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que `COUNT(*)` sem `WHERE` numa tabela de 50M linhas é lento em PostgreSQL?',
        level: 'Sénior',
        answer:
          'Por causa do MVCC: transações concorrentes veem versões diferentes da tabela, logo o Postgres não pode guardar um contador global único — precisa de varrer o índice ou a tabela para verificar visibilidade (*Visibility Map*). Para contagens aproximadas em dashboards usa `reltuples` de `pg_class`.',
      },
    ],
  },
  'event-streaming': {
    productionMetrics: [
      { label: 'Latência End-to-End Kafka', value: '5–25 ms', note: 'Append sequencial em disco + Zero-Copy' },
      { label: 'Throughput por Broker', value: '100k–1M msg/s', note: 'Com batching + compressão LZ4/Zstd' },
    ],
    failureModes: [
      {
        symptom: 'Consumer Lag cresce continuamente num tópico crítico enquanto 10 consumers estão ociosos.',
        rootCause: 'O tópico só tem 2 partições (o paralelismo máximo de um Consumer Group = nº de partições!) ou uma *Poison Pill* (mensagem malformada) está a fazer crash-loop infinito na mesma partição.',
        mitigation: 'Encaminhar mensagens com erro não-recuperável para **Dead-Letter Topic (DLQ)** e dimensionar partições à taxa de pico.',
      },
      {
        symptom: 'Mensagens duplicadas criam faturas ou transferências a dobrar após rebalanceamento.',
        rootCause: 'Consumer processou a mensagem e caiu ANTES de fazer commit do offset (*At-Least-Once* é a realidade normal de Kafka).',
        mitigation: 'Tornar todo o consumer **idempotente** (gravar `event_id` com `UNIQUE` na BD na mesma transação).',
      },
    ],
    deepQuestions: [
      {
        question: 'O que acontece se aumentares o número de partições de um tópico Kafka que depende de ordem por `customer_id`?',
        level: 'Staff',
        answer:
          'A função `murmur2(key) % numPartitions` passa a mapear o mesmo `customer_id` para uma partição DIFERENTE! Durante a transição, eventos novos desse cliente podem ser processados antes de eventos antigos ainda na partição anterior, quebrando a ordenação.',
      },
    ],
  },
  'api-gateway': {
    productionMetrics: [
      { label: 'Latência adicionada (P99)', value: '1–5 ms', note: 'Kong/Envoy/Apigee bem afinado' },
      { label: 'Timeout padrão recomendado', value: '2–10 seg', note: 'Nunca deixar infinito!' },
    ],
    failureModes: [
      {
        symptom: 'Microsserviço lento derruba todo o API Gateway afetando endpoints totalmente não relacionados.',
        rootCause: 'Ausência de timeouts estritos e isolamento de pools (*Bulkhead*) — ligações abertas ao serviço lento esgotam file descriptors do gateway.',
        mitigation: 'Configurar timeouts curtos por rota, Circuit Breaker por upstream e Rate Limiting por cliente/API key.',
      },
    ],
    deepQuestions: [
      {
        question: 'Qual é o anti-padrão clássico de colocar lógica de negócio dentro do API Gateway?',
        level: 'Staff',
        answer:
          'Transformar o API Gateway num novo **ESB monolítico** (com scripts complexos de orquestração/transformação difíceis de testar e versionar em Git). O Gateway deve limitar-se a *cross-cutting concerns*: Auth/JWT, Rate Limit, TLS, roteamento e telemetria.',
      },
    ],
  },
  'key-value-cache': {
    productionMetrics: [
      { label: 'Latência GET/SET Redis', value: '0,2–1 ms', note: 'Em memória, single-threaded I/O' },
      { label: 'Throughput 1 instância', value: '50k–150k ops/s', note: 'Cuidado com comandos O(N)!' },
    ],
    failureModes: [
      {
        symptom: 'Redis congela 500 ms–3 s para TODOS os clientes de repente.',
        rootCause: 'Alguém executou um comando bloqueante `O(N)` (`KEYS *`, `SMEMBERS` numa chave gigante ou `HGETALL` de 1M campos) na thread única de execução do Redis.',
        mitigation: 'Proibir `KEYS *` (usar `SCAN`), evitar *Big Keys* (>1 MB) e ativar `UNLINK` assíncrono em vez de `DEL`.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque deves definir sempre uma política `maxmemory-policy` (ex: `allkeys-lru`) no Redis de cache?',
        level: 'Sénior',
        answer:
          'Por defeito (`noeviction`), assim que o Redis enche a RAM configurada, começa a devolver erros OOM em TODAS as escritas (`SET`), derrubando sessões e logins. Como cache pura, `allkeys-lru` ou `allkeys-lfu` expulsa chaves frias automaticamente.',
      },
    ],
  },
  'tls-encryption': {
    productionMetrics: [
      { label: 'TLS 1.3 Handshake', value: '1 RTT (~15–40 ms)', note: 'TLS 1.2 precisava de 2 RTTs' },
      { label: 'Validade recomendada cert', value: '≤ 90 dias', note: 'Automação obrigatória (ACME)' },
    ],
    failureModes: [
      {
        symptom: 'Site ou integração B2B cai a 100% à meia-noite com `ERR_CERT_DATE_INVALID`.',
        rootCause: 'Certificado TLS renovado manualmente expirou sem alerta ou falhou na cadeia intermédia (Intermediate CA em falta).',
        mitigation: 'Automatizar renovação com **cert-manager / ACM / Let\'s Encrypt** e criar alertas sintéticos aos 30, 14 e 7 dias.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que o TLS usa criptografia assimétrica (RSA/ECDSA) no handshake mas simétrica (AES-GCM) nos dados?',
        level: 'Júnior',
        answer:
          'Criptografia assimétrica resolve o problema de trocar chaves pela Internet pública sem segredo prévio, mas é ~1.000x mais lenta em CPU. Assim que combinam uma chave de sessão segura no handshake, mudam para AES-GCM simétrico (acelerado por hardware no CPU) para cifrar gigabytes sem latência.',
      },
    ],
  },
  dns: {
    productionMetrics: [
      { label: 'Lookup com Cache', value: '< 1 ms', note: 'SO / Resolver local' },
      { label: 'Lookup Recursivo Frio', value: '20–120 ms', note: 'Root → TLD → Authoritative' },
    ],
    failureModes: [
      {
        symptom: 'Failover de Disaster Recovery para outra região foi ativado, mas 40% dos clientes continuam a ir ao datacenter morto durante horas.',
        rootCause: 'Registo DNS tinha `TTL = 86400` (24 horas) ou a JVM/app fez cache infinito do IP resolvido.',
        mitigation: 'Manter TTL curto (30–60s) em registos de failover ativo e configurar `networkaddress.cache.ttl` no runtime.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque não podes criar um registo `CNAME` na raiz do domínio (`exemplo.pt`), apenas em subdomínios (`www.exemplo.pt`)?',
        level: 'Sénior',
        answer:
          'A RFC 1034 proíbe que um `CNAME` coexista com outros registos no mesmo nome — e a raiz do domínio precisa obrigatoriamente de registos `NS` e `SOA` (e frequentemente `MX`). Solução moderna: `ALIAS` / `ANAME` / CNAME Flattening (Route53, Cloudflare).',
      },
    ],
  },
  'load-balancer': {
    productionMetrics: [
      { label: 'L4 (TCP) vs L7 (HTTP)', value: 'L4 <0,5 ms · L7 ~1–3 ms', note: 'L7 inspeciona URL/headers' },
    ],
    failureModes: [
      {
        symptom: 'Um servidor novo entra com 100% de CPU e cai enquanto os outros estão normais, ou um servidor doente continua a receber tráfego.',
        rootCause: 'Health check aponta para `/ping` estático que devolve 200 mesmo com app sem ligação, ou algoritmo Round-Robin ignora pedidos lentos.',
        mitigation: 'Usar *Least Connections* / *Power of Two Choices*, health checks reais com slow-start (warm-up) e timeouts no backend.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que `gRPC` sobre HTTP/2 fica desequilibrado num Load Balancer L4 (TCP) tradicional?',
        level: 'Staff',
        answer:
          'HTTP/2 multiplexa milhares de RPCs dentro de UMA ÚNICA ligação TCP de longa duração! Um LB L4 só balanceia quando uma nova ligação TCP abre, enviando todo o tráfego para um único pod. Solução: Load Balancing **L7** (Envoy/Ingress/Service Mesh) ou client-side load balancing.',
      },
    ],
  },
  'resilience-circuit-breaker': {
    failureModes: [
      {
        symptom: 'Serviço downstream tenta recuperar de um pico mas cai imediatamente outra vez (*Retry Storm*).',
        rootCause: 'Clientes fazem retries síncronos agressivos sem *Exponential Backoff + Jitter* nem Circuit Breaker, multiplicando o tráfego real por 5x–10x.',
        mitigation: 'Aplicar **Exponential Backoff com Full Jitter**, limitar retry budget global (<10%) e abrir Circuit Breaker rapidamente.',
      },
    ],
    deepQuestions: [
      {
        question: 'Qual a diferença entre Retry em chamadas `GET` vs `POST /payments`?',
        level: 'Júnior',
        answer:
          '`GET` é idempotente (repetir não altera estado). Repetir um `POST /payments` após timeout de rede sem uma **Idempotency-Key** pode cobrar o cliente duas vezes!',
      },
    ],
  },
  'iam-oauth': {
    failureModes: [
      {
        symptom: 'Utilizador bloqueado ou expulso continua com acesso à API durante 55 minutos após logout/revogação.',
        rootCause: 'Access Token JWT stateless foi emitido com expiração de 1 hora e não há verificação de revogação.',
        mitigation: 'Emitir Access Tokens curtos (5–15 min) + Refresh Token Rotation (guardado em HttpOnly cookie) e denylist em Redis para eventos críticos de segurança.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que o fluxo `Implicit Grant` foi oficialmente eliminado no OAuth 2.1 em favor de `Authorization Code + PKCE`?',
        level: 'Sénior',
        answer:
          'No Implicit Grant, o Access Token vinha exposto diretamente no fragmento da URL do browser (visível em histórico, logs de referer e extensões maliciosas). `Authorization Code + PKCE` garante que mesmo que o código seja intercetado, só quem gerou o `code_verifier` secreto consegue trocá-lo pelo token.',
      },
    ],
  },
  'cdn-edge': {
    productionMetrics: [
      { label: 'Cache Hit Ratio Saudável', value: '> 90%–98%', note: 'Protege origem e reduz Egress' },
      { label: 'Latência Edge (PoP local)', value: '5–20 ms', note: 'vs 120–250 ms até origem nos EUA' },
    ],
    failureModes: [
      {
        symptom: 'Um utilizador vê os dados privados de perfil de OUTRO utilizador numa página web!',
        rootCause: 'CDN fez cache de uma resposta HTML/API autenticada porque o backend enviou `Cache-Control: public` ou não incluiu `Vary` / `Cache-Control: private, no-store`.',
        mitigation: 'Enviar sempre `Cache-Control: private, no-store` em rotas autenticadas e nunca fazer cache de respostas com `Set-Cookie`.',
      },
    ],
    deepQuestions: [
      {
        question: 'Como funciona `stale-while-revalidate` no cabeçalho HTTP `Cache-Control`?',
        level: 'Sénior',
        answer:
          'Permite à CDN devolver imediatamente a versão em cache ligeiramente expirada (0 ms de espera para o utilizador!) enquanto atualiza o conteúdo na origem em segundo plano para o pedido seguinte.',
      },
    ],
  },
  'git-version-control': {
    failureModes: [
      {
        symptom: 'Forçar `git push --force` num branch partilhado (`main` ou `develop`) apaga commits dos colegas.',
        rootCause: 'Rebase de commits já publicados reescreveu os hashes SHA-1 e `--force` sobrescreveu o histórico remoto.',
        mitigation: 'Proteger `main` contra force-push, usar `--force-with-lease` apenas em feature branches pessoais e nunca fazer rebase de histórico partilhado.',
      },
    ],
    deepQuestions: [
      {
        question: 'Quando usar `git merge` vs `git rebase` vs `Squash & Merge` numa equipa profissional?',
        level: 'Júnior',
        answer:
          'Usa `rebase` localmente no teu branch privado para atualizar com `main` mantendo histórico limpo; na PR para `main`, `Squash & Merge` produz 1 commit atómico e fácil de reverter (`git revert`) por funcionalidade.',
      },
    ],
  },
  'rag-vector-db': {
    productionMetrics: [
      { label: 'Recall Híbrido (BM25+Vetores)', value: '+15% a +30%', note: 'Vs só vetores em códigos/siglas' },
      { label: 'Latência ANN (HNSW)', value: '5–30 ms', note: 'Milhões de embeddings' },
    ],
    failureModes: [
      {
        symptom: 'Assistente RAG ignora códigos exatos (ex: "erro HTTP 502" ou "artigo BCBS 239") ou cita documentos a que o utilizador não tem acesso.',
        rootCause: 'Pesquisa puramente vetorial falha em correspondência lexical exata; e faltou filtragem ACL de permissões *antes* da recuperação (pre-filtering).',
        mitigation: 'Combinar **Hybrid Search (BM25 + Vetores) + Reranker** e aplicar filtros de permissões/tenant no próprio índice vetorial.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que o tamanho de chunk (*chunking*) afeta tanto a qualidade de um sistema RAG?',
        level: 'Sénior',
        answer:
          'Chunks demasiado grandes diluem o vetor semântico (misturam 5 assuntos) e enchem o contexto do LLM de ruído; chunks demasiado pequenos perdem o contexto envolvente (ex: uma tabela sem o seu título). Estratégias *parent-child* (indexar chunks pequenos e devolver o parágrafo/secção pai) resolvem ambos.',
      },
    ],
  },
  'monolith-vs-microservices': {
    deepQuestions: [
      {
        question: 'Qual é o sinal real de que uma organização deve extrair um microsserviço de um Monólito Modular?',
        level: 'Staff',
        answer:
          'Não é "porque está na moda", mas sim: 1) **Fronteira organizacional** (equipas a pisarem-se nos deploys — Lei de Conway), 2) **Perfil de escala radicalmente distinto** (ex: motor de vídeo/IA com GPU vs CRUD web), ou 3) **Isolamento estrito de segurança/compliance** (ex: módulo PCI-DSS).',
      },
    ],
  },
  'sre-error-budgets': {
    productionMetrics: [
      { label: 'Downtime permitido a 99,9%', value: '43,8 min / mês', note: '8,76 horas / ano' },
      { label: 'Downtime permitido a 99,99%', value: '4,38 min / mês', note: '52,6 min / ano' },
      { label: 'Downtime permitido a 99,999%', value: '26 seg / mês', note: '5,26 min / ano' },
    ],
    deepQuestions: [
      {
        question: 'Porque é que um SLO de 100% é quase sempre um erro de arquitetura?',
        level: 'Staff',
        answer:
          'Cada "nove" extra (99,9% → 99,99% → 99,999%) multiplica o custo de infra e complexidade operacional por 3x–10x e bloqueia a velocidade de inovação — enquanto a rede móvel do cliente já tem disponibilidade inferior a 99,9%. O SLO ótimo é o nível mais baixo que mantém os utilizadores felizes.',
      },
    ],
  },
  'cloud-egress-networking-costs': {
    failureModes: [
      {
        symptom: 'Fatura Cloud sobe €25.000/mês sem aumentar um único servidor de compute.',
        rootCause: 'Tráfego intenso entre pods em Availability Zones diferentes (`Cross-AZ` ~$0,02/GB) ou NAT Gateway a processar terabytes para S3/GCS sem VPC Endpoint.',
        mitigation: 'Ativar **Gateway Endpoints / Private Google Access** (custo zero para Object Storage), ativar *Topology Aware Routing* em K8s e usar CDN com egress reduzido.',
      },
    ],
  },
};

export function getConceptProductionData(concept: Concept): {
  failureModes: ConceptFailureMode[];
  deepQuestions: ConceptDeepQuestion[];
  productionMetrics: ConceptMetric[];
} {
  const extra = PRODUCTION_ENRICHMENTS[concept.id];
  return {
    failureModes: concept.failureModes ?? extra?.failureModes ?? [],
    deepQuestions: concept.deepQuestions ?? extra?.deepQuestions ?? [],
    productionMetrics: concept.productionMetrics ?? extra?.productionMetrics ?? [],
  };
}
