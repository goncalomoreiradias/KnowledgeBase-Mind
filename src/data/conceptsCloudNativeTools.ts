import type { Concept } from '../types/schema';

export const CONCEPTS_CLOUD_NATIVE_TOOLS: Concept[] = [
  {
    id: 'managed-kubernetes-gke-aks-eks',
    name: 'Kubernetes Gerido na Cloud (GKE, AKS, EKS & OpenShift)',
    shortName: 'GKE / AKS / EKS',
    domainId: 'cloud-models',
    submapIds: ['cloud-onprem', 'devops-platform', 'silicon-to-cloud'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'boxes',
    tags: ['gke', 'aks', 'eks', 'openshift', 'kubernetes', 'k8s', 'cloud', 'containers', 'gcp', 'azure', 'aws', 'autopilot', 'siglas'],
    aliases: ['GKE', 'AKS', 'EKS', 'Google Kubernetes Engine', 'Azure Kubernetes Service', 'Amazon EKS', 'Red Hat OpenShift'],
    oneLiner: 'As versões geridas de Kubernetes dos grandes fornecedores: GKE (Google), AKS (Microsoft Azure), EKS (AWS) e OpenShift (Red Hat On-Prem/Híbrido).',
    shortDescription:
      'Instalar e manter o "cérebro" (Control Plane) do Kubernetes manualmente é complexo e arriscado. Por isso, cada Hyperscaler oferece o seu **Kubernetes Gerido (PaaS)**: **GKE** na Google Cloud, **AKS** na Microsoft Azure, **EKS** na AWS e **OpenShift** (Red Hat) muito adotado em bancos On-Premises e Híbridos.',
    whyItExists:
      'Quando lês uma publicação a falar em **GKE** ou **AKS**, estão simplesmente a falar de correr contentores em Kubernetes sem a equipa ter de gerir o Control Plane, atualizações críticas de segurança do cluster ou alta disponibilidade dos mestres — mantendo ainda assim portabilidade de contentores entre Clouds!',
    businessAnalogy:
      'Se o **Kubernetes** é o padrão universal de um aeroporto internacional, o **GKE**, **AKS** e **EKS** são aeroportos construídos e operados pela Google, Microsoft e Amazon respetivamente: os teus aviões (contentores Docker) aterram em qualquer um deles, mas não tens de gerir a torre de controlo nem asfaltar as pistas.',
    deepDive:
      'Comparação prática entre os 4 gigantes que vais ouvir em todas as reuniões:\n' +
      '• **GKE (Google Kubernetes Engine — GCP):** Amplamente considerado o mais maduro e automatizado (a Google inventou o Kubernetes!). Destaca-se pelo modo **GKE Autopilot**, onde nem geres os servidores Worker — pagas apenas pelos Pods que correm.\n' +
      '• **AKS (Azure Kubernetes Service — Microsoft):** Control Plane gratuito no tier base, integração nativa excelente com **Microsoft Entra ID**, Azure DevOps e empresas já fortemente Microsoft.\n' +
      '• **EKS (Amazon Elastic Kubernetes Service — AWS):** Integração profunda com o ecossistema AWS (IAM, ALB, Fargate serverless nodes), muito usado em organizações centradas em AWS.\n' +
      '• **Red Hat OpenShift (IBM):** Plataforma empresarial "com pilhas incluídas" (segurança reforçada, CI/CD, registry e suporte corporativo) que corre **On-Premises** nos CPDs dos bancos e também na Cloud (ROSA/ARO).',
    historicalContext:
      'A Google lançou o **GKE** em 2015 (pouco depois de abrir o Kubernetes ao mundo); a Microsoft lançou o **AKS** em 2017 e a AWS o **EKS** em 2018. Hoje são a base de computação padrão para microsserviços empresariais.',
    howItWorks: [
      'O Hyperscaler gere automaticamente o Control Plane (etcd, API Server, Scheduler) em alta disponibilidade.',
      'A equipa define Node Pools (VMs ou modo Serverless/Autopilot) via Terraform.',
      'Pipelines CI/CD ou GitOps (ArgoCD) publicam os contentores no cluster usando o mesmo formato padrão Kubernetes YAML/Helm.',
    ],
    comparisons: [
      {
        targetName: 'Kubernetes Base vs Serverless Containers (Cloud Run / Fargate)',
        targetConceptId: 'kubernetes',
        difference: 'GKE/AKS/EKS dão todo o poder do ecossistema Kubernetes (Service Mesh, operadores, multi-cloud); Cloud Run / Container Apps são ainda mais simples se só precisas de correr poucas APIs HTTP sem gerir clusters.',
        whenToUse: 'Use GKE/AKS/EKS (ou OpenShift On-Prem) em plataformas com dezenas de microsserviços; use Cloud Run / Fargate para equipas pequenas ou serviços isolados.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'GKE (Standard & Autopilot)', role: 'Kubernetes gerido pioneiro e mais automatizado', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'AKS (Azure Kubernetes Service)', role: 'Kubernetes gerido nativo no ecossistema Microsoft', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon EKS', role: 'Kubernetes gerido integrado com serviços AWS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'ibm', vendorName: 'Red Hat / IBM', productName: 'Red Hat OpenShift', role: 'Plataforma Kubernetes empresarial líder em Banca On-Prem/Híbrida', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Um banco português corre o núcleo de APIs internas em OpenShift On-Premises e os novos canais digitais + plataforma de IA em GKE ou AKS na Cloud, reutilizando os mesmos contentores Docker!',
    ],
    keyTakeaway: 'GKE (Google) = AKS (Azure) = EKS (AWS) = o mesmo Kubernetes gerido pela respetiva Cloud, libertando a equipa da manutenção do Control Plane.',
  },
  {
    id: 'service-mesh-istio',
    name: 'Service Mesh (Istio / Envoy) & mTLS Interno',
    shortName: 'Service Mesh (Istio)',
    domainId: 'networking',
    submapIds: ['devops-platform', 'cybersecurity-ai'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'network',
    tags: ['service mesh', 'istio', 'envoy', 'linkerd', 'mtls', 'kubernetes', 'gke', 'aks', 'eks', 'microsservicos', 'zero trust', 'canary'],
    aliases: ['Istio', 'Envoy', 'Linkerd', 'Cilium', 'Sidecar Proxy', 'East-West Traffic'],
    oneLiner: 'Camada transparente de rede dentro do Kubernetes que cifra automaticamente todo o tráfego entre microsserviços (mTLS), faz retries e lançamentos Canary.',
    shortDescription:
      'Quando tens 80 microsserviços dentro de GKE/AKS/EKS a falar uns com os outros ("tráfego Este-Oeste"), programar cifragem mTLS, reintentos, limites de tempo e telemetria em cada linguagem (Java, Python, Go) é impraticável. Um **Service Mesh** (ex: **Istio** + proxy **Envoy**) trata disso tudo automaticamente fora do código da aplicação!',
    whyItExists:
      'Implementa **Zero Trust** real dentro do cluster (certificados mTLS automáticos renovados a cada hora entre todos os serviços) e permite libertar novas versões gradualmente (ex: "envia 5% do tráfego para a v2 e 95% para a v1") sem alterar o código.',
    businessAnalogy:
      'É como colocar um tradutor/segurança pessoal blindado (proxy Envoy) à porta de cada departamento do edifício: os funcionários falam normalmente, e os seguranças tratam de cifrar cada envelope, confirmar crachás (mTLS) e registar todas as entregas.',
    deepDive:
      'Tradicionalmente funcionava injetando um pequeno contentor auxiliar (**Sidecar Envoy**) junto de cada Pod; as versões mais recentes (**Istio Ambient Mode** / **Cilium eBPF**) eliminam até o overhead dos sidecars operando diretamente no nível do nó Linux.',
    historicalContext:
      'O **Istio** foi lançado em 2017 por Google, IBM e Lyft (criadora do Envoy), tornando-se o padrão de referência para malhas de serviços em Kubernetes empresarial.',
    howItWorks: [
      'O Control Plane do Service Mesh distribui certificados criptográficos efémeros e regras de tráfego.',
      'Todo o tráfego entre microsserviços passa automaticamente por túneis **mTLS** cifrados e autenticados.',
      'Exporta automaticamente métricas de latência, taxa de erros e mapas de dependências para Observabilidade (Grafana/Datadog).',
    ],
    comparisons: [
      {
        targetName: 'API Gateway',
        targetConceptId: 'api-gateway',
        difference: 'O API Gateway gere o tráfego de entrada **Norte-Sul** (Clientes externos/Apps → Empresa); o Service Mesh gere o tráfego interno **Este-Oeste** (Microsserviço A ↔ Microsserviço B dentro do cluster).',
        whenToUse: 'Só adote Service Mesh quando tiver dezenas de microsserviços ou exigência rigorosa de mTLS interno Zero Trust — em arquiteturas pequenas adiciona complexidade desnecessária.',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'CNCF', productName: 'Istio / Envoy / Cilium', role: 'Padrões open-source de Service Mesh', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Service Mesh (GKE)', role: 'Istio totalmente gerido na Google Cloud', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Exigir mTLS automático e políticas "o serviço de Marketing nunca pode falar diretamente com o serviço de Transferências" dentro de um cluster bancário GKE/AKS.',
    ],
  },
  {
    id: 'gitops-helm-argocd',
    name: 'GitOps, Helm & ArgoCD (Deploy Declarativo)',
    shortName: 'GitOps / ArgoCD / Helm',
    domainId: 'devops-platform',
    submapIds: ['devops-platform'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'git-merge',
    tags: ['gitops', 'argocd', 'helm', 'flux', 'kubernetes', 'gke', 'aks', 'eks', 'deploy', 'cicd', 'devops'],
    aliases: ['GitOps', 'ArgoCD', 'Helm Charts', 'FluxCD', 'Declarative Deploy'],
    oneLiner: 'Empacota aplicações Kubernetes (Helm) e sincroniza automaticamente o cluster a partir do Git (ArgoCD), impedindo alterações manuais fora de auditoria.',
    shortDescription:
      'Em **GitOps**, o repositório Git é a única fonte de verdade do que deve correr em produção (GKE/AKS/EKS). Um agente dentro do cluster (**ArgoCD** ou **Flux**) compara continuamente o cluster com o Git: se alguém fizer uma alteração manual indevida em produção, o ArgoCD deteta o desvio (*Drift*) e corrige automaticamente!',
    whyItExists:
      'Aumenta drasticamente a segurança (o pipeline CI externo já nem precisa de credenciais de administrador no cluster de produção!) e oferece rollback completo em 1 clique (basta fazer `git revert`).',
    businessAnalogy:
      'É como um maestro robótico que lê a partitura oficial trancada num cofre (Git) a cada minuto: se algum músico tocar uma nota fora da partitura, é corrigido automaticamente.',
    deepDive:
      '• **Helm:** O "gestor de pacotes" do Kubernetes — empacota dezenas de ficheiros YAML repetitivos num **Helm Chart** parametrizável (ex: valores diferentes para DEV, QA e PROD).\n' +
      '• **ArgoCD:** Motor GitOps visual (CNCF) que faz *Pull* seguro a partir do Git para múltiplos clusters (ex: GKE + AKS + OpenShift simultaneamente).',
    historicalContext:
      'Termo cunhado pela Weaveworks em 2017; o **ArgoCD** e o **Helm** tornaram-se projetos graduados da CNCF e padrão de engenharia em plataformas Kubernetes modernas.',
    howItWorks: [
      'Pipeline CI testa o código, gera a nova Imagem Docker e atualiza a versão no repositório Git de configuração.',
      'O ArgoCD dentro do cluster GKE/AKS/EKS deteta o novo commit no Git.',
      'Aplica o Helm Chart de forma controlada e monitoriza a saúde dos Pods, revertendo se falhar.',
    ],
    comparisons: [
      {
        targetName: 'CI/CD Tradicional (Push)',
        targetConceptId: 'cicd-devops',
        difference: 'No CD clássico, o pipeline externo faz "Push" para o cluster (exigindo chaves admin fora do cluster). No GitOps (Pull), o agente dentro do cluster puxa alterações aprovadas do Git e vigia desvios 24/7.',
        whenToUse: 'Padrão ouro para equipas que operam múltiplos clusters Kubernetes (GKE/AKS/EKS/OpenShift).',
      },
    ],
    vendorMappings: [
      { vendorId: 'kubernetes', vendorName: 'CNCF', productName: 'ArgoCD & Helm', role: 'Padrões open-source de GitOps e empacotamento K8s', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'github', vendorName: 'GitHub / GitLab', productName: 'GitOps Repos', role: 'Fonte única auditável de configuração', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Gerir 120 microsserviços em 3 ambientes (DEV, QA, PROD) com trilha completa de auditoria no Git para conformidade DORA.',
    ],
  },
  {
    id: 'data-orchestration-airflow-dbt',
    name: 'Orquestração & Transformação de Dados (Airflow, dbt & Dataform)',
    shortName: 'Airflow & dbt',
    domainId: 'data-architecture',
    submapIds: ['data-odl-adl-edl', 'devops-platform'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'workflow',
    tags: ['airflow', 'composer', 'dbt', 'dataform', 'dag', 'orquestracao', 'elt', 'sql', 'pipelines', 'dados', 'adf'],
    aliases: ['Apache Airflow', 'Cloud Composer', 'dbt', 'Dataform', 'DAG', 'ADF', 'Azure Data Factory', 'Step Functions'],
    oneLiner: 'O "relógio maestro" que agenda e encadeia pipelines de dados (Airflow / ADF) e a engenharia SQL modular com testes automáticos (dbt / Dataform).',
    shortDescription:
      'Numa plataforma de dados real existem centenas de tarefas com dependências estritas ("só calcula o KPI de Risco DEPOIS de a carga do Mainframe e do CRM terminarem sem erros!"). O **Apache Airflow** orquestra esta sequência (**DAGs**), enquanto o **dbt** (ou **Dataform** na GCP) transforma tabelas em SQL dentro do Data Warehouse com versionamento Git, testes de qualidade e linhagem automática.',
    whyItExists:
      'Sem orquestração e transformação estruturada, acabas com centenas de scripts soltos a correr a horas aleatórias que falham em silêncio e geram dashboards com dados incompletos ou errados.',
    businessAnalogy:
      '**Airflow** é o diretor de tráfego ferroviário que garante que o comboio B só parte depois de o comboio A chegar à estação e descarregar. **dbt / Dataform** é a cozinha moderna com receitas padronizadas, controlo de higiene (testes automáticos) e ficha técnica de cada prato.',
    deepDive:
      'A combinação **Airflow + dbt (ou Dataform)** é hoje o coração do *Modern Data Stack*:\n' +
      '• **DAG (Directed Acyclic Graph):** O grafo de dependências de tarefas no Airflow (com retries automáticos, alertas no Slack/Teams e re-execução limpa de dias falhados).\n' +
      '• **dbt (data build tool) / Dataform:** Traz boas práticas de engenharia de software (Git, Pull Requests, testes automáticos como `not_null` e `unique`, documentação e grafo de linhagem) diretamente para quem escreve SQL nas camadas **Bronze → Silver (EDL) → Gold (ADL)**!',
    historicalContext:
      'O **Airflow** foi criado pela Airbnb em 2014 (hoje Apache); o **dbt** nasceu em 2016 e criou a profissão de *Analytics Engineer*. Na Azure é muito comum ver o **ADF (Azure Data Factory)** no papel de orquestrador.',
    howItWorks: [
      'Airflow / Cloud Composer / ADF dispara o fluxo (ex: às 04h00 ou após evento de chegada de ficheiro).',
      'Valida a ingestão na camada Raw/Bronze.',
      'Executa modelos **dbt / Dataform** que transformam e testam a qualidade na EDL e ADL em SQL.',
      'Se algum teste de qualidade falhar, trava a publicação para o BI e alerta imediatamente a equipa!',
    ],
    comparisons: [
      {
        targetName: 'ETL/ELT & Streaming (Dataflow/Spark)',
        targetConceptId: 'etl-elt',
        difference: 'Spark/Dataflow são os *motores* que processam os dados; Airflow é o *maestro* que agenda e coordena quando cada motor corre; dbt/Dataform organizam e testam as transformações SQL.',
        whenToUse: 'Use Airflow (Composer/MWAA) ou ADF para orquestrar pipelines complexas e dbt/Dataform para toda a camada de transformação SQL (EDL → ADL).',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Composer (Airflow) & Dataform', role: 'Airflow gerido e transformação SQL nativa para BigQuery', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon MWAA & Step Functions', role: 'Airflow gerido e orquestração serverless na AWS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Data Factory (ADF)', role: 'Orquestração e ingestão de dados padrão na Azure', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Cadeia diária bancária no Cloud Composer (Airflow) que aguarda o fecho do Mainframe, corre validação de qualidade, transforma 200 tabelas via dbt/Dataform e só então atualiza os relatórios do Comité Executivo.',
    ],
  },
  {
    id: 'secrets-kms-vault',
    name: 'Cofres de Segredos & Chaves (Secret Manager, Vault & KMS)',
    shortName: 'Segredos & KMS',
    domainId: 'security-ai',
    submapIds: ['cybersecurity-ai', 'devops-platform'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'key',
    tags: ['secrets', 'vault', 'secret manager', 'key vault', 'kms', 'hsm', 'cmek', 'passwords', 'api keys', 'chaves', 'seguranca'],
    aliases: ['HashiCorp Vault', 'Secret Manager', 'Azure Key Vault', 'AWS Secrets Manager', 'KMS', 'HSM', 'CMEK'],
    oneLiner: 'Cofres digitais blindados que guardam, rodam automaticamente e auditam passwords, chaves API, certificados e chaves de cifragem — eliminando segredos no código.',
    shortDescription:
      'Uma das regras nº 1 de cibersegurança é: **nunca escrever passwords, chaves API ou certificados dentro do código ou ficheiros Git!** Os **Gestores de Segredos** (Secret Manager, Key Vault, HashiCorp Vault) entregam esses segredos de forma segura em memória às aplicações autorizadas, enquanto o **KMS / HSM** gere as chaves criptográficas mestras (CMEK).',
    whyItExists:
      'Fugas de credenciais em repositórios Git são uma das maiores causas mundiais de invasões na Cloud! Cofres centralizados garantem rotação automática de passwords (ex: a cada 30 dias), auditoria de quem leu cada segredo e revogação imediata.',
    businessAnalogy:
      'É o cofre bancário com fechadura biométrica e registo de entradas: em vez de cada funcionário levar uma cópia da chave de casa no bolso (no código), pede acesso temporário ao cofre que regista hora, pessoa e muda a combinação automaticamente todos os meses.',
    deepDive:
      'Distingue duas peças complementares:\n' +
      '• **Secrets Manager / Key Vault / HashiCorp Vault:** Guarda **segredos aplicacionais** (strings de ligação à BD, chaves API de terceiros, certificados TLS).\n' +
      '• **KMS (Key Management Service) & HSM (Hardware Security Module):** Gere as **chaves matemáticas de cifragem** que cifram discos, buckets e bases de dados. Na banca exige-se frequentemente **CMEK** (*Customer-Managed Encryption Keys*), onde o banco controla a sua própria chave mestra e pode revogá-la quando quiser!',
    historicalContext:
      'O **HashiCorp Vault** (2015) popularizou a gestão dinâmica de segredos multi-cloud; hoje AWS, GCP e Azure oferecem serviços nativos profundamente integrados com IAM e Kubernetes (Workload Identity).',
    howItWorks: [
      'A aplicação no GKE/AKS/EKS autentica-se usando a sua identidade gerida (Workload Identity — sem password inicial!).',
      'Pede o segredo (ex: chave de API de pagamentos) ao Secret Manager / Key Vault em tempo de execução.',
      'O cofre verifica permissões IAM, regista na auditoria (SIEM) e devolve o segredo em memória cifrada.',
    ],
    comparisons: [
      {
        targetName: 'Cifragem (TLS / AES)',
        targetConceptId: 'tls-encryption',
        difference: 'TLS/AES são os algoritmos que cifram os dados; o KMS/Vault é o cofre seguro onde vivem e rodam as chaves que trancam e destrancam essa cifragem.',
        whenToUse: 'Obrigatório em 100% das aplicações em produção — combine com scanners automáticos no CI/CD que bloqueiam qualquer segredo acidental no Git.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Secret Manager & Cloud KMS / HSM', role: 'Gestão nativa de segredos e chaves CMEK na GCP', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Key Vault', role: 'Cofre unificado de segredos, chaves e certificados na Azure', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'AWS Secrets Manager & KMS', role: 'Cofre de segredos com rotação automática e KMS na AWS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'terraform', vendorName: 'HashiCorp / IBM', productName: 'HashiCorp Vault', role: 'Cofre agnóstico líder para ambientes Híbridos e Multi-Cloud', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Um banco exige CMEK em HSM certificado (FIPS 140-3) para cifrar todas as tabelas do BigQuery/Snowflake na Cloud.',
    ],
  },
  {
    id: 'cloud-service-equivalence',
    name: 'Mapa Equivalente dos Hyperscalers (AWS vs GCP vs Azure)',
    shortName: 'AWS vs GCP vs Azure',
    domainId: 'cloud-models',
    submapIds: ['cloud-onprem', 'sa-acronyms-core'],
    level: 'Fundamental',
    paradigm: 'Cloud',
    icon: 'cloud-cog',
    tags: ['aws', 'gcp', 'azure', 'hyperscalers', 'equivalencia', 'ec2', 's3', 'gcs', 'adls', 'eks', 'gke', 'aks', 'rds', 'bigquery', 'multi-cloud', 'siglas'],
    aliases: ['AWS vs Azure vs GCP', 'Cloud Rosetta Stone', 'Equivalência Cloud', 'Multi-Cloud Mapping', 'EC2 vs GCE'],
    oneLiner: 'A "Pedra de Roseta" da Cloud: traduz instantaneamente o nome de cada serviço entre AWS, Google Cloud (GCP) e Microsoft Azure.',
    shortDescription:
      'Os três grandes Hyperscalers oferecem blocos arquiteturais quase equivalentes — mas dão-lhes nomes e siglas diferentes! Saber traduzir **EKS ↔ GKE ↔ AKS**, **S3 ↔ GCS ↔ Blob/ADLS**, **EC2 ↔ Compute Engine ↔ Azure VMs** ou **RDS ↔ Cloud SQL ↔ Azure SQL** permite-te ler qualquer diagrama de qualquer empresa sem hesitar.',
    whyItExists:
      'Muitas pessoas ficam bloqueadas ao ler um artigo ou proposta técnica só porque diz *EC2*, *S3*, *GKE*, *AKS* ou *ADF* — quando na verdade já conhecem o conceito base (VM, Object Storage, Kubernetes Gerido, Orquestração de Dados)!',
    businessAnalogy:
      'É como mudar de carro entre Mercedes, BMW e Audi: cada marca inventa um nome comercial diferente para o GPS, cruise control e caixa automática, mas os pedais, o volante e a lógica de condução são exatamente os mesmos!',
    deepDive:
      '**Tabela de Tradução Rápida (AWS | Google Cloud | Microsoft Azure):**\n' +
      '• **VMs (IaaS):** `EC2` | `Compute Engine (GCE)` | `Azure Virtual Machines`\n' +
      '• **Kubernetes Gerido:** `EKS` | `GKE` | `AKS` *(On-Prem: OpenShift)*\n' +
      '• **Contentores Serverless:** `AWS Fargate` | `Cloud Run` | `Azure Container Apps`\n' +
      '• **Funções Serverless:** `AWS Lambda` | `Cloud Run Functions` | `Azure Functions`\n' +
      '• **Object Storage (Buckets):** `Amazon S3` | `Cloud Storage (GCS)` | `Azure Blob / ADLS`\n' +
      '• **BD Relacional Gerida:** `Amazon RDS / Aurora` | `Cloud SQL / AlloyDB` | `Azure SQL / Flexible Server`\n' +
      '• **Data Warehouse (OLAP):** `Amazon Redshift` | `BigQuery` | `Microsoft Fabric / Synapse`\n' +
      '• **Event Streaming:** `MSK / Kinesis` | `Cloud Pub/Sub` | `Azure Event Hubs`\n' +
      '• **IA Generativa Enterprise:** `Amazon Bedrock` | `Vertex AI` | `Azure AI Foundry / OpenAI`\n' +
      '• **Rede Privada & Fibra:** `VPC + Direct Connect` | `VPC + Cloud Interconnect` | `VNet + ExpressRoute`\n' +
      '• **Cofre de Segredos:** `Secrets Manager + KMS` | `Secret Manager + KMS` | `Azure Key Vault`',
    historicalContext:
      'Com a estratégia Multi-Cloud (impulsionada também por resiliência e regulação DORA na Europa), os Arquitetos de Soluções trabalham cada vez mais de forma agnóstica — desenhando primeiro o conceito e só depois mapeando para AWS, GCP ou Azure.',
    howItWorks: [
      'Desenha sempre a arquitetura primeiro com blocos agnósticos (ex: "Kubernetes Gerido + Object Storage + BD Relacional + Event Streaming").',
      'Usa esta matriz de tradução para mapear rapidamente para a Cloud escolhida pelo cliente ou banco.',
      'Mantém portabilidade preferindo padrões abertos por baixo (Containers, PostgreSQL, Kafka, Apache Iceberg, Terraform).',
    ],
    comparisons: [
      {
        targetName: 'Cloud Computing (Conceito Agnóstico)',
        targetConceptId: 'cloud-computing',
        difference: 'Cloud Computing explica o paradigma (IaaS/PaaS/SaaS); esta matriz traduz os nomes concretos das siglas comerciais de cada fornecedor.',
        whenToUse: 'Guarda esta folha de consulta para qualquer reunião com equipas AWS, GCP ou Azure!',
      },
    ],
    vendorMappings: [
      { vendorId: 'aws', vendorName: 'AWS', productName: 'EC2 · EKS · S3 · RDS · Lambda · Bedrock', role: 'Ecossistema líder histórico em amplitude de serviços', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'GCE · GKE · GCS · BigQuery · Cloud Run · Vertex AI', role: 'Referência em Dados, Kubernetes e IA', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'VMs · AKS · ADLS · Fabric · Entra ID · Azure OpenAI', role: 'Líder na integração empresarial Microsoft', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Traduzir uma arquitetura de referência desenhada em AWS (EKS + S3 + MSK + RDS) para Google Cloud (GKE + GCS + Pub/Sub + Cloud SQL) ou Azure (AKS + ADLS + Event Hubs + Azure PostgreSQL) em 5 minutos.',
    ],
    keyTakeaway: 'Domina os conceitos agnósticos uma única vez — depois AWS, GCP e Azure passam a ser apenas vocabulários diferentes para os mesmos blocos!',
  },
];
