import type { Concept } from '../types/schema';

/**
 * Expansão dos 5 Pilares Críticos de IT:
 * 1. Engenharia de Software & Arquitetura de Aplicações (5)
 * 2. Redes Corporativas & Conectividade Híbrida (4)
 * 3. FinOps, Licenciamento & Economia Cloud (3)
 * 4. Resiliência, Confiabilidade & SRE (4)
 * 5. IA Moderna em Produção / LLMOps (4)
 */
export const CONCEPTS_EXPANSION_FIVE_PILLARS: Concept[] = [
  // ============== 1. SOFTWARE ENGINEERING & ARQUITETURA DE APLICAÇÕES ==============
  {
    id: 'monolith-vs-microservices',
    name: 'Monólito Modular vs Microsserviços',
    shortName: 'Monólito vs Microsserviços',
    domainId: 'software-mobile',
    submapIds: ['software-architecture-deep', 'macro-it'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'boxes',
    tags: ['monolito', 'modular', 'microsservicos', 'arquitetura', 'ddd', 'bounded context', 'escalabilidade'],
    aliases: ['Modular Monolith', 'Microservices', 'Distributed Monolith', 'Lei de Conway'],
    oneLiner: 'Quando manter tudo num único bloco bem organizado (Monólito Modular) vs quando partir em dezenas de serviços independentes (Microsserviços).',
    shortDescription:
      'Um **Monólito Modular** corre num único processo/deploy mas com módulos internos estritamente isolados por domínio. **Microsserviços** separam cada domínio num serviço e base de dados independentes, comunicando por rede — trazem escala independente por equipa, mas multiplicam a complexidade operacional (latência de rede, Sagas, observabilidade distribuída).',
    whyItExists:
      'Durante anos, dezenas de empresas partiram cedo demais para microsserviços sem maturidade DevOps e criaram "Monólitos Distribuídos" (o pior dos dois mundos: tudo acoplado E lento por passar na rede). O Monólito Modular é hoje o ponto de partida recomendado por arquitetos seniores.',
    businessAnalogy:
      'Um **Monólito Modular** é um restaurante grande com cozinha dividida em estações bem organizadas (peixe, carne, pastelaria) sob o mesmo teto. **Microsserviços** é ter 5 restaurantes separados em edifícios diferentes a trocar pratos por motoboys — só compensa quando o volume e o número de equipas já não cabem no mesmo prédio.',
    deepDive:
      'Regra de ouro de decisão (Martin Fowler / Sam Newman):\n' +
      '• **Começa por Monólito Modular** se tens < 3–4 equipas, domínio ainda em evolução ou não tens plataforma Kubernetes + Observabilidade madura.\n' +
      '• **Extrai um Microsserviço** apenas quando um módulo específico precisa de: (1) escalar 20× mais que o resto (ex: motor de pagamentos), (2) ciclo de deploy diário independente, (3) stack tecnológico diferente (ex: Python para IA vs Java no Core), ou (4) isolamento de segurança/PCI-DSS.\n' +
      '• **Lei de Conway:** A arquitetura do software acaba sempre por espelhar a estrutura de comunicação das equipas da empresa.',
    historicalContext:
      'Popularizado após a vaga de microsserviços (Netflix/Amazon, 2012–2019), a indústria reequilibrou-se nos anos 2020 com o regresso consciente ao "Monolith First" e Monólito Modular.',
    howItWorks: [
      'Define fronteiras claras de domínio (Bounded Contexts de DDD) no código e na base de dados.',
      'Mantém deploys simples e transações ACID locais enquanto o sistema amadurece.',
      'Quando um domínio atinge gargalo de equipa ou escala, extrai esse módulo para serviço independente (Strangler Fig).',
    ],
    comparisons: [
      {
        targetName: 'SOA, ESB, BFF & DDD',
        targetConceptId: 'soa-esb-bff-ddd',
        difference: 'DDD define ONDE cortar o domínio; Monólito Modular vs Microsserviços define SE esse corte é em memória (mesmo processo) ou por rede (serviços separados).',
        whenToUse: 'Sempre que desenhares um novo sistema ou avaliares modernizar um legacy.',
      },
    ],
    vendorMappings: [
      { vendorId: 'java', vendorName: 'Spring / .NET', productName: 'Spring Modulith / .NET Modular', role: 'Verificação automática de fronteiras entre módulos', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'kubernetes', vendorName: 'CNCF', productName: 'Kubernetes + Service Mesh', role: 'Infraestrutura para microsserviços à escala', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'A Shopify e a Basecamp operam plataformas globais massivas sobre Monólitos Modulares extremamente disciplinados; a Amazon e a Netflix usam microsserviços porque têm milhares de engenheiros em equipas autónomas.',
    ],
    keyTakeaway: 'Microsserviços são uma solução organizacional (para dezenas de equipas), não um prémio de arquitetura — se não consegues estruturar um monólito modular, microsserviços só vão distribuir o caos.',
  },
  {
    id: 'clean-hexagonal-arch',
    name: 'Arquitetura Hexagonal & Clean Architecture (Ports & Adapters)',
    shortName: 'Hexagonal / Clean Arch',
    domainId: 'software-mobile',
    submapIds: ['software-architecture-deep'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'layers',
    tags: ['hexagonal', 'clean architecture', 'ports and adapters', 'ddd', 'desacoplamento', 'testabilidade'],
    aliases: ['Ports & Adapters', 'Onion Architecture', 'Clean Architecture', 'Inversão de Dependência'],
    oneLiner: 'Proteger o coração das regras de negócio no centro da aplicação para que trocar de base de dados, API ou fornecedor nunca obrigue a reescrever o negócio.',
    shortDescription:
      'Na **Arquitetura Hexagonal (Ports & Adapters)**, as regras de negócio (Domínio) vivem no centro e NÃO importam bibliotecas de Oracle, Kafka ou HTTP. Tudo o que é externo liga-se através de interfaces (*Ports*) implementadas por adaptadores substituíveis (*Adapters*).',
    whyItExists:
      'Em software tradicional em camadas rígidas, o código de negócio fica misturado com SQL de Oracle e classes de um framework antigo. Quando a empresa quer migrar para PostgreSQL ou Cloud, tem de reescrever tudo do zero.',
    businessAnalogy:
      'É como as fichas elétricas com adaptadores de viagem: o teu computador (regra de negócio) funciona exatamente igual em Portugal, EUA ou Japão — só trocas o pequeno adaptador na ponta da tomada (Base de Dados, Kafka, REST).',
    deepDive:
      'Estrutura concêntrica:\n' +
      '• **Núcleo (Domínio):** Entidades e regras puras (ex: cálculo de juros, regras de aprovação de crédito) — 100% testáveis em milissegundos sem BD nem rede.\n' +
      '• **Portas (Ports):** Contratos/interfaces que o negócio define (ex: `RepositorioContas`, `GatewayPagamentos`).\n' +
      '• **Adaptadores (Adapters):** Implementações concretas na borda exterior (Controller REST, Consumidor Kafka, Adaptador PostgreSQL ou Oracle).',
    historicalContext:
      'Alistair Cockburn formulou a Arquitetura Hexagonal em 2005; Robert C. Martin ("Uncle Bob") consolidou princípios equivalentes como *Clean Architecture* em 2012.',
    howItWorks: [
      'Pedido chega a um Adaptador de Entrada (ex: API REST ou Evento Kafka).',
      'O Adaptador traduz o pedido e chama um Caso de Uso no Domínio através de uma Porta.',
      'O Domínio executa as regras puras e grava/notifica através de uma Porta de Saída (implementada pelo Adaptador de BD ou MQ).',
    ],
    comparisons: [
      {
        targetName: 'Backend & Servidores de Aplicação',
        targetConceptId: 'backend-languages',
        difference: 'Backend é onde o código corre; Hexagonal/Clean é a forma como organizas o código lá dentro para durar 10+ anos sem ficar preso a vendors.',
        whenToUse: 'Em sistemas críticos de negócio (core bancário, seguros, faturação) com vida útil longa; evitar burocracia excessiva em CRUDs simples.',
      },
    ],
    vendorMappings: [
      { vendorId: 'java', vendorName: 'Padrão de Engenharia', productName: 'Java / TypeScript / Go / C#', role: 'Aplicável em qualquer linguagem orientada a objetos ou funcional', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Um banco migrou o adaptador de persistência de Oracle para PostgreSQL trocando apenas a camada de Adapter, mantendo intactos 100% dos testes unitários de cálculo de crédito.',
    ],
    keyTakeaway: 'A base de dados, o framework web e a fila de mensagens são detalhes substituíveis — o que vale dinheiro na empresa são as regras de negócio isoladas no centro.',
  },
  {
    id: 'cqrs-event-sourcing',
    name: 'CQRS & Event Sourcing',
    shortName: 'CQRS & Event Sourcing',
    domainId: 'software-mobile',
    submapIds: ['software-architecture-deep', 'databases-tree'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'git-branch',
    tags: ['cqrs', 'event sourcing', 'read model', 'write model', 'auditoria', 'ledger', 'banca'],
    aliases: ['Command Query Responsibility Segregation', 'Event Store', 'Projeções', 'Audit Trail'],
    oneLiner: 'Separar o modelo de escrita do modelo de leitura (CQRS) e guardar cada facto imutável em vez de apenas o saldo final (Event Sourcing).',
    shortDescription:
      '**CQRS** separa comandos que alteram dados (escritas transacionais rigorosas) de consultas de leitura (vistas pré-calculadas ultrarrápidas). **Event Sourcing** guarda a sequência imutável de todos os eventos ocorridos (ex: +100 €, -30 €, +50 €) em vez de sobrescrever apenas o número final (120 €).',
    whyItExists:
      'Numa base de dados normal, um `UPDATE` apaga o passado. Em banca, contabilidade, bolsas ou sistemas de altíssimo tráfego, precisas de auditoria histórica perfeita (saber o estado exato num segundo qualquer do passado) e leituras 100× mais frequentes que escritas.',
    businessAnalogy:
      'O teu **extrato bancário** É Event Sourcing: o banco nunca guarda só um número "Saldo: 500 €" apagando o resto — guarda cada débito e crédito imutável (e se houver erro, faz um movimento de estorno, nunca apaga a linha!).',
    deepDive:
      'Atenção — podem (e muitas vezes devem) ser usados separadamente:\n' +
      '• **CQRS sozinho:** Muito comum! Escreves num PostgreSQL normalizado e projetas vistas de leitura otimizadas em Elasticsearch, Redis ou MongoDB (ODL).\n' +
      '• **Event Sourcing:** Excelente para ledgers financeiros, carteiras digitais e auditoria regulatória; traz complexidade extra em versionamento de esquemas de eventos e *Eventual Consistency* nas leituras.',
    historicalContext:
      'CQRS foi nomeado por Greg Young (2010) a partir do princípio CQS de Bertrand Meyer; Event Sourcing ganhou força com sistemas financeiros e arquiteturas orientadas a eventos.',
    howItWorks: [
      'Comando (ex: Transferir 50 €) é validado no modelo de escrita.',
      'Em vez de sobrescrever uma linha, grava-se o evento imutável `TransferenciaEfetuada` no Event Store.',
      'Projetores assíncronos atualizam vistas de leitura (App Mobile, Dashboards, Pesquisa) em milissegundos.',
    ],
    comparisons: [
      {
        targetName: 'CDC (Change Data Capture)',
        targetConceptId: 'cdc',
        difference: 'CDC extrai alterações *à posteriori* de uma BD tradicional que sobrescreve linhas; Event Sourcing nasce de raiz com eventos de negócio como fonte de verdade.',
        whenToUse: 'Usa CQRS quando leituras e escritas têm padrões muito diferentes; usa Event Sourcing em ledgers financeiros ou auditoria temporal obrigatória.',
      },
    ],
    vendorMappings: [
      { vendorId: 'kafka', vendorName: 'Event Stores', productName: 'EventStoreDB / Axon / Kafka + Postgres', role: 'Armazenamento imutável de eventos e projeções CQRS', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'O Core de uma carteira digital guarda cada depósito, compra e estorno como eventos imutáveis, permitindo reconstruir o saldo exato de qualquer cliente às 14:32 de há 3 anos.',
    ],
    keyTakeaway: 'CQRS resolve escala de leitura/escrita; Event Sourcing dá-te uma máquina do tempo auditável — mas não o uses em CRUDs simples onde uma tabela relacional chega.',
  },
  {
    id: 'web-rendering-ssr-csr',
    name: 'Renderização Web (CSR, SSR, SSG, Edge) & Tempo Real (WebSockets / SSE)',
    shortName: 'SSR/CSR & WebSockets',
    domainId: 'software-mobile',
    submapIds: ['software-architecture-deep', 'apps-mobile-stores'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'globe',
    tags: ['ssr', 'csr', 'ssg', 'edge', 'websockets', 'sse', 'frontend', 'seo', 'performance'],
    aliases: ['Server-Side Rendering', 'Client-Side Rendering', 'Static Site Generation', 'Server-Sent Events'],
    oneLiner: 'Onde o HTML da página é montado (no browser vs no servidor vs na Edge) e como o servidor empurra dados em tempo real sem o cliente recarregar.',
    shortDescription:
      'Em **CSR (SPA)** o browser descarrega JavaScript e desenha a página localmente (ótimo para dashboards e apps autenticadas). Em **SSR/SSG** o servidor ou CDN entrega HTML já pronto (essencial para SEO e velocidade inicial). Para atualizações ao vivo (cotações, chat, streaming de LLMs), usam-se **WebSockets** (bidirecional) ou **SSE** (unidirecional HTTP).',
    whyItExists:
      'Escolher o modelo errado custa caro: um site de e-commerce em CSR puro perde tráfego no Google (SEO) e demora a abrir em 4G; um chat construído com HTTP polling clássico derrete os servidores.',
    businessAnalogy:
      '**SSR** é receber um prato já empratado da cozinha (pronto a comer no segundo em que chega à mesa). **CSR** é receber uma caixa IKEA com peças para montar em casa — demora um pouco a montar no início, mas depois é super fluido mudar de divisão.',
    deepDive:
      'Guia rápido de escolha:\n' +
      '• **SSG (Estático na CDN):** Blogs, documentação, páginas institucionais — latência mínima e custo quase zero.\n' +
      '• **SSR (Servidor / Edge):** E-commerce, páginas públicas dinâmicas que precisam de SEO e conteúdo personalizado.\n' +
      '• **CSR (SPA — React/Vite):** Backoffices, homebanking autenticado, ferramentas ricas interativas (como o MindAtlas!).\n' +
      '• **SSE (Server-Sent Events):** Streaming de texto de ChatGPT/LLMs, cotações de bolsa, notificações (simples sobre HTTP).\n' +
      '• **WebSockets:** Chat bidirecional, jogos, edição colaborativa em tempo real.',
    historicalContext:
      'A web evoluiu de SSR puro (PHP/JSP nos anos 2000) para SPAs/CSR (React/Angular em 2013+) e hoje converge para arquiteturas híbridas (Next.js, Remix, Edge SSR).',
    howItWorks: [
      'Browser pede URL → CDN/Servidor decide se entrega HTML pré-gerado (SSR/SSG) ou shell JS (CSR).',
      'Após carregamento, o cliente abre canal SSE ou WebSocket quando precisa de atualizações contínuas do servidor.',
    ],
    comparisons: [
      {
        targetName: 'Frontend Web (SPA / UI)',
        targetConceptId: 'frontend-web',
        difference: 'Frontend é a camada visual completa; SSR/CSR/SSE/WebSockets são as estratégias técnicas de entrega e atualização de dados dessa interface.',
        whenToUse: 'Sempre que desenhares um portal público (SEO) vs app autenticada ou funcionalidades em tempo real.',
      },
    ],
    vendorMappings: [
      { vendorId: 'cloudflare', vendorName: 'Edge & Frameworks', productName: 'Next.js / Vite / Cloudflare Workers', role: 'Renderização híbrida SSR, SSG e Edge', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Todos os assistentes de IA (ChatGPT, Gemini) usam **SSE (Server-Sent Events)** para fazer streaming token-a-token em tempo real sobre HTTP normal sem a complexidade de WebSockets.',
    ],
    keyTakeaway: 'Usa SSR/SSG onde o SEO e o primeiro segundo importam; CSR em apps ricas autenticadas; SSE para streaming do servidor para o cliente e WebSockets só quando precisares de conversa bidirecional intensa.',
  },
  {
    id: 'browser-security-cors-cookies',
    name: 'Segurança no Browser (CORS, Cookies HttpOnly, Sessions vs JWT)',
    shortName: 'CORS, Cookies & Sessões',
    domainId: 'software-mobile',
    submapIds: ['software-architecture-deep', 'security-zero-trust'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'lock',
    tags: ['cors', 'cookies', 'httponly', 'samesite', 'xss', 'csrf', 'localstorage', 'jwt', 'browser'],
    aliases: ['Cross-Origin Resource Sharing', 'Same-Origin Policy', 'HttpOnly Cookie', 'XSS', 'CSRF'],
    oneLiner: 'As regras do browser que impedem sites maliciosos de roubar a tua sessão bancária — e porque guardar tokens em localStorage é um erro clássico.',
    shortDescription:
      'O browser aplica a **Same-Origin Policy** para impedir que um site malicioso leia dados do teu homebanking aberto noutro separador. **CORS** é a lista explícita de domínios autorizados pelo servidor a chamar a sua API. **Cookies `HttpOnly + Secure + SameSite`** protegem sessões contra roubo por scripts (XSS).',
    whyItExists:
      'Erros de CORS e má gestão de tokens no browser são responsáveis por falhas críticas de segurança (roubo de sessão via XSS) e por horas perdidas em projetos quando o frontend não consegue chamar uma API.',
    businessAnalogy:
      'Um **Cookie `HttpOnly`** é como uma pulseira de hotel VIP fechada com cadeado que o segurança (browser) mostra automaticamente à entrada, mas que nem sequer o teu próprio bolso (JavaScript) consegue tirar para emprestar a estranhos.',
    deepDive:
      'Decisões essenciais para Solution Architects:\n' +
      '• **CORS não é firewall de servidor** — é uma proteção executada pelo *browser*! Ferramentas como curl/Postman ignoram CORS.\n' +
      '• **Nunca ponhas Access Tokens/JWT sensíveis em `localStorage`** em apps financeiras: qualquer script XSS consegue lê-los. Prefere padrão **BFF (Backend-for-Frontend)** com Cookie `HttpOnly; Secure; SameSite=Lax/Strict`.\n' +
      '• **Preflight `OPTIONS`:** Antes de pedidos `POST/PUT` cross-origin com headers customizados, o browser envia um pedido `OPTIONS` a perguntar ao servidor se permite.',
    historicalContext:
      'Introduzido pela W3C/WHATWG para equilibrar a abertura das APIs web modernas com a proteção rigorosa da Same-Origin Policy dos anos 90.',
    howItWorks: [
      'Browser em `app.banco.pt` tenta chamar `api.banco.pt`.',
      'Browser envia pedido preflight `OPTIONS` com header `Origin: https://app.banco.pt`.',
      'API Gateway devolve `Access-Control-Allow-Origin: https://app.banco.pt` (nunca `*` com credenciais!).',
      'Browser envia o pedido real acompanhado do Cookie `HttpOnly` seguro.',
    ],
    comparisons: [
      {
        targetName: 'SSO, OAuth2, OIDC, SAML & JWT',
        targetConceptId: 'sso-saml-jwt-mfa',
        difference: 'OAuth2/OIDC emitem o token de identidade; CORS e Cookies `HttpOnly` definem como o browser guarda e envia esse token sem ser roubado.',
        whenToUse: 'Obrigatório rever em qualquer arquitetura web/SPA ou revisão de segurança (pentest).',
      },
    ],
    vendorMappings: [
      { vendorId: 'cloudflare', vendorName: 'API Gateways / WAF', productName: 'Cloudflare / Apigee / Kong / BFF', role: 'Políticas CORS, CSP e gestão de cookies seguros', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Na banca europeia, o padrão OAuth2 for Browser-Based Apps recomenda o padrão BFF com cookies `HttpOnly` para que nenhum token OAuth fique exposto no JavaScript do browser.',
    ],
    keyTakeaway: 'CORS protege o utilizador no browser (nunca uses `Access-Control-Allow-Origin: *` com credenciais) e tokens sensíveis em banca pertencem a Cookies `HttpOnly` via BFF, nunca ao `localStorage`.',
  },

  // ============== 2. REDES CORPORATIVAS & CONECTIVIDADE HÍBRIDA ==============
  {
    id: 'privatelink-psc',
    name: 'PrivateLink / Private Service Connect (Tráfego 100% Privado)',
    shortName: 'PrivateLink / PSC',
    domainId: 'networking',
    submapIds: ['sre-resilience-finops', 'networking-protocols', 'cloud-onprem'],
    level: 'Intermédio',
    paradigm: 'Cloud',
    icon: 'lock',
    tags: ['privatelink', 'psc', 'private endpoint', 'rede privada', 'aws', 'gcp', 'azure', 'seguranca'],
    aliases: ['AWS PrivateLink', 'GCP Private Service Connect', 'Azure Private Link', 'VPC Endpoint'],
    oneLiner: 'Ligar a tua VPC a bases de dados, SaaS ou parceiros dentro da rede privada da Cloud sem o tráfego NUNCA tocar na Internet pública.',
    shortDescription:
      'Tradicionalmente, aceder a um bucket S3/GCS, Snowflake ou API de um parceiro saía por um NAT Gateway para a Internet pública (lento, caro e exposto). **PrivateLink (AWS/Azure) / Private Service Connect (GCP)** projeta um IP privado diretamente dentro da tua VPC ligado pelo backbone de fibra privado da Cloud.',
    whyItExists:
      'Reguladores bancários (DORA/EBA) proíbem frequentemente dados de clientes de atravessarem a Internet pública, e sair por NAT Gateways custa fortunas em tráfego de rede.',
    businessAnalogy:
      'Em vez de saíres do teu banco pela rua pública para entregar malotes de dinheiro no edifício do lado (mesmo com carro blindado), constróis um **túnel subterrâneo privado** que liga diretamente os cofres dos dois edifícios.',
    deepDive:
      'Vantagens decisivas:\n' +
      '• **Segurança Zero Exposição:** Nem sequer precisas de IPs públicos ou Internet Gateway nas subnets privadas.\n' +
      '• **Sem conflito de IPs (CIDR):** Ao contrário de VPC Peering, PrivateLink funciona mesmo que o produtor e o consumidor tenham gamas de IPs sobrepostas!\n' +
      '• **Poupança brutal:** Elimina custos de NAT Gateway e tráfego de saída para a Internet pública.',
    historicalContext:
      'Lançado pela AWS em 2017 e rapidamente adotado pela Azure (Private Link) e Google Cloud (Private Service Connect — PSC) como padrão de ouro de rede empresarial.',
    howItWorks: [
      'O fornecedor (ex: BigQuery, Snowflake, ou outra conta da empresa) expõe um serviço privado.',
      'A tua VPC cria um Endpoint com um IP interno (ex: `10.20.1.55`).',
      'As tuas apps ligam-se a esse IP privado e o tráfego viaja exclusivamente na fibra privada do hyperscaler.',
    ],
    comparisons: [
      {
        targetName: 'VPN & Interconnect (Direct Connect)',
        targetConceptId: 'vpn-interconnect',
        difference: 'VPN/Interconnect ligam o teu Data Center On-Prem à Cloud; PrivateLink/PSC ligam a tua VPC a serviços PaaS/SaaS e outras VPCs sem passar na Internet.',
        whenToUse: 'Obrigatório por defeito em qualquer Landing Zone bancária ou corporativa na Cloud.',
      },
    ],
    vendorMappings: [
      { vendorId: 'aws', vendorName: 'AWS', productName: 'AWS PrivateLink / VPC Endpoints', role: 'Acesso privado a serviços AWS e SaaS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Private Service Connect (PSC)', role: 'Conectividade privada sem conflito de IPs', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Private Link / Private Endpoint', role: 'Projeção privada de PaaS na VNet', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Um banco liga a sua rede On-Prem via Cloud Interconnect à VPC e daí via Private Service Connect ao BigQuery e Vertex AI — zero pacotes passam na Internet pública.',
    ],
    keyTakeaway: 'PrivateLink / PSC é a forma moderna, segura e barata de consumir serviços Cloud e SaaS sem abrir a porta à Internet pública nem sofrer com conflitos de IPs.',
  },
  {
    id: 'proxy-forward-vs-reverse',
    name: 'Forward Proxy vs Reverse Proxy (NGINX, Envoy, Squid)',
    shortName: 'Forward vs Reverse Proxy',
    domainId: 'networking',
    submapIds: ['sre-resilience-finops', 'networking-protocols'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'network',
    tags: ['proxy', 'forward proxy', 'reverse proxy', 'nginx', 'envoy', 'egress', 'ingress', 'rede'],
    aliases: ['Proxy de Saída', 'Proxy Inverso', 'NGINX', 'Envoy', 'Squid', 'Egress Proxy'],
    oneLiner: 'A diferença que confunde quase toda a gente: Forward Proxy protege/filtra quem SAI da tua rede; Reverse Proxy protege/recebe quem ENTRA nos teus servidores.',
    shortDescription:
      'Um **Forward Proxy** senta-se à frente dos *clientes/funcionários* (saída): controla que sites ou APIs externas podem aceder e esconde os IPs internos. Um **Reverse Proxy** senta-se à frente dos *servidores* (entrada): termina TLS, faz cache, compressão e encaminha pedidos para os backends certos.',
    whyItExists:
      'Num banco, nenhum servidor interno tem acesso livre à Internet — tudo sai por um **Forward/Egress Proxy** auditado. E nenhum utilizador externo fala diretamente com um servidor de aplicação — entra sempre por um **Reverse Proxy**.',
    businessAnalogy:
      '**Forward Proxy** é o assistente pessoal que faz compras em teu nome para que a loja não saiba quem és (e garante que só compras em lojas aprovadas). **Reverse Proxy** é a rececionista de um prédio de escritórios que recebe os visitantes à porta e os encaminha para o gabinete certo.',
    deepDive:
      'Onde aparecem na arquitetura real:\n' +
      '• **Forward Proxy (Saída / Egress):** Squid, Zscaler, Cloud Secure Web Proxy — filtram URLs permitidos (allowlist), inspecionam TLS de saída e impedem exfiltração de dados.\n' +
      '• **Reverse Proxy (Entrada / Ingress):** NGINX, Envoy, HAProxy, Cloudflare — terminação HTTPS, balanceamento de carga, caching e ocultação da topologia interna.\n' +
      '• **Nota:** Um API Gateway e um Load Balancer L7 são, na prática, Reverse Proxies super vitaminados!',
    historicalContext:
      'Nascidos nos anos 90 (CERN httpd / Squid) para poupar largura de banda com cache, tornaram-se peças centrais de segurança de perímetro e arquiteturas Cloud-Native.',
    howItWorks: [
      'Saída (Forward): Servidor interno envia pedido externo → Proxy valida se o domínio está na allowlist → envia para fora.',
      'Entrada (Reverse): Cliente na Internet liga-se ao Reverse Proxy → Proxy termina TLS e encaminha internamente para o contentor saudável.',
    ],
    comparisons: [
      {
        targetName: 'Load Balancer',
        targetConceptId: 'load-balancer',
        difference: 'Todo Load Balancer L7 atua como Reverse Proxy, mas um Reverse Proxy também pode existir à frente de um único servidor para TLS, cache e segurança.',
        whenToUse: 'Forward Proxy para controlar saídas (egress) em ambientes regulados; Reverse Proxy à entrada de qualquer aplicação web/API.',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'Open Source', productName: 'NGINX / Envoy / HAProxy', role: 'Reverse Proxy de altíssimo desempenho', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'cloudflare', vendorName: 'Segurança Egress', productName: 'Zscaler / Squid / GCP Secure Web Proxy', role: 'Forward Proxy corporativo com inspeção', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Quando um contentor num banco precisa de chamar a API do Stripe ou da Autoridade Tributária, o pedido passa obrigatoriamente por um Forward Proxy com lista branca de domínios.',
    ],
    keyTakeaway: 'Memoriza assim: Forward Proxy protege o CLIENTE (saída); Reverse Proxy protege o SERVIDOR (entrada).',
  },
  {
    id: 'bgp-anycast-routing',
    name: 'BGP & Anycast (Como a Internet e Redes Híbridas Encontram o Caminho)',
    shortName: 'BGP & Anycast',
    domainId: 'networking',
    submapIds: ['sre-resilience-finops', 'networking-protocols'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'globe',
    tags: ['bgp', 'anycast', 'roteamento', 'internet', 'interconnect', 'failover', 'cdn', 'rede'],
    aliases: ['Border Gateway Protocol', 'Anycast IP', 'Autonomous System (AS)', 'Dynamic Routing'],
    oneLiner: 'O "GPS global" da Internet (BGP) que anuncia rotas entre redes e permite que o mesmo IP responda no ponto mais próximo do utilizador (Anycast).',
    shortDescription:
      '**BGP (Border Gateway Protocol)** é o protocolo que permite a operadores, Cloud providers e Data Centers anunciarem uns aos outros "quais IPs moram aqui" e redirecionarem tráfego automaticamente se um cabo de fibra cortar. **Anycast** usa BGP para anunciar o *mesmo endereço IP* em dezenas de cidades: cada utilizador é automaticamente guiado para o ponto mais próximo.',
    whyItExists:
      'Sem BGP, a Internet não seria resiliente a falhas de cabos submarinos e ligações híbridas On-Prem ↔ Cloud (Direct Connect / Interconnect) exigiriam manutenção manual constante de rotas.',
    businessAnalogy:
      '**BGP** é o Waze das autoestradas da Internet: os nós comunicam continuamente quais estradas estão abertas ou cortadas. **Anycast** é o número `112`: marcas sempre o mesmo número em qualquer cidade do país, mas a chamada cai automaticamente na central mais perto de ti.',
    deepDive:
      'Porque um Solution Architect precisa de saber isto:\n' +
      '• **Cloud Interconnect / Direct Connect usa BGP:** Quando ligas o Data Center do banco à GCP/AWS com 2 ligações redundantes, é o BGP que deteta em segundos que a Fibra A caiu e desvia todo o tráfego para a Fibra B.\n' +
      '• **Anycast Global Load Balancing:** Cloudflare (`1.1.1.1`) e Google Cloud Global Load Balancer dão-te UM único IP global — um cliente em Lisboa entra em Lisboa/Madrid, um cliente em Tóquio entra em Tóquio, sem depender de TTL de DNS!',
    historicalContext:
      'BGP foi desenhado em 1989 (originalmente rascunhado em "três guardanapos") e continua a ser a espinha dorsal invisível de toda a Internet mundial.',
    howItWorks: [
      'Cada grande rede (AS) anuncia os seus blocos de IPs aos vizinhos via sessões BGP.',
      'Se uma ligação física ou Data Center falha, o anúncio BGP desaparece e os routers recalculam a rota alternativa em segundos.',
      'Com Anycast, múltiplos PoPs anunciam o mesmo IP; o BGP escolhe automaticamente o salto mais curto para cada utilizador.',
    ],
    comparisons: [
      {
        targetName: 'DNS (Sistema de Nomes)',
        targetConceptId: 'dns',
        difference: 'DNS traduz nome para IP (e fica em cache minutos); Anycast + BGP roteia o *mesmo IP* ao nível da rede em segundos, ideal para failover global e absorção de DDoS.',
        whenToUse: 'Em arquiteturas globais multi-região (CDNs, Global LB) e obrigatoriamente em ligações privadas On-Prem ↔ Cloud.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Cloud Networking', productName: 'Cloud Router (BGP) / Global Anycast LB', role: 'Roteamento dinâmico híbrido e IP único global', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'cloudflare', vendorName: 'Edge', productName: 'Cloudflare Anycast Network', role: 'Absorção de DDoS e baixa latência em 300+ cidades', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'O grande apagão do Facebook em 2021 aconteceu porque uma configuração errada retirou os seus anúncios BGP — durante horas, a Internet literalmente "esqueceu" o caminho para chegar aos servidores deles.',
    ],
    keyTakeaway: 'BGP é o protocolo de failover automático da Internet e das ligações Cloud híbridas; Anycast permite ter um único IP global que responde sempre na cidade mais próxima.',
  },
  {
    id: 'mtls-service-discovery',
    name: 'mTLS & Service Discovery (Confiança Mútua Entre Serviços)',
    shortName: 'mTLS & Service Discovery',
    domainId: 'networking',
    submapIds: ['sre-resilience-finops', 'security-zero-trust', 'eip-integration'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'shield',
    tags: ['mtls', 'tls mutuo', 'certificados', 'service discovery', 'zero trust', 'open banking', 'istio'],
    aliases: ['Mutual TLS', 'Two-Way TLS', 'Consul', 'CoreDNS', 'Workload Identity'],
    oneLiner: 'TLS normal só prova quem é o servidor; mTLS exige cartão de cidadão criptográfico aos DOIS lados (cliente e servidor) antes de trocar 1 byte.',
    shortDescription:
      'No HTTPS normal (TLS), o servidor apresenta certificado ao cliente, mas o cliente é anónimo na camada TLS. No **mTLS (Mutual TLS)**, *ambos* trocam e validam certificados X.509 assinados por uma CA de confiança — garantindo identidade criptográfica forte máquina-a-máquina. **Service Discovery** resolve automaticamente os IPs dinâmicos dos contentores que nascem e morrem.',
    whyItExists:
      'Em ambientes Zero Trust, Open Banking (PSD2) e clusters Kubernetes onde contentores mudam de IP a cada minuto, não podes confiar em firewalls por IP nem em senhas fixas.',
    businessAnalogy:
      'TLS normal é entrares num banco e veres o crachá do funcionário, mas ele não ver o teu. **mTLS** é uma entrega de valores onde tanto o funcionário do banco como o transportador têm de mostrar cartões oficiais válidos e verificados antes de abrir a porta.',
    deepDive:
      'Onde o mTLS é obrigatório hoje:\n' +
      '• **Open Banking (PSD2/FAPI):** Todos os TPPs (fintechs) autenticam-se nos bancos europeus com certificados qualificados QWAC via mTLS.\n' +
      '• **Service Mesh (Istio/Linkerd):** Ativa mTLS automático e rotação de certificados a cada 24h entre todos os microsserviços do cluster sem mudar 1 linha de código da app.\n' +
      '• **Service Discovery:** Em Kubernetes, o CoreDNS traduz `pagamentos.prod.svc.cluster.local` para os IPs saudáveis atuais dos Pods em tempo real.',
    historicalContext:
      'mTLS existe na especificação TLS desde os anos 90, mas era penoso gerir certificados manualmente; a automação (SPIFFE/SPIRE, cert-manager, Istio) tornou-o padrão moderno de Zero Trust.',
    howItWorks: [
      'Serviço A descobre o endereço atual do Serviço B via Service Discovery (CoreDNS/Consul).',
      'No handshake TLS, B envia o seu certificado a A, e exige também o certificado de A.',
      'Ambos validam as assinaturas contra a CA interna/qualificada e abrem canal cifrado autenticado.',
    ],
    comparisons: [
      {
        targetName: 'Service Mesh (Istio / Envoy)',
        targetConceptId: 'service-mesh-istio',
        difference: 'mTLS é o protocolo criptográfico de autenticação mútua; Service Mesh é a plataforma que automatiza mTLS e rotação de certificados entre centenas de serviços.',
        whenToUse: 'Obrigatório em Open Banking, comunicação B2B crítica e clusters Zero Trust.',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'CNCF', productName: 'Istio / SPIFFE-SPIRE / CoreDNS', role: 'mTLS automático e Service Discovery nativo', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'No Open Banking europeu (PSD2), se uma fintech tentar chamar a API de pagamentos de um banco sem certificado QWAC válido em mTLS, a ligação é rejeitada logo no handshake TLS antes de chegar à aplicação.',
    ],
    keyTakeaway: 'mTLS elimina a confiança cega na rede interna: mesmo que um atacante entre na rede do banco, sem certificado válido não consegue falar com nenhum serviço.',
  },

  // ============== 3. FINOPS, LICENCIAMENTO & ECONOMIA CLOUD ==============
  {
    id: 'cloud-egress-networking-costs',
    name: 'Egress Fees & Custos Ocultos de Tráfego Cloud',
    shortName: 'Egress Fees (Custos Rede)',
    domainId: 'cloud-models',
    submapIds: ['sre-resilience-finops', 'cloud-onprem'],
    level: 'Intermédio',
    paradigm: 'Cloud',
    icon: 'briefcase',
    tags: ['egress', 'finops', 'custos cloud', 'nat gateway', 'cross-az', 'largura de banda', 'tco'],
    aliases: ['Data Transfer Out', 'Egress Costs', 'Cross-AZ Traffic', 'NAT Gateway Tax'],
    oneLiner: 'Na Cloud, entrar dados é grátis — tirá-los para a Internet, para outra região ou até entre Zonas de Disponibilidade custa caro e rebenta orçamentos.',
    shortDescription:
      'Os hyperscalers cobram zero para enviar dados *para dentro* da Cloud (Ingress), mas cobram por GB em **Egress** (saída para a Internet, transferências entre regiões e, frequentemente, tráfego *Cross-AZ* dentro da mesma região) além de taxas elevadas por GB processado em NAT Gateways.',
    whyItExists:
      'É a surpresa nº 1 nas faturas de Cloud: equipas estimam só CPU e disco, esquecem que um cluster Kafka a replicar terabytes entre 3 zonas ou um vídeo/API sem CDN gera dezenas de milhares de euros por mês em Egress.',
    businessAnalogy:
      'É como um parque de estacionamento onde a entrada é gratuita, mas pagas portagem cara sempre que sais com malas pesadas — e até pagas taxa extra só para atravessar a ponte entre o Piso 1 e o Piso 2.',
    deepDive:
      'Os 4 ralos invisíveis de dinheiro em rede Cloud:\n' +
      '• **Internet Egress ($0,08–$0,12/GB):** Colocar uma CDN (Cloudflare/CloudFront) à frente reduz 80–95% deste custo.\n' +
      '• **Cross-AZ Traffic ($0,01–$0,02/GB):** Microsserviços tagarelas ou Kafka/Redis mal configurados a atravessar zonas a cada chamada.\n' +
      '• **NAT Gateway Tax:** Processar tráfego para S3/GCS via NAT em vez de usar PrivateLink/Gateway Endpoints (que são grátis ou muito mais baratos!).\n' +
      '• **Solução arquitetural:** Manter computação e dados na mesma região, ativar *Topology-Aware Routing*, usar Private Endpoints e compressão (gzip/zstd/Parquet).',
    historicalContext:
      'Criticados pela indústria e reguladores europeus (EU Data Act 2024 obrigou hyperscalers a eliminar taxas de saída em migrações definitivas de Cloud), os custos de Egress contínuo continuam a ser vitais no desenho diário.',
    howItWorks: [
      'Auditas os custos de rede (Cost Explorer / Billing) por tipo: Internet, Cross-Region, Cross-AZ e NAT.',
      'Substituis tráfego NAT para Storage/PaaS por VPC Endpoints / PrivateLink.',
      'Colocas CDN na borda e manténs pipelines analíticos na mesma região do Data Lake.',
    ],
    comparisons: [
      {
        targetName: 'FinOps, TCO, CapEx vs OpEx',
        targetConceptId: 'finops-tco-capex',
        difference: 'FinOps é a disciplina financeira global; Egress Fees é a armadilha técnica específica mais frequente e cara nas faturas de Cloud.',
        whenToUse: 'Sempre que desenhares pipelines de dados pesados, streaming, multi-região ou arquiteturas híbridas.',
      },
    ],
    vendorMappings: [
      { vendorId: 'cloudflare', vendorName: 'Zero-Egress', productName: 'Cloudflare R2 / CDN', role: 'Object storage e cache sem taxas de egress', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS / GCP / Azure', productName: 'VPC Gateway Endpoints / PSC', role: 'Evitar taxas de NAT Gateway em tráfego interno', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Uma empresa poupou 18.000 €/mês numa tarde simplesmente ativando um S3 Gateway Endpoint gratuito em vez de enviar 400 TB/mês de backups através do NAT Gateway.',
    ],
    keyTakeaway: 'Antes de aprovar qualquer arquitetura híbrida ou multi-região, faz sempre a conta aos TB/mês que cruzam fronteiras de zona, região ou Internet!',
  },
  {
    id: 'cloud-pricing-ri-spot',
    name: 'Modelos de Preço Cloud (On-Demand vs Reserved/CUD vs Spot)',
    shortName: 'RI / Savings Plans vs Spot',
    domainId: 'cloud-models',
    submapIds: ['sre-resilience-finops', 'sa-acronyms-core'],
    level: 'Intermédio',
    paradigm: 'Cloud',
    icon: 'briefcase',
    tags: ['finops', 'reserved instances', 'savings plans', 'cud', 'spot', 'preemptible', 'custos', 'cloud'],
    aliases: ['Reserved Instances (RI)', 'Committed Use Discounts (CUD)', 'Savings Plans', 'Spot VMs'],
    oneLiner: 'Pagar preço de tabela (On-Demand) por servidores que correm 24/7 é deitar 40% a 70% do orçamento ao lixo — escolhe o modelo de compra certo por workload.',
    shortDescription:
      'A Cloud oferece 3 grandes modos de compra para exatamente o mesmo hardware: **On-Demand** (flexível, mais caro), **Compromisso 1–3 anos (RI / Savings Plans / CUD)** com 30–65% de desconto para cargas constantes 24/7, e **Spot / Preemptible** com até 80–90% de desconto para cargas tolerantes a interrupção.',
    whyItExists:
      'Muitas empresas dizem "a Cloud ficou mais cara que o On-Prem" apenas porque migraram máquinas 24/7 em modelo *On-Demand* sem direitos de desconto nem autoscaling.',
    businessAnalogy:
      '**On-Demand** é ficar num hotel à noite (caro se ficares 1 ano). **Reserved/Savings Plan** é fazer contrato de arrendamento anual com 50% de desconto. **Spot** é comprar bilhetes de avião de última hora a 10% do preço sabendo que te podem pedir o lugar se aparecer um passageiro normal.',
    deepDive:
      'A estratégia "Bolo de 3 Camadas" de um Solution Architect:\n' +
      '• **Base constante 24/7 (60–70% da carga):** Cobrir com Savings Plans / CUD de 1 ou 3 anos (desconto imediato de ~40–60%).\n' +
      '• **Picos previsíveis / críticos:** On-Demand com Autoscaling (sobe às 9h, desce às 20h; desliga ambientes DEV/QA à noite e fins de semana!).\n' +
      '• **Batch, Spark, CI/CD, treino IA tolerante a falhas:** VMs **Spot / Preemptible** (até 85% mais baratas; o Kubernetes/Dataproc reencaminha se a VM for reclamada).',
    historicalContext:
      'Evoluiu de Reserved Instances rígidas (presas a um tipo exato de máquina) para Savings Plans (AWS) e Spend-Based CUDs (GCP) muito mais flexíveis.',
    howItWorks: [
      'Medes a utilização base mínima dos últimos 30 dias (Right-Sizing primeiro para não reservar máquinas sobredimensionadas!).',
      'Aplicas compromissos (Savings Plans/CUD) à linha de base constante.',
      'Configuras node pools Spot para workloads stateless/batch e desligamento automático em ambientes não-produtivos.',
    ],
    comparisons: [
      {
        targetName: 'FinOps, TCO, CapEx vs OpEx',
        targetConceptId: 'finops-tco-capex',
        difference: 'Right-sizing + desligar DEV à noite + RI/Savings Plans + Spot são as 4 alavancas concretas que entregam os resultados do FinOps.',
        whenToUse: 'Em todos os business cases de migração Cloud e revisões trimestrais de custos.',
      },
    ],
    vendorMappings: [
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Compute Savings Plans & EC2 Spot', role: 'Descontos de compromisso e capacidade excedentária', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Committed Use Discounts (CUD) & Spot VMs', role: 'Até 57%–70% (CUD) e até 91% (Spot)', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Savings Plan & Spot VMs', role: 'Compromisso flexível 1–3 anos', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Desligar clusters de DEV/QA das 20h às 8h e aos fins de semana reduz automaticamente a fatura desses ambientes em **65%** sem mexer numa única linha de código.',
    ],
    keyTakeaway: 'Primeiro faz Right-Sizing e desliga o que não está em uso; depois compra Savings Plans/CUD para a base 24/7 e usa Spot para batch e CI/CD.',
  },
  {
    id: 'cloud-lockin-portability',
    name: 'Cloud Lock-in vs Portabilidade & O Mito do Multi-Cloud Ativo',
    shortName: 'Lock-in & Multi-Cloud',
    domainId: 'cloud-models',
    submapIds: ['sre-resilience-finops', 'cloud-onprem'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'cloud',
    tags: ['lock-in', 'portabilidade', 'multi-cloud', 'exit strategy', 'dora', 'open source', 'estrategia'],
    aliases: ['Vendor Lock-in', 'Exit Strategy', 'Cloud Agnostic', 'Multi-Cloud'],
    oneLiner: 'Porque tentar construir uma app "100% agnóstica para mudar de AWS para GCP num clique" costuma sair mais caro do que o próprio Lock-in — e como gerir o risco de saída (DORA) com inteligência.',
    shortDescription:
      '**Vendor Lock-in** acontece quando ficas tão dependente de serviços proprietários de um fornecedor que sair custa uma fortuna. Contudo, abstrair *tudo* para o mínimo denominador comum (recusando serviços PaaS geridos) atrasa projetos e duplica custos de engenharia. A abordagem madura é **Lock-in Consciente + Estratégia de Saída (Exit Strategy)**.',
    whyItExists:
      'Na banca europeia, o regulamento **DORA** exige planos de saída testáveis de fornecedores críticos de Cloud — mas o conselho de administração confunde frequentemente "Exit Strategy" com "correr a mesma app em 2 Clouds ao mesmo tempo".',
    businessAnalogy:
      'Quando compras uma casa ou escolhes um ERP, tens algum lock-in natural. Não vives numa tenda de campismo desconfortável só "para o caso de te mudares amanhã" — mas também não assinas um contrato onde perdes a mobília toda (os teus dados!) se saíres.',
    deepDive:
      'Como um Arquiteto Sénior gere Lock-in sem paralisar a empresa:\n' +
      '• **Onde SER portável (baixo custo, alto valor):** Contentores (Docker/Kubernetes), SQL padrão (PostgreSQL), Kafka, formatos abertos de dados (Parquet/Iceberg), Terraform (IaC) e Arquitetura Hexagonal.\n' +
      '• **Onde ACEITAR Lock-in produtivo:** Serviços PaaS onde o valor é enorme (BigQuery, Cloud Run, IAM, Managed K8s) — documentando o custo de substituição num ADR!\n' +
      '• **Multi-Cloud Inteligente:** "Best-of-breed" (ex: GCP para Dados/IA + Azure para M365/Entra ID) em vez de tentar correr a *mesma* app simultaneamente em duas Clouds.',
    historicalContext:
      'Popularizado por Gregor Hohpe ("Don’t Get Locked Up into Avoiding Lock-in") e hoje central em auditorias regulatórias DORA na Europa.',
    howItWorks: [
      'Classifica a criticidade do sistema e o custo real de migração (Switching Cost).',
      'Garante que os DADOS vivem em formatos abertos (Iceberg/Parquet/SQL padrão) e a infraestrutura está em código (Terraform).',
      'Mantém um plano de saída (Exit Plan) realista sem sacrificar a velocidade diária.',
    ],
    comparisons: [
      {
        targetName: 'Equivalência AWS / GCP / Azure',
        targetConceptId: 'cloud-service-equivalence',
        difference: 'A equivalência mostra qual produto corresponde a qual; esta disciplina decide quando vale a pena usar serviços nativos vs manter abstração portável.',
        whenToUse: 'Em estratégias Cloud executivas, pareceres DORA e decisões Make vs Buy.',
      },
    ],
    vendorMappings: [
      { vendorId: 'terraform', vendorName: 'Portabilidade', productName: 'Kubernetes / PostgreSQL / Apache Iceberg / OpenTelemetry', role: 'Camadas abertas que reduzem o custo de saída', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Um banco escolheu Google BigQuery + Apache Iceberg para a camada analítica: aproveita toda a velocidade serverless do BigQuery mantendo os ficheiros de dados num formato aberto legível por Spark/Snowflake/Databricks se um dia quiser sair.',
    ],
    keyTakeaway: 'O verdadeiro perigo não é usar serviços PaaS bons — é perder a posse dos teus dados em formatos proprietários ou misturar regras de negócio com SDKs do fornecedor.',
  },

  // ============== 4. RESILIÊNCIA, CONFIABILIDADE & SRE ==============
  {
    id: 'sre-error-budgets',
    name: 'SRE, SLIs/SLOs & Error Budgets (Orçamento de Erro)',
    shortName: 'SRE & Error Budgets',
    domainId: 'devops-platform',
    submapIds: ['sre-resilience-finops', 'devops-gitops'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'activity',
    tags: ['sre', 'sli', 'slo', 'error budget', 'confiabilidade', 'devops', 'incidentes', 'postmortem'],
    aliases: ['Site Reliability Engineering', 'Error Budget', 'Blameless Postmortem', 'Toil'],
    oneLiner: '100% de disponibilidade é o objetivo errado: o Error Budget transforma o conflito eterno entre "lançar rápido" e "não partir nada" numa regra matemática clara.',
    shortDescription:
      '**SRE (Site Reliability Engineering)** aplica engenharia de software às operações. Em vez de exigir "zero falhas" (impossível e paralisa a inovação), define-se um **SLO** (ex: 99,9% de sucesso/mês) que cria um **Error Budget** (0,1% = ~43 min de erro permitidos). Enquanto há orçamento, lançam-se novas features; se o orçamento esgota, congelam-se features e foca-se 100% em estabilidade.',
    whyItExists:
      'Sem Error Budget, Equipas de Produto pressionam sempre por velocidade e Equipas de Operações bloqueiam sempre mudanças por medo — gerando guerra interna permanente.',
    businessAnalogy:
      'É como um orçamento mensal de risco: se o objetivo de pontualidade da companhia aérea é 99%, tens uma margem controlada para testar novas rotas; se esta semana já tiveste atrasos a mais e gastaste o orçamento, paras de inventar rotas novas até arranjares os aviões.',
    deepDive:
      'Os 4 pilares do SRE (Google):\n' +
      '• **SLI (Indicador):** A métrica real sentida pelo cliente (ex: % de transferências respondidas em < 500 ms com HTTP 200).\n' +
      '• **SLO (Objetivo):** A meta acordada entre Negócio e Engenharia (ex: 99,95% em janela de 30 dias).\n' +
      '• **Eliminação de Toil:** Automatizar trabalho manual repetitivo (reiniciar servidores à mão, aprovar tickets repetidos).\n' +
      '• **Blameless Postmortems:** Após um incidente, investiga-se a falha do *sistema/processo* (não quem carregou no botão!) para garantir que nunca se repete.',
    historicalContext:
      'Criado por Ben Treynor Sloss na Google (2003) e difundido mundialmente pelo livro *Site Reliability Engineering* (2016).',
    howItWorks: [
      'Negócio e Engenharia definem juntos SLIs e SLOs realistas.',
      'Dashboards monitorizam a taxa de consumo do Error Budget (Burn Rate Alerts).',
      'Se o Burn Rate dispara, alertas acionam a equipa; se o orçamento zera, prioriza-se dívida técnica e resiliência.',
    ],
    comparisons: [
      {
        targetName: 'SLA, SLO, RTO & RPO',
        targetConceptId: 'sla-slo-rto-rpo',
        difference: 'SLA/RTO/RPO são os números contratuais; SRE & Error Budgets é o modelo operacional vivo que usa esses números para governar o ritmo de entregas.',
        whenToUse: 'Em qualquer produto digital crítico com entregas frequentes.',
      },
    ],
    vendorMappings: [
      { vendorId: 'datadog', vendorName: 'Observabilidade SRE', productName: 'Datadog SLOs / Dynatrace / Grafana SLO / Nobl9', role: 'Cálculo automático de Error Budgets e Burn Rate', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Passar de 99,9% para 99,999% ("cinco noves") pode multiplicar o custo de infraestrutura por 10× — o SRE ajuda o negócio a escolher o nível de fiabilidade que realmente faz sentido económico.',
    ],
    keyTakeaway: '100% de uptime é um mito caríssimo — o Error Budget alinha Produto e Operações num único critério objetivo para equilibrar velocidade e estabilidade.',
  },
  {
    id: 'idempotency-dedup',
    name: 'Idempotência & Deduplicação (Nunca Cobrar Duas Vezes)',
    shortName: 'Idempotência',
    domainId: 'devops-platform',
    submapIds: ['software-architecture-deep', 'eip-integration', 'sre-resilience-finops'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'check-circle',
    tags: ['idempotencia', 'deduplicacao', 'pagamentos', 'retry', 'at-least-once', 'idempotency-key', 'banca'],
    aliases: ['Idempotency-Key', 'Exactly-Once Effect', 'Deduplication', 'Safe Retries'],
    oneLiner: 'A propriedade mágica que garante que executar o mesmo pedido 1 vez ou 5 vezes seguidas (por causa de retries ou cliques duplos) produz EXATAMENTE o mesmo resultado — sem nunca duplicar um pagamento!',
    shortDescription:
      'Em redes distribuídas, o cliente envia um pagamento, o servidor processa-o, mas a resposta perde-se no Wi-Fi! O cliente faz retry automático. Sem **Idempotência**, o cliente é cobrado 2 vezes. Com uma **`Idempotency-Key`** única por intenção, o servidor reconhece a chave já processada e devolve o resultado original sem repetir o débito.',
    whyItExists:
      'Sistemas de mensageria (Kafka/SQS) e redes HTTP garantem entrega *At-Least-Once* (pelo menos uma vez), o que significa que mensagens e pedidos VÃO chegar duplicados em produção. Sem idempotência, há dinheiro duplicado e faturas repetidas.',
    businessAnalogy:
      'O botão de chamar o elevador é **idempotente**: carregares 1 vez ou 10 vezes de seguida não faz virem 10 elevadores — continua a vir apenas 1. Já um botão de "Transferir 100 €" sem idempotência tirava-te 1.000 € da conta!',
    deepDive:
      'Como implementar corretamente:\n' +
      '• **APIs REST (Stripe/Pagamentos):** O cliente gera um UUID (`Idempotency-Key: 9b1deb4d-...`) antes do primeiro clique e envia-o no header HTTP.\n' +
      '• **No Servidor:** Guarda-se a chave + resultado numa tabela com restrição `UNIQUE` (ou Redis atómico) dentro da mesma transação ACID do débito.\n' +
      '• **Consumidores Kafka/Filas:** Guardam o `event_id` processado numa tabela `processed_events` — se o mesmo evento reaparecer, ignoram-no com sucesso.',
    historicalContext:
      'Conceito matemático adotado na especificação HTTP (GET, PUT e DELETE são idempotentes por definição; POST não é!) e elevado a padrão obrigatório pelas APIs da Stripe e redes de pagamentos.',
    howItWorks: [
      'App Mobile gera `Idempotency-Key: uuid-123` ao iniciar a transferência.',
      '1.ª tentativa executa o débito e grava `uuid-123 → 200 OK (recibo #99)` na BD; ligação cai antes da resposta chegar.',
      '2.ª tentativa (retry) chega com o mesmo `uuid-123`; o servidor vê que já existe e devolve o recibo #99 sem mexer no saldo!',
    ],
    comparisons: [
      {
        targetName: 'Circuit Breaker & Retry',
        targetConceptId: 'resilience-circuit-breaker',
        difference: 'Retries sem Idempotência são perigosíssimos (duplicam operações!). A Idempotência é o pré-requisito obrigatório para ativar Retries automáticos.',
        whenToUse: 'OBRIGATÓRIO em pagamentos, criação de encomendas, emissão de faturas e todos os consumidores de filas/Kafka.',
      },
    ],
    vendorMappings: [
      { vendorId: 'redis', vendorName: 'Padrão de API', productName: 'Stripe Idempotency-Key / Redis SETNX / Postgres UNIQUE', role: 'Controlo atómico de chaves de deduplicação', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'A API da Stripe exige/suporta o header `Idempotency-Key` em todos os `POST /v1/charges`, permitindo à app do comerciante repetir chamadas com segurança total quando o 4G falha.',
    ],
    keyTakeaway: 'Na arquitetura distribuída, nunca perguntes "e se a mensagem vier repetida?" — assume que VAI vir repetida e torna todos os endpoints críticos idempotentes!',
  },
  {
    id: 'rate-limiting-backpressure',
    name: 'Rate Limiting, Throttling & Backpressure',
    shortName: 'Rate Limiting & Backpressure',
    domainId: 'devops-platform',
    submapIds: ['sre-resilience-finops', 'eip-integration', 'networking-protocols'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'gauge',
    tags: ['rate limiting', 'throttling', 'backpressure', 'token bucket', '429', 'ddos', 'api gateway'],
    aliases: ['Token Bucket', 'Leaky Bucket', 'HTTP 429 Too Many Requests', 'Load Shedding'],
    oneLiner: 'Controlar o ritmo de entrada de pedidos para impedir que um pico de tráfego, um bot ou um cliente "barulhento" afogue o sistema inteiro.',
    shortDescription:
      '**Rate Limiting** impõe limites explícitos por cliente/IP/API Key (ex: 100 pedidos/minuto, devolvendo `HTTP 429 Too Many Requests` se ultrapassado). **Backpressure** é o mecanismo pelo qual um sistema lento avisa quem produz dados para abrandar em vez de rebentar a memória RAM.',
    whyItExists:
      'Sem Rate Limiting, um único parceiro com um bug num loop infinito (ou um ataque de bots) consome 100% da CPU e deita abaixo o serviço para todos os outros clientes legítimos ("Noisy Neighbor").',
    businessAnalogy:
      'É o porteiro com cordão à entrada de uma discoteca ou o semáforo de acesso à autoestrada: em vez de deixar entrar 5.000 pessoas ao mesmo tempo até o chão ceder, deixa entrar ao ritmo seguro que o espaço consegue servir.',
    deepDive:
      'Algoritmos e níveis:\n' +
      '• **Token Bucket (mais popular):** Permite pequenos picos legítimos ("bursts") mantendo uma média controlada.\n' +
      '• **Sliding Window (Redis):** Conta pedidos exatos nos últimos 60 segundos sem "efeito de fronteira" de minuto.\n' +
      '• **Load Shedding:** Em sobrecarga extrema, o sistema descarta primeiro pedidos menos críticos (ex: recomendações) para manter vivos os críticos (checkout/pagamentos).',
    historicalContext:
      'Originalmente desenvolvido nas telecomunicações (ATM/QoS) para evitar congestão de redes, tornou-se obrigatório em todas as APIs públicas e plataformas SaaS.',
    howItWorks: [
      'Pedido chega ao API Gateway com a chave do cliente.',
      'Gateway verifica o contador em memória ultrarrápida (Redis / Envoy) via algoritmo Token Bucket.',
      'Se dentro da quota, encaminha com headers `X-RateLimit-Remaining`; se exceder, devolve `429 Too Many Requests` + `Retry-After: 15`.',
    ],
    comparisons: [
      {
        targetName: 'Firewall & WAF',
        targetConceptId: 'firewall-waf',
        difference: 'WAF bloqueia ataques maliciosos (SQLi/XSS); Rate Limiting protege a *capacidade* do sistema contra excesso de tráfego (mesmo de clientes legítimos ou parceiros).',
        whenToUse: 'Obrigatório em TODA a API pública, endpoints de login (anti brute-force) e planos SaaS por tier.',
      },
    ],
    vendorMappings: [
      { vendorId: 'apigee', vendorName: 'API Gateways', productName: 'Apigee Spike Arrest / Kong / Cloudflare Rate Limiting', role: 'Controlo de quotas e proteção contra picos', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'redis', vendorName: 'In-Memory', productName: 'Redis Sliding Window / Token Bucket', role: 'Contadores distribuídos sub-milissegundo', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Em endpoints de login bancário, um Rate Limit de 5 tentativas/minuto por utilizador/IP trava ataques automáticos de *Credential Stuffing* antes de chegarem à base de dados.',
    ],
    keyTakeaway: 'É infinitamente melhor rejeitar 10% do tráfego excedente com `429 Too Many Requests` do que tentar servir 100% e deixar cair o sistema para toda a gente.',
  },
  {
    id: 'feature-flags-chaos',
    name: 'Feature Flags, Canary Releases & Chaos Engineering',
    shortName: 'Feature Flags & Chaos',
    domainId: 'devops-platform',
    submapIds: ['sre-resilience-finops', 'devops-gitops'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'rocket',
    tags: ['feature flags', 'canary', 'blue green', 'chaos engineering', 'deploy', 'rollback', 'resiliencia'],
    aliases: ['Feature Toggles', 'Progressive Delivery', 'Blue-Green Deployment', 'Chaos Monkey'],
    oneLiner: 'Separar "colocar código em produção" (Deploy) de "ligar a funcionalidade aos clientes" (Release) — e testar falhas de propósito antes que aconteçam às 3h da manhã.',
    shortDescription:
      '**Feature Flags** são interruptores remotos que permitem ligar uma nova funcionalidade primeiro a 1% dos utilizadores (**Canary Release**) e desligá-la em 1 segundo se houver erro (sem rollback demorado!). **Chaos Engineering** injeta falhas controladas (ex: matar um servidor ou simular latência) para provar que a arquitetura aguenta mesmo.',
    whyItExists:
      'Um plano de Disaster Recovery ou resiliência que nunca foi testado em condições reais é apenas uma obra de ficção. E deploys "tudo-ou-nada" transformam cada lançamento num momento de pânico.',
    businessAnalogy:
      '**Feature Flags** são disjuntores individuais para cada lâmpada de uma casa nova: se a lâmpada da sala piscar, desligas só esse interruptor sem deixar a casa inteira às escuras. **Chaos Engineering** é um simulacro de incêndio planeado durante o dia para garantir que as saídas de emergência não estão trancadas.',
    deepDive:
      'Estratégias de entrega segura:\n' +
      '• **Blue-Green:** Tens dois ambientes idênticos; testas o Verde e mudas o Load Balancer num segundo (rollback instantâneo).\n' +
      '• **Canary Release:** Envias 1% → 10% → 50% → 100% do tráfego para a nova versão monitorizando erros automaticamente.\n' +
      '• **Kill Switch (Feature Flag):** Se um parceiro externo ou nova feature falhar, desligas em 2 segundos num painel sem novo deploy.',
    historicalContext:
      'A Netflix criou o famoso *Chaos Monkey* (2011) que desligava servidores aleatórios em produção durante o horário laboral para forçar engenheiros a construir sistemas verdadeiramente tolerantes a falhas.',
    howItWorks: [
      'Equipa faz deploy do código novo em produção com a Feature Flag desligada (0% risco).',
      'Ativa a flag apenas para colaboradores internos, depois para 5% dos clientes (Canary).',
      'Em dias planeados (Game Days), injetam-se falhas de Chaos para validar alertas, retries e failover.',
    ],
    comparisons: [
      {
        targetName: 'CI/CD & DevOps',
        targetConceptId: 'cicd-devops',
        difference: 'CI/CD automatiza o transporte do código até produção; Feature Flags e Canary controlam o *raio de impacto* junto dos clientes.',
        whenToUse: 'Em equipas que querem lançar diariamente com risco quase zero e bancos sujeitos a testes de resiliência DORA.',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'Feature Management', productName: 'LaunchDarkly / Unleash / Flagsmith / OpenFeature', role: 'Gestão de Feature Flags e Canary', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'Chaos Engineering', productName: 'AWS FIS / Gremlin / LitmusChaos', role: 'Injeção controlada de falhas (Game Days)', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'A nova regulamentação europeia **DORA** exige testes periódicos de resiliência operacional — equipas usam Game Days e Chaos Engineering para provar aos auditores que o failover funciona mesmo.',
    ],
    keyTakeaway: 'Deploy ≠ Release: com Feature Flags e Canary Releases, um bug afeta 1% dos utilizadores durante 2 minutos em vez de 100% durante 2 horas.',
  },

  // ============== 5. IA MODERNA EM PRODUÇÃO (LLMOPS) ==============
  {
    id: 'rag-vs-finetuning-lora',
    name: 'Prompting vs RAG vs Fine-Tuning (LoRA) — Árvore de Decisão',
    shortName: 'Prompt vs RAG vs Fine-Tuning',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-production-engineering', 'ai-ecosystem'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'brain',
    tags: ['rag', 'fine-tuning', 'lora', 'qlora', 'prompt engineering', 'llm', 'ia', 'decisao'],
    aliases: ['LoRA', 'QLoRA', 'PEFT', 'System Prompt', 'In-Context Learning'],
    oneLiner: 'A decisão arquitetural nº 1 em projetos de IA: quase toda a gente pede "treinar um modelo próprio" quando 90% dos casos se resolvem melhor e 20× mais barato com Prompt + RAG.',
    shortDescription:
      'Para adaptar um LLM à tua empresa existem 3 níveis crescentes de esforço: **Prompt Engineering** (dar instruções e exemplos), **RAG** (injetar documentos atualizados da empresa na resposta em tempo real) e **Fine-Tuning / LoRA** (ajustar os pesos do modelo para mudar o *estilo, formato ou comportamento* especializado).',
    whyItExists:
      'Um erro frequente de negócio é tentar usar *Fine-Tuning* para ensinar factos novos ou políticas que mudam todas as semanas — o Fine-Tuning não é uma base de dados, desatualiza-se logo e não permite controlar permissões por utilizador!',
    businessAnalogy:
      '**Prompting** é dar instruções claras a um consultor inteligente. **RAG** é deixá-lo fazer o exame *com consulta aos manuais atualizados da empresa*. **Fine-Tuning (LoRA)** é mandá-lo tirar uma especialização de 6 meses para falar no estilo exato de um jurista ou médico.',
    deepDive:
      'Árvore de decisão prática:\n' +
      '1. **Começa SEMPRE por Prompt Engineering + Exemplos (Few-Shot):** Resolve 50% dos casos em horas.\n' +
      '2. **Adiciona RAG** sempre que precisares de *conhecimento privado, atualizado ao minuto, citações verificáveis e controlo de acessos* (ex: manuais do banco, contratos).\n' +
      '3. **Usa Fine-Tuning (LoRA/QLoRA)** apenas quando precisares de: (a) formato/tom ultra-específico consistente, (b) distilar um modelo grande caro para um modelo pequeno 10× mais rápido e barato, ou (c) vocabulário muito técnico.\n' +
      '• **LoRA (Low-Rank Adaptation):** Técnica que treina apenas <1% dos parâmetros numa camada adaptadora leve, reduzindo drasticamente o custo de GPUs.',
    historicalContext:
      'LoRA (Microsoft, 2021) democratizou o Fine-Tuning de modelos open-weight (Llama/Mistral) em GPUs acessíveis, enquanto o RAG se consolidou como o padrão de facto para conhecimento empresarial.',
    howItWorks: [
      'Define o problema: falta de *conhecimento/factos* (→ RAG) ou falta de *estilo/formato/velocidade* (→ Fine-Tuning/LoRA)?',
      'Constrói primeiro baseline com Prompt + RAG e mede qualidade com Evals.',
      'Só investe em Fine-Tuning quando os dados de Evals provarem ganho real de precisão ou custo.',
    ],
    comparisons: [
      {
        targetName: 'RAG (Retrieval-Augmented Generation)',
        targetConceptId: 'rag-vector-db',
        difference: 'RAG injeta factos externos em tempo de execução sem alterar o modelo; Fine-Tuning/LoRA modifica os pesos do modelo para alterar comportamentos.',
        whenToUse: 'Obrigatório apresentar esta árvore de decisão no arranque de qualquer iniciativa de IA Generativa.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Cloud AI', productName: 'Vertex AI Model Tuning / AWS Bedrock Fine-Tuning', role: 'Fine-Tuning gerido com LoRA/Adapters', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'huggingface', vendorName: 'Open Source', productName: 'Hugging Face PEFT / Unsloth / vLLM', role: 'Treino LoRA/QLoRA eficiente em GPUs próprias', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Um banco usou RAG para responder sobre preçários (mudam todas as semanas) e aplicou LoRA num modelo pequeno (8B) para classificar 500.000 emails de reclamação por dia a uma fração do custo de um modelo gigante.',
    ],
    keyTakeaway: 'RAG dá **memória atualizada e citações** ao modelo; Fine-Tuning (LoRA) dá **estilo, disciplina e eficiência** — não uses Fine-Tuning como substituto de uma base de dados!',
  },
  {
    id: 'embeddings-chunking',
    name: 'Embeddings, Chunking & Pesquisa Híbrida (BM25 + Vetores)',
    shortName: 'Embeddings & Chunking',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-production-engineering', 'databases-tree'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'sparkles',
    tags: ['embeddings', 'chunking', 'bm25', 'hybrid search', 'reranking', 'rag', 'vetores'],
    aliases: ['Vector Embeddings', 'Semantic Chunking', 'Hybrid Search', 'Reranker', 'BM25'],
    oneLiner: 'O verdadeiro segredo de um RAG que funciona (vs um que alucina): como partir documentos em pedaços inteligentes (Chunking) e combinar pesquisa exata com pesquisa por significado.',
    shortDescription:
      '**Embeddings** convertem texto em listas de números (vetores) que capturam o *significado* ("crédito habitação" fica perto de "hipoteca"). **Chunking** parte PDFs longos em blocos coerentes antes de indexar. **Pesquisa Híbrida** junta busca por palavras exatas (**BM25**, ótimo para códigos de produto e NIFs) + busca vetorial (ótima para sinónimos) + **Reranker** no topo.',
    whyItExists:
      '80% dos projetos de RAG falham não por culpa do LLM, mas porque partiram PDFs a meio de tabelas (mau Chunking) ou usaram só pesquisa vetorial (que falha em referências exatas como "Artigo 42-B" ou "SKU-9941").',
    businessAnalogy:
      'Imagina procurar uma cláusula num arquivo de 10.000 páginas: **Chunking** é separar os dossiers por secções lógicas (nunca rasgando uma tabela ao meio); **Pesquisa Híbrida** é ter simultaneamente um índice alfabético exato (BM25) e um bibliotecário que entende sinónimos (Vetores).',
    deepDive:
      'Pipeline de Retrieval de produção:\n' +
      '• **Parsing estruturado:** Extrair tabelas, títulos e metadados (data, departamento, permissões!) antes de partir o texto.\n' +
      '• **Chunking com sobreposição (Overlap):** Blocos de 300–600 tokens com 10–15% de sobreposição ou *Semantic Chunking* para não perder contexto.\n' +
      '• **Hybrid Search (BM25 + Vetor) + RRF:** Funde os melhores resultados lexicais e semânticos.\n' +
      '• **Cross-Encoder Reranker:** Reordena os Top 30 candidatos para entregar apenas os Top 5 perfeitos ao LLM.',
    historicalContext:
      'BM25 vem dos anos 90 (Information Retrieval clássico); a combinação com Embeddings modernos (Transformer encoders) e Rerankers (Cohere/BGE) tornou-se o estado da arte em 2024–2026.',
    howItWorks: [
      'Documento PDF é convertido em Markdown/estrutura preservando tabelas e metadados de segurança.',
      'Texto é dividido em chunks coerentes e convertido em vetores por um modelo de Embeddings.',
      'Na pergunta do utilizador, corre pesquisa Híbrida (BM25 + Vetores), aplica-se Reranker e injetam-se os Top 5 chunks no LLM.',
    ],
    comparisons: [
      {
        targetName: 'Bases de Dados Vetoriais',
        targetConceptId: 'rag-vector-db',
        difference: 'A Base Vetorial é o motor que guarda e pesquisa os vetores; Embeddings, Chunking e Reranking são a engenharia de dados que determina a qualidade do que lá entra e sai.',
        whenToUse: 'Em qualquer sistema RAG, pesquisa empresarial ou catálogo de e-commerce inteligente.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Search & Rerank', productName: 'Vertex AI Search / Elasticsearch Hybrid / pgvector + Cohere Rerank', role: 'Pesquisa híbrida BM25 + Vetores + Reranking', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Um assistente jurídico melhorou a precisão de 62% para 91% sem mudar de LLM — apenas preservando tabelas nos PDFs e trocando busca puramente vetorial por Pesquisa Híbrida (BM25 + Vetores) + Reranker.',
    ],
    keyTakeaway: 'Lixo a entrar = alucinações a sair: investe mais tempo na qualidade do Parsing, Chunking e Pesquisa Híbrida do que a trocar de LLM.',
  },
  {
    id: 'llm-evals-observability',
    name: 'Avaliação de LLMs (Evals), Alucinações & LLM-as-a-Judge',
    shortName: 'LLM Evals & Qualidade',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-production-engineering', 'ai-ecosystem'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'check-circle',
    tags: ['evals', 'llmops', 'alucinacoes', 'grounding', 'llm-as-a-judge', 'testes ia', 'qualidade'],
    aliases: ['AI Evaluations', 'Golden Dataset', 'Faithfulness', 'Hallucination Detection', 'LLMOps'],
    oneLiner: 'Como testar software não-determinístico antes de o pôr à frente de clientes: sem Evals automáticos, mudar uma linha num prompt é jogar à roleta russa.',
    shortDescription:
      'Ao contrário de código tradicional (onde `2+2` dá sempre `4`), um LLM pode responder diferente a cada execução. **LLM Evals** criam um conjunto de referência (*Golden Dataset* de 100–500 perguntas reais + respostas esperadas) e medem automaticamente fidelidade aos documentos (*Faithfulness/Grounding*), relevância e segurança a cada alteração de prompt ou modelo.',
    whyItExists:
      'Muitas equipas fazem "Vibe-Based Engineering" (testam 3 perguntas no chat, acham que ficou bom e vão para produção) — e na semana seguinte o bot inventa uma taxa de juro inexistente.',
    businessAnalogy:
      'Não lanças um avião comercial porque "voou bem 2 vezes no simulador": tens uma checklist de centenas de testes automatizados (**Evals**) que corre toda vez que mexes num parafuso (prompt, chunking ou versão do modelo).',
    deepDive:
      'As 3 métricas essenciais de Evals em RAG/Agentes:\n' +
      '• **Context Recall/Precision:** O motor de busca encontrou mesmo o parágrafo certo?\n' +
      '• **Faithfulness (Grounding):** A resposta inventou algo que NÃO estava nos documentos recuperados? (deteta alucinações!)\n' +
      '• **LLM-as-a-Judge:** Um modelo de fronteira rigoroso avalia automaticamente milhares de respostas segundo uma rubrica, calibrado por revisores humanos.',
    historicalContext:
      'Emergiu em 2024–2026 como a disciplina central do **LLMOps**, equivalente aos testes unitários e CI/CD na engenharia de software clássica.',
    howItWorks: [
      'Recolhes 100+ perguntas reais de negócio (incluindo casos difíceis e tentativas de ataque) num Golden Dataset.',
      'A cada mudança no prompt/RAG/modelo, a pipeline CI/CD executa o conjunto de Evals.',
      'Só avança para produção se a fidelidade (Grounding) e precisão ficarem acima do limiar definido.',
    ],
    comparisons: [
      {
        targetName: 'Model Armor (Segurança IA)',
        targetConceptId: 'model-armor',
        difference: 'Model Armor bloqueia ataques e PII *em tempo real*; Evals medem a *qualidade, precisão e alucinações* de forma contínua em CI/CD e produção.',
        whenToUse: 'Obrigatório antes de colocar qualquer chatbot ou agente de IA à frente de clientes ou colaboradores.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'LLMOps & Evals', productName: 'Langfuse / LangSmith / Arize Phoenix / Vertex AI Evaluation', role: 'Tracing de prompts, datasets de avaliação e LLM-as-a-Judge', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Antes de migrar de um modelo caro para um modelo 5× mais barato, a equipa correu 300 Evals bancários e provou objetivamente que a precisão caiu apenas 0,4% — aprovando a poupança com confiança total.',
    ],
    keyTakeaway: 'Sem Evals automatizados no CI/CD, não tens uma engenharia de IA — tens uma experiência frágil que pode alucinar a qualquer mudança de prompt.',
  },
  {
    id: 'ai-gateway-token-finops',
    name: 'AI Gateway, Semantic Caching & FinOps de Tokens',
    shortName: 'AI Gateway & Token FinOps',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-production-engineering', 'sre-resilience-finops'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'layers',
    tags: ['ai gateway', 'semantic cache', 'tokens', 'finops ia', 'model routing', 'fallback', 'llmops'],
    aliases: ['LLM Gateway', 'Model Router', 'Semantic Caching', 'Token Quotas', 'Prompt Caching'],
    oneLiner: 'O "API Gateway especializado em IA": controla custos por departamento, faz fallback automático entre fornecedores e responde em 50 ms a perguntas repetidas via Semantic Cache.',
    shortDescription:
      'Um **AI Gateway** centraliza todas as chamadas da empresa a modelos (Gemini, OpenAI, Anthropic, Llama interno): aplica quotas de **tokens/euros por equipa**, faz **Model Routing** (perguntas simples vão para modelos baratos/rápidos; complexas para modelos de raciocínio), **Fallback automático** se uma API cair e **Semantic Caching** para não pagar duas vezes por perguntas com o mesmo significado.',
    whyItExists:
      'Quando 20 equipas começam a colocar API Keys de IA diretamente no código, perdes visibilidade de custos, ficas vulnerável a rate limits de um fornecedor e pagas centenas de vezes pela mesma pergunta ligeiramente reformulada.',
    businessAnalogy:
      'É a central de compras e telecomunicações da empresa: em vez de cada funcionário ter um cartão de crédito sem limite ligado a um fornecedor diferente, tudo passa pela central que negocia a rota mais barata, lembra-se de respostas frequentes e corta abusos.',
    deepDive:
      'Alavancas de FinOps de IA que cortam custos em 50–80%:\n' +
      '• **Model Routing:** Usar um modelo "Flash/Mini" para classificação/resumos (10× mais barato) e reservar modelos "Pro/Reasoning" apenas para análise profunda.\n' +
      '• **Prompt Caching:** Reutilizar em cache o prefixo longo do *System Prompt* e documentos de contexto (desconto de 50–90% nos tokens de entrada!).\n' +
      '• **Semantic Caching:** Se alguém pergunta "Como peço cartão?" e outro pergunta "Quero pedir um cartão novo", a cache vetorial devolve a resposta em 30 ms a custo zero.',
    historicalContext:
      'Nasceu em 2024–2026 à medida que empresas passaram de PoCs de IA para dezenas de aplicações simultâneas em produção com necessidade de governação e controlo orçamental.',
    howItWorks: [
      'Aplicação envia pedido para o AI Gateway interno (interface unificada).',
      'Gateway verifica Semantic Cache e guarda-rails (Model Armor / PII).',
      'Se não está em cache, encaminha para o modelo ideal (custo/latência) com fallback automático e regista tokens por centro de custo.',
    ],
    comparisons: [
      {
        targetName: 'API Gateway',
        targetConceptId: 'api-gateway',
        difference: 'API Gateway gere pedidos/segundo (HTTP); AI Gateway entende **tokens, prompts, streaming SSE, custos por modelo, Prompt Caching e fallback entre LLMs**.',
        whenToUse: 'Assim que a organização tiver mais de 2 aplicações ou equipas a consumir LLMs em produção.',
      },
    ],
    vendorMappings: [
      { vendorId: 'cloudflare', vendorName: 'AI Gateways', productName: 'Cloudflare AI Gateway / LiteLLM / Portkey / Kong AI', role: 'Routing multi-modelo, Semantic Cache e quotas de tokens', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Um contact center reduziu a fatura mensal de LLMs em 68% combinando Prompt Caching nos manuais de atendimento + Model Routing (80% das triagens em modelo leve).',
    ],
    keyTakeaway: 'Nunca deixes dezenas de apps chamarem APIs de IA diretamente — um AI Gateway dá-te controlo de custos (FinOps de Tokens), failover multi-fornecedor e velocidade com Semantic Cache.',
  },
];
