import type { TechnicalAnatomy } from './technicalAnatomyPartA';

/**
 * Part E — 14 Authentic Wire-Level Technical Anatomies for Senior/Staff concepts
 * and previously missing core concepts (OAuth2 PKCE, Git DAG, CDN Cache-Control, Webhooks HMAC).
 */
export const TECHNICAL_ANATOMY_PART_E: Record<string, TechnicalAnatomy> = {
  'db-indexes-mvcc-locks': {
    conceptId: 'db-indexes-mvcc-locks',
    headline: 'Da query SQL lenta ao Index-Only Scan de 1,4 ms lendo EXPLAIN (ANALYZE, BUFFERS)',
    realScenario:
      'Uma consulta de extratos bancários por `(conta_id, created_at DESC)` leva 3,8 segundos numa tabela com 40M linhas. O que vê o engenheiro no plano de execução?',
    concreteStack: 'PostgreSQL 16 · B-Tree Covering Index (INCLUDE) · Shared Buffers · MVCC Visibility Map',
    recommendedSubmapId: 'production-internals-db-os',
    stages: [
      {
        step: 1,
        title: 'Diagnóstico com EXPLAIN (ANALYZE, BUFFERS)',
        where: 'Query Planner · PostgreSQL',
        icon: 'database',
        summary:
          'Sem `BUFFERS`, só vês tempo; com `BUFFERS`, vês exatamente quantas páginas de 8 KB foram lidas de disco (`read`) vs RAM (`hit`).',
        artifactLabel: 'ANTES: Seq Scan catastrófico (3.840 ms)',
        artifactCode: `Seq Scan on movimentos  (actual time=12.4..3840.2 rows=20)
  Filter: (conta_id = 'PT50-991')
  Rows Removed by Filter: 39,999,980
  Buffers: shared hit=1240 read=418200   <-- 3.3 GB lidos!`,
        latencyOrMetric: '3.840 ms (Crítico)',
      },
      {
        step: 2,
        title: 'Criação Sem Locks (CONCURRENTLY + INCLUDE)',
        where: 'DDL Online · Produção',
        icon: 'layers',
        summary:
          'Criar um índice composto com a coluna de igualdade primeiro (`conta_id`), ordenação depois (`created_at DESC`) e payload em `INCLUDE` evita tocar no heap.',
        artifactLabel: 'DDL seguro em produção (zero bloqueio de escritas)',
        artifactCode: `CREATE INDEX CONCURRENTLY idx_mov_conta_data
  ON movimentos (conta_id, created_at DESC)
  INCLUDE (valor, descricao);`,
        latencyOrMetric: 'Zero Write Locks',
      },
      {
        step: 3,
        title: 'Execução via Index-Only Scan',
        where: 'B-Tree (4 níveis · 8 KB/página)',
        icon: 'zap',
        summary:
          'O motor desce 4 nós da B-Tree em memória, verifica o Visibility Map (MVCC) e devolve as 20 linhas sem sequer visitar a tabela principal.',
        artifactLabel: 'DEPOIS: Index-Only Scan (1,4 ms)',
        artifactCode: `Index Only Scan using idx_mov_conta_data (actual time=0.04..1.42 rows=20)
  Index Cond: (conta_id = 'PT50-991')
  Heap Fetches: 0
  Buffers: shared hit=5   <-- apenas 40 KB em RAM!`,
        latencyOrMetric: '1,4 ms (2.700× mais rápido)',
      },
    ],
    directorInsights: [
      'Regra do prefixo esquerdo: índice `(A, B)` acelera `WHERE A = ?` e `WHERE A = ? AND B > ?`, mas NÃO acelera `WHERE B > ?` sozinho.',
      'Mantém `autovacuum` afinado em tabelas quentes — sem `Visibility Map` limpo, `Index-Only Scan` degrada em `Heap Fetches` caros.',
    ],
  },

  'db-sharding-replication': {
    conceptId: 'db-sharding-replication',
    headline: 'Streaming WAL do Primary para Read Replicas e mitigação de Replication Lag',
    realScenario:
      'Utilizador altera o email no perfil (`POST /profile`) e a página seguinte recarrega (`GET /profile`) 120 ms depois. Como impedir que veja o email antigo?',
    concreteStack: 'Primary Postgres (WAL Sender) → Async Read Replica (WAL Receiver) → LSN-Aware Router',
    recommendedSubmapId: 'distributed-systems-internals',
    stages: [
      {
        step: 1,
        title: 'Commit no Primary & Captura do LSN',
        where: 'Primary DB · Write Path',
        icon: 'database',
        summary:
          'O Primary executa o `UPDATE`, grava no WAL e devolve o ponteiro exato do log (`pg_current_wal_lsn()`) ao router/sessão.',
        artifactLabel: 'Resposta de escrita + LSN',
        artifactCode: `UPDATE users SET email='novo@mail.pt' WHERE id=42; COMMIT;
SELECT pg_current_wal_lsn();  -->  0/16B3748`,
        latencyOrMetric: '3 ms',
      },
      {
        step: 2,
        title: 'Streaming Assíncrono do WAL',
        where: 'Rede Intra-Região → Read Replica',
        icon: 'activity',
        summary:
          'A réplica aplica o WAL com atraso variável (15 ms normal; 900 ms sob carga de batch).',
        artifactLabel: 'Estado da Read Replica em t = +120 ms',
        artifactCode: `pg_last_wal_replay_lsn()  -->  0/16B3100  (atrás de 0/16B3748!)
replay_lag_ms: 420 ms`,
        latencyOrMetric: 'Lag: 420 ms',
      },
      {
        step: 3,
        title: 'Roteamento Read-Your-Writes',
        where: 'API Router / Proxy',
        icon: 'router',
        summary:
          'Como o cliente traz a marcação `min_lsn=0/16B3748` (ou cookie de escrita recente <2s), o router encaminha essa leitura específica ao Primary, mantendo 99% das restantes leituras nas Replicas.',
        artifactLabel: 'Decisão do Router',
        artifactCode: `if (session.lastWriteAgeMs < 2000 || replica.lsn < req.minLsn) {
  routeTo("db-primary");
} else {
  routeTo("db-replica-pool");
}`,
        latencyOrMetric: 'Consistência garantida',
      },
    ],
    directorInsights: [
      'Nunca avances para Horizontal Sharding só por carga de leitura — Read Replicas + Cache resolvem leituras sem perder JOINs nem transações ACID.',
    ],
  },

  'distributed-consensus-raft': {
    conceptId: 'distributed-consensus-raft',
    headline: 'Como um cluster Raft (5 nós) replica estado e sobrevive a uma partição de rede',
    realScenario:
      'A fibra entre duas zonas cai e divide um cluster `etcd` de 5 nós em dois grupos: [N1, N2] vs [N3, N4, N5]. O que acontece em cada lado?',
    concreteStack: 'etcd / Kafka KRaft · Raft Protocol (Terms, AppendEntries, RequestVote)',
    recommendedSubmapId: 'distributed-systems-internals',
    stages: [
      {
        step: 1,
        title: 'Escrita Normal no Líder (Term 7)',
        where: 'N1 (Leader) → Followers',
        icon: 'network',
        summary:
          'O Leader anexa a entrada ao seu log local e envia RPC `AppendEntries` em paralelo aos 4 followers. Assim que 2 followers confirmam (total 3/5 = quórum), faz commit.',
        artifactLabel: 'RPC Raft AppendEntries',
        artifactCode: `AppendEntries { term: 7, leaderId: "N1", prevLogIndex: 104,
  entries: [{ idx: 105, cmd: "SET /pods/api-7 = Running" }] }
ACKS recebidos: N1 (local) + N2 + N3  => QUÓRUM (3/5) -> COMMITTED!`,
        latencyOrMetric: '1 RTT (~2–5 ms)',
      },
      {
        step: 2,
        title: 'Partição de Rede (2 nós vs 3 nós)',
        where: 'Lado Minoritário [N1, N2] · Quórum perdido',
        icon: 'shield-alert',
        summary:
          'N1 ainda acha que é líder, mas só consegue falar com N2 (2/5 < 3). Qualquer nova escrita enviada a N1 fica bloqueada e falha — ZERO Split-Brain!',
        artifactLabel: 'Lado minoritário recusa escritas',
        artifactCode: `N1 -> AppendEntries(idx: 106): ACKS = 2/5 (< Quórum 3)
STATUS: CANNOT COMMIT -> timeout / step down`,
        latencyOrMetric: 'Consistência preservada',
      },
      {
        step: 3,
        title: 'Nova Eleição no Lado Maioritário (Term 8)',
        where: 'Lado Maioritário [N3, N4, N5]',
        icon: 'check-circle',
        summary:
          'O election timeout de N4 expira, incrementa para `Term 8` e pede votos. Recebe votos de N3, N4 e N5 (3/5) e assume liderança automaticamente.',
        artifactLabel: 'RPC RequestVote -> Novo Líder N4',
        artifactCode: `RequestVote { term: 8, candidateId: "N4", lastLogIdx: 105 }
VOTES: N3(YES) + N4(YES) + N5(YES) => 3/5 -> N4 É LÍDER (Term 8)!`,
        latencyOrMetric: 'Failover: 150–500 ms',
      },
    ],
    directorInsights: [
      'Quando N1 volta à rede e recebe um heartbeat com `Term 8 > Term 7`, demite-se imediatamente para Follower e descarta entradas não confirmadas.',
      'Um cluster de 4 nós tolera EXATAMENTE o mesmo número de falhas (1) que um de 3 nós — usa sempre 3 ou 5 nós em 3 zonas de falha.',
    ],
  },

  'consistent-hashing-locks': {
    conceptId: 'consistent-hashing-locks',
    headline: 'Como um Fencing Token impede corrupção de dados após pausa de Garbage Collection',
    realScenario:
      'Worker A ganha um lock para processar uma liquidação, congela 12 segundos em GC, o lock expira e Worker B entra. O que trava a corrupção?',
    concreteStack: 'Coordinator (etcd/ZooKeeper) · Monotonic Fencing Token · Storage Check',
    recommendedSubmapId: 'distributed-systems-internals',
    stages: [
      {
        step: 1,
        title: 'Worker A adquire Lock + Token #33',
        where: 'Lock Service (Consenso)',
        icon: 'key',
        summary:
          'O serviço de coordenação não devolve só `OK` — devolve um inteiro estritamente crescente (`fencing_token = 33`).',
        artifactLabel: 'Aquisição do Lock',
        artifactCode: `Worker A -> acquireLock("settlement-99")
  <- { lease_ttl: 10s, fencing_token: 33 }`,
        latencyOrMetric: 'Token #33',
      },
      {
        step: 2,
        title: 'GC Pause em A → Lock Expira → B recebe Token #34',
        where: 'Worker A (congelado) vs Worker B',
        icon: 'activity',
        summary:
          'Worker A pausa 12s em Full GC. O TTL de 10s expira. Worker B obtém o lock com `token = 34` e grava no storage, que regista `last_token = 34`.',
        artifactLabel: 'Escrita válida de Worker B',
        artifactCode: `Worker B -> STORAGE.write(id=99, amount=500, token=34)
STORAGE: 34 > last_token(32) => ACEITE! (last_token = 34)`,
        latencyOrMetric: 'Token #34 gravado',
      },
      {
        step: 3,
        title: 'Worker A acorda e é bloqueado pelo Storage',
        where: 'Storage / Base de Dados',
        icon: 'shield',
        summary:
          'Worker A acorda convencido que ainda tem o lock e tenta escrever com `token = 33`. O storage rejeita imediatamente (`33 < 34`)!',
        artifactLabel: 'Proteção no destino (SQL/Storage)',
        artifactCode: `UPDATE settlements SET status='PAID', fence_token=33
 WHERE id=99 AND fence_token < 33;
--> 0 rows affected (REJEITADO! Corrupção evitada)`,
        latencyOrMetric: 'Zero corrupção',
      },
    ],
    directorInsights: [
      'Um lock sem validação no sistema de armazenamento destino é apenas uma otimização — nunca uma garantia de integridade financeira.',
    ],
  },

  'runtime-concurrency-gc': {
    conceptId: 'runtime-concurrency-gc',
    headline: 'Comparação sob o capô: Bloqueio de Event Loop vs Thread Pool Starvation vs Virtual Threads',
    realScenario:
      'Uma API chama um serviço externo que demora 800 ms sob carga de 5.000 pedidos/segundo. Como reage cada runtime?',
    concreteStack: 'Node.js V8 Event Loop · JVM Virtual Threads (Loom) · Go Runtime Scheduler (M:N)',
    recommendedSubmapId: 'production-internals-db-os',
    stages: [
      {
        step: 1,
        title: 'Modelo Clássico (1 OS Thread / Pedido)',
        where: 'Pool fixa de 200 threads (Tomcat clássico)',
        icon: 'server',
        summary:
          'Com 800 ms por chamada, cada thread só processa 1,25 req/s → 200 threads saturam a apenas 250 req/s! Os restantes pedidos ficam em fila e dão 503 com CPU a 6%.',
        artifactLabel: 'Lei de Little aplicada à Thread Pool',
        artifactCode: `Concorrência necessária = RPS × Latência
  5.000 req/s × 0,8 s = 4.000 pedidos simultâneos em voo!
  Pool = 200 OS threads  --> SATURAÇÃO TOTAL (503 Queue Full)`,
        latencyOrMetric: 'Teto: 250 req/s',
      },
      {
        step: 2,
        title: 'Event Loop / Virtual Threads / Goroutines',
        where: 'Kernel epoll / M:N Scheduler',
        icon: 'cpu',
        summary:
          'Os 4.000 pedidos suspensos em I/O ocupam apenas ~12 MB em Goroutines/Virtual Threads (vs ~4 GB em OS threads) enquanto 4–8 cores servem tudo sem bloquear.',
        artifactLabel: 'Escala em Virtual Threads / Goroutines',
        artifactCode: `4.000 goroutines × 3 KB = ~12 MB RAM
8 OS Carrier Threads executando I/O via epoll/kqueue
CPU: 32% | Latência extra de fila: < 1 ms`,
        latencyOrMetric: '5.000 req/s folgados',
      },
    ],
    directorInsights: [
      'A Lei de Little (`L = λ × W`) explica quase todas as quedas misteriosas: se uma dependência fica 10× mais lenta, precisas de 10× mais concorrência em voo — sem timeouts curtos, o sistema afoga-se.',
    ],
  },

  'linux-containers-cgroups-ebpf': {
    conceptId: 'linux-containers-cgroups-ebpf',
    headline: 'Anatomia de um Exit Code 137 (OOMKilled) e CFS CPU Throttling no Kernel Linux',
    realScenario:
      'Um serviço Java num contentor com `limits.memory: 1Gi` e `limits.cpu: 500m` ora reinicia sem logs, ora tem picos de 400 ms de latência.',
    concreteStack: 'Linux Kernel · cgroups v2 (`memory.max`, `cpu.max`) · OOMKiller · eBPF',
    recommendedSubmapId: 'production-internals-db-os',
    stages: [
      {
        step: 1,
        title: 'Tradução de Kubernetes para cgroups v2',
        where: '/sys/fs/cgroup/kubepods/...',
        icon: 'terminal',
        summary:
          'O Kubelet escreve literalmente os limites em ficheiros virtuais do kernel Linux.',
        artifactLabel: 'Ficheiros cgroup v2 criados pelo containerd',
        artifactCode: `cat /sys/fs/cgroup/memory.max  -->  1073741824  (1 GiB)
cat /sys/fs/cgroup/cpu.max     -->  50000 100000 (50ms a cada 100ms)`,
        latencyOrMetric: 'Quota CFS: 50 ms',
      },
      {
        step: 2,
        title: 'CFS CPU Throttling em App Multi-Thread',
        where: 'Linux CFS Scheduler',
        icon: 'gauge',
        summary:
          '4 threads gastam os 50 ms de CPU em apenas 12,5 ms de relógio real. O kernel congela o contentor durante os restantes 87,5 ms da janela!',
        artifactLabel: 'Métrica que revela o problema (`cpu.stat`)',
        artifactCode: `nr_periods 42010
nr_throttled 18940    <-- 45% dos períodos congelados!
throttled_usec 912000000`,
        latencyOrMetric: '+87 ms pausa artificial',
      },
      {
        step: 3,
        title: 'OOMKiller (Exit 137 = 128 + SIGKILL 9)',
        where: 'Linux Memory Subsystem',
        icon: 'shield-alert',
        summary:
          'Assim que Heap + Metaspace + Stacks nativas ultrapassam `memory.max`, o kernel envia `SIGKILL (9)` imediato ao PID 1.',
        artifactLabel: 'Evento dmesg / kubectl describe pod',
        artifactCode: `kernel: Memory cgroup out of memory: Killed process 1 (java)
Last State: Terminated | Reason: OOMKilled | Exit Code: 137`,
        latencyOrMetric: 'Kill imediato (0 ms grace)',
      },
    ],
    directorInsights: [
      'A memória de um contentor NÃO é só a Heap! Reserva sempre ~25% da memória do cgroup para stacks de threads, metaspace, buffers nativos e libs C.',
    ],
  },

  'k8s-scheduling-autoscaling': {
    conceptId: 'k8s-scheduling-autoscaling',
    headline: 'Anatomia de um Rolling Deploy Zero-Downtime (Eliminando 502 em Produção)',
    realScenario:
      'Durante cada deploy em Kubernetes, 0,3% dos pedidos recebem `502 Bad Gateway`. Porque acontece e qual o YAML que resolve definitivamente?',
    concreteStack: 'Kubernetes Deployment · kube-proxy/Envoy · preStop Hook · PodDisruptionBudget',
    recommendedSubmapId: 'production-internals-db-os',
    stages: [
      {
        step: 1,
        title: 'Race Condition no Encerramento de um Pod',
        where: 'API Server → kubelet & Load Balancer em paralelo',
        icon: 'shield-alert',
        summary:
          'Ao apagar o pod antigo, o kubelet envia `SIGTERM` ao mesmo tempo que o Ingress/LB ainda está a remover o IP do pod (leva 1–3s a propagar). Se a app morrer em 50 ms, pedidos em voo batem numa porta fechada → `502`!',
        artifactLabel: 'Timeline do erro 502 sem preStop',
        artifactCode: `t=0ms   K8s marca Pod = Terminating
t=20ms  App recebe SIGTERM e fecha porta 8080
t=400ms Load Balancer ainda envia POST /checkout -> ECONNREFUSED (502!)
t=1200ms Load Balancer finalmente remove IP do pod`,
        latencyOrMetric: '502 durante ~1,2 s',
      },
      {
        step: 2,
        title: 'Solução: preStop + Graceful Shutdown + PDB',
        where: 'Deployment & PDB Manifest',
        icon: 'container',
        summary:
          'O `preStop: sleep 5` mantém o servidor a aceitar pedidos em voo enquanto o LB propaga a remoção do endpoint; só depois chega o `SIGTERM` para drenar ligações.',
        artifactLabel: 'Configuração Zero-Downtime Production Grade',
        artifactCode: `terminationGracePeriodSeconds: 35
lifecycle:
  preStop:
    exec: { command: ["sh", "-c", "sleep 5"] }
---
kind: PodDisruptionBudget
spec: { minAvailable: "80%" }`,
        latencyOrMetric: '0 erros 502 em deploy',
      },
    ],
    directorInsights: [
      'Nota técnica: corrige também o ícone mental das probes — `startupProbe` para arranque lento, `readinessProbe` para tráfego, `livenessProbe` só para deadlock interno.',
    ],
  },

  'caching-patterns-stampede': {
    conceptId: 'caching-patterns-stampede',
    headline: 'Como Singleflight + TTL com Jitter travam um Cache Stampede de 10.000 pedidos/s',
    realScenario:
      'A chave `product:promo-iphone` expira às 12h00:00 durante a Black Friday. Sem proteção, 2.000 pedidos simultâneos correm o mesmo `SELECT` pesado na BD.',
    concreteStack: 'API Pods (Singleflight) → Redis (TTL + Jitter) → PostgreSQL',
    recommendedSubmapId: 'distributed-systems-internals',
    stages: [
      {
        step: 1,
        title: 'Cache Miss Concorrente (2.000 pedidos no mesmo ms)',
        where: 'Redis → API Gateway',
        icon: 'zap',
        summary:
          'Chave expirou. Os 2.000 pedidos recebem `(nil)` do Redis quase em simultâneo.',
        artifactLabel: 'Sem proteção vs Com Singleflight',
        artifactCode: `SEM PROTEÇÃO:  2.000 misses -> 2.000 SELECTs idênticos na BD (CRASH!)
COM SINGLEFLIGHT: 1 líder vai à BD; 1.999 aguardam a mesma Promise/Future`,
        latencyOrMetric: 'Redução 2.000× na BD',
      },
      {
        step: 2,
        title: 'Gravação com TTL + Jitter',
        where: 'Redis Cache',
        icon: 'layers',
        summary:
          'O único pedido líder grava o resultado no Redis com um TTL aleatorizado (`300s + random(0..60s)`) e partilha o payload com todos os pedidos à espera.',
        artifactLabel: 'Comando Redis com Jitter',
        artifactCode: `const ttl = 300 + Math.floor(Math.random() * 60);
await redis.set("product:promo-iphone", payload, "EX", ttl);`,
        latencyOrMetric: 'BD estável a 12% CPU',
      },
    ],
    directorInsights: [
      'Em clusters distribuídos de muitos pods, combina Singleflight local (por pod) com *Probabilistic Early Expiration* ou lock distribuído curto (`SET lock NX PX 3000`).',
    ],
  },

  'api-versioning-contract-testing': {
    conceptId: 'api-versioning-contract-testing',
    headline: 'Migração de contrato sem quebrar apps antigas (Expand & Contract + CI Diff)',
    realScenario:
      'Precisas de mudar `amount: 19.99` (float impreciso) para `{ amountCents: 1999, currency: "EUR" }` numa API usada por 1,5M apps iOS/Android.',
    concreteStack: 'OpenAPI 3.1 · oasdiff / Pact Contract Tests · HTTP Sunset Header',
    recommendedSubmapId: 'production-internals-db-os',
    stages: [
      {
        step: 1,
        title: 'Fase EXPAND (Deploy Retrocompatível)',
        where: 'Backend API · Resposta JSON',
        icon: 'code',
        summary:
          'Adicionas o novo objeto `money` mantendo o campo antigo `amount` intacto. Apps antigas continuam 100% funcionais!',
        artifactLabel: 'Payload durante a janela de transição',
        artifactCode: `{
  "orderId": "ORD-882",
  "amount": 19.99,                              // legado (deprecated)
  "money": { "cents": 1999, "currency": "EUR" } // novo contrato
}`,
        latencyOrMetric: '0 breaking changes',
      },
      {
        step: 2,
        title: 'Telemetria, Sunset Header & Fase CONTRACT',
        where: 'API Gateway + CI Pipeline',
        icon: 'check-circle',
        summary:
          'Anuncias a deprecação (`Deprecation: true`, `Sunset: ...`) e só removes `amount` meses depois quando os logs confirmam zero clientes no campo legado.',
        artifactLabel: 'Verificação automática no Pull Request (CI)',
        artifactCode: `$ oasdiff breaking main-openapi.yaml pr-openapi.yaml
ERROR: response property '/orders/{id}.amount' was removed (BREAKING!)
--> Merge bloqueado automaticamente pelo CI`,
        latencyOrMetric: 'Segurança no PR',
      },
    ],
    directorInsights: [
      'A maioria das APIs internas não precisa de `/v2/` por todo o lado — evolução aditiva com Expand & Contract evita manter 4 versões paralelas em produção.',
    ],
  },

  'supply-chain-sec-sbom': {
    conceptId: 'supply-chain-sec-sbom',
    headline: 'Pipeline Keyless (OIDC) → SBOM → Assinatura Cosign → Admission Control K8s',
    realScenario:
      'Como garantir que NENHUMA imagem Docker não verificada ou alterada entra no cluster Kubernetes de produção, sem guardar uma única chave Cloud no GitHub?',
    concreteStack: 'GitHub Actions OIDC · Syft (SBOM) · Sigstore Cosign · Kyverno / Binary Authorization',
    recommendedSubmapId: 'production-internals-db-os',
    stages: [
      {
        step: 1,
        title: 'Autenticação Keyless via OIDC (Zero Segredos Estáticos)',
        where: 'GitHub Actions → AWS/GCP IAM',
        icon: 'key',
        summary:
          'O runner pede um JWT assinado pelo GitHub que prova exatamente qual o repo e branch; a Cloud devolve um token temporário válido por 10 minutos.',
        artifactLabel: 'Claims do JWT OIDC validados pela Cloud',
        artifactCode: `{
  "iss": "https://token.actions.githubusercontent.com",
  "sub": "repo:org/payments-api:ref:refs/heads/main",
  "exp": "+600s"   // expira em 10 min! Zero AWS_SECRET_ACCESS_KEY!
}`,
        latencyOrMetric: '0 chaves estáticas',
      },
      {
        step: 2,
        title: 'Build Distroless + SBOM + Assinatura por Digest SHA-256',
        where: 'CI Pipeline → Artifact Registry',
        icon: 'shield',
        summary:
          'O build gera o inventário completo de bibliotecas (SBOM CycloneDX) e assina o digest imutável da imagem com Cosign.',
        artifactLabel: 'Comandos de proveniência no CI',
        artifactCode: `syft registry/payments@sha256:9f8a... -o cyclonedx-json > sbom.json
cosign sign --yes registry/payments@sha256:9f8a...`,
        latencyOrMetric: 'Proveniência SLSA L3',
      },
      {
        step: 3,
        title: 'Admissão Bloqueante no Kubernetes',
        where: 'Kyverno / Binary Authorization Webhook',
        icon: 'shield-alert',
        summary:
          'Antes de arrancar qualquer Pod, o cluster valida a assinatura criptográfica. Imagens enviadas manualmente são bloqueadas.',
        artifactLabel: 'Resposta do Admission Controller a imagem não assinada',
        artifactCode: `Error from server: admission webhook "verify-image" denied:
  image registry/payments:manual-fix has NO valid Cosign signature!`,
        latencyOrMetric: 'Defesa automática',
      },
    ],
    directorInsights: [
      'Usar tags mutáveis (`:latest` ou `:prod`) anula a assinatura — faz sempre deploy referenciando o digest `@sha256:...`.',
    ],
  },

  // --- 4 Previously Missing Core Concepts Upgraded to Authentic Wire-Level X-Rays ---
  'iam-oauth': {
    conceptId: 'iam-oauth',
    headline: 'OAuth 2.1 Authorization Code + PKCE e validação Stateless de JWT',
    realScenario:
      'Um utilizador faz login numa App Mobile/SPA e chama `/api/me`. Como funciona o PKCE e como a API valida o token sem consultar a BD de sessões a cada pedido?',
    concreteStack: 'IdP (Entra ID / Auth0 / Keycloak) · OAuth 2.1 PKCE · JWT RS256 · JWKS',
    recommendedSubmapId: 'cybersecurity-ai',
    stages: [
      {
        step: 1,
        title: 'Desafio PKCE no Início do Login',
        where: 'App Cliente → Authorization Server',
        icon: 'lock',
        summary:
          'A app gera um segredo aleatório local (`code_verifier`) e envia apenas o hash SHA-256 (`code_challenge`) no redirecionamento de login.',
        artifactLabel: 'Pedido de autorização PKCE',
        artifactCode: `GET /authorize?response_type=code&client_id=app-mobile
  &code_challenge=E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
  &code_challenge_method=S256&scope=openid profile payments:read`,
        latencyOrMetric: 'Imune a roubo de code',
      },
      {
        step: 2,
        title: 'Troca do Código + Verifier por Tokens',
        where: 'App → Token Endpoint (TLS)',
        icon: 'key',
        summary:
          'Após MFA/biometria, a app envia o `code` + `code_verifier` original; o IdP confirma `SHA256(verifier) == challenge` e emite Access Token (10 min) + Refresh Token.',
        artifactLabel: 'Payload descodificado do Access Token (JWT)',
        artifactCode: `{
  "iss": "https://auth.banco.pt", "sub": "usr_49102",
  "aud": "payments-api", "scope": "payments:read",
  "exp": 1766057720   // válido por apenas 10 minutos
}`,
        latencyOrMetric: 'RS256 assinado',
      },
      {
        step: 3,
        title: 'Validação Local da Assinatura via JWKS',
        where: 'API Gateway / Backend',
        icon: 'shield',
        summary:
          'A API verifica a assinatura RSA usando a chave pública em cache (`/.well-known/jwks.json`), `exp`, `iss` e `aud` em <0,3 ms sem rede.',
        artifactLabel: 'Validação obrigatória na API',
        artifactCode: `verifySignature(jwt, jwks[jwt.kid]); // NUNCA aceitar alg: "none"!
assert(jwt.aud === "payments-api" && jwt.exp > now());`,
        latencyOrMetric: '< 0,3 ms local',
      },
    ],
    directorInsights: [
      'Valida SEMPRE `iss`, `aud` e `alg` (evitando ataques de confusão de algoritmo) e nunca guardes Access Tokens em `localStorage` se houver risco XSS — prefere padrão BFF com cookie `HttpOnly + SameSite=Lax`.',
    ],
  },

  'cdn-edge': {
    conceptId: 'cdn-edge',
    headline: 'Como a CDN decide HIT vs MISS via Cache-Control, ETag e Stale-While-Revalidate',
    realScenario:
      'Um utilizador em Lisboa acede a uma loja alojada na Virgínia (EUA). Como baixa a latência de 180 ms para 12 ms sem mostrar preços desatualizados?',
    concreteStack: 'Anycast BGP → CDN Edge PoP (Lisboa) → HTTP Cache-Control / ETag → Origin',
    recommendedSubmapId: 'networking-protocols',
    stages: [
      {
        step: 1,
        title: 'Roteamento Anycast para o PoP Mais Próximo',
        where: 'BGP Anycast · PoP Lisboa',
        icon: 'globe',
        summary:
          'O mesmo IP público é anunciado em 300 cidades; o protocolo BGP encaminha o utilizador para Lisboa (12 ms) onde termina logo o TLS 1.3.',
        artifactLabel: 'Cabeçalhos de resposta em CACHE HIT',
        artifactCode: `HTTP/2 200 OK
cf-cache-status: HIT
age: 42
cache-control: public, max-age=60, stale-while-revalidate=300
etag: "v4-9a81f2"`,
        latencyOrMetric: '12 ms (Edge HIT)',
      },
      {
        step: 2,
        title: 'Revalidação Condicional (304 Not Modified)',
        where: 'Edge PoP → Origem (após 60 s)',
        icon: 'arrow-left-right',
        summary:
          'Quando o TTL expira, o Edge envia `If-None-Match: "v4-9a81f2"`. Se nada mudou, a origem responde `304` (0 bytes de corpo) poupando largura de banda.',
        artifactLabel: 'Validação condicional na origem',
        artifactCode: `GET /catalog.json  |  If-None-Match: "v4-9a81f2"
<-- HTTP/2 304 Not Modified (0 bytes transferidos!)`,
        latencyOrMetric: 'Zero egress de corpo',
      },
    ],
    directorInsights: [
      'Aplica sempre `Cache-Control: immutable, max-age=31536000` em ficheiros com hash no nome (`app.8f2a1c.js`) e `private, no-store` em respostas autenticadas.',
    ],
  },

  'git-version-control': {
    conceptId: 'git-version-control',
    headline: 'O Grafo Imutável (DAG) do Git: porque Rebase reescreve hashes e Squash mantém main limpo',
    realScenario:
      'Como guarda o Git internamente os teus commits e porque dá conflito fazer `git push` depois de um `rebase`?',
    concreteStack: 'Git Content-Addressable Store (Blobs, Trees, Commits SHA-1/256) · Branch Pointers',
    recommendedSubmapId: 'devops-platform',
    stages: [
      {
        step: 1,
        title: 'Um Branch é apenas um Ficheiro de 41 Bytes',
        where: '.git/refs/heads/main',
        icon: 'git-branch',
        summary:
          'Git não guarda "diffs" — cada Commit é um snapshot completo ligado ao commit pai (`parent`) por hash criptográfico.',
        artifactLabel: 'Estrutura interna real de um Commit',
        artifactCode: `commit 8c4a12f (HEAD -> feat/pix)
  tree   4b825dc...  (snapshot de ficheiros)
  parent 1a90e3b...  (commit anterior em main)
  msg    "feat: adiciona validação IBAN"`,
        latencyOrMetric: 'Branching em ~1 ms',
      },
      {
        step: 2,
        title: 'Rebase cria Novos Hashes (Nunca em Branches Partilhados)',
        where: 'Local Branch vs Remote Origin',
        icon: 'git-merge',
        summary:
          'Ao fazer `git rebase main`, o Git reaplica os teus commits sobre o novo `main` gerando novos `parent` e logo novos hashes SHA — exigindo `--force-with-lease` no teu branch privado.',
        artifactLabel: 'Fluxo seguro em equipa',
        artifactCode: `git fetch origin && git rebase origin/main
git push --force-with-lease   # seguro em branch pessoal (falha se alguém tocou!)`,
        latencyOrMetric: 'Histórico linear',
      },
    ],
    directorInsights: [
      'Em produção, `git bisect` encontra automaticamente o commit exato que introduziu um bug em `O(log N)` passos (1.000 commits testados em apenas 10 passos!).',
    ],
  },

  'graphql-webhooks': {
    conceptId: 'graphql-webhooks',
    headline: 'Anatomia de um Webhook Seguro em Produção (Assinatura HMAC + Fila + Idempotência)',
    realScenario:
      'A Stripe ou a SIBS envia um Webhook `payment.succeeded`. Como processar sem falhar o timeout de 5 segundos nem processar eventos falsificados ou duplicados?',
    concreteStack: 'HTTPS POST · HMAC-SHA256 Signature · Queue (SQS/Kafka) · Idempotency Store',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Verificação Criptográfica HMAC & Timestamp',
        where: 'Webhook Endpoint (Ingress)',
        icon: 'webhook',
        summary:
          'Valida a assinatura HMAC sobre o *raw body* e rejeita timestamps com mais de 5 minutos (proteção contra *Replay Attacks*).',
        artifactLabel: 'Cabeçalho real de Webhook assinado',
        artifactCode: `POST /webhooks/payments
X-Signature: t=1766057120,v1=7a9c4e2f8b...
// computeHMAC(secret, timestamp + "." + rawBody) === v1 (timingSafeEqual!)`,
        latencyOrMetric: '< 2 ms validação',
      },
      {
        step: 2,
        title: 'Aceitar Rápido (200 OK) → Fila → Deduplicar por Event ID',
        where: 'Queue + Worker Assíncrono',
        icon: 'check-circle',
        summary:
          'Nunca faças lógica pesada síncrona antes de responder 200 OK! Enfileira em <50 ms e deduplica no worker via `INSERT ... ON CONFLICT (event_id) DO NOTHING`.',
        artifactLabel: 'Deduplicação atómica no Worker',
        artifactCode: `INSERT INTO processed_webhooks (event_id) VALUES ('evt_9921')
  ON CONFLICT (event_id) DO NOTHING;  -- garante idempotência!`,
        latencyOrMetric: 'Resposta < 50 ms',
      },
    ],
    directorInsights: [
      'Assume sempre que Webhooks chegam duplicados e fora de ordem — guarda o `event_id` e compara timestamps/versões de estado antes de sobrescrever.',
    ],
  },
};
