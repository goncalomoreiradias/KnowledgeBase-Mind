import type { Concept } from '../types/schema';

export const CONCEPTS_DATA_DB_MAINFRAME: Concept[] = [
  // ======================== DATABASES & STORAGE ========================
  {
    id: 'databases-root',
    name: 'Bases de Dados (Visão Geral)',
    shortName: 'Bases de Dados',
    domainId: 'databases',
    submapIds: ['macro-it', 'packet-journey', 'databases-tree'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'database',
    tags: ['bases de dados', 'database', 'bd', 'db', 'dados', 'storage', 'sql', 'nosql', 'armazenamento'],
    aliases: ['BD', 'DB', 'Base de Dados', 'Database', 'SGBD', 'DBMS'],
    oneLiner: 'Sistema especializado para guardar, organizar, proteger e pesquisar grandes volumes de informação de forma fiável.',
    shortDescription:
      'Uma Base de Dados é muito mais do que um ficheiro Excel: é um motor de software otimizado para permitir que milhares de utilizadores leiam e escrevam dados ao mesmo tempo sem corromper nada, com segurança, backups e pesquisas em milissegundos.',
    whyItExists:
      'Ficheiros normais partem-se quando duas pessoas escrevem ao mesmo tempo e ficam lentos com milhões de linhas. As Bases de Dados resolvem concorrência, durabilidade (ACID), índices rápidos e controlo de acessos. Existem vários tipos (Relacionais, Documentais, Chave-Valor, Analíticas) porque nenhum motor único é perfeito para todos os problemas.',
    businessAnalogy:
      'Se um ficheiro no computador é um caderno de apontamentos numa gaveta, uma Base de Dados é uma biblioteca moderna com bibliotecários ultra-rápidos, ficheiros de índice (para achar qualquer página em 0,01s) e regras estritas para ninguém rasgar páginas enquanto outro lê.',
    deepDive:
      'A confusão mais comum no IT é misturar **a linguagem** (SQL), **o paradigma** (Relacional vs NoSQL, OLTP vs OLAP) e **os produtos/motores** (Oracle, PostgreSQL, MySQL, MongoDB, Redis). Pensa sempre em 3 perguntas ao escolher uma BD: (1) Os dados têm relações rígidas e exigem consistência financeira absoluta? -> Relacional (PostgreSQL/Oracle). (2) Preciso de flexibilidade de formato JSON e escala horizontal fácil? -> NoSQL Documental (MongoDB). (3) Preciso de velocidade extrema em microssegundos (sessões/cache)? -> Key-Value em memória (Redis). (4) Vou analisar terabytes de histórico? -> Analítica/OLAP (BigQuery/Snowflake).',
    historicalContext:
      'Nos anos 1960 os dados eram guardados em hierarquias rígidas de Mainframes (IBM IMS). Em 1970, Edgar Codd (IBM) inventou o modelo Relacional (tabelas ligadas por chaves), originando a Oracle (1979), DB2, PostgreSQL e MySQL. Nos anos 2000, com a escala da Web (Google, Amazon, Facebook), surgiram as bases de dados NoSQL.',
    howItWorks: [
      'A aplicação liga-se à Base de Dados por rede (ex: IP interno + Porta 5432/1521).',
      'Envia uma instrução de leitura ou escrita (ex: query SQL).',
      'O motor da BD usa Índices (como o índice remissivo de um livro) para localizar os dados sem ler tudo.',
      'Garante que a gravação é segura em disco (Write-Ahead Log) mesmo que falte a luz a meio.',
    ],
    comparisons: [
      {
        targetName: 'Relacional (RDBMS) vs NoSQL',
        targetConceptId: 'rdbms',
        difference: 'Relacional impõe estrutura rígida de tabelas e transações fortes (ACID); NoSQL privilegia flexibilidade de schema e escala horizontal.',
        whenToUse: 'Regra segura: comece com Relacional (PostgreSQL) por defeito, e adicione NoSQL/Redis apenas quando o caso de uso pedir.',
      },
    ],
    vendorMappings: [
      { vendorId: 'postgresql', vendorName: 'PostgreSQL', productName: 'PostgreSQL', role: 'Relacional Open Source mais admirada hoje', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'oracle', vendorName: 'Oracle', productName: 'Oracle Database', role: 'Relacional Enterprise tradicional (Banca)', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'mysql', vendorName: 'Oracle / Open Source', productName: 'MySQL', role: 'Relacional clássica da Web', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'mongodb', vendorName: 'MongoDB', productName: 'MongoDB Atlas', role: 'NoSQL Documental líder', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'redis', vendorName: 'Redis', productName: 'Redis', role: 'Base de dados/Cache em memória', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Um banco moderno usa várias BDs ao mesmo tempo ("Persistência Poliglota"): DB2/Oracle no Core, PostgreSQL nos novos microsserviços, Redis para sessões rápidas e BigQuery/Snowflake para analítica.',
    ],
    keyTakeaway: 'Não existe "a melhor base de dados": existe o motor certo para cada padrão de acesso (Transacional, Cache, Documento ou Analítico).',
  },
  {
    id: 'sql-language',
    name: 'SQL (A Linguagem, NÃO um produto!)',
    shortName: 'SQL (Linguagem)',
    domainId: 'databases',
    submapIds: ['databases-tree'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'terminal',
    tags: ['sql', 'linguagem', 'bases de dados', 'query', 'select', 'oracle', 'postgresql', 'mysql', 'dados'],
    aliases: ['Structured Query Language', 'Query', 'DDL', 'DML', 'ANSI SQL'],
    oneLiner: 'É a LINGUAGEM padrão para falar com bases de dados relacionais — não é uma marca nem um software específico!',
    shortDescription:
      'SQL (Structured Query Language) é o idioma universal usado para pedir, inserir, atualizar e cruzar dados em tabelas (ex: `SELECT nome FROM clientes WHERE saldo > 1000`). Oracle, PostgreSQL, MySQL, SQL Server e BigQuery são todos softwares diferentes que "falam" SQL!',
    whyItExists:
      'Esclarecimento crucial: muitas pessoas confundem "SQL" com "Microsoft SQL Server" ou comparam "SQL vs Oracle vs MySQL". Na verdade, SQL é como o "Inglês" — e Oracle, PostgreSQL, MySQL e SQL Server são como "EUA, Reino Unido, Austrália e Canadá": cada um tem o seu sotaque próprio (dialeto: PL/SQL, PL/pgSQL, T-SQL), mas todos entendem a mesma língua base!',
    businessAnalogy:
      'SQL é a linguagem musical (partitura). Oracle, PostgreSQL e MySQL são os diferentes instrumentos/orquestras (um piano Steinway, uma orquestra moderna open-source, um teclado versátil) que leem a mesma partitura.',
    deepDive:
      'O SQL divide-se em 3 famílias de comandos: **DQL/DML** (ler e manipular dados: `SELECT`, `INSERT`, `UPDATE`, `DELETE`), **DDL** (definir estrutura das tabelas: `CREATE TABLE`, `ALTER TABLE`) e **DCL** (permissões: `GRANT`, `REVOKE`). É uma linguagem *declarativa*: tu dizes O QUE queres ("dá-me o total de vendas por agência em 2026") e o motor da base de dados decide SOZINHO como encontrar isso da forma mais rápida.',
    historicalContext:
      'Criada na IBM nos anos 1970 (originalmente chamada SEQUEL) para concretizar o modelo relacional de Edgar Codd. Tornou-se norma internacional ANSI/ISO em 1986 e, 40 anos depois, continua a ser a linguagem de dados mais usada do planeta (até em Big Data e Data Lakes!).',
    howItWorks: [
      'O utilizador ou aplicação escreve uma instrução SQL (ex: `SELECT * FROM contas JOIN clientes ...`).',
      'O motor da BD (ex: PostgreSQL ou Oracle) analisa a frase e gera um "Plano de Execução" otimizado.',
      'O motor lê os índices/tabelas e devolve o resultado em linhas e colunas.',
    ],
    comparisons: [
      {
        targetName: 'Oracle / PostgreSQL / MySQL',
        targetConceptId: 'rdbms',
        difference: 'SQL é a linguagem; Oracle, PostgreSQL, MySQL, DB2 e SQL Server são os MOTORES (produtos) que implementam e executam SQL.',
        whenToUse: 'Saber SQL permite trabalhar com praticamente qualquer base de dados relacional ou Data Warehouse do mercado.',
      },
    ],
    vendorMappings: [
      { vendorId: 'oracle', vendorName: 'Oracle', productName: 'Dialeto PL/SQL', role: 'Extensão proprietária de SQL da Oracle', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'postgresql', vendorName: 'PostgreSQL', productName: 'Dialeto PL/pgSQL (mais próximo do ANSI SQL)', role: 'Implementação SQL rigorosa e extensível', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'sqlserver', vendorName: 'Microsoft', productName: 'T-SQL (SQL Server)', role: 'Dialeto SQL da Microsoft (muitas vezes chamado só "SQL")', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'bigquery', vendorName: 'Google Cloud', productName: 'GoogleSQL (BigQuery)', role: 'SQL analítico à escala de petabytes', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'A mesma query `SELECT cliente_id, SUM(valor) FROM movimentos GROUP BY cliente_id` corre quase sem alterações em Oracle, PostgreSQL, MySQL, DB2, BigQuery e Snowflake!',
    ],
    keyTakeaway: 'SQL = o idioma universal dos dados. Oracle, PostgreSQL, MySQL e SQL Server = os diferentes motores que falam esse idioma.',
  },
  {
    id: 'rdbms',
    name: 'Bases de Dados Relacionais (RDBMS)',
    shortName: 'Relacional (RDBMS)',
    domainId: 'databases',
    submapIds: ['databases-tree'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'table',
    tags: ['rdbms', 'relacional', 'tabelas', 'acid', 'chaves', 'sql', 'bases de dados', 'integridade'],
    aliases: ['RDBMS', 'SQL Database', 'BD Relacional', 'ACID'],
    oneLiner: 'Organiza dados em tabelas (linhas e colunas) ligadas por chaves, garantindo integridade absoluta e transações ACID.',
    shortDescription:
      'Numa base de dados relacional (RDBMS), os dados são modelados em tabelas bem estruturadas (ex: tabela `Clientes`, tabela `Contas`, tabela `Movimentos`) ligadas através de Chaves Primárias e Chaves Estrangeiras, impedindo dados órfãos ou inconsistentes.',
    whyItExists:
      'Imagina transferir 500€ da Conta A para a Conta B e a luz falhar depois de tirar da A mas antes de creditar na B. As bases relacionais oferecem **ACID** (Atomicidade: ou acontece tudo ou não acontece nada!) — por isso são a espinha dorsal da banca e finanças.',
    businessAnalogy:
      'É como um sistema de folhas Excel super-inteligentes interligadas onde é fisicamente impossível criar uma fatura para um cliente que não existe ou perder dinheiro a meio de uma transferência.',
    deepDive:
      'Os 4 pilares **ACID**: **A**tomicity (tudo ou nada), **C**onsistency (regras e relações nunca quebram), **I**solation (transações simultâneas não se interferem), **D**urability (uma vez confirmado, o dado sobrevive a quedas de energia). Nesta própria app que estamos a construir, a nossa base de conceitos e relações usa exatamente um modelo relacional para garantir que nunca existem ligações quebradas!',
    historicalContext:
      'Baseado no artigo seminal de Edgar F. Codd (1970) sobre álgebra relacional. Dominou absolutamente o mundo empresarial durante 40 anos e continua hoje a ser o alicerce da maioria dos sistemas críticos.',
    howItWorks: [
      'Define-se um Schema rigoroso: tabelas, tipos de colunas (texto, número, data) e relações (Foreign Keys).',
      'As aplicações consultam e alteram dados usando transações SQL (`BEGIN ... COMMIT / ROLLBACK`).',
      'O motor valida automaticamente restrições de integridade antes de gravar.',
    ],
    comparisons: [
      {
        targetName: 'NoSQL',
        targetConceptId: 'nosql',
        difference: 'RDBMS exige schema definido antecipadamente e brilha em relações complexas (JOINs) e transações ACID; NoSQL permite documentos flexíveis e escalabilidade horizontal massiva.',
        whenToUse: 'Use sempre para dados financeiros, clientes, contratos, inventário e grafos relacionais bem definidos.',
      },
    ],
    vendorMappings: [
      { vendorId: 'postgresql', vendorName: 'PostgreSQL', productName: 'PostgreSQL', role: 'RDBMS Open Source padrão moderno', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'oracle', vendorName: 'Oracle', productName: 'Oracle Database', role: 'RDBMS Enterprise de altíssima gama', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'mysql', vendorName: 'MySQL', productName: 'MySQL / MariaDB', role: 'RDBMS popular em web/e-commerce', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'sqlserver', vendorName: 'Microsoft', productName: 'SQL Server', role: 'RDBMS corporativo ecossistema Microsoft', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'ibm', vendorName: 'IBM', productName: 'IBM DB2', role: 'RDBMS clássico de Mainframe e Banca', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Contas bancárias, movimentos de débito/crédito, registos de clientes e sistemas ERP.',
    ],
  },
  {
    id: 'oracle-db',
    name: 'Oracle Database',
    shortName: 'Oracle DB',
    domainId: 'databases',
    submapIds: ['databases-tree'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'database',
    tags: ['oracle', 'rdbms', 'sql', 'bases de dados', 'banca', 'enterprise', 'plsql', 'legacy', 'licenciamento'],
    aliases: ['Oracle', 'Oracle DB', 'PL/SQL', 'Exadata', 'Oracle RAC'],
    oneLiner: 'O gigante comercial das bases de dados relacionais: ultra-robusto e líder histórico na banca, mas caro e proprietário.',
    shortDescription:
      'Oracle Database é uma base de dados relacional comercial (proprietária) famosa pela extrema fiabilidade, desempenho em cargas gigantescas e funcionalidades avançadas como RAC (clusters ativos-ativos) e particionamento complexo.',
    whyItExists:
      'Nos anos 80-2000, quando não existiam alternativas open-source maduras, a Oracle oferecia garantia enterprise, suporte 24/7 e escala que nenhum outro motor conseguia. Por isso quase todos os grandes bancos, seguradoras e telcos construíram o seu core sobre Oracle.',
    businessAnalogy:
      'É como um avião executivo topo de gama com manutenção oficial da fábrica: extremamente potente e fiável para missões críticas, mas com custos de aquisição, licenças por núcleo de CPU e manutenção elevadíssimos (e difícil de trocar por outra marca).',
    deepDive:
      '**Porque é tão debatida hoje?** A Oracle continua tecnicamente excelente, mas o seu modelo de **licenciamento por core de CPU** (muito caro, especialmente ao migrar para AWS/GCP/Azure) e o **vendor lock-in** (lógica de negócio presa em código proprietário `PL/SQL`) levam hoje a maioria das novas arquiteturas — e muitos programas de modernização bancária — a escolher **PostgreSQL** para novos projetos, mantendo Oracle apenas onde a migração é demasiado arriscada ou em sistemas core já estáveis.',
    historicalContext:
      'Fundada por Larry Ellison em 1977 (inspirado no paper da IBM), lançou a primeira BD relacional SQL comercial em 1979. Durante décadas foi sinónimo de "Base de Dados Empresarial".',
    howItWorks: [
      'Corre em servidores dedicados On-Prem (frequentemente hardware Oracle Exadata) ou na Cloud (OCI / Oracle Database@GoogleCloud/AWS/Azure).',
      'Suporta linguagem própria PL/SQL para lógica complexa dentro da própria BD.',
      'Oferece alta disponibilidade avançada (Data Guard, RAC) com perda de dados zero.',
    ],
    comparisons: [
      {
        targetName: 'PostgreSQL',
        targetConceptId: 'postgresql',
        difference: 'Oracle é proprietária e muito cara em licenças; PostgreSQL é 100% Open Source (licença gratuita), tem 90%+ das capacidades enterprise e corre de forma nativa e barata em qualquer Cloud.',
        whenToUse: 'Mantenha Oracle em sistemas críticos já existentes com forte PL/SQL; prefira PostgreSQL para novas aplicações e modernização Cloud.',
      },
      {
        targetName: 'MySQL',
        targetConceptId: 'mysql',
        difference: 'Oracle DB é desenhada para cargas bancárias pesadíssimas; MySQL (curiosamente também comprada pela Oracle em 2010!) é mais leve e focada em apps web.',
        whenToUse: 'Oracle para sistemas enterprise legacy/pesados; MySQL ou PostgreSQL para apps web e microsserviços.',
      },
    ],
    vendorMappings: [
      { vendorId: 'oracle', vendorName: 'Oracle', productName: 'Oracle Database 23ai / Exadata', role: 'Motor relacional comercial líder em banca', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Sistemas de crédito, seguros, faturação de telecomunicações e ERPs (SAP/Oracle EBS) em grandes grupos portugueses.',
    ],
    keyTakeaway: 'Oracle = "o tanque de guerra clássico" da banca. Excelente motor, mas hoje evita-se em projetos novos devido ao custo de licenças e lock-in.',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    shortName: 'PostgreSQL',
    domainId: 'databases',
    submapIds: ['databases-tree'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'database',
    tags: ['postgresql', 'postgres', 'rdbms', 'sql', 'open source', 'bases de dados', 'cloud', 'json', 'vetores'],
    aliases: ['Postgres', 'PG', 'AlloyDB', 'Supabase', 'Cloud SQL Postgres'],
    oneLiner: 'A base de dados relacional Open Source mais avançada e mais adotada hoje em dia para arquiteturas modernas.',
    shortDescription:
      'PostgreSQL ("Postgres") é um motor relacional Open Source extremamente rigoroso, gratuito em licenciamento e incrivelmente versátil: suporta SQL avançado, dados JSON (estilo NoSQL), dados geoespaciais (PostGIS) e até vetores de IA (pgvector)!',
    whyItExists:
      '**Porque é a mais usada hoje em dia?** Combina a robustez enterprise próxima da Oracle com liberdade total (zero custos de licença, zero lock-in), ecossistema vibrante de extensões e suporte nativo em TODAS as Clouds (AWS RDS/Aurora, GCP Cloud SQL/AlloyDB, Azure Flexible Server, Supabase).',
    businessAnalogy:
      'É como um automóvel modular construído por engenheiros do mundo inteiro: tem fiabilidade de gama alta, não pagas royalties absurdos à marca, podes adicionar acessórios (JSON, Mapas, IA) e qualquer oficina (Cloud ou On-Prem) sabe mantê-lo.',
    deepDive:
      'O PostgreSQL destaca-se pelo cumprimento estrito da norma ANSI SQL, excelente gestão de concorrência (MVCC — leitores nunca bloqueiam escritores), suporte nativo a `JSONB` (permitindo misturar tabelas rígidas com documentos flexíveis no mesmo sítio) e a extensão `pgvector` (permitindo pesquisa semântica/IA sem precisar de outra BD só para vetores). É hoje a escolha nº 1 de Arquitetos de Soluções para sair de Oracle/SQL Server.',
    historicalContext:
      'Nasceu em 1986 na Universidade da Califórnia em Berkeley (projeto POSTGRES liderado por Michael Stonebraker). Ao longo de 35+ anos de engenharia open-source rigorosa, superou o MySQL em popularidade entre developers e arquitetos enterprise.',
    howItWorks: [
      'Escuta por defeito na porta TCP 5432.',
      'Armazena tabelas relacionais ACID + colunas flexíveis JSONB ou vetores.',
      'Pode correr em contentores/VMs on-prem ou como PaaS gerido na Cloud (com failover automático).',
    ],
    comparisons: [
      {
        targetName: 'Oracle Database',
        targetConceptId: 'oracle-db',
        difference: 'PostgreSQL é gratuito/open-source e multi-cloud nativo; Oracle tem licenciamento proprietário caro.',
        whenToUse: 'Escolha padrão para 80% das novas aplicações empresariais, SaaS e migrações de Oracle.',
      },
      {
        targetName: 'MySQL',
        targetConceptId: 'mysql',
        difference: 'PostgreSQL é mais rico em funcionalidades (queries analíticas complexas, integridade estrita, JSONB, pgvector, extensões); MySQL é ligeiramente mais simples para leituras web básicas.',
        whenToUse: 'Prefira PostgreSQL para novas arquiteturas empresariais e de dados complexos; use MySQL apenas se a equipa/ferramenta já exigir MySQL.',
      },
    ],
    vendorMappings: [
      { vendorId: 'postgresql', vendorName: 'PostgreSQL Global Dev Group', productName: 'PostgreSQL Open Source', role: 'Motor comunitário gratuito', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud SQL / AlloyDB for PostgreSQL', role: 'Postgres gerido e de ultra-performance na GCP', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon RDS / Aurora PostgreSQL', role: 'Postgres gerido na AWS', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Database for PostgreSQL', role: 'Postgres gerido na Azure', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'A própria arquitetura de produção recomendada para escalar esta web app (KnowledgeBase Mind) usa PostgreSQL!',
      'Bancos digitais (Nubank, Revolut, etc.) e projetos de saída de Oracle em bancos tradicionais.',
    ],
    keyTakeaway: 'Se um Arquiteto hoje só puder escolher UMA base de dados relacional para novos projetos, a resposta quase universal é PostgreSQL.',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    shortName: 'MySQL',
    domainId: 'databases',
    submapIds: ['databases-tree'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'database',
    tags: ['mysql', 'mariadb', 'rdbms', 'sql', 'web', 'bases de dados', 'lamp'],
    aliases: ['MariaDB', 'MySQL Server', 'InnoDB'],
    oneLiner: 'A base de dados relacional que popularizou a Web moderna (WordPress, e-commerce, startups) pela simplicidade e rapidez.',
    shortDescription:
      'MySQL é uma base de dados relacional open-source famosa por ser fácil de instalar, leve e muito rápida em leituras simples de aplicações web. Hoje é mantida pela Oracle (com um fork totalmente comunitário chamado MariaDB).',
    whyItExists:
      'Nos anos 2000, enquanto Oracle e SQL Server custavam fortunas, o MySQL era gratuito e fácil de correr em qualquer servidor Linux barato — alimentando a explosão da Web (Facebook, YouTube, Wikipedia, WordPress nasceram em MySQL).',
    businessAnalogy:
      'É como um carro citadino económico e super popular: fácil de conduzir, barato de manter e existe em todo o lado — ótimo para o dia a dia web, mesmo que para cargas analíticas muito complexas muitos hoje prefiram o PostgreSQL.',
    deepDive:
      'O MySQL brilha em aplicações web tradicionais orientadas a leitura (catálogos, CMS, lojas online). Historicamente era menos rigoroso com a norma SQL e menos extensível que o PostgreSQL; além disso, como foi adquirido pela Oracle em 2010, muitas empresas preferem PostgreSQL ou MariaDB em projetos novos para evitar qualquer risco estratégico de governação da marca.',
    historicalContext:
      'Criado na Suécia em 1995 (o nome vem de "My", filha do cofundador Michael Widenius). Parte do famoso stack LAMP (Linux, Apache, MySQL, PHP). Comprado pela Sun Microsystems em 2008 e pela Oracle em 2010.',
    howItWorks: [
      'Escuta por defeito na porta TCP 3306.',
      'Usa o motor de armazenamento InnoDB para garantir transações ACID e integridade.',
      'Replica facilmente para várias réplicas de leitura (Read Replicas) para aguentar tráfego web.',
    ],
    comparisons: [
      {
        targetName: 'PostgreSQL',
        targetConceptId: 'postgresql',
        difference: 'MySQL venceu a primeira era da Web pela simplicidade; PostgreSQL venceu a era moderna Cloud/Enterprise pela riqueza de SQL, extensões e governação open-source independente.',
        whenToUse: 'Use MySQL quando já existe no ecossistema (WordPress, Magento, apps legacy web); prefira PostgreSQL para sistemas novos.',
      },
    ],
    vendorMappings: [
      { vendorId: 'mysql', vendorName: 'MySQL / Oracle', productName: 'MySQL Community / Enterprise', role: 'Motor relacional web', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon Aurora MySQL', role: 'MySQL cloud-native de alta escala', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud SQL for MySQL', role: 'MySQL gerido na GCP', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'WordPress, Shopify, Uber (histórico), portais institucionais e lojas e-commerce.',
    ],
  },
  {
    id: 'nosql',
    name: 'Bases de Dados NoSQL (Não-Relacionais)',
    shortName: 'NoSQL',
    domainId: 'databases',
    submapIds: ['databases-tree'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'file-json',
    tags: ['nosql', 'nao relacional', 'bases de dados', 'mongodb', 'redis', 'escalabilidade', 'schema-less'],
    aliases: ['Not Only SQL', 'Não Relacional', 'Document', 'Key-Value', 'Graph DB', 'Wide Column'],
    oneLiner: 'Família de bases de dados que abandonam tabelas rígidas para ganhar flexibilidade de formato e escala horizontal extrema.',
    shortDescription:
      'NoSQL ("Not Only SQL") agrupa 4 modelos especializados: **Documental** (guarda JSONs flexíveis — MongoDB), **Chave-Valor** (ultra-rápido em memória — Redis), **Colunar Largo** (escala planetária — Cassandra/Bigtable) e **Grafo** (redes complexas de ligações — Neo4j).',
    whyItExists:
      'Quando empresas como Google e Amazon precisaram de servir centenas de milhões de utilizadores em simultâneo e guardar dados com atributos sempre a mudar (ex: um catálogo com livros, sapatos e seguros), as tabelas rígidas de um único servidor relacional não escalavam facilmente.',
    businessAnalogy:
      'Se uma BD Relacional é um arquivo com formulários em papel padronizados e fixos, uma BD NoSQL é um sistema de pastas flexíveis onde cada pasta pode conter documentos diferentes e pode ser espalhada automaticamente por 100 escritórios ao mesmo tempo.',
    deepDive:
      'Importante desmistificar: NoSQL NÃO substituiu o SQL! Hoje trabalham lado a lado. A regra é entender o **trade-off**: BDs NoSQL escalam horizontalmente (sharding por dezenas de servidores) com facilidade e aceitam schemas evolutivos, mas não são ideais para cruzar 12 tabelas diferentes com `JOIN`s complexos.',
    historicalContext:
      'O termo popularizou-se em 2009 após os papers da Google (Bigtable, 2006) e da Amazon (Dynamo, 2007), impulsionando o nascimento do MongoDB, Redis, Cassandra e DynamoDB.',
    howItWorks: [
      'Dados são guardados no formato mais próximo do objeto da aplicação (ex: documento JSON ou par Chave -> Valor).',
      'Distribuídos automaticamente por vários nós (partições/shards) para crescer sem limites.',
      'Consultados por chave ou índices específicos em vez de múltiplos JOINs.',
    ],
    comparisons: [
      {
        targetName: 'Relacional (RDBMS)',
        targetConceptId: 'rdbms',
        difference: 'Relacional otimiza integridade e relações complexas; NoSQL otimiza velocidade por chave, flexibilidade de formato e escala horizontal.',
        whenToUse: 'Use NoSQL para catálogos heterogéneos, perfis de sessão, telemetria IoT, deteção de fraude em grafos e cache.',
      },
    ],
    vendorMappings: [
      { vendorId: 'mongodb', vendorName: 'MongoDB', productName: 'MongoDB', role: 'Líder NoSQL Documental', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'redis', vendorName: 'Redis', productName: 'Redis', role: 'Líder NoSQL Chave-Valor em memória', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon DynamoDB', role: 'NoSQL Serverless de latência <10ms', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Firestore / Cloud Bigtable', role: 'Documental Serverless & Wide-Column massivo', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Catálogo de produtos financeiros/seguros com atributos muito distintos (MongoDB) ou rede de deteção de fraude entre contas (Graph DB).',
    ],
  },
  {
    id: 'document-db',
    name: 'Base de Dados Documental (MongoDB)',
    shortName: 'Documental (Mongo)',
    domainId: 'databases',
    submapIds: ['databases-tree'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'file-json',
    tags: ['mongodb', 'documental', 'json', 'nosql', 'bases de dados', 'firestore', 'schema flexivel'],
    aliases: ['MongoDB', 'Document Store', 'Firestore', 'Cosmos DB', 'JSON Database'],
    oneLiner: 'Guarda registos inteiros como documentos JSON autocontidos, sem precisar de partir os dados por várias tabelas.',
    shortDescription:
      'Numa base de dados documental (como MongoDB ou Firestore), um cliente e todos os seus endereços, preferências e contactos podem viver num único documento JSON legível, permitindo evoluir campos rapidamente sem migrações pesadas.',
    whyItExists:
      'Agiliza muito o desenvolvimento de aplicações onde o formato dos dados varia de registo para registo (ex: formulários dinâmicos, apólices de seguros, perfis digitais, catálogos).',
    businessAnalogy:
      'É como guardar toda a ficha clínica de um paciente numa única pasta completa (em vez de espalhar o nome numa gaveta, exames noutra e receitas noutra).',
    deepDive:
      'Em vez de Tabelas e Linhas, tem Coleções e Documentos (JSON/BSON). A regra de ouro de modelação é: "dados que são lidos juntos, vivem juntos no mesmo documento". Isso torna as leituras rapidíssimas (1 leitura em vez de 5 JOINs), mas exige cuidado se o mesmo dado estiver duplicado em muitos documentos.',
    historicalContext:
      'O MongoDB nasceu em 2009 ("huMONGOus" = gigantesco) e rapidamente se tornou o rosto mais famoso do movimento NoSQL junto de equipas ágeis e aplicações web/mobile.',
    howItWorks: [
      'A aplicação envia um objeto JSON diretamente para a coleção (ex: `db.propostas.insertOne({...})`).',
      'O motor indexa campos dentro do JSON para buscas rápidas.',
      'Replica automaticamente entre vários servidores (Replica Set) para alta disponibilidade.',
    ],
    comparisons: [
      {
        targetName: 'PostgreSQL (com JSONB)',
        targetConceptId: 'postgresql',
        difference: 'MongoDB é nativamente documental e facilita sharding horizontal; PostgreSQL oferece o melhor dos dois mundos (tabelas relacionais + colunas JSONB) para a maioria dos casos.',
        whenToUse: 'Use Documental quando os dados são naturalmente documentos hierárquicos variáveis (ex: ODL de perfil 360º, propostas, catálogos).',
      },
    ],
    vendorMappings: [
      { vendorId: 'mongodb', vendorName: 'MongoDB', productName: 'MongoDB Atlas', role: 'BD Documental multi-cloud líder', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Cloud Firestore', role: 'BD Documental serverless em tempo real', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft Azure', productName: 'Azure Cosmos DB', role: 'BD NoSQL multi-modelo distribuída globalmente', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Camada ODL (Operational Data Layer) em MongoDB para servir a "Visão 360º do Cliente" em milissegundos aos canais digitais, libertando o Mainframe.',
    ],
  },
  {
    id: 'key-value-cache',
    name: 'Cache em Memória & Key-Value (Redis)',
    shortName: 'Cache / Redis',
    domainId: 'databases',
    submapIds: ['databases-tree', 'packet-journey'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'zap',
    tags: ['redis', 'cache', 'memoria', 'ram', 'key-value', 'nosql', 'performance', 'latencia'],
    aliases: ['Redis', 'Valkey', 'Memcached', 'In-Memory', 'Cache'],
    oneLiner: 'Armazena dados frequentemente pedidos diretamente em memória RAM para responder em menos de 1 milissegundo.',
    shortDescription:
      'Ler de disco numa base de dados normal demora alguns milissegundos; ler de memória RAM no Redis demora microssegundos (10x a 100x mais rápido). Funciona como um dicionário ultra-veloz `Chave -> Valor` à frente da base de dados principal.',
    whyItExists:
      'Evita bombardear o Mainframe ou a base de dados Oracle/PostgreSQL milhões de vezes com a mesma pergunta repetida (ex: taxas de câmbio, sessões de login, tokens, saldos consultados 20 vezes seguidas).',
    businessAnalogy:
      'A Base de Dados principal é o arquivo na cave; o Redis (Cache) são os post-its colados diretamente na tua secretária para as informações que precisas a cada 5 segundos.',
    deepDive:
      'O padrão mais famoso chama-se **Cache-Aside**: a aplicação pergunta primeiro ao Redis ("tens a sessão X?"). Se sim (**Cache Hit**), responde em 0,5ms! Se não (**Cache Miss**), vai à base de dados principal, devolve ao utilizador e guarda uma cópia no Redis com prazo de validade (**TTL — Time To Live**, ex: 5 minutos).',
    historicalContext:
      'Criado por Salvatore Sanfilippo em 2009 para acelerar uma startup italiana. Tornou-se componente padrão de quase todas as arquiteturas web e bancárias de alto volume.',
    howItWorks: [
      'App recebe pedido e consulta a Chave no Redis (em RAM).',
      'Cache Hit -> resposta imediata (<1ms), zero carga na BD principal.',
      'Cache Miss -> consulta BD principal e popula o Redis com TTL automático.',
    ],
    comparisons: [
      {
        targetName: 'Bases de Dados em Disco (Postgres/Oracle)',
        targetConceptId: 'rdbms',
        difference: 'Redis prioriza velocidade extrema em RAM (dados temporários ou deriváveis); Postgres/Oracle são a fonte de verdade permanente em disco.',
        whenToUse: 'Use como acelerador à frente de BDs/Mainframes, sessões de login, Rate Limiting de APIs e rankings em tempo real.',
      },
    ],
    vendorMappings: [
      { vendorId: 'redis', vendorName: 'Redis', productName: 'Redis Enterprise / Open Source', role: 'Motor in-memory líder mundial', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Memorystore for Redis / Valkey', role: 'Redis gerido na GCP', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon ElastiCache', role: 'Cache gerido na AWS', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Guardar sessões autenticadas do Homebanking e contadores de Rate Limiting no API Gateway.',
    ],
  },
  {
    id: 'oltp-vs-olap',
    name: 'OLTP (Transacional) vs OLAP (Analítico)',
    shortName: 'OLTP vs OLAP',
    domainId: 'databases',
    submapIds: ['databases-tree', 'data-odl-adl-edl'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'bar-chart',
    tags: ['oltp', 'olap', 'transacional', 'analitico', 'bases de dados', 'data warehouse', 'colunar', 'linhas'],
    aliases: ['Transacional vs Analítico', 'Row vs Columnar', 'OLTP', 'OLAP'],
    oneLiner: 'A grande divisão do mundo dos dados: OLTP serve o dia-a-dia rápido (1 cliente); OLAP analisa milhões de registos históricos.',
    shortDescription:
      '**OLTP** (Online Transaction Processing) é otimizado para milhões de pequenas operações rápidas de leitura/escrita (ex: fazer um pagamento, atualizar morada — Oracle, PostgreSQL, DB2). **OLAP** (Online Analytical Processing) é otimizado para varrer milhares de milhões de linhas históricas e calcular tendências (ex: risco de crédito dos últimos 5 anos — BigQuery, Snowflake).',
    whyItExists:
      'Se um analista correr um relatório pesado de 5 anos diretamente na base de dados transacional (OLTP) que atende os clientes no ATM/App, o banco inteiro fica lento ou para! Por isso separamos fisicamente os dados transacionais dos analíticos através de pipelines (ETL/CDC).',
    businessAnalogy:
      'OLTP é a caixa registadora do supermercado (tem de passar cada produto em 1 segundo sem parar a fila). OLAP é o gabinete de direção que junta os talões de todas as lojas dos últimos 3 anos para decidir onde abrir a próxima loja.',
    deepDive:
      'A diferença técnica está no armazenamento em disco: motores **OLTP** guardam dados **por linha** (para ler/gravar rapidamente todos os dados de 1 cliente), enquanto motores **OLAP** guardam dados **por coluna** (armazenamento colunar como Parquet/Capacitor — para somar rapidamente a coluna `valor_emprestimo` em 500 milhões de linhas ignorando as outras 80 colunas!).',
    historicalContext:
      'Nos anos 1990 Bill Inmon e Ralph Kimball formalizaram a separação entre sistemas operacionais (OLTP) e Data Warehouses analíticos (OLAP) — fundação de toda a engenharia de dados moderna.',
    howItWorks: [
      'Sistemas operacionais (Apps/Mainframe) escrevem continuamente em BDs OLTP.',
      'Pipelines (CDC ou ETL) copiam esses dados sem impactar a operação.',
      'Os dados aterram em plataformas OLAP (Data Warehouse / Lakehouse) otimizadas para BI, Machine Learning e reportes regulatórios.',
    ],
    comparisons: [
      {
        targetName: 'ODL vs ADL',
        targetConceptId: 'odl',
        difference: 'OLTP alimenta a camada operacional (ODL); OLAP é o motor da camada analítica (ADL/EDL).',
        whenToUse: 'Nunca corra dashboards pesados de BI diretamente contra bases de dados OLTP de produção!',
      },
    ],
    vendorMappings: [
      { vendorId: 'postgresql', vendorName: 'PostgreSQL / Oracle / DB2', productName: 'Motores OLTP', role: 'Transações rápidas por linha', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'bigquery', vendorName: 'Google BigQuery / Snowflake', productName: 'Motores OLAP', role: 'Análise colunar de terabytes/petabytes', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Transferir dinheiro na App -> OLTP (milissegundos). Calcular a taxa de incumprimento por distrito nos últimos 10 anos -> OLAP (segundos sobre milhares de milhões de linhas).',
    ],
    keyTakeaway: 'Esta é uma das distinções mais valiosas para um Arquiteto de Soluções: NUNCA misture cargas analíticas pesadas (OLAP) na BD transacional (OLTP).',
  },

  // ======================== DATA ARCHITECTURE & GOVERNANCE ========================
  {
    id: 'cdc',
    name: 'CDC (Change Data Capture)',
    shortName: 'CDC',
    domainId: 'data-architecture',
    submapIds: ['macro-it', 'data-odl-adl-edl'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'activity',
    tags: ['cdc', 'change data capture', 'ingestao', 'mainframe', 'replicacao', 'tempo real', 'debezium', 'qlik', 'kafka'],
    aliases: ['Change Data Capture', 'Captura de Alterações', 'Log-based CDC', 'Debezium', 'Qlik Replicate'],
    oneLiner: 'Captura automaticamente cada inserção, alteração ou remoção numa base de dados (lendo o seu log interno) e envia-a em tempo real para a Cloud.',
    shortDescription:
      'Em vez de copiar uma tabela inteira de 50 milhões de linhas todas as noites, o CDC lê continuamente o "diário de bordo" interno (Transaction Log) da base de dados de origem (ex: DB2 Mainframe ou Oracle) e transmite apenas o que mudou, segundo a segundo.',
    whyItExists:
      'Em ambientes bancários com Mainframes caros (custo em MIPS), fazer queries pesadas de extração destrói a performance e dispara a fatura. O CDC baseado em logs (ou sobre tabelas réplica) extrai alterações com impacto quase nulo na operação e mantém a Cloud/ODL atualizada em quase tempo real!',
    businessAnalogy:
      'Em vez de tirares fotocópias do livro de contabilidade inteiro todos os dias à meia-noite, colocas papel químico por baixo da folha: sempre que alguém escreve uma linha nova, uma cópia exata dessa única linha segue imediatamente para a Cloud.',
    deepDive:
      'O padrão ouro é o **Log-Based CDC**: ferramentas como **Qlik Replicate**, **IBM InfoSphere CDC (IIDR)**, **Oracle GoldenGate** ou **Debezium** (open-source) escutam os logs de transação do DB2/Oracle/Postgres e publicam cada mudança (`INSERT`, `UPDATE`, `DELETE` com timestamp e estado anterior/novo) num broker de eventos como **Apache Kafka** ou **Pub/Sub** — alimentando depois a camada **ODL** e a **ADL/EDL** em simultâneo.',
    historicalContext:
      'Evoluiu das ferramentas de replicação de bases de dados nos anos 2000 (GoldenGate, IBM IIDR) até se tornar o coração das arquiteturas modernas de streaming de dados (Kafka Connect + Debezium) nos anos 2015+.',
    howItWorks: [
      'Uma transação altera uma linha no Mainframe DB2 (ou numa tabela réplica do Mainframe).',
      'O motor de BD regista essa mudança no seu Transaction Log.',
      'O agente CDC lê o log sem fazer `SELECT` pesados às tabelas de negócio.',
      'Publica o evento estruturado (Avro/JSON) no Kafka/PubSub -> Pipeline de Ingestão -> ODL & Lakehouse.',
    ],
    comparisons: [
      {
        targetName: 'Batch ETL Tradicional',
        targetConceptId: 'etl-elt',
        difference: 'Batch extrai grandes blocos de noite (latência de 24h e picos de carga); CDC envia alterações contínuas (latência de segundos e carga suave).',
        whenToUse: 'Use CDC sempre que a Cloud/ODL precisa de dados frescos em segundos/minutos ou para reduzir janelas batch noturnas no Mainframe.',
      },
    ],
    vendorMappings: [
      { vendorId: 'debezium', vendorName: 'Debezium (Red Hat)', productName: 'Debezium', role: 'CDC Open Source líder sobre Kafka', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'qlik', vendorName: 'Qlik', productName: 'Qlik Replicate (ex-Attunity)', role: 'CDC Enterprise muito forte em Mainframe DB2/VSAM', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'ibm', vendorName: 'IBM', productName: 'IBM InfoSphere Data Replication (IIDR)', role: 'CDC nativo IBM para Mainframe', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Datastream', role: 'CDC serverless gerido para Oracle/Postgres/MySQL', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'AWS DMS', role: 'Migração e CDC gerido na AWS', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Capturar movimentos de contas do Mainframe DB2 via Qlik Replicate/IIDR -> Kafka -> Pipeline Dataflow -> ODL na Cloud em menos de 3 segundos.',
    ],
    keyTakeaway: 'CDC é a ponte mais limpa e moderna entre sistemas Legacy/Mainframe On-Prem e arquiteturas Cloud em tempo real.',
  },
  {
    id: 'etl-elt',
    name: 'Pipelines de Dados (ETL vs ELT)',
    shortName: 'ETL / ELT',
    domainId: 'data-architecture',
    submapIds: ['data-odl-adl-edl'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'workflow',
    tags: ['etl', 'elt', 'pipeline', 'ingestao', 'batch', 'streaming', 'spark', 'dataflow', 'transformacao'],
    aliases: ['ETL', 'ELT', 'Data Pipeline', 'Ingestão', 'Batch', 'Streaming', 'dbt'],
    oneLiner: 'O processo automatizado que extrai dados das origens, limpa/transforma e carrega nas camadas de destino (ODL/ADL/EDL).',
    shortDescription:
      '**ETL** (Extract, Transform, Load) transforma os dados num servidor intermédio *antes* de os gravar no destino. **ELT** (Extract, Load, Transform) — o padrão moderno na Cloud — carrega primeiro os dados crus (Raw/Bronze) na Cloud e usa o poder elástico do BigQuery/Snowflake/Spark para transformar *lá dentro*.',
    whyItExists:
      'Dados de origem vêm sujos, duplicados, com códigos crípticos de Mainframe (ex: `EBCDIC`, datas `20261215`) e formatos incompatíveis. As pipelines garantem qualidade, limpeza, junção e consistência antes de chegar ao negócio.',
    businessAnalogy:
      'ETL é lavar, cortar e cozinhar os legumes num camião antes de chegar ao restaurante. ELT é entregar todos os ingredientes frescos na cozinha industrial gigante (Cloud) e prepará-los lá dentro conforme cada receita.',
    deepDive:
      'As pipelines também se dividem por cadência: **Batch** (corre de hora a hora ou à noite, ótimo para fechos contabilísticos e custo baixo) vs **Streaming** (processa continuamente evento a evento com Apache Flink, Cloud Dataflow ou Spark Structured Streaming, ideal para fraude e ODL).',
    historicalContext:
      'ETL nasceu nos anos 1990 (Informatica PowerCenter, DataStage) porque o armazenamento em Data Warehouses era caríssimo. Com storage barato na Cloud (S3/GCS) e motores SQL/Spark elásticos nos anos 2015+, o ELT (com dbt/Dataform) tornou-se dominante.',
    howItWorks: [
      'Extract: recolhe dados de Mainframe, BDs OLTP, APIs ou ficheiros via Batch ou CDC Streaming.',
      'Load (Landing / Bronze): grava cópia fiel e auditável sem alterar o original.',
      'Transform (Silver / Gold): limpa nulos, aplica regras de negócio, mascara PII e cria modelos prontos a consumir.',
    ],
    comparisons: [
      {
        targetName: 'CDC',
        targetConceptId: 'cdc',
        difference: 'CDC é o método de extração contínua (o "E" em tempo real); ETL/ELT é a pipeline completa incluindo transformação e carga.',
        whenToUse: 'Use ELT para analytics na Cloud (mais ágil e auditável); use Streaming ETL quando precisa limpar/mascarar PII *antes* de aterrar na Cloud.',
      },
    ],
    vendorMappings: [
      { vendorId: 'dataflow', vendorName: 'Google Cloud', productName: 'Cloud Dataflow (Apache Beam)', role: 'Pipelines unificadas Batch & Streaming serverless', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'spark', vendorName: 'Apache', productName: 'Apache Spark / Dataproc', role: 'Motor distribuído líder para transformação de Big Data', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'databricks', vendorName: 'Databricks', productName: 'Delta Live Tables / Spark', role: 'Engenharia de dados Lakehouse', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'AWS Glue', role: 'ETL serverless na AWS', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Pipeline Dataflow/Spark que recebe eventos CDC do Mainframe, converte formatos EBCDIC, valida IBANs e grava em paralelo na ODL e na camada Raw do Lakehouse.',
    ],
  },
  {
    id: 'odl',
    name: 'ODL (Operational Data Layer)',
    shortName: 'ODL (Operacional)',
    domainId: 'data-architecture',
    submapIds: ['macro-it', 'data-odl-adl-edl'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'layers',
    tags: ['odl', 'operational data layer', 'banca', 'mainframe offloading', 'tempo real', 'camada de dados', 'apis'],
    aliases: ['Operational Data Layer', 'ODS', 'Operational Data Store', 'Camada Operacional de Dados'],
    oneLiner: 'Camada de dados sempre atualizada e ultra-rápida que serve canais digitais e APIs em tempo real, libertando o Mainframe.',
    shortDescription:
      'A **ODL (Operational Data Layer)** consolida dados operacionais de múltiplos sistemas internos (Mainframe Core, Cartões, Crédito, CRM) numa base de dados moderna de baixa latência, pronta para responder a apps mobile, homebanking e APIs em milissegundos.',
    whyItExists:
      'Na banca, sempre que 1 milhão de clientes abre a App para ver o saldo, bater diretamente no Mainframe custa uma fortuna em MIPS e pode sobrecarregar o Core! A ODL faz "Mainframe Offloading": recebe alterações contínuas via CDC e absorve 95% das leituras operacionais com custo muito menor e maior rapidez.',
    businessAnalogy:
      'É a vitrine e o balcão expresso à frente do armazém principal: os clientes consultam rapidamente o que precisam em segundos sem ter de entrar no cofre central (Mainframe) a cada pergunta.',
    deepDive:
      'Diferente de um Data Warehouse analítico (ADL/EDL), a ODL é otimizada para **acessos operacionais pontuais em milissegundos** ("dá-me a visão 360º do cliente João Silva agora"), não para varrer 10 anos de histórico. Costuma ser implementada sobre PostgreSQL, MongoDB, Spanner ou CockroachDB + Cache Redis, alimentada por CDC + Kafka/PubSub.',
    historicalContext:
      'Evolução moderna do antigo ODS (Operational Data Store) dos anos 1990, catapultada na última década pela banca digital, Open Banking (PSD2) e necessidade urgente de reduzir custos de Mainframe.',
    howItWorks: [
      'Mainframe e sistemas core emitem alterações via CDC -> Kafka / PubSub.',
      'Pipeline de ingestão normaliza e funde os dados por entidade (Cliente, Conta, Contrato) na ODL.',
      'APIs e Microsserviços (App Mobile, Open Banking, Contact Center) leem da ODL em <20ms.',
      'Em simultâneo, os mesmos eventos alimentam a camada analítica (ADL/EDL).',
    ],
    comparisons: [
      {
        targetName: 'ADL (Analytical Data Layer)',
        targetConceptId: 'adl',
        difference: 'ODL foca-se no estado ATUAL para aplicações/clientes em milissegundos (OLTP); ADL foca-se em HISTÓRICO agregado para análise, BI e IA (OLAP).',
        whenToUse: 'Use ODL para servir canais digitais, APIs e descarregar o Mainframe; use ADL para dashboards, modelos de risco e ciência de dados.',
      },
      {
        targetName: 'EDL (Enterprise Data Layer)',
        targetConceptId: 'edl',
        difference: 'ODL serve operações em tempo real; EDL é o repositório corporativo unificado, governado e certificado de longo prazo para toda a organização.',
        whenToUse: 'Numa arquitetura bancária madura, ODL e EDL/ADL coexistem e alimentam-se do mesmo barramento de eventos!',
      },
    ],
    vendorMappings: [
      { vendorId: 'mongodb', vendorName: 'MongoDB', productName: 'MongoDB Atlas (padrão ODL)', role: 'Muito usado para ODL de Visão 360º do Cliente', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'postgresql', vendorName: 'PostgreSQL / AlloyDB', productName: 'PostgreSQL / Cloud Spanner', role: 'ODL relacional de alta disponibilidade', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'redis', vendorName: 'Redis', productName: 'Redis Enterprise', role: 'Camada de aceleração sub-milissegundo na ODL', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'App do banco a consultar saldos, movimentos recentes e cartões na ODL Cloud enquanto o Mainframe processa o fecho noturno sem interrupção.',
    ],
    keyTakeaway: 'ODL = "Dados frescos para Apps e APIs (agora, em ms)". Essencial na banca para Mainframe Offloading.',
  },
  {
    id: 'adl',
    name: 'ADL (Analytical Data Layer)',
    shortName: 'ADL (Analítica)',
    domainId: 'data-architecture',
    submapIds: ['macro-it', 'data-odl-adl-edl'],
    level: 'Intermédio',
    paradigm: 'Cloud',
    icon: 'bar-chart',
    tags: ['adl', 'analytical data layer', 'bi', 'analytics', 'machine learning', 'olap', 'banca', 'camada de dados'],
    aliases: ['Analytical Data Layer', 'Camada Analítica', 'Analytics Layer', 'Gold Layer', 'Data Marts'],
    oneLiner: 'Camada otimizada para cruzar grandes históricos de dados e alimentar dashboards de BI, risco, IA e decisão de negócio.',
    shortDescription:
      'A **ADL (Analytical Data Layer)** transforma dados brutos e operacionais em modelos dimensionais limpos, agregados e históricos (muitas vezes chamados de camada Gold / Data Marts), prontos para analistas, gestores e modelos de Machine Learning.',
    whyItExists:
      'Um analista de risco ou de marketing não consegue trabalhar diretamente com 400 tabelas crípticas do Mainframe. A ADL entrega métricas certificadas ("Clientes Ativos", "Margem Financeira", "Taxa de Incumprimento") com definições consistentes em toda a empresa.',
    businessAnalogy:
      'Se a ODL é o balcão de atendimento, a ADL é a sala de comando e estudos estratégicos cheia de gráficos históricos, mapas de calor e previsões baseadas nos últimos 10 anos de atividade.',
    deepDive:
      'Constrói-se sobre motores OLAP/Lakehouse (BigQuery, Snowflake, Databricks) usando modelação dimensional (Star Schema: tabelas de Factos + Dimensões) ou Data Products por domínio (Risco, Comercial, Financeiro). Permite queries de terabytes em segundos e treina modelos preditivos (ex: churn, propensão de crédito, deteção de branqueamento).',
    historicalContext:
      'Evoluiu dos Data Marts departamentais dos anos 2000 para camadas analíticas elásticas na Cloud integradas com ferramentas de BI (Looker, Power BI, Tableau) e plataformas de IA.',
    howItWorks: [
      'Lê dados curados e historicizados da EDL / camada Silver do Lakehouse.',
      'Aplica agregações, KPIs certificados de negócio e regras de segurança por linha/coluna.',
      'Expõe tabelas prontas para ferramentas de BI, Notebooks de Data Science e reportes executivos.',
    ],
    comparisons: [
      {
        targetName: 'ODL (Operational Data Layer)',
        targetConceptId: 'odl',
        difference: 'ADL analisa milhões de registos em segundos para decisão/IA; ODL serve 1 registo em milissegundos para transações/apps.',
        whenToUse: 'Use ADL para BI, reportes ao Banco de Portugal/BCE, modelos de risco de crédito e campanhas comerciais.',
      },
      {
        targetName: 'EDL (Enterprise Data Layer)',
        targetConceptId: 'edl',
        difference: 'A EDL é o património central padronizado e unificado da empresa; a ADL são os modelos analíticos e Data Products construídos sobre a EDL para consumo específico.',
        whenToUse: 'EDL garante "uma só versão da verdade"; ADL adapta essa verdade para cada equipa analítica.',
      },
    ],
    vendorMappings: [
      { vendorId: 'bigquery', vendorName: 'Google Cloud', productName: 'BigQuery', role: 'Motor OLAP serverless para ADL', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'snowflake', vendorName: 'Snowflake', productName: 'Snowflake', role: 'Data Cloud analítica multi-cloud', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'databricks', vendorName: 'Databricks', productName: 'Databricks SQL / ML', role: 'Analytics e Machine Learning unificados', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Modelos de Scoring de Crédito, dashboards de rentabilidade de agências e previsões de liquidez.',
    ],
  },
  {
    id: 'edl',
    name: 'EDL (Enterprise Data Layer)',
    shortName: 'EDL (Enterprise)',
    domainId: 'data-architecture',
    submapIds: ['macro-it', 'data-odl-adl-edl'],
    level: 'Intermédio',
    paradigm: 'Cloud',
    icon: 'warehouse',
    tags: ['edl', 'enterprise data layer', 'single source of truth', 'ssot', 'banca', 'governação', 'arquitetura de dados', 'lakehouse'],
    aliases: ['Enterprise Data Layer', 'Camada Corporativa de Dados', 'SSOT', 'Single Source of Truth', 'Enterprise Data Lake'],
    oneLiner: 'O repositório central, governado, historicizado e padronizado de TODOS os dados da organização ("Fonte Única de Verdade").',
    shortDescription:
      'A **EDL (Enterprise Data Layer)** unifica dados de todas as fontes (Mainframe, Cloud, SaaS, Parceiros) num modelo de dados corporativo comum, com histórico completo, qualidade validada, linhagem auditável e governação estrita.',
    whyItExists:
      'Sem uma EDL, a Direção Financeira diz que o banco tem 1,2M clientes e o Marketing diz 1,35M porque cada um extraiu os dados de forma diferente. A EDL cria a **Fonte Única de Verdade (Single Source of Truth)** obrigatória para reguladores bancários (ex: BCBS 239).',
    businessAnalogy:
      'É o Arquivo Nacional certificado do banco: tudo entra catalogado, verificado, datado e sob regras comuns — a partir daqui qualquer departamento (ADL, Reporte Regulatório, IA) bebe de uma fonte 100% confiável.',
    deepDive:
      'Na prática moderna (Arquitetura Medalhão), a EDL costuma organizar-se em zonas: **Bronze / Raw** (cópia imutável exata do que veio da origem), **Silver / Curated / Conformed** (dados limpos, deduplicados, historicizados com SCD Type 2 e mapeados ao modelo de negócio corporativo — o verdadeiro coração da EDL) e alimenta a **Gold / ADL** (produtos de dados prontos para consumo). É rigidamente vigiada pela **Data Governance**.',
    historicalContext:
      'Inspirada no Enterprise Data Warehouse (EDW) de Bill Inmon, modernizada hoje sobre arquiteturas Cloud Data Lakehouse (Apache Iceberg / Delta Lake) para suportar dados estruturados e não estruturados (PDFs, chamadas, logs) à mesma escala.',
    howItWorks: [
      'Recebe ingestões padronizadas (CDC + Batch) de todos os sistemas de origem.',
      'Mantém histórico imutável (auditável para reguladores durante 7-10 anos).',
      'Aplica validação de qualidade, Data Catalog, Linhagem e mascaramento PII.',
      'Serve como base certificada para a ADL, reporte regulatório e treino de modelos de IA.',
    ],
    comparisons: [
      {
        targetName: 'ODL vs ADL vs EDL (Resumo)',
        targetConceptId: 'odl',
        difference: 'ODL = Tempo real para Apps/APIs | EDL = Património central unificado, limpo e governado | ADL = Visões analíticas, BI e IA construídas sobre a EDL.',
        whenToUse: 'Memoriza este trio: ODL (Operar), EDL (Unificar & Governar), ADL (Analisar & Prever).',
      },
    ],
    vendorMappings: [
      { vendorId: 'bigquery', vendorName: 'Google Cloud', productName: 'BigQuery + Cloud Storage (Iceberg)', role: 'Base unificada de EDL na GCP', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'databricks', vendorName: 'Databricks', productName: 'Databricks Lakehouse (Delta Lake)', role: 'Plataforma EDL Medalhão (Bronze/Silver/Gold)', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'snowflake', vendorName: 'Snowflake', productName: 'Snowflake Enterprise Data Cloud', role: 'Repositório corporativo governado', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Consolidação de dados de todos os bancos/filiais de um grupo financeiro para cumprimento das normas BCBS 239 do Banco Central Europeu.',
    ],
    keyTakeaway: 'Tríade de ouro na banca: ODL (Operar em ms) | EDL (Unificar, Historicizar e Governar) | ADL (Analisar, BI e IA).',
  },
  {
    id: 'data-warehouse',
    name: 'Data Warehouse (DW)',
    shortName: 'Data Warehouse',
    domainId: 'data-architecture',
    submapIds: ['data-odl-adl-edl'],
    level: 'Fundamental',
    paradigm: 'Híbrido',
    icon: 'warehouse',
    tags: ['data warehouse', 'dw', 'olap', 'bi', 'sql', 'bigquery', 'snowflake', 'estruturado'],
    aliases: ['DW', 'EDW', 'Armazém de Dados', 'BigQuery', 'Snowflake', 'Redshift'],
    oneLiner: 'Base de dados analítica (OLAP) otimizada para dados estruturados em tabelas, SQL ultra-rápido e Business Intelligence.',
    shortDescription:
      'Um Data Warehouse guarda dados estruturados (tabelas limpas e organizadas) integrados de vários sistemas para responder a perguntas analíticas complexas com SQL em altíssima velocidade.',
    whyItExists:
      'Dá aos analistas e dashboards performance previsível, governação forte e facilidade de uso via SQL padrão — sem sobrecarregar os sistemas operacionais.',
    businessAnalogy:
      'É um armazém logístico super organizado com prateleiras etiquetadas (tabelas) onde cada caixa foi verificada e arrumada antes de entrar.',
    deepDive:
      'Os Data Warehouses tradicionais on-prem (Teradata, Oracle Exadata, Netezza) acoplavam armazenamento e computação (muito caros de escalar). Os **Cloud Data Warehouses** modernos (BigQuery, Snowflake, Redshift) separam Storage de Compute — permitindo guardar petabytes a baixo custo e ligar dezenas de nós de cálculo apenas durante as queries.',
    historicalContext:
      'Conceito formalizado no início dos anos 1990 por Bill Inmon e Ralph Kimball. Revolucionado na década de 2010 pelos Data Warehouses nativos da Cloud (Redshift 2012, BigQuery, Snowflake 2014).',
    howItWorks: [
      'Dados são carregados em formato colunar comprimido.',
      'Consultas SQL são paralelizadas por dezenas ou centenas de servidores simultaneamente (MPP).',
      'Alimenta ferramentas de BI (Power BI, Looker, Tableau) e relatórios financeiros.',
    ],
    comparisons: [
      {
        targetName: 'Data Lake & Lakehouse',
        targetConceptId: 'data-lakehouse',
        difference: 'Data Warehouse aceita principalmente dados estruturados (tabelas); Data Lake aceita tudo (ficheiros, PDFs, imagens, JSON, áudio); Lakehouse combina o melhor dos dois!',
        whenToUse: 'Use DW/Lakehouse para BI corporativo, finanças e analítica SQL à escala.',
      },
    ],
    vendorMappings: [
      { vendorId: 'bigquery', vendorName: 'Google Cloud', productName: 'BigQuery', role: 'DW Serverless líder em escala e IA', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'snowflake', vendorName: 'Snowflake', productName: 'Snowflake', role: 'DW multi-cloud (corre em AWS, Azure e GCP)', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon Redshift', role: 'DW gerido na AWS', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Relatórios de fecho mensal de margens financeiras, carteiras de crédito e dashboards executivos.',
    ],
  },
  {
    id: 'data-lakehouse',
    name: 'Data Lake, Lakehouse & Data Mesh',
    shortName: 'Lakehouse / Mesh',
    domainId: 'data-architecture',
    submapIds: ['data-odl-adl-edl'],
    level: 'Avançado',
    paradigm: 'Cloud',
    icon: 'waves',
    tags: ['data lake', 'lakehouse', 'data mesh', 'iceberg', 'delta lake', 'parquet', 'databricks', 'object storage'],
    aliases: ['Data Lake', 'Lakehouse', 'Data Mesh', 'Apache Iceberg', 'Delta Lake', 'Arquitetura Medalhão'],
    oneLiner: 'Evolução moderna: armazenamento barato e aberto (Data Lake) com a fiabilidade, SQL e transações de um Data Warehouse.',
    shortDescription:
      'Um **Data Lake** guarda qualquer tipo de dado (tabelas, JSON, PDFs, áudio) barato em Object Storage (S3/GCS), mas facilmente virava um "pântano de dados". O **Lakehouse** resolve isso adicionando formatos de tabela abertos (Apache Iceberg / Delta Lake) com transações ACID e governação. O **Data Mesh** é a organização por equipas de domínio donas dos seus "Produtos de Dados".',
    whyItExists:
      'Evita duplicar os dados entre um Data Lake (para IA/ML e ficheiros brutos) e um Data Warehouse (para SQL/BI), eliminando custos duplicados e inconsistências — e evitando vendor lock-in graças a formatos abertos (Iceberg/Parquet).',
    businessAnalogy:
      'Data Lake = um lago natural onde cabe tudo mas sem organização. Data Warehouse = água engarrafada em prateleiras. **Lakehouse** = um reservatório moderno filtrado e canalizado onde tanto regas a IA/ML como serves água certificada (SQL/BI) a partir da mesma fonte!',
    deepDive:
      'Arquitetura padrão atual em bancos e grandes empresas: **Object Storage aberto** (GCS / S3 / ADLS) + **Formato de Tabela Aberto** (Apache Iceberg ou Delta Lake) + **Múltiplos Motores** (BigQuery, Spark, Databricks, Snowflake podem ler os MESMOS ficheiros sem duplicação!). O **Data Mesh** (Zhamak Dehghani, 2019) complementa a parte organizacional: em vez de uma única equipa central ser o gargalo, cada domínio (Crédito, Pagamentos, Seguros) publica e governa os seus Data Products sob regras federadas.',
    historicalContext:
      'Data Lakes (Hadoop/S3) dominaram 2012-2018; o termo "Lakehouse" (Databricks, 2020) e o formato aberto Apache Iceberg (Netflix) convergiram o mercado a partir de 2022-2026.',
    howItWorks: [
      'Dados crus aterram em Object Storage (Zona Bronze) sem perda de informação.',
      'Camada de metadados (Apache Iceberg / Delta Lake) adiciona transações ACID, versões (Time Travel) e controlo de schema.',
      'Motores de BI (SQL) e de IA/Spark leem diretamente o mesmo repositório sem cópias.',
    ],
    comparisons: [
      {
        targetName: 'Data Warehouse Clássico',
        targetConceptId: 'data-warehouse',
        difference: 'O Lakehouse suporta nativamente dados não estruturados (documentos, IA Generativa, ML) e formatos abertos sem prisão a um único fornecedor.',
        whenToUse: 'Escolha padrão para novas plataformas corporativas de dados (EDL + ADL).',
      },
    ],
    vendorMappings: [
      { vendorId: 'databricks', vendorName: 'Databricks', productName: 'Databricks Data Intelligence Platform', role: 'Pioneiro da arquitetura Lakehouse (Delta/Iceberg)', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'bigquery', vendorName: 'Google Cloud', productName: 'BigLake & BigQuery (Iceberg)', role: 'Lakehouse unificado e aberto na GCP', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'snowflake', vendorName: 'Snowflake', productName: 'Snowflake + Apache Iceberg Tables', role: 'Suporte aberto a Lakehouse', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Plataforma de dados de um banco que guarda contratos PDF + eventos de cartões + tabelas do Mainframe em Apache Iceberg para alimentar BI e Agentes de IA.',
    ],
  },
  {
    id: 'data-governance',
    name: 'Governação de Dados (Data Governance)',
    shortName: 'Data Governance',
    domainId: 'data-architecture',
    submapIds: ['macro-it', 'data-odl-adl-edl'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'check-circle',
    tags: ['data governance', 'governacao', 'qualidade', 'catalogo', 'linhagem', 'stewardship', 'banca', 'bcbs239', 'rgpd'],
    aliases: ['Governação de Dados', 'Data Stewardship', 'Data Owner', 'BCBS 239', 'DAMA-DMBOK'],
    oneLiner: 'O conjunto de pessoas, processos e tecnologia que garante que os dados são confiáveis, seguros, compreendidos e legais.',
    shortDescription:
      'Data Governance responde a 5 perguntas vitais: **Que dados temos?** (Catálogo), **De onde vieram?** (Linhagem), **Estão corretos?** (Qualidade), **Quem é responsável?** (Data Owners/Stewards) e **Quem pode ver?** (Segurança & Privacidade).',
    whyItExists:
      'Sem governação, até a Cloud mais cara vira um caos onde ninguém confia nos números, modelos de IA alucinam por dados errados e o banco arrisca multas milionárias do RGPD ou do Banco Central.',
    businessAnalogy:
      'É o código da estrada, os sinais de trânsito e a inspeção automóvel dos dados: sem eles, mesmo tendo as melhores autoestradas (Cloud/Kafka), terias acidentes diários e caos total.',
    deepDive:
      'Governação não é só uma ferramenta — é um modelo operativo com papéis claros: **Data Owner** (executivo de negócio responsável pelo domínio, ex: Diretor de Crédito), **Data Steward** (guardião operacional das definições e qualidade) e **Data Custodian / Engineer** (implementa os controlos técnicos no catálogo e acessos). Envolve Glossário de Negócio, MDM (Master Data Management — registo único de cada cliente), Qualidade automatizada e Compliance.',
    historicalContext:
      'Ganhou enorme rigor no setor financeiro após a crise de 2008 com o regulamento **BCBS 239** (agregação e reporte de dados de risco) e na Europa com o **RGPD (2018)**, **DORA (2025)** e **EU AI Act**.',
    howItWorks: [
      'Define-se políticas de classificação (Público, Interno, Confidencial, Restrito/PII).',
      'Um Data Catalog descobre e documenta automaticamente tabelas da ODL, EDL e ADL.',
      'Regras automáticas validam qualidade na ingestão (ex: NIF válido, sem duplicados).',
      'Controlos técnicos aplicam mascaramento dinâmico e registam auditoria de acessos.',
    ],
    comparisons: [
      {
        targetName: 'Data Catalog & Lineage',
        targetConceptId: 'data-catalog-lineage',
        difference: 'Data Governance é a disciplina e regras globais (pessoas + processos + políticas); Data Catalog/Lineage são as ferramentas tecnológicas que tornam a governação visível e automatizada.',
        whenToUse: 'Obrigatório desde o Dia 1 ao desenhar qualquer arquitetura ODL/ADL/EDL ou projeto de IA.',
      },
    ],
    vendorMappings: [
      { vendorId: 'collibra', vendorName: 'Collibra', productName: 'Collibra Data Intelligence', role: 'Plataforma empresarial líder de Data Governance na banca', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'dataplex', vendorName: 'Google Cloud', productName: 'Dataplex Universal Catalog', role: 'Governação, qualidade e linhagem nativos na GCP', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'purview', vendorName: 'Microsoft', productName: 'Microsoft Purview', role: 'Governação unificada e compliance na Azure/M365', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Provar ao auditor do Banco de Portugal, em 2 cliques, exatamente de que tabela do Mainframe veio um número num relatório regulatório (Linhagem + Qualidade).',
    ],
    keyTakeaway: 'Dados sem governação são um passivo de risco; dados governados são um ativo estratégico (e pré-requisito para IA fiável!).',
  },
  {
    id: 'data-catalog-lineage',
    name: 'Data Catalog, Linhagem (Lineage) & Qualidade',
    shortName: 'Catalog & Lineage',
    domainId: 'data-architecture',
    submapIds: ['data-odl-adl-edl'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'eye',
    tags: ['data catalog', 'lineage', 'linhagem', 'data quality', 'metadados', 'glossario', 'governacao'],
    aliases: ['Catálogo de Dados', 'Data Lineage', 'Data Quality', 'MDM', 'Metadados'],
    oneLiner: 'O "Google Maps" interno dos dados da empresa: mostra onde está cada dado, qual a sua qualidade e todo o caminho que percorreu.',
    shortDescription:
      'O **Data Catalog** inventaria todos os ativos de dados com descrições de negócio (Glossário). A **Data Lineage** desenha automaticamente o mapa visual de origem-a-destino (Mainframe -> CDC -> EDL -> Dashboard). A **Data Quality** mede completude, precisão e frescura.',
    whyItExists:
      'Antes de alterar uma coluna numa tabela do Mainframe, como sabes quais 37 dashboards e modelos de IA vão partir? A Linhagem responde em segundos (Análise de Impacto)!',
    businessAnalogy:
      'É como a rastreabilidade alimentar no supermercado: a etiqueta (Catálogo) diz-te o que é e os ingredientes; a rastreabilidade (Linhagem) diz exatamente de que quinta veio, por que fábrica passou e se cumpriu controlo de qualidade.',
    deepDive:
      'Funciona recolhendo **metadados** (dados sobre os dados: nomes de colunas, donos, frequência de atualização, logs de pipelines SQL/Spark/Dataflow). As 6 dimensões clássicas de Data Quality monitorizadas automaticamente são: **Completude** (sem nulos inesperados), **Unicidade** (sem duplicados), **Validade** (formato certo), **Precisão**, **Consistência** entre sistemas e **Atualidade** (SLA cumprido).',
    historicalContext:
      'Antigamente feito manualmente em folhas Excel que ficavam desatualizadas em 1 semana. Hoje usa captura automática de metadados (OpenLineage, Dataplex, Collibra, Purview, Unity Catalog).',
    howItWorks: [
      'Conectores leem metadados de BDs, pipelines (Dataflow/Spark/dbt) e dashboards.',
      'Constrói um grafo automático de linhagem coluna-a-coluna.',
      'Executa testes automáticos de qualidade em cada carregamento e dispara alertas se algo degradar.',
    ],
    comparisons: [
      {
        targetName: 'PII Masking & Compliance',
        targetConceptId: 'pii-compliance',
        difference: 'Catalog & Lineage mapeiam e documentam os dados; PII Masking aplica proteção técnica sobre colunas sensíveis detetadas pelo catálogo.',
        whenToUse: 'Integre sempre o Data Catalog diretamente com as políticas de acesso e mascaramento (Tag-Based Access Control).',
      },
    ],
    vendorMappings: [
      { vendorId: 'dataplex', vendorName: 'Google Cloud', productName: 'Dataplex Catalog & Data Lineage', role: 'Catálogo + Linhagem + Qualidade integrados', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'collibra', vendorName: 'Collibra', productName: 'Collibra Catalog & Lineage', role: 'Catálogo corporativo multi-cloud & on-prem', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'purview', vendorName: 'Microsoft', productName: 'Microsoft Purview Data Map', role: 'Mapa e linhagem empresarial', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Se a tabela `TB_CLI_01` no Mainframe mudar de formato, a equipa vê imediatamente no grafo de linhagem que 4 pipelines e o relatório de risco serão afetados.',
    ],
  },
  {
    id: 'pii-compliance',
    name: 'Privacidade, Mascaramento (PII) & Compliance',
    shortName: 'PII & Compliance',
    domainId: 'data-architecture',
    submapIds: ['data-odl-adl-edl', 'cybersecurity-ai'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'key',
    tags: ['pii', 'rgpd', 'gdpr', 'dora', 'mascaramento', 'anonimizacao', 'dlp', 'compliance', 'banca', 'seguranca'],
    aliases: ['RGPD', 'GDPR', 'DORA', 'PII', 'Data Masking', 'Tokenização', 'DLP', 'AI Act'],
    oneLiner: 'Protege dados pessoais identificáveis (Nome, NIF, IBAN) através de mascaramento, anonimização e cumprimento legal (RGPD/DORA).',
    shortDescription:
      'PII (Personally Identifiable Information) é qualquer dado que identifica uma pessoa. Em arquiteturas modernas, ferramentas de DLP detetam PII automaticamente e aplicam mascaramento dinâmico (ex: `PT50 **** **** 9123`) consoante o perfil do utilizador.',
    whyItExists:
      'Leis como o **RGPD** (privacidade), **DORA** (resiliência operacional digital na banca europeia) e o **EU AI Act** impõem coimas até 4% da faturação global e exigem minimização de dados, direito ao esquecimento e auditoria rigorosa.',
    businessAnalogy:
      'É como fotocopiar um documento oficial com tarjas pretas sobre o NIF e a morada antes de o entregar a um estatístico que só precisa de saber a idade e o concelho.',
    deepDive:
      'Existem 3 técnicas fundamentais: **Mascaramento Dinâmico** (o dado real fica na BD, mas analistas sem permissão veem `***`), **Pseudonimização / Tokenização** (substitui o NIF por um token reversível apenas num cofre seguro — útil para cruzar dados sem expor a identidade) e **Anonimização Irreversível** (impossível reidentificar — sai do âmbito restritivo do RGPD, ótimo para ambientes de testes e treino de IA).',
    historicalContext:
      'A entrada em vigor do RGPD (2018) na União Europeia e do regulamento DORA (2025) para o setor financeiro transformou a privacidade e resiliência num requisito de arquitetura obrigatório ("Privacy by Design").',
    howItWorks: [
      'Scanners DLP classificam automaticamente colunas com NIF, email, telefone ou IBAN.',
      'Políticas associam tags sensíveis a regras de acesso (IAM/RBAC).',
      'Um analista vê dados mascarados; um processo autorizado ou Model Armor impede fuga de PII para LLMs.',
    ],
    comparisons: [
      {
        targetName: 'Cifragem (TLS / AES)',
        targetConceptId: 'tls-encryption',
        difference: 'A cifragem protege contra acesso externo/roubo de disco; o mascaramento PII protege inclusive contra utilizadores internos legítimos que não precisam de ver dados pessoais.',
        whenToUse: 'Use ambos sempre: Cifragem para todos os dados + Mascaramento/Tokenização para campos PII.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Sensitive Data Protection (Cloud DLP)', role: 'Deteção e mascaramento automático de PII', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'purview', vendorName: 'Microsoft', productName: 'Microsoft Purview Compliance', role: 'Classificação e DLP empresarial', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Clonar dados de produção para ambiente de testes (QA) aplicando mascaramento/dados sintéticos para nenhum programador ver contas reais de clientes.',
    ],
  },

  // ======================== MAINFRAME & LEGACY ========================
  {
    id: 'mainframe',
    name: 'Mainframe (IBM Z / Core Bancário)',
    shortName: 'Mainframe',
    domainId: 'mainframe-legacy',
    submapIds: ['macro-it', 'cloud-onprem', 'data-odl-adl-edl'],
    level: 'Intermédio',
    paradigm: 'On-Prem',
    icon: 'building',
    tags: ['mainframe', 'ibm z', 'cobol', 'cics', 'core banking', 'banca', 'on-prem', 'mips', 'legacy'],
    aliases: ['IBM Z', 'z/OS', 'COBOL', 'CICS', 'Host', 'Core Bancário', 'Legacy'],
    oneLiner: 'Supercomputador empresarial ultra-fiável (99,999% uptime) que ainda processa a maioria das transações bancárias mundiais.',
    shortDescription:
      'Um Mainframe (quase sempre IBM Z a correr z/OS, CICS e programas COBOL/PL1) é um computador central desenhado para processar milhares de milhões de transações financeiras por dia com segurança extrema e disponibilidade quase perfeita.',
    whyItExists:
      'Os bancos ainda dependem de Mainframes porque foram construídos ao longo de 40 anos com regras de negócio bancárias super testadas e fiabilidade inigualável. O desafio atual não é que "funcione mal" — é o **custo altíssimo por consumo (MIPS)**, a escassez de programadores COBOL e a dificuldade de inovar rápido ou alimentar IA/Cloud diretamente dele.',
    businessAnalogy:
      'É como um comboio de mercadorias blindado de alta capacidade construído nos anos 70 e continuamente atualizado: nunca descarrila e carrega o país inteiro às costas, mas cada quilómetro extra custa uma fortuna e não consegue fazer curvas rápidas como uma frota moderna de carrinhas elétricas (Cloud).',
    deepDive:
      'A estratégia moderna na banca raramente é "desligar o Mainframe num Big Bang" (risco catastrófico!). Usa-se uma abordagem gradual: **(1) Offloading de Leituras** via CDC para uma camada **ODL na Cloud** (poupa imediatamente fortunas em MIPS), **(2) Exposição via APIs** modernas e **(3) Modernização progressiva (Strangler Fig)** movendo domínios selecionados para microsserviços Cloud.',
    historicalContext:
      'A IBM lançou o System/360 em 1964 — o primeiro computador de família compatível — que informatizou a banca mundial, companhias aéreas e governos. Estima-se que mais de 70% das transações globais de cartões ainda passem por Mainframes hoje.',
    howItWorks: [
      'Executa transações online de altíssimo débito (CICS) durante o dia e grandes cadeias Batch de fecho contabilístico à noite.',
      'Guarda os dados críticos em **IBM DB2** ou ficheiros **VSAM/IMS** (muitas vezes em codificação EBCDIC).',
      'Mede e fatura o consumo de processamento em **MIPS / MSU** (quanto mais leituras desnecessárias, maior a fatura mensal!).',
    ],
    comparisons: [
      {
        targetName: 'Cloud + Microsserviços',
        targetConceptId: 'cloud-computing',
        difference: 'Mainframe = escala vertical gigantesca, altíssima fiabilidade, alto custo marginal (MIPS) e evolução lenta. Cloud = escala horizontal elástica, ecossistema moderno de IA/Dados e agilidade rápida.',
        whenToUse: 'Use coexistência híbrida: deixe o Mainframe fazer o que faz bem (registo core) e use CDC + ODL + Cloud para canais digitais, analytics e IA.',
      },
    ],
    vendorMappings: [
      { vendorId: 'ibm', vendorName: 'IBM', productName: 'IBM z16 / z/OS / CICS', role: 'Plataforma Mainframe dominante na banca mundial', cloudOrOnPrem: 'On-Prem' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Dual Run / Mainframe Connector', role: 'Modernização e ingestão de Mainframe para GCP', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'AWS Mainframe Modernization', role: 'Ferramentas de migração e coexistência na AWS', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Core bancário de contas à ordem, empréstimos e processamento de pagamentos SEPA/SWIFT na maioria dos bancos europeus.',
    ],
    keyTakeaway: 'Cada consulta desnecessária ao Mainframe custa MIPS (dinheiro real). Replicar dados via CDC para uma ODL na Cloud paga-se muitas vezes só com a poupança de MIPS!',
  },
  {
    id: 'db2-mainframe',
    name: 'IBM DB2 & Tabelas Réplica de Mainframe',
    shortName: 'DB2 / Réplica',
    domainId: 'mainframe-legacy',
    submapIds: ['data-odl-adl-edl', 'databases-tree'],
    level: 'Intermédio',
    paradigm: 'On-Prem',
    icon: 'database',
    tags: ['db2', 'mainframe', 'replica', 'rdbms', 'sql', 'cdc', 'banca', 'ingestao'],
    aliases: ['IBM DB2', 'DB2 z/OS', 'Tabelas Réplica', 'Core DB'],
    oneLiner: 'A base de dados relacional do Mainframe e o padrão de usar réplicas/logs para alimentar a Cloud sem afetar a operação bancária.',
    shortDescription:
      'O **IBM DB2 for z/OS** é o motor relacional que guarda as tabelas oficiais do Core Bancário no Mainframe. Para não perturbar transações críticas em tempo real, os bancos frequentemente criam **tabelas réplica** (ou leem os logs de transação do DB2) como ponto de partida seguro para a ingestão CDC para a Cloud.',
    whyItExists:
      'Isola o risco operacional! A equipa de Core Banking protege ferozmente a disponibilidade das transações financeiras; ligar pipelines analíticas ou de Cloud diretamente às tabelas vivas de produção é proibido — usar réplicas ou leitura assíncrona de logs (CDC) dá segurança total.',
    businessAnalogy:
      'É como ter um espelho fiel da mesa de operações do cirurgião numa sala ao lado: os observadores e sistemas de análise trabalham sobre o espelho em tempo real sem nunca atrapalhar quem está a operar o paciente.',
    deepDive:
      'Num cenário típico de ingestão Mainframe -> Cloud: as tabelas core do DB2 (ou réplicas dedicadas em DB2 LUW / Oracle / Staging) são monitorizadas por um agente CDC (IBM IIDR, Qlik Replicate ou Debezium), que traduz a codificação (EBCDIC -> UTF-8), preserva a ordem transacional e envia o fluxo de eventos para Kafka/PubSub até aterrar na ODL e EDL na Cloud.',
    historicalContext:
      'Lançado pela IBM em 1983 (fruto direto do projeto System R onde o SQL nasceu!), o DB2 tornou-se a base de dados relacional de eleição nos Mainframes bancários.',
    howItWorks: [
      'Transações bancárias gravam nas tabelas primárias do DB2 no Mainframe.',
      'Replicação interna atualiza Tabelas Réplica ou escreve continuamente no Log do DB2.',
      'Ferramenta de CDC lê essas alterações com impacto mínimo em MIPS.',
      'Envia o stream cifrado pela ligação privada (Interconnect/Direct Connect) até à Cloud.',
    ],
    comparisons: [
      {
        targetName: 'Oracle DB & PostgreSQL',
        targetConceptId: 'oracle-db',
        difference: 'DB2 é o rei do ecossistema IBM Mainframe; Oracle domina servidores UNIX/Linux corporativos; PostgreSQL lidera os novos sistemas Cloud-native.',
        whenToUse: 'Não se escolhe DB2 para novos apps web — mas qualquer Arquiteto na banca precisa de saber como integrar e extrair dados dele de forma limpa!',
      },
    ],
    vendorMappings: [
      { vendorId: 'ibm', vendorName: 'IBM', productName: 'IBM Db2 for z/OS & IIDR', role: 'Base de dados Mainframe e replicação oficial', cloudOrOnPrem: 'On-Prem' },
      { vendorId: 'qlik', vendorName: 'Qlik', productName: 'Qlik Replicate', role: 'Captura CDC de DB2/VSAM para Cloud', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Tabela réplica `DB2_MOVIMENTOS_CONTA` replicada via CDC para Apache Kafka -> Cloud Dataflow -> ODL + BigQuery.',
    ],
  },
];
