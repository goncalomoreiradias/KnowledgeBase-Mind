import type { Concept } from '../types/schema';

export const CONCEPTS_SILICON_SOFTWARE_DEVOPS: Concept[] = [
  // ======================== SILICON, HARDWARE & OS ========================
  {
    id: 'silicon-chip-cpu',
    name: 'Chip de Silício & CPU (x86 vs ARM)',
    shortName: 'CPU & Silício',
    domainId: 'silicon-os',
    submapIds: ['silicon-to-cloud'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'microchip',
    tags: ['chip', 'silicio', 'cpu', 'transistor', 'x86', 'arm', 'intel', 'amd', 'apple silicon', 'hardware'],
    aliases: ['Processador', 'CPU', 'Microprocessador', 'x86', 'ARM', 'Silício', 'Transístores'],
    oneLiner: 'O cérebro físico de silício com milhares de milhões de interruptores microscópicos (transístores) que executam instruções binárias (0 e 1).',
    shortDescription:
      'No nível mais baixo de todo o IT está um pequeno quadrado de silício gravado a nanómetros com milhares de milhões de transístores (interruptores elétricos ligados=1 / desligados=0). A CPU lê instruções sequenciais da memória e faz cálculos, decisões lógicas e coordenação de todo o computador.',
    whyItExists:
      'Todo o software do mundo — desde uma App de banco a um modelo de IA — acaba traduzido em milhares de milhões de operações elétricas simples por segundo dentro do silício. A arquitetura do chip define velocidade, consumo de energia e custo na Cloud!',
    businessAnalogy:
      'Uma CPU é como um chef de cozinha genial com alguns assistentes (núcleos/cores) extremamente rápidos e versáteis: consegue fazer qualquer receita complexa passo a passo com máxima precisão, mas um passo de cada vez por núcleo.',
    deepDive:
      'Hoje o mundo divide-se em duas grandes arquiteturas de CPU: **x86 (Intel / AMD)** — historicamente dominante em PCs e servidores empresariais, muito potente mas consome mais energia; e **ARM (Apple M-series, AWS Graviton, Google Axion, telemóveis)** — desenhada para máxima eficiência energética (performance por watt). Na Cloud atual, migrar contentores/servidores de x86 para chips ARM costuma poupar 20%–35% na fatura com igual ou melhor performance!',
    historicalContext:
      'O transístor foi inventado nos Bell Labs em 1947; a Intel lançou o primeiro microprocessador comercial (4004) em 1971. Durante 50 anos a "Lei de Moore" duplicou os transístores a cada ~2 anos, permitindo encolher um computador de uma sala inteira para um smartwatch.',
    howItWorks: [
      'A eletricidade flui por portas lógicas microscópicas (AND, OR, NOT) feitas de transístores de silício.',
      'Um relógio interno (Clock, ex: 3.5 GHz = 3,5 mil milhões de ciclos/seg) sincroniza os cálculos.',
      'A CPU busca instruções na RAM (Fetch), descodifica-as (Decode) e executa-as (Execute) nos seus vários núcleos (Cores).',
      'Caches minúsculas dentro do próprio chip (L1/L2/L3) evitam esperar pela memória RAM.',
    ],
    comparisons: [
      {
        targetName: 'GPUs & TPUs (Chips de IA)',
        targetConceptId: 'gpu-tpu-ai-chips',
        difference: 'CPU tem poucos núcleos (4–128) super-inteligentes para tarefas variadas sequenciais; GPU tem milhares de núcleos mais simples desenhados para fazer a mesma conta matemática em paralelo.',
        whenToUse: 'Use CPU para servidores web, bases de dados e lógica de negócio; use GPU/TPU para treinar e correr modelos de IA e vídeo/3D.',
      },
    ],
    vendorMappings: [
      { vendorId: 'intel', vendorName: 'Intel / AMD', productName: 'Xeon / EPYC (x86)', role: 'CPUs dominantes em servidores corporativos', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'arm', vendorName: 'ARM / AWS / Google', productName: 'Graviton / Axion / Apple Silicon', role: 'CPUs de alta eficiência energética na Cloud e Mobile', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Um servidor Cloud moderno com 64 vCPUs ARM (AWS Graviton / GCP Axion) a correr centenas de contentores bancários gastando menos eletricidade.',
    ],
    keyTakeaway: 'Tudo no IT se reduz a 0s e 1s no silício: x86 dominou o passado, ARM domina a eficiência energética (mobile & Cloud moderna).',
  },
  {
    id: 'gpu-tpu-ai-chips',
    name: 'GPUs, TPUs & Chips de IA',
    shortName: 'GPUs & Chips IA',
    domainId: 'silicon-os',
    submapIds: ['silicon-to-cloud', 'ai-ecosystem'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'cpu',
    tags: ['gpu', 'tpu', 'nvidia', 'chips', 'ia', 'ai', 'llm', 'paralelismo', 'hardware', 'cuda', 'h100'],
    aliases: ['GPU', 'TPU', 'NVIDIA', 'Acelerador IA', 'CUDA', 'H100', 'Blackwell', 'NPU'],
    oneLiner: 'Chips massivamente paralelos com milhares de núcleos criados para gráficos 3D que se tornaram o motor físico da Inteligência Artificial moderna.',
    shortDescription:
      'Enquanto uma CPU executa poucas tarefas complexas em sequência, uma GPU (ex: NVIDIA H100/B200) ou TPU (Google) executa dezenas de milhares de multiplicações de matrizes AO MESMO TEMPO — exatamente a matemática que faz funcionar os LLMs e redes neuronais.',
    whyItExists:
      'Treinar ou correr um modelo como o GPT, Gemini ou Llama numa CPU normal demoraria séculos ou minutos por resposta. As GPUs/TPUs tornam a IA moderna viável em milissegundos, sendo hoje o recurso mais escasso e caro dos data centers mundiais.',
    businessAnalogy:
      'Se a CPU é um Ferrari que leva 2 pessoas a 300 km/h (ótimo para tarefas sequenciais), a GPU é uma frota de 5.000 autocarros a andar lado a lado ao mesmo tempo — imbatível para mover montanhas gigantes de números em simultâneo.',
    deepDive:
      'A NVIDIA conquistou uma posição dominante não só pelo hardware (GPUs H100/B200), mas pelo seu software **CUDA**, onde quase toda a investigação de IA foi escrita. Para reduzir a dependência e custos, a Google criou os seus próprios chips de IA (**TPUs**), a AWS criou **Trainium/Inferentia** e os telemóveis passaram a incluir **NPUs** (Neural Processing Units) para correr IA pequena localmente no dispositivo.',
    historicalContext:
      'Criadas nos anos 1990 para videojogos 3D (renderizar milhões de píxeis em paralelo). Em 2012, investigadores perceberam que a mesma matemática de píxeis servia para Deep Learning (AlexNet) — desencadeando a revolução da IA moderna.',
    howItWorks: [
      'Um modelo de IA (milhares de milhões de pesos numéricos) é carregado para a memória ultrarrápida da GPU (VRAM / HBM).',
      'Quando envias um prompt, o texto vira vetores numéricos multiplicados em paralelo por milhares de núcleos Tensor.',
      'A GPU gera a resposta token a token (inferência) em frações de segundo.',
    ],
    comparisons: [
      {
        targetName: 'CPU Tradicional',
        targetConceptId: 'silicon-chip-cpu',
        difference: 'CPU = generalista e barata; GPU/TPU = especialista em matemática matricial de IA e muito mais cara por hora.',
        whenToUse: 'Só pague por GPUs se for treinar modelos ou alojar LLMs open-source próprios (self-hosting); se consumir LLMs via API, o fornecedor gere as GPUs por si.',
      },
    ],
    vendorMappings: [
      { vendorId: 'nvidia', vendorName: 'NVIDIA', productName: 'H100 / H200 / Blackwell + CUDA', role: 'Padrão dominante global de chips de IA', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud TPU (v5p / Trillium)', role: 'Chip ASIC próprio da Google para treinar e servir Gemini/IA', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'AWS Trainium & Inferentia', role: 'Chips próprios da AWS para reduzir custos de IA', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Um banco que quer correr o modelo open-weight Llama 70B dentro do seu próprio CPD/VPC privado precisa de servidores com GPUs NVIDIA dedicadas (ex: 2–4x H100).',
    ],
    keyTakeaway: 'Sem GPUs/TPUs não havia ChatGPT nem Gemini: o custo e a velocidade da IA no mundo real são ditados pela memória e potência destes chips.',
  },
  {
    id: 'ram-storage-ssd',
    name: 'Memória RAM vs Armazenamento (SSD & Object Storage)',
    shortName: 'RAM vs Storage',
    domainId: 'silicon-os',
    submapIds: ['silicon-to-cloud'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'memory-stick',
    tags: ['ram', 'memoria', 'ssd', 'nvme', 'disco', 'storage', 'object storage', 's3', 'gcs', 'hardware'],
    aliases: ['RAM', 'SSD', 'NVMe', 'Disco', 'Object Storage', 'Bucket', 'S3', 'Cloud Storage'],
    oneLiner: 'RAM é a mesa de trabalho ultrarrápida que se apaga sem energia; Storage (SSD/Buckets) é o arquivo permanente onde os dados ficam guardados.',
    shortDescription:
      'Todo computador separa **Memória RAM** (eletrónica, acesso em nanossegundos, mas cara e volátil — apaga-se ao desligar) de **Armazenamento Persistente** (SSDs/NVMe rápidos para bases de dados, ou Object Storage na Cloud como S3/GCS, quase infinito e baratíssimo para ficheiros e Data Lakes).',
    whyItExists:
      'É o eterno equilíbrio entre **Velocidade vs Custo vs Capacidade**: guardar 100 Terabytes em RAM custaria uma fortuna; ler tudo de discos lentos faria as apps parar. As arquiteturas usam todas as camadas em pirâmide (Cache CPU → RAM/Redis → SSD/BD → Object Storage/Data Lake).',
    businessAnalogy:
      'RAM é a tua secretária de trabalho (só cabe o que estás a usar agora, mas pegas em 0,1 segundos). SSD é o armário ao lado da secretária. Object Storage (S3/GCS) é um mega-armazém logístico barato fora da cidade onde guardas milhões de caixas durante 10 anos.',
    deepDive:
      'Na Cloud existem 3 tipos essenciais de Storage que todo Arquiteto distingue: **(1) Block Storage (EBS / Persistent Disk)** — discos SSD virtuais ligados a VMs/BDs; **(2) File Storage (NFS/EFS/Filestore)** — pastas partilhadas em rede; e **(3) Object Storage (AWS S3 / Google Cloud Storage / Azure Blob)** — armazenamento de objetos por HTTP com durabilidade de 99,999999999% (11 noves!), base de todos os Data Lakes, backups, PDFs e imagens.',
    historicalContext:
      'Nos anos 1980–2000 dominavam discos magnéticos mecânicos (HDDs com pratos giratórios). Os SSDs/NVMe (memória flash sem peças móveis) multiplicaram a velocidade por 50x, e o Amazon S3 (2006) criou o conceito universal de Object Storage.',
    howItWorks: [
      'Ao arrancar um programa, o Sistema Operativo copia-o do SSD para a RAM para a CPU o executar rapidamente.',
      'Dados de sessão/cache ficam em RAM (Redis) para resposta imediata.',
      'Bases de dados gravam permanentemente em SSDs/NVMe replicados.',
      'Ficheiros grandes, logs, PDFs e tabelas Parquet/Iceberg vivem em Object Storage barato.',
    ],
    comparisons: [
      {
        targetName: 'Bases de Dados',
        targetConceptId: 'databases-root',
        difference: 'Storage/Buckets guardam ficheiros brutos (PDFs, imagens, Parquet); uma Base de Dados corre *por cima* de storage/RAM para indexar, pesquisar e garantir transações ACID.',
        whenToUse: 'Nunca guarde PDFs ou vídeos gigantes dentro de colunas de uma BD relacional — guarde o ficheiro em Object Storage (S3/GCS) e só o link/metadados na BD!',
      },
    ],
    vendorMappings: [
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon S3 & EBS', role: 'Object Storage líder mundial & Block Storage SSD', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Storage (GCS)', role: 'Object Storage global para Data Lakes e apps', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Blob Storage / ADLS', role: 'Object Storage & Data Lake na Azure', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Guardar 50 milhões de contratos bancários em PDF em Cloud Storage/S3 por cêntimos por GB, indexados por metadados no PostgreSQL.',
    ],
  },
  {
    id: 'operating-system',
    name: 'Sistema Operativo (Linux, Windows, Kernel)',
    shortName: 'Sistema Operativo',
    domainId: 'silicon-os',
    submapIds: ['silicon-to-cloud'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'terminal',
    tags: ['sistema operativo', 'so', 'os', 'linux', 'windows', 'macos', 'kernel', 'servidor', 'open source'],
    aliases: ['SO', 'OS', 'Linux', 'Kernel', 'Ubuntu', 'Red Hat', 'RHEL', 'Windows Server'],
    oneLiner: 'O software mestre que traduz hardware (CPU, RAM, disco, rede) num ambiente seguro onde todas as aplicações conseguem correr.',
    shortDescription:
      'O Sistema Operativo (SO) senta-se diretamente acima do chip e gere todos os recursos: decide que programa usa a CPU a cada milissegundo, protege a memória de cada processo, gere ficheiros e abre portas de rede. **Linux** corre em mais de 90% dos servidores Cloud e Contentores do mundo.',
    whyItExists:
      'Sem SO, cada programador que fizesse uma app teria de programar manualmente como falar com cada marca de placa de rede, disco e CPU. O SO cria uma camada limpa de abstração e isolamento de segurança.',
    businessAnalogy:
      'Se o hardware é a orquestra física (violinos, pianos, trompetes) e as aplicações são as músicas, o Sistema Operativo (Kernel) é o maestro e o gestor de sala que distribui partituras, espaço e tempo a todos sem ninguém colidir.',
    deepDive:
      '**Porque é que o Linux domina o IT empresarial e a Cloud?** Porque é Open Source (zero licenças por servidor), extremamente leve, seguro, estável (corre anos sem reiniciar) e é a base direta dos Contentores (Docker), do Kubernetes e até do Android! Já o **Windows Server** mantém presença forte em empresas com ecossistema Microsoft legado (.NET antigo, Active Directory), enquanto **z/OS** é o SO específico dos Mainframes IBM.',
    historicalContext:
      'O UNIX nasceu nos Bell Labs em 1969 e inspirou tudo o que existe hoje (macOS, iOS e Linux). Em 1991, um estudante finlandês (Linus Torvalds) criou o kernel **Linux** como projeto aberto — que acabou por conquistar a Internet inteira.',
    howItWorks: [
      'Quando o servidor liga, o Kernel do SO arranca e toma controlo da CPU, RAM, discos e placas de rede.',
      'Isola utilizadores, permissões e processos para que uma app com bug não derrube o servidor inteiro.',
      'Fornece chamadas de sistema (syscalls) que linguagens, contentores e bases de dados usam para ler ficheiros e comunicar na rede.',
    ],
    comparisons: [
      {
        targetName: 'Contentores (Docker)',
        targetConceptId: 'container-docker',
        difference: 'Os contentores não têm um SO completo dentro — partilham o Kernel do Linux do servidor anfitrião, por isso arrancam em menos de 1 segundo.',
        whenToUse: 'Linux (Ubuntu, Debian, Red Hat RHEL/Alpine) é o padrão absoluto para servidores modernos e contentores.',
      },
    ],
    vendorMappings: [
      { vendorId: 'linux', vendorName: 'Linux Foundation / Red Hat', productName: 'Linux (RHEL / Ubuntu / Alpine)', role: 'SO padrão da Cloud, Servidores e Contentores', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'ibm', vendorName: 'IBM', productName: 'IBM z/OS', role: 'Sistema Operativo ultra-resiliente de Mainframes', cloudOrOnPrem: 'On-Prem' },
    ],
    realWorldExamples: [
      'Red Hat Enterprise Linux (RHEL) com suporte comercial muito usado em bancos portugueses e europeus.',
    ],
  },

  // ======================== SOFTWARE ENGINEERING, WEB & MOBILE ========================
  {
    id: 'frontend-web',
    name: 'Frontend Web (HTML, CSS, JavaScript, React)',
    shortName: 'Frontend Web',
    domainId: 'software-mobile',
    submapIds: ['build-ship-app'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'code',
    tags: ['frontend', 'web', 'html', 'css', 'javascript', 'typescript', 'react', 'angular', 'vue', 'ui', 'ux'],
    aliases: ['UI', 'React', 'Angular', 'Next.js', 'TypeScript', 'SPA', 'Web App'],
    oneLiner: 'Tudo o que o utilizador vê, clica e sente no browser — construído com HTML (estrutura), CSS (visual) e JavaScript/TypeScript (interatividade).',
    shortDescription:
      'O Frontend é a aplicação visual que corre diretamente dentro do browser do utilizador (Chrome, Safari, Edge). Usa frameworks modernas como **React**, **Angular** ou **Vue** para criar interfaces rápidas e ricas que falam com o Backend através de APIs HTTPS.',
    whyItExists:
      'Os utilizadores esperam experiências fluidas em segundos, sem recarregar a página inteira a cada clique (como esta própria app MindAtlas!). O Frontend foca-se em usabilidade, acessibilidade, velocidade visual e responsividade (desktop e telemóvel).',
    businessAnalogy:
      'É a montra, decoração, iluminação e atendimento de uma loja física: o cliente julga a marca inteira pelo que vê aqui, mas o stock e a caixa-forte ficam nos bastidores (Backend).',
    deepDive:
      'A tríade universal da Web: **HTML** define os blocos (títulos, botões, formulários), **CSS** (ex: Tailwind CSS) define cores, tipografia e layout, e **JavaScript / TypeScript** dá vida, lógica e chama APIs REST/GraphQL. Bancos e grandes empresas adoram **TypeScript** (JavaScript com tipos rigorosos) com **React** ou **Angular** para reduzir bugs em equipas grandes. **SSR** (Next.js) pré-renderiza páginas no servidor para melhor SEO e carregamento inicial instantâneo.',
    historicalContext:
      'Nos anos 90 eram páginas HTML estáticas. Nos anos 2000 nasceu o AJAX (Gmail/Google Maps sem recarregar página). Em 2013 a Meta lançou o **React**, estabelecendo o paradigma moderno de interfaces por componentes reutilizáveis.',
    howItWorks: [
      'Browser descarrega os ficheiros estáticos (HTML/CSS/JS) rapidamente de uma CDN.',
      'O código React/Angular desenha a interface e reage a cliques, filtros e formulários.',
      'Para obter ou gravar dados reais, envia pedidos HTTPS (JSON) ao API Gateway / Backend.',
    ],
    comparisons: [
      {
        targetName: 'Backend & APIs',
        targetConceptId: 'backend-languages',
        difference: 'Frontend corre no dispositivo do utilizador (visível e manipulável); Backend corre em servidores seguros (onde vivem segredos, regras bancárias e bases de dados).',
        whenToUse: 'Use Web Apps responsivas quando quer alcance imediato sem obrigar o cliente a instalar nada de uma App Store.',
      },
    ],
    vendorMappings: [
      { vendorId: 'react', vendorName: 'Meta / Open Source', productName: 'React / Next.js + TypeScript', role: 'Ecossistema Frontend dominante mundialmente', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Homebanking web, portais de clientes, dashboards executivos e esta própria aplicação MindAtlas!',
    ],
  },
  {
    id: 'backend-languages',
    name: 'Backend & Linguagens (Java, Python, .NET, Node, Go)',
    shortName: 'Backend & Código',
    domainId: 'software-mobile',
    submapIds: ['build-ship-app'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'terminal',
    tags: ['backend', 'java', 'python', 'dotnet', 'nodejs', 'go', 'spring', 'codigo', 'servidor', 'logica'],
    aliases: ['Server-side', 'Java', 'Spring Boot', 'Python', 'Node.js', 'C# .NET', 'Go', 'BFF'],
    oneLiner: 'O motor invisível que corre nos servidores/contentores: executa regras de negócio, valida segurança, integra sistemas e lê/grava dados.',
    shortDescription:
      'O Backend recebe os pedidos das Apps/Web/Parceiros, aplica as regras críticas (ex: "o cliente tem saldo suficiente? cumpriu limites diários?"), comunica com bases de dados, Mainframes, APIs externas ou modelos de IA e devolve a resposta estruturada.',
    whyItExists:
      'As regras de negócio e dados confidenciais nunca podem ficar no telemóvel ou browser do utilizador (seriam facilmente adulterados). Cada linguagem de Backend tem pontos fortes específicos consoante o problema.',
    businessAnalogy:
      'Se o Frontend é o balcão bonito da agência, o Backend é o backoffice seguro onde se validam documentos, verificam assinaturas, movimentam contas e se consultam os cofres.',
    deepDive:
      'Mapa prático das linguagens dominantes hoje: **Java (Spring Boot)** & **C# (.NET)** dominam a banca e grandes empresas pela tipagem forte, maturidade, performance e talento abundante; **Python** é o rei absoluto de **Dados, Machine Learning e IA**; **Node.js (TypeScript)** brilha em BFFs (Backend-for-Frontend) e equipas full-stack ágeis; **Go (Golang)** e **Rust** lideram infraestrutura Cloud-native de altíssima velocidade (Kubernetes e Docker foram escritos em Go!).',
    historicalContext:
      'Evoluiu de COBOL em Mainframes (anos 60-80), para Java EE e .NET corporativo (anos 2000), até microsserviços leves em Spring Boot, Node.js, Python (FastAPI) e Go em contentores na Cloud.',
    howItWorks: [
      'O código Backend é compilado/empacotado numa imagem de Contentor (Docker).',
      'Fica à escuta numa porta interna (ex: 8080) atrás de um Load Balancer / API Gateway.',
      'Valida o token do utilizador, executa lógica, consulta Redis/PostgreSQL/Mainframe e devolve JSON.',
    ],
    comparisons: [
      {
        targetName: 'Low-Code (OutSystems)',
        targetConceptId: 'bpm-lowcode-rpa',
        difference: 'Backend em código tradicional (Java/Python/.NET) dá controlo total, zero lock-in e máxima performance; Low-Code acelera entrega de apps internas mas cria dependência da plataforma.',
        whenToUse: 'Use Java/.NET/Go para sistemas core e alta escala; Python para IA/Dados; TypeScript/Node para APIs web rápidas.',
      },
    ],
    vendorMappings: [
      { vendorId: 'java', vendorName: 'Oracle / OpenJDK / VMware', productName: 'Java + Spring Boot', role: 'Padrão dominante em Core & Microsserviços bancários', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'python', vendorName: 'Python Software Foundation', productName: 'Python (FastAPI / PyTorch)', role: 'Líder absoluto em IA, Ciência de Dados e automação', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'BFF (Backend-for-Frontend) em Node/Java que junta dados da ODL e do CRM numa única resposta leve para a App Mobile do banco.',
    ],
  },
  {
    id: 'mobile-apps',
    name: 'Apps Móveis (Nativo vs Cross-Platform vs PWA)',
    shortName: 'Apps Móveis',
    domainId: 'software-mobile',
    submapIds: ['build-ship-app', 'macro-it'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'smartphone',
    tags: ['mobile', 'app', 'apps moveis', 'ios', 'android', 'flutter', 'react native', 'swift', 'kotlin', 'pwa'],
    aliases: ['Mobile', 'iOS', 'Android', 'Flutter', 'React Native', 'Swift', 'Kotlin', 'PWA'],
    oneLiner: 'Software instalado no smartphone (iOS/Android) com acesso direto a biometria (FaceID), câmara, NFC, GPS e notificações Push.',
    shortDescription:
      'Para construir uma App Móvel hoje existem 3 grandes caminhos arquiteturais: **Nativo** (duas equipas separadas: Swift para iOS + Kotlin para Android), **Cross-Platform** (uma única base de código em **Flutter** ou **React Native** que gera ambas as apps!) ou **PWA** (site web que se comporta como app sem passar pelas lojas).',
    whyItExists:
      'O smartphone é hoje o canal nº 1 da banca e consumo mundial. Apps móveis oferecem autenticação biométrica instantânea, segurança reforçada no dispositivo (Keychain/Keystore), modo offline, NFC (Apple/Google Pay) e notificações push em tempo real.',
    businessAnalogy:
      'Nativo é contratar um alfaiate em Milão só para iOS e outro em Tóquio só para Android (perfeição máxima, custo e tempo a dobrar). Cross-Platform (Flutter/React Native) é um atelier moderno que desenha 1 molde inteligente e produz ambos os fatos com 95% de qualidade e metade do custo.',
    deepDive:
      '**Como se constrói uma App Móvel passo a passo?** (1) Design UX/UI (Figma); (2) Escolha Nativo vs Cross-Platform; (3) Construção de um **BFF (Backend-for-Frontend)** leve para não gastar bateria/dados móveis; (4) Integração de **Push Notifications** (APNs da Apple + Firebase FCM da Google), Biometria e **SSL Pinning** (segurança bancária contra interceção); (5) Assinatura criptográfica (Code Signing) e publicação na **App Store** e **Google Play** via pipeline CI/CD.',
    historicalContext:
      'O iPhone (2007) e a App Store (2008) criaram a economia das apps. Durante uma década as grandes empresas mantinham equipas duplicadas (iOS + Android). Desde 2018-2026, **Flutter (Google)** e **React Native (Meta)** amadureceram ao ponto de muitos bancos digitais (ex: Nubank em Flutter) usarem uma só base de código.',
    howItWorks: [
      'Equipa desenvolve a app (Swift/Kotlin ou Flutter/React Native) ligada a APIs HTTPS seguras.',
      'CI/CD compila dois pacotes distintos: `.ipa` (para iOS) e `.aab` (para Android).',
      'Passa por testes em beta (TestFlight no iOS / Play Internal Testing no Android).',
      'É assinada digitalmente e submetida à revisão da App Store e Google Play.',
    ],
    comparisons: [
      {
        targetName: 'Nativo (Swift/Kotlin) vs Cross-Platform (Flutter/RN)',
        targetConceptId: 'app-stores-ios-android',
        difference: 'Nativo dá acesso imediato no Dia 1 a cada novidade do iOS/Android e performance extrema (ex: jogos/AR); Cross-Platform reduz custos em 35–45% e mantém paridade exata de funcionalidades entre iPhone e Android.',
        whenToUse: 'Use Cross-Platform (Flutter/React Native) para 80% das apps empresariais e bancárias modernas; use Nativo se tiver equipas grandes dedicadas ou requisitos extremos de hardware.',
      },
    ],
    vendorMappings: [
      { vendorId: 'flutter', vendorName: 'Google', productName: 'Flutter (Dart)', role: 'Framework Cross-Platform muito usado em bancos digitais', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'react', vendorName: 'Meta', productName: 'React Native', role: 'Cross-Platform ideal para equipas que já dominam React/TypeScript', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'apple', vendorName: 'Apple', productName: 'Swift / SwiftUI (Xcode)', role: 'Stack nativo oficial para iOS', cloudOrOnPrem: 'On-Prem' },
      { vendorId: 'android', vendorName: 'Google', productName: 'Kotlin / Jetpack Compose', role: 'Stack nativo oficial para Android', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Nubank (Flutter), Airbnb/Shopify/Instagram (React Native), apps bancárias tradicionais (Swift + Kotlin nativos).',
    ],
    keyTakeaway: 'Uma app mobile é apenas a ponta do icebergue — a sua qualidade depende tanto do BFF/APIs, segurança (biometria/SSL pinning) e processo de publicação nas lojas como do ecrã.',
  },
  {
    id: 'app-stores-ios-android',
    name: 'App Store (iOS) vs Google Play (Android)',
    shortName: 'App Store vs Play',
    domainId: 'software-mobile',
    submapIds: ['build-ship-app'],
    level: 'Fundamental',
    paradigm: 'Cloud',
    icon: 'store',
    tags: ['app store', 'google play', 'ios', 'android', 'apple', 'google', 'mobile', 'publicacao', 'revisao', 'sideloading'],
    aliases: ['iOS vs Android', 'Apple App Store', 'Google Play Store', 'TestFlight', 'APK', 'IPA'],
    oneLiner: 'As duas grandes portas de distribuição mobile no mundo: o ecossistema fechado e rigoroso da Apple vs o ecossistema aberto e flexível da Google.',
    shortDescription:
      'Publicar uma app não é como pôr um site online! Precisas de passar pelas lojas oficiais da Apple (iOS) e da Google (Android), cada uma com regras técnicas, prazos de aprovação, comissões, certificados e modelos de distribuição muito diferentes.',
    whyItExists:
      'As lojas centralizam confiança (verificação contra malware), pagamentos, atualizações automáticas e descoberta para milhares de milhões de utilizadores — mas impõem regras que afetam diretamente o roadmap e o modelo de negócio de um produto!',
    businessAnalogy:
      'A **Apple App Store** é um centro comercial de luxo exclusivo: só entras pela porta principal, os inspetores verificam cada detalhe da tua loja manualmente antes de abrir (pode demorar 1–3 dias) e cobram renda sobre vendas digitais. O **Google Play / Android** é uma cidade aberta: tem uma praça principal (Play Store, revisão mais automatizada), mas também permite abrir lojas fora dela (sideloading / lojas alternativas).',
    deepDive:
      '**Principais diferenças práticas que todo Arquiteto / Product Owner tem de conhecer:**\n' +
      '• **Aprovação & Revisão:** Apple faz revisão humana rigorosa (rejeita facilmente por UX, privacidade ou pagamentos — 24h a 48h+); Google Play é maioritariamente automatizada (horas, embora contas novas tenham requisitos de testes fechados).\n' +
      '• **Build & Ferramentas:** Para compilar uma app iOS és OBRIGADO a usar hardware macOS (Xcode) — inclusive nos servidores CI/CD! Android compila em qualquer Linux/Windows.\n' +
      '• **Distribuição:** No iOS (fora de exceções DMA na União Europeia), só se instala via App Store / TestFlight / MDM corporativo; no Android existe o ficheiro `.apk`/`.aab` instalável fora da loja (ex: apps internas de agências).\n' +
      '• **Comissões (IAP):** Ambas cobram 15%–30% em bens *digitais* comprados dentro da app (subscrições digitais), mas **0%** em serviços físicos ou operações bancárias/financeiras reais!\n' +
      '• **Fragmentação:** iOS tem poucos modelos de iPhone e 85%+ dos clientes atualizam rápido; Android corre em milhares de modelos de dezenas de fabricantes (exige mais testes de ecrãs/sensores).',
    historicalContext:
      'A Apple lançou a App Store em julho de 2008 e a Google o Android Market (hoje Google Play) em outubro de 2008. Na Europa, o regulamento **DMA (Digital Markets Act, 2024+)** começou a obrigar a Apple a abrir gradualmente lojas alternativas e links de pagamento externos na UE.',
    howItWorks: [
      'Empresa cria conta corporativa Apple Developer ($99/ano + número D-U-N-S) e Google Play Console ($25 taxa única).',
      'Configura certificados de assinatura digital (Apple Provisioning Profiles / Google Play App Signing).',
      'Envia versão beta para equipas internas via **TestFlight (iOS)** e **Play Internal Track (Android)**.',
      'Submete para revisão com declarações de privacidade (App Privacy / Data Safety) e lança com **Phased Rollout** (ex: 1% → 10% → 50% → 100% dos utilizadores para conter bugs!).',
    ],
    comparisons: [
      {
        targetName: 'Web App (Browser)',
        targetConceptId: 'frontend-web',
        difference: 'Num site Web fazes deploy e em 10 segundos todos os utilizadores têm a versão nova. Nas App Stores precisas de aprovação e os utilizadores demoram dias/semanas a atualizar (por isso as APIs do Backend têm de suportar versões antigas da App!).',
        whenToUse: 'Planeie sempre compatibilidade retroativa (versionamento de APIs) e mecanismo de "Force Update" para apps bancárias nas lojas.',
      },
    ],
    vendorMappings: [
      { vendorId: 'apple', vendorName: 'Apple', productName: 'App Store Connect & TestFlight', role: 'Distribuição oficial iOS (ecossistema fechado)', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'android', vendorName: 'Google', productName: 'Google Play Console', role: 'Distribuição oficial Android (ecossistema flexível)', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Usar Phased Rollout (5% dos utilizadores no dia 1) ao lançar uma nova versão da app do banco para travar imediatamente o lançamento se surgir um crash num modelo Samsung específico.',
    ],
    keyTakeaway: 'Lançar uma app mobile não acaba quando o código fica pronto: conta sempre com revisões da Apple, builds macOS no CI/CD, assinaturas e versões antigas em circulação!',
  },

  // ======================== DEVOPS, CI/CD & PLATFORM ========================
  {
    id: 'git-version-control',
    name: 'Git & Repositórios (GitHub / GitLab)',
    shortName: 'Git & GitHub',
    domainId: 'devops-platform',
    submapIds: ['build-ship-app', 'devops-platform'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'git-merge',
    tags: ['git', 'github', 'gitlab', 'bitbucket', 'codigo', 'pull request', 'versionamento', 'devops'],
    aliases: ['Git', 'GitHub', 'GitLab', 'Pull Request', 'Branch', 'Commit', 'Repositório'],
    oneLiner: 'A "máquina do tempo" colaborativa do código: regista cada alteração, quem a fez e permite reverter erros instantaneamente.',
    shortDescription:
      'Git é o sistema universal que guarda todo o código-fonte e histórico de alterações. Plataformas como **GitHub**, **GitLab** ou **Azure DevOps** adicionam colaboração em equipa através de **Branches** (ramos paralelos) e **Pull Requests** (revisão obrigatória por colegas antes de entrar em produção).',
    whyItExists:
      'Sem Git, 50 programadores a editar o mesmo projeto sobrepunham o trabalho uns dos outros (estilo `ficheiro_final_v2_AGORA_SIM.zip`) e era impossível saber quem introduziu um bug ou cumprir auditorias bancárias ("princípio dos 4 olhos").',
    businessAnalogy:
      'É como o "Controlo de Alterações" do Word elevado à potência mil: cada autor trabalha na sua própria cópia paralela do livro (Branch), propõe as alterações (Pull Request), outro editor aprova e tudo se funde sem perder uma vírgula de histórico.',
    deepDive:
      'Hoje o Git não guarda apenas código de aplicações — guarda também **Infraestrutura (Terraform)**, **Pipelines de Dados (SQL/dbt)** e **Configurações Kubernetes (GitOps)**, tornando o repositório Git a fonte única de verdade auditável de toda a engenharia.',
    historicalContext:
      'Criado por Linus Torvalds em 2005 (em apenas 10 dias!) para gerir o desenvolvimento mundial do Linux. A GitHub (2008, adquirida pela Microsoft em 2018) tornou-o a rede social e plataforma central do software global.',
    howItWorks: [
      'Programador cria uma Branch isolada para uma nova funcionalidade.',
      'Faz pequenos registos gravados (Commits) com mensagem do porquê da mudança.',
      'Abre um Pull Request (PR) → testes automáticos correm e outro colega revê o código.',
      'Após aprovação, faz-se Merge para o ramo principal (`main`), disparando o pipeline CI/CD.',
    ],
    comparisons: [
      {
        targetName: 'CI/CD Pipelines',
        targetConceptId: 'cicd-devops',
        difference: 'Git guarda e versiona o código; CI/CD lê o Git para testar, empacotar e instalar automaticamente esse código em produção.',
        whenToUse: 'Regra absoluta em qualquer equipa moderna: zero alterações diretas em produção — tudo passa por Git + revisão.',
      },
    ],
    vendorMappings: [
      { vendorId: 'github', vendorName: 'GitHub (Microsoft)', productName: 'GitHub Enterprise + Actions', role: 'Plataforma Git e colaboração líder mundial', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Auditoria bancária a confirmar que nenhuma alteração ao motor de transferências chegou a produção sem 2 aprovações registadas no Git.',
    ],
  },
  {
    id: 'cicd-devops',
    name: 'CI/CD & DevOps (Pipelines de Entrega)',
    shortName: 'CI/CD & DevOps',
    domainId: 'devops-platform',
    submapIds: ['build-ship-app', 'devops-platform'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'rocket',
    tags: ['cicd', 'ci/cd', 'devops', 'devsecops', 'deploy', 'pipeline', 'testes', 'automacao', 'github actions'],
    aliases: ['CI/CD', 'Continuous Integration', 'Continuous Delivery', 'DevSecOps', 'Pipeline de Deploy'],
    oneLiner: 'Fábrica automatizada que testa, verifica segurança, empacota e publica software em produção de forma rápida e repetível.',
    shortDescription:
      '**CI (Integração Contínua)** compila e testa automaticamente cada alteração no Git (detetando bugs em minutos). **CD (Entrega/Deploy Contínuo)** empacota o código (ex: imagem Docker ou app mobile) e promove-o automaticamente pelos ambientes **DEV → QA/UAT → PRODUÇÃO** sem passos manuais propensos a erro humano.',
    whyItExists:
      'Antigamente, lançar software era um evento traumático de fim de semana ("noites de passagem a produção") que falhava constantemente por esquecimentos humanos. Com CI/CD e **DevSecOps** (testes de segurança automáticos no meio), equipas fazem dezenas de entregas pequenas e seguras por dia.',
    businessAnalogy:
      'É uma linha de montagem robotizada com inspeção automática de qualidade e segurança em cada estação: nenhum carro sai da fábrica sem passar por travões, airbags e emissões — e se falhar um teste, a linha para imediatamente.',
    deepDive:
      'Um pipeline **DevSecOps** bancário típico executa: (1) Build & Testes Unitários; (2) Análise estática de código e vulnerabilidades (**SAST / SonarQube**); (3) Scan de segredos acidentais e vulnerabilidades nas bibliotecas (**SCA**); (4) Criação da Imagem Docker assinada; (5) Deploy automático em QA → Aprovação de Change Management → Deploy progressivo em Produção (**Blue/Green** ou **Canary**, onde 5% do tráfego testa a nova versão primeiro!).',
    historicalContext:
      'Nasceu do movimento DevOps (2009) que derrubou o muro entre Developers (que queriam mudar rápido) e Operations (que queriam estabilidade), popularizado por ferramentas como Jenkins, GitLab CI e GitHub Actions.',
    howItWorks: [
      'Merge no Git dispara o workflow automatizado.',
      'Testes automáticos e scanners de segurança (DevSecOps) validam o código.',
      'Gera artefacto imutável (Contentor / .ipa / .aab).',
      'Publica em Produção com rollback automático em segundos se os erros subirem.',
    ],
    comparisons: [
      {
        targetName: 'Infrastructure as Code (Terraform)',
        targetConceptId: 'iac-terraform',
        difference: 'CI/CD é o motor de automação que entrega *aplicações* (e também executa o Terraform); Terraform define a *infraestrutura* (redes, BDs, clusters).',
        whenToUse: 'Combine sempre Git + CI/CD + Terraform para eliminar configurações manuais ("ClickOps").',
      },
    ],
    vendorMappings: [
      { vendorId: 'github', vendorName: 'GitHub', productName: 'GitHub Actions', role: 'CI/CD integrado nativamente no repositório', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Build & Cloud Deploy', role: 'Pipelines geridos de build e entrega contínua', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft', productName: 'Azure Pipelines', role: 'CI/CD corporativo muito comum em grandes empresas', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Lançar uma correção crítica no Homebanking em 15 minutos com 2.000 testes automáticos e deploy Canary sem 1 segundo de indisponibilidade.',
    ],
  },
  {
    id: 'iac-terraform',
    name: 'Infrastructure as Code (IaC / Terraform)',
    shortName: 'IaC / Terraform',
    domainId: 'devops-platform',
    submapIds: ['devops-platform', 'cloud-onprem'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'blocks',
    tags: ['iac', 'terraform', 'opentofu', 'infraestrutura', 'automacao', 'cloud', 'devops', 'multi-cloud'],
    aliases: ['IaC', 'Terraform', 'OpenTofu', 'Infraestrutura como Código', 'CloudFormation'],
    oneLiner: 'Cria e gere servidores, redes, firewalls e bases de dados através de ficheiros de código versionados — em vez de clicar manualmente em consolas.',
    shortDescription:
      'Com **Infrastructure as Code (IaC)** — liderado pelo **Terraform** — escreves num ficheiro limpo exatamente a arquitetura que queres (ex: "1 VPC privada, 1 cluster Kubernetes, 1 PostgreSQL cifrado, regras de Firewall") e a ferramenta cria, atualiza ou recria o ambiente inteiro de forma 100% idêntica em DEV, QA e Produção.',
    whyItExists:
      'Criar infraestrutura clicando em ecrãs da Cloud ("ClickOps") gera erros invisíveis ("em QA funcionava porque alguém abriu uma porta manualmente há 6 meses!"). Com IaC, a arquitetura fica documentada em código, auditável e replicável em minutos para Disaster Recovery.',
    businessAnalogy:
      'Em vez de construíres uma casa improvisando tijolo a tijolo de cabeça, tens uma planta arquitetónica digital exata ligada a uma impressora 3D: se precisares de construir uma casa gémea de emergência noutra cidade (DR), carregas num botão e sai idêntica.',
    deepDive:
      'O Terraform é **declarativo e multi-cloud** (funciona com AWS, GCP, Azure, Cloudflare, Snowflake, Databricks, VMware e Kubernetes usando a mesma linguagem HCL). Mantém um ficheiro de Estado (*State*) que sabe o que existe no mundo real e mostra um plano exato (`terraform plan`) antes de aplicar qualquer mudança — evitando destruir uma base de dados por acidente!',
    historicalContext:
      'Lançado pela HashiCorp em 2014, o Terraform venceu a corrida do IaC por ser agnóstico a vendor (ao contrário do AWS CloudFormation ou Azure ARM que só funcionam numa única Cloud).',
    howItWorks: [
      'Equipa define redes, BDs, IAM e clusters em ficheiros `.tf` guardados no Git.',
      'Executa `terraform plan` no Pull Request para rever exatamente o que vai ser criado/alterado.',
      'Após aprovação, o pipeline executa `terraform apply` e chama as APIs da Cloud automaticamente.',
    ],
    comparisons: [
      {
        targetName: 'Kubernetes YAML',
        targetConceptId: 'kubernetes',
        difference: 'Terraform cria o "terreno e edifícios" (VPCs, BDs, buckets, o próprio cluster Kubernetes); Kubernetes YAML gere os contentores que vivem lá dentro.',
        whenToUse: 'Obrigatório em qualquer ambiente Cloud empresarial profissional.',
      },
    ],
    vendorMappings: [
      { vendorId: 'terraform', vendorName: 'HashiCorp / IBM', productName: 'Terraform (e fork OpenTofu)', role: 'Padrão universal multi-cloud de IaC', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Criar uma "Landing Zone" bancária inteira na Cloud com todas as políticas de segurança e compliance replicáveis por país/filial.',
    ],
  },
  {
    id: 'observability-apm',
    name: 'Observabilidade (Logs, Métricas & Traces)',
    shortName: 'Observabilidade',
    domainId: 'devops-platform',
    submapIds: ['devops-platform', 'build-ship-app'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'gauge',
    tags: ['observabilidade', 'monitorizacao', 'logs', 'metricas', 'traces', 'apm', 'datadog', 'grafana', 'sre', 'alertas'],
    aliases: ['APM', 'Monitorização', 'Logging', 'OpenTelemetry', 'Datadog', 'Prometheus', 'Grafana', 'SRE'],
    oneLiner: 'Os "sensores e raio-X" em tempo real dos sistemas: permitem ver se algo está lento ou a falhar e descobrir exatamente em que linha/serviço aconteceu.',
    shortDescription:
      'Numa arquitetura moderna onde um único clique atravessa 12 serviços (WAF → API Gateway → 4 Microsserviços → Redis → Postgres → Mainframe), a Observabilidade junta **3 pilares**: **Métricas** (CPU, latência, taxa de erros), **Logs** (registo de eventos) e **Traces Distribuídos** (o cronómetro de cada salto de um pedido!).',
    whyItExists:
      'Sem observabilidade, só descobres que o sistema caiu quando os clientes ligam irritados para o Contact Center — e perdes horas a tentar adivinhar qual dos 40 serviços causou a lentidão.',
    businessAnalogy:
      'É o painel de instrumentos e a caixa negra de um avião comercial: alerta os pilotos assim que a temperatura de um motor sobe 2%, muito antes de o motor parar.',
    deepDive:
      'O padrão aberto atual é o **OpenTelemetry (OTel)**, que permite instrumentar aplicações uma única vez sem ficar preso a um fornecedor. Os Traces atribuem um `Trace-ID` único a cada pedido do cliente, permitindo ver num gráfico em cascata: "o pedido demorou 3,2s — 20ms no API Gateway, 15ms no Contentor e **3,1s numa query lenta na BD**!"',
    historicalContext:
      'Evoluiu da monitorização básica de servidores nos anos 2000 ("o servidor está ligado ou desligado?" — Nagios/Zabbix) para Observabilidade profunda orientada a microsserviços e experiência real do utilizador (Datadog, Dynatrace, New Relic, Grafana/Prometheus).',
    howItWorks: [
      'Apps e infraestrutura enviam Logs, Métricas e Traces via OpenTelemetry.',
      'Plataforma central correlaciona tudo em dashboards em tempo real.',
      'Alertas inteligentes disparam (PagerDuty/Slack/Teams) se o SLA/SLO degradar (ex: >1% erros 500).',
    ],
    comparisons: [
      {
        targetName: 'SIEM / SOC (Segurança)',
        targetConceptId: 'siem-soc',
        difference: 'Observabilidade/APM responde "o sistema está rápido e disponível?" (Equipas DevOps/SRE); SIEM responde "estamos a ser atacados ou alguém roubou dados?" (Equipa Cibersegurança/SOC).',
        whenToUse: 'Precisa de ambos: Observabilidade para fiabilidade e performance; SIEM para deteção de intrusões e auditoria.',
      },
    ],
    vendorMappings: [
      { vendorId: 'datadog', vendorName: 'Datadog', productName: 'Datadog Observability & APM', role: 'Plataforma SaaS líder em métricas, logs e traces', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Monitoring & Trace', role: 'Observabilidade nativa na GCP', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Identificar em 30 segundos que o atraso no login da App Mobile vinha de um timeout na chamada ao fornecedor externo de SMS OTP.',
    ],
  },

  // ======================== EXTRA NETWORKING & SECURITY ========================
  {
    id: 'cdn-edge',
    name: 'CDN & Edge Computing',
    shortName: 'CDN / Edge',
    domainId: 'networking',
    submapIds: ['networking-protocols', 'packet-journey'],
    level: 'Fundamental',
    paradigm: 'Cloud',
    icon: 'globe',
    tags: ['cdn', 'edge', 'cloudflare', 'akamai', 'cache', 'latencia', 'web', 'performance', 'redes'],
    aliases: ['Content Delivery Network', 'Edge', 'Cloudflare', 'Akamai', 'CloudFront'],
    oneLiner: 'Rede mundial de servidores colocados perto dos utilizadores (ex: Lisboa/Madrid) que entregam sites, imagens e vídeos instantaneamente.',
    shortDescription:
      'Uma CDN (Content Delivery Network) guarda cópias em cache de ficheiros estáticos (HTML, JS, imagens, vídeo) em centenas de cidades pelo planeta. Em vez de um cliente em Lisboa ir buscar o site a um servidor nos EUA, recebe-o em 10ms do ponto de presença (PoP) em Lisboa.',
    whyItExists:
      'A velocidade da luz em fibra ótica tem limites físicos! Aproximar conteúdo e segurança (WAF/Anti-DDoS) do utilizador acelera sites drasticamente e absorve ataques gigantes antes de chegarem aos teus data centers.',
    businessAnalogy:
      'Em vez de todas as pessoas de Portugal irem comprar leite diretamente à fábrica central, existem mini-mercados locais em cada bairro (Edge PoPs) já abastecidos com os produtos mais pedidos.',
    deepDive:
      'As CDNs modernas evoluíram para **Edge Computing** (Cloudflare Workers, Fastly, CloudFront Functions), permitindo correr pequeno código de segurança, redirecionamento ou personalização a poucos quilómetros do cliente antes sequer de tocar na Cloud principal.',
    historicalContext:
      'Pioneira pela Akamai em 1998 (nascida no MIT) para impedir o colapso da Internet com grandes eventos mediáticos; hoje Cloudflare, Akamai, Fastly e CloudFront movimentam grande parte do tráfego web mundial.',
    howItWorks: [
      'DNS aponta o domínio público para a rede Anycast da CDN.',
      'Utilizador liga-se automaticamente ao nó Edge geograficamente mais próximo.',
      'Se o conteúdo está em cache (Edge Hit), responde em ~10ms; se for pedido dinâmico de API, encaminha pelo backbone otimizado até ao servidor origem.',
    ],
    comparisons: [
      {
        targetName: 'Redis (Cache de Backend)',
        targetConceptId: 'key-value-cache',
        difference: 'CDN faz cache na fronteira global da Internet (imagens, páginas, ficheiros); Redis faz cache dentro do datacenter à frente da base de dados (sessões, queries).',
        whenToUse: 'Use CDN em todos os portais web públicos, apps frontend e proteção Anti-DDoS.',
      },
    ],
    vendorMappings: [
      { vendorId: 'cloudflare', vendorName: 'Cloudflare', productName: 'Cloudflare CDN + Edge', role: 'Rede global CDN, DNS, WAF e Edge Workers', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon CloudFront', role: 'CDN global nativa da AWS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud CDN', role: 'CDN integrada no Load Balancer global GCP', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Entregar o portal público do banco, vídeos de campanhas e ficheiros React em <50ms em todo o mundo enquanto bloqueia ataques DDoS na borda.',
    ],
  },
  {
    id: 'vpn-interconnect',
    name: 'VPN & Ligações Privadas (Interconnect / Direct Connect)',
    shortName: 'VPN & Interconnect',
    domainId: 'networking',
    submapIds: ['networking-protocols', 'cloud-onprem'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'network',
    tags: ['vpn', 'interconnect', 'direct connect', 'expressroute', 'mpls', 'hibrido', 'on-prem', 'cloud', 'redes', 'fibra'],
    aliases: ['Cloud Interconnect', 'AWS Direct Connect', 'Azure ExpressRoute', 'IPsec VPN', 'MPLS', 'Rede Híbrida'],
    oneLiner: 'Os túneis cifrados ou cabos de fibra ótica privados que ligam diretamente o Data Center On-Premises à Cloud sem passar pela Internet pública.',
    shortDescription:
      'Quando um banco tem o Mainframe On-Prem e a camada ODL/EDL na Cloud, os dados nunca viajam expostos na Internet aberta. Usa-se ou uma **VPN Site-to-Site (IPsec)** cifrada sobre internet (mais barata/rápida de montar) ou uma **Ligação Privada Dedicada** (fibra física direta de 10–100 Gbps com latência garantida: *Cloud Interconnect*, *Direct Connect*, *ExpressRoute*).',
    whyItExists:
      'Garante privacidade total, largura de banda previsível para terabytes de replicação CDC/Batch, latência ultrabaixa (muitas vezes <5ms) e cumprimento estrito de requisitos regulatórios bancários.',
    businessAnalogy:
      'A **VPN** é um carro blindado a circular numa autoestrada pública (seguro, mas sujeito ao trânsito da Internet). O **Interconnect / Direct Connect** é construir um túnel subterrâneo privado de alta velocidade exclusivamente entre a sede do banco e a Cloud!',
    deepDive:
      'A ligação física acontece normalmente num centro de colocation neutro (ex: Equinix em Lisboa/Madrid/Frankfurt), onde os routers do banco ligam por fibra ótica diretamente aos routers do Hyperscaler usando **BGP** para redundância automática (sempre em dupla ligação ativa-ativa para sobreviver a um corte de fibra!).',
    historicalContext:
      'Nos anos 90-2000 as empresas ligavam escritórios via circuitos privados MPLS das operadoras. Com a Cloud Híbrida (2012+), os hyperscalers criaram serviços de interligação direta de alta velocidade.',
    howItWorks: [
      'Equipa de redes estabelece duas ligações redundantes entre o CPD On-Prem e o Hyperscaler.',
      'Protocolo BGP troca automaticamente as gamas de IPs privados permitidos.',
      'Tráfego CDC, APIs internas e queries viajam com IPs privados e cifragem adicional (TLS/MACsec).',
    ],
    comparisons: [
      {
        targetName: 'VPN vs Interconnect Dedicado',
        targetConceptId: 'router-bgp',
        difference: 'VPN monta-se em minutos e custa dezenas de euros/mês (ideal para PoCs e backup); Interconnect dedicado oferece 10–100 Gbps estáveis sem internet pública (padrão de produção bancária).',
        whenToUse: 'Comece com HA VPN em PoCs/pilotos; avance para Interconnect/Direct Connect redundante em produção crítica.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Interconnect & Cloud VPN', role: 'Fibra dedicada privada até 100 Gbps na GCP', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'AWS Direct Connect', role: 'Ligação privada dedicada entre On-Prem e AWS', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure ExpressRoute', role: 'Circuito privado dedicado para a Azure', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Duas fibras de 10 Gbps via Equinix a ligar o CPD Principal e o CPD de DR de um banco diretamente à região Cloud europeia para replicação CDC em tempo real.',
    ],
  },
  {
    id: 'siem-soc',
    name: 'SIEM, SOAR & SOC (Centro de Cibersegurança)',
    shortName: 'SIEM & SOC',
    domainId: 'security-ai',
    submapIds: ['cybersecurity-ai'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'eye',
    tags: ['siem', 'soc', 'soar', 'ciberseguranca', 'logs', 'detecao', 'intrusao', 'auditoria', 'dora', 'incidentes'],
    aliases: ['SOC', 'SIEM', 'SOAR', 'SecOps', 'Splunk', 'Sentinel', 'Chronicle'],
    oneLiner: 'A "torre de controlo 24/7" de cibersegurança que recolhe logs de toda a empresa para detetar e travar invasões em tempo real.',
    shortDescription:
      'O **SIEM** (Security Information and Event Management) ingere milhares de milhões de logs de segurança de firewalls, servidores, VPNs, logins IAM, bases de dados e Model Armor, correlacionando padrões suspeitos (ex: login em Lisboa e noutro país com 2 minutos de diferença). O **SOC** é a equipa humana + automação (**SOAR**) que responde em minutos.',
    whyItExists:
      'Atacantes raramente entram com um único clique óbvio — movem-se devagar entre vários sistemas. Só cruzando todos os logs num único cérebro central (SIEM) se consegue ligar os pontos a tempo de travar um ataque de ransomware ou fuga de dados.',
    businessAnalogy:
      'É a central de videovigilância e alarmes 24/7 de um banco com centenas de câmaras interligadas: se o sensor da janela abrir às 3h da manhã e o crachá do cofre for usado sem entrada na portaria, o alarme dispara instantaneamente.',
    deepDive:
      'Exigência obrigatória em banca (regulação **DORA** e **NIS2** na UE): retenção imutável de logs de auditoria, deteção proativa de ameaças (Threat Intelligence), resposta automatizada via playbooks SOAR (ex: bloquear automaticamente uma conta comprometida no Entra ID/IAM) e testes regulares de intrusão (Red Team / Pentesting).',
    historicalContext:
      'Nasceu nos anos 2000 combinando gestão de logs (SIM) com monitorização de eventos (SEM). Hoje evoluiu para SecOps nativo da Cloud assistido por IA para triagem automática de milhares de alertas diários.',
    howItWorks: [
      'Todos os sistemas (WAF, IAM, K8s, Mainframe, BDs, Model Armor) enviam logs de segurança para o SIEM.',
      'Regras e IA correlacionam anomalias e geram alertas priorizados.',
      'Playbooks SOAR isolam automaticamente máquinas/contas comprometidas e escalam para analistas do SOC.',
    ],
    comparisons: [
      {
        targetName: 'Observabilidade / APM',
        targetConceptId: 'observability-apm',
        difference: 'Observabilidade garante performance e uptime técnico; SIEM/SOC garante defesa contra ciberataques, fraude interna e prova legal de auditoria.',
        whenToUse: 'Obrigatório integrar TODOS os novos projetos bancários (Cloud ou On-Prem) com o SIEM corporativo antes de ir para produção.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Google Security Operations (ex-Chronicle)', role: 'SIEM/SOAR em escala de petabytes com IA', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft', productName: 'Microsoft Sentinel', role: 'SIEM/SOAR nativo da Cloud integrado com Entra ID', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Detetar e bloquear automaticamente em 12 segundos uma tentativa de exfiltração massiva de dados de uma conta de serviço comprometida.',
    ],
  },
  {
    id: 'graphql-webhooks',
    name: 'Estilos de API (REST vs GraphQL vs gRPC vs Webhooks)',
    shortName: 'REST / GraphQL / gRPC',
    domainId: 'integration-messaging',
    submapIds: ['networking-protocols'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'arrow-left-right',
    tags: ['rest', 'graphql', 'grpc', 'webhooks', 'soap', 'api', 'json', 'integracao', 'protocolo'],
    aliases: ['GraphQL', 'gRPC', 'Webhooks', 'SOAP', 'RESTful', 'API Styles'],
    oneLiner: 'Os 4 grandes formatos de comunicação por API: REST (padrão universal), GraphQL (pede só os campos que precisas), gRPC (binário ultra-rápido) e Webhooks (aviso inverso).',
    shortDescription:
      'Nem todas as integrações usam o mesmo estilo! **REST** é o padrão aberto universal sobre HTTP/JSON; **GraphQL** deixa o cliente (ex: App Mobile) pedir exatamente os campos certos numa só chamada; **gRPC** usa binário ultrarrápido entre microsserviços; e **Webhooks** fazem o servidor avisar-te proativamente quando algo acontece.',
    whyItExists:
      'Apps móveis em 4G sofrem se tiverem de fazer 8 chamadas REST pesadas para desenhar 1 ecrã (problema resolvido por GraphQL ou BFF). Microsserviços internos que trocam 50.000 mensagens/seg precisam da leveza binária do gRPC. E em vez de perguntares de 5 em 5 segundos "o pagamento já caiu?", um **Webhook** notifica-te no segundo exato!',
    businessAnalogy:
      '**REST** = menu fixo do restaurante (pedes Prato 1 e Prato 2). **GraphQL** = buffet à carta onde enches 1 único prato só com o que vais comer. **gRPC** = linguagem abreviada de rádio entre a cozinha e o bar (super rápida). **Webhook** = pager que vibra na tua mesa assim que o prato está pronto (não precisas de perguntar ao balcão a cada minuto!).',
    deepDive:
      'Na banca ainda encontrarás frequentemente **SOAP / XML** (o padrão rígido dos anos 2000 ainda vivo em integrações antigas, Seguros e Autoridade Tributária). Em arquiteturas novas: **REST/OpenAPI** continua a ser o padrão de ouro para APIs públicas e parceiros; **Webhooks** são essenciais para pagamentos (ex: Stripe, MB WAY); **gRPC** domina comunicação interna de alta performance.',
    historicalContext:
      'SOAP dominou 2000–2010; REST dominou 2010–presente; Facebook lançou o GraphQL (2015) para a sua app mobile e a Google lançou o gRPC (2015) com base no seu sistema interno Stubby.',
    howItWorks: [
      'REST: recursos por URL (`GET /clients/42`, `POST /transfers`) em JSON.',
      'GraphQL: 1 endpoint (`/graphql`) onde a App declara exatamente os campos que quer.',
      'gRPC: contrato rígido `.proto` compilado em binário sobre HTTP/2.',
      'Webhooks: sistema externo faz um `POST` assinado para o teu servidor quando um evento ocorre.',
    ],
    comparisons: [
      {
        targetName: 'Event Streaming (Kafka)',
        targetConceptId: 'event-streaming',
        difference: 'Webhooks notificam empresas *externas* pela Internet (HTTP); Kafka/PubSub distribui eventos em altíssimo volume *dentro* da organização.',
        whenToUse: 'Use REST por defeito, Webhooks para callbacks de parceiros, GraphQL para frontends complexos e gRPC entre microsserviços críticos.',
      },
    ],
    vendorMappings: [
      { vendorId: 'apigee', vendorName: 'Google Apigee', productName: 'Apigee (REST / GraphQL / gRPC)', role: 'Governação unificada de vários estilos de API', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Stripe/SIBS envia um Webhook HTTPS assim que um pagamento MB WAY é confirmado no telemóvel do cliente.',
    ],
  },
];
