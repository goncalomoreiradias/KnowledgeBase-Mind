import type { ConceptIconName } from '../types/schema';

export interface AnatomyStage {
  step: number;
  title: string;
  where: string;
  icon: ConceptIconName;
  summary: string;
  /** Concrete real-world wire/log/SQL/JSON/HTTP artifact showing what ACTUALLY happens */
  artifactLabel: string;
  artifactCode: string;
  latencyOrMetric?: string;
}

export interface TechnicalAnatomy {
  conceptId: string;
  headline: string;
  realScenario: string;
  concreteStack: string;
  stages: AnatomyStage[];
  /** Sharp, practical insider questions & trade-offs a Director / Principal brings up in architecture meetings */
  directorInsights: string[];
  /** Optional sub-map id that visually expands this topic */
  recommendedSubmapId?: string;
}

export const TECHNICAL_ANATOMY_PART_A: Record<string, TechnicalAnatomy> = {
  cdc: {
    conceptId: 'cdc',
    headline: 'Como o CDC captura cada alteração sem sobrecarregar a base de dados',
    realScenario:
      'Um cliente faz uma transferência de 50 € no Core Bancário (DB2/PostgreSQL). Como chega essa atualização à App Mobile em 200 ms sem correr nenhum SELECT pesado no Core?',
    concreteStack: 'IBM DB2 / PostgreSQL (WAL) → Debezium / Qlik Replicate → Apache Kafka → ODL (MongoDB / Postgres)',
    recommendedSubmapId: 'data-odl-adl-edl',
    stages: [
      {
        step: 1,
        title: 'Escrita Transacional no Core',
        where: 'Core Bancário · DB2 / PostgreSQL',
        icon: 'database',
        summary:
          'A aplicação Core executa um UPDATE normal na tabela de contas. Até aqui, o Core nem sabe que existe CDC ligado.',
        artifactLabel: 'SQL executado pelo Core Bancário',
        artifactCode: `BEGIN TRANSACTION;
UPDATE CONTAS
   SET SALDO = 950.00, UPDATED_AT = NOW()
 WHERE CONTA_ID = 'PT50-0042';
COMMIT;`,
        latencyOrMetric: '~3 ms',
      },
      {
        step: 2,
        title: 'Gravação no Transaction Log',
        where: 'Disco do SGBD · WAL / Redo Log / DB2 Journal',
        icon: 'hard-drive',
        summary:
          'Qualquer BD relacional grava primeiro todas as mudanças num ficheiro sequencial imutável (WAL no Postgres, Redo Log no Oracle, Journal no DB2) para garantir recuperação em caso de falha elétrica.',
        artifactLabel: 'Registo binário no Transaction Log (LSN = número de sequência)',
        artifactCode: `LSN #00089421 | TX_ID: 77412 | OP: UPDATE | TABLE: CORE.CONTAS
  BEFORE -> { CONTA_ID: "PT50-0042", SALDO: 1000.00 }
  AFTER  -> { CONTA_ID: "PT50-0042", SALDO:  950.00 }
  STATUS -> COMMITTED`,
        latencyOrMetric: 'Zero SELECTs na tabela!',
      },
      {
        step: 3,
        title: 'Leitura Passiva pelo Agente CDC',
        where: 'Conector CDC · Debezium / Qlik Replicate / IBM IDR',
        icon: 'activity',
        summary:
          'Em vez de perguntar à tabela "o que mudou?", o agente CDC lê apenas o fim do ficheiro de log como um leitor de fita contínua e guarda o último LSN lido (checkpoint). Não cria locks nem consome MIPS/CPU de queries.',
        artifactLabel: 'Estado interno do Agente CDC',
        artifactCode: `connector: debezium-db2-core
replication_slot: cdc_slot_prod
last_committed_lsn: 00089421   <-- ponteiro guardado!
lag_ms: 18 ms | table_locks: 0`,
        latencyOrMetric: '10–50 ms · 0 locks',
      },
      {
        step: 4,
        title: 'Publicação do Evento no Broker',
        where: 'Apache Kafka · Tópico core.contas',
        icon: 'waves',
        summary:
          'O agente CDC traduz o registo binário do log para um evento estruturado (JSON ou Avro validado por Schema Registry) e publica-o no tópico Kafka usando CONTA_ID como chave de partição (garantindo a ordem cronológica exata).',
        artifactLabel: 'Payload real publicado no tópico Kafka "core.contas"',
        artifactCode: `{
  "op": "u",
  "ts_ms": 1766057120410,
  "key": "PT50-0042",
  "before": { "saldo": 1000.00 },
  "after":  { "saldo":  950.00 },
  "source": { "db": "DB2_CORE", "lsn": 89421 }
}`,
        latencyOrMetric: 'Ordem garantida por conta',
      },
      {
        step: 5,
        title: 'Atualização Idempotente da ODL',
        where: 'Sink Connector → ODL (MongoDB / Postgres)',
        icon: 'layers',
        summary:
          'Um consumidor lê o evento do Kafka e faz UPSERT na ODL verificando o LSN (se receber o evento 2 vezes, ignora o repetido). Se a ODL estiver em manutenção 20 min, retoma no LSN #89421 sem perder um único movimento.',
        artifactLabel: 'Aplicação idempotente na ODL',
        artifactCode: `UPSERT INTO odl_saldos (conta_id, saldo, last_lsn)
VALUES ('PT50-0042', 950.00, 89421)
WHERE odl_saldos.last_lsn < 89421;
// App Mobile consulta agora a ODL em 12 ms!`,
        latencyOrMetric: 'Total ponta-a-ponta < 200 ms',
      },
    ],
    directorInsights: [
      'Na reunião com os DBAs, pergunta: "As tabelas no DB2/Oracle já têm logging suplementar ativo (DATA CAPTURE CHANGES / Supplemental Logging)? Sem isso o log não guarda os campos antes/depois."',
      'Pergunta sempre pelo Initial Snapshot: "O CDC lê mudanças futuras — como vamos carregar os 50 milhões de linhas históricas iniciais sem bloquear a Produção?" (Resposta certa: snapshot incremental por blocos fora de pico).',
      'Atenção a Schema Drift: "O que acontece se a equipa do Core adicionar uma coluna à tabela? Precisamos de Schema Registry (Avro/Protobuf) com política BACKWARD compatible para não partir os consumidores."',
    ],
  },

  'tls-encryption': {
    conceptId: 'tls-encryption',
    headline: 'O que acontece nos bastidores nos 40 ms do cadeado HTTPS (TLS 1.3)',
    realScenario:
      'Abres o Homebanking no telemóvel. Como conseguem dois desconhecidos (o teu browser e o servidor do banco) combinar uma chave secreta numa rede Wi-Fi pública sem ninguém a intercetar?',
    concreteStack: 'Browser / App → TCP :443 → TLS 1.3 (ECDHE + X.509 + AES-256-GCM)',
    recommendedSubmapId: 'packet-journey',
    stages: [
      {
        step: 1,
        title: 'Ligação TCP & ClientHello',
        where: 'Browser → Porta 443 do Servidor',
        icon: 'globe',
        summary:
          'Após o aperto de mão TCP (SYN/ACK), o browser envia o pacote ClientHello com a lista de cifras que suporta, o nome do domínio (SNI) e a sua metade pública temporária da matemática Diffie-Hellman (ECDHE).',
        artifactLabel: 'Pacote TLS ClientHello',
        artifactCode: `TLSv1.3 ClientHello
  SNI: homebanking.banco.pt
  CipherSuites: [TLS_AES_256_GCM_SHA384, TLS_CHACHA20_POLY1305]
  KeyShare (X25519): 0x9f4a...7b1c (chave efémera pública)`,
        latencyOrMetric: '~10 ms',
      },
      {
        step: 2,
        title: 'Certificado X.509 & Prova de Identidade',
        where: 'Servidor / Load Balancer → Browser',
        icon: 'lock',
        summary:
          'O servidor responde com a sua metade pública ECDHE, o seu Certificado Digital X.509 (emitido por uma Autoridade Certificadora de confiança como DigiCert/Let’s Encrypt) e uma assinatura provando que possui a chave privada.',
        artifactLabel: 'Certificado X.509 devolvido pelo servidor',
        artifactCode: `Subject: CN=homebanking.banco.pt
Issuer:  DigiCert Global G2 TLS RSA SHA256
Valid:   2026-01-01 -> 2026-04-01 (90 dias)
Signature: VERIFIED against OS Root Trust Store ✓`,
        latencyOrMetric: '~15 ms',
      },
      {
        step: 3,
        title: 'Segredo Partilhado sem Nunca Viajar na Rede',
        where: 'Cálculo local em ambos os lados (ECDHE)',
        icon: 'key',
        summary:
          'Usando criptografia de curvas elípticas, ambos calculam exatamente a MESMA chave simétrica de sessão (AES-256) localmente. Um hacker a escutar o Wi-Fi vê apenas as metades públicas e não consegue reconstruir a chave.',
        artifactLabel: 'Derivação simétrica de sessão',
        artifactCode: `Client_Private * Server_Public == Server_Private * Client_Public
=> Session_Key_AES256 = HKDF("a8f2...91e0")
(Forward Secrecy: destruída no fim da ligação!)`,
        latencyOrMetric: '1-RTT total em TLS 1.3',
      },
      {
        step: 4,
        title: 'Tráfego HTTP Totalmente Cifrado',
        where: 'Túnel AES-256-GCM ponta-a-ponta',
        icon: 'shield',
        summary:
          'A partir deste instante, cada pedido HTTP (passwords, tokens JWT, saldos) viaja cifrado com AES-256-GCM — que garante confidencialidade E integridade (se 1 bit for alterado, o pacote é rejeitado).',
        artifactLabel: 'Na rede pública vs Dentro do servidor',
        artifactCode: `Na rede Wi-Fi: 0x7e 0xa4 0x19 0xfc 0x88 ... (ruído ilegível)
No servidor:   GET /api/v1/contas | Authorization: Bearer eyJhbG...`,
        latencyOrMetric: 'Overhead < 1%',
      },
    ],
    directorInsights: [
      'Diferença executiva crucial: "Criptografia assimétrica (RSA/ECDSA) é lenta e serve SÓ no início para provar identidade e combinar a chave; a conversa inteira usa criptografia simétrica (AES-256) que corre em hardware no CPU."',
      'Em banca/Zero Trust, pergunta sempre: "Fazemos TLS Termination no Load Balancer e tráfego limpo lá dentro, ou usamos mTLS (Mutual TLS) onde ambos os servidores provam identidade com certificado?"',
      'A Apple/Google estão a reduzir a validade máxima de certificados públicos para 47 dias — quem ainda renova certificados à mão vai ter paragens em produção (solução: ACME / cert-manager).',
    ],
  },

  dns: {
    conceptId: 'dns',
    headline: 'Como um nome ("app.banco.pt") vira um endereço IP em 15 milissegundos',
    realScenario:
      'Digitas app.banco.pt no telemóvel. A rede TCP/IP não entende letras — precisa de um número IP (ex: 104.18.22.9). Como descobre o telemóvel esse IP entre milhares de milhões de sites?',
    concreteStack: 'Cache OS → Resolver Recursivo (ISP / 1.1.1.1) → Root (.) → TLD (.pt) → Authoritative NS (Route53 / Cloud DNS)',
    recommendedSubmapId: 'packet-journey',
    stages: [
      {
        step: 1,
        title: 'Verificação da Cache Local',
        where: 'Browser & Sistema Operativo',
        icon: 'zap',
        summary:
          'Antes de ir à Internet, o browser e o sistema operativo verificam se já traduziram "app.banco.pt" recentemente e se o prazo de validade (TTL — Time To Live) ainda não expirou.',
        artifactLabel: 'Cache DNS Local',
        artifactCode: `LOOKUP app.banco.pt -> CACHE MISS (não encontrado ou TTL=0)
=> Pergunta ao Resolver Recursivo configurado (ex: 1.1.1.1)`,
        latencyOrMetric: '< 1 ms (se Hit)',
      },
      {
        step: 2,
        title: 'Hierarquia: Root → TLD (.pt) → Autoritativo',
        where: 'Servidores DNS Globais (UDP/53 ou DoH)',
        icon: 'globe',
        summary:
          'Se o Resolver também não tiver em cache, sobe à raiz da Internet (Root Servers) que aponta para os servidores ".pt", que por sua vez apontam para o servidor DNS oficial do banco (Route 53 / Cloudflare / Cloud DNS).',
        artifactLabel: 'Cadeia de delegação DNS',
        artifactCode: `1. Root (.)      -> "Fala com os servidores do .pt"
2. TLD (.pt)     -> "O banco.pt é gerido por ns1.cloudflare.com"
3. Authoritative -> "app.banco.pt é 104.18.22.9 (TTL: 300s)"`,
        latencyOrMetric: '15–40 ms',
      },
      {
        step: 3,
        title: 'Devolução do Registo A / CNAME + TTL',
        where: 'Authoritative DNS → Resolver → Browser',
        icon: 'router',
        summary:
          'O servidor devolve o registo (A para IPv4, AAAA para IPv6, ou CNAME para alias) acompanhado do TTL (ex: 300 segundos). Durante 5 minutos ninguém precisa de voltar a perguntar.',
        artifactLabel: 'Resposta DNS real (dig app.banco.pt)',
        artifactCode: `;; ANSWER SECTION:
app.banco.pt.   300   IN   CNAME  prod-eu.cdn-banco.net.
prod-eu.cdn.    60    IN   A      104.18.22.9`,
        latencyOrMetric: 'TTL define velocidade de Failover!',
      },
      {
        step: 4,
        title: 'Ligação ao IP Real',
        where: 'Browser → IP 104.18.22.9:443',
        icon: 'network',
        summary:
          'Com o IP na mão, o telemóvel abre finalmente a ligação TCP + TLS para 104.18.22.9 na porta 443.',
        artifactLabel: 'Próximo passo na pilha de rede',
        artifactCode: `CONNECT 104.18.22.9:443 (HTTPS) -> CDN / WAF / Load Balancer`,
        latencyOrMetric: 'Pronto para HTTP',
      },
    ],
    directorInsights: [
      'Segredo de Disaster Recovery: "Se o teu TTL de DNS for 24 horas (86400s), quando mudares o tráfego para o Datacenter secundário numa crise, milhões de utilizadores vão continuar a bater no datacenter morto durante horas! Em sistemas críticos usa TTL de 30–60s."',
      'DNS é também o mecanismo de Geo-Routing (enviar clientes de Lisboa para a região Cloud eu-west e clientes do Brasil para southamerica-east).',
    ],
  },

  'api-gateway': {
    conceptId: 'api-gateway',
    headline: 'O que executa um API Gateway em 5 ms antes de chamar o teu microserviço',
    realScenario:
      'A App Mobile pede GET /v1/saldos. Em vez de cada microserviço repetir código de login, limites de pedidos e logs, o API Gateway resolve tudo numa camada única governada.',
    concreteStack: 'Apigee / Kong / AWS API Gateway / Azure APIM → Microserviços (GKE/AKS)',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Validação de Identidade (JWT / OAuth2)',
        where: 'Plugin Auth do API Gateway',
        icon: 'key',
        summary:
          'Lê o cabeçalho Authorization: Bearer <JWT>, valida a assinatura criptográfica com a chave pública (JWKS) do Identity Provider e confirma que o token não expirou nem perdeu o scope "accounts:read".',
        artifactLabel: 'Verificação Stateless de Token',
        artifactCode: `Authorization: Bearer eyJhbGciOiJSUzI1NiJ9...
-> Assinatura RS256: VÁLIDA ✓ | exp: +14 min | scope: accounts:read
-> Rejeita imediatamente com HTTP 401 se inválido (0 carga no backend)`,
        latencyOrMetric: '~1 ms',
      },
      {
        step: 2,
        title: 'Rate Limiting & Quotas (Proteção de Picos)',
        where: 'Contador distribuído em Redis',
        icon: 'gauge',
        summary:
          'Verifica quantos pedidos este cliente/parceiro já fez neste segundo (algoritmo Token Bucket). Se um parceiro entrar num loop infinito, o Gateway devolve HTTP 429 protegendo o banco inteiro.',
        artifactLabel: 'Decisão de Throttling',
        artifactCode: `KEY: rate:client_mobile_8821:sec_17660571
COUNT: 14 / 100 req/s -> ALLOW ✓
(Se > 100 req/s -> HTTP 429 Too Many Requests + Retry-After: 2s)`,
        latencyOrMetric: '~1 ms',
      },
      {
        step: 3,
        title: 'Validação de Contrato & Transformação',
        where: 'Motor de Políticas OpenAPI',
        icon: 'file-json',
        summary:
          'Confirma que o JSON segue o contrato OpenAPI/Swagger, injeta um X-Correlation-ID único para rastrear o pedido em todos os logs e remove cabeçalhos internos perigosos.',
        artifactLabel: 'Cabeçalhos injetados para rastreabilidade',
        artifactCode: `X-Correlation-ID: trace-9b2f-4a11-88c1
X-Authenticated-User: cif_882910
OpenAPI Schema Check: PASS ✓`,
        latencyOrMetric: '~1 ms',
      },
      {
        step: 4,
        title: 'Encaminhamento Inteligente & mTLS',
        where: 'Upstream Service (ex: accounts-svc:8443)',
        icon: 'router',
        summary:
          'Encaminha /v1/saldos para o serviço interno certo (podendo fazer Canary 95% v1 / 5% v2) usando mTLS interno e aplica Circuit Breaker se o backend estiver lento.',
        artifactLabel: 'Tabela de Encaminhamento',
        artifactCode: `ROUTE /v1/saldos/** -> https://accounts-svc.internal:8443 (mTLS)
Timeout Budget: 800 ms | Circuit Breaker: CLOSED`,
        latencyOrMetric: 'Total overhead ~4 ms',
      },
    ],
    directorInsights: [
      'Regra de ouro contra o anti-padrão ESB: "O API Gateway faz segurança, quotas, observabilidade e encaminhamento — NUNCA metas regras de negócio pesadas (cálculo de juros, joins de 4 serviços) dentro do Gateway!"',
      'Em Open Banking / PSD2, o API Gateway é o ponto onde se aplica mTLS com certificados eIDAS QWAC e consentimento granular OAuth2.',
    ],
  },

  'event-streaming': {
    conceptId: 'event-streaming',
    headline: 'Por dentro do Apache Kafka: Partições, Offsets e Consumer Groups',
    realScenario:
      'Ocorre uma compra com cartão. Como conseguem 4 equipas diferentes (Fraude, Notificação Push, ODL e Data Lake) ler o mesmo evento em tempo real sem interferirem umas nas outras?',
    concreteStack: 'Producer → Apache Kafka / Confluent / Google Pub/Sub → múltiplos Consumer Groups',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Producer escolhe a Partição pela Chave',
        where: 'Serviço de Cartões (Producer)',
        icon: 'zap',
        summary:
          'O produtor envia o evento com uma chave (ex: CARTAO_ID). O Kafka aplica hash(CARTAO_ID) % N para colocar TODOS os eventos daquele cartão na mesma partição — garantindo ordem estrita.',
        artifactLabel: 'Envio particionado',
        artifactCode: `TOPIC: cards.transactions | KEY: "CARD-4491"
hash("CARD-4491") % 6 -> Partition #2
Payload: { "amount": 42.50, "merchant": "Lisboa" }`,
        latencyOrMetric: '~2 ms',
      },
      {
        step: 2,
        title: 'Append-Only Log & Replicação ISR',
        where: 'Cluster de Brokers Kafka (3 nós)',
        icon: 'hard-drive',
        summary:
          'O Broker Leader grava o evento no fim do ficheiro sequencial da Partition #2 (offset #10482) e replica-o para 2 Brokers Followers (In-Sync Replicas) antes de confirmar acks=all. Escrita sequencial em disco é absurdamente rápida.',
        artifactLabel: 'Log imutável da Partition #2',
        artifactCode: `[Offset 10480] -> [Offset 10481] -> [Offset 10482: CARD-4491 42.50€]
Replicação: Broker-1 (Leader) ✓ | Broker-2 ✓ | Broker-3 ✓ (acks=all)`,
        latencyOrMetric: 'Durabilidade zero-perda',
      },
      {
        step: 3,
        title: 'Leitura Independente por Consumer Groups',
        where: 'Fraude · Push · ODL · Data Lake',
        icon: 'waves',
        summary:
          'Ao contrário de uma fila clássica que apaga a mensagem assim que é lida, o Kafka mantém o log durante dias/semanas. Cada equipa tem o seu próprio Consumer Group e o seu próprio marcador de leitura (Offset).',
        artifactLabel: 'Ponteiros independentes no mesmo tópico',
        artifactCode: `Group "antifraude-svc"  -> leu até Offset 10482 (lag: 0)
Group "push-mobile-svc" -> leu até Offset 10482 (lag: 0)
Group "edl-ingestion"   -> leu até Offset 10450 (lag: 32, a recuperar)`,
        latencyOrMetric: '1 produtor → N consumidores',
      },
      {
        step: 4,
        title: 'Replay Histórico sem Pedir Nada à Origem',
        where: 'Novo serviço ou correção de bug',
        icon: 'git-branch',
        summary:
          'Se amanhã lançares um novo modelo de IA ou corrigires um bug no serviço de pontos, basta repor o Offset desse Consumer Group para ontem às 00h e reprocessar todos os eventos automaticamente!',
        artifactLabel: 'Comando de Replay',
        artifactCode: `kafka-consumer-groups --group loyalty-v2 --reset-offsets --to-datetime 2026-12-17T00:00:00Z`,
        latencyOrMetric: 'Superpoder do Event Log',
      },
    ],
    directorInsights: [
      'A pergunta que impressiona qualquer engenheiro sénior: "Qual é a nossa Partition Key? Se escolhermos mal (ex: país=PT), criamos uma Hot Partition onde 90% do tráfego vai para 1 único servidor."',
      'Kafka NÃO substitui uma base de dados transacional para pesquisas arbitrárias — é o sistema nervoso de eventos que alimenta BDs, ODL e Data Lakes.',
    ],
  },

  'queues-vs-streams': {
    conceptId: 'queues-vs-streams',
    headline: 'A diferença mecânica real: Fila de Comandos (MQ/SQS) vs Stream (Kafka)',
    realScenario:
      'Quando devo recomendar IBM MQ / RabbitMQ / SQS versus Apache Kafka num parecer de arquitetura?',
    concreteStack: 'IBM MQ / RabbitMQ / AWS SQS vs Apache Kafka / Confluent / Google Pub/Sub',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Fila Clássica: Trabalho Ponto-a-Ponto',
        where: 'IBM MQ / RabbitMQ / SQS',
        icon: 'box',
        summary:
          'Uma mensagem é uma TAREFA/COMANDO ("Emite fatura #99"). Vários workers competem pela fila, mas apenas UM processa a tarefa. Assim que envia ACK, a mensagem é apagada da fila.',
        artifactLabel: 'Ciclo de vida numa Fila (Competing Consumers)',
        artifactCode: `Queue [EmitirFatura#99] --> Worker-2 bloqueia (Visibility Timeout 30s)
Worker-2 gera PDF -> envia ACK -> Mensagem APAGADA da fila ✓`,
        latencyOrMetric: '1 mensagem → 1 worker',
      },
      {
        step: 2,
        title: 'Falha & Dead-Letter Queue (DLQ)',
        where: 'Fila de Erros Isolada',
        icon: 'shield-alert',
        summary:
          'Se a fatura #99 tiver um NIF inválido e falhar 3 vezes seguidas, a fila move-a automaticamente para a DLQ (Dead-Letter Queue) para não bloquear as outras 10.000 faturas saudáveis atrás dela.',
        artifactLabel: 'Isolamento de Poison Pill',
        artifactCode: `Retry 1 (fail) -> Retry 2 (fail) -> Retry 3 (fail)
=> MOVE to queue: faturas.DLQ + Alerta PagerDuty/Grafana`,
        latencyOrMetric: 'Sem bloqueio de fila',
      },
      {
        step: 3,
        title: 'Event Stream: Facto Imutável para Múltiplos Destinos',
        where: 'Apache Kafka / Event Hubs',
        icon: 'waves',
        summary:
          'Um evento é um FACTO DO PASSADO ("Fatura #99 foi paga"). Permanece gravado no log por retenção (ex: 7 dias) e TODOS os sistemas interessados (Contabilidade, CRM, BI, Fraude) leem a sua própria cópia em paralelo.',
        artifactLabel: 'Fan-out & Replay em Stream',
        artifactCode: `Topic [FaturaPaga#99] (retido 7 dias)
  ├── Contabilidade lê (offset 501)
  ├── CRM lê (offset 501)
  └── Data Lake lê (offset 501)`,
        latencyOrMetric: '1 facto → N equipas + Replay',
      },
    ],
    directorInsights: [
      'Regra simples que podes dizer em 10 segundos numa reunião: "Se queres dar uma ORDEM a um trabalhador específico (e apagar depois) → Fila (SQS/RabbitMQ/MQ). Se queres anunciar um FACTO para vários sistemas presentes e futuros com replay → Stream (Kafka)."',
      'Em produção, quase todas as empresas maduras usam AMBOS no lugar certo.',
    ],
  },

  'saga-outbox-dlq': {
    conceptId: 'saga-outbox-dlq',
    headline: 'Como evitar o Dual-Write e fazer estornos automáticos (Outbox + Saga)',
    realScenario:
      'Uma compra debita a conta no Serviço A, reserva stock no Serviço B e emite envio no Serviço C. O que acontece se o Serviço B falhar a meio, ou se o servidor cair logo após debitar a conta?',
    concreteStack: 'PostgreSQL (Tabela Outbox) + Debezium CDC + Temporal / AWS Step Functions',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Transactional Outbox (Zero Dual-Write)',
        where: 'Mesma transação SQL no Serviço A',
        icon: 'database',
        summary:
          'Em vez de gravar na BD e depois chamar o Kafka (onde um crash a meio deixa dados inconsistentes), gravas o negócio E o evento na tabela OUTBOX dentro da MESMA transação ACID local.',
        artifactLabel: 'Transação atómica com tabela Outbox',
        artifactCode: `BEGIN;
  UPDATE contas SET saldo = saldo - 100 WHERE id = 42;
  INSERT INTO outbox_events (id, type, payload)
  VALUES ('evt-99', 'DEBIT_DONE', '{"order": 501, "amount": 100}');
COMMIT;  -- Ou gravam os dois, ou não grava nenhum!`,
        latencyOrMetric: '100% atómico',
      },
      {
        step: 2,
        title: 'Publicação Garantida via Relay / CDC',
        where: 'Debezium → Kafka / Orquestrador',
        icon: 'activity',
        summary:
          'Um processo CDC lê a tabela outbox_events e entrega o evento ao Orquestrador da Saga. Mesmo que o Kafka esteja em baixo 5 minutos, o evento espera seguro na tabela Outbox.',
        artifactLabel: 'Entrega At-Least-Once garantida',
        artifactCode: `Outbox Relay lê evt-99 -> Publica no Orquestrador (Temporal)
Idempotency-Key: "order-501-step-1" (protege contra duplicados)`,
        latencyOrMetric: 'Zero eventos perdidos',
      },
      {
        step: 3,
        title: 'Falha no Passo Seguinte → Transação de Compensação',
        where: 'Orquestrador Saga (Temporal / Step Functions)',
        icon: 'git-branch',
        summary:
          'O Serviço B responde "Sem Stock!". Como o Serviço A já fez COMMIT, não existe ROLLBACK SQL global. A Saga executa automaticamente uma ação de negócio inversa (Compensação): creditar 100 € de volta na conta.',
        artifactLabel: 'Máquina de Estados da Saga em ação',
        artifactCode: `Step 1: DebitarConta(100€)  -> SUCCESS ✓
Step 2: ReservarStock()     -> FAILED (Sem Stock) ✗
=> COMPENSATE Step 1: EstornarConta(100€) -> SUCCESS ✓
Final State: ORDER_CANCELLED_COMPENSATED`,
        latencyOrMetric: 'Consistência eventual garantida',
      },
    ],
    directorInsights: [
      'Nunca deixes uma equipa implementar Two-Phase Commit (2PC/XA) entre microserviços ou APIs bancárias externas: locks distribuídos matam a disponibilidade.',
      'Orquestração (Temporal/Step Functions) dá-te um painel visual onde vês exatamente em que passo parou cada processo de cliente; Coreografia pura (só eventos) torna-se difícil de depurar acima de 4 serviços.',
    ],
  },

  'resilience-circuit-breaker': {
    conceptId: 'resilience-circuit-breaker',
    headline: 'Como um Circuit Breaker impede um serviço lento de deitar abaixo o banco inteiro',
    realScenario:
      'Um parceiro externo de Scoring de Crédito começa a demorar 30 segundos a responder. Sem proteção, todas as threads do teu servidor ficam presas à espera e a App inteira morre em 45 segundos.',
    concreteStack: 'Istio / Envoy Service Mesh · Resilience4j · Polly · Apigee',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Estado CLOSED (Operação Normal)',
        where: 'Proxy / Biblioteca de Resiliência',
        icon: 'check-circle',
        summary:
          'Os pedidos passam normalmente com um Timeout curto obrigatório (ex: 800 ms). O disjuntor observa em janela deslizante a percentagem de erros 5xx e timeouts.',
        artifactLabel: 'Telemetria em janela deslizante (últimos 20 pedidos)',
        artifactCode: `STATE: CLOSED | Timeout: 800ms
Last 20 calls: 19 OK (120ms avg), 1 Timeout -> Error rate: 5% (< 50%)`,
        latencyOrMetric: 'Tráfego normal',
      },
      {
        step: 2,
        title: 'Estado OPEN (Disjuntor Dispara — Fast-Fail)',
        where: 'Quando falhas > 50%',
        icon: 'shield-alert',
        summary:
          'Assim que a taxa de falha ultrapassa 50%, o disjuntor ABRE. Durante 30 segundos, nenhum pedido é enviado ao parceiro morto: responde imediatamente em 1 ms com Fallback (ex: regra conservadora ou mensagem elegante).',
        artifactLabel: 'Proteção imediata de threads e CPU',
        artifactCode: `STATE: OPEN (Cool-down: 30s)
Incoming call -> FAST-FAIL em 0.4 ms (não espera 30s!)
Fallback -> "Aprovação em revisão manual — pedido guardado"`,
        latencyOrMetric: 'Salva a App inteira!',
      },
      {
        step: 3,
        title: 'Estado HALF-OPEN (Sonda de Recuperação)',
        where: 'Após 30 segundos',
        icon: 'activity',
        summary:
          'Passados 30 segundos, deixa passar apenas 3 pedidos de teste (canários). Se os 3 responderem OK em <800 ms, volta a CLOSED; se falharem, reabre por mais 30 segundos.',
        artifactLabel: 'Recuperação automática sem intervenção humana',
        artifactCode: `STATE: HALF-OPEN -> Envia 3 probes de teste
Probe 1: 200 OK (95ms) | Probe 2: 200 OK | Probe 3: 200 OK
=> TRANSITION TO CLOSED ✓`,
        latencyOrMetric: 'Auto-healing',
      },
    ],
    directorInsights: [
      'Atenção ao "Retry Storm": fazer retry imediato sem Exponential Backoff + Jitter (atraso aleatório) multiplica por 5× o tráfego sobre um serviço que já está a morrer — é o equivalente a fazer um ataque DDoS a ti próprio!',
      'Combina sempre 3 peças: Timeout curto + Circuit Breaker + Bulkhead (piscinas separadas de threads para que um parceiro lento nunca esgote os recursos dos outros).',
    ],
  },

  odl: {
    conceptId: 'odl',
    headline: 'Por dentro de uma ODL: Como responde em 15 ms enquanto o Mainframe descansa',
    realScenario:
      '500.000 clientes abrem a App às 09h da segunda-feira para ver o ordenado. A ODL entrega a visão agregada (Conta + Cartões + Movimentos) numa única leitura ultrarrápida.',
    concreteStack: 'Mainframe/Core → CDC + Kafka → ODL (MongoDB Atlas / PostgreSQL / AlloyDB) → APIs Digitais',
    recommendedSubmapId: 'data-odl-adl-edl',
    stages: [
      {
        step: 1,
        title: 'Ingestão Contínua Assíncrona (Write Path)',
        where: 'CDC + Kafka → Serviço de Projeção',
        icon: 'waves',
        summary:
          'A ODL não consulta o Mainframe quando o cliente abre a App. Ela recebe continuamente eventos de Contas, Cartões e Créditos via Kafka e vai pré-montando a vista pronta para o ecrã.',
        artifactLabel: 'Desnormalização (CQRS Read Model)',
        artifactCode: `Evento 1 (Core):  Conta #42 saldo = 1.450 €
Evento 2 (Cards): Cartão #9 limite disponível = 2.000 €
=> Projeção atualiza documento único do cliente na ODL`,
        latencyOrMetric: 'Pré-calculado antes do clique',
      },
      {
        step: 2,
        title: 'Armazenamento Otimizado para Leitura',
        where: 'MongoDB / PostgreSQL JSONB / DynamoDB',
        icon: 'database',
        summary:
          'Em vez de obrigar a App a fazer 6 JOINs pesados entre tabelas normalizadas de 1985, o documento do cliente na ODL já está pronto e indexado por cliente_id.',
        artifactLabel: 'Documento desnormalizado na ODL',
        artifactCode: `{
  "cliente_id": "CIF-882910",
  "contas": [{ "iban": "PT50...42", "saldo": 1450.00 }],
  "cartoes": [{ "mask": "**** 4491", "disponivel": 2000.00 }],
  "sync_ts": "2026-12-18T09:00:01.120Z"
}`,
        latencyOrMetric: '1 única leitura por índice',
      },
      {
        step: 3,
        title: 'Serviço 24/7 Mesmo com Batch no Core',
        where: 'API Gateway → ODL → App Mobile',
        icon: 'smartphone',
        summary:
          'Às 02h da manhã o Mainframe pode entrar em manutenção batch — a App continua a mostrar saldos e últimos movimentos em 15 ms com 99,99% de disponibilidade e custo de MIPS reduzido em 60–80%.',
        artifactLabel: 'Resposta da API Digital',
        artifactCode: `GET /v1/dashboard/CIF-882910 -> HTTP 200 OK (14 ms)
Mainframe MIPS consumidos nesta consulta: 0`,
        latencyOrMetric: 'p99 < 25 ms · 0 MIPS',
      },
    ],
    directorInsights: [
      'A pergunta-chave sobre ODL: "A ODL é apenas leitura (Read-Through/CQRS) ou aceita também escritas diretas (Stand-in Processing)?" — Escritas diretas exigem sincronização bidirecional e reconciliação rigorosa com o Core.',
      'Business Case matador para o CFO: na banca tradicional, o offload de leituras para uma ODL paga-se a si próprio em 12–18 meses só na poupança de licenciamento MIPS do Mainframe.',
    ],
  },

  edl: {
    conceptId: 'edl',
    headline: 'Da Selva de Dados à Verdade Única: Arquitetura Medallion (Bronze → EDL → ADL)',
    realScenario:
      'O Financeiro diz que temos 1,2M de clientes ativos e o Marketing diz 1,45M. Como transforma a EDL dados brutos de 15 sistemas numa fonte única auditável (BCBS 239)?',
    concreteStack: 'GCS/S3 (Bronze) → BigQuery / Snowflake / Databricks + dbt (EDL/Silver → ADL/Gold) + Purview/Dataplex',
    recommendedSubmapId: 'data-odl-adl-edl',
    stages: [
      {
        step: 1,
        title: 'Landing / Bronze (Cópia Fiel Imutável)',
        where: 'Cloud Storage / Lakehouse Raw',
        icon: 'hard-drive',
        summary:
          'Os dados chegam dos 15 sistemas exatamente como estão na origem (JSON, Parquet, CSV), datados e particionados. Nunca se apaga nem altera a camada Bronze — é a prova de auditoria.',
        artifactLabel: 'Caminho particionado na zona Bronze',
        artifactCode: `gs://banco-datalake-raw/core_clientes/dt=2026-12-18/part-001.parquet
(Registos brutos preservados sem alteração para reprocessamento)`,
        latencyOrMetric: 'Imutável & reprocessável',
      },
      {
        step: 2,
        title: 'Limpeza, Deduplicação & Modelo EDL (Silver)',
        where: 'dbt / Spark SQL na EDL',
        icon: 'workflow',
        summary:
          'Modelos SQL versionados em Git removem duplicados, padronizam datas/moedas, aplicam MDM (Golden Record de Cliente) e correm testes automáticos de qualidade antes de publicar na EDL.',
        artifactLabel: 'Testes automáticos de qualidade (dbt)',
        artifactCode: `models:
  - name: edl_clientes_golden
    columns:
      - name: nif_hash  -> tests: [not_null, unique]
      - name: segmento  -> tests: [accepted_values: ['Mass','Affluent','Private']]`,
        latencyOrMetric: 'Contrato de dados validado',
      },
      {
        step: 3,
        title: 'Lineage & Mascaramento PII (Catálogo)',
        where: 'Dataplex / Unity Catalog / Collibra',
        icon: 'book-open',
        summary:
          'O Catálogo regista automaticamente que a coluna "risco_pd" na ADL veio de "edl_clientes" que veio de "DB2.T_CLI". Analistas sem perfil PII veem automaticamente "nif: ***910" por Policy Tag.',
        artifactLabel: 'Rastreabilidade BCBS 239',
        artifactCode: `LINEAGE: DB2.T_CLI.NIF -> raw.cli -> edl_clientes -> adl_risco_bce
POLICY:  Tag "PII_HIGH" => Dynamic Masking ativo para grupo BI_Analysts`,
        latencyOrMetric: '100% auditável',
      },
      {
        step: 4,
        title: 'Consumo Especializado na ADL (Gold)',
        where: 'Data Marts de Risco, Finanças, BI & ML',
        icon: 'bar-chart',
        summary:
          'A partir da EDL única, cada área consome métricas oficiais padronizadas na ADL (ex: "Cliente Ativo" tem uma única fórmula oficial usada por Finanças e Marketing).',
        artifactLabel: 'Métrica única certificada',
        artifactCode: `SELECT mes, COUNT(DISTINCT cliente_golden_id) AS clientes_ativos
  FROM adl_metricas_oficiais.kpis_mensais
 GROUP BY mes;  -- Mesmo número no Power BI e no Relatório do Conselho!`,
        latencyOrMetric: 'Fim das guerras de Excel',
      },
    ],
    directorInsights: [
      'A frase que alinha negócio e IT: "Tecnologia de Data Lake sem Data Ownership (quem aprova a definição oficial de Cliente Ativo?) cria apenas um pântano de dados mais caro."',
      'Exige sempre CI/CD para dados (dbt + testes automáticos): se um ficheiro chegar com 40% de nulos, o pipeline deve travar na porta da EDL em vez de contaminar os dashboards do CEO.',
    ],
  },

  'mft-edi-file-integration': {
    conceptId: 'mft-edi-file-integration',
    headline: 'O que acontece quando um banco ou empresa troca ficheiros via MFT / AS2 / PGP',
    realScenario:
      'Recebes diariamente às 23h um ficheiro com 120.000 débitos diretos SEPA ou faturas EDIFACT de um parceiro. Como garantir que ninguém o leu, ninguém o alterou e nunca é processado duas vezes?',
    concreteStack: 'Axway / IBM Sterling / AWS Transfer Family (SFTP/AS2) + PGP + Antivírus + SHA-256 + SAP/Core',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Cifra PGP & Assinatura na Origem',
        where: 'Servidor do Parceiro',
        icon: 'lock',
        summary:
          'Mesmo antes de enviar, o parceiro assina o ficheiro com a SUA chave privada (prova autoria) e cifra-o com a TUA chave pública PGP (só a tua empresa consegue abri-lo).',
        artifactLabel: 'Envelope criptográfico do ficheiro',
        artifactCode: `faturas_20261218.xml  -->  faturas_20261218.xml.pgp
Assinado por: KeyID 0x44A1 (Fornecedor) | Cifrado para: KeyID 0x99F2 (Banco)`,
        latencyOrMetric: 'Confidencial em repouso',
      },
      {
        step: 2,
        title: 'Transporte Seguro (SFTP / AS2) & Recibo MDN',
        where: 'Gateway MFT na DMZ',
        icon: 'file-json',
        summary:
          'O ficheiro entra pelo túnel cifrado SFTP (SSH) ou AS2 (HTTPS). No protocolo AS2, o teu servidor devolve automaticamente um recibo assinado (MDN) que serve como prova legal de entrega.',
        artifactLabel: 'Recibo criptográfico AS2 MDN',
        artifactCode: `AS2-From: BANCO_PT | AS2-To: PARCEIRO_X
Disposition: automatic-action/MDN-sent-automatically; processed
Received-Content-MIC: 8f9a2c4e... (prova matemática de receção íntegra)`,
        latencyOrMetric: 'Não-repúdio legal',
      },
      {
        step: 3,
        title: 'Decifra, Antivírus & Controlo Anti-Duplicados',
        where: 'Zona de Staging / Pipeline MFT',
        icon: 'shield',
        summary:
          'O MFT decifra o PGP, passa antivírus e calcula o hash SHA-256 do ficheiro inteiro. Se o parceiro reenviar acidentalmente o mesmo ficheiro 2 vezes, o hash já existe na tabela de controlo e é bloqueado!',
        artifactLabel: 'Verificação idempotente por Hash SHA-256',
        artifactCode: `SHA256 = "e3b0c44298fc1c149afbf4c8996fb924..."
SELECT 1 FROM mft_processed_files WHERE sha256 = $1 -> NOT FOUND ✓
Antivirus: CLEAN ✓ | XSD Schema Check: VALID ✓`,
        latencyOrMetric: 'Zero cobranças duplicadas',
      },
      {
        step: 4,
        title: 'Entrega ao ERP ou Quarentena Auditável',
        where: 'SAP / Core ou Pasta Quarentena',
        icon: 'briefcase',
        summary:
          'Se 100% válido, o ficheiro é injetado no ERP/Core e arquivado para auditoria fiscal. Se tiver linhas inválidas, vai para Quarentena com alerta imediato à equipa de operações.',
        artifactLabel: 'Registo de auditoria MFT',
        artifactCode: `STATUS: DELIVERED_TO_SAP | Rows: 120,000 | Rejects: 0 | Archive: 10 anos`,
        latencyOrMetric: 'Rastreável de ponta a ponta',
      },
    ],
    directorInsights: [
      'A grande diferença entre "ter um servidor SFTP numa VM" e "ter MFT corporativo": o MFT dá-te SLA monitorizado ("o ficheiro das 23h ainda não chegou — dispara alerta às 23h15!"), rotação de chaves PGP e painel central de auditoria.',
      'Sempre que um parceiro novo pedir SFTP para dados em tempo real, desafia-o: "Precisamos mesmo de ficheiros batch ou já existe API / Webhook?"',
    ],
  },

  cdp: {
    conceptId: 'cdp',
    headline: 'Como uma CDP une cookies, App, Loja Física e CRM num único Perfil 360º',
    realScenario:
      'A Ana vê um crédito habitação anonimamente no site, depois faz login na App e no dia seguinte liga ao Call Center. Como sabe a CDP em segundos que são a mesma pessoa?',
    concreteStack: 'SDK Web/App + CRM + Core → Identity Graph (Segment / Tealium / Composable CDP) → CRM / Push / Ads',
    recommendedSubmapId: 'enterprise-business-apps',
    stages: [
      {
        step: 1,
        title: 'Recolha Multicanal de Sinais',
        where: 'Site (anónimo), App, CRM e Transações',
        icon: 'users',
        summary:
          'Cada canal envia eventos padronizados com o identificador que conhece naquele momento (um cookie anónimo no site, um email na App, um NIF/CIF no Core).',
        artifactLabel: 'Eventos recolhidos de 3 fontes distintas',
        artifactCode: `Web:  { anonymous_id: "ck_991", event: "Simulou_Credito", valor: 250000 }
App:  { anonymous_id: "ck_991", user_id: "CIF-4410", email: "ana@..." }
CRM:  { user_id: "CIF-4410", gestor: "João Silva", opt_in_email: true }`,
        latencyOrMetric: 'Tempo real',
      },
      {
        step: 2,
        title: 'Identity Resolution (Stitching do Grafo)',
        where: 'Motor de Identidade da CDP',
        icon: 'git-merge',
        summary:
          'Assim que a Ana faz login, a CDP liga deterministicamente "ck_991" + "ana@..." + "CIF-4410" num único Golden Profile — trazendo inclusive a simulação que ela fez anonimamente 10 minutos antes!',
        artifactLabel: 'Unificação do Perfil Único (Golden Profile)',
        artifactCode: `GOLDEN_ID: "cdp_ana_882"
  Aliases: [ck_991, ana@..., CIF-4410]
  Intenção Atual: Crédito Habitação (250k €) | Score Propensão: 0.89
  Consentimento RGPD: Email=YES | Push=YES | Ads=NO`,
        latencyOrMetric: 'Stitching determinístico',
      },
      {
        step: 3,
        title: 'Segmentação & Ativação com RGPD',
        where: 'Destinos: CRM, Push, Call Center, Ads',
        icon: 'arrow-left-right',
        summary:
          'A Ana entra automaticamente na audiência "Alta Intenção Crédito Habitação". A CDP verifica o consentimento RGPD: envia alerta ao gestor no CRM e Push na App, mas BLOQUEIA envio para anúncios pagos porque Ads=NO.',
        artifactLabel: 'Orquestração de destinos com filtro RGPD',
        artifactCode: `-> Salesforce CRM: Criar Tarefa "Contactar Ana (Simulação 250k€)" ✓
-> Push App:       Enviar oferta taxa mista ✓
-> Meta/Google Ads: BLOQUEADO (RGPD opt_in_ads = false) ✗`,
        latencyOrMetric: 'Personalização legal & imediata',
      },
    ],
    directorInsights: [
      'A distinção que muitos executivos confundem: "CRM é onde os humanos (comerciais/suporte) trabalham as interações; CDP é o cérebro de dados que une todos os canais digitais + transacionais e alimenta o CRM e o Marketing."',
      'Tendência moderna (Composable CDP): se já tens um Data Warehouse forte (BigQuery/Snowflake), evita duplicar todos os dados numa CDP fechada cara — usa o Warehouse como centro + Reverse ETL (Hightouch/Census).',
    ],
  },
};
