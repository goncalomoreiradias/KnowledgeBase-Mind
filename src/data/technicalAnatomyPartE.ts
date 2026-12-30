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

  // --- 7 Cross-Sector Raw-Material IT Concepts (Wire-Level X-Rays) ---
  'iot-mqtt-scada-edge': {
    conceptId: 'iot-mqtt-scada-edge',
    headline: 'Como um contador inteligente ou PLC envia telemetria via MQTT v5 + mTLS sem expor a rede OT',
    realScenario:
      'Um concentrador de subestação (ex: EDP / E-REDES) ou gateway de fábrica (Autoeuropa) agrega 500 sensores via Modbus/OPC-UA e envia telemetria cifrada para a Cloud.',
    concreteStack: 'PLC/Smart Meter → Edge Gateway (OPC-UA) → IDMZ → MQTT v5 (mTLS 8883) → Kafka',
    recommendedSubmapId: 'case-energy-smartgrid',
    stages: [
      {
        step: 1,
        title: 'Handshake mTLS X.509 & Sessão Persistente MQTT',
        where: 'Edge Gateway → MQTT Broker (Porta 8883)',
        icon: 'lock',
        summary:
          'O equipamento autentica-se com certificado de cliente gravado em TPM e configura *Last Will & Testament (LWT)* para notificar caso perca energia.',
        artifactLabel: 'Pacote MQTT v5 CONNECT + LWT',
        artifactCode: `MQTT CONNECT  client_id="pt-subestacao-lx-042"  clean_start=false
  TLSv1.3 mTLS ClientCert: CN=pt-subestacao-lx-042 (HSM/TPM)
  WillTopic: "grid/pt/lx-042/status"  WillPayload: '{"state":"OFFLINE"}'`,
        latencyOrMetric: '1 ligação persistente',
      },
      {
        step: 2,
        title: 'Publicação Compacta QoS 1 (At-Least-Once)',
        where: 'Edge → Broker Topic Rule',
        icon: 'radio',
        summary:
          'O gateway envia apenas o payload binário/JSON em tópico hierárquico com cabeçalho de 2 bytes e aguarda `PUBACK`.',
        artifactLabel: 'Frame MQTT PUBLISH (QoS 1) & ACK',
        artifactCode: `PUBLISH topic="grid/pt/lx-042/meters/15m"  qos=1  pkt_id=4812
  {"meter":"PT0002918","ts":"2026-12-29T18:00Z","kwh":1.42,"v":231.4}
<-- PUBACK pkt_id=4812   // 4 bytes no fio`,
        latencyOrMetric: 'Overhead 2–4 bytes',
      },
      {
        step: 3,
        title: 'Bridge para Kafka & Escrita Idempotente em TSDB',
        where: 'MQTT Broker → Kafka → Time-Series DB',
        icon: 'activity',
        summary:
          'Regras no broker encaminham o evento para Kafka; consumidores fazem upsert idempotente `(meter_id, ts)` protegendo contra duplicados do `QoS 1`.',
        artifactLabel: 'Regra de roteamento no Broker',
        artifactCode: `SELECT *, topic(3) AS substation FROM 'grid/pt/+/meters/#'
  --> KAFKA topic="ami.readings.raw" key=payload.meter`,
        latencyOrMetric: '1M+ msgs/s',
      },
    ],
    directorInsights: [
      'Nunca coloques credenciais partilhadas num firmware: usa certificados X.509 individuais com revogação automática e *backoff + jitter* para sobreviver a apagões regionais.',
    ],
  },

  'video-streaming-hls-drm': {
    conceptId: 'video-streaming-hls-drm',
    headline: 'Anatomia de um Stream 4K em Direto: Manifesto HLS/CMAF, Cache CDN e Licença DRM',
    realScenario:
      'Um espectador carrega no canal de desporto numa Box TV ou App OTT. Como arranca o vídeo em <1 s sem derreter o datacenter central?',
    concreteStack: 'Origin Packager (CMAF) → Multi-CDN Edge → HLS `.m3u8` + DRM Widevine/FairPlay',
    recommendedSubmapId: 'case-telco-iptv-5g',
    stages: [
      {
        step: 1,
        title: 'Download do Master Playlist (ABR Ladder)',
        where: 'Player (Box / App) → CDN Edge PoP',
        icon: 'waves',
        summary:
          'O player descarrega o manifesto `.m3u8` que lista todas as qualidades disponíveis (360p a 4K HDR) e o URL do servidor DRM.',
        artifactLabel: 'Master Playlist HLS (`.m3u8`)',
        artifactCode: `#EXTM3U
#EXT-X-STREAM-INF:BANDWIDTH=1800000,RESOLUTION=960x540,CODECS="avc1.64001f"
540p/index.m3u8
#EXT-X-STREAM-INF:BANDWIDTH=14500000,RESOLUTION=3840x2160,CODECS="hvc1.2.4.L150"
2160p/index.m3u8`,
        latencyOrMetric: 'HIT CDN (~8 ms)',
      },
      {
        step: 2,
        title: 'Troca de Entitlement JWT por Chave DRM',
        where: 'Player CDM (Hardware TEE) → DRM License Server',
        icon: 'key',
        summary:
          'O módulo seguro do dispositivo (Widevine L1 / FairPlay) envia o token do cliente e recebe a chave AES-128 de decifragem diretamente em memória protegida.',
        artifactLabel: 'Pedido de Licença DRM (CENC)',
        artifactCode: `POST /drm/widevine/license
Authorization: Bearer eyJhbGciOiJFUzI1NiJ9... (sub_pkg="SPORTS_4K")
<-- 200 OK  [Encrypted CENC Key Payload valid for 24h]`,
        latencyOrMetric: '1× por sessão',
      },
      {
        step: 3,
        title: 'Fetch Contínuo de Chunks CMAF (Low-Latency)',
        where: 'Player ABR → CDN Edge Cache',
        icon: 'globe',
        summary:
          'O player puxa segmentos `.m4s` de 2 s (ou partes de 250 ms em LL-HLS), ajustando o bitrate em tempo real se o Wi-Fi/5G oscilar.',
        artifactLabel: 'Fetch de segmento cacheável na CDN',
        artifactCode: `GET /live/ch01/2160p/seg_88412.m4s
<-- HTTP/3 200 OK  x-cache: HIT  cache-control: public, max-age=3600`,
        latencyOrMetric: '99% Cache HIT',
      },
    ],
    directorInsights: [
      'A regra de ouro em vídeo OTT: **URLs de segmentos nunca podem ter `user_id` na query string**, caso contrário destróis a cache da CDN e mandas 1 milhão de pedidos à origem.',
    ],
  },

  'timeseries-telemetry-db': {
    conceptId: 'timeseries-telemetry-db',
    headline: 'Como uma Time-Series DB comprime 10× e faz Partition Pruning em milissegundos',
    realScenario:
      'Precisas de guardar leituras de 15 em 15 minutos de 6 milhões de contadores ou métricas de 50 000 antenas e calcular médias instantâneas sem encher o disco.',
    concreteStack: 'Hypertables / Chunks Temporais · Delta-of-Delta + Gorilla XOR · Continuous Aggregates',
    recommendedSubmapId: 'databases-deep',
    stages: [
      {
        step: 1,
        title: 'Particionamento Automático em Chunks Temporais',
        where: 'Motor TSDB (TimescaleDB / ClickHouse)',
        icon: 'activity',
        summary:
          'Cada escrita vai automaticamente para o chunk ativo do dia/hora; chunks antigos ficam selados e comprimidos em formato colunar.',
        artifactLabel: 'Definição de Hypertable + Compressão + Retenção',
        artifactCode: `SELECT create_hypertable('meter_readings', 'ts', chunk_time_interval => INTERVAL '1 day');
ALTER TABLE meter_readings SET (timescaledb.compress, timescaledb.compress_segmentby = 'meter_id');
SELECT add_compression_policy('meter_readings', INTERVAL '7 days');
SELECT add_retention_policy('meter_readings', INTERVAL '90 days'); -- DROP instantâneo!`,
        latencyOrMetric: '10× – 20× menos disco',
      },
      {
        step: 2,
        title: 'Consulta com Partition Pruning & Time Bucket',
        where: 'Query Engine / Continuous Aggregate',
        icon: 'gauge',
        summary:
          'A query lê apenas os 2 chunks das últimas 48h (ignorando 88 chunks) ou consulta uma vista materializada contínua em O(1).',
        artifactLabel: 'Agregação temporal otimizada',
        artifactCode: `SELECT time_bucket('1 hour', ts) AS hour, avg(kw) AS avg_kw, max(kw) AS peak_kw
FROM meter_readings
WHERE meter_id = 'PT0002918' AND ts >= NOW() - INTERVAL '48 hours'
GROUP BY hour ORDER BY hour DESC;`,
        latencyOrMetric: '< 15 ms (pruned)',
      },
    ],
    directorInsights: [
      'Vigiar a cardinalidade das tags/labels é obrigatório: uma única label com `request_id` ou `session_id` rebenta a memória de qualquer TSDB em minutos.',
    ],
  },

  'ml-feature-store-realtime': {
    conceptId: 'ml-feature-store-realtime',
    headline: 'Budget de 40 ms num Motor Antifraude: Flink Windowing → Redis Online Store → ONNX',
    realScenario:
      'Um cartão passa num terminal em Paris 12 minutos depois de ter sido usado em Lisboa. Como decide o modelo ML bloquear em menos de 50 ms?',
    concreteStack: 'Kafka → Apache Flink (Windowing) → Redis Online Store → ONNX Runtime (<10 ms)',
    recommendedSubmapId: 'case-digital-banking-fraud',
    stages: [
      {
        step: 1,
        title: 'Agregação Contínua em Streaming (Offline & Online Sync)',
        where: 'Apache Flink → Redis Online Store',
        icon: 'zap',
        summary:
          'Flink mantém janelas deslizantes por `card_hash` (5 min, 1 h, 24 h) e escreve o vetor atualizado no Redis em tempo real.',
        artifactLabel: 'Atualização de features em Redis Hash',
        artifactCode: `HSET feat:card:9f82a1 tx_cnt_5m 3 distinct_countries_1h 2
  last_geo "38.72,-9.13" avg_ticket_90d 42.50  EXPIRE 86400`,
        latencyOrMetric: '< 200 ms freshness',
      },
      {
        step: 2,
        title: 'Leitura Batch O(1) + Inferência ONNX Síncrona',
        where: 'Fraud Scoring API (Caminho Crítico)',
        icon: 'brain',
        summary:
          'Ao chegar a autorização ISO 8583 / SEPA, a API faz `HGETALL` em 3 ms, corre o modelo XGBoost/ONNX em 4 ms e aplica regras determinísticas.',
        artifactLabel: 'Trace real de uma decisão em 14 ms',
        artifactCode: `[t+0ms]  POST /score  {card:"9f82a1", amount:890.00, city:"Paris"}
[t+3ms]  Redis HGETALL feat:card:9f82a1 -> geo_velocity=7200 km/h!
[t+7ms]  ONNX XGBoost -> fraud_prob=0.964
[t+14ms] 200 OK {"decision":"BLOCK_OR_STEP_UP","reason":"IMPOSSIBLE_TRAVEL"}`,
        latencyOrMetric: '14 ms p99 total',
      },
    ],
    directorInsights: [
      'Coloca SEMPRE um timeout rígido (ex: 15 ms) no Online Feature Store com regras de fallback determinísticas — a indisponibilidade de ML nunca pode travar 100% dos pagamentos.',
    ],
  },

  'double-entry-ledger-oms': {
    conceptId: 'double-entry-ledger-oms',
    headline: 'Transação Atómica Double-Entry + Hold/Capture: porque um Ledger nunca perde 1 cêntimo',
    realScenario:
      'Dois pedidos chegam no mesmo milissegundo para comprar a última unidade de stock ou gastar os últimos 50 € de uma carteira. Como garantir zero overselling e auditoria total?',
    concreteStack: 'PostgreSQL ACID · Idempotency-Key · Append-Only Journal · Materialized Balance',
    recommendedSubmapId: 'case-digital-banking-fraud',
    stages: [
      {
        step: 1,
        title: 'Validação de Idempotência & Lock da Conta/SKU',
        where: 'Ledger / OMS Service → PostgreSQL',
        icon: 'lock',
        summary:
          'Tudo ocorre numa única transação SQL: verifica `idempotency_key` e bloqueia a linha do saldo/stock para serializar concorrência.',
        artifactLabel: 'Transação ACID Double-Entry (Fase 1: HOLD)',
        artifactCode: `BEGIN;
INSERT INTO idempotency_keys (key) VALUES ('pay_8841a') ON CONFLICT DO NOTHING;
SELECT available FROM account_balances WHERE id = 'acc_user_1' FOR UPDATE; -- >= 50.00
INSERT INTO journal_entries (tx_id, account_id, delta) VALUES
  ('tx_901', 'acc_user_1',      -50.00),  -- Débito Disponível
  ('tx_901', 'acc_user_1_hold', +50.00);  -- Crédito Reservado (Σ = 0!)
UPDATE account_balances SET available = available - 50.00, held = held + 50.00
  WHERE id = 'acc_user_1';
COMMIT;`,
        latencyOrMetric: 'Σ(D + C) = 0 garantido',
      },
      {
        step: 2,
        title: 'Liquidação (Capture) ou Estorno Imutável',
        where: 'Settlement Worker / Outbox',
        icon: 'check-circle',
        summary:
          'Quando o pagamento/expedição confirma, o valor passa de `held` para a conta destino (`merchant`/`shipped`). Nenhum registo antigo é apagado.',
        artifactLabel: 'Fase 2: POSTED + Reconciliação',
        artifactCode: `-- Nunca UPDATE/DELETE em journal_entries! Apenas novos lançamentos:
INSERT INTO journal_entries (tx_id, account_id, delta) VALUES
  ('tx_901_cap', 'acc_user_1_hold', -50.00),
  ('tx_901_cap', 'acc_merchant_44', +50.00);`,
        latencyOrMetric: '100% auditável',
      },
    ],
    directorInsights: [
      'Se uma conta central (ex: taxas do banco ou SKU viral) receber >1 000 TPS, aplica **Bucket Sharding** (dividir em 16 sub-contas) para eliminar a fila de locks `FOR UPDATE`.',
    ],
  },

  'offline-first-crdt-sync': {
    conceptId: 'offline-first-crdt-sync',
    headline: 'Como um POS ou App de Campo escreve em 0 ms offline e sincroniza sem conflitos',
    realScenario:
      'A fibra de uma loja cai durante 3 horas ou um técnico trabalha numa cave sem 4G. Como continuam as vendas/ordens de trabalho sem perder um único registo?',
    concreteStack: 'SQLite WAL (SQLCipher) → Mutation Outbox Queue (UUIDv7 + HLC) → Delta Sync API',
    recommendedSubmapId: 'case-retail-omnichannel',
    stages: [
      {
        step: 1,
        title: 'Escrita Local Instantânea em SQLite + Fila de Mutações',
        where: 'Dispositivo (POS / Tablet) — Sem Rede',
        icon: 'smartphone',
        summary:
          'A UI grava localmente numa transação SQLite (estado local + registo na `sync_outbox` com UUIDv7 e relógio lógico HLC) em <3 ms.',
        artifactLabel: 'Transação local offline no dispositivo',
        artifactCode: `BEGIN IMMEDIATE; -- SQLite local encriptado (SQLCipher)
INSERT INTO work_orders (id, status, notes) VALUES ('wo_771', 'CLOSED', 'Cabo substituído');
INSERT INTO sync_outbox (mutation_id, hlc, payload)
  VALUES ('0194b1a2-7c00...', '2026-12-29T18:05:00Z#001#dev42', '{"op":"CLOSE","id":"wo_771"}');
COMMIT;`,
        latencyOrMetric: '< 3 ms local (0 rede)',
      },
      {
        step: 2,
        title: 'Reconexão, Push Idempotente & Merge Granular/CRDT',
        where: 'Sync Engine → Backend Central',
        icon: 'arrow-left-right',
        summary:
          'Ao voltar a rede, o worker envia o lote ordenado; o servidor deduplica por `mutation_id`, faz merge por campo/CRDT e devolve o cursor de deltas remotos.',
        artifactLabel: 'Protocolo Delta Sync Bidirecional',
        artifactCode: `POST /api/sync/batch
{ "client_cursor": 98412, "mutations": [{ "mutation_id": "0194b1a2...", "op": "CLOSE" }] }
<-- 200 OK { "acked": ["0194b1a2..."], "new_cursor": 98455, "deltas": [...] }`,
        latencyOrMetric: 'Zero perda de dados',
      },
    ],
    directorInsights: [
      'CRDTs resolvem convergência de dados (texto, checklists, notas), mas **invariantes físicos (stock esgotado, saldo bancário)** exigem sempre regras explícitas de reconciliação/compensação no servidor.',
    ],
  },

  'idp-platform-engineering': {
    conceptId: 'idp-platform-engineering',
    headline: 'Como um Golden Path aprovisiona um serviço regulado em 15 minutos com Guardrails',
    realScenario:
      'Uma squad precisa de lançar uma nova API com Postgres, observabilidade e compliance DORA/ISO27001 sem abrir 12 tickets nem esperar 4 semanas.',
    concreteStack: 'Backstage Portal → GitHub Template → Crossplane/Terraform → ArgoCD + Kyverno',
    recommendedSubmapId: 'devops-platform',
    stages: [
      {
        step: 1,
        title: 'Scaffolding Self-Service no Portal IDP',
        where: 'Backstage / Developer Portal',
        icon: 'rocket',
        summary:
          'O developer preenche 4 campos (nome, equipa owner, tier de criticidade, BD necessária) e o template gera o repo completo com `catalog-info.yaml`.',
        artifactLabel: 'Pedido Declarativo de Plataforma (Golden Path)',
        artifactCode: `apiVersion: platform.acme.io/v1alpha1
kind: ManagedService
metadata: { name: billing-api, owner: squad-energia }
spec:
  runtime: java-21-golden
  database: { engine: postgres-16, tier: ha-encrypted, backupRpo: 5m }
  complianceProfile: dora-nis2-strict`,
        latencyOrMetric: 'Zero tickets manuais',
      },
      {
        step: 2,
        title: 'Reconciliação Automática + Guardrails Policy-as-Code',
        where: 'Crossplane / Terraform + Kyverno + ArgoCD',
        icon: 'shield',
        summary:
          'O Control Plane cria a BD cifrada com IAM mínimo, injeta OpenTelemetry/dashboards e valida policies (zero buckets públicos, SBOM assinado).',
        artifactLabel: 'Scorecard de Prontidão Automático',
        artifactCode: `[PASS] TLS 1.3 + mTLS ativo      [PASS] SBOM & Cosign verificado
[PASS] FinOps Cost-Center tag    [PASS] SLO 99.95% + PagerDuty ligado
--> Serviço LIVE em staging + catálogo atualizado em 14m 20s`,
        latencyOrMetric: '15 min vs. 4 semanas',
      },
    ],
    directorInsights: [
      'A melhor métrica de uma IDP não é o número de ferramentas instaladas — é a **redução real do tempo do primeiro PR até produção** e a taxa de adoção voluntária pelas equipas.',
    ],
  },

  // --- 6 Applied Cryptography Wire-Level X-Rays ---
  'crypto-symmetric-aead': {
    conceptId: 'crypto-symmetric-aead',
    headline: 'Anatomia de um Bloco AES-256-GCM: Nonce único (12 B) + AAD + Ciphertext + Auth Tag (16 B)',
    realScenario:
      'Precisas de cifrar o IBAN de um cliente na base de dados garantindo que ninguém lê o valor nem consegue copiar o campo cifrado de um utilizador para outro.',
    concreteStack: 'AES-256-GCM (AES-NI) · CSPRNG Nonce 96-bit · AAD Context Binding · 128-bit Tag',
    recommendedSubmapId: 'cryptography-applied',
    stages: [
      {
        step: 1,
        title: 'Geração de Nonce Único + Vínculo de Contexto (AAD)',
        where: 'Biblioteca Criptográfica (OpenSSL / Node / Go)',
        icon: 'lock',
        summary:
          'Gera-se um Nonce aleatório de 12 bytes e vincula-se `user_id` como AAD (não cifrado, mas protegido pela Auth Tag).',
        artifactLabel: 'Chamada AEAD AES-256-GCM com AAD',
        artifactCode: `nonce = randomBytes(12)  // NUNCA reutilizar com a mesma chave!
aad   = "tenant:pt01|user:49102|col:iban"
{ ciphertext, authTag } = AES_256_GCM.encrypt(dek, nonce, "PT500002...", aad)`,
        latencyOrMetric: '< 5 µs (AES-NI)',
      },
      {
        step: 2,
        title: 'Envelope Armazenado & Verificação Fail-Fast na Leitura',
        where: 'Base de Dados / Storage',
        icon: 'shield',
        summary:
          'Guarda-se `alg + kid + nonce + ciphertext + authTag`. Se 1 bit mudar (ou se colarem o valor noutro `user_id`), `decrypt()` lança erro imediato.',
        artifactLabel: 'Formato versionado (Crypto-Agile)',
        artifactCode: `{ "alg": "A256GCM", "kid": "dek-2026-q4",
  "iv": "9f1a82c4...", "ct": "77e1b0...", "tag": "4c90a1..." }
// Se alguém copiar para user:99999 -> ERROR: Unsupported state / Tag mismatch!`,
        latencyOrMetric: 'Confidencialidade + Integridade',
      },
    ],
    directorInsights: [
      'Nunca uses `AES-ECB`, nunca guardes um IV estático no código e vincula sempre o `tenant_id/record_id` no campo AAD para impedir troca de registos cifrados na BD.',
    ],
  },

  'crypto-asymmetric-rsa-ecc': {
    conceptId: 'crypto-asymmetric-rsa-ecc',
    headline: 'RSA-3072 vs. Curvas Elípticas (ECC 256-bit): porque 32 bytes de ECC batem 384 bytes de RSA',
    realScenario:
      'Vais emitir certificados TLS e chaves SSH/Passkey para 5 milhões de dispositivos móveis e servidores. Porque escolher Curve25519 / P-256 em vez de RSA clássico?',
    concreteStack: 'Curve25519 (X25519 / Ed25519) · NIST P-256 · Encriptação Híbrida (ECC + AES-GCM)',
    recommendedSubmapId: 'cryptography-applied',
    stages: [
      {
        step: 1,
        title: 'Comparação Real de Chaves & Custo Computacional',
        where: 'Geração de Par Assimétrico (d, Q = d·G)',
        icon: 'key',
        summary:
          'Para a mesma força criptográfica de 128 bits, ECC usa uma chave pública de apenas 32 bytes (vs. 384 bytes no RSA-3072) e assina ~10× mais depressa.',
        artifactLabel: 'Benchmark real em servidor moderno',
        artifactCode: `RSA-3072 : PubKey = 384 bytes | Assinatura = 384 bytes | ~4.2 ms/sign
Ed25519  : PubKey =  32 bytes | Assinatura =  64 bytes | ~0.04 ms/sign (100x mais rápido!)
P-256    : PubKey =  64 bytes | Assinatura =  64 bytes | Padrão FIPS / Passkeys`,
        latencyOrMetric: '12× menor · 10–100× rápido',
      },
      {
        step: 2,
        title: 'Encriptação Híbrida (Como Funciona na Vida Real)',
        where: 'Emissor → Recetor',
        icon: 'arrow-left-right',
        summary:
          'Nunca cifres ficheiros grandes com RSA/ECC: usa a chave pública do recetor apenas para derivar/embrulhar uma chave AES de 32 bytes, que cifra o ficheiro inteiro.',
        artifactLabel: 'Fluxo Híbrido (HPKE / X25519 + AES-GCM)',
        artifactCode: `1. eph_priv, eph_pub = X25519.generateKeyPair()
2. shared = X25519(eph_priv, recipient_pub) -> aesKey = HKDF(shared)
3. ct, tag = AES_256_GCM.encrypt(aesKey, nonce, payload_100MB)
4. Enviar: { eph_pub (32 B), nonce (12 B), ct (100 MB), tag (16 B) }`,
        latencyOrMetric: 'Velocidade AES + Segurança ECC',
      },
    ],
    directorInsights: [
      'A resposta de ouro em entrevistas e RFCs: "Assimétrica (ECC) para identidade e troca de chave; Simétrica (AES-GCM/ChaCha20) para os dados reais."',
    ],
  },

  'crypto-hashing-hmac-kdf': {
    conceptId: 'crypto-hashing-hmac-kdf',
    headline: 'Anatomia de um Hash Argon2id com Salt vs. Verificação HMAC em Tempo Constante',
    realScenario:
      'Como guardar passwords de clientes de forma imune a GPUs e como validar Webhooks bancários sem vulnerabilidade de timing?',
    concreteStack: 'Argon2id (Memory-Hard KDF) · 128-bit Salt · HMAC-SHA256 · timingSafeEqual',
    recommendedSubmapId: 'cryptography-applied',
    stages: [
      {
        step: 1,
        title: 'Armazenamento Seguro de Password (Argon2id + Salt)',
        where: 'Auth Service → Tabela users (BD)',
        icon: 'fingerprint',
        summary:
          'A string guardada na BD inclui o algoritmo, memória (64 MB), iterações, o salt único em Base64 e o hash derivado — nunca a password original.',
        artifactLabel: 'String PHC real guardada na BD',
        artifactCode: `$argon2id$v=19$m=65536,t=3,p=4$c29tZXNhbHQ$9f82a1e4c7...
  │        │    │       │ │   └─ Salt único (16 B)
  │        │    │       │ └─ 4 threads paralelas
  │        │    │       └─ 3 iterações
  │        │    └─ 64 MB RAM obrigatórios (trava GPUs!)
  └─ Algoritmo memory-hard resistente a side-channel`,
        latencyOrMetric: '~180 ms/login',
      },
      {
        step: 2,
        title: 'Verificação HMAC Anti-Timing em Webhooks',
        where: 'API Ingress / Webhook Handler',
        icon: 'shield',
        summary:
          'Recalcula o HMAC sobre `timestamp + "." + rawBody` e compara com `timingSafeEqual` (nunca `===`).',
        artifactLabel: 'Validação correta sem Timing Side-Channel',
        artifactCode: `expected = HMAC_SHA256(webhookSecret, ts + "." + rawBody)
// NUNCA usar (expected === headerSig)! Usar tempo constante:
if (!crypto.timingSafeEqual(expected, headerSig)) return 401`,
        latencyOrMetric: 'Imune a timing attacks',
      },
    ],
    directorInsights: [
      'Se alguém na tua equipa propuser guardar passwords com `SHA-256(password + salt)`, bloqueia no code review: SHA-256 é demasiado rápido — exige **Argon2id** (ou `bcrypt`).',
    ],
  },

  'crypto-key-exchange-pfs': {
    conceptId: 'crypto-key-exchange-pfs',
    headline: 'Handshake TLS 1.3 (1-RTT) com ECDHE X25519: como nasce o Perfect Forward Secrecy',
    realScenario:
      'O que acontece exatamente nos primeiros 30 ms quando o browser liga ao banco por HTTPS e porque o tráfego gravado hoje continua seguro mesmo se o certificado vazar em 2029?',
    concreteStack: 'TLS 1.3 (RFC 8446) · ECDHE X25519 · HKDF-Expand · Ephemeral RAM Zeroize',
    recommendedSubmapId: 'cryptography-applied',
    stages: [
      {
        step: 1,
        title: 'ClientHello & ServerHello: Troca de Chaves Efémeras (1-RTT)',
        where: 'Browser ↔ Edge / Load Balancer',
        icon: 'arrow-left-right',
        summary:
          'Cada lado envia a sua chave pública efémera (`A = a·G`, `B = b·G`) válida apenas para esta ligação; o servidor assina o handshake com o certificado para provar identidade.',
        artifactLabel: 'Troca ECDHE no fio (TLS 1.3)',
        artifactCode: `Client -> Server: ClientHello + key_share(X25519: A = a·G)
Server -> Client: ServerHello + key_share(X25519: B = b·G)
                  + Certificate(banco.pt) + CertificateVerify(Sign_priv)`,
        latencyOrMetric: '1 RTT (~25 ms)',
      },
      {
        step: 2,
        title: 'Segredo Partilhado & Destruição de Chaves (PFS)',
        where: 'Memória RAM de ambos os lados',
        icon: 'lock',
        summary:
          'Ambos calculam `S = a·b·G`, derivam chaves `AES-256-GCM` via HKDF e apagam `a`, `b` e `S` da RAM ao fechar a sessão.',
        artifactLabel: 'Derivação HKDF + Zeroize',
        artifactCode: `S = X25519(a, B) === X25519(b, A)   // nunca passou na rede!
trafficKeys = HKDF_Expand(S, "tls13 app traffic")
// Ao terminar sessão: zeroize(a, b, S) -> Forward Secrecy garantido!`,
        latencyOrMetric: 'Passado indecifrável',
      },
    ],
    directorInsights: [
      'Confirma nos teus Load Balancers que `TLS_RSA_*` (sem `ECDHE`) está desativado e não atives `0-RTT Early Data` em endpoints `POST` financeiros (risco de replay).',
    ],
  },

  'crypto-digital-signatures-jwt': {
    conceptId: 'crypto-digital-signatures-jwt',
    headline: 'Como um JWT Assinado (ES256/EdDSA) é Validado em <0,3 ms e o Bug Fatal do `alg: none`',
    realScenario:
      'O Identity Provider emite um token para a App Mobile. Como valida o API Gateway a autenticidade sem perguntar ao IdP em cada pedido — e quais os bugs mais perigosos?',
    concreteStack: 'JWS (ES256 / Ed25519) · JWKS `kid` Rotation · Strict Algorithm Allowlist',
    recommendedSubmapId: 'cryptography-applied',
    stages: [
      {
        step: 1,
        title: 'Assinatura com Chave Privada (Apenas no IdP)',
        where: 'Identity Provider (HSM / KMS)',
        icon: 'key',
        summary:
          'O IdP assina `Base64(header) + "." + Base64(payload)` com a chave privada `kid="key-2026-12"`. O payload fica legível (Base64), mas inviolável.',
        artifactLabel: 'Estrutura de um JWS (3 partes)',
        artifactCode: `HEADER : {"alg":"ES256","typ":"JWT","kid":"key-2026-12"}
PAYLOAD: {"sub":"usr_491","scope":"pay:write","exp":1767115800}
SIG    : ECDSA_P256_Sign(privKey, SHA256(header + "." + payload))`,
        latencyOrMetric: '64 bytes (ES256/Ed25519)',
      },
      {
        step: 2,
        title: 'Verificação Stateless Local + Defesa contra Algorithm Confusion',
        where: 'API Gateway / Microserviço',
        icon: 'check-circle',
        summary:
          'O serviço busca a chave pública pelo `kid` na cache JWKS, exige `alg === "ES256"` (allowlist rígida) e verifica a assinatura localmente.',
        artifactLabel: 'Verificação segura em produção',
        artifactCode: `pubKey = jwksCache.get(header.kid)
jwt.verify(token, pubKey, {
  algorithms: ["ES256"],  // bloqueia "alg":"none" e confusão HS256!
  issuer: "https://auth.empresa.pt", audience: "payments-api"
})`,
        latencyOrMetric: '< 0,3 ms · 0 chamadas rede',
      },
    ],
    directorInsights: [
      'Regra universal de segurança JWT: **nunca confies no campo `alg` que vem dentro do token** — impõe sempre `algorithms: ["ES256"]` (ou `EdDSA`/`RS256`) no lado do servidor.',
    ],
  },

  'crypto-envelope-hsm-pqc': {
    conceptId: 'crypto-envelope-hsm-pqc',
    headline: 'Envelope Encryption (DEK + KEK no HSM) & Handshake Híbrido Pós-Quântico (ML-KEM-768)',
    realScenario:
      'Como cifrar 50 TB na Cloud com chave própria do cliente (BYOK), rotação instantânea e proteção contra "Harvest Now, Decrypt Later"?',
    concreteStack: 'DEK (AES-256-GCM Local) · KEK (KMS/HSM FIPS 140-3) · Hybrid X25519MLKEM768',
    recommendedSubmapId: 'cryptography-applied',
    stages: [
      {
        step: 1,
        title: 'Envelope Encryption: KMS Gera & Embrulha a DEK',
        where: 'App / Storage ↔ Cloud KMS / HSM',
        icon: 'lock',
        summary:
          'A KEK nunca sai do HSM; o KMS gera uma DEK de 32 bytes e devolve-a em claro (para cifrar em RAM) e cifrada (para guardar junto ao ficheiro).',
        artifactLabel: 'Fluxo Envelope Encryption (DEK / KEK)',
        artifactCode: `1. KMS.GenerateDataKey(KEK_id="arn:kms:byok-pt")
   --> { DEK_plain (32 B), DEK_encrypted (wrapped by HSM) }
2. ciphertext = AES_256_GCM.encrypt(DEK_plain, nonce, file_500MB)
3. zeroize(DEK_plain)  // apaga da RAM imediatamente!
4. Guardar no S3/BD: { ciphertext, DEK_encrypted, KEK_id }`,
        latencyOrMetric: 'Zero dados enviados ao KMS',
      },
      {
        step: 2,
        title: 'Proteção Pós-Quântica Híbrida já Ativa em TLS 1.3',
        where: 'Gateway Edge / CDN (Chrome / Cloudflare)',
        icon: 'shield-alert',
        summary:
          'Combina `X25519` (ECC clássico) com `ML-KEM-768` (retículos pós-quânticos NIST FIPS 203) no mesmo handshake 1-RTT.',
        artifactLabel: 'Negociação TLS Híbrida Pós-Quântica',
        artifactCode: `TLS 1.3 Supported Group: X25519MLKEM768 (0x11ec)
  Classical Secret (X25519)    : 32 bytes
  Post-Quantum Secret (ML-KEM) : 32 bytes (encapsulado em 1088 B)
  SessionKey = HKDF(Classical || PostQuantum) // seguro se 1 falhar!`,
        latencyOrMetric: 'Imune a "Harvest Now"',
      },
    ],
    directorInsights: [
      'Não chames `KMS.Decrypt()` em cada pedido HTTP (vai dar HTTP 429 e fatura enorme) — usa **Data Key Caching** em RAM com TTL curto e rotação automática de DEKs.',
    ],
  },
};


