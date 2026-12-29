import type { Concept } from '../types/schema';

export const CONCEPTS_SENIOR_ENGINEERING: Concept[] = [
  {
    id: 'db-indexes-mvcc-locks',
    name: 'Índices (B-Tree/GIN), MVCC, Locks & Query Plans',
    shortName: 'Índices, MVCC & Locks',
    domainId: 'databases',
    submapIds: ['databases-tree', 'production-internals-db-os'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'database',
    tags: ['btree', 'gin', 'mvcc', 'vacuum', 'locks', 'deadlock', 'explain', 'postgresql', 'oracle', 'performance'],
    aliases: ['B-Tree Index', 'EXPLAIN ANALYZE', 'MVCC & Vacuum', 'Row Locks & Deadlocks'],
    oneLiner:
      'O que separa uma query de 2 ms de um incidente de CPU a 100%: árvores B-Tree, isolamento MVCC sem bloquear leitores, planos de execução e prevenção de deadlocks.',
    shortDescription:
      'As bases de dados relacionais rápidas não "procuram linha a linha": usam estruturas em árvore (**B-Tree**, **GIN**, **BRIN**) para localizar registos em `O(log N)` saltos e **MVCC (Multi-Version Concurrency Control)** para permitir leituras concorrentes enquanto outras transações escrevem.',
    whyItExists:
      'Sem índices, um `SELECT` numa tabela de 50 milhões de linhas faz *Full Table Scan* (segundos e I/O saturado). Sem MVCC, leituras bloqueariam escritas e vice-versa, paralisando sistemas OLTP com centenas de utilizadores simultâneos.',
    businessAnalogy:
      'O índice B-Tree é o índice remissivo ordenado de uma enciclopédia de 10.000 páginas; sem ele, para encontrar uma palavra terias de ler o livro inteiro da página 1 à 10.000.',
    deepDive:
      'Em produção, três detalhes distinguem engenheiros seniores:\n• **Ordem das colunas em índices compostos `(a, b)`**: Serve queries com `WHERE a = ?` e `WHERE a = ? AND b = ?`, mas **NÃO** acelera `WHERE b = ?` isolado (regra do prefixo esquerdo).\n• **MVCC & Autovacuum (PostgreSQL)**: Um `UPDATE` não sobrescreve a linha no lugar — cria uma nova versão (*tuple*) e marca a antiga como morta. Se transações longas ficarem abertas ou o `autovacuum` atrasar, acumula-se *table bloat* e degradação severa.\n• **Níveis de Isolamento & Deadlocks**: `Read Committed` (default em Postgres/Oracle) evita *dirty reads* mas permite *non-repeatable reads*; `SELECT ... FOR UPDATE` adquire locks de linha — se duas transações trancarem `(A → B)` e `(B → A)` em ordem oposta, nasce um **Deadlock**.',
    historicalContext:
      'Árvores B-Tree foram inventadas por Rudolf Bayer e Edward McCreight em 1970 e continuam a ser o pilar físico de quase todas as bases de dados relacionais modernas (PostgreSQL, Oracle, MySQL InnoDB, SQL Server).',
    howItWorks: [
      'O otimizador analisa estatísticas da tabela e escolhe entre **Seq Scan**, **Index Scan** ou **Index-Only Scan** (visível via `EXPLAIN (ANALYZE, BUFFERS)`).',
      'Um **B-Tree** desce 3–4 níveis em memória (páginas de 8 KB) até ao ponteiro físico da linha (*ctid*) em ~1–2 ms.',
      'No **MVCC**, cada transação recebe um *snapshot* (XID): leitores nunca bloqueiam escritores e escritores nunca bloqueiam leitores.',
      'O **Connection Pooler (PgBouncer)** em modo *transaction pooling* multiplexa milhares de ligações de apps sobre dezenas de processos reais da BD.',
    ],
    comparisons: [
      {
        targetName: 'B-Tree vs GIN vs BRIN',
        difference: 'B-Tree serve igualdade/intervalos (`=`, `<`, `BETWEEN`); GIN indexa JSONB/arrays/texto; BRIN guarda apenas min/max por bloco físico.',
        whenToUse: 'B-Tree por omissão em OLTP; GIN para colunas JSONB/pesquisa textual; BRIN para tabelas append-only gigantes ordenadas por timestamp.',
      },
      {
        targetName: 'Index Scan vs Index-Only Scan (Covering Index)',
        difference: 'Index Scan lê o índice e depois vai à tabela (heap) buscar colunas extra; Covering Index (`INCLUDE`) responde direto do índice.',
        whenToUse: 'Usa `INCLUDE (...)` em queries críticas de altíssima frequência para cortar I/O de heap a metade.',
      },
    ],
    vendorMappings: [
      { vendorId: 'postgresql', vendorName: 'PostgreSQL', productName: 'B-Tree / GIN / BRIN + MVCC + PgBouncer', role: 'Motor OLTP open-source com controlo fino de índices e EXPLAIN BUFFERS', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'oracle', vendorName: 'Oracle', productName: 'Oracle Undo Segments + Bitmap/B-Tree + AWR', role: 'MVCC via Undo Tablespace e diagnóstico histórico AWR', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'mysql', vendorName: 'MySQL', productName: 'InnoDB Clustered Primary Key Index', role: 'Tabela armazenada fisicamente dentro da B-Tree da chave primária', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Adicionar `CREATE INDEX CONCURRENTLY` em produção para evitar bloquear escritas na tabela durante a criação do índice.',
      'Resolver picos de latência em checkout trocando UUIDv4 aleatórios (fragmentação de páginas B-Tree) por UUIDv7 ordenados no tempo.',
    ],
    keyTakeaway:
      'Nunca "adivinhes" porque uma query está lenta: corre `EXPLAIN (ANALYZE, BUFFERS)`, verifica se o índice respeita o prefixo esquerdo e controla sempre o tamanho das pools de ligação.',
    productionMetrics: [
      { label: 'B-Tree Lookup (100M linhas)', value: '~1–3 ms', note: '3–4 saltos de páginas de 8 KB' },
      { label: 'Full Table Scan (100M linhas)', value: '3–15 seg', note: 'Satura disco e buffer pool' },
      { label: 'Conexões ativas ótimas/BD', value: '~2×–4× vCPUs', note: 'Usa PgBouncer acima disto' },
    ],
    failureModes: [
      {
        symptom: 'CPU da base de dados dispara para 100% e timeouts em cascata após um deploy.',
        rootCause: 'Nova query ou alteração de tipo (`WHERE id::text = ...`) impediu o uso do índice (Seq Scan) ou `CREATE INDEX` sem `CONCURRENTLY` adquiriu lock exclusivo.',
        mitigation: 'Identificar query em `pg_stat_activity`, cancelar/reverter deploy e criar índice com `CONCURRENTLY`.',
      },
      {
        symptom: 'Latência degrada gradualmente ao longo de semanas mesmo sem mais tráfego.',
        rootCause: 'Transação `idle in transaction` aberta bloqueou o `autovacuum`, acumulando milhões de dead tuples (*table bloat*).',
        mitigation: 'Configurar `idle_in_transaction_session_timeout`, afinar autovacuum por tabela quente e monitorizar `n_dead_tup`.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que `UUIDv4` como Primary Key degrada a performance de escrita em tabelas grandes face a `UUIDv7` ou `BIGSERIAL`?',
        level: 'Sénior',
        answer:
          'O `UUIDv4` é completamente aleatório: cada `INSERT` acerta numa página B-Tree aleatória espalhada pelo disco, provocando *page splits* constantes e expulsando páginas úteis da RAM (Buffer Pool). O `UUIDv7` começa com timestamp ordenado — todas as inserções acontecem na última página da árvore, mantendo localidade em RAM.',
      },
      {
        question: 'Se tenho um índice em `(tenant_id, created_at)` e faço `WHERE created_at > NOW() - INTERVAL \'1 day\'`, o índice é usado?',
        level: 'Júnior',
        answer:
          'Regra geral, não! Num índice B-Tree composto `(A, B)`, os dados estão ordenados primeiro por `A` e só dentro de cada `A` por `B`. Sem filtrar por `tenant_id`, o motor não consegue saltar diretamente para as datas sem varrer todos os tenants.',
      },
    ],
  },
  {
    id: 'db-sharding-replication',
    name: 'Sharding, Partitioning, Read Replicas & Replication Lag',
    shortName: 'Sharding & Replicas',
    domainId: 'databases',
    submapIds: ['databases-tree', 'distributed-systems-internals', 'production-internals-db-os'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'layers',
    tags: ['sharding', 'partitioning', 'read-replicas', 'replication-lag', 'escala', 'databases', 'distributed'],
    aliases: ['Horizontal Sharding', 'Table Partitioning', 'Read-Your-Writes'],
    oneLiner:
      'Como escalar uma base de dados para lá de uma única máquina — distinguindo Partitioning (dentro do mesmo nó), Read Replicas (escalar leituras) e Sharding (escalar escritas).',
    shortDescription:
      'Quando uma base de dados atinge limites de CPU, disco ou escrita num servidor único, existem três degraus claros: **Table Partitioning** (dividir tabelas grandes no mesmo servidor), **Read Replicas** (copiar alterações para nós só de leitura) e **Sharding** (partir os dados horizontalmente por vários servidores independentes).',
    whyItExists:
      'Escalar verticalmente (máquinas maiores) é simples até certo limite físico e financeiro; aplicações globais ou de altíssimo débito de escrita exigem distribuir carga sem sacrificar a integridade dos dados.',
    businessAnalogy:
      'Partitioning é organizar um arquivo em gavetas por ano na mesma sala; Read Replicas são fotocópias do catálogo em balcões separados para consulta rápida; Sharding é abrir 10 bibliotecas independentes divididas por primeira letra do apelido.',
    deepDive:
      'A regra de ouro de arquitetos Staff: **adia o Sharding o máximo possível**.\n• **Degrau 1 — Índices + Cache + Partitioning**: Resolve 90% dos casos mantendo transações ACID simples e `JOIN`s nativos.\n• **Degrau 2 — Read Replicas (Síncronas vs Assíncronas)**: Escalam leituras 5x–10x, mas réplicas assíncronas introduzem **Replication Lag** (50 ms a vários segundos) — o utilizador grava o perfil no Primary e, ao recarregar na Replica, ainda vê dados antigos!\n• **Degrau 3 — Horizontal Sharding**: Escolher uma **Shard Key** errada (ex: `country` onde 80% dos clientes estão em Portugal) cria **Hot Shards** (desequilíbrio severo) e impede `JOIN`s e transações ACID entre shards sem 2PC/Saga.',
    historicalContext:
      'Pioneirizado em escala web pelo YouTube (Vitess), Instagram e Discord, e hoje simplificado parcialmente por bases Distributed SQL (CockroachDB, Cloud Spanner) que automatizam o sharding via Raft.',
    howItWorks: [
      'O **Primary** recebe todas as escritas e envia o stream de alterações (WAL/Binlog) para as **Read Replicas**.',
      'Para garantir **Read-Your-Writes**, o router lê do Primary durante ~2 segundos após uma escrita do utilizador (ou passa um LSN mínimo à réplica).',
      'No **Sharding**, um router calcula `shard = hash(shard_key) % N` (ou consistent hashing) para encaminhar cada pedido ao nó dono daquela partição.',
      'Em **Partitioning**, `DROP TABLE logs_2024_01` apaga milhões de linhas em 10 ms sem custo de `DELETE` nem `VACUUM`.',
    ],
    comparisons: [
      {
        targetName: 'Partitioning vs Sharding',
        difference: 'Partitioning divide fisicamente a tabela dentro do MESMO servidor de BD; Sharding distribui linhas por MÚLTIPLOS servidores distintos.',
        whenToUse: 'Partitioning para tabelas históricas >100 GB (retenção rápida); Sharding só quando a capacidade de ESCRITA de um único Primary esgota.',
      },
      {
        targetName: 'Replicação Síncrona vs Assíncrona',
        difference: 'Síncrona espera confirmação da réplica antes de dar COMMIT (RPO=0, maior latência); Assíncrona confirma logo no Primary (rápida, risco de perder últimos ms em crash).',
        whenToUse: 'Síncrona dentro da mesma região (Multi-AZ) em pagamentos/banca; Assíncrona para réplicas analíticas ou Cross-Region.',
      },
    ],
    vendorMappings: [
      { vendorId: 'postgresql', vendorName: 'PostgreSQL / Citus', productName: 'Declarative Partitioning + Streaming Replication', role: 'Particionamento nativo, réplicas de leitura e sharding via Citus', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Spanner / AlloyDB', role: 'Sharding automático global com consistência forte (TrueTime)', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon Aurora Read Replicas', role: 'Storage partilhado com lag típico < 20 ms e até 15 réplicas', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Encaminhar relatórios pesados e dashboards BI para uma Read Replica dedicada para nunca degradar o checkout no Primary.',
      'Particionar tabelas de auditoria e transações por mês em PostgreSQL para arquivar dados antigos com `DETACH PARTITION` instantâneo.',
    ],
    keyTakeaway:
      'Escala na ordem certa: 1) Queries/Índices → 2) Cache → 3) Read Replicas → 4) Partitioning → 5) Sharding (só como último recurso).',
    productionMetrics: [
      { label: 'Lag típico Read Replica (mesma região)', value: '10–100 ms', note: 'Pode disparar em batch writes' },
      { label: 'Capacidade 1 Primary moderno', value: '10k–50k TPS', note: 'Maioria das empresas nunca precisa de sharding' },
    ],
    failureModes: [
      {
        symptom: 'Utilizadores submetem formulário com sucesso mas veem erro "Registo não encontrado" na página seguinte.',
        rootCause: 'Escrita foi ao Primary mas leitura imediata caiu numa Read Replica assíncrona com 800 ms de Replication Lag.',
        mitigation: 'Roteamento *Read-Your-Writes* (ler do Primary nos primeiros segundos após escrita ou usar session pinning por LSN).',
      },
      {
        symptom: 'Um único shard está a 98% CPU enquanto outros 7 shards estão a 10%.',
        rootCause: 'Hot Shard / Celebrity Problem (ex: cliente gigante num shard escolhido por `tenant_id` ou shard key monotónica por data).',
        mitigation: 'Usar chaves compostas com salting ou migrar tenants jumbo para shards dedicados.',
      },
    ],
    deepQuestions: [
      {
        question: 'Qual é a diferença entre Replication Lag e perda de dados (RPO > 0)?',
        level: 'Staff',
        answer:
          'Se uma réplica assíncrona está 2 segundos atrasada em operação normal, isso é **Replication Lag** (inconsistência temporária de leitura). Se o Primary arder fisicamente nesse instante antes de enviar esses 2 segundos de WAL, esses 2 segundos de transações confirmadas perdem-se definitivamente — isso é **RPO > 0**.',
      },
    ],
  },
  {
    id: 'distributed-consensus-raft',
    name: 'Consenso Distribuído (Raft/Paxos), Leader Election & Split-Brain',
    shortName: 'Consenso & Split-Brain',
    domainId: 'integration-messaging',
    submapIds: ['distributed-systems-internals'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'network',
    tags: ['raft', 'paxos', 'consensus', 'quorum', 'split-brain', 'etcd', 'kafka', 'distributed-systems'],
    aliases: ['Raft Consensus', 'Quorum (N/2 + 1)', 'Split-Brain Prevention'],
    oneLiner:
      'Como vários servidores numa rede falível concordam sobre "quem é o líder" e qual é a verdade única sem nunca corromper dados em Split-Brain.',
    shortDescription:
      'Algoritmos de consenso como **Raft** (usado por `etcd` no Kubernetes, Kafka KRaft, CockroachDB e Consul) garantem que um cluster de `N` nós mantém um log replicado idêntico mesmo quando máquinas caem ou a rede se parte ao meio, exigindo sempre **Quórum** (`⌊N/2⌋ + 1`).',
    whyItExists:
      'Numa rede real, um nó nunca sabe se o colega morreu ou se o cabo de rede apenas caiu durante 10 segundos. Sem consenso e quórum, ambos os lados podem declarar-se "Líder" ao mesmo tempo (**Split-Brain**) e aceitar escritas contraditórias que destroem a integridade do sistema.',
    businessAnalogy:
      'Um parlamento só aprova leis se tiver maioria absoluta (quórum). Se o país ficar sem comunicações entre Norte (2 deputados) e Sul (3 deputados), só o Sul consegue formar maioria (3 em 5) e governar — impedindo dois governos rivais.',
    deepDive:
      'Porquê usar sempre **números ímpares de nós** (3 ou 5, quase nunca 2 ou 4)?\n• **Cluster de 2 nós**: Quórum é 2. Se 1 cair, o cluster para todo (pior disponibilidade que 1 nó único!).\n• **Cluster de 3 nós**: Quórum é 2. Tolera 1 falha.\n• **Cluster de 4 nós**: Quórum é 3. Continua a tolerar apenas 1 falha, mas com mais overhead de replicação!\n• **Cluster de 5 nós**: Quórum é 3. Tolera 2 falhas simultâneas (ex: 1 em manutenção planeada + 1 falha inesperada) — padrão ouro para `etcd` em Kubernetes e Kafka KRaft.',
    historicalContext:
      'Leslie Lamport formalizou o Paxos em 1989, mas era notoriamente difícil de implementar. Em 2014, Diego Ongaro e John Ousterhout criaram o **Raft** especificamente para ser compreensível, tornando-se o padrão moderno da infraestrutura cloud-native.',
    howItWorks: [
      'Um nó é eleito **Leader** num mandato numerado (**Term**) obtendo votos da maioria (`N/2 + 1`).',
      'O Leader envia **Heartbeats** periódicos aos Followers; se um Follower não ouvir nada dentro do *election timeout*, inicia nova eleição com `Term + 1`.',
      'Cada escrita vai ao Leader → replicada via `AppendEntries` para os Followers → só é confirmada (**Committed**) quando a maioria grava em disco.',
      'Se a rede partir em 2+3 nós, o lado minoritário (2) nunca atinge quórum e recusa escritas, eliminando **Split-Brain**.',
    ],
    comparisons: [
      {
        targetName: 'Consenso Forte (Raft) vs Eventual Consistency (Gossip)',
        difference: 'Raft garante ordem total e zero conflitos com quórum (latência de RTT até à maioria); Gossip/CRDTs propagam rápido sem líder mas admitem conflitos temporários.',
        whenToUse: 'Raft para metadados críticos, configuração de clusters (`etcd`), saldos e liderança; Gossip para descoberta de nós, caches e métricas.',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'CNCF / Kubernetes', productName: 'etcd (Raft)', role: 'Guarda todo o estado do cluster K8s com consenso forte', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'kafka', vendorName: 'Apache Kafka', productName: 'KRaft (Kafka Raft Metadata Mode)', role: 'Substituiu o ZooKeeper integrando consenso diretamente nos controllers Kafka', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Control Plane de Kubernetes distribuído por 3 Availability Zones (3 ou 5 nós `etcd`) para sobreviver à queda completa de um datacenter.',
      'Migração de Apache Kafka de ZooKeeper para KRaft para reduzir complexidade operacional e acelerar failover de partições.',
    ],
    keyTakeaway:
      'Clusters de consenso exigem sempre número ímpar de nós (3 ou 5) distribuídos em 3 zonas de falha — nunca 2 nós nem 2 zonas simétricas!',
    productionMetrics: [
      { label: 'Tolerância 3 nós (Quórum 2)', value: '1 falha', note: 'Mínimo para HA em produção' },
      { label: 'Tolerância 5 nós (Quórum 3)', value: '2 falhas', note: 'Aguenta manutenção + crash' },
      { label: 'Latência máxima disco etcd', value: '< 10 ms fsync', note: 'Disco lento derruba o líder!' },
    ],
    failureModes: [
      {
        symptom: 'Cluster Kubernetes ou Kafka fica instável com trocas constantes de Líder (*Leader Flapping*).',
        rootCause: 'Latência de disco (`fsync` > 25 ms em volumes baratos/partilhados) ou pausas longas de GC impedem o Líder de enviar heartbeats dentro do timeout.',
        mitigation: 'Dedicar discos NVMe locais de baixa latência para `etcd`/KRaft e monitorizar `etcd_disk_wal_fsync_duration_seconds`.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que distribuir um cluster Raft por apenas 2 datacenters (ex: 3 nós no DC-A e 2 no DC-B) não dá failover automático se o DC-A cair?',
        level: 'Staff',
        answer:
          'Se o DC-A cair, sobram apenas 2 nós no DC-B — abaixo do quórum de 3 em 5! O DC-B congela (corretamente!) para impedir Split-Brain. Failover automático seguro exige sempre **3 zonas de falha** (ex: 2 + 2 + 1 witness/tie-breaker).',
      },
    ],
  },
  {
    id: 'consistent-hashing-locks',
    name: 'Consistent Hashing, Distributed Locks & Fencing Tokens',
    shortName: 'Consistent Hashing & Locks',
    domainId: 'integration-messaging',
    submapIds: ['distributed-systems-internals'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'key',
    tags: ['consistent-hashing', 'distributed-locks', 'fencing-tokens', 'redlock', 'redis', 'sharding'],
    aliases: ['Hash Ring', 'Virtual Nodes', 'Fencing Tokens'],
    oneLiner:
      'Como distribuir dados por clusters elásticos sem reembaralhar tudo ao adicionar nós, e como evitar que um lock expirado corrompa dados após uma pausa de GC.',
    shortDescription:
      '**Consistent Hashing** mapeia servidores e chaves num anel lógico (`0…2³²−1`) com *Virtual Nodes* para que adicionar ou remover 1 servidor mova apenas `1/N` das chaves. **Distributed Locks** coordenam acesso exclusivo entre múltiplos processos, mas só são seguros em sistemas críticos quando acompanhados de **Fencing Tokens** monotónicos.',
    whyItExists:
      'Num hash clássico `hash(key) % N`, mudar `N` de 10 para 11 servidores invalida ~91% da cache de uma só vez (causando tempestade na base de dados). E um lock distribuído baseado apenas em TTL pode expirar durante uma pausa de GC, deixando dois workers escrever ao mesmo tempo!',
    businessAnalogy:
      'Fencing Tokens funcionam como senhas numeradas num balcão: mesmo que o cliente #33 adormeça e volte mais tarde a achar que ainda é a vez dele, o balcão já vai no cliente #34 e recusa imediatamente qualquer pedido com número inferior a 34.',
    deepDive:
      'Dois pilares clássicos de System Design sénior:\n• **Virtual Nodes (Vnodes) no Hash Ring**: Em vez de colocar cada servidor num único ponto do anel (o que gera fatias desiguais), cada servidor ocupa 100–200 pontos virtuais, garantindo distribuição uniforme e permitindo dar mais peso a máquinas maiores.\n• **Armadilha do Distributed Lock (Análise Martin Kleppmann)**: Processo A adquire lock Redis (TTL 10s) → entra em *Stop-the-World GC* durante 12s → lock expira → Processo B adquire lock e escreve na BD → Processo A acorda sem saber que perdeu o lock e sobrescreve o trabalho de B! Só um **Fencing Token** crescente validado pelo sistema de armazenamento impede esta corrupção.',
    historicalContext:
      'Consistent Hashing foi introduzido por David Karger et al. no MIT (1997) para a Akamai e popularizado pelo paper do Amazon Dynamo (2007), sendo hoje usado por Cassandra, DynamoDB, Redis Cluster e Load Balancers.',
    howItWorks: [
      'Cada nó do cluster é colocado em múltiplos pontos (*virtual nodes*) de um anel de hash circular.',
      'Uma chave é hashed para o anel e atribuída ao primeiro nó encontrado no sentido horário.',
      'Se um nó falha, apenas as suas chaves deslizam para o nó seguinte no anel — os restantes `(N−1)/N` continuam intactos.',
      'Num lock com **Fencing Token**, o serviço de coordenação entrega um número crescente (`token = 34`) que o storage rejeita se já tiver visto um número maior.',
    ],
    comparisons: [
      {
        targetName: 'Hash Modulo (`% N`) vs Consistent Hashing',
        difference: '`% N` redistribui quase 100% das chaves ao escalar; Consistent Hashing move apenas ~`1/N` das chaves.',
        whenToUse: 'Consistent Hashing sempre que o número de nós de cache, shards ou workers muda dinamicamente.',
      },
      {
        targetName: 'Lock para Eficiência vs Lock para Corretude',
        difference: 'Eficiência = evitar trabalho duplicado (Redis `SET NX PX` chega); Corretude = evitar corrupção financeira (exige Fencing Token ou transações ACID/Optimistic Locking na BD).',
        whenToUse: 'Em dados financeiros, prefere `UNIQUE constraints` + *Optimistic Locking* (`WHERE version = ?`) na própria BD em vez de confiar só num lock Redis.',
      },
    ],
    vendorMappings: [
      { vendorId: 'redis', vendorName: 'Redis', productName: 'Redis Cluster (16384 Hash Slots) / SET NX PX', role: 'Particionamento por hash slots e locks distribuídos de baixa latência', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon DynamoDB', role: 'Usa consistent hashing e partições automáticas sob o capô', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Clusters Redis/Memcached com dezenas de nós onde um reinício de nó não derruba a cache global.',
      'Processamento de faturas ou liquidação bancária protegido por versão monotónica na base de dados em vez de apenas locks temporários.',
    ],
    keyTakeaway:
      'Nunca confies apenas num lock com TTL para corretude crítica: pausas de rede ou GC violam a exclusão mútua se o destino não validar um Fencing Token ou versão.',
    failureModes: [
      {
        symptom: 'Escalar cluster de cache de 5 para 6 nós provoca pico súbito de 90% de cache misses e queda da base de dados.',
        rootCause: 'Cliente usava `hash(key) % numNodes` em vez de Consistent Hashing / Hash Slots.',
        mitigation: 'Usar Consistent Hashing com virtual nodes ou Redis Cluster slots.',
      },
    ],
    deepQuestions: [
      {
        question: 'Se precisas apenas de evitar cobrar um cartão duas vezes, deves usar um Distributed Lock no Redis ou uma chave de idempotência na BD?',
        level: 'Staff',
        answer:
          'Uma **chave de idempotência com `UNIQUE constraint`** na própria base de dados transacional! O lock no Redis pode falhar por failover assíncrono ou pausa de GC, enquanto a constraint na BD garante unicidade atómica no momento exato da escrita.',
      },
    ],
  },
  {
    id: 'runtime-concurrency-gc',
    name: 'Concorrência (Threads vs Event Loop vs Goroutines) & Garbage Collection',
    shortName: 'Concorrência & GC',
    domainId: 'software-mobile',
    submapIds: ['software-architecture-deep', 'production-internals-db-os'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'cpu',
    tags: ['concurrency', 'threads', 'event-loop', 'goroutines', 'virtual-threads', 'gc', 'memory-leak', 'nodejs', 'java', 'go'],
    aliases: ['Event Loop vs Threads', 'Virtual Threads / Goroutines', 'Garbage Collector Pauses'],
    oneLiner:
      'Porque um serviço bloqueia com CPU a 15%, como diferem Node.js, Java Virtual Threads e Go, e porque pausas de Garbage Collection causam picos de latência P99.',
    shortDescription:
      'Os runtimes modernos gerem milhares de pedidos simultâneos com modelos distintos: **OS Threads** (1 thread pesada por pedido, ~1 MB stack), **Event Loop Single-Thread** (Node.js/Nginx — I/O não-bloqueante via `epoll`/`kqueue`) e **Green/Virtual Threads** (Go Goroutines, Java 21+ Virtual Threads — código síncrono barato sobre poucas threads do SO).',
    whyItExists:
      'A maioria dos serviços backend passa 95% do tempo à espera de rede (BD, APIs). Sem entender o modelo de concorrência e memória do runtime, um único cálculo síncrono bloqueia o Event Loop inteiro ou uma fuga de memória provoca crashes `OOMKilled`.',
    businessAnalogy:
      'OS Threads = 1 empregado de mesa dedicado a cada mesa (caro se houver 10.000 mesas); Event Loop = 1 empregado ultra-rápido que anota pedidos e entrega pratos sem nunca ficar parado à espera na cozinha; se esse empregado parar 5 minutos para descascar batatas (CPU-bound), o restaurante inteiro congela!',
    deepDive:
      'Três conceitos que explicam 80% dos problemas de performance em backend:\n• **I/O-Bound vs CPU-Bound**: Num Event Loop (Node.js/Python `asyncio`), I/O assíncrono escala a dezenas de milhares de ligações, mas um `JSON.parse` de 50 MB ou criptografia pesada bloqueia todos os outros pedidos — precisa de Worker Threads ou fila separada.\n• **Thread Pool Starvation**: Em Java/C# clássico com pool de 200 threads, se uma API externa ficar lenta (10 segundos sem timeout!), todas as 200 threads ficam presas à espera e o serviço devolve 503 com CPU a 5%!\n• **Garbage Collection (GC) & P99**: Coletores geracionais (JVM G1/ZGC, V8, Go GC) limpam memória automaticamente, mas alocação excessiva de objetos temporários dispara pausas *Stop-the-World* que explicam picos misteriosos na latência P99.',
    historicalContext:
      'O problema "C10K" (10.000 ligações simultâneas numa máquina, 1999) impulsionou Nginx e Node.js; hoje Go (goroutines desde 2009) e Java 21 (Project Loom / Virtual Threads, 2023) unem código legível com escala massiva.',
    howItWorks: [
      'No **Event Loop**, chamadas de rede são delegadas ao kernel (`epoll`/`io_uring`), libertando a thread principal para atender o pedido seguinte até o callback regressar.',
      'Em **Goroutines / Java Virtual Threads**, o runtime suspende (*unmount*) uma tarefa leve (~2–4 KB) quando bloqueia em I/O e corre outra na mesma thread do SO.',
      'O **Garbage Collector** percorre referências vivas na Heap (Young Gen rápido vs Old Gen caro) e liberta objetos inacessíveis.',
      'Um **Memory Leak** em linguagens com GC acontece quando objetos inúteis continuam referenciados (ex: caches em memória sem limite de tamanho ou event listeners nunca removidos).',
    ],
    comparisons: [
      {
        targetName: 'Event Loop (Node.js) vs Goroutines / Java Virtual Threads',
        difference: 'Event Loop exige código 100% async e sofre se bloquear CPU; Goroutines/Virtual Threads escalam milhões de tarefas mantendo código sequencial simples e tirando partido de múltiplos cores.',
        whenToUse: 'Event Loop para BFFs, APIs I/O leves e SSR; Go/Java Virtual Threads para backends de alto débito e lógica complexa multi-core.',
      },
    ],
    vendorMappings: [
      { vendorId: 'java', vendorName: 'JVM / Java 21+', productName: 'Virtual Threads (Loom) + ZGC', role: 'Milhões de threads leves e pausas de GC sub-milissegundo', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'python', vendorName: 'Python / Node.js', productName: 'asyncio / V8 Event Loop', role: 'Concorrência não-bloqueante single-threaded para I/O', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Migrar um microserviço Spring Boot para Java 21 Virtual Threads eliminando saturação de thread pool durante picos de chamadas a APIs lentas.',
      'Detetar uma cache `Map` sem política LRU em Node.js usando Heap Snapshots antes de provocar crashes OOM de 4 em 4 horas.',
    ],
    keyTakeaway:
      'CPU baixa com serviço parado é quase sempre Thread Pool Starvation ou Event Loop bloqueado; memória em dente-de-serra sempre a subir é Memory Leak.',
    productionMetrics: [
      { label: 'Memória 1 OS Thread', value: '~1–2 MB', note: 'Limite prático ~few thousand' },
      { label: 'Memória 1 Goroutine', value: '~2–4 KB', note: 'Escala para >100.000 por máquina' },
      { label: 'Pausa ZGC / Go GC moderno', value: '< 1 ms', note: 'Antigos Full GC: 200–2000 ms!' },
    ],
    failureModes: [
      {
        symptom: 'API responde com latência errática de 5–10s apesar de CPU a 12% e memória estável.',
        rootCause: 'Thread Pool Starvation: chamadas HTTP a um parceiro lento sem timeout ocuparam todas as threads do servidor.',
        mitigation: 'Definir timeouts estritos (connect + read), Bulkheads (pools isoladas por dependência) e Circuit Breakers.',
      },
    ],
    deepQuestions: [
      {
        question: 'Como pode existir um Memory Leak em Java, Node.js ou Go se têm Garbage Collector?',
        level: 'Júnior',
        answer:
          'O GC só apaga memória que já não tem nenhuma referência viva a apontar para ela. Se guardares sessões num `Map` global sem TTL/limite, ou registares listeners sem fazer `unsubscribe`, os objetos ficam "vivos" para sempre até esgotar a RAM.',
      },
    ],
  },
  {
    id: 'linux-containers-cgroups-ebpf',
    name: 'Linux sob o Capô: Namespaces, cgroups, OOMKiller & eBPF',
    shortName: 'Linux, cgroups & eBPF',
    domainId: 'silicon-os',
    submapIds: ['silicon-to-cloud', 'production-internals-db-os'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'terminal',
    tags: ['linux', 'namespaces', 'cgroups', 'oomkiller', 'ebpf', 'containers', 'kernel', 'cilium'],
    aliases: ['Linux Namespaces & cgroups', 'OOMKiller (Exit 137)', 'eBPF Observability & Networking'],
    oneLiner:
      'Contentores não são "mini-VMs": são processos Linux normais isolados por Namespaces e travados por cgroups — e o eBPF permite observar e filtrar tudo dentro do kernel.',
    shortDescription:
      'Sob qualquer contentor Docker ou Pod Kubernetes existe apenas o kernel Linux com duas primitivas: **Namespaces** (o que o processo consegue *ver*: PIDs, rede, filesystem) e **cgroups v2** (quanto CPU/RAM o processo consegue *consumir*). O **eBPF** permite correr programas seguros diretamente no kernel para networking ultra-rápido (Cilium) e observabilidade sem instrumentação.',
    whyItExists:
      'Quem trata contentores como caixas mágicas fica bloqueado perante `Exit Code 137 (OOMKilled)`, `CPU Throttling` misterioso ou lentidão de rede em clusters com milhares de regras `iptables`. Entender Linux resolve estes problemas em minutos.',
    businessAnalogy:
      'Namespaces são paredes opacas num escritório partilhado (cada equipa só vê a sua sala); cgroups são o disjuntor elétrico de cada sala (se ultrapassares o limite de memória, o disjuntor OOMKiller desliga a tua sala sem mandar abaixo o prédio).',
    deepDive:
      'O que todo o engenheiro SRE/Platform precisa de dominar no kernel:\n• **OOMKilled (Exit 137 = 128 + SIGKILL 9)**: Quando um contentor ultrapassa `memory.max` no cgroup, o kernel mata o processo instantaneamente sem dar tempo para graceful shutdown nem logs finais!\n• **CFS CPU Throttling**: Um limite de `500m` CPU significa 50 ms de execução por cada janela de 100 ms. Uma app multi-thread pode gastar os 50 ms em 12 ms usando 4 cores e ficar **congelada 88 ms** à espera do próximo ciclo — causando latência enorme com CPU média baixa!\n• **eBPF**: Substitui cadeias lineares lentas de `iptables` em Kubernetes por tabelas hash `O(1)` no kernel (Cilium) e recolhe métricas/traces de rede e segurança sem alterar uma linha de código das apps.',
    historicalContext:
      'Namespaces (2002) e cgroups (Google, 2006) já existiam anos antes do Docker (2013), que os empacotou com imagens em camadas. O eBPF (2014+) revolucionou o networking, segurança e profiling em cloud-native.',
    howItWorks: [
      'Ao arrancar um contentor, o runtime (`containerd`/`runc`) cria um processo normal com `clone()` em novos **Namespaces** (PID, NET, MNT, UTS).',
      'O processo é colocado num **cgroup v2** com quotas de CPU e teto rígido de memória.',
      'O sistema de ficheiros usa **OverlayFS** (camadas de imagem read-only partilhadas + camada superior writable).',
      'Programas **eBPF** verificados pelo kernel anexam-se a syscalls e sockets para filtrar tráfego, aplicar políticas Zero Trust e fazer profiling contínuo com overhead <1%.',
    ],
    comparisons: [
      {
        targetName: 'Contentor (Namespaces/cgroups) vs Máquina Virtual (Hypervisor)',
        difference: 'Contentores partilham o mesmo kernel Linux do host (arranque em ms, menor isolamento); VMs correm um kernel completo isolado por hardware (arranque em segundos, isolamento forte).',
        whenToUse: 'Contentores para workloads confiáveis da empresa; MicroVMs (Firecracker/gVisor) para correr código não confiável de terceiros (multi-tenant serverless/AI sandboxes).',
      },
    ],
    vendorMappings: [
      { vendorId: 'linux', vendorName: 'Linux Kernel', productName: 'Namespaces + cgroups v2 + eBPF', role: 'Fundações físicas de todos os contentores e cloud moderna', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'kubernetes', vendorName: 'CNCF / Cilium', productName: 'Cilium CNI (eBPF)', role: 'Rede K8s, Service Mesh sidecarless e Network Policies L7 via eBPF', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Diagnosticar latência P99 num serviço Java em Kubernetes descobrindo `nr_throttled` elevado nos cgroups por causa de `limits.cpu` demasiado apertado.',
      'Usar Cilium eBPF em GKE Dataplane V2 para escalar milhares de serviços sem degradação de `iptables`.',
    ],
    keyTakeaway:
      'Exit Code 137 = kernel matou o teu contentor por memória (OOMKiller); latência com CPU baixa em K8s = verifica CPU throttling nos cgroups.',
    failureModes: [
      {
        symptom: 'Pod reinicia abruptamente com `OOMKilled (Exit 137)` sem stack trace nos logs.',
        rootCause: 'Memória RSS + page cache/heap nativa ultrapassou `limits.memory` do cgroup (ex: JVM heap configurada acima do limite ou leak nativo).',
        mitigation: 'Alinhar heap do runtime (`-XX:MaxRAMPercentage=75`) ao limite do cgroup e garantir `requests.memory == limits.memory` em serviços críticos.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que muitos engenheiros SRE recomendam definir `requests.cpu` mas REMOVER `limits.cpu` em Kubernetes?',
        level: 'Staff',
        answer:
          'Porque `limits.cpu` ativa o CFS Quota do kernel: mesmo que o nó tenha 80% de CPU livre, o kernel congela o teu pod assim que ele esgota a quota de 100 ms, gerando picos artificiais de latência P99. Sem `limits.cpu` (mas com `requests.cpu` corretos), o pod usa CPU ociosa quando há picos e o scheduler garante fatias justas sob contenção.',
      },
    ],
  },
  {
    id: 'k8s-scheduling-autoscaling',
    name: 'Kubernetes em Produção: Requests/Limits, Probes, HPA/KEDA & PDB',
    shortName: 'K8s em Produção',
    domainId: 'infra-compute',
    submapIds: ['devops-platform', 'production-internals-db-os'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'container',
    tags: ['kubernetes', 'hpa', 'keda', 'pdb', 'probes', 'requests', 'limits', 'zero-downtime', 'sre'],
    aliases: ['K8s Production Readiness', 'HPA & KEDA', 'PodDisruptionBudget'],
    oneLiner:
      'A diferença entre "correr num cluster" e operar Kubernetes sem downtime: Probes certas, Graceful Shutdown, PodDisruptionBudgets e autoscaling guiado por filas (KEDA).',
    shortDescription:
      'Em produção, quase todas as quedas em Kubernetes vêm de 4 configurações em falta: **Probes** mal configuradas (Readiness vs Liveness), ausência de **Graceful Shutdown** (`preStop` + `SIGTERM`), falta de **PodDisruptionBudget (PDB)** durante upgrades de nós e **Autoscaling** reativo demasiado lento (CPU) em vez de proativo (HPA/KEDA por lag de fila ou RPS).',
    whyItExists:
      'Fazer um deploy ou atualizar um nó Kubernetes sem `readinessProbe`, `preStop` e `PDB` causa erros 502/504 aos clientes mesmo quando o código novo está 100% saudável.',
    businessAnalogy:
      '`Readiness` é a placa "Caixa Aberta/Fechada" no supermercado; `Liveness` é chamar o médico se o operador desmaiar; `PDB` é a regra de que nunca podem fechar mais de 2 caixas ao mesmo tempo durante a troca de turnos.',
    deepDive:
      'Checklist obrigatório de produção em K8s:\n• **Readiness vs Liveness vs Startup Probe**: Se a BD externa falhar, NUNCA falhes a `livenessProbe`! Caso contrário o K8s reinicia todos os teus pods em loop (`CrashLoopBackOff`) agravando o incidente. Falha apenas a `readinessProbe` (se fizer sentido) ou devolve erro degradado.\n• **Race Condition no Rolling Deploy**: O `SIGTERM` chega ao pod em paralelo com a remoção do IP nos Load Balancers/kube-proxy! Um `preStop: sleep 5` garante que nenhum pedido novo chega ao pod enquanto termina os pedidos em curso.\n• **HPA vs KEDA vs Cluster Autoscaler/Karpenter**: HPA escala pods por CPU/métricas; **KEDA** escala de 0 a N com base em Kafka Consumer Lag ou tamanho de fila SQS; **Karpenter** provisiona nós novos em ~30 segundos.',
    historicalContext:
      'À medida que Kubernetes se tornou o sistema operativo da Cloud (2018–2026), a maturidade deslocou-se de "como criar um Deployment" para resiliência de upgrades, FinOps de bin-packing e zero-downtime rollouts.',
    howItWorks: [
      'O **kube-scheduler** coloca o pod num nó que tenha recursos livres para satisfazer `requests` (e respeita `topologySpreadConstraints` entre AZs).',
      'O tráfego só entra quando a `readinessProbe` passa; se a `startupProbe` protege apps lentas no arranque, evita falsos kills da `livenessProbe`.',
      'Em upgrades de cluster, o **PDB** (`minAvailable` / `maxUnavailable`) bloqueia o `drain` de nós até existirem réplicas saudáveis suficientes.',
      'O **HPA / KEDA** ajusta réplicas automaticamente e o **Karpenter** acrescenta ou consolida nós conforme a procura.',
    ],
    comparisons: [
      {
        targetName: 'Readiness Probe vs Liveness Probe',
        difference: 'Readiness controla se o pod recebe tráfego (remove do Service); Liveness controla se o K8s deve MATAR e reiniciar o contentor.',
        whenToUse: 'Readiness verifica se o serviço está pronto para servir; Liveness só deve verificar deadlock interno do próprio processo (nunca dependências externas!).',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'Kubernetes / CNCF', productName: 'HPA + PDB + TopologySpread + KEDA', role: 'Primitivas nativas de disponibilidade e autoscaling orientado a eventos', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'AWS / CNCF', productName: 'Karpenter', role: 'Provisionamento ultra-rápido de nós just-in-time com Spot/On-Demand', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Eliminar 100% dos erros 502 durante deploys adicionando `preStop: sleep 5`, handler de `SIGTERM` e `terminationGracePeriodSeconds: 30`.',
      'Usar KEDA para escalar consumers Kafka de 2 para 40 pods automaticamente quando o lag ultrapassa 5.000 mensagens.',
    ],
    keyTakeaway:
      'Nunca ligues uma dependência externa (como a base de dados) à `livenessProbe`, e inclui sempre `PDB` + `topologySpreadConstraints` + `preStop` em serviços críticos.',
    failureModes: [
      {
        symptom: 'Erros 502 Bad Gateway breves a cada deploy de produção.',
        rootCause: 'Processo terminou imediatamente no `SIGTERM` antes de o Load Balancer / kube-proxy retirar o IP do pod dos endpoints.',
        mitigation: 'Adicionar `lifecycle.preStop` (`sleep 5`) e fazer graceful shutdown fechando ligações só após drenar pedidos ativos.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é um anti-padrão clássico verificar a ligação à Base de Dados dentro da `livenessProbe`?',
        level: 'Sénior',
        answer:
          'Se a base de dados tiver um soluço de 10 segundos, todos os pods da tua API falham a `livenessProbe` ao mesmo tempo e são mortos pelo Kubernetes. Quando a BD volta 10s depois, tens 50 pods em arranque simultâneo a bombardear a BD de novas ligações (Thundering Herd) — transformando um soluço num apagão de 15 minutos.',
      },
    ],
  },
  {
    id: 'caching-patterns-stampede',
    name: 'Padrões de Cache & Prevenção de Cache Stampede',
    shortName: 'Cache & Stampede',
    domainId: 'databases',
    submapIds: ['databases-tree', 'distributed-systems-internals'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'zap',
    tags: ['cache', 'redis', 'cache-aside', 'write-through', 'cache-stampede', 'thundering-herd', 'ttl', 'invalidation'],
    aliases: ['Cache-Aside vs Write-Through', 'Thundering Herd', 'Singleflight'],
    oneLiner:
      'Como usar cache (Redis/CDN) sem servir dados obsoletos nem derrubar a base de dados no segundo em que uma chave popular expira (Cache Stampede).',
    shortDescription:
      'A cache acelera leituras em 50x–100x, mas cria os dois problemas mais famosos da computação distribuída: **Invalidação de Cache** (consistência entre BD e cache) e **Cache Stampede / Thundering Herd** (milhares de pedidos em simultâneo acertam na BD quando uma chave quente expira).',
    whyItExists:
      'Uma cache mal desenhada cria uma falsa sensação de segurança: funciona perfeitamente em dias normais e provoca um colapso catastrófico no momento em que o Redis reinicia ou uma chave popular expira.',
    businessAnalogy:
      'Se a folha de horários na vitrine da estação desaparecer às 08h00 em hora de ponta, 500 passageiros entram todos ao mesmo tempo na bilheteira para perguntar a mesma hora (Cache Stampede). A solução (Singleflight) é mandar só 1 pessoa perguntar enquanto as outras 499 esperam 20 ms pela resposta.',
    deepDive:
      'Os 4 padrões essenciais de caching em produção:\n• **Cache-Aside (Lazy Loading)**: App tenta cache → se *miss*, lê BD e escreve na cache com TTL. Simples e resiliente se cache cair, mas tem *cold start*.\n• **Write-Through**: Escreve na cache e na BD em conjunto — menos stale data, mas penaliza latência de escrita e enche RAM com dados que ninguém lê.\n• **Proteção Anti-Stampede**: Usar **TTL com Jitter** (ex: `300s + random(0..60s)` para evitar expirações sincronizadas), **Singleflight / Mutex por chave** (só 1 pedido vai à BD reconstruir a chave) e **Stale-While-Revalidate**.\n• **Cache Penetration (Chaves inexistentes)**: Atacantes pedem `user_id=-9999` em loop furando sempre a cache → mitigar guardando valores `NULL` com TTL curto (30s) ou usando um **Bloom Filter**.',
    historicalContext:
      'Popularizado pelo paper da Facebook sobre Memcached em escala (NSDI 2013), onde mecanismos de *leases* anti-stampede reduziram picos de carga na BD em ordens de grandeza.',
    howItWorks: [
      'App verifica Redis (`GET key`); em *hit* (~0,5 ms) devolve imediatamente sem tocar na BD.',
      'Em *miss*, um coordenador **Singleflight** deixa apenas 1 pedido ir à BD; os restantes pedidos concorrentes pela mesma chave partilham o resultado em voo.',
      'O resultado é gravado com **TTL + Jitter aleatório** para espalhar expirações no tempo.',
      'Em alterações críticas, a app invalida (`DEL`) a chave após o `COMMIT` da BD (ou via CDC → Kafka → invalidação assíncrona).',
    ],
    comparisons: [
      {
        targetName: 'Cache-Aside vs Write-Through vs Write-Behind',
        difference: 'Cache-Aside carrega sob procura; Write-Through atualiza cache na escrita; Write-Behind escreve só na cache e persiste assincronamente na BD (arriscado se cache cair).',
        whenToUse: 'Cache-Aside em 90% dos casos; Write-Behind apenas para contadores/telemetria onde perder alguns segundos de eventos é aceitável.',
      },
    ],
    vendorMappings: [
      { vendorId: 'redis', vendorName: 'Redis', productName: 'Redis / Valkey (LRU/LFU Eviction)', role: 'Cache distribuída sub-milissegundo com TTL e estruturas avançadas', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'cloudflare', vendorName: 'Cloudflare', productName: 'CDN Edge Cache + Stale-While-Revalidate', role: 'Cache HTTP próxima do utilizador com request collapsing nativo', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Catálogo de Black Friday com `TTL = 300s + jitter(60s)` e `Singleflight` em Go para manter a BD a 15% CPU sob 50.000 RPS.',
      'Invalidar cache de saldo/perfil na app bancária via eventos CDC em vez de esperar pelo TTL.',
    ],
    keyTakeaway:
      'Nunca coloques o mesmo TTL fixo em milhares de chaves carregadas em batch — adiciona sempre Jitter e protege chaves quentes contra Cache Stampede.',
    failureModes: [
      {
        symptom: 'Base de dados colapsa exatamente de 1 em 1 hora (ex: às 10h00, 11h00, 12h00).',
        rootCause: 'Cache warm-up em batch gravou todas as chaves com o mesmo `TTL=3600s` sem jitter, expirando todas no mesmo segundo.',
        mitigation: 'Adicionar jitter aleatório (±15%) a todos os TTLs e ativar request coalescing / stale-while-revalidate.',
      },
    ],
    deepQuestions: [
      {
        question: 'Ao atualizar um registo na BD, é mais seguro ATUALIZAR a cache (`SET`) ou APAGAR a chave (`DEL`)?',
        level: 'Sénior',
        answer:
          'Quase sempre **APAGAR (`DEL`) após o `COMMIT` da BD**! Com `SET`, duas escritas concorrentes (A e B) podem chegar à BD na ordem A→B mas à cache na ordem B→A, deixando dados antigos presos na cache até o TTL expirar.',
      },
    ],
  },
  {
    id: 'api-versioning-contract-testing',
    name: 'API Versioning, Backward Compatibility & Contract Testing',
    shortName: 'APIs & Contract Testing',
    domainId: 'software-mobile',
    submapIds: ['software-architecture-deep', 'production-internals-db-os'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'code',
    tags: ['api', 'versioning', 'openapi', 'contract-testing', 'pact', 'schema-registry', 'expand-contract', 'testing'],
    aliases: ['Expand & Contract Pattern', 'Consumer-Driven Contracts', 'Backward Compatibility'],
    oneLiner:
      'Como evoluir APIs, eventos Kafka e tabelas de BD sem partir apps mobile antigas nem obrigar 15 equipas a fazer deploy no mesmo fim de semana.',
    shortDescription:
      'Em equipas reais, mudar o nome de um campo JSON ou remover uma coluna SQL parte consumidores em produção (especialmente apps iOS/Android que os utilizadores só atualizam meses depois). O antídoto combina **evolução retrocompatível (Expand & Contract)**, **OpenAPI / Schema Registry** e **Contract Testing (Pact)** no CI/CD.',
    whyItExists:
      'Testes End-to-End completos entre 20 microsserviços são lentos, frágeis e caros de manter; mas sem contratos validados, deploys independentes quebram silenciosamente integrações em produção.',
    businessAnalogy:
      'Expand & Contract é como construir uma ponte nova ao lado da velha: só demolis a ponte antiga depois de confirmar pelos sensores que já não passa nenhum carro lá.',
    deepDive:
      'Regras práticas de engenharia para zero breaking changes:\n• **Alterações seguras (Backward Compatible)**: Adicionar campos opcionais na resposta, aceitar novos parâmetros opcionais no pedido, adicionar novos endpoints.\n• **Alterações destrutivas (Breaking)**: Renomear ou apagar campo, mudar tipo (`string` → `number`), tornar campo opcional em obrigatório, mudar formato de data ou códigos de erro.\n• **Padrão Expand & Contract (3 deploys)**: 1) Adiciona o novo campo mantendo o antigo a funcionar em paralelo (*Expand*); 2) Migra todos os clientes/consumidores e confirma tráfego zero no antigo; 3) Remove o campo antigo (*Contract*).\n• **Contract Testing (Pact) & Schema Registry**: Valida em segundos no pipeline CI se o produtor viola o que os consumidores esperam — antes de tocar em staging!',
    historicalContext:
      'Popularizado no ecossistema de microsserviços e APIs públicas (Stripe mantém retrocompatibilidade com versões de API de há 10+ anos usando transformadores por data de versão).',
    howItWorks: [
      'A API publica um contrato formal (**OpenAPI 3.1**, **Protobuf** ou **Avro no Schema Registry**).',
      'O CI corre verificadores automáticos de *breaking changes* (ex: `oasdiff`, `buf breaking`) a cada Pull Request.',
      'No **Consumer-Driven Contract Testing (Pact)**, cada consumidor gera um contrato mínimo do que usa; o produtor valida esse contrato em testes unitários rápidos.',
      'Deprecações anunciam-se via cabeçalhos HTTP (`Deprecation`, `Sunset`) e telemetria real de uso antes de desligar versões antigas.',
    ],
    comparisons: [
      {
        targetName: 'Contract Testing vs Testes End-to-End (E2E)',
        difference: 'Contract Testing testa a fronteira API/Evento de forma isolada em segundos; E2E precisa de todos os serviços de pé e parte facilmente por dados de ambiente.',
        whenToUse: 'Muitos testes unitários + Contract Tests em todas as fronteiras de API/Kafka + um pequeno conjunto de testes E2E apenas para os fluxos críticos de negócio.',
      },
    ],
    vendorMappings: [
      { vendorId: 'github', vendorName: 'OpenAPI / Pact / Buf', productName: 'OpenAPI 3.1 + PactFlow + Confluent Schema Registry', role: 'Validação automática de contratos REST, gRPC e eventos em CI/CD', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Migrar uma coluna `name` para `first_name` + `last_name` numa app mobile com 2 milhões de instalações antigas usando Expand & Contract sem forçar update imediato.',
      'Bloquear automaticamente no GitHub Actions um PR que apagou um campo de um evento Kafka consumido pela equipa de Fraude.',
    ],
    keyTakeaway:
      'Se precisas de coordenar um "Big Bang Deploy" entre 5 equipas ao mesmo tempo, faltou-te Expand & Contract e retrocompatibilidade.',
    failureModes: [
      {
        symptom: 'App Mobile antiga crasha ao abrir imediatamente após deploy do backend.',
        rootCause: 'Backend mudou um campo de `null` para objeto ou removeu um atributo assumindo que todos os clientes já tinham a versão mais recente.',
        mitigation: 'Bloquear breaking changes via `oasdiff`/Schema Registry no CI e manter versão anterior até telemetria confirmar <0,1% de uso.',
      },
    ],
    deepQuestions: [
      {
        question: 'Como aplicas Expand & Contract a uma alteração de esquema de Base de Dados (ex: renomear uma coluna sem downtime)?',
        level: 'Sénior',
        answer:
          'Nunca faças `ALTER TABLE RENAME COLUMN` num deploy com réplicas antigas ainda a correr! Faz em 4 passos: 1) Adiciona nova coluna; 2) App escreve em ambas (*dual-write*) e faz backfill das linhas antigas; 3) App passa a ler da nova coluna; 4) Remove a coluna antiga num deploy posterior.',
      },
    ],
  },
  {
    id: 'supply-chain-sec-sbom',
    name: 'Software Supply Chain Security: SBOM, OIDC sem Chaves & Assinatura',
    shortName: 'Supply Chain & SBOM',
    domainId: 'security-ai',
    submapIds: ['cybersecurity-ai', 'devops-platform', 'production-internals-db-os'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'shield-alert',
    tags: ['sbom', 'supply-chain', 'slsa', 'cosign', 'oidc', 'trivy', 'cve', 'devsecops', 'dora'],
    aliases: ['SBOM (CycloneDX/SPDX)', 'SLSA & Cosign', 'Keyless OIDC CI/CD'],
    oneLiner:
      '80% do código em produção vem de dependências open-source — proteger o pipeline CI/CD com SBOM, assinatura criptográfica (Cosign) e OIDC sem credenciais estáticas trava ataques como SolarWinds e Log4Shell.',
    shortDescription:
      'A segurança moderna de software já não olha só para o teu código próprio: exige saber exatamente que bibliotecas estão dentro de cada contentor (**SBOM**), provar criptograficamente que a imagem foi construída pelo teu CI oficial (**SLSA / Cosign**) e eliminar chaves estáticas AWS/GCP no GitHub usando **Workload Identity Federation (OIDC)**.',
    whyItExists:
      'Quando surge uma vulnerabilidade crítica mundial (como Log4Shell ou xz-utils), organizações sem SBOM levam semanas a descobrir onde a biblioteca está instalada. E segredos estáticos vazados de pipelines CI/CD são hoje um dos vetores favoritos de intrusão.',
    businessAnalogy:
      'O SBOM é a lista obrigatória de ingredientes num produto alimentar: se um fornecedor contaminar um lote de farinha, em 2 minutos sabes exatamente quais os produtos nas prateleiras afetados. A assinatura Cosign é o selo de garantia que prova que ninguém abriu a caixa pelo caminho.',
    deepDive:
      'Os 4 controlos de referência em DevSecOps maduro:\n• **SBOM automático no build**: Gerar inventário CycloneDX/SPDX em cada build e indexá-lo para responder em segundos a novos CVEs (obrigatório em setores regulados / DORA / US EO).\n• **OIDC Keyless Auth (CI → Cloud)**: Em vez de colar uma `AWS_SECRET_ACCESS_KEY` eterna no GitHub Secrets, o GitHub emite um JWT OIDC de curta duração (5 min) que a Cloud troca por credenciais temporárias.\n• **Assinatura & Admission Control**: O CI assina a imagem Docker com **Sigstore Cosign** pelo digest SHA-256 (nunca confiar só na tag `:latest`!); o Kubernetes (Kyverno/OPA) recusa arrancar qualquer imagem não assinada.\n• **Base Images Mínimas (Distroless/Chainguard)**: Remover `bash`, `curl` e gestores de pacotes da imagem final reduz a superfície de CVEs em >90%.',
    historicalContext:
      'Após ataques históricos à cadeia de abastecimento (SolarWinds 2020, Log4j 2021, Codecov, xz-utils 2024), o framework **SLSA** (Google/OpenSSF) e o **Sigstore** tornaram-se o padrão de ouro da indústria.',
    howItWorks: [
      'Pull Request corre **SCA / SAST** (Trivy/Snyk/Semgrep) bloqueando CVEs críticos exploráveis e segredos acidentais no Git.',
      'O pipeline autentica-se na Cloud via **OIDC** (zero chaves estáticas) e constrói uma imagem **Distroless**.',
      'O build gera o **SBOM** e assina a imagem por digest SHA-256 com **Cosign**.',
      'No deploy em Kubernetes, um **Admission Controller** (Kyverno) valida a assinatura antes de permitir a execução do pod.',
    ],
    comparisons: [
      {
        targetName: 'Chaves Estáticas CI/CD vs OIDC Federation',
        difference: 'Chaves estáticas vivem meses/anos e vazam em logs ou repos; tokens OIDC expiram em minutos e vinculam-se ao repositório/branch exato.',
        whenToUse: 'OIDC Federation sempre — eliminar chaves estáticas de deploy é uma das vitórias de segurança com maior ROI em qualquer empresa.',
      },
    ],
    vendorMappings: [
      { vendorId: 'github', vendorName: 'GitHub / Sigstore', productName: 'GitHub OIDC + Dependabot + Cosign + Trivy', role: 'Pipeline keyless, scanning SCA, SBOM e assinatura criptográfica', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Binary Authorization + Artifact Analysis', role: 'Validação criptográfica de imagens no GKE antes do deploy', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Identificar em 30 segundos todos os microsserviços afetados por um CVE crítico consultando o repositório central de SBOMs.',
      'Bloquear automaticamente no cluster K8s uma imagem Docker empurrada manualmente por um developer sem passar pelo pipeline assinado.',
    ],
    keyTakeaway:
      'Fixa imagens por digest SHA-256, elimina chaves estáticas do CI com OIDC, gera SBOM em cada build e usa imagens Distroless.',
    failureModes: [
      {
        symptom: 'Imagem em produção muda de comportamento sem nenhum deploy novo.',
        rootCause: 'Manifesto Kubernetes referenciava tag mutável (`:v1` ou `:latest`) que foi sobrescrita no registry.',
        mitigation: 'Impor tags imutáveis no registry e referenciar imagens por digest `@sha256:...` com verificação de assinatura.',
      },
    ],
    deepQuestions: [
      {
        question: 'Porque é que um scanner de vulnerabilidades (Trivy) cheio de 400 alertas paralisa equipas em vez de aumentar a segurança?',
        level: 'Staff',
        answer:
          'Porque a maioria dos CVEs reportados vem de bibliotecas de sistema operativo que nunca são invocadas (alerta sem contexto = *alert fatigue*). A solução madura é combinar **imagens Distroless** (elimina 90% do ruído), priorização por **EPSS/KEV** (vulnerabilidades realmente exploradas) e **VEX** (marcar falsos positivos auditados).',
      },
    ],
  },
];
