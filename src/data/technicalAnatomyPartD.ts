import type { TechnicalAnatomy } from './technicalAnatomyPartA';

/**
 * PART D · 8 Raio-X Técnicos Wire-Level dos 5 Pilares de Expansão IT
 * (Idempotência, CQRS/Event Sourcing, PrivateLink/PSC, mTLS, Rate Limiting, CORS/Cookies, RAG vs LoRA, AI Gateway)
 */
export const TECHNICAL_ANATOMY_PART_D: Record<string, TechnicalAnatomy> = {
  'idempotency-dedup': {
    conceptId: 'idempotency-dedup',
    headline: 'Como a Idempotency-Key impede cobranças duplas quando a rede falha a meio',
    realScenario:
      'O cliente clica em "Transferir 250 €" na App Mobile. O servidor debita a conta, mas o túnel de metro corta o 4G antes da resposta chegar. A App faz retry automático 3 segundos depois.',
    concreteStack: 'App Mobile (UUID) → API Gateway → Serviço Pagamentos → PostgreSQL (UNIQUE idempotency_key)',
    recommendedSubmapId: 'software-architecture-deep',
    stages: [
      {
        step: 1,
        title: '1.ª Tentativa com Idempotency-Key',
        where: 'App Mobile → API Pagamentos',
        icon: 'smartphone',
        summary: 'A App gera um UUID único para aquela intenção de transferência e envia-o no header HTTP.',
        artifactLabel: 'HTTP POST com Idempotency-Key',
        artifactCode: `POST /v1/transfers HTTP/1.1
Authorization: Bearer eyJhbGci...
Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d
Content-Type: application/json

{"from":"PT50-001","to":"PT50-999","amount":250.00}`,
        latencyOrMetric: 'T = 0 ms',
      },
      {
        step: 2,
        title: 'Transação Atómica (Débito + Registo da Chave)',
        where: 'PostgreSQL · Transação ACID',
        icon: 'database',
        summary: 'Na mesma transação SQL, grava a transferência E a chave na tabela `idempotency_keys` (com UNIQUE constraint). O 4G cai antes da resposta chegar à App!',
        artifactLabel: 'SQL Atómico',
        artifactCode: `BEGIN;
INSERT INTO idempotency_keys (key, status, response_json)
  VALUES ('9b1deb4d-...', 'DONE', '{"txId":"TX-8841","status":"OK"}');
UPDATE accounts SET balance = balance - 250.00 WHERE id = 'PT50-001';
COMMIT; -- Cliente NÃO recebeu o 200 OK por perda de rede!`,
        latencyOrMetric: '~18 ms',
      },
      {
        step: 3,
        title: '2.ª Tentativa (Retry) Intercetada Sem Duplicar',
        where: 'Serviço Pagamentos → Cache/BD',
        icon: 'check-circle',
        summary: 'A App repete exatamente o mesmo POST com a mesma `Idempotency-Key`. O servidor encontra a chave já concluída e devolve o recibo original SEM debitar novamente!',
        artifactLabel: 'Resposta Replay Idempotente',
        artifactCode: `HTTP/1.1 200 OK
Idempotent-Replayed: true

{"txId":"TX-8841","status":"OK"}  -- Saldo intocado!`,
        latencyOrMetric: '~4 ms',
      },
    ],
    directorInsights: [
      'A `Idempotency-Key` tem de ser gerada pelo CLIENTE no clique inicial — se for gerada no servidor, o retry gera uma chave nova e duplica o débito!',
      'Valida sempre se o payload (montante/destino) do retry corresponde ao da chave guardada; se for diferente, devolve `422 Unprocessable Entity`.',
    ],
  },

  'cqrs-event-sourcing': {
    conceptId: 'cqrs-event-sourcing',
    headline: 'CQRS + Event Sourcing: Ledger Imutável na Escrita → Vistas Instantâneas na Leitura',
    realScenario:
      'Uma carteira digital regista depósitos e pagamentos com auditoria bancária perfeita enquanto serve 10.000 consultas/seg de saldo e extrato na App Mobile.',
    concreteStack: 'Command API → Event Store (Postgres/EventStoreDB) → Kafka → Read Model (Redis/ODL)',
    recommendedSubmapId: 'software-architecture-deep',
    stages: [
      {
        step: 1,
        title: 'Write Model: Append de Evento Imutável',
        where: 'Event Store (Apenas INSERT, nunca UPDATE)',
        icon: 'database',
        summary: 'Em vez de fazer `UPDATE saldo = 120`, o sistema acrescenta um facto imutável com versão sequencial (optimistic locking).',
        artifactLabel: 'Evento Gravado no Event Store',
        artifactCode: `{
  "streamId": "wallet-PT50-0042",
  "version": 14,
  "type": "PaymentDebited",
  "amount": -35.50,
  "timestamp": "2026-12-18T14:22:01Z"
}`,
        latencyOrMetric: '~8 ms',
      },
      {
        step: 2,
        title: 'Projeção Assíncrona para o Read Model',
        where: 'Projector Worker → ODL / Redis',
        icon: 'waves',
        summary: 'Um consumidor lê o evento e atualiza uma vista pré-calculada (desnormalizada) exatamente no formato JSON que o ecrã da App Mobile precisa.',
        artifactLabel: 'Documento Projetado no Read Model',
        artifactCode: `// Chave Redis / Documento ODL pronto a ler em 2 ms:
{
  "walletId": "PT50-0042",
  "currentBalance": 464.50,
  "last5Movements": [{ "type": "PaymentDebited", "amount": -35.50 }]
}`,
        latencyOrMetric: '~25 ms (eventual)',
      },
      {
        step: 3,
        title: 'Leitura Ultra-Rápida Sem Tocar no Core',
        where: 'Query API → App Mobile',
        icon: 'smartphone',
        summary: '10.000 clientes abrem a app ao mesmo tempo: as leituras vão apenas ao Read Model sem gerar um único lock no Event Store de escrita.',
        artifactLabel: 'Query O(1)',
        artifactCode: `GET /v1/wallets/PT50-0042/summary
→ 200 OK (servido do Read Model em 3 ms · Zero carga no Write Model)`,
        latencyOrMetric: '~3 ms',
      },
    ],
    directorInsights: [
      'Podes usar CQRS SEM Event Sourcing (muito mais simples): basta separar escritas no Postgres de leituras no Elastic/Redis/ODL.',
      'No Event Sourcing, a UI tem de lidar graciosamente com 20–50 ms de *Eventual Consistency* (ex: mostrar o movimento imediatamente de forma otimista).',
    ],
  },

  'privatelink-psc': {
    conceptId: 'privatelink-psc',
    headline: 'Como PrivateLink / PSC liga a tua VPC a serviços Cloud sem NUNCA tocar na Internet',
    realScenario:
      'Uma aplicação num banco precisa de gravar dados no BigQuery / Snowflake / S3 sem sair por NAT Gateway (caro) nem atravessar a Internet pública (proibido por compliance).',
    concreteStack: 'Subnet Privada VPC → Private Endpoint (IP interno) → Backbone Fibra Hyperscaler → Serviço PaaS/SaaS',
    recommendedSubmapId: 'sre-resilience-finops',
    stages: [
      {
        step: 1,
        title: 'Resolução DNS Privada dentro da VPC',
        where: 'Private DNS Zone · VPC do Banco',
        icon: 'network',
        summary: 'A app pede `api.snowflake.com` ou `bigquery.googleapis.com`, mas o DNS privado da VPC resolve para um IP RFC1918 interno (ex: `10.42.8.15`).',
        artifactLabel: 'Resolução DNS Privada',
        artifactCode: `$ dig bigquery.googleapis.com
ANSWER SECTION:
bigquery.googleapis.com.  60 IN A  10.42.8.15  # IP privado na tua VPC!`,
        latencyOrMetric: '< 1 ms',
      },
      {
        step: 2,
        title: 'Encapsulamento no Backbone Privado',
        where: 'Private Service Connect / AWS PrivateLink',
        icon: 'lock',
        summary: 'O pacote entra no Endpoint interno e viaja exclusivamente na fibra privada do fornecedor — mesmo que produtor e consumidor usem gamas de IPs iguais!',
        artifactLabel: 'Rota de Rede (Zero Internet Gateway)',
        artifactCode: `Source: 10.42.1.22 (Pod GKE/EKS sem IP público)
Dest:   10.42.8.15 (PSC / PrivateLink Endpoint)
NAT Gateway Cost: 0,00 € | Internet Exposure: ZERO`,
        latencyOrMetric: '~1.5 ms',
      },
    ],
    directorInsights: [
      'PrivateLink/PSC é unidirecional (o consumidor inicia a ligação; o fornecedor SaaS nunca consegue iniciar ligações para dentro da tua VPC).',
      'Trocar tráfego pesado de NAT Gateway para VPC Gateway Endpoints / PSC paga-se a si próprio na primeira semana.',
    ],
  },

  'mtls-service-discovery': {
    conceptId: 'mtls-service-discovery',
    headline: 'Handshake mTLS (Two-Way TLS): Autenticação Criptográfica Mútua Máquina-a-Máquina',
    realScenario:
      'Uma Fintech Open Banking (PSD2) ou um Microsserviço num cluster Kubernetes chama o Serviço de Pagamentos. Como provam ambos a sua identidade antes de trocar dados?',
    concreteStack: 'Envoy Sidecar / API Gateway ↔ TLS 1.3 mTLS ↔ Certificados X.509 (CA / SPIFFE)',
    recommendedSubmapId: 'sre-resilience-finops',
    stages: [
      {
        step: 1,
        title: 'Servidor Envia Certificado + Exige Certificado do Cliente',
        where: 'Handshake TLS 1.3 · Camada de Transporte',
        icon: 'shield',
        summary: 'Ao contrário do HTTPS normal, o servidor envia `CertificateRequest` obrigando o cliente a apresentar o seu próprio certificado assinado pela CA confiável.',
        artifactLabel: 'TLS 1.3 ServerHello + CertificateRequest',
        artifactCode: `Server → Client:
  ServerCertificate: CN=payments.banco.pt (assinado por CA Interna)
  CertificateRequest: Accepted CAs = [Banco-Root-CA, eIDAS-QTSP]`,
        latencyOrMetric: '~4 ms',
      },
      {
        step: 2,
        title: 'Validação Mútua & Canal Cifrado',
        where: 'Verificação X.509 & SAN (SPIFFE ID)',
        icon: 'lock',
        summary: 'O cliente envia o seu certificado + assinatura criptográfica (`CertificateVerify`). Se o certificado estiver expirado ou revogado, a ligação cai antes de chegar à app!',
        artifactLabel: 'Identidade Verificada no Certificado',
        artifactCode: `ClientCertificate SAN:
  URI: spiffe://banco.pt/ns/prod/sa/checkout-service
  Status: VALID (expira em 24h · rotação automática)
→ Túnel TLS 1.3 AES-256-GCM aberto!`,
        latencyOrMetric: '~6 ms',
      },
    ],
    directorInsights: [
      'Nunca geres certificados mTLS à mão em spreadsheets — usa cert-manager, SPIFFE/SPIRE ou Service Mesh com rotação automática a cada 24h.',
    ],
  },

  'rate-limiting-backpressure': {
    conceptId: 'rate-limiting-backpressure',
    headline: 'Algoritmo Token Bucket no API Gateway + Redis em Menos de 1 Milissegundo',
    realScenario:
      'Um parceiro B2B entra em loop infinito e dispara 2.000 pedidos/seg para a tua API (quota contratada: 100/seg). Como travar o abuso sem afetar os outros 500 clientes?',
    concreteStack: 'API Gateway (Kong / Apigee / Envoy) → Redis (Script Lua Atómico) → HTTP 429',
    recommendedSubmapId: 'sre-resilience-finops',
    stages: [
      {
        step: 1,
        title: 'Verificação Atómica do Balde de Fichas (Redis)',
        where: 'API Gateway → Redis In-Memory',
        icon: 'gauge',
        summary: 'Cada cliente tem um balde com 100 fichas (reabastecido continuamente). Um script Lua atómico retira 1 ficha se houver saldo.',
        artifactLabel: 'Estado do Token Bucket no Redis',
        artifactCode: `KEY: ratelimit:partner-42
tokens_remaining: 0      # Balde vazio!
refill_rate: 100 req/sec
decision: REJECT (HTTP 429)`,
        latencyOrMetric: '< 0.8 ms',
      },
      {
        step: 2,
        title: 'Resposta HTTP 429 com Retry-After',
        where: 'Borda do API Gateway (Backend nem é acordado!)',
        icon: 'shield-alert',
        summary: 'O Gateway rejeita imediatamente o excesso na borda, mantendo a CPU e a Base de Dados 100% saudáveis para os restantes clientes.',
        artifactLabel: 'Resposta HTTP 429',
        artifactCode: `HTTP/1.1 429 Too Many Requests
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 0
Retry-After: 2`,
        latencyOrMetric: '~1 ms',
      },
    ],
    directorInsights: [
      'Aplica sempre Rate Limiting em 2 camadas: por Cliente/API Key (justiça entre clientes) E global (proteção absoluta do backend).',
    ],
  },

  'browser-security-cors-cookies': {
    conceptId: 'browser-security-cors-cookies',
    headline: 'CORS Preflight & Padrão BFF com Cookies HttpOnly: Sessões Invulneráveis a XSS',
    realScenario:
      'O frontend em `app.banco.pt` chama a API em `api.banco.pt`. Como o browser valida a origem e envia a sessão sem nunca expor tokens ao JavaScript?',
    concreteStack: 'Browser (Same-Origin Policy) → Preflight OPTIONS → BFF / API Gateway → Cookie HttpOnly',
    recommendedSubmapId: 'software-architecture-deep',
    stages: [
      {
        step: 1,
        title: 'Pedido Preflight OPTIONS do Browser',
        where: 'Browser → API Gateway',
        icon: 'globe',
        summary: 'Antes de enviar um `POST` com credenciais para outro subdomínio, o browser pergunta discretamente à API se aquela origem está autorizada.',
        artifactLabel: 'HTTP Preflight Request & Response',
        artifactCode: `OPTIONS /v1/accounts HTTP/1.1
Origin: https://app.banco.pt

HTTP/1.1 204 No Content
Access-Control-Allow-Origin: https://app.banco.pt
Access-Control-Allow-Credentials: true`,
        latencyOrMetric: '~15 ms (em cache)',
      },
      {
        step: 2,
        title: 'Cookie HttpOnly Invisível ao JavaScript',
        where: 'Set-Cookie emitido pelo BFF',
        icon: 'lock',
        summary: 'Mesmo que um script malicioso XSS corra na página, `document.cookie` devolve vazio — o token nunca sai do cofre do browser.',
        artifactLabel: 'Header Set-Cookie Blindado',
        artifactCode: `Set-Cookie: sid=9f8a7c...;
  HttpOnly;    /* Invisível para JavaScript (anti-XSS) */
  Secure;      /* Só viaja em HTTPS */
  SameSite=Lax /* Proteção forte anti-CSRF */`,
        latencyOrMetric: 'Zero exposição JS',
      },
    ],
    directorInsights: [
      'Se vires `Access-Control-Allow-Origin: *` junto com cookies/tokens ou Access Tokens em `localStorage` numa app financeira, levanta logo bandeira vermelha em revisão de arquitetura!',
    ],
  },

  'rag-vs-finetuning-lora': {
    conceptId: 'rag-vs-finetuning-lora',
    headline: 'Pipeline Real de RAG Híbrido vs Adaptação LoRA: Onde Vive o Conhecimento?',
    realScenario:
      'Um banco quer um assistente sobre 4.000 páginas de preçários e regulamentos que mudam toda a semana, com citações obrigatórias da página exata.',
    concreteStack: 'PDF Parser → Chunking → Hybrid Search (BM25 + Vetores) → Reranker → LLM (Grounded)',
    recommendedSubmapId: 'ai-production-engineering',
    stages: [
      {
        step: 1,
        title: 'Pesquisa Híbrida (BM25 + Vetores) + Filtro ACL',
        where: 'Motor de Pesquisa Híbrida',
        icon: 'sparkles',
        summary: 'Filtra primeiro pelas permissões do utilizador (ACL), depois combina busca exata (códigos/artigos) com busca semântica (sinónimos) via RRF.',
        artifactLabel: 'Fusão Híbrida + Reranker',
        artifactCode: `Query: "Qual a comissão da transferência SEPA urgente Art. 14?"
1. ACL Filter: role IN ('gerente_conta')
2. BM25 (exato "Art. 14") + Vector Search (semântico) → Top 30
3. Cross-Encoder Reranker → Top 4 chunks (score > 0.88)`,
        latencyOrMetric: '~110 ms',
      },
      {
        step: 2,
        title: 'Injeção Grounded + Citação Verificável',
        where: 'Prompt → LLM → Resposta com Fonte',
        icon: 'brain',
        summary: 'O LLM responde estritamente com base nos 4 excertos injetados (zero treino de pesos necessário) e devolve o link para a página exata.',
        artifactLabel: 'Resposta Grounded',
        artifactCode: `"A comissão de transferência SEPA imediata é 0,80 €
(Fonte: Preçário_2026_v4.pdf, pág. 14, Secção 3.2)."`,
        latencyOrMetric: '~650 ms (TTFT)',
      },
    ],
    directorInsights: [
      'Se o documento mudar amanhã às 9h, no RAG basta reindexar 1 PDF em 10 segundos; em Fine-Tuning tinhas de retreinar e revalidar o modelo inteiro!',
    ],
  },

  'ai-gateway-token-finops': {
    conceptId: 'ai-gateway-token-finops',
    headline: 'Como um AI Gateway Corta 65% da Fatura de IA com Semantic Cache & Model Routing',
    realScenario:
      '30 aplicações internas fazem 2 milhões de pedidos/mês a LLMs. Como evitar explosão de custos, garantir failover se a OpenAI/Google abrandar e bloquear PII?',
    concreteStack: 'Apps → AI Gateway (Semantic Cache + Model Armor + Router) → Gemini / OpenAI / Llama',
    recommendedSubmapId: 'ai-production-engineering',
    stages: [
      {
        step: 1,
        title: 'Inspeção Model Armor + Semantic Cache',
        where: 'Entrada do AI Gateway',
        icon: 'layers',
        summary: 'Primeiro mascara PII (NIF/IBAN) e verifica na cache vetorial se uma pergunta semanticamente equivalente (>0,96 similaridade) já foi respondida.',
        artifactLabel: 'Cache Hit Semântico',
        artifactCode: `Prompt: "Como ativo o cartão novo na app?"
Semantic Cache Match: 0.98 ("Ativar novo cartão débito app")
→ CACHE HIT! Custo: 0,0000 € | Latência: 28 ms`,
        latencyOrMetric: '~28 ms (Cache Hit)',
      },
      {
        step: 2,
        title: 'Model Routing Inteligente + Fallback + Chargeback',
        where: 'Router Multi-Fornecedor do Gateway',
        icon: 'briefcase',
        summary: 'Em Cache Miss, encaminha tarefas simples para modelo leve (Flash/Mini) e regista os tokens exatos no centro de custo do departamento.',
        artifactLabel: 'Registo FinOps de Tokens',
        artifactCode: `{
  "team": "contact-center",
  "route": "tier-fast (gemini-flash) → fallback: llama-3-70b-private",
  "cachedInputTokens": 4200, // Prompt Caching (-75% custo!)
  "outputTokens": 180,
  "costEur": 0.00041
}`,
        latencyOrMetric: '~350 ms',
      },
    ],
    directorInsights: [
      'O AI Gateway também resolve o risco de Lock-in de fornecedor de IA: todas as apps falam uma única API interna e podes trocar o modelo por baixo em 5 minutos.',
    ],
  },
};
