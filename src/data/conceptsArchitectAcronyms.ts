import type { Concept } from '../types/schema';

export const CONCEPTS_ARCHITECT_ACRONYMS: Concept[] = [
  {
    id: 'sla-slo-rto-rpo',
    name: 'SLA, SLO, SLI, HA, DR, RTO & RPO (Resiliência)',
    shortName: 'SLA / RTO / RPO',
    domainId: 'devops-platform',
    submapIds: ['sa-acronyms-core', 'devops-platform'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'activity',
    tags: ['sla', 'slo', 'sli', 'ha', 'dr', 'rto', 'rpo', 'disponibilidade', 'resiliencia', 'siglas', 'solution architect', 'banca'],
    aliases: ['SLA', 'SLO', 'SLI', 'RTO', 'RPO', 'HA', 'DR', 'High Availability', 'Disaster Recovery', '99.99%'],
    oneLiner: 'As 7 siglas mais importantes de resiliência para um Solution Architect: medem quanto tempo o sistema pode parar e quantos dados pode perder.',
    shortDescription:
      'Quando desenhas uma arquitetura e o negócio diz "não pode parar nunca", traduzes isso em números exatos: **SLA** (contrato de disponibilidade — ex: 99,95%), **SLO** (objetivo interno mais exigente), **SLI** (métrica real medida), **HA** (Alta Disponibilidade contínua), **DR** (Recuperação de Desastres), **RTO** (tempo máximo para voltar ao ar) e **RPO** (máximo de dados perdidos aceitável).',
    whyItExists:
      'Passar de 99,9% (8,7h de paragem/ano) para 99,999% (5 min/ano) pode multiplicar o custo da arquitetura por 5x! Estas siglas permitem alinhar expectativas de negócio, custo e desenho técnico de forma objetiva.',
    businessAnalogy:
      '**RTO** é "em quantos minutos o hospital liga os geradores e volta a operar após um apagão?". **RPO** é "quantos minutos de fichas de pacientes escritas antes do apagão aceitas perder se o ficheiro não foi copiado?" (RPO = 0 significa perda zero de dados!).',
    deepDive:
      'Tabela de referência rápida que todo Solution Architect deve ter de cor:\n' +
      '• **99,9% (3 noves):** ~8,7 horas de paragem por ano (sistemas internos).\n' +
      '• **99,95%:** ~4,4 horas/ano (padrão corporativo).\n' +
      '• **99,99% (4 noves):** ~52 minutos/ano (canais digitais bancários).\n' +
      '• **99,999% (5 noves):** ~5 minutos/ano (pagamentos críticos / Mainframe).\n' +
      '• **HA (High Availability):** Sobrevive à queda de 1 servidor ou Zona sem o cliente notar (Active-Active).\n' +
      '• **DR (Disaster Recovery):** Sobrevive à perda de um Data Center ou Região inteira (com base no RTO e RPO definidos!).',
    historicalContext:
      'Formalizadas pela engenharia de fiabilidade (SRE — Site Reliability Engineering da Google, 2003+) e exigidas explicitamente na banca europeia pela regulação **DORA**.',
    howItWorks: [
      'O Solution Architect levanta com o negócio o impacto financeiro por hora de paragem.',
      'Define RTO (ex: 15 min) e RPO (ex: 0 segundos para transações financeiras).',
      'Escolhe o padrão de arquitetura correspondente (Backup & Restore, Warm Standby ou Multi-Region Active-Active).',
      'Valida regularmente com testes reais de failover (Chaos Engineering / DR Drills).',
    ],
    comparisons: [
      {
        targetName: 'HA vs DR',
        targetConceptId: 'load-balancer',
        difference: 'HA evita a paragem no dia-a-dia dentro da mesma região (Load Balancer + Multi-AZ); DR recupera de uma catástrofe regional (outra cidade/região).',
        whenToUse: 'Defina sempre HA + RTO/RPO antes de desenhar a infraestrutura — é o principal motor de custo de qualquer solução!',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud / AWS / Azure', productName: 'Multi-AZ & Multi-Region Architecture', role: 'Blocos físicos para cumprir HA e DR', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Pagamentos SEPA Instant exigem HA 99,99%+ e RPO = 0; um portal interno de relatórios de RH pode ter RTO = 4h e RPO = 24h (poupando 70% em custos!).',
    ],
    keyTakeaway: 'Antes de escolher tecnologia, pergunta sempre ao negócio: "Qual é o RTO (tempo de paragem) e o RPO (perda de dados) aceitáveis?"',
  },
  {
    id: 'nfr-adr-togaf',
    name: 'NFRs, ADRs, C4 Model & TOGAF (Caixa de Ferramentas SA)',
    shortName: 'NFR / ADR / C4',
    domainId: 'devops-platform',
    submapIds: ['sa-acronyms-core'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'book-open',
    tags: ['nfr', 'adr', 'c4', 'togaf', 'arquitetura', 'solution architect', 'siglas', 'documentacao', 'requisitos', 'decisoes'],
    aliases: ['NFR', 'ADR', 'C4 Model', 'TOGAF', 'RNF', 'Architecture Decision Record', 'Requisitos Não-Funcionais'],
    oneLiner: 'Os 4 pilares metodológicos de um Solution Architect: Requisitos Não-Funcionais (NFR), Registos de Decisão (ADR), diagramas C4 e TOGAF.',
    shortDescription:
      'Enquanto o Produto define *o que* o sistema faz (Requisitos Funcionais), o Solution Architect domina os **NFRs** (*como* o sistema se comporta: segurança, latência, escala, custo, auditoria), documenta os porquês em **ADRs** (*Architecture Decision Records*) e desenha diagramas limpos em 4 níveis de zoom (**C4 Model**).',
    whyItExists:
      'Projetos raramente falham porque faltou um botão no ecrã — falham por NFRs ignorados (ficou lento com 10.000 utilizadores, não passou na auditoria de cibersegurança ou custou 3x o orçamento) e porque ninguém se lembra 2 anos depois *porquê* uma tecnologia foi escolhida!',
    businessAnalogy:
      'Os Requisitos Funcionais dizem "a ponte tem de ligar a margem A à margem B". Os **NFRs** dizem "tem de aguentar 5.000 camiões/hora, resistir a sismos e durar 50 anos". O **ADR** é a ata assinada que explica por que se escolheu aço em vez de betão.',
    deepDive:
      '• **NFRs (Non-Functional Requirements):** Segurança, Performance/Latência, Escalabilidade, Disponibilidade (RTO/RPO), Observabilidade, Compliance/RGPD e Custo (TCO).\n' +
      '• **ADR (Architecture Decision Record):** Documento curto de 1 página no Git com 4 secções: *Contexto → Decisão → Alternativas avaliadas → Consequências/Trade-offs*.\n' +
      '• **C4 Model (Simon Brown):** 4 níveis de zoom (tal como o Google Maps!): **C1 Context** (sistema e utilizadores), **C2 Containers** (apps, APIs, BDs), **C3 Components** e **C4 Code**.\n' +
      '• **TOGAF:** Framework global de Arquitetura Empresarial que alinha Negócio, Dados, Aplicações e Tecnologia.',
    historicalContext:
      'O TOGAF nasceu em 1995 (The Open Group); os ADRs foram popularizados por Michael Nygard (2011) e o C4 Model por Simon Brown (2018), substituindo diagramas UML gigantes que ninguém lia.',
    howItWorks: [
      'Captura NFRs mensuráveis no arranque do projeto (ex: "P95 < 200ms", "Custo < 5k€/mês").',
      'Desenha diagramas C1 (para Direção/Negócio) e C2 (para Equipas Técnicas).',
      'Regista cada decisão estruturante num ADR curto com trade-offs transparentes.',
    ],
    comparisons: [
      {
        targetName: 'PoC vs MVP vs RFP',
        targetConceptId: 'poc-mvp-pilot-rfp',
        difference: 'NFR/ADR/C4 são como desenhas e documentas a arquitetura; PoC/MVP/RFP são como validas e contratas a solução.',
        whenToUse: 'Escrever ADRs de 1 página e diagramas C4 (C1/C2) eleva imediatamente a clareza e senioridade de qualquer Solution Architect.',
      },
    ],
    vendorMappings: [
      { vendorId: 'github', vendorName: 'Docs-as-Code', productName: 'Git + Markdown ADRs + C4', role: 'Documentação viva junto ao código', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Um ADR-004: "Escolher PostgreSQL em vez de Oracle para o novo serviço de Cartões — poupa 180k€/ano em licenças, exige migrar 3 procedimentos SQL".',
    ],
    keyTakeaway: 'Um grande Solution Architect distingue-se por tornar trade-offs explícitos (ADRs), medir NFRs e adaptar o zoom do diagrama à audiência (C4).',
  },
  {
    id: 'finops-tco-capex',
    name: 'FinOps, TCO, CAPEX vs OPEX & ROI (Economia de IT)',
    shortName: 'FinOps / TCO / CAPEX',
    domainId: 'cloud-models',
    submapIds: ['sa-acronyms-core', 'cloud-onprem'],
    level: 'Fundamental',
    paradigm: 'Híbrido',
    icon: 'bar-chart',
    tags: ['finops', 'tco', 'capex', 'opex', 'roi', 'custos', 'cloud', 'cfo', 'siglas', 'solution architect', 'orcamento'],
    aliases: ['FinOps', 'TCO', 'CAPEX', 'OPEX', 'ROI', 'Total Cost of Ownership', 'Cloud Economics'],
    oneLiner: 'A linguagem financeira da arquitetura: compara o custo total real (TCO) entre comprar hardware (CAPEX) e alugar Cloud (OPEX), controlando faturas via FinOps.',
    shortDescription:
      'Para aprovar uma arquitetura junto do CFO, precisas destas 4 siglas: **CAPEX** (investimento inicial em ativos físicos/licenças perpétuas), **OPEX** (despesa operacional recorrente mensal — Cloud/SaaS), **TCO** (*Total Cost of Ownership*: soma de hardware, licenças, energia, equipa e manutenção a 3–5 anos) e **FinOps** (disciplina contínua de otimização da fatura Cloud).',
    whyItExists:
      'Na Cloud, qualquer developer pode criar um cluster de 20.000€/mês em 3 cliques! Sem **FinOps** e análise honesta de **TCO**, migrações para a Cloud acabam muitas vezes mais caras do que o On-Premises.',
    businessAnalogy:
      'Comprar um carro a pronto é **CAPEX**; fazer renting mensal é **OPEX**. O **TCO** é somar combustível, seguro, oficina, estacionamento e desvalorização durante 5 anos — não só o preço de tabela! **FinOps** é ter alertas para não deixar o carro ligado à noite na garagem a gastar gasolina.',
    deepDive:
      'Os 3 passos do **FinOps** (FinOps Foundation):\n' +
      '1. **Informar (Visibilidade):** Etiquetar (Tagging) 100% dos recursos Cloud por projeto/centro de custo (Showback / Chargeback).\n' +
      '2. **Otimizar (Eficiência):** Desligar ambientes DEV/QA à noite e fins de semana (-65%!), redimensionar VMs sobredimensionadas (Rightsizing), usar chips ARM e compromissos de 1–3 anos (Reserved Instances / CUDs).\n' +
      '3. **Operar (Governação):** Orçamentos com alertas automáticos e cultura de custo como métrica de arquitetura (tal como performance e segurança!).',
    historicalContext:
      'A FinOps Foundation nasceu em 2019 (hoje parte da Linux Foundation) quando grandes empresas sofreram "choques de fatura" após migrarem workloads On-Prem diretamente para a Cloud sem otimização.',
    howItWorks: [
      'Na proposta de arquitetura, o SA calcula TCO a 3–5 anos (Infra + Licenças + Operação + Migração).',
      'Define etiquetas obrigatórias de centro de custo e limites de orçamento no Terraform.',
      'Equipas de Finanças, Produto e Engenharia reveem mensalmente o custo por unidade de negócio (ex: custo Cloud por cada 1.000 transações).',
    ],
    comparisons: [
      {
        targetName: 'IaaS vs PaaS vs Serverless',
        targetConceptId: 'serverless-faas',
        difference: 'IaaS paga-se 24/7 mesmo ocioso; Serverless paga-se apenas por execução real — escolhendo bem o modelo, o TCO muda radicalmente.',
        whenToUse: 'Inclua sempre uma estimativa de TCO e alavancas FinOps em qualquer apresentação de arquitetura à Administração.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud / AWS / Azure', productName: 'Cloud Billing / Cost Explorer / FinOps Hub', role: 'Monitorização de custos, alertas e recomendações', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Poupar 40% na fatura mensal de Cloud simplesmente desligando clusters de DEV/QA fora do horário laboral e migrando de x86 para ARM.',
    ],
  },
  {
    id: 'sso-saml-jwt-mfa',
    name: 'SSO, SAML, OIDC, JWT, RBAC/ABAC & MFA (Siglas de Identidade)',
    shortName: 'SSO / SAML / JWT / MFA',
    domainId: 'security-ai',
    submapIds: ['sa-acronyms-core', 'cybersecurity-ai'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'fingerprint',
    tags: ['sso', 'saml', 'oidc', 'oauth', 'jwt', 'rbac', 'abac', 'mfa', '2fa', 'sca', 'identidade', 'siglas', 'seguranca'],
    aliases: ['SSO', 'SAML 2.0', 'OIDC', 'JWT', 'RBAC', 'ABAC', 'MFA', '2FA', 'IdP', 'SCA'],
    oneLiner: 'Descodifica toda a sopa de siglas de login e permissões: 1 login único (SSO) com 2º fator (MFA), entregue por SAML/OIDC em tokens JWT e controlado por RBAC/ABAC.',
    shortDescription:
      'Quase toda a reunião de segurança mistura estas siglas:\n• **SSO** (*Single Sign-On*): 1 único login corporativo abre 50 apps.\n• **MFA / 2FA / SCA**: Prova extra além da password (biometria, app autenticadora).\n• **SAML 2.0** (XML clássico corporativo) vs **OIDC** (JSON moderno web/mobile sobre OAuth2).\n• **JWT**: O "passaporte digital" assinado enviado nas APIs.\n• **RBAC vs ABAC**: Permissões por Papel (ex: "Gestor") vs por Atributos dinâmicos (ex: "Gestor + Agência Porto + Horário laboral").',
    whyItExists:
      'Eliminar 40 passwords diferentes por colaborador (que acabam escritas num post-it!) e garantir que, se um colaborador sair da empresa, revogar a sua conta no **IdP** (ex: Microsoft Entra ID / Google) corta-lhe imediatamente o acesso a TODAS as aplicações em segundos!',
    businessAnalogy:
      'O **IdP** é o Ministério que emite o teu Passaporte (**JWT**) depois de validar o teu rosto e impressão digital (**MFA**). Com esse único passaporte entras em vários países/apps (**SSO**) usando o tratado moderno (**OIDC**) ou clássico (**SAML**), e cada fronteira decide a que zonas tens acesso pelo teu visto (**RBAC/ABAC**).',
    deepDive:
      'Quando escolher **OIDC (OpenID Connect)** vs **SAML 2.0**? **OIDC** é o padrão moderno (leve, JSON, nativo em Mobile, React, APIs e "Entrar com Google"). **SAML 2.0** (baseado em XML) ainda é muito usado em SaaS corporativos mais antigos (SAP, Salesforce, ServiceNow). Felizmente, Identity Providers modernos (Entra ID, Okta, Keycloak) falam ambos!',
    historicalContext:
      'SAML 2.0 nasceu em 2005 para federação empresarial web; OAuth 2.0 (2012) e OpenID Connect (2014) modernizaram a identidade para a era mobile e APIs.',
    howItWorks: [
      'Utilizador tenta abrir uma App → é redirecionado para o Identity Provider (IdP) corporativo.',
      'Faz login + confirmação MFA (ex: biometria / Microsoft Authenticator).',
      'O IdP devolve um Token assinado (JWT via OIDC ou asserção SAML).',
      'A App valida a assinatura e aplica permissões RBAC/ABAC em cada ecrã e API.',
    ],
    comparisons: [
      {
        targetName: 'IAM & OAuth2',
        targetConceptId: 'iam-oauth',
        difference: 'IAM é o domínio global de gestão de identidades; SSO, SAML, OIDC, JWT, MFA e RBAC são os protocolos e mecanismos concretos dentro do IAM.',
        whenToUse: 'Exija sempre SSO (OIDC preferencial, SAML se legacy) + MFA em 100% das novas ferramentas SaaS ou apps internas.',
      },
    ],
    vendorMappings: [
      { vendorId: 'azure', vendorName: 'Microsoft', productName: 'Microsoft Entra ID', role: 'IdP corporativo líder (SAML + OIDC + MFA)', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google', productName: 'Google Identity / Cloud IAM', role: 'OIDC (Google Sign-In) e gestão de acessos', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Integrar o futuro login do MindAtlas com "Entrar com Google" usa exatamente o protocolo OIDC + JWT!',
    ],
  },
  {
    id: 'vpc-subnet-nat-dmz',
    name: 'VPC, Sub-redes, CIDR, NAT & DMZ (Siglas de Rede Cloud/On-Prem)',
    shortName: 'VPC / CIDR / NAT / DMZ',
    domainId: 'networking',
    submapIds: ['sa-acronyms-core', 'networking-protocols'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'network',
    tags: ['vpc', 'vnet', 'subnet', 'sub-rede', 'cidr', 'nat', 'dmz', 'redes', 'privado', 'siglas', 'cloud', 'seguranca'],
    aliases: ['VPC', 'VNet', 'Subnet', 'CIDR', 'NAT Gateway', 'DMZ', 'Private Link', 'Landing Zone'],
    oneLiner: 'As 5 siglas que definem a planta arquitetónica de qualquer rede empresarial: a tua rede privada (VPC), divisões (Sub-redes/CIDR), saída segura (NAT) e zona de fronteira (DMZ).',
    shortDescription:
      '• **VPC / VNet** (*Virtual Private Cloud*): O teu terreno privado e isolado dentro da Cloud pública.\n• **Sub-rede (Subnet) & CIDR**: Fatias de endereços IP (ex: `10.20.0.0/16`) que separam zonas públicas de zonas privadas.\n• **DMZ** (*Zona Desmilitarizada*): Sala de entrada que recebe tráfego da Internet (WAF/Load Balancer), isolada das bases de dados.\n• **NAT Gateway**: Permite que servidores privados sem IP público acedam para fora (ex: descarregar atualizações) sem ninguém de fora conseguir entrar!',
    whyItExists:
      'Nunca se coloca uma base de dados ou servidor de aplicação diretamente exposto na Internet! Segmentar a rede em VPC + Sub-redes privadas + DMZ impede que um invasor que comprometa um servidor web chegue diretamente aos dados.',
    businessAnalogy:
      'A **VPC** é o condomínio fechado privado da empresa. As **Sub-redes** são os blocos (Bloco A público = **DMZ** / receção; Bloco B privado = escritórios/apps; Bloco C cofre = bases de dados). O **CIDR** é a numeração dos lotes. O **NAT** é uma porta de saída de sentido único (quem está dentro pode mandar cartas para fora, mas ninguém entra por ela!).',
    deepDive:
      'Regra clássica de arquitetura de 3 camadas (3-Tier Network) na Cloud:\n' +
      '1. **Sub-rede Pública / DMZ:** Apenas Load Balancers, WAF e NAT Gateways (têm IP público).\n' +
      '2. **Sub-rede Privada de Aplicações:** Contentores/Kubernetes/VMs (só IPs privados `10.x.x.x`).\n' +
      '3. **Sub-rede Isolada de Dados:** Bases de Dados (PostgreSQL/Oracle/Redis) — zero acesso à Internet; só aceitam ligações vindas da sub-rede de Aplicações na porta exata (ex: 5432)!',
    historicalContext:
      'Conceitos herdados da engenharia de redes física (DMZ, NAT e CIDR nos anos 1990) virtualizados por software na Cloud a partir da AWS VPC (2009).',
    howItWorks: [
      'Arquiteto planeia gamas IP sem sobreposição (CIDR) entre On-Prem e Cloud (essencial para VPN/Interconnect!).',
      'Cria VPC com sub-redes separadas por camada e por Zona de Disponibilidade (HA).',
      'Aplica Firewalls/Security Groups e Private Endpoints para serviços PaaS (sem sair à Internet).',
    ],
    comparisons: [
      {
        targetName: 'IP & Portas',
        targetConceptId: 'ip-ports',
        difference: 'IP & Portas é o endereço individual de uma máquina/serviço; VPC/CIDR/DMZ/NAT são a planta de urbanismo e segurança de toda a rede.',
        whenToUse: 'Cuidado clássico de SA: valide SEMPRE que os blocos CIDR da Cloud não colidem com os IPs privados do Data Center On-Prem antes de ligar o Interconnect!',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud VPC + Cloud NAT', role: 'VPC global única com sub-redes regionais', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon VPC + NAT Gateway + PrivateLink', role: 'Rede privada virtual padrão na AWS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Virtual Network (VNet)', role: 'Equivalente a VPC na Azure', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Landing Zone bancária com VPCs separadas para Produção, QA e Dados, ligadas via Hub-and-Spoke ao CPD On-Prem.',
    ],
  },
  {
    id: 'poc-mvp-pilot-rfp',
    name: 'PoC vs Protótipo vs MVP vs Piloto & RFI/RFP',
    shortName: 'PoC / MVP / RFP',
    domainId: 'enterprise-apps',
    submapIds: ['sa-acronyms-core'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'rocket',
    tags: ['poc', 'mvp', 'piloto', 'prototipo', 'rfi', 'rfp', 'rfq', 'compras', 'produto', 'solution architect', 'siglas'],
    aliases: ['PoC', 'MVP', 'RFP', 'RFI', 'RFQ', 'Proof of Concept', 'Minimum Viable Product', 'Piloto'],
    oneLiner: 'Distingue claramente cada etapa de validação (PoC, Protótipo, MVP, Piloto) e de contratação de fornecedores (RFI, RFP, RFQ).',
    shortDescription:
      '• **PoC (Proof of Concept):** Prova técnica rápida e descartável — *"Isto funciona mesmo?"* (ex: testar CDC do Mainframe para Cloud em 2 semanas).\n• **Protótipo:** Maqueta visual clicável (ex: Figma) para validar UX com utilizadores.\n• **MVP (Minimum Viable Product):** Primeira versão real em produção com valor mínimo para clientes reais!\n• **Piloto:** Lançamento real controlado para um grupo restrito (ex: 5 agências).\n• **RFI / RFP / RFQ:** Pedidos formais ao mercado de Informação (RFI), Proposta de solução (RFP) ou Cotação de preço (RFQ).',
    whyItExists:
      'Um dos erros mais caros em IT é colocar um **PoC** (feito à pressa sem segurança nem testes) diretamente em produção como se fosse um **MVP**, ou gastar 1 ano a construir um sistema gigante sem validar primeiro com um PoC/Protótipo!',
    businessAnalogy:
      '**PoC** = testar o motor novo numa bancada de oficina. **Protótipo** = maqueta em barro do carro. **MVP** = primeiro carro legalizado para andar na estrada (com o essencial). **Piloto** = 50 motoristas testarem o carro na cidade antes da venda nacional.',
    deepDive:
      'No papel de Solution Architect em compras tecnológicas (**RFI → RFP → PoC**):\n' +
      '1. **RFI (Request for Information):** Explorar o mercado para perceber que vendors existem e que abordagens oferecem.\n' +
      '2. **RFP (Request for Proposal):** Caderno de encargos formal com requisitos funcionais, **NFRs**, segurança e critérios de avaliação ponderados.\n' +
      '3. **PoC (Proof of Concept) / POV (Proof of Value):** Testar os 2 finalistas da RFP com dados reais teus (nunca apenas slides de vendas!) antes de assinar um contrato de 3 anos!',
    historicalContext:
      'MVP foi popularizado por Eric Ries (*The Lean Startup*, 2011); RFI/RFP/PoC são o padrão clássico de procurement e arquitetura empresarial.',
    howItWorks: [
      'Define critérios de sucesso claros ANTES de arrancar um PoC (ex: "latência < 5s e impacto MIPS < 2%").',
      'Trata o PoC como código de aprendizagem; o MVP já exige segurança, CI/CD, observabilidade e NFRs.',
      'Usa a matriz de decisão da RFP + resultados do PoC para registar a escolha num ADR.',
    ],
    comparisons: [
      {
        targetName: 'NFRs & ADRs',
        targetConceptId: 'nfr-adr-togaf',
        difference: 'Os NFRs alimentam diretamente o caderno de encargos da RFP e os critérios de sucesso do PoC.',
        whenToUse: 'Nunca assines um contrato enterprise grande só com base numa demo gravada — exige sempre um PoC com critérios objetivos!',
      },
    ],
    vendorMappings: [],
    realWorldExamples: [
      'Este próprio MindAtlas nasceu como um PoC rico para provar valor antes de escalar para MVP multi-utilizador com PostgreSQL e Google Auth!',
    ],
  },
  {
    id: 'soa-esb-bff-ddd',
    name: 'SOA, ESB, BFF, DDD & EDA (Estilos de Arquitetura)',
    shortName: 'SOA / ESB / BFF / DDD',
    domainId: 'integration-messaging',
    submapIds: ['sa-acronyms-core'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'workflow',
    tags: ['soa', 'esb', 'bff', 'ddd', 'eda', 'arquitetura', 'microsservicos', 'integracao', 'siglas', 'solution architect'],
    aliases: ['SOA', 'ESB', 'BFF', 'DDD', 'EDA', 'Event-Driven Architecture', 'Domain-Driven Design', 'Strangler Fig'],
    oneLiner: 'As siglas de padrões de arquitetura de software e integração: de ESB/SOA clássico até DDD, BFF para apps e Event-Driven (EDA).',
    shortDescription:
      '• **SOA & ESB:** Arquitetura orientada a serviços clássica (anos 2000) com um barramento central pesado (Enterprise Service Bus) — hoje muitas vezes um gargalo.\n• **DDD (Domain-Driven Design):** Desenhar o software espelhando os domínios reais do negócio (Crédito, Pagamentos, Clientes).\n• **BFF (Backend-for-Frontend):** Uma pequena camada API feita à medida para cada canal (1 BFF leve para App Mobile, outro para Web).\n• **EDA (Event-Driven Architecture):** Sistemas comunicam reagindo a eventos em tempo real (Kafka/PubSub).',
    whyItExists:
      'Permite modernizar ecossistemas complexos sem reescrever tudo num Big Bang arriscado — combinando **DDD** para definir fronteiras limpas, **EDA** para desacoplar sistemas e **Strangler Fig** para substituir sistemas legacy gradualmente.',
    businessAnalogy:
      '**ESB** é uma central telefónica antiga onde uma única telefonista tem de ligar todos os fios manualmente (se ela ficar sobrecarregada, o banco inteiro para). **EDA** é um sistema moderno de alertas em grupo onde cada departamento reage autonomamente ao que lhe interessa.',
    deepDive:
      'Como encaixam todas juntas numa arquitetura moderna:\n' +
      '• Usas **DDD (Bounded Contexts)** para decidir onde começa e acaba cada microsserviço ou domínio de dados.\n' +
      '• Usas **BFF** atrás do API Gateway para que a App Mobile faça 1 chamada rápida em vez de 8 chamadas chatas.\n' +
      '• Usas **EDA** (Kafka/PubSub) para que o sistema de Pagamentos não precise de saber quem vai consumir o evento (Fraude, ODL, Notificações, Contabilidade).',
    historicalContext:
      'SOA/ESB dominaram 2002–2012 (IBM IIB, TIBCO, Oracle OSB); DDD (Eric Evans, 2003) ganhou enorme força na era dos Microsserviços (2015+) em conjunto com BFF (Sam Newman) e EDA.',
    howItWorks: [
      'Mapeia os domínios de negócio (Event Storming / DDD).',
      'Expõe BFFs leves para Web e Mobile consumirem APIs agregadas.',
      'Substitui integrações ponto-a-ponto ou ESBs pesados por APIs REST + Event Streaming (EDA).',
    ],
    comparisons: [
      {
        targetName: 'Microsserviços & Event Streaming',
        targetConceptId: 'microservices',
        difference: 'Microsserviços + EDA + DDD são a evolução moderna, leve e descentralizada do antigo SOA + ESB centralizado.',
        whenToUse: 'Aplica a filosofia "Smart Endpoints, Dumb Pipes" (lógica nos serviços, mensageria leve no meio — nunca ponhas lógica de negócio complexa num ESB!).',
      },
    ],
    vendorMappings: [
      { vendorId: 'kafka', vendorName: 'Apache / Confluent', productName: 'Apache Kafka (EDA)', role: 'Motor de Arquitetura Orientada a Eventos', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Substituir um ESB antigo sobrecarregado por API Gateway (síncrono) + Kafka (EDA assíncrono) + BFF dedicado para a App Mobile.',
    ],
  },
  {
    id: 'acid-base-cap',
    name: 'ACID, BASE & Teorema CAP (Consistência em Dados)',
    shortName: 'ACID / BASE / CAP',
    domainId: 'databases',
    submapIds: ['sa-acronyms-core', 'databases-tree'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'database',
    tags: ['acid', 'base', 'cap', 'consistencia', 'eventual consistency', 'bases de dados', 'distribuidos', 'siglas', 'transacoes'],
    aliases: ['ACID', 'BASE', 'Teorema CAP', 'Eventual Consistency', 'Consistência Forte'],
    oneLiner: 'As leis físicas dos dados distribuídos: transações exatas tudo-ou-nada (ACID) vs escala flexível com consistência eventual (BASE / CAP).',
    shortDescription:
      '• **ACID** (*Atomicity, Consistency, Isolation, Durability*): Garantia estrita de que transações financeiras nunca ficam a meio nem perdem 1 cêntimo (PostgreSQL, Oracle, DB2).\n• **BASE** (*Consistência Eventual*): Aceita que uma cópia demore 1–2 segundos a atualizar para ganhar velocidade e escala global (ex: contagem de likes ou réplicas ODL/NoSQL).\n• **Teorema CAP**: Quando há uma quebra de rede (**P**artition) entre servidores, tens de escolher entre **C**onsistência absoluta (recusar responder desatualizado) ou **A**vailability (responder mesmo com dado de há 2 segundos).',
    whyItExists:
      'Explica porque é impossível ter simultaneamente escala planetária instantânea, latência zero e consistência forte em todas as regiões sem custo — todo Arquiteto escolhe onde precisa de ACID rigoroso e onde Consistência Eventual é perfeita!',
    businessAnalogy:
      '**ACID / CP** é levantar dinheiro no Multibanco: se não houver ligação ao saldo oficial do banco, a máquina recusa dar o dinheiro (prefere parar a arriscar saldo negativo!). **BASE / AP** é ver o número de seguidores no Instagram: se demorar 3 segundos a atualizar entre Lisboa e Nova Iorque, ninguém se importa — o importante é a app nunca parar!',
    deepDive:
      'Na prática bancária, misturas os dois intencionalmente:\n' +
      '• **Movimentar dinheiro / Débito de conta:** Exige **ACID / Consistência Forte** (nunca pode debitar duas vezes!).\n' +
      '• **Consultar histórico recente na ODL ou receber notificação Push:** **Consistência Eventual** de 1–3 segundos via CDC/Kafka é excelente e reduz drasticamente custos e acoplamento!',
    historicalContext:
      'ACID foi definido por Jim Gray nos anos 1970-80; o Teorema CAP foi formulado por Eric Brewer em 2000 e provado em 2002, fundamentando toda a era NoSQL e Cloud distribuída.',
    howItWorks: [
      'Identifica que operações exigem consistência imediata (movimentos financeiros) vs eventual (feed, pesquisa, analytics).',
      'Usa motores ACID (PostgreSQL/Oracle/Spanner) onde a exatidão imediata é inegociável.',
      'Usa replicação assíncrona / Event Streaming (BASE) para leitura escalável e ODL/ADL.',
    ],
    comparisons: [
      {
        targetName: 'RDBMS vs NoSQL',
        targetConceptId: 'rdbms',
        difference: 'RDBMS tradicionais priorizam ACID; muitos motores NoSQL distribuídos abraçaram BASE para escalar horizontalmente com menor latência.',
        whenToUse: 'Saber explicar CAP e Consistência Eventual numa reunião de arquitetura resolve instantaneamente debates entre "tempo real absoluto" e "custo razoável"!',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Spanner', role: 'BD distribuída global que alia escala horizontal com ACID forte (relógios atómicos TrueTime)', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Transferência bancária usa ACID no Core; atualização do gráfico de despesas mensais na App usa Consistência Eventual (2 segundos depois via Kafka).',
    ],
  },
  {
    id: 'mdm-sot-golden-record',
    name: 'MDM (Master Data Management) & Golden Record',
    shortName: 'MDM / Golden Record',
    domainId: 'data-architecture',
    submapIds: ['sa-acronyms-core', 'data-odl-adl-edl'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'check-circle',
    tags: ['mdm', 'master data', 'golden record', 'ssot', 'clientes', 'duplicados', 'dados', 'governacao', 'siglas', 'banca'],
    aliases: ['MDM', 'Master Data Management', 'Golden Record', 'SSOT', 'Single View of Customer', 'Dados Mestres'],
    oneLiner: 'Cria e mantém o "Registo de Ouro" único e oficial de cada Cliente, Produto ou Agência, eliminando duplicados entre 15 sistemas diferentes.',
    shortDescription:
      'Num banco grande, o cliente "João M. Silva" existe no Mainframe, no CRM, nos Seguros, nos Cartões e no Leasing — muitas vezes com moradas, telefones e NIFs ligeiramente diferentes! O **MDM** cruza, limpa, deduplica e publica o **Golden Record** (a ficha oficial única) de volta para todos os sistemas.',
    whyItExists:
      'Sem MDM, não sabes sequer quanto crédito total um grupo económico tem contigo (risco regulatório grave!), envias cartas para a morada antiga e os modelos de IA/BI contam o mesmo cliente 3 vezes.',
    businessAnalogy:
      'É o Registo Civil central da empresa: em vez de cada departamento manter a sua própria versão da morada do João, existe uma única certidão oficial (Golden Record) que todos consultam e atualizam sob regras rígidas.',
    deepDive:
      'O MDM foca-se em **Dados Mestres** (entidades de negócio de longa duração que mudam pouco mas são usadas em todo o lado: *Clientes, Empresas/Grupos Económicos, Produtos, Agências, Fornecedores*) — distinto de **Dados Transacionais** (os milhões de pagamentos diários). Trabalha lado a lado com a **Data Governance**, **ODL** e **EDL**.',
    historicalContext:
      'Tornou-se disciplina central nos anos 2000 após fusões bancárias deixarem múltiplos sistemas core com bases de clientes duplicadas.',
    howItWorks: [
      'Ingere registos de clientes/produtos de todos os sistemas de origem.',
      'Aplica algoritmos de Match & Merge (deteta que "João Silva" e "J. M. Silva" com o mesmo NIF são a mesma pessoa).',
      'Aplica regras de sobrevivência (ex: "a morada validada por Cartão de Cidadão ganha sobre a do formulário web").',
      'Publica o Golden Record (ID único corporativo) para a ODL, CRM, CDP e EDL.',
    ],
    comparisons: [
      {
        targetName: 'CDP vs MDM',
        targetConceptId: 'cdp',
        difference: 'MDM é o registo mestre oficial, rigoroso e auditável de entidades corporativas (Clientes/Produtos/Grupos para Risco, Core e Compliance); CDP foca-se em eventos digitais e ativação rápida de Marketing.',
        whenToUse: 'Obrigatório em bancos e grandes grupos multi-empresa para cumprimento regulatório (KYC/AML/Risco) e verdadeira visão 360º.',
      },
    ],
    vendorMappings: [
      { vendorId: 'collibra', vendorName: 'Informatica / Reltio / SAP', productName: 'Informatica MDM / Reltio / SAP MDG', role: 'Plataformas líderes de Master Data Management', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Consolidar automaticamente um cliente particular que também é sócio de 3 PMEs para calcular a exposição total de risco do grupo.',
    ],
  },
  {
    id: 'dora-nis2-bcbs239',
    name: 'DORA, NIS2, RGPD, BCBS 239 & EU AI Act (Siglas Regulatórias)',
    shortName: 'DORA / NIS2 / RGPD',
    domainId: 'security-ai',
    submapIds: ['sa-acronyms-core', 'cybersecurity-ai'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'shield-alert',
    tags: ['dora', 'nis2', 'rgpd', 'gdpr', 'bcbs239', 'eu ai act', 'psd2', 'pci-dss', 'regulacao', 'compliance', 'banca', 'siglas'],
    aliases: ['DORA', 'NIS2', 'RGPD', 'GDPR', 'BCBS 239', 'EU AI Act', 'PCI-DSS', 'ISO 27001'],
    oneLiner: 'O mapa das 6 grandes siglas regulatórias europeias que moldam diretamente o desenho de qualquer arquitetura na banca e grandes empresas.',
    shortDescription:
      'Na Europa (e especialmente na banca!), a regulação define requisitos técnicos obrigatórios:\n• **DORA**: Resiliência Operacional Digital bancária (DR testado, gestão de risco de fornecedores Cloud, reporte rápido de incidentes).\n• **RGPD / GDPR**: Privacidade e proteção de dados pessoais (consentimento, minimização, mascaramento PII).\n• **BCBS 239**: Rigor, qualidade e linhagem auditável de dados de risco bancário.\n• **EU AI Act**: Classificação de risco e governação obrigatória de sistemas de IA.\n• **PCI-DSS**: Segurança estrita para quem processa cartões de pagamento.\n• **NIS2**: Cibersegurança reforçada para infraestruturas críticas.',
    whyItExists:
      'Ignorar uma destas siglas no início de um projeto obriga a redesenhar toda a arquitetura antes de ir para produção — ou expõe a instituição a sanções milionárias e bloqueio pelo regulador (Banco de Portugal / BCE / CNPD).',
    businessAnalogy:
      'São o código de construção anti-sísmica, normas de incêndio e licenciamento sanitário: o arquiteto tem de os incluir logo na primeira planta, nunca depois de o prédio estar construído!',
    deepDive:
      'Impacto direto na arquitetura de soluções:\n' +
      '• **DORA (em vigor desde jan 2025):** Exige **Exit Strategy** (plano realista para sair de um Hyperscaler Cloud crítico se necessário!), testes periódicos de resiliência/DR, monitorização SIEM 24/7 e controlo de terceiros.\n' +
      '• **BCBS 239:** É o motivo principal pelo qual bancos investem forte em **EDL**, **Data Lineage** e **Data Quality**.\n' +
      '• **EU AI Act:** Scoring de crédito e recrutamento são *Alto Risco* — exigem explicabilidade, logs imutáveis, avaliação de enviesamento e supervisão humana (MLOps + Model Armor).',
    historicalContext:
      'BCBS 239 nasceu em 2013 pós-crise financeira; RGPD entrou em vigor em 2018; NIS2 e DORA entraram em aplicação na UE em 2024–2025; o EU AI Act tem aplicação faseada entre 2024 e 2027.',
    howItWorks: [
      'Envolve Compliance, DPO (Privacidade) e Cibersegurança logo na fase de desenho (Privacy & Security by Design).',
      'Mapeia cada requisito legal a controlos técnicos concretos (Cifragem CMEK, DR multi-região, DLP, Linhagem, Exit Plan).',
      'Mantém evidências automáticas via IaC, SIEM e Data Catalog para auditorias.',
    ],
    comparisons: [
      {
        targetName: 'PII & Data Governance',
        targetConceptId: 'pii-compliance',
        difference: 'DORA/RGPD/BCBS 239/AI Act são as leis europeias; Data Governance, PII Masking, Zero Trust e SIEM são os controlos técnicos que provam o cumprimento.',
        whenToUse: 'Falar fluentemente de DORA, RGPD, BCBS 239 e EU AI Act numa apresentação técnica conquista imediatamente a confiança de Compliance, Risco e Administração.',
      },
    ],
    vendorMappings: [],
    realWorldExamples: [
      'Definir uma estratégia de formatos abertos (Apache Iceberg) e contentores (Kubernetes) para responder diretamente ao requisito de "Exit Strategy" da DORA.',
    ],
    keyTakeaway: 'Na banca europeia, Compliance não é burocracia no fim do projeto — é um NFR de primeira classe que guia a arquitetura desde o Dia 1.',
  },
];
