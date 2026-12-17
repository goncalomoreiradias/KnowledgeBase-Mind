import type { Concept } from '../types/schema';

export const CONCEPTS_INTEGRATION_EIP: Concept[] = [
  {
    id: 'resilience-circuit-breaker',
    name: 'Resiliência de Chamadas (Circuit Breaker, Retry, Timeout & Bulkhead)',
    shortName: 'Circuit Breaker & Retry',
    domainId: 'integration-messaging',
    submapIds: ['eip-integration', 'networking-protocols'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'shield-alert',
    tags: ['circuit breaker', 'retry', 'backoff', 'jitter', 'timeout', 'bulkhead', 'idempotencia', 'integracao', 'resiliencia', 'eip'],
    aliases: ['Circuit Breaker', 'Exponential Backoff', 'Jitter', 'Bulkhead', 'Timeout', 'Cascading Failure'],
    oneLiner: 'Os 4 disjuntores de software que impedem que um sistema lento ou em baixo provoque um efeito dominó e deite abaixo toda a empresa.',
    shortDescription:
      'Em integrações síncronas (REST/gRPC), se o Sistema B fica lento (30 segundos sem responder), todas as threads do Sistema A ficam presas à espera e o Sistema A também morre! **Timeouts curtos**, **Retries com Backoff Exponencial + Jitter**, **Circuit Breaker** (disjuntor automático) e **Bulkhead** (compartimentos estanques) contêm a falha no ponto de origem.',
    whyItExists:
      'Na vida real, chamadas de rede falham sempre! Retries ingénuos (tentar 5 vezes seguidas sem pausa) multiplicam o tráfego por 5x contra um servidor já moribundo ("Retry Storm") e transformam uma pequena lentidão numa paragem total.',
    businessAnalogy:
      'O **Circuit Breaker** funciona exatamente como o disjuntor elétrico de casa: quando deteta um curto-circuito no forno (serviço externo em erro), dispara e corta logo a corrente para aquele circuito para não incendiar a casa inteira — testando suavemente segundos depois se o forno já recuperou.',
    deepDive:
      'As 4 leis práticas de chamadas síncronas seguras:\n' +
      '• **Timeout explícito:** Toda chamada de rede tem prazo curto (ex: 2s) — nunca "esperar para sempre".\n' +
      '• **Retry com Exponential Backoff + Jitter:** Só repete erros transitórios (503/timeout) em pedidos *idempotentes*, espaçando as tentativas (200ms → 400ms → 800ms + aleatoriedade *Jitter* para não sincronizar todos os clientes ao mesmo milissegundo!).\n' +
      '• **Circuit Breaker:** Se >50% das chamadas falham, o disjuntor "abre" e responde erro rápido (ou fallback) durante 30s sem bombardear o serviço doente.\n' +
      '• **Bulkhead:** Separa pools de recursos para que a lentidão de um parceiro lento nunca esgote as ligações dos restantes serviços críticos.',
    historicalContext:
      'Popularizado por Michael Nygard no livro clássico *Release It!* (2007) e pela Netflix (biblioteca Hystrix), hoje integrado nativamente em Service Meshes (Istio/Envoy), API Gateways e Resilience4j/Polly.',
    howItWorks: [
      'Serviço A chama Serviço B com Timeout de 2 segundos.',
      'Se B falhar 5 vezes seguidas, o Circuit Breaker abre e devolve resposta degradada imediata (Fallback/Cache).',
      'Após 30 segundos (estado Half-Open), deixa passar 1 chamada de teste: se B responder 200 OK, fecha o circuito e retoma normal.',
    ],
    comparisons: [
      {
        targetName: 'Integração Assíncrona (Filas / Kafka)',
        targetConceptId: 'queues-vs-streams',
        difference: 'Circuit Breaker protege chamadas *síncronas* em tempo real; Filas/Kafka desacoplam no tempo para que A nem precise de B estar ligado no instante exato!',
        whenToUse: 'Obrigatório em TODA chamada HTTP/gRPC síncrona para sistemas externos, parceiros ou microsserviços.',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'CNCF', productName: 'Istio / Envoy Circuit Breaking', role: 'Resiliência transparente na malha de serviços', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'apigee', vendorName: 'API Gateways', productName: 'Apigee / Kong / Resilience4j', role: 'Timeouts, Retries e Rate Limiting governados', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Se o serviço externo de validação de morada ficar lento, o Circuit Breaker abre em 2s e permite ao cliente concluir a compra com validação assíncrona posterior em vez de perder a venda!',
    ],
    keyTakeaway: 'Sem Timeouts + Circuit Breaker + Backoff com Jitter, uma falha num serviço periférico derruba o sistema central inteiro por efeito dominó.',
  },
  {
    id: 'queues-vs-streams',
    name: 'Filas (IBM MQ / RabbitMQ / SQS) vs Event Streaming (Kafka)',
    shortName: 'Filas vs Streams',
    domainId: 'integration-messaging',
    submapIds: ['eip-integration'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'waves',
    tags: ['filas', 'queues', 'ibm mq', 'rabbitmq', 'sqs', 'kafka', 'pubsub', 'event streaming', 'mensageria', 'eip', 'integracao'],
    aliases: ['Message Queue', 'IBM MQ', 'RabbitMQ', 'AWS SQS', 'Point-to-Point', 'Pub/Sub', 'Competing Consumers'],
    oneLiner: 'Clarifica a diferença vital na integração assíncrona: Filas entregam 1 tarefa a 1 trabalhador e apagam; Streams gravam factos ordenados lidos por vários sistemas.',
    shortDescription:
      'Muitas arquiteturas confundem **Message Queues** (*IBM MQ, RabbitMQ, AWS SQS*) com **Event Streaming Logs** (*Apache Kafka, Cloud Pub/Sub, Event Hubs*). Numa **Fila**, cada mensagem é um *comando/trabalho* entregue a exatamente 1 consumidor e removida após confirmação; num **Stream**, cada evento é um *facto histórico* gravado em log distribuído que múltiplos sistemas independentes leem e podem reler!',
    whyItExists:
      'Usar Kafka para simples filas de tarefas com retentativas complexas por mensagem ou usar RabbitMQ/MQ para reprocessar 30 dias de histórico de eventos gera dor operacional. Cada tecnologia brilha no seu padrão!',
    businessAnalogy:
      'Uma **Fila (Queue)** é a pilha de pedidos na cozinha: cada cozinheiro agarra 1 talão, cozinha-o e deita o talão fora (ninguém cozinha o mesmo prato 2 vezes). Um **Event Stream (Kafka)** é o Diário da República ou um livro de registos numerado: 10 departamentos diferentes leem as mesmas páginas ao seu ritmo e um departamento novo pode lê-las desde o início!',
    deepDive:
      'Quando escolher cada um:\n' +
      '• **Filas (IBM MQ / RabbitMQ / SQS / Azure Service Bus):** Comandos ponto-a-ponto ("Emitir Fatura #42", "Enviar Email"), balanceamento de trabalho entre vários workers (*Competing Consumers*), encaminhamento complexo de mensagens e garantia estrita transacional clássica (IBM MQ continua fortíssimo em Mainframe/SWIFT).\n' +
      '• **Event Streaming (Kafka / Confluent / Pub/Sub / Event Hubs):** Difusão de factos para múltiplos consumidores (*Fan-Out*: ODL + Fraude + EDL + Notificações), altíssimo volume (milhões/seg), ordem estrita por chave (ex: todos os eventos do `cliente_id=42` por ordem) e capacidade de **Replay** (reprocessar eventos dos últimos 7 dias se um consumidor teve um bug!).',
    historicalContext:
      'IBM MQ nasceu em 1993 como padrão fiável da banca mundial; RabbitMQ (2007) e AWS SQS (2004) popularizaram filas web; Apache Kafka (2011) inaugurou a era do Event Streaming distribuído.',
    howItWorks: [
      'Queue: Produtor envia comando → Broker guarda → 1 Worker consome, processa e envia ACK → mensagem apagada (ou vai para DLQ se falhar).',
      'Stream: Produtor publica evento num Tópico particionado → vários Consumer Groups leem em paralelo mantendo cada um o seu ponteiro (Offset).',
    ],
    comparisons: [
      {
        targetName: 'Event Streaming (Kafka)',
        targetConceptId: 'event-streaming',
        difference: 'Queues = distribuição de *comandos/tarefas* (1-para-1, efémero); Streams = distribuição de *factos de negócio* (1-para-muitos, retido e reprocessável).',
        whenToUse: 'Use SQS/RabbitMQ/IBM MQ para filas de trabalho/comandos e legado Mainframe; use Kafka/PubSub para espinha dorsal de eventos, CDC e plataformas de dados.',
      },
    ],
    vendorMappings: [
      { vendorId: 'ibm', vendorName: 'IBM', productName: 'IBM MQ', role: 'Mensageria bancária clássica ultra-fiável (Mainframe/SWIFT)', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'kafka', vendorName: 'Apache / Confluent', productName: 'Apache Kafka', role: 'Event Streaming distribuído líder mundial', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon SQS & SNS', role: 'Filas e Pub/Sub 100% serverless na AWS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'pub-sub', vendorName: 'Google Cloud', productName: 'Cloud Pub/Sub', role: 'Mensageria e streaming unificados serverless na GCP', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'IBM MQ liga o Mainframe à rede SWIFT; Apache Kafka distribui os eventos de conta para ODL, Fraude, CRM e Data Lakehouse em simultâneo.',
    ],
  },
  {
    id: 'saga-outbox-dlq',
    name: 'Padrão Saga, Transactional Outbox & Dead-Letter Queue (DLQ)',
    shortName: 'Saga, Outbox & DLQ',
    domainId: 'integration-messaging',
    submapIds: ['eip-integration'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'workflow',
    tags: ['saga', 'outbox', 'dlq', 'dead letter queue', 'transacoes distribuidas', 'orquestracao', 'coreografia', 'temporal', 'eip', 'integracao'],
    aliases: ['Saga Pattern', 'Transactional Outbox', 'DLQ', 'Poison Pill', 'Orquestração vs Coreografia', 'Compensating Transaction'],
    oneLiner: 'Os 3 padrões de ouro que impedem dados corrompidos ou mensagens perdidas quando um processo atravessa vários sistemas distribuídos.',
    shortDescription:
      'Num único servidor SQL existe `ROLLBACK`; entre 4 sistemas separados (Pagamentos, Stock, Cartões, CRM) não! O **Padrão Saga** desfaz passos anteriores com ações de compensação se algo falhar; o **Transactional Outbox** garante que gravar na BD e enviar evento ao Kafka acontece atomicamente; e a **DLQ (Dead-Letter Queue)** isola mensagens venenosas para não travar a fila inteira.',
    whyItExists:
      'O erro nº 1 em arquiteturas orientadas a eventos chama-se **"Dual Write Problem"**: o código grava a encomenda no PostgreSQL e, 1 milissegundo antes de publicar no Kafka, o contentor reinicia — a encomenda fica na BD mas o armazém nunca é avisado! O Outbox + Saga + DLQ fecham todas estas frestas.',
    businessAnalogy:
      '**Saga** é reservar voo + hotel + carro de aluguer: se o carro esgotar, não podes "voltar atrás no tempo", mas executas **cancelamentos de compensação** do hotel e do voo. **DLQ** é a caixa de "encomendas com morada ilegível" nos correios: sai da passadeira rolante para um humano analisar, sem parar o resto do centro de triagem!',
    deepDive:
      '• **Saga por Orquestração** (ex: **Temporal**, **Camunda**, **AWS Step Functions**): um maestro central sabe em que passo está o processo, gere retries de dias e dispara compensações — muito mais fácil de auditar e depurar em processos complexos!\n' +
      '• **Saga por Coreografia** (Kafka): cada serviço ouve o evento anterior e emite o seguinte — excelente para 2–3 passos simples, mas acima de 5 serviços fica difícil perceber o estado global ("dança caótica").\n' +
      '• **Transactional Outbox:** Grava o registo de negócio + o evento numa tabela `outbox` *dentro da mesma transação SQL ACID*; depois o **CDC (Debezium)** lê a `outbox` e publica garantidamente no Kafka!\n' +
      '• **Dead-Letter Queue (DLQ):** Após N tentativas falhadas (ex: JSON malformado / *Poison Pill*), a mensagem vai para a DLQ com alerta para a equipa corrigir e reprocessar (Replay).',
    historicalContext:
      'O conceito de Saga nasceu num paper de Hector Garcia-Molina em 1987 para transações longas em BDs e renasceu com força total na era dos Microsserviços e Sistemas Distribuídos (2015–2026).',
    howItWorks: [
      'Serviço grava dados + registo na tabela `outbox` na mesma transação ACID.',
      'CDC publica o evento no Kafka/PubSub com garantia At-Least-Once (consumidores são Idempotentes!).',
      'Orquestrador Saga (ex: Temporal/Step Functions) coordena os vários sistemas e executa compensações se algum passo falhar.',
      'Qualquer mensagem corrompida após 5 retries é isolada na DLQ com alerta automático.',
    ],
    comparisons: [
      {
        targetName: 'ACID Tradicional',
        targetConceptId: 'acid-base-cap',
        difference: 'ACID bloqueia tabelas dentro de 1 base de dados para consistência imediata; Saga coordena consistência eventual entre sistemas independentes através de passos + compensações.',
        whenToUse: 'Obrigatório em fluxos de negócio multi-sistema (encomendas, abertura de conta, emissão de apólice, transferências internacionais).',
      },
    ],
    vendorMappings: [
      { vendorId: 'debezium', vendorName: 'Debezium', productName: 'Debezium Outbox Router', role: 'Implementação padrão do Transactional Outbox via CDC', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'aws', vendorName: 'AWS / Temporal', productName: 'Temporal / AWS Step Functions / GCP Workflows', role: 'Motores de orquestração durável para Sagas', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Abertura de conta digital (Orquestrador Temporal): valida KYC → cria conta no Core → emite cartão na SIBS → ativa Homebanking; se a emissão do cartão falhar, tenta novamente ou compensa limpamente.',
    ],
  },
  {
    id: 'mft-edi-file-integration',
    name: 'Integração por Ficheiros & B2B (MFT, SFTP, AS2 & EDI)',
    shortName: 'MFT, SFTP & EDI',
    domainId: 'integration-messaging',
    submapIds: ['eip-integration'],
    level: 'Fundamental',
    paradigm: 'Híbrido',
    icon: 'hard-drive',
    tags: ['mft', 'sftp', 'ftp', 'as2', 'edi', 'edifact', 'ficheiros', 'batch', 'b2b', 'saft', 'sepa', 'pgp', 'eip', 'integracao'],
    aliases: ['Managed File Transfer', 'SFTP', 'AS2', 'EDI', 'EDIFACT', 'SAF-T', 'File-Based Integration'],
    oneLiner: 'A troca segura, cifrada e auditável de grandes ficheiros estruturados (SEPA XML, SAF-T, faturas EDI, folha salarial) entre empresas, bancos e Estado.',
    shortDescription:
      'Apesar de toda a conversa sobre APIs e Kafka, cerca de **40% das trocas B2B reais** na banca, retalho, seguros e Estado ainda funcionam por **ficheiros batch**! O **MFT (Managed File Transfer)** substitui scripts FTP inseguros por transferências cifradas (**SFTP/AS2/PGP**), recibos legais de não-repúdio, quarentena antivírus e disparo automático de pipelines na Cloud.',
    whyItExists:
      'Quando uma empresa envia 150.000 ordenados num ficheiro SEPA XML ou um hipermercado troca 50.000 faturas diárias com fornecedores (**EDI/EDIFACT**), enviar 1 ficheiro assinado e auditado é mais eficiente, barato e muitas vezes exigido por lei (ex: ficheiros SAF-T / Banco de Portugal).',
    businessAnalogy:
      'Se APIs são telefonemas rápidos e Kafka é um canal de notícias ao vivo, o **MFT/EDI** é o transporte de contentores selados em camião blindado com guia de remessa assinada à chegada e carimbo de alfândega.',
    deepDive:
      'Padrão moderno de Integração por Ficheiros na Cloud (**Event-Driven File Landing**):\n' +
      '1. Parceiro entrega ficheiro via **MFT / SFTP / AS2** cifrado com TLS + assinatura **PGP**.\n' +
      '2. Ficheiro aterra num bucket de **Quarantine / Landing** (S3/GCS) — corre automaticamente scan de malware, validação de **Checksum (SHA-256)** e validação de schema.\n' +
      '3. Se válido, um evento (`Object Finalized`) dispara automaticamente a pipeline serverless (Dataflow/Spark/Lambda) sem cron jobs cegos às 03h00!\n' +
      '4. Ficheiro original fica arquivado imutavelmente (WORM) para auditoria fiscal/bancária.',
    historicalContext:
      'O EDI nasceu nos anos 1970 para logística e retalho; o FTP simples foi proibido por insegurança (texto aberto), evoluindo para SFTP (sobre SSH), AS2 (com recibo MDN legal) e plataformas MFT enterprise (Axway, IBM Sterling, AWS Transfer Family).',
    howItWorks: [
      'Parceiro autentica-se com chave SSH/certificado e envia ficheiro cifrado PGP via SFTP/AS2.',
      'Plataforma MFT regista recibo imutável, valida antivírus e deposita no bucket de Landing.',
      'Evento automático acorda o processador (Spark/Dataflow/Função), que valida linhas boas vs linhas com erro (Dead-Letter File) e carrega no destino.',
    ],
    comparisons: [
      {
        targetName: 'APIs REST / Event Streaming',
        targetConceptId: 'api-gateway',
        difference: 'APIs e Streaming servem operações unitárias em tempo real; MFT/EDI serve trocas massivas B2B periódicas, fechos contabilísticos e ficheiros regulatórios oficiais.',
        whenToUse: 'Use sempre que um regulador, banco central, fornecedor de retalho ou folha salarial opere por lotes de ficheiros — mas modernize o processamento interno para ser Event-Driven!',
      },
    ],
    vendorMappings: [
      { vendorId: 'ibm', vendorName: 'IBM / Axway', productName: 'IBM Sterling MFT / Axway SecureTransport', role: 'Plataformas MFT líderes na banca e retalho B2B', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'AWS / GCP / Azure', productName: 'AWS Transfer Family / SFTP-to-GCS/Blob', role: 'SFTP/AS2 serverless direto para Object Storage', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Envio de ficheiros de pagamentos de salários (SEPA pain.001), reporte fiscal SAF-T à Autoridade Tributária e encomendas EDI entre supermercados e fábricas.',
    ],
  },
  {
    id: 'ipaas-api-led',
    name: 'iPaaS & API-Led Connectivity (MuleSoft / Boomi / Workato)',
    shortName: 'iPaaS & API-Led',
    domainId: 'integration-messaging',
    submapIds: ['eip-integration', 'enterprise-business-apps'],
    level: 'Intermédio',
    paradigm: 'Cloud',
    icon: 'blocks',
    tags: ['ipaas', 'api-led', 'mulesoft', 'boomi', 'workato', 'esb', 'saas', 'integracao', 'conectores', 'eip', 'sap', 'salesforce'],
    aliases: ['iPaaS', 'API-Led Connectivity', 'MuleSoft', 'Boomi', 'Workato', 'Integration Platform'],
    oneLiner: 'Plataformas Cloud com centenas de conectores prontos para ligar SaaS (Salesforce, SAP, Workday) a sistemas internos em 3 camadas reutilizáveis.',
    shortDescription:
      'Em empresas com 30 aplicações SaaS + SAP + Mainframe, programar integrações ponto-a-ponto à mão gera uma teia frágil ("Spaghetti Architecture"). O **iPaaS** (*Integration Platform as a Service*) oferece conectores oficiais prontos e organiza integrações no modelo **API-Led Connectivity**: **System APIs** (desbloqueiam SAP/Mainframe), **Process APIs** (combinam dados) e **Experience APIs** (adaptam ao canal Web/Mobile).',
    whyItExists:
      'Acelera 5x a ligação entre grandes plataformas SaaS (CRM ↔ ERP ↔ RH ↔ Ticketing) e promove a reutilização: em vez de 8 equipas integrarem com o SAP de 8 formas diferentes, todas reutilizam a mesma *System API* do SAP!',
    businessAnalogy:
      'É como instalar tomadas elétricas padronizadas na parede (**System APIs**) e réguas inteligentes (**Process APIs**), em vez de cada eletrodoméstico novo exigir partir a parede para puxar fios diretamente do quadro elétrico central!',
    deepDive:
      'As 3 camadas da **API-Led Connectivity** (popularizada pela MuleSoft):\n' +
      '1. **System APIs:** Isolam a complexidade de sistemas core (SAP, Mainframe, Salesforce) atrás de contratos REST limpos (se mudares o ERP, só mexes aqui!).\n' +
      '2. **Process APIs:** Orquestram lógica de integração reutilizável (ex: "Visão de Encomenda" cruzando SAP + Logística + CRM).\n' +
      '3. **Experience APIs (equivalente a BFF):** Formatam os dados especificamente para a App Mobile, Portal Web ou Parceiros.\n' +
      '**Cuidado FinOps:** Ferramentas iPaaS enterprise (ex: MuleSoft) têm licenciamento caro por vCore/fluxo — use-as para integrações SaaS/ERP complexas, não como substituto de Kafka para Big Data de milhões de eventos!',
    historicalContext:
      'Evolução Cloud-native dos antigos ESBs On-Premises (anos 2000). A Salesforce comprou a **MuleSoft** em 2018 por $6,5B, consolidando o iPaaS como categoria central em grandes empresas.',
    howItWorks: [
      'Conectores certificados autenticam-se no Salesforce, SAP, Workday, ServiceNow ou BDs internas.',
      'Fluxos visuais + código transformam formatos (ex: XML/OData do SAP → JSON limpo).',
      'Expõem APIs governadas reutilizáveis monitorizadas centralmente.',
    ],
    comparisons: [
      {
        targetName: 'ESB Legacy & Microsserviços',
        targetConceptId: 'soa-esb-bff-ddd',
        difference: 'iPaaS é modular, elástico na Cloud e focado em conectores SaaS/ERP prontos; ESB era um servidor central monolítico; código próprio (Java/Go) é mais barato em altíssimo volume.',
        whenToUse: 'Excelente para ligar ecossistemas pesados de SaaS + ERP (Salesforce, SAP, Workday); evite usar iPaaS para streaming massivo de Big Data (use Kafka/Dataflow!).',
      },
    ],
    vendorMappings: [
      { vendorId: 'salesforce', vendorName: 'Salesforce', productName: 'MuleSoft Anypoint Platform', role: 'Líder enterprise em API-Led Connectivity e iPaaS', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Application Integration + Apigee', role: 'iPaaS serverless integrado com Apigee', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Logic Apps / Integration Services', role: 'Integração iPaaS nativa no ecossistema Microsoft', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Sincronizar automaticamente um novo contrato fechado no Salesforce CRM para criar cliente/faturação no SAP ERP e abrir onboarding no ServiceNow.',
    ],
  },
  {
    id: 'cyber-recovery-ransomware',
    name: 'Cyber Recovery, Backups Imutáveis (WORM) & Air-Gapped Vault',
    shortName: 'Cyber Recovery (WORM)',
    domainId: 'security-ai',
    submapIds: ['cybersecurity-ai', 'sa-acronyms-core'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'shield',
    tags: ['cyber recovery', 'ransomware', 'backup', 'imutavel', 'worm', 'air-gapped', '3-2-1-1-0', 'dora', 'resiliencia', 'seguranca'],
    aliases: ['WORM', 'Air-Gapped Vault', 'Immutable Backup', 'Regra 3-2-1-1-0', 'Ransomware Recovery', 'Clean Room'],
    oneLiner: 'A última linha de defesa contra Ransomware: cópias fisicamente/logicamente isoladas que NEM um administrador comprometido consegue apagar ou cifrar.',
    shortDescription:
      'Disaster Recovery (DR) normal NÃO te salva de Ransomware! Se um atacante rouba credenciais de administrador e cifra a Produção, a replicação RPO=0 cifra a região de DR em 1 segundo e o atacante apaga os backups normais! **Cyber Recovery** protege uma cópia num **Cofre Imutável (WORM — Write Once, Read Many)** com isolamento (*Air-Gap*) e validação forense numa **Clean Room**.',
    whyItExists:
      'Ataques de Ransomware modernos visam deliberadamente destruir primeiro os backups e snapshots antes de encriptar produção para forçar o pagamento de resgate. Um cofre WORM imutável garante sobrevivência garantida da organização.',
    businessAnalogy:
      'DR normal é ter uma segunda casa igual ligada por um túnel direto à primeira (se entrar um incendiário, queima as duas!). **Cyber Recovery** é guardar as escrituras originais num cofre subterrâneo com fechadura temporal (*Object Lock*) noutro país onde ninguém — nem o dono! — consegue destruir os papéis antes do prazo.',
    deepDive:
      '**Regra de Ouro 3-2-1-1-0:**\n' +
      '• **3** cópias dos dados (produção + 2 backups).\n' +
      '• **2** tipos de armazenamento/contas diferentes.\n' +
      '• **1** cópia fora do local principal (outra região).\n' +
      '• **1** cópia **Imutável (WORM / Object Lock) + Isolada (Air-Gapped)** numa conta/organização separada com autenticação independente (se o Entra ID for comprometido, o cofre continua intacto!).\n' +
      '• **0** erros verificados através de testes regulares de restauro automático e scan anti-malware numa *Clean Room*!',
    historicalContext:
      'Tornou-se prioridade de conselho de administração entre 2020–2026 após ataques devastadores a hospitais, seguradoras, municípios e retalhistas na Europa, e passou a ser pilar exigido pela **DORA** e **NIS2**.',
    howItWorks: [
      'Snapshots críticos (BDs, AD/Entra ID, código, cofres) são copiados para uma conta Vault isolada.',
      'Política WORM (Object Lock / Bucket Lock) bloqueia matematicamente qualquer `DELETE` ou alteração durante X dias (nem o Root Admin pode apagar!).',
      'Scanners de entropia/malware inspecionam os backups para encontrar o último ponto limpo antes da infeção.',
      'Em caso de ataque, restaura-se primeiro numa **Clean Room** isolada antes de reabrir produção.',
    ],
    comparisons: [
      {
        targetName: 'Disaster Recovery (HA / DR)',
        targetConceptId: 'sla-slo-rto-rpo',
        difference: 'DR protege contra *falhas físicas* (incêndio, corte de fibra, falha Cloud) com replicação imediata; Cyber Recovery protege contra *ataque malicioso lógico/Ransomware* através de imutabilidade e isolamento.',
        whenToUse: 'Obrigatório em TODA organização crítica (banca, saúde, retalho, setor público) — DR e Cyber Recovery complementam-se!',
      },
    ],
    vendorMappings: [
      { vendorId: 'aws', vendorName: 'AWS / GCP / Azure', productName: 'AWS Backup Vault Lock / GCS Bucket Lock / Azure Immutable', role: 'Armazenamento WORM imutável certificado para compliance', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'ibm', vendorName: 'Dell / Rubrik / Cohesity', productName: 'Cyber Recovery Vault / Rubrik Zero Trust Data Security', role: 'Cofres Air-Gapped empresariais com deteção de ransomware', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Instituição atacada por ransomware consegue recuperar o Core e Active Directory a partir do cofre imutável Air-Gapped sem pagar resgate.',
    ],
    keyTakeaway: 'Replicação em tempo real (DR) replica ransomware em 1 segundo! Só backups imutáveis (WORM) + conta Air-Gapped garantem sobrevivência.',
  },
  {
    id: 'pki-certificates-workload-id',
    name: 'PKI, Certificados TLS & Identidade de Máquinas (Workload Identity / SPIFFE)',
    shortName: 'PKI & Certificados',
    domainId: 'security-ai',
    submapIds: ['cybersecurity-ai'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'key',
    tags: ['pki', 'certificados', 'x509', 'tls', 'mtls', 'workload identity', 'spiffe', 'cert-manager', 'rotacao', 'seguranca'],
    aliases: ['PKI', 'CA', 'Certificate Authority', 'X.509', 'cert-manager', 'SPIFFE', 'Workload Identity', 'ACME'],
    oneLiner: 'A infraestrutura de confiança criptográfica que emite e renova automaticamente certificados digitais (TLS/mTLS) e identidades de máquinas — evitando quedas por certificados expirados.',
    shortDescription:
      'Todo site HTTPS, API Open Banking (mTLS) e microsserviço precisa de **Certificados Digitais (X.509)** emitidos por uma **PKI (Public Key Infrastructure / Autoridade Certificadora)**. Em arquiteturas modernas, a emissão e renovação são **100% automatizadas** (ACME / cert-manager / SPIFFE) com validade curta, eliminando paragens embaraçosas causadas por certificados esquecidos numa folha Excel!',
    whyItExists:
      'Uma das causas mais frequentes de grandes paragens de IT em bancos, telcos e até gigantes tecnológicos é um **certificado TLS expirado** que ninguém renovou a tempo — e o mercado caminha rapidamente para validades cada vez mais curtas (de 1 ano para 47–90 dias, ou até 1 hora em mTLS interno!).',
    businessAnalogy:
      'A **PKI / Autoridade Certificadora** é o Instituto dos Registos e do Notariado que emite cartões de cidadão verificáveis para todos os servidores e apps. A automação (`cert-manager`/SPIFFE) renova automaticamente o cartão antes de caducar sem ninguém ir à fila!',
    deepDive:
      'Dois mundos complementares:\n' +
      '• **Certificados Públicos (HTTPS Externo):** Emitidos por CAs públicas (DigiCert, Let\'s Encrypt, Google Trust Services) e renovados automaticamente via protocolo **ACME** no Load Balancer/CDN.\n' +
      '• **PKI Privada & Workload Identity (Interno / mTLS / Open Banking):** Emissão automática de identidades criptográficas de curta duração (**SPIFFE/SPIRE**, **Google CAS**, **AWS Private CA**, **HashiCorp Vault PKI**) para Pods Kubernetes e serviços — substituindo API Keys fixas eternas!',
    historicalContext:
      'A PKI X.509 nasceu nos anos 1980-90; a **Let\'s Encrypt (2015)** revolucionou a Internet ao automatizar certificados gratuitos (ACME), e hoje o padrão **SPIFFE (CNCF)** padroniza identidades criptográficas efémeras em Multi-Cloud.',
    howItWorks: [
      'CA Raiz (Root CA) offline assina CAs Intermédias operacionais.',
      'Agentes automáticos (cert-manager / Istio / Cloud Load Balancer) pedem e renovam certificados semanas antes da expiração.',
      'Workload Identity permite a um Pod no GKE/AKS/EKS aceder a BDs e Cofres sem nenhuma chave fixa gravada em disco.',
    ],
    comparisons: [
      {
        targetName: 'Cofres de Segredos (Vault / KMS)',
        targetConceptId: 'secrets-kms-vault',
        difference: 'O Cofre guarda passwords e chaves mestras; a PKI emite e renova dinamicamente certificados X.509 assinados que provam identidade de servidores e máquinas.',
        whenToUse: 'Regra absoluta: ZERO renovação manual de certificados em folhas Excel — automatize 100% com ACME / cert-manager / Managed Certificates.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud / AWS / Azure', productName: 'Certificate Authority Service / ACM / Key Vault', role: 'PKI gerida e renovação automática de certificados TLS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'kubernetes', vendorName: 'CNCF', productName: 'cert-manager & SPIFFE / SPIRE', role: 'Automação de certificados X.509 e identidades de máquinas em K8s', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Renovação automática a cada 24 horas de certificados mTLS entre 150 microsserviços e gestão centralizada de certificados eIDAS PSD2 para Open Banking.',
    ],
  },
];
