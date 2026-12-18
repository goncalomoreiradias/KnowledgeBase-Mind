import type { TechnicalAnatomy } from './technicalAnatomyPartA';

export const TECHNICAL_ANATOMY_PART_C: Record<string, TechnicalAnatomy> = {
  'ai-agents-mcp': {
    conceptId: 'ai-agents-mcp',
    headline: 'Por dentro de um Agente de IA com MCP (Model Context Protocol): Da conversa à ação segura',
    realScenario:
      'Um gestor pede ao assistente interno: "Verifica o risco do cliente #8821 e prepara um rascunho de proposta no CRM". Como liga o LLM às ferramentas reais da empresa de forma padronizada e segura?',
    concreteStack: 'App / Agente IA → LLM (Tool Calling) → MCP Server (JSON-RPC) → APIs Internas (CRM/Core) + Human-in-the-Loop',
    recommendedSubmapId: 'ai-ecosystem',
    stages: [
      {
        step: 1,
        title: 'Descoberta de Ferramentas via MCP',
        where: 'Cliente MCP ↔ Servidor MCP Corporativo',
        icon: 'bot',
        summary:
          'Em vez de programar integrações à medida para cada modelo, o Servidor MCP anuncia um catálogo padronizado de ferramentas disponíveis (com esquema JSON e permissões do utilizador).',
        artifactLabel: 'Catálogo MCP exposto ao Agente (JSON-RPC)',
        artifactCode: `tools/list -> [
  { "name": "get_client_risk", "params": { "cif": "string" }, "mode": "READ" },
  { "name": "create_crm_draft", "params": { "cif": "string", "valor": "number" }, "mode": "WRITE_APPROVAL" }
]`,
        latencyOrMetric: 'USB-C da IA Empresarial',
      },
      {
        step: 2,
        title: 'Decisão de Tool Calling pelo LLM',
        where: 'Motor LLM (Gemini / Claude / GPT / Llama)',
        icon: 'brain',
        summary:
          'O LLM não "adivinha" o risco do cliente — devolve uma chamada estruturada pedindo ao agente para executar a ferramenta "get_client_risk" com o parâmetro exato.',
        artifactLabel: 'Tool Call estruturado emitido pelo modelo',
        artifactCode: `{
  "tool_call": "get_client_risk",
  "arguments": { "cif": "CIF-8821" },
  "reason": "Consultar rating interno atualizado antes de sugerir taxa"
}`,
        latencyOrMetric: 'Determinístico & auditável',
      },
      {
        step: 3,
        title: 'Execução Governada no MCP Server (Com RBAC)',
        where: 'MCP Server → API de Risco',
        icon: 'shield',
        summary:
          'O MCP Server valida o token JWT do utilizador humano (o Agente nunca tem mais permissões do que o colaborador!), chama a API real e devolve o resultado limpo ao LLM.',
        artifactLabel: 'Resposta real da ferramenta interna',
        artifactCode: `AUTH: User "goncalo@banco.pt" allowed on CIF-8821 ✓
RESULT: { "rating": "A-", "limite_pre_aprovado": 150000, "incumprimento": false }`,
        latencyOrMetric: 'Zero bypass de permissões',
      },
      {
        step: 4,
        title: 'Human-in-the-Loop antes de Escrever / Agir',
        where: 'Aprovação Humana → CRM',
        icon: 'check-circle',
        summary:
          'Para leituras o Agente atua sozinho; mas antes de gravar no CRM ou movimentar dinheiro, o protocolo exige confirmação explícita do humano com pré-visualização da ação.',
        artifactLabel: 'Portão de aprovação obrigatória',
        artifactCode: `PENDING APPROVAL -> create_crm_draft(cif="CIF-8821", taxa="3.45%")
[Aprovar Ação] ✓ -> Executado no Salesforce + Audit Trail completo`,
        latencyOrMetric: 'Controlo total em Produção',
      },
    ],
    directorInsights: [
      'A diferença entre Chatbot e Agente: "Um Chatbot gera texto; um Agente planeia passos, chama ferramentas reais (via MCP/APIs), lê o resultado e executa ações."',
      'Regra obrigatória de Governação de Agentes: "Ações de leitura podem ser autónomas; ações destrutivas, financeiras ou externas exigem SEMPRE Human-in-the-Loop e identidade delegada do utilizador (nunca uma super-conta Admin)."',
    ],
  },

  'payment-rails-openbanking': {
    conceptId: 'payment-rails-openbanking',
    headline: 'Por dentro de uma Transferência SEPA Instantânea (ISO 20022 em < 10 segundos)',
    realScenario:
      'Envias 250 € de um banco português para um banco alemão às 23h de domingo. Como chega o dinheiro real em 4 segundos de forma irrevogável?',
    concreteStack: 'App Mobile (SCA) → Payment Hub → Antifraude (<80ms) → ISO 20022 pacs.008 → TIPS (BCE) → Banco Destino',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Autenticação Forte (SCA) & Verificação de Beneficiário (VoP)',
        where: 'App Mobile → Payment Hub',
        icon: 'fingerprint',
        summary:
          'Antes de debitar, o banco confirma biometria/2FA (PSD2 SCA) e verifica em tempo real se o nome do destinatário coincide com o IBAN (Verification of Payee — obrigatório na UE).',
        artifactLabel: 'Validação pré-pagamento',
        artifactCode: `SCA: Biometria FIDO2 + Dynamic Linking (250.00€ -> DE89...1300) ✓
VoP Check: "João Mendes" == Titular IBAN DE89... -> EXACT_MATCH ✓`,
        latencyOrMetric: '~250 ms',
      },
      {
        step: 2,
        title: 'Scoring Antifraude & Sanções em Tempo Real',
        where: 'Motor de Fraude ML + Screening PEP/Sanções',
        icon: 'shield-alert',
        summary:
          'Em menos de 80 ms, o motor de Machine Learning avalia dispositivo, geolocalização, histórico e listas de sanções europeias. Só se passar prossegue para reserva de fundos.',
        artifactLabel: 'Decisão antifraude em voo',
        artifactCode: `FraudScore: 0.04 (LOW_RISK) | SanctionsScreening: CLEAR ✓
Core Action: Reserva/Débito de 250.00 € com Idempotency-Key`,
        latencyOrMetric: '< 80 ms',
      },
      {
        step: 3,
        title: 'Mensagem ISO 20022 (pacs.008) → TIPS (Banco Central Europeu)',
        where: 'Rede Interbancária TIPS / EBA RT1',
        icon: 'building',
        summary:
          'O banco empacota a ordem num XML padronizado ISO 20022 (pacs.008) assinado criptograficamente e envia ao TIPS (sistema de liquidação em tempo real do BCE em moeda de banco central).',
        artifactLabel: 'Excerto real ISO 20022 pacs.008',
        artifactCode: `<FIToFICstmrCdtTrf>
  <EndToEndId>E2E-20261218-99412</EndToEndId>
  <IntrBkSttlmAmt Ccy="EUR">250.00</IntrBkSttlmAmt>
  <DbtrAcct><IBAN>PT500033...</IBAN></DbtrAcct>
  <CdtrAcct><IBAN>DE893704...</IBAN></CdtrAcct>
</FIToFICstmrCdtTrf>`,
        latencyOrMetric: 'Liquidação real em ~1–2s',
      },
      {
        step: 4,
        title: 'Confirmação Irrevogável (pacs.002)',
        where: 'Banco Destino → TIPS → Banco Origem',
        icon: 'check-circle',
        summary:
          'O banco alemão credita a conta do beneficiário e devolve o recibo pacs.002 (ACCP = Accepted). Se demorar mais de 10 segundos, ocorre timeout regulamentar e estorno automático via Saga!',
        artifactLabel: 'Recibo interbancário pacs.002',
        artifactCode: `<TxInfAndSts>
  <OrgnlEndToEndId>E2E-20261218-99412</OrgnlEndToEndId>
  <TxSts>ACCP</TxSts>  <!-- Dinheiro disponível na conta destino em 3.4s! -->
</TxInfAndSts>`,
        latencyOrMetric: 'Total típico: 2–4 segundos',
      },
    ],
    directorInsights: [
      'A grande mudança do Regulamento Europeu de Pagamentos Instantâneos (IPR): todos os bancos da Zona Euro têm de enviar/receber SEPA Instant 24/7 ao mesmo preço das transferências normais, com Verification of Payee (VoP) obrigatório.',
      'Por trás do MB WAY em Portugal está a SIBS a orquestrar autorizações imediatas sobre contas e cartões — o mesmo princípio de baixa latência + idempotência rigorosa.',
    ],
  },

  'vpc-subnet-nat-dmz': {
    conceptId: 'vpc-subnet-nat-dmz',
    headline: 'Anatomia de uma VPC na Cloud: Subnets Públicas (DMZ), Privadas e Isoladas',
    realScenario:
      'Onde colocas o Load Balancer, os microserviços e a base de dados Oracle/PostgreSQL na AWS, GCP ou Azure para que um atacante na Internet nunca consiga sequer tocar na BD?',
    concreteStack: 'VPC (10.0.0.0/16) → Public Subnet (LB/NAT) → Private Subnet (K8s) → Isolated Subnet (BD)',
    recommendedSubmapId: 'networking-protocols',
    stages: [
      {
        step: 1,
        title: 'DMZ / Subnet Pública (Apenas Porteiros)',
        where: 'Subnet 10.0.1.0/24 (Com Internet Gateway)',
        icon: 'globe',
        summary:
          'A única zona acessível a partir da Internet pública. NUNCA coloca aqui servidores de aplicação nem bases de dados — apenas o Load Balancer / WAF e o Cloud NAT Gateway.',
        artifactLabel: 'Tabela de Rotas da Subnet Pública',
        artifactCode: `Subnet: public-dmz-a (10.0.1.0/24)
0.0.0.0/0 -> Internet Gateway (IGW)
Recursos permitidos: Load Balancer + NAT Gateway (APENAS!)`,
        latencyOrMetric: 'Superfície de ataque mínima',
      },
      {
        step: 2,
        title: 'Subnet Privada de Aplicação (Sem IP Público)',
        where: 'Subnet 10.0.10.0/24 (GKE / AKS / EKS)',
        icon: 'boxes',
        summary:
          'Os teus contentores e servidores de aplicação vivem aqui sem IP público. Só aceitam tráfego vindo do Load Balancer na porta 8443. Para sair à Internet (ex: chamar API externa), passam pelo Cloud NAT.',
        artifactLabel: 'Security Group / Firewall da Camada App',
        artifactCode: `INBOUND:  ALLOW TCP:8443 FROM sg-load-balancer ONLY
OUTBOUND: ALLOW TCP:443  VIA  Cloud-NAT-Gateway (IP fixo whitelisted)`,
        latencyOrMetric: 'Invisível na Internet',
      },
      {
        step: 3,
        title: 'Subnet Isolada de Dados (Sem Acesso à Internet)',
        where: 'Subnet 10.0.20.0/24 (PostgreSQL / AlloyDB / RDS)',
        icon: 'database',
        summary:
          'A zona mais blindada da VPC: não tem rota para a Internet nem de entrada nem de saída! Só aceita ligações na porta 5432 vindas exclusivamente dos Pods da Subnet de Aplicação.',
        artifactLabel: 'Isolamento total de Base de Dados',
        artifactCode: `Subnet: isolated-db-a (10.0.20.0/24)
Rota para Internet: NENHUMA (0.0.0.0/0 bloqueado)
INBOUND: ALLOW TCP:5432 FROM sg-app-tier ONLY`,
        latencyOrMetric: 'Defesa em profundidade',
      },
    ],
    directorInsights: [
      'Regra de ouro em revisões de segurança Cloud: "Se uma Base de Dados ou VM de aplicação tiver um IP Público atribuído, chumba automaticamente a auditoria de arquitetura!"',
      'Para ligar a VPC na Cloud ao Datacenter On-Premises do banco, usa-se VPN IPsec ou ligação dedicada privada (AWS Direct Connect / Google Cloud Interconnect / Azure ExpressRoute).',
    ],
  },

  'service-mesh-istio': {
    conceptId: 'service-mesh-istio',
    headline: 'Como o Service Mesh (Istio + Envoy) adiciona mTLS, Retries e Tracing sem tocar no código',
    realScenario:
      'Tens 80 microserviços escritos em Java, Python, Go e Node.js. Queres mTLS obrigatório entre todos, Circuit Breaker e métricas padronizadas — sem reescrever 80 repositórios!',
    concreteStack: 'Kubernetes Pod (App + Envoy Sidecar) ↔ Istio Control Plane (istiod)',
    recommendedSubmapId: 'devops-platform',
    stages: [
      {
        step: 1,
        title: 'Injeção Automática do Proxy Sidecar (Envoy)',
        where: 'Dentro de cada Pod Kubernetes',
        icon: 'container',
        summary:
          'Ao lado de cada contentor de aplicação, o Istio injeta um mini-proxy ultrarrápido (Envoy). Todo o tráfego de entrada e saída do serviço passa obrigatoriamente pelo Envoy local (localhost).',
        artifactLabel: 'Topologia dentro do Pod',
        artifactCode: `[App Java :8080] --localhost--> [Envoy Proxy :15001] ==mTLS==> Rede Cluster
(A app pensa que fala HTTP simples; o Envoy faz toda a magia de rede!)`,
        latencyOrMetric: 'Overhead ~1–2 ms',
      },
      {
        step: 2,
        title: 'mTLS Automático & Políticas de Autorização',
        where: 'Envoy Origem ↔ Envoy Destino',
        icon: 'lock',
        summary:
          'O Envoy cifra a ligação com mTLS usando certificados SPIFFE renovados a cada 24h e verifica políticas Zero Trust: o serviço de "Notificações" não pode chamar o serviço de "Pagamentos".',
        artifactLabel: 'AuthorizationPolicy Istio (Zero Trust)',
        artifactCode: `kind: AuthorizationPolicy
spec:
  selector: { matchLabels: { app: payments-svc } }
  rules:
    - from: [{ source: { principals: ["spiffe://banco/ns/api/sa/gateway"] } }]`,
        latencyOrMetric: 'Zero Trust L7 automático',
      },
      {
        step: 3,
        title: 'Tráfego Canary, Circuit Breaker & Telemetria',
        where: 'Control Plane Istio → Todos os Envoys',
        icon: 'activity',
        summary:
          'A partir de um único YAML, envias 5% do tráfego para a v2, ativas Circuit Breaker e recebes métricas p99 + mapas de dependências automáticos no Grafana/Kiali.',
        artifactLabel: 'VirtualService Canary 95/5',
        artifactCode: `route:
  - destination: { host: checkout, subset: v1 }  weight: 95
  - destination: { host: checkout, subset: v2 }  weight: 5`,
        latencyOrMetric: 'Independente da linguagem',
      },
    ],
    directorInsights: [
      'Atenção ao "over-engineering": "Se tens apenas 5–10 serviços, um Service Mesh completo acrescenta complexidade operacional desnecessária. Acima de 30+ microserviços ou com requisitos estritos de mTLS/Zero Trust (banca/DORA), paga-se rapidamente."',
    ],
  },

  'observability-apm': {
    conceptId: 'observability-apm',
    headline: 'Por dentro da Observabilidade (OpenTelemetry): Como caçar um erro em 12 microserviços em 30s',
    realScenario:
      'Um cliente reclama que o pagamento demorou 9 segundos. A chamada passou por Gateway → Pagamentos → Fraude → Core → DB. Como descobres em 30 segundos qual deles foi o culpado?',
    concreteStack: 'OpenTelemetry SDK → Collector → Prometheus/Grafana (Métricas) + Loki/ELK (Logs) + Tempo/Jaeger (Traces)',
    recommendedSubmapId: 'devops-platform',
    stages: [
      {
        step: 1,
        title: 'Propagação do Trace ID Único (W3C traceparent)',
        where: 'Cabeçalho HTTP/Kafka em todos os serviços',
        icon: 'activity',
        summary:
          'No instante em que o pedido entra no API Gateway, nasce um Trace ID único global que viaja automaticamente nos cabeçalhos de todas as chamadas HTTP e mensagens Kafka.',
        artifactLabel: 'Cabeçalho W3C OpenTelemetry',
        artifactCode: `traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01
                  └─── Mesmo Trace ID em todos os 12 serviços! ───┘`,
        latencyOrMetric: 'Correlação fim-a-fim',
      },
      {
        step: 2,
        title: 'Distributed Trace (Waterfall de Latência)',
        where: 'Jaeger / Tempo / Datadog / Dynatrace',
        icon: 'gauge',
        summary:
          'Abres o Trace ID e vês um gráfico em cascata (waterfall) com o tempo exato gasto em cada serviço e em cada query SQL — o culpado salta logo à vista!',
        artifactLabel: 'Waterfall real de um pedido lento (9.1s)',
        artifactCode: `├── API Gateway         [  12 ms] ▏
├── Payments Service    [  35 ms] ▏
├── Fraud ML Engine     [  68 ms] ▎
└── Legacy Oracle Query [8980 ms] ████████████████████ <-- CULPADO ENCONTRADO!`,
        latencyOrMetric: 'MTTR cai de horas para minutos',
      },
      {
        step: 3,
        title: 'Métricas RED & Alertas Baseados em SLO',
        where: 'Prometheus + Grafana / Cloud Monitoring',
        icon: 'bar-chart',
        summary:
          'Em vez de acordar engenheiros porque "o CPU chegou a 81%", os alertas disparam sobre impacto real ao cliente (Rate, Errors, Duration — p95/p99 e consumo de Error Budget).',
        artifactLabel: 'Alerta inteligente orientado a SLO',
        artifactCode: `ALERT: Payments_SLO_BurnRate_High
p99_latency = 4.2s (SLO: < 500ms) | 5xx_rate = 1.8% -> Acionar On-Call`,
        latencyOrMetric: 'Fim da fadiga de alertas',
      },
    ],
    directorInsights: [
      'A diferença entre Monitorização e Observabilidade: "Monitorização diz-te QUE algo está vermelho; Observabilidade (Logs + Métricas + Traces correlacionados) diz-te PORQUÊ — mesmo em falhas que nunca tinhas previsto."',
      'Exige sempre o padrão aberto OpenTelemetry (OTel): evita vendor lock-in caso queiras trocar Datadog por Dynatrace ou Grafana no futuro.',
    ],
  },

  'iac-terraform': {
    conceptId: 'iac-terraform',
    headline: 'Como o Terraform cria 200 recursos na Cloud em 4 minutos sem um único clique manual',
    realScenario:
      'Precisas de replicar o ambiente inteiro de Produção (VPC, Subnets, Cluster GKE, PostgreSQL, Firewall) em Staging e Disaster Recovery de forma 100% idêntica e auditável.',
    concreteStack: 'Código HCL no Git → Pull Request (terraform plan) → Aprovação → terraform apply → State Remoto',
    recommendedSubmapId: 'devops-platform',
    stages: [
      {
        step: 1,
        title: 'Infraestrutura Declarada em Código (Git)',
        where: 'Repositório Git (ficheiros .tf)',
        icon: 'code',
        summary:
          'Cada rede, base de dados e regra de firewall é descrita em ficheiros de texto versionados no Git (quem mudou, quando e quem aprovou fica gravado para sempre).',
        artifactLabel: 'Declaração real em Terraform (HCL)',
        artifactCode: `resource "google_sql_database_instance" "odl_prod" {
  name             = "odl-postgres-prod"
  database_version = "POSTGRES_16"
  region           = "europe-southwest1"
  settings {
    availability_type = "REGIONAL"   # Alta disponibilidade automática
    ip_configuration  { ipv4_enabled = false } # Zero IP Público!
  }
}`,
        latencyOrMetric: '100% reproduzível',
      },
      {
        step: 2,
        title: 'Simulação Segura (terraform plan)',
        where: 'Pipeline CI no Pull Request',
        icon: 'eye',
        summary:
          'Antes de tocar na Cloud, o Terraform compara o teu código com o Estado Real (tfstate) e mostra exatamente o que vai criar (+), alterar (~) ou destruir (-). Evita acidentes fatais!',
        artifactLabel: 'Resultado do "terraform plan"',
        artifactCode: `Plan: 2 to add, 1 to change, 0 to destroy.
  + google_compute_firewall.allow_gateway
  ~ google_sql_database_instance.odl_prod (tier: db-custom-4 -> db-custom-8)`,
        latencyOrMetric: 'Zero surpresas antes de aplicar',
      },
      {
        step: 3,
        title: 'Aplicação Idempotente & Deteção de Drift',
        where: 'Cloud APIs (AWS / GCP / Azure)',
        icon: 'rocket',
        summary:
          'Após aprovação no PR, "terraform apply" chama as APIs da Cloud na ordem certa. Se alguém mexer manualmente na consola ("ClickOps"), o próximo plan deteta o Drift e repõe a conformidade!',
        artifactLabel: 'Deteção de alteração manual não autorizada',
        artifactCode: `DRIFT DETECTED: Alguém abriu a porta 22 na consola AWS!
=> Terraform reverte regra automaticamente para o estado aprovado no Git ✓`,
        latencyOrMetric: 'Adeus "ClickOps"',
      },
    ],
    directorInsights: [
      'A pergunta de compliance bancário: "Podemos recriar o ambiente completo numa segunda região Cloud a partir do Git em menos de 1 hora, ou temos configurações secretas feitas à mão na consola?"',
    ],
  },

  mainframe: {
    conceptId: 'mainframe',
    headline: 'Por dentro de um Mainframe Bancário (IBM zSeries): Porque ainda corre 70% da banca',
    realScenario:
      'Muitos falam em "desligar o Mainframe", mas poucos percebem o que corre lá dentro (CICS, COBOL, DB2, Batch JCL) e porque os custos em MIPS disparam quando ligas apps digitais diretamente.',
    concreteStack: 'IBM z16 (LPARs + Parallel Sysplex) · z/OS · CICS (Online) · JCL (Batch) · DB2 / VSAM',
    recommendedSubmapId: 'macro-it',
    stages: [
      {
        step: 1,
        title: 'Hardware de Alta Disponibilidade Extrema (99,999%)',
        where: 'IBM zSeries · LPARs & Parallel Sysplex',
        icon: 'server',
        summary:
          'O Mainframe tem processadores redundantes, cifra em hardware em todos os núcleos e permite substituir CPUs e memória a quente sem desligar a máquina — atingindo 99,999% de uptime (menos de 5 min/ano).',
        artifactLabel: 'Particionamento Lógico (LPAR)',
        artifactCode: `IBM z16 Hardware
  ├── LPAR_PROD_CORE  (CICS Online + DB2 + MQ)
  ├── LPAR_BATCH      (Fecho contabilístico noturno JCL)
  └── LPAR_QA         (Testes isolados)`,
        latencyOrMetric: '99,999% uptime real',
      },
      {
        step: 2,
        title: 'Processamento Online (CICS) vs Batch Noturno (JCL)',
        where: 'z/OS · Programas COBOL / PL1',
        icon: 'cpu',
        summary:
          'De dia, o CICS processa milhares de transações bancárias/segundo em milissegundos. À noite, cadeias de milhares de jobs Batch (JCL) calculam juros, fechos contabilísticos e relatórios regulatórios.',
        artifactLabel: 'Dualidade clássica do Core Bancário',
        artifactCode: `08h–23h: CICS Online -> Transferências, balcões, cartões (< 10 ms)
00h–05h: Batch JCL   -> Cálculo de juros, extratos, fecho contabilístico`,
        latencyOrMetric: 'Milhões de tx com 0 erros',
      },
      {
        step: 3,
        title: 'O Modelo de Custos MIPS / MSU (Porque a Cloud ajuda!)',
        where: 'Faturação IBM / Software por Pico de CPU',
        icon: 'gauge',
        summary:
          'Grande parte do licenciamento do Mainframe é cobrado pelo pico de consumo de CPU (Rolling 4-Hour Average em MSU/MIPS). Ligar a App Mobile a consultar saldos diretamente no DB2 faz o pico disparar e custa milhões/ano!',
        artifactLabel: 'Estratégia inteligente de Modernização',
        artifactCode: `Consultas Mobile (90% leitura) -> Offload via CDC + Kafka para ODL na Cloud
Movimentos críticos (10% escrita) -> Continuam seguros no Core enquanto se moderniza`,
        latencyOrMetric: 'Poupança 40–70% em MIPS',
      },
    ],
    directorInsights: [
      'A postura de um verdadeiro Diretor de Arquitetura: "Não se substitui um Mainframe de 30 anos num Big Bang — reduz-se o risco e o custo primeiro com Offload de leituras (CDC → ODL) e Strangler Fig domínio a domínio."',
    ],
  },

  'data-lakehouse': {
    conceptId: 'data-lakehouse',
    headline: 'Por dentro de um Data Lakehouse (Apache Iceberg / Delta Lake): O melhor dos dois mundos',
    realScenario:
      'Antigamente tinhas de duplicar tudo: Data Lake barato (S3/GCS) para ficheiros/IA + Data Warehouse caro para SQL/BI. Como permite o formato Iceberg/Delta correr SQL transacional ACID diretamente sobre ficheiros baratos?',
    concreteStack: 'Object Storage (GCS/S3) + Apache Parquet + Metadados Apache Iceberg / Delta Lake → BigQuery / Spark / Snowflake',
    recommendedSubmapId: 'data-odl-adl-edl',
    stages: [
      {
        step: 1,
        title: 'Dados em Formato Colunar Aberto (Parquet)',
        where: 'Cloud Object Storage (S3 / GCS / ADLS)',
        icon: 'hard-drive',
        summary:
          'Os dados vivem em ficheiros Apache Parquet ultra-comprimidos e abertos no Object Storage (custo de cêntimos por GB). Como é colunar, uma query sobre 2 colunas só lê essas 2 colunas do disco!',
        artifactLabel: 'Eficiência Colunar vs Linhas',
        artifactCode: `SELECT AVG(valor) FROM transacoes_2026;
-> Lê APENAS a coluna "valor" (120 MB) em vez das 80 colunas (18 GB)!`,
        latencyOrMetric: '90% menos dados lidos',
      },
      {
        step: 2,
        title: 'Camada de Metadados ACID (Iceberg / Delta)',
        where: 'Manifestos JSON/Avro sobre o Storage',
        icon: 'layers',
        summary:
          'Por cima dos ficheiros Parquet, o Iceberg/Delta mantém uma árvore de manifestos atómicos (Snapshots). É isto que traz UPDATE, DELETE (RGPD!) e transações ACID a um Data Lake!',
        artifactLabel: 'Snapshot atómico Apache Iceberg',
        artifactCode: `Snapshot #402 (2026-12-18 10:00) -> [part_01.parquet, part_02.parquet]
Snapshot #403 (DELETE cliente RGPD) -> [part_01.parquet, part_02_v2.parquet]
(Qualquer motor — Spark, BigQuery, Trino, Snowflake — lê a mesma tabela aberta!)`,
        latencyOrMetric: 'Zero vendor lock-in',
      },
      {
        step: 3,
        title: 'Time Travel & Zero Duplicação entre BI e IA',
        where: 'Motores SQL + Spark/PyTorch sobre a mesma fonte',
        icon: 'bar-chart',
        summary:
          'Podes consultar a tabela exatamente como estava ontem às 18h (Time Travel para auditoria) e tanto o Power BI como o treino de modelos ML leem a MESMA cópia aberta de dados.',
        artifactLabel: 'Query com Time Travel (Auditoria)',
        artifactCode: `SELECT * FROM edl.carteira_credito
FOR SYSTEM_TIME AS OF '2026-12-01 23:59:59';`,
        latencyOrMetric: '1 cópia para BI + ML',
      },
    ],
    directorInsights: [
      'A tendência estratégica global em Dados: "Armazena os dados num formato aberto (Apache Iceberg / Parquet) no teu próprio Object Storage — assim os dados são SEMPRE teus e podes trocar o motor de processamento (BigQuery, Databricks, Snowflake) sem migrar petabytes."',
    ],
  },

  nosql: {
    conceptId: 'nosql',
    headline: 'Como funcionam as 4 famílias NoSQL por dentro (e porque dispensam JOINs)',
    realScenario:
      'Quando te dizem "vamos usar MongoDB / DynamoDB / Cassandra em vez de PostgreSQL", o que muda realmente na forma como os dados são guardados e pesquisados?',
    concreteStack: 'Document (MongoDB) · Key-Value (Redis/DynamoDB) · Wide-Column (Cassandra/Bigtable) · Graph (Neo4j)',
    recommendedSubmapId: 'databases-tree',
    stages: [
      {
        step: 1,
        title: 'Modelação por Padrão de Acesso (Sem JOINs)',
        where: 'Documento JSON completo (MongoDB / Firestore)',
        icon: 'file-json',
        summary:
          'Em SQL separas Encomenda, Itens e Morada em 3 tabelas e juntas com JOIN. Em NoSQL Documental guardas tudo junto num único documento JSON — 1 única leitura devolve o objeto inteiro!',
        artifactLabel: 'Documento agregado (0 JOINs)',
        artifactCode: `{
  "_id": "ORD-991",
  "cliente": "Ana Costa",
  "itens": [{ "sku": "A1", "qty": 2 }, { "sku": "B4", "qty": 1 }],
  "morada": { "cidade": "Porto", "cp": "4000-001" }
}`,
        latencyOrMetric: 'Esquema flexível + 1 leitura',
      },
      {
        step: 2,
        title: 'Particionamento Horizontal Nativo (Sharding)',
        where: 'Cluster de N servidores (DynamoDB / Cassandra)',
        icon: 'boxes',
        summary:
          'Cada registo tem uma Partition Key. O motor calcula o hash dessa chave e distribui os dados automaticamente por 10, 50 ou 500 servidores — escalando escritas quase infinitamente.',
        artifactLabel: 'Distribuição automática por Shard',
        artifactCode: `hash("CIF-1001") -> Shard A (Server 1)
hash("CIF-1002") -> Shard B (Server 2)
hash("CIF-1003") -> Shard C (Server 3)  // Escala horizontal linear!`,
        latencyOrMetric: 'Milhões de ops/seg',
      },
      {
        step: 3,
        title: 'O Trade-Off Real (Consistência vs Velocidade)',
        where: 'Teorema CAP / BASE',
        icon: 'gauge',
        summary:
          'Se precisares amanhã de uma query nova cruzando 5 entidades diferentes ou transações financeiras multi-tabela rígidas, o NoSQL sofre — é por isso que o PostgreSQL/SQL continua rei em finanças e ERP!',
        artifactLabel: 'Regra prática de escolha',
        artifactCode: `SQL (Postgres/Oracle) -> Finanças, relações complexas, relatórios ad-hoc
NoSQL (Mongo/Redis/Bigtable) -> Catálogos, sessões, ODL de leitura rápida, IoT`,
        latencyOrMetric: 'Persistência Poliglota',
      },
    ],
    directorInsights: [
      'A regra de ouro que evita erros caros: "Começa por PostgreSQL por defeito; só escolhe NoSQL quando tiveres um motivo concreto claro (escala massiva de escrita IoT, latência <1 ms em RAM, grafo de fraude ou documentos muito variáveis)."',
    ],
  },

  'zero-trust': {
    conceptId: 'zero-trust',
    headline: 'Como funciona Zero Trust na prática: Adeus "dentro da VPN é tudo seguro"',
    realScenario:
      'Um colaborador abre um anexo infetado no portátil ligado à VPN do escritório. Numa rede antiga ("castelo e fosso"), o malware salta livremente para 200 servidores. Como bloqueia o Zero Trust esse ataque?',
    concreteStack: 'Policy Engine (Entra ID / BeyondCorp / Zscaler) + Device Posture + mTLS + Microssegmentação',
    recommendedSubmapId: 'cybersecurity-ai',
    stages: [
      {
        step: 1,
        title: 'Verificação Contínua de 3 Sinais (Não só a Password!)',
        where: 'Policy Enforcement Point (PEP)',
        icon: 'fingerprint',
        summary:
          'Cada pedido a uma aplicação interna avalia em tempo real: (1) Quem é o utilizador (MFA)? (2) O portátil é da empresa, cifrado e com EDR saudável? (3) A localização/risco é normal?',
        artifactLabel: 'Avaliação de Acesso Dinâmico (PDP)',
        artifactCode: `USER: ana@banco.pt (FIDO2 MFA ✓)
DEVICE: MacBook-Corp (DiskEncrypted=TRUE, CrowdStrike=HEALTHY ✓)
CONTEXT: Lisboa, risco=LOW -> ALLOW acesso APENAS a app-crm (sessão 1h)`,
        latencyOrMetric: 'Avaliado a cada pedido',
      },
      {
        step: 2,
        title: 'Acesso por Aplicação (ZTNA) em vez de Rede Aberta (VPN)',
        where: 'Zero Trust Network Access',
        icon: 'lock',
        summary:
          'Com VPN clássica, o portátil entra na rede 10.x.x.x e consegue fazer ping a dezenas de servidores. Com ZTNA, o utilizador só alcança as 3 apps exatas para as quais tem permissão — o resto da rede é invisível.',
        artifactLabel: 'VPN Clássica vs ZTNA',
        artifactCode: `VPN Clássica: Portátil -> Rede inteira do Datacenter (movimento lateral fácil ✗)
ZTNA:         Portátil -> Túnel isolado APENAS para App-CRM e App-Jira ✓`,
        latencyOrMetric: 'Zero movimento lateral',
      },
      {
        step: 3,
        title: 'Microssegmentação & mTLS entre Servidores',
        where: 'Leste-Oeste dentro do Datacenter / Cloud',
        icon: 'shield',
        summary:
          'Mesmo se 1 servidor for comprometido, não consegue falar com os vizinhos porque cada ligação interna exige certificado mTLS e regra explícita de menor privilégio.',
        artifactLabel: 'Isolamento de Blast Radius',
        artifactCode: `Pod Comprometido (marketing-web) -> tenta ligar a core-db:5432
=> BLOCKED BY NETWORK POLICY + mTLS DENY + ALERTA SOC IMEDIATO`,
        latencyOrMetric: 'Blast radius contido a 1 nó',
      },
    ],
    directorInsights: [
      'Zero Trust não é um produto que se compra numa caixa — é um princípio arquitetural de 3 pilares: Verificar Explicitamente, Menor Privilégio (Just-In-Time) e Assumir que a Rede Já Foi Comprometida.',
    ],
  },

  'app-stores-ios-android': {
    conceptId: 'app-stores-ios-android',
    headline: 'Do código no portátil até aparecer na App Store (Apple) e Google Play',
    realScenario:
      'A tua equipa terminou uma nova funcionalidade na App Bancária (Flutter ou Nativo). O que acontece exatamente até os clientes receberem a atualização no iPhone e no Android?',
    concreteStack: 'Código (Swift/Kotlin/Flutter) → Fastlane CI/CD → App Store Connect (TestFlight) & Google Play Console',
    recommendedSubmapId: 'build-ship-app',
    stages: [
      {
        step: 1,
        title: 'Compilação & Assinatura Criptográfica (.ipa / .aab)',
        where: 'Pipeline CI/CD (macOS runner para iOS!)',
        icon: 'code',
        summary:
          'O código é compilado em dois formatos diferentes: .ipa para iOS (exige obrigatoriamente hardware macOS + certificado Apple Developer) e .aab (Android App Bundle) assinado com a chave da Google Play.',
        artifactLabel: 'Artefactos de publicação assinados',
        artifactCode: `iOS Build (macOS Xcode) -> BancoApp_v4.2.ipa (assinado Apple Distribution Cert)
Android Build (Gradle)  -> BancoApp_v4.2.aab (assinado Play App Signing Key)`,
        latencyOrMetric: 'iOS exige runner macOS',
      },
      {
        step: 2,
        title: 'Testes Beta (TestFlight vs Play Closed Track)',
        where: 'Equipas de QA e Beta Testers internos',
        icon: 'smartphone',
        summary:
          'Antes de chegar a clientes reais, a build vai para TestFlight (Apple) e Internal/Closed Track (Google) para testes em dispositivos físicos reais (FaceID, biometria, notificações Push).',
        artifactLabel: 'Distribuição controlada de pré-produção',
        artifactCode: `TestFlight (iOS):     150 testers internos -> 0 crashes (Crashlytics) ✓
Google Closed Track:  200 testers internos -> 0 ANRs ✓`,
        latencyOrMetric: 'Validação em hardware real',
      },
      {
        step: 3,
        title: 'Revisão Humana/Automática & Phased Rollout',
        where: 'Apple App Review & Google Play Review',
        icon: 'store',
        summary:
          'A Apple faz revisão rigorosa (humana + automática, 24–48h) sobre privacidade, login e pagamentos; a Google usa revisão maioritariamente automática (horas a dias). Depois ativa-se Phased Rollout (1% → 10% → 100%) para travar se surgir um crash!',
        artifactLabel: 'Lançamento faseado seguro',
        artifactCode: `Dia 1: 1% utilizadores (Crash-free rate: 99.96%) ✓
Dia 2: 10% -> Dia 4: 50% -> Dia 7: 100%
(Com "Force Update" via API para bloquear versões antigas inseguras)`,
        latencyOrMetric: 'iOS 24–48h · Rollout seguro',
      },
    ],
    directorInsights: [
      'A grande diferença operacional entre Web e Mobile: "Num site Web corriges um bug em 5 minutos para 100% dos clientes; numa App Mobile ficas dependente da revisão da Apple/Google e dos clientes atualizarem a app — por isso Feature Flags e APIs retrocompatíveis são obrigatórias!"',
    ],
  },

  'tcp-ip': {
    conceptId: 'tcp-ip',
    headline: 'Como o TCP/IP parte um ficheiro em pacotes e o remonta intacto do outro lado do mundo',
    realScenario:
      'Envias um PDF de 2 MB de Lisboa para um servidor em Frankfurt. A Internet não tem um fio direto só para ti — como chega sem perder 1 único byte?',
    concreteStack: 'Camada IP (Endereçamento & Routing) + Camada TCP (Handshake, Ordem & Retransmissão)',
    recommendedSubmapId: 'networking-protocols',
    stages: [
      {
        step: 1,
        title: '3-Way Handshake (Aperto de Mão TCP)',
        where: 'Cliente ↔ Servidor (Porta 443)',
        icon: 'network',
        summary:
          'Antes de enviar 1 único byte de dados, cliente e servidor confirmam que ambos estão prontos e combinam os números de sequência iniciais em 3 pacotes curtos.',
        artifactLabel: 'Sequência SYN → SYN-ACK → ACK',
        artifactCode: `1. Cliente -> Servidor: SYN     (Seq=100) "Quero falar contigo"
2. Servidor -> Cliente: SYN-ACK (Seq=300, Ack=101) "Ouço-te, pronto!"
3. Cliente -> Servidor: ACK     (Ack=301) "Ligação estabelecida ✓"`,
        latencyOrMetric: '1 RTT (~15–30 ms na Europa)',
      },
      {
        step: 2,
        title: 'Segmentação em Pacotes IP (MTU ~1500 bytes)',
        where: 'Roteadores BGP pela Internet',
        icon: 'router',
        summary:
          'O ficheiro de 2 MB é partido em ~1.400 pequenos pacotes numerados (1, 2, 3...). Cada pacote leva o IP de origem e destino e pode até seguir por caminhos físicos diferentes pela Europa!',
        artifactLabel: 'Cabeçalho IP + TCP de um pacote',
        artifactCode: `[IP: 85.138.x.x -> 34.117.80.12] [TCP: Port 51422 -> 443 | Seq #42 | 1460 bytes]`,
        latencyOrMetric: 'Encaminhamento dinâmico',
      },
      {
        step: 3,
        title: 'Reordenação & Retransmissão Automática',
        where: 'Pilha TCP do Destino',
        icon: 'check-circle',
        summary:
          'Se o pacote #42 se perder num cabo congestionado, o servidor deteta a lacuna entre o #41 e o #43 e pede automaticamente o reenvio só do #42 — entregando o ficheiro 100% íntegro à aplicação.',
        artifactLabel: 'Garantia de entrega fiável',
        artifactCode: `Recebidos: #41, #43, #44 -> FALTA #42!
=> Envia SACK pedindo reenvio do #42 -> Remonta ordem exata ✓`,
        latencyOrMetric: 'TCP = fiável · UDP = ultrarrápido',
      },
    ],
    directorInsights: [
      'TCP vs UDP em 1 frase: "TCP garante entrega exata e ordenada (Web, APIs, Banca, BDs); UDP sacrifica garantia por velocidade pura (videochamadas, streaming, voz — se perder 1 frame, não volta atrás)."',
    ],
  },

  'http-https': {
    conceptId: 'http-https',
    headline: 'Anatomia de uma chamada API: REST/JSON (HTTP/2) vs gRPC (Protobuf)',
    realScenario:
      'O que viaja exatamente no pedido quando uma App chama uma API REST — e porque usam grandes sistemas internos gRPC entre microserviços?',
    concreteStack: 'HTTP/2 · REST (JSON + OpenAPI) vs gRPC (Protocol Buffers binário)',
    recommendedSubmapId: 'eip-integration',
    stages: [
      {
        step: 1,
        title: 'Pedido HTTP/REST (Verbo + Rota + Headers + JSON)',
        where: 'App / Browser → API Backend',
        icon: 'globe',
        summary:
          'Uma chamada REST é texto legível por humanos com 4 partes: Verbo (GET/POST/PUT/DELETE), URL do recurso, Cabeçalhos (Auth, Idempotency-Key) e Corpo JSON.',
        artifactLabel: 'Pedido HTTP real',
        artifactCode: `POST /api/v1/transfers HTTP/2
Authorization: Bearer eyJhbG...
Idempotency-Key: req-9921-abc
Content-Type: application/json

{ "from": "PT50...42", "to": "PT50...99", "amount": 120.50 }`,
        latencyOrMetric: 'Universal & fácil de depurar',
      },
      {
        step: 2,
        title: 'Código de Estado HTTP (Semântica Real)',
        where: 'Resposta da API',
        icon: 'check-circle',
        summary:
          'O número devolvido diz imediatamente ao cliente como reagir: 2xx sucesso, 4xx erro do cliente (não faças retry!), 429 excesso de pedidos, 5xx erro do servidor (podes tentar retry com backoff).',
        artifactLabel: 'Os códigos que todo o Arquiteto sabe de cor',
        artifactCode: `200 OK / 201 Created  -> Sucesso ✓
400 Bad Request       -> Dados inválidos (não repetir)
401 / 403             -> Sem login / Sem permissão
429 Too Many Requests -> Rate Limit atingido (esperar Retry-After)
503 Service Unavail.  -> Backend em falha (Circuit Breaker / Retry)`,
        latencyOrMetric: 'Contrato padronizado',
      },
      {
        step: 3,
        title: 'Quando usar gRPC Binário (Serviço ↔ Serviço)',
        where: 'Comunicação interna de alta performance',
        icon: 'zap',
        summary:
          'Entre microserviços internos (ex: Pagamentos → Antifraude), JSON desperdiça CPU e largura de banda. O gRPC usa contratos rígidos (.proto) serializados em binário compacto sobre HTTP/2 — 5 a 10× mais rápido!',
        artifactLabel: 'Comparação de tamanho do mesmo payload',
        artifactCode: `REST JSON:     148 bytes (texto legível — ideal para clientes externos/Web)
gRPC Protobuf:  29 bytes (binário tipado — ideal para microserviços internos!)`,
        latencyOrMetric: '5–10× menos CPU e latência',
      },
    ],
    directorInsights: [
      'Padrão de ouro da indústria: "REST/OpenAPI (ou GraphQL) para fora (Apps, Web, Parceiros, Open Banking); gRPC ou Eventos Kafka para dentro (microserviço para microserviço)."',
    ],
  },

  'silicon-chip-cpu': {
    conceptId: 'silicon-chip-cpu',
    headline: 'Do Silício ao Teu Código: Porque uma GPU arrasa um CPU em Inteligência Artificial',
    realScenario:
      'Tudo no IT — da Cloud ao Mainframe — acaba num chip de silício. Qual é a diferença física entre CPU (x86/ARM), RAM/Cache e uma GPU NVIDIA H100/B200?',
    concreteStack: 'Transístores (3 nm) → CPU (8–128 cores rápidos) + Cache L1/L2/L3 + RAM DDR5 vs GPU (16.000+ cores paralelos)',
    recommendedSubmapId: 'silicon-to-cloud',
    stages: [
      {
        step: 1,
        title: 'Hierarquia de Memória (A Lei da Física da Performance)',
        where: 'Dentro do Chip até ao Disco SSD',
        icon: 'microchip',
        summary:
          'Quanto mais perto do núcleo do CPU, mais rápido e caro é o armazenamento. Ler um dado na Cache L1 demora 1 nanossegundo; na RAM 100 ns; num SSD NVMe 50.000 ns!',
        artifactLabel: 'Escala real de latência em hardware',
        artifactCode: `Cache L1 (no núcleo):  ~1 ns      (KB)  <-- Velocidade da luz!
RAM DDR5:             ~80 ns      (GB)  <-- Onde corre o Redis e Buffer Pool
SSD NVMe:          ~50.000 ns     (TB)  <-- Onde vive a Base de Dados
Rede (Lisboa->DE): ~35.000.000 ns       <-- Por isso cada chamada de rede conta!`,
        latencyOrMetric: 'Explica porque existe Cache & CDN',
      },
      {
        step: 2,
        title: 'CPU (x86 / ARM): Poucos Génios Sequenciais',
        where: 'Servidores Cloud / Portátil',
        icon: 'cpu',
        summary:
          'Um CPU tem 8 a 128 núcleos extremamente inteligentes, otimizados para lógica complexa cheia de "IF / ELSE", bases de dados, APIs e sistemas operativos. ARM (AWS Graviton / Apple M-series) consome até 40% menos energia que x86.',
        artifactLabel: 'Perfil ideal do CPU',
        artifactCode: `CPU: 64 núcleos super-rápidos -> Excelente para APIs, SQL, lógica complexa`,
        latencyOrMetric: 'ARM = melhor rácio €/Watt',
      },
      {
        step: 3,
        title: 'GPU / TPU: Um Exército de 16.000 Núcleos Paralelos',
        where: 'Servidores de Treino & Inferência IA',
        icon: 'sparkles',
        summary:
          'Um modelo LLM faz milhares de milhões de multiplicações simples de matrizes ao mesmo tempo. Uma GPU (ou Google TPU) tem milhares de mini-núcleos especializados + memória HBM ultrarrápida para fazer tudo em paralelo.',
        artifactLabel: 'CPU vs GPU em Inferência LLM',
        artifactCode: `CPU (64 cores):     ~4 tokens/seg   (lento para LLMs grandes)
GPU H100 (16k+): ~120+ tokens/seg  (30× mais rápido em paralelismo matricial!)`,
        latencyOrMetric: 'O motor físico da revolução IA',
      },
    ],
    directorInsights: [
      'A dica FinOps de hardware mais fácil de ganhar dinheiro na Cloud: "Migrar workloads Kubernetes/Java/Node/Postgres de instâncias Intel/AMD (x86) para ARM (AWS Graviton / GCP Tau T2A / Azure Cobalt) corta tipicamente 20–35% da fatura de compute com esforço mínimo!"',
    ],
  },
};
