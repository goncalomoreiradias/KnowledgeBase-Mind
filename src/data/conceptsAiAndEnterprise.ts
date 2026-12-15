import type { Concept } from '../types/schema';

export const CONCEPTS_AI_AND_ENTERPRISE: Concept[] = [
  // ======================== AI, LLMs & AGENTS ECOSYSTEM ========================
  {
    id: 'ai-ml-fundamentals',
    name: 'IA, Machine Learning, Deep Learning & GenAI',
    shortName: 'IA vs ML vs GenAI',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-ecosystem', 'macro-it'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'brain',
    tags: ['ia', 'ai', 'machine learning', 'ml', 'deep learning', 'genai', 'ia generativa', 'preditivo', 'modelos'],
    aliases: ['AI', 'ML', 'Machine Learning', 'Deep Learning', 'Generative AI', 'IA Preditiva'],
    oneLiner: 'Clarifica a boneca russa da IA: Regras Fixas → Machine Learning (prever números/risco) → Deep Learning (visão/voz) → GenAI (criar texto/código/imagem).',
    shortDescription:
      'Nem toda a Inteligência Artificial é um ChatGPT! Na banca e empresas convivem duas grandes famílias: **ML Preditivo** (algoritmos treinados em tabelas históricas para prever um número ou probabilidade — ex: Scoring de Crédito, Fraude em Cartões, Churn) e **IA Generativa (GenAI / LLMs)** (redes neuronais gigantes que compreendem e criam linguagem, documentos, código e decisões contextualizadas).',
    whyItExists:
      'Um erro clássico hoje é tentar resolver tudo com um LLM caro e lento! Para calcular a probabilidade de incumprimento de 500.000 clientes em 2ms, um modelo clássico de Machine Learning (XGBoost / Random Forest) é 100x mais barato, preciso e explicável para reguladores do que um LLM.',
    businessAnalogy:
      '**ML Preditivo** é um atuário estatístico genial que olha para 10 milhões de linhas numéricas e dá-te uma pontuação exata ("risco = 74%"). **IA Generativa (LLM)** é um consultor poliglota que lê 200 páginas de contratos, resume o essencial, redige um email e conversa contigo.',
    deepDive:
      'As 4 camadas encaixadas:\n' +
      '1. **Inteligência Artificial (IA):** O guarda-chuva amplo (desde motores de regras até sistemas autónomos).\n' +
      '2. **Machine Learning (ML):** Sistemas que aprendem padrões a partir de dados históricos sem regras programadas manualmente (`if/else`) — alimentados pela **ADL / Feature Store**.\n' +
      '3. **Deep Learning:** ML baseado em Redes Neuronais profundas com muitas camadas (revolucionou reconhecimento de imagem, voz, OCR de documentos).\n' +
      '4. **IA Generativa (GenAI):** Deep Learning baseada em arquiteturas *Transformer* capaz de gerar texto, código, áudio, imagem e raciocinar com ferramentas (Agentes).',
    historicalContext:
      'O termo "Artificial Intelligence" nasceu em 1956 (Conferência de Dartmouth). O ML estatístico dominou a banca nos anos 2000–2015 (risco/fraude); em 2017 o paper da Google *"Attention Is All You Need"* inventou a arquitetura **Transformer**, disparando a era atual da GenAI (2022–2026).',
    howItWorks: [
      'Treino (Training): O algoritmo analisa milhões de exemplos históricos e ajusta parâmetros matemáticos ("pesos").',
      'Avaliação: Testa-se em dados novos para medir precisão, viés (bias) e explicabilidade.',
      'Inferência (Production): O modelo recebe um novo caso (transação ou pergunta) e devolve uma previsão ou resposta em tempo real.',
    ],
    comparisons: [
      {
        targetName: 'LLMs (GenAI)',
        targetConceptId: 'llm-foundation-models',
        difference: 'ML clássico trabalha sobretudo em dados tabulares numéricos (previsões determinísticas); LLMs trabalham em linguagem natural, PDFs, código e raciocínio aberto.',
        whenToUse: 'Use ML clássico (XGBoost/LightGBM) para scoring, fraude e previsão de procura; use LLMs para documentos, atendimento, copilotos, resumo e automação cognitiva.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Vertex AI', role: 'Plataforma unificada de ML clássico, BigQuery ML e GenAI', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'aws', vendorName: 'AWS', productName: 'Amazon SageMaker & Bedrock', role: 'Treino de ML e consumo de modelos fundacionais', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'databricks', vendorName: 'Databricks', productName: 'Mosaic AI', role: 'ML e GenAI diretamente sobre o Lakehouse', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'python', vendorName: 'Open Source', productName: 'PyTorch / Scikit-learn / XGBoost', role: 'Bibliotecas padrão mundiais de ML e Deep Learning', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'ML Preditivo: bloquear um cartão em 15ms por suspeita de fraude. GenAI: ler um balanço financeiro em PDF de 80 páginas e gerar o parecer inicial de crédito.',
    ],
    keyTakeaway: 'Regra de ouro de Arquitetura IA: Dados numéricos/previsão → ML Clássico. Texto, PDFs, linguagem e raciocínio → GenAI / LLM.',
  },
  {
    id: 'llm-foundation-models',
    name: 'LLMs & Modelos Fundacionais (Transformers)',
    shortName: 'LLMs (Modelos)',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-ecosystem'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'sparkles',
    tags: ['llm', 'gpt', 'gemini', 'claude', 'llama', 'tokens', 'prompt', 'context window', 'transformer', 'ia'],
    aliases: ['Large Language Model', 'Modelo Fundacional', 'Transformer', 'Multimodal', 'Tokens', 'Inferência'],
    oneLiner: 'Redes neuronais gigantes treinadas com vasto conhecimento humano que compreendem texto, imagem, áudio e código e respondem token a token.',
    shortDescription:
      'Um **LLM (Large Language Model)** — como Gemini, GPT, Claude, Llama ou Mistral — é um modelo pré-treinado sobre milhares de milhões de palavras e código. Não "sabe" factos como uma base de dados SQL: prevê a continuação mais inteligente e coerente com base no **Prompt** e na **Janela de Contexto** que lhe envias.',
    whyItExists:
      'Antigamente precisavas de treinar um modelo de IA separado do zero para cada tarefa (1 para resumir, 1 para traduzir, 1 para classificar emails). Um único Modelo Fundacional faz centenas de tarefas cognitivas apenas mudando as instruções (Prompting)!',
    businessAnalogy:
      'É como um analista brilhante recém-licenciado que leu toda a biblioteca mundial mas **não conhece os ficheiros internos do teu banco** (para isso dás-lhe os documentos certos na hora via RAG) e, se não tiver a informação, pode inventar com confiança (**Alucinação**).',
    deepDive:
      '5 conceitos técnicos obrigatórios para falar com qualquer engenheiro de IA:\n' +
      '• **Tokens:** Pedaços de palavras (~1 palavra ≈ 1,3 tokens). O preço e limites dos LLMs medem-se em tokens de entrada + saída.\n' +
      '• **Janela de Contexto (Context Window):** Quantos tokens o modelo consegue "ler na mesa" de uma só vez (hoje de 128k até 2 milhões de tokens — livros inteiros!).\n' +
      '• **Temperatura (Temperature):** Controla criatividade vs rigor (0 = determinístico/banca; 1 = criativo).\n' +
      '• **Multimodalidade:** Modelos modernos aceitam texto + PDFs + imagens + áudio + vídeo nativamente.\n' +
      '• **Alucinação:** Quando o modelo gera uma afirmação falsa mas convincente — mitigada com **RAG (grounding)**, citações obrigatórias e **Model Armor**.',
    historicalContext:
      'Baseados na arquitetura Transformer (Google, 2017). Explodiram globalmente com o GPT-3.5/ChatGPT (nov 2022), evoluindo rapidamente para modelos multimodais e de raciocínio profundo (Gemini, Claude, GPT, Llama, DeepSeek) entre 2023 e 2026.',
    howItWorks: [
      'O pedido (System Prompt + Contexto RAG + Pergunta do utilizador) é partido em Tokens numéricos.',
      'As GPUs/TPUs passam os tokens por dezenas de camadas Transformer com mecanismos de Atenção.',
      'O modelo gera a resposta token a token em streaming até terminar ou invocar uma ferramenta (Tool Calling).',
    ],
    comparisons: [
      {
        targetName: 'Modelos Proprietários vs Open-Weight / Internos',
        targetConceptId: 'open-source-vs-proprietary-ai',
        difference: 'Os LLMs podem ser consumidos como serviço gerido (API Cloud) ou descarregados/alojados internamente (Open-Weight) nos teus próprios servidores GPU.',
        whenToUse: 'Escolha modelos "Flash/Mini" baratos e rápidos para tarefas de alto volume (classificação/extração) e modelos "Pro/Reasoning" para raciocínio complexo.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gemini', vendorName: 'Google', productName: 'Gemini (Pro / Flash)', role: 'Família multimodal com janela de contexto gigante', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'openai', vendorName: 'OpenAI', productName: 'GPT / o-series', role: 'Pioneiro comercial em LLMs e raciocínio', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'anthropic', vendorName: 'Anthropic', productName: 'Claude', role: 'Referência em código, análise documental e segurança', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'meta-llama', vendorName: 'Meta', productName: 'Llama (Open-Weight)', role: 'Modelo aberto líder para execução privada/interna', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'mistral', vendorName: 'Mistral AI', productName: 'Mistral / Mixtral (Europa)', role: 'Líder europeu em modelos eficientes e open-weight', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Sumarizar chamadas do Contact Center automaticamente no CRM e classificar reclamações por urgência regulatória.',
    ],
  },
  {
    id: 'open-source-vs-proprietary-ai',
    name: 'Modelos IA: Proprietários (API) vs Open-Weight / Internos',
    shortName: 'IA API vs Open-Source',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-ecosystem'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'scale' in ({} as never) ? 'layers' : 'layers',
    tags: ['open source', 'open weight', 'llama', 'mistral', 'deepseek', 'self-hosted', 'fine-tuning', 'api', 'privacidade', 'soberania', 'ia'],
    aliases: ['Open-Weight', 'Self-Hosted LLM', 'Modelo Interno', 'Fine-Tuning', 'vLLM', 'Ollama', 'Hugging Face', 'Sovereign AI'],
    oneLiner: 'A grande decisão estratégica de IA: pagar por token a APIs de topo (Gemini/GPT/Claude) ou alojar modelos abertos (Llama/Mistral) nas tuas próprias GPUs.',
    shortDescription:
      'Uma empresa tem 3 opções para usar IA: **(1) API Proprietária gerida** na sua VPC Cloud (Vertex AI / Bedrock / Azure OpenAI — zero treino com os teus dados, máxima inteligência); **(2) Modelo Open-Weight Self-Hosted** (descarregas Llama, Mistral, Qwen ou DeepSeek do Hugging Face e corres nos teus servidores GPU On-Prem ou Cloud privada com vLLM); ou **(3) Fine-Tuning / Modelo Especializado Interno** adaptado ao jargão e tarefas específicas do banco.',
    whyItExists:
      'Na banca e defesa, perguntas como *"os dados dos clientes saem do país?"*, *"ficamos presos a um único fornecedor de IA?"* e *"quanto custa fazer 10 milhões de classificações por mês?"* tornam esta comparação obrigatória em qualquer comité de arquitetura!',
    businessAnalogy:
      '**API Proprietária** é contratar os melhores consultores do mundo à hora (inteligência máxima no Dia 1, zero investimento em escritório/GPUs). **Modelo Open-Weight Interno** é montar a tua própria equipa permanente dentro do edifício blindado do banco (custo fixo das GPUs e engenharia, mas controlo 100%, soberania total e custo marginal baixo em alto volume).',
    deepDive:
      '**Verdades práticas que poupam meses de debate:**\n' +
      '• **Quase ninguém treina um LLM gigante do zero!** (custa dezenas/centenas de milhões de dólares). O que as empresas fazem é: **Prompting + RAG** (90% dos casos) ou **Fine-Tuning** (ajustar um modelo aberto/gerido com 5.000 exemplos internos para um formato ou língua técnica específica).\n' +
      '• **Privacidade em APIs Empresariais:** Usar ChatGPT gratuito no browser envia dados para a OpenAI; mas usar **Vertex AI (GCP)**, **Azure OpenAI** ou **AWS Bedrock** sob contrato enterprise mantém o tráfego privado na tua região europeia com garantia contratual de **zero treino** nos teus dados!\n' +
      '• **Estratégia vencedora (AI Gateway / Encaminhamento Híbrido):** Usar um **Model Router** que envia tarefas simples/sensíveis de alto volume para um modelo Open-Weight pequeno interno (ex: Mistral/Llama/Gemma) e tarefas complexas de raciocínio para modelos frontier via API!',
    historicalContext:
      'Em 2023 a Meta lançou o **Llama**, seguido pela europeia **Mistral**, **Google Gemma**, **Qwen** e **DeepSeek** — provando que modelos "Open-Weight" conseguem atingir 90–95% da qualidade dos gigantes fechados, democratizando a IA privada.',
    howItWorks: [
      'Via API Enterprise: App → Model Armor → Endpoint privado (Vertex AI / Bedrock / Azure OpenAI) → paga por milhão de tokens.',
      'Self-Hosted Open-Weight: Descarrega pesos (Hugging Face) → motor de inferência (**vLLM** / TGI) em Contentor sobre GPUs NVIDIA (On-Prem ou VPC) → paga por hora de GPU.',
      'Fine-Tuning (LoRA): Especializa os pesos do modelo com exemplos validados do domínio interno.',
    ],
    comparisons: [
      {
        targetName: 'RAG vs Fine-Tuning',
        targetConceptId: 'rag-vector-db',
        difference: 'RAG dá **conhecimento atualizado** ao modelo (documentos, políticas de hoje) sem re-treinar; Fine-Tuning ensina um **estilo, formato ou comportamento específico**.',
        whenToUse: 'Comece SEMPRE com Prompting + RAG. Só faça Fine-Tuning quando precisar de comportamento especializado ou reduzir tamanho/custo de um modelo pequeno.',
      },
    ],
    vendorMappings: [
      { vendorId: 'huggingface', vendorName: 'Hugging Face', productName: 'Hugging Face Hub', role: 'O "GitHub" mundial de modelos open-weight e datasets', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'meta-llama', vendorName: 'Meta', productName: 'Llama (8B / 70B / 405B)', role: 'Família open-weight mais adotada em empresas', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'mistral', vendorName: 'Mistral AI', productName: 'Mistral / Codestral', role: 'Modelos europeus eficientes (soberania UE)', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'nvidia', vendorName: 'NVIDIA / vLLM', productName: 'vLLM / NVIDIA NIM', role: 'Servidores de inferência de alta velocidade para modelos internos', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Banco europeu que corre Mistral/Llama internamente em GPUs privadas para anonimizar e classificar 2M de emails/mês a custo previsível, e usa Gemini/Claude via Vertex AI para assistentes complexos.',
    ],
    keyTakeaway: 'Não precisas de treinar um modelo do zero! A arquitetura moderna combina modelos Open-Weight (privacidade/volume) e APIs Frontier (raciocínio complexo) atrás de um AI Gateway + Model Armor.',
  },
  {
    id: 'rag-vector-db',
    name: 'RAG & Bases de Dados Vetoriais (Vector DB)',
    shortName: 'RAG & Vector DB',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-ecosystem', 'databases-tree'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'database',
    tags: ['rag', 'vector db', 'vetores', 'embeddings', 'pgvector', 'pesquisa semantica', 'alucinacao', 'ia', 'grounding', 'documentos'],
    aliases: ['Retrieval-Augmented Generation', 'Embeddings', 'Vector Database', 'pgvector', 'Pinecone', 'Grounding'],
    oneLiner: 'Liga qualquer LLM aos documentos e dados privados da tua empresa em tempo real, pesquisando por significado (vetores) para evitar alucinações.',
    shortDescription:
      '**RAG (Retrieval-Augmented Generation)** funciona em 2 passos: quando um colaborador faz uma pergunta, o sistema pesquisa primeiro os parágrafos exatos nos manuais internos/políticas guardados numa **Base de Dados Vetorial** (pesquisa por significado, não só palavras exatas!) e entrega esses excertos ao LLM com a ordem: *"Responde APENAS com base nestes documentos e cita a fonte!"*',
    whyItExists:
      'Os LLMs não conhecem as regras internas do teu banco e ficam desatualizados no dia seguinte ao treino. Com RAG, se atualizares o preçário de crédito habitação às 10h00, às 10h01 o assistente de IA já responde com a taxa nova e cita a página exata — sem re-treinar nada!',
    businessAnalogy:
      'Um LLM sem RAG é fazer um exame **sem consulta** (confiando só na memória, arriscando inventar). Um LLM com **RAG** é fazer um exame **com consulta**, tendo um bibliotecário instantâneo (Vector DB) que abre o livro exatamente na página certa antes de escreveres a resposta!',
    deepDive:
      '**Como funciona a magia dos Embeddings e Vetores?** Um modelo de *Embeddings* transforma cada pedaço de texto (ex: "comissão de amortização antecipada") numa lista de números (um vetor de 768 ou 1536 dimensões) que captura o seu **significado semântico**. Assim, mesmo que o utilizador escreva *"quanto pago se liquidar o empréstimo mais cedo?"* (sem nenhuma palavra igual!), os dois vetores ficam matematicamente vizinhos na Vector DB! Hoje nem precisas sempre de uma BD separada — **PostgreSQL (pgvector)** e **BigQuery Vector Search** já suportam pesquisa vetorial híbrida (vetores + filtros SQL de permissões)!',
    historicalContext:
      'Termo criado pela Meta AI em 2020 (Patrick Lewis et al.), tornou-se entre 2023 e 2026 o padrão arquitetural nº 1 de IA empresarial no mundo inteiro.',
    howItWorks: [
      'Ingestão (Offline): PDFs, Wikis e SharePoint são partidos em blocos (Chunks), convertidos em Vetores (Embeddings) e guardados com tags de permissão (ACL) na Vector DB.',
      'Pergunta (Online): A pergunta do utilizador vira um vetor e encontra os 5 excertos mais relevantes (filtrando só os que o utilizador tem permissão para ver!).',
      'Geração (Grounding): Os excertos + pergunta vão para o LLM (via Model Armor) que gera resposta fundamentada com citações.',
    ],
    comparisons: [
      {
        targetName: 'Base de Dados Relacional Tradicional',
        targetConceptId: 'postgresql',
        difference: 'SQL clássico procura correspondências exatas (`WHERE nif = 123`); Vector DB procura proximidade de significado ("semântica"). Com `pgvector`, o PostgreSQL faz ambos juntos!',
        whenToUse: 'Use RAG em 90% dos projetos de IA empresarial sobre documentação interna, normas, contratos e bases de conhecimento.',
      },
    ],
    vendorMappings: [
      { vendorId: 'postgresql', vendorName: 'PostgreSQL', productName: 'PostgreSQL + pgvector', role: 'Pesquisa vetorial + SQL + permissões no mesmo motor', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'pinecone', vendorName: 'Pinecone / Qdrant', productName: 'Pinecone / Qdrant / Weaviate', role: 'Bases de dados vetoriais dedicadas de altíssima escala', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Vertex AI Search & BigQuery Vector', role: 'RAG gerido empresarial com controlo de acessos', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Assistente dos gestores de agência que consulta instantaneamente 15.000 páginas de normativos internos de crédito e compliance com citação da circular exata.',
    ],
    keyTakeaway: 'RAG = "Exame com consulta sobre os dados privados da tua empresa". É o segredo para IA empresarial fiável, atualizada e auditável.',
  },
  {
    id: 'ai-agents-mcp',
    name: 'Agentes de IA, Tool Calling & MCP (Processos Reais)',
    shortName: 'Agentes IA & MCP',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-ecosystem', 'macro-it'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'bot',
    tags: ['agentes', 'agents', 'ai agents', 'tool calling', 'mcp', 'model context protocol', 'processos', 'automacao', 'orquestracao', 'ia'],
    aliases: ['AI Agents', 'Agentic AI', 'MCP', 'Model Context Protocol', 'Function Calling', 'Multi-Agent'],
    oneLiner: 'Evolução de "IA que apenas conversa" para "IA que raciocina, consulta sistemas (APIs/BDs/CRM) e executa passos de processos de negócio com supervisão".',
    shortDescription:
      'Um **Agente de IA** junta um LLM (o cérebro) + Memória + **Ferramentas (Tools / APIs)** através de padrões abertos como o **MCP (Model Context Protocol)**. Em vez de apenas responder texto, o agente planeia passos: consulta a ODL, verifica uma regra no CRM, valida documentos, abre um ticket ou prepara uma proposta — sempre dentro de limites de segurança (**Model Armor** + **Human-in-the-Loop**).',
    whyItExists:
      'O verdadeiro ROI da IA nas empresas não está em chats isolados onde o colaborador faz copy-paste — está em **integrar modelos diretamente nos processos operativos** (onboarding de clientes, análise de crédito, triagem de sinistros, reconciliação, suporte de 1ª linha).',
    businessAnalogy:
      'Um chatbot normal é um consultor ao telefone que só te diz o que fazer. Um **Agente de IA** é um colega digital com acesso controlado (e limitado!) ao computador: abre o CRM, verifica os anexos, cruza os dados no sistema, prepara o dossier completo e pede-te apenas a assinatura final ("Aprovar?").',
    deepDive:
      '**Como se ligam modelos de IA aos processos da empresa com segurança?**\n' +
      '1. **Gatilho do Processo:** Um evento no Kafka/CRM (ex: cliente submete pedido de crédito) ou pedido humano acorda o Agente.\n' +
      '2. **Raciocínio + Tool Calling (MCP):** O **MCP (Model Context Protocol)** funciona como uma "porta USB-C universal" para ligar qualquer LLM às ferramentas internas (BigQuery, Salesforce, APIs ODL, Email) sem escrever integrações à medida para cada modelo!\n' +
      '3. **Controlo & Segurança:** Cada ação crítica passa pelo **IAM** (o agente só tem as permissões daquele utilizador!), **Model Armor** (bloqueia prompt injection escondido em PDFs maliciosos!) e **Human-in-the-Loop** (ações financeiras ou irreversíveis exigem confirmação humana).\n' +
      '4. **Sistemas Multi-Agente:** Um agente orquestrador coordena agentes especialistas (ex: Agente de Documentos + Agente de Risco + Agente de Compliance).',
    historicalContext:
      'Em 2023 surgiram os primeiros protótipos de Function Calling; em novembro de 2024 a Anthropic lançou o padrão aberto **MCP** (rapidamente adotado por Google, OpenAI, Microsoft e todo o mercado), consolidando 2025–2026 como a era da **Agentic AI** em produção.',
    howItWorks: [
      'Evento ou utilizador define um objetivo ("Analisar dossier KYC da empresa X").',
      'Agente planeia os passos e invoca ferramentas via APIs / servidores MCP (ex: ler PDF, consultar registo comercial, verificar CRM).',
      'Avalia os resultados intermédios, deteta faltas e solicita validação humana se houver risco.',
      'Regista toda a cadeia de raciocínio e ações (traces de auditoria) no sistema de observabilidade/SIEM.',
    ],
    comparisons: [
      {
        targetName: 'Automação Clássica (BPM / RPA)',
        targetConceptId: 'bpm-lowcode-rpa',
        difference: 'RPA/BPM seguem caminhos fixos rígidos (se o PDF mudar 1 cm, parte). Agentes de IA lidam com ambiguidade, documentos não estruturados e exceções — o padrão ideal hoje é **Orquestração Híbrida**: BPM controla o fluxo regulado e chama Agentes de IA nos passos cognitivos!',
        whenToUse: 'Use Agentes com Human-in-the-Loop para análise documental, suporte assistido, triagem complexa e automação de backoffice.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Vertex AI Agent Builder / ADK', role: 'Criação e governação de agentes multi-modelo com MCP', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'anthropic', vendorName: 'Anthropic / Linux Foundation', productName: 'MCP (Model Context Protocol)', role: 'Padrão universal aberto para ligar modelos a dados e ferramentas', cloudOrOnPrem: 'Open Source' },
      { vendorId: 'salesforce', vendorName: 'Salesforce', productName: 'Agentforce', role: 'Agentes integrados nativamente nos processos de CRM', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Agente de Onboarding PME que lê certidões, valida sócios contra listas de sanções via API, deteta documentos em falta e prepara o parecer pré-preenchido para o analista aprovar em 2 minutos.',
    ],
    keyTakeaway: 'Agentes + MCP são a ponte que transforma a IA de "ferramenta de conversa" em "motor ativo dentro dos processos da empresa" — sempre com IAM, Model Armor e aprovação humana em passos críticos.',
  },
  {
    id: 'mlops-ai-lifecycle',
    name: 'MLOps, LLMOps & Governação de IA (EU AI Act)',
    shortName: 'MLOps & AI Gov',
    domainId: 'ai-ecosystem',
    submapIds: ['ai-ecosystem', 'devops-platform'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'activity',
    tags: ['mlops', 'llmops', 'avaliacao', 'evals', 'drift', 'eu ai act', 'governacao', 'ia', 'producao', 'custos'],
    aliases: ['LLMOps', 'AI Governance', 'Evals', 'Model Registry', 'Data Drift', 'EU AI Act'],
    oneLiner: 'O "DevOps da Inteligência Artificial": versiona modelos e prompts, mede precisão contínua, controla custos de tokens e cumpre o EU AI Act.',
    shortDescription:
      'Colocar uma demo de IA a funcionar demora 1 tarde; mantê-la fiável, segura, auditável e económica em produção para 1 milhão de clientes exige **MLOps / LLMOps**: avaliação automática (Evals), deteção de degradação (Drift), gestão de custos (FinOps IA) e inventário regulatório (EU AI Act).',
    whyItExists:
      'Ao contrário de código tradicional (onde `2 + 2` dá sempre `4`), modelos de IA são probabilísticos e degradam-se com o tempo quando o comportamento dos clientes muda ou quando um fornecedor atualiza o modelo.',
    businessAnalogy:
      'Se o modelo de IA é um piloto experiente, o MLOps é a inspeção aeronáutica contínua, os simuladores de avaliação periódica (Evals) e o registo de voo exigido pela autoridade reguladora.',
    deepDive:
      'Os 4 pilares de MLOps/LLMOps na banca europeia:\n' +
      '1. **Evals Automáticos (CI/CD para IA):** Conjunto de 200+ perguntas/casos reais com respostas esperadas corridos automaticamente sempre que alguém altera um Prompt ou troca de modelo.\n' +
      '2. **AI Gateway:** Ponto central entre aplicações e modelos (Gemini/OpenAI/Llama) para controlar limites de custo por departamento, cache semântica, fallback automático e logs.\n' +
      '3. **Monitorização de Drift & Alucinação:** Alerta se a qualidade cair ou os custos dispararem.\n' +
      '4. **EU AI Act Compliance:** Classificação de risco (ex: Scoring de Crédito é *Alto Risco* na UE — exige documentação técnica, explicabilidade, mitigação de enviesamento e supervisão humana!).',
    historicalContext:
      'MLOps emergiu por volta de 2018-2020 (Kubeflow, MLflow) e expandiu-se para LLMOps em 2024-2026 com a entrada em vigor faseada do **EU AI Act**.',
    howItWorks: [
      'Prompts, datasets e pesos são versionados num Model Registry (tal como código no Git).',
      'Pipeline executa Evals de precisão, segurança (Red Teaming) e viés antes de promover a produção.',
      'AI Gateway + Observabilidade registam latência, tokens/custo e feedback humano ("thumbs up/down") para melhoria contínua.',
    ],
    comparisons: [
      {
        targetName: 'CI/CD Tradicional',
        targetConceptId: 'cicd-devops',
        difference: 'CI/CD testa código determinístico (passa/falha exato); MLOps/LLMOps testa código + dados + modelos + prompts com métricas estatísticas de qualidade.',
        whenToUse: 'Obrigatório antes de passar qualquer agente ou modelo de IA de piloto para produção empresarial.',
      },
    ],
    vendorMappings: [
      { vendorId: 'gcp', vendorName: 'Google Cloud', productName: 'Vertex AI Pipelines & Model Registry', role: 'Ciclo de vida completo MLOps / LLMOps', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'databricks', vendorName: 'Databricks', productName: 'MLflow (Open Source)', role: 'Padrão open-source de tracking e registo de modelos', cloudOrOnPrem: 'Open Source' },
    ],
    realWorldExamples: [
      'Testar automaticamente 500 perguntas reais de clientes antes de trocar o assistente de um modelo mais caro para um modelo mais rápido e barato, garantindo que a precisão se mantém >96%.',
    ],
  },

  // ======================== ENTERPRISE BUSINESS PLATFORMS ========================
  {
    id: 'crm',
    name: 'CRM (Customer Relationship Management)',
    shortName: 'CRM',
    domainId: 'enterprise-apps',
    submapIds: ['enterprise-business-apps', 'macro-it'],
    level: 'Fundamental',
    paradigm: 'Cloud',
    icon: 'users',
    tags: ['crm', 'salesforce', 'dynamics', 'hubspot', 'clientes', 'vendas', 'contact center', 'comercial', 'saas'],
    aliases: ['Customer Relationship Management', 'Salesforce', 'Dynamics 365', 'HubSpot', 'Gestão Comercial'],
    oneLiner: 'O sistema operacional das equipas comerciais e de atendimento: regista cada cliente, oportunidade, reunião, chamada e reclamação.',
    shortDescription:
      'O **CRM** (ex: Salesforce, Microsoft Dynamics 365, HubSpot) é a ferramenta onde gestores de conta, equipas de vendas e Contact Centers veem o histórico de interações humanas com o cliente, gerem o funil comercial (leads → propostas → fecho) e tratam pedidos de suporte (casos/tickets).',
    whyItExists:
      'Sem CRM, o conhecimento sobre o cliente fica espalhado nos emails e cabeças dos gestores! Quando um cliente liga para o banco ou muda de gestor, ninguém sabe o que foi combinado ontem.',
    businessAnalogy:
      'É o caderno de atendimento partilhado e super-organizado da receção e dos gestores comerciais: regista todas as conversas, promessas, oportunidades de venda e reclamações abertas.',
    deepDive:
      '**Atenção arquitetural frequente:** Um CRM **NÃO é um Data Warehouse nem uma CDP!** Guardar lá dentro 500 milhões de cliques da app mobile ou todo o histórico de movimentos de cartões rebenta os limites de armazenamento caríssimos do CRM e torna-o lento. Na arquitetura limpa, o CRM recebe apenas o **perfil enriquecido e alertas acionáveis** vindos da **CDP / ODL / ADL** (ex: "Cliente tem propensão alta para Crédito Habitação — contactar hoje")!',
    historicalContext:
      'Nasceu nos anos 1990 (Siebel on-prem) e foi revolucionado pela **Salesforce (1999)** como o primeiro grande SaaS empresarial na Cloud.',
    howItWorks: [
      'Equipas de vendas e suporte trabalham diariamente na interface SaaS do CRM.',
      'Integra-se via APIs/Eventos com o Core Bancário (ODL), Telefonia/Contact Center e CDP.',
      'Envia dados de interações comerciais para a EDL/ADL para medir conversão e eficácia.',
    ],
    comparisons: [
      {
        targetName: 'CDP (Customer Data Platform)',
        targetConceptId: 'cdp',
        difference: 'O **CRM** gere interações *humanas* e processos comerciais/suporte (vendas, tickets, gestores). A **CDP** recolhe e unifica *eventos digitais comportamentais em massa* (cliques web/app, aberturas de email, compras) para criar audiências e ativar marketing/personalização em tempo real!',
        whenToUse: 'CRM e CDP são complementares: a CDP unifica os sinais digitais + dados Core e alimenta o CRM com insights acionáveis para os gestores.',
      },
    ],
    vendorMappings: [
      { vendorId: 'salesforce', vendorName: 'Salesforce', productName: 'Salesforce Financial Services / Sales Cloud', role: 'Líder mundial de CRM empresarial e bancário', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'azure', vendorName: 'Microsoft', productName: 'Microsoft Dynamics 365', role: 'CRM integrado com Teams, Outlook e Power Platform', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Um gestor bancário abre a ficha do cliente no Salesforce, vê o resumo das últimas 3 chamadas gerado por IA e um alerta vindo da CDP a dizer que o cliente simulou crédito habitação 3 vezes na App ontem.',
    ],
  },
  {
    id: 'cdp',
    name: 'CDP (Customer Data Platform)',
    shortName: 'CDP',
    domainId: 'enterprise-apps',
    submapIds: ['enterprise-business-apps'],
    level: 'Intermédio',
    paradigm: 'Cloud',
    icon: 'activity',
    tags: ['cdp', 'customer data platform', 'marketing', 'personalizacao', 'segment', 'identidade', 'omnicanal', 'eventos', 'martech'],
    aliases: ['Customer Data Platform', 'Segment', 'Tealium', 'Adobe Real-Time CDP', 'Composable CDP', 'Reverse ETL'],
    oneLiner: 'Recolhe todos os sinais digitais do cliente (Web, App, Email, CRM, Core), resolve a sua identidade única e ativa personalização em tempo real em todos os canais.',
    shortDescription:
      'A **CDP** junta o puzzle fragmentado de um cliente: a visita anónima no site (cookie), o login na App Mobile, o clique no email e o contrato no Core — funde tudo num **Perfil Unificado em Tempo Real** (Identity Resolution) e dispara ações automáticas (Push Notification, banner na App, alerta no CRM ou audiência de anúncios).',
    whyItExists:
      'Nada irrita mais um cliente do que comprar um seguro hoje de manhã na App e à tarde receber um SMS e um banner a tentar vender-lhe exatamente o mesmo seguro! A CDP sincroniza audiências e consentimentos (RGPD) em todos os canais em segundos.',
    businessAnalogy:
      'É o "cérebro de experiência do cliente" que ouve todas as câmaras e balcões (site, app, email, agência), reconhece que é a mesma pessoa (mesmo quando entra por portas diferentes) e avisa instantaneamente cada canal de como a tratar de forma personalizada.',
    deepDive:
      'Hoje existem 2 modelos arquiteturais de CDP:\n' +
      '1. **Packaged CDP** (Twilio Segment, Tealium, Adobe Real-Time CDP, Salesforce Data Cloud): plataforma pronta com recolha de eventos em tempo real, resolução de identidade e centenas de conectores.\n' +
      '2. **Composable CDP (Tendência forte atual):** Em vez de criar *mais uma* cópia cara dos dados do cliente fora do teu Data Warehouse, constróis o Perfil 360º diretamente na tua **EDL/ADL (BigQuery / Snowflake / Databricks)** e usas ferramentas de **Reverse ETL** (Hightouch / Census) para sincronizar audiências para o CRM, Email e Anúncios!',
    historicalContext:
      'Termo cunhado por David Raab em 2013 para resolver o caos dos silos de MarTech; evoluiu entre 2022–2026 para o debate Packaged CDP vs Composable CDP sobre Lakehouse.',
    howItWorks: [
      'SDKs no site Web e App Mobile + streams da ODL/CRM enviam eventos de comportamento para a CDP.',
      'Motor de Identity Resolution cruza IDs anónimos, email, telefone e ID de cliente (respeitando consentimento RGPD).',
      'Constrói segmentos dinâmicos (ex: "Abandonou simulação de crédito há 15 min").',
      'Ativa os destinos em tempo real: App Push, Email Marketing, CRM ou Ads.',
    ],
    comparisons: [
      {
        targetName: 'CRM & ODL / EDL',
        targetConceptId: 'crm',
        difference: 'ODL serve operações/transações; EDL/ADL é a fonte corporativa de dados e análise; CDP foca-se em **comportamento omnicanal + segmentação + ativação comercial/marketing**; CRM é o ecrã de trabalho das equipas humanas.',
        whenToUse: 'Se já tens um Data Warehouse/Lakehouse maduro (BigQuery/Snowflake), avalia sempre uma **Composable CDP** antes de comprar uma CDP tradicional que duplica todos os dados!',
      },
    ],
    vendorMappings: [
      { vendorId: 'segment', vendorName: 'Twilio Segment', productName: 'Segment CDP', role: 'Líder em recolha de eventos digitais e perfis em tempo real', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'salesforce', vendorName: 'Salesforce', productName: 'Salesforce Data Cloud', role: 'Camada CDP integrada com o ecossistema Salesforce CRM', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'bigquery', vendorName: 'BigQuery / Snowflake', productName: 'Composable CDP (Warehouse + Reverse ETL)', role: 'Ativação direta a partir da EDL/ADL sem duplicação', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Cliente simula um seguro automóvel na App e para a meio → em 2 minutos a CDP verifica que o cliente deu consentimento RGPD e envia uma notificação personalizada ou cria uma tarefa para o gestor no CRM.',
    ],
  },
  {
    id: 'erp',
    name: 'ERP (Enterprise Resource Planning)',
    shortName: 'ERP (SAP / Finanças)',
    domainId: 'enterprise-apps',
    submapIds: ['enterprise-business-apps'],
    level: 'Fundamental',
    paradigm: 'Híbrido',
    icon: 'briefcase',
    tags: ['erp', 'sap', 'oracle', 'contabilidade', 'financas', 'rh', 'compras', 'faturacao', 'backoffice', 'enterprise'],
    aliases: ['SAP', 'SAP S/4HANA', 'Oracle Fusion', 'Workday', 'Sistema de Gestão Empresarial'],
    oneLiner: 'A espinha dorsal administrativa da empresa: gere contabilidade geral, compras, faturas a fornecedores, tesouraria interna e Recursos Humanos.',
    shortDescription:
      'Enquanto o **CRM** olha para fora (clientes e vendas) e o **Core Bancário/Mainframe** gere os produtos financeiros dos clientes, o **ERP** (ex: SAP S/4HANA, Oracle Fusion, Workday, Primavera) gere a própria empresa por dentro: contabilidade, fecho fiscal, pagamentos a fornecedores, compras, inventário e salários.',
    whyItExists:
      'Empresas médias e grandes precisam de controlo financeiro rigoroso, auditoria fiscal, aprovações de compras e integração contabilística unificada sem dezenas de folhas Excel desconectadas.',
    businessAnalogy:
      'É o departamento financeiro, de compras e de recursos humanos da empresa transformado em software: controla cada euro que a empresa gasta, recebe, fatura e declara às Finanças.',
    deepDive:
      'O **SAP** (especialmente a migração atual do SAP ECC antigo para **SAP S/4HANA** na Cloud) é um dos maiores projetos de IT em empresas europeias. Uma arquitetura limpa mantém o ERP focado no seu core (princípio **"Clean Core"** — evitar personalizações monstruosas lá dentro!) e integra-o via APIs/Eventos com a EDL/ADL para reporte financeiro consolidado.',
    historicalContext:
      'Nasceu nos anos 1970–90 a partir de sistemas de planeamento industrial (MRP), liderado pela alemã **SAP (1972)** e pela Oracle, evoluindo hoje para ERPs Cloud modulares.',
    howItWorks: [
      'Regista movimentos contabilísticos, ordens de compra, faturas e processamento salarial.',
      'Recebe resumos contabilísticos diários do Core Bancário / Sistemas de Faturação.',
      'Envia dados financeiros consolidados para a EDL/ADL e dashboards de BI.',
    ],
    comparisons: [
      {
        targetName: 'CRM',
        targetConceptId: 'crm',
        difference: 'CRM = Front-office (clientes, leads, atendimento). ERP = Back-office (contabilidade, finanças, compras, logística, RH).',
        whenToUse: 'Quase toda grande empresa tem ambos e liga-os (ex: contrato fechado no CRM gera faturação/registo no ERP).',
      },
    ],
    vendorMappings: [
      { vendorId: 'sap', vendorName: 'SAP', productName: 'SAP S/4HANA', role: 'Líder global de ERP em grandes corporações e banca', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'oracle', vendorName: 'Oracle', productName: 'Oracle Fusion Cloud ERP', role: 'Suite ERP Cloud forte em finanças e compras', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'O Mainframe processa os juros dos clientes do banco e envia no fecho diário os lançamentos contabilísticos agregados para o SAP ERP.',
    ],
  },
  {
    id: 'cms-dxp',
    name: 'CMS & Headless DXP (Gestão de Conteúdos)',
    shortName: 'CMS / DXP',
    domainId: 'enterprise-apps',
    submapIds: ['enterprise-business-apps'],
    level: 'Fundamental',
    paradigm: 'Cloud',
    icon: 'book-open',
    tags: ['cms', 'headless', 'dxp', 'conteudo', 'wordpress', 'contentful', 'aem', 'marketing', 'web', 'portais'],
    aliases: ['Content Management System', 'Headless CMS', 'DXP', 'Adobe AEM', 'Contentful', 'WordPress'],
    oneLiner: 'Permite às equipas de Marketing e Produto publicar páginas, campanhas, FAQs e banners na Web e App sem depender de programadores.',
    shortDescription:
      'Um **CMS** (Content Management System) separa o conteúdo (textos, imagens, campanhas, fichas de produto) do código. Num **Headless CMS** moderno (ex: Contentful, Strapi, Sanity), o conteúdo é gerido num painel limpo e entregue por **API JSON** simultaneamente ao site Web, à App Mobile iOS/Android e até a agentes de IA!',
    whyItExists:
      'Se o Marketing precisar de abrir um ticket de IT e esperar 2 semanas por um deploy só para mudar a taxa promocional de um banner ou lançar uma campanha de verão, o negócio perde agilidade.',
    businessAnalogy:
      'É como um quadro de anúncios digital central: a equipa de comunicação escreve a campanha uma única vez no editor, aprova-a e ela aparece instantaneamente no site, na app mobile e nos ecrãs das agências.',
    deepDive:
      'Distinção essencial: **CMS Tradicional (Monolítico — ex: WordPress)** junta a gestão de conteúdo com o desenho das páginas web num só sítio (ótimo para sites simples/blogs); **Headless CMS / DXP (Contentful, Adobe AEM)** entrega dados puros via API para qualquer canal (Web React, App Flutter, Kiosk, Email), dando máxima segurança, velocidade (via CDN) e reutilização omnicanal.',
    historicalContext:
      'O WordPress (2003) chegou a alimentar >40% dos websites do planeta. Na última década, grandes marcas e bancos migraram para arquiteturas **Headless** + CDN para suportar apps móveis e máxima cibersegurança.',
    howItWorks: [
      'Equipa de Marketing cria e aprova conteúdos (banners, textos legais, FAQs) no painel CMS.',
      'O CMS publica os conteúdos via API (REST/GraphQL) cacheados numa CDN global.',
      'O site Web e a App Mobile consomem esses conteúdos dinamicamente sem precisar de nova aprovação nas App Stores!',
    ],
    comparisons: [
      {
        targetName: 'Frontend Web / Mobile',
        targetConceptId: 'frontend-web',
        difference: 'O Frontend é o código que desenha a aplicação; o Headless CMS é a "base de dados editorial" que alimenta os textos e imagens dessa interface.',
        whenToUse: 'Use Headless CMS sempre que equipas não-técnicas precisem de atualizar textos/campanhas no site e na App Mobile em simultâneo.',
      },
    ],
    vendorMappings: [
      { vendorId: 'cloudflare', vendorName: 'Contentful / Adobe / Strapi', productName: 'Headless CMS + CDN', role: 'Entrega omnicanal segura de conteúdos via API', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Alterar um banner de campanha de poupança na App Mobile do banco em 5 minutos via Headless CMS, sem esperar 48h pela revisão da Apple App Store!',
    ],
  },
  {
    id: 'bi-analytics-tools',
    name: 'BI & Visualização de Dados (Power BI / Looker / Tableau)',
    shortName: 'BI & Dashboards',
    domainId: 'enterprise-apps',
    submapIds: ['enterprise-business-apps', 'data-odl-adl-edl'],
    level: 'Fundamental',
    paradigm: 'Cloud',
    icon: 'bar-chart',
    tags: ['bi', 'business intelligence', 'power bi', 'looker', 'tableau', 'dashboards', 'kpis', 'relatorios', 'adl'],
    aliases: ['Business Intelligence', 'Power BI', 'Looker', 'Tableau', 'Dashboards', 'Self-Service BI'],
    oneLiner: 'A camada visual no topo da plataforma de dados (ADL) que transforma tabelas SQL em gráficos interativos e KPIs executivos.',
    shortDescription:
      'Ferramentas de **BI** (Power BI, Google Looker, Tableau) ligam-se diretamente à camada analítica (**ADL** — BigQuery, Snowflake, Databricks) para que gestores, analistas e a administração filtrem métricas de negócio, explorem tendências e recebam alertas sem saber programar.',
    whyItExists:
      'Ter terabytes de dados perfeitamente limpos na ADL não gera valor se o Diretor Comercial ou o CFO não conseguir ver os KPIs de forma visual, rápida e com uma definição única de cada métrica (**Camada Semântica**).',
    businessAnalogy:
      'Se a EDL/ADL é a central de produção de dados e métricas, o BI é o painel de controlo do cockpit com gráficos claros que permitem tomar decisões de negócio em segundos.',
    deepDive:
      'O segredo de um bom BI empresarial é a **Camada Semântica (Semantic Layer)** (ponto fortíssimo do Looker com LookML e dos modelos semânticos do Power BI): define centralmente a fórmula oficial de *"Margem Financeira"* ou *"Cliente Ativo"* uma única vez — impedindo que cada analista invente a sua fórmula num Excel paralelo!',
    historicalContext:
      'Nos anos 90-2000 dominavam relatórios estáticos lentos (SAP BusinessObjects, Cognos). Nos anos 2010 surgiram Tableau, Power BI e Looker com visualização interativa self-service e hoje já integram **Chat com os Dados (Conversational Analytics com IA)**!',
    howItWorks: [
      'Liga-se via conector nativo seguro às tabelas certificadas da ADL (BigQuery/Snowflake).',
      'Aplica a Camada Semântica e segurança por linha (ex: Diretor Norte só vê agências do Norte).',
      'Renderiza dashboards interativos na web/mobile e permite perguntas em linguagem natural.',
    ],
    comparisons: [
      {
        targetName: 'ADL / Data Warehouse',
        targetConceptId: 'adl',
        difference: 'O Data Warehouse (ADL) armazena e calcula os dados; o BI é apenas a "janela visual" (gráficos e filtros) ligada a esse armazém.',
        whenToUse: 'Evite transformar o Power BI num motor pesado de ETL — faça as transformações na EDL/ADL e deixe o BI leve focado em visualização!',
      },
    ],
    vendorMappings: [
      { vendorId: 'powerbi', vendorName: 'Microsoft', productName: 'Microsoft Power BI', role: 'Líder de adoção corporativa integrado com Excel/M365', cloudOrOnPrem: 'Cloud' },
      { vendorId: 'looker', vendorName: 'Google Cloud', productName: 'Looker', role: 'BI moderno com Camada Semântica rigorosa (LookML) e IA', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Comité Executivo a consultar todas as segundas-feiras o dashboard de produção de crédito, liquidez e SLA dos canais digitais alimentado diretamente pela ADL.',
    ],
  },
  {
    id: 'bpm-lowcode-rpa',
    name: 'Low-Code, BPM & RPA (Automação de Processos)',
    shortName: 'Low-Code / BPM / RPA',
    domainId: 'enterprise-apps',
    submapIds: ['enterprise-business-apps'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'workflow',
    tags: ['low-code', 'no-code', 'outsystems', 'bpm', 'workflow', 'rpa', 'uipath', 'power platform', 'processos', 'automacao'],
    aliases: ['OutSystems', 'Low-Code', 'BPM', 'Camunda', 'RPA', 'UiPath', 'Power Platform', 'Workflow'],
    oneLiner: 'Ferramentas visuais para criar apps internas rapidamente (Low-Code), orquestrar aprovações (BPM) e automatizar cliques repetitivos em sistemas antigos (RPA).',
    shortDescription:
      'Três ferramentas muito presentes na banca e empresas: **Low-Code** (OutSystems, Mendix, Power Apps — cria apps visuais com muito menos código manual); **BPM / Workflow** (Camunda, Appian — controla processos longos com aprovações humanas e SLAs); e **RPA** (UiPath — robôs que simulam cliques/teclado quando um sistema antigo não tem API).',
    whyItExists:
      'As empresas têm centenas de processos internos (aprovação de crédito, backoffice, pedidos internos) onde programar tudo de raiz demoraria anos. Estas plataformas aceleram a entrega ao mercado — mas exigem governação para não criar caos nem lock-in excessivo.',
    businessAnalogy:
      '**Low-Code** é construir com blocos LEGO pré-fabricados em vez de moldar cada tijolo à mão. **BPM** é o fluxograma vivo que sabe em que secretária está cada pedido e dispara alarmes se passar o prazo. **RPA** é um braço robótico que carrega nos botões de uma máquina antiga que não tem ligação digital.',
    deepDive:
      '**Regra de ouro de um Arquiteto de Soluções:**\n' +
      '• **Low-Code (ex: OutSystems, muito forte em Portugal e banca europeia):** Ótimo para portais internos, backoffices e MVP rápidos; avalie sempre custos de licença e risco de lock-in antes de colocar lá o core diferenciador de altíssima escala.\n' +
      '• **BPM (Camunda / Temporal):** Excelente para orquestrar processos de longa duração (dias/semanas) combinando passos humanos + APIs + **Agentes de IA**!\n' +
      '• **RPA (UiPath):** Use apenas como *penso rápido tático* para sistemas legacy sem API — se o sistema tiver API ou CDC, integre diretamente (RPA parte sempre que o ecrã muda!).',
    historicalContext:
      'A portuguesa **OutSystems (fundada em 2001)** ajudou a criar a categoria global de Low-Code Enterprise; nos últimos anos, BPM + RPA estão a fundir-se rapidamente com **Agentes de IA** (Agentic Process Automation).',
    howItWorks: [
      'Low-Code: developers montam ecrãs, fluxos e integrações API visualmente e a plataforma gera a app web/mobile.',
      'BPM: motor de estados acompanha cada passo de um processo (ex: Pedido → Validação IA → Aprovação Gerente → Contratação).',
      'RPA: bots executam rotinas repetitivas de leitura/escrita em interfaces antigas (ex: ecrãs verdes de Mainframe).',
    ],
    comparisons: [
      {
        targetName: 'Engenharia Tradicional (React + Java/Python)',
        targetConceptId: 'backend-languages',
        difference: 'Low-Code ganha em velocidade inicial para apps internas/workflow; Código tradicional ganha em flexibilidade total, custo em grande escala e independência de vendor.',
        whenToUse: 'Use Low-Code/BPM para backoffice e orquestração de processos; use código tradicional para produtos core de escala massiva e diferenciação estratégica.',
      },
    ],
    vendorMappings: [
      { vendorId: 'outsystems', vendorName: 'OutSystems', productName: 'OutSystems ODC', role: 'Plataforma Low-Code Enterprise de referência mundial (nascida em Portugal)', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'azure', vendorName: 'Microsoft', productName: 'Power Platform (Power Apps / Automate)', role: 'Low-Code e automação integrada no ecossistema Microsoft', cloudOrOnPrem: 'Cloud' },
    ],
    realWorldExamples: [
      'Portal interno de aprovação de crédito empresarial em OutSystems + BPM que chama um Agente de IA para analisar balanços em PDF e envia o contrato aprovado ao Core.',
    ],
  },
  {
    id: 'payment-rails-openbanking',
    name: 'Trilhos de Pagamento & Open Banking (SEPA / SWIFT / PSD2)',
    shortName: 'Pagamentos & PSD2',
    domainId: 'enterprise-apps',
    submapIds: ['enterprise-business-apps'],
    level: 'Intermédio',
    paradigm: 'Híbrido',
    icon: 'arrow-left-right',
    tags: ['pagamentos', 'sepa', 'sepa instant', 'swift', 'iso 20022', 'open banking', 'psd2', 'sibs', 'mbway', 'banca', 'fintech'],
    aliases: ['SEPA Instant', 'SWIFT', 'ISO 20022', 'PSD2', 'Open Banking', 'SIBS', 'MB WAY'],
    oneLiner: 'As redes interbancárias padronizadas que movimentam dinheiro real entre bancos em segundos (SEPA Instant / MB WAY) ou globalmente (SWIFT) e abrem APIs reguladas (PSD2).',
    shortDescription:
      'Quando fazes uma transferência bancária, o dinheiro não "viaja" num pacote de internet: os bancos trocam mensagens financeiras ultraseguras e padronizadas (**ISO 20022**) através de câmaras de compensação (**SIBS**, **BCE TIPS / SEPA Instant**, **SWIFT**) e depois acertam contas nos bancos centrais.',
    whyItExists:
      'Permite que milhares de bancos diferentes em todo o mundo transfiram dinheiro em <10 segundos (SEPA Instant 24/7 obrigatório na UE!) com segurança criptográfica, controlo anti-fraude/sanções em tempo real e interoperabilidade com fintechs via **Open Banking (PSD2/PSD3)**.',
    businessAnalogy:
      'São as "autoestradas blindadas e alfândegas" entre bancos diferentes: todos usam o mesmo formato de passaporte (ISO 20022) para que um euro saia do Banco A e chegue ao Banco B em menos de 10 segundos sem se perder no caminho.',
    deepDive:
      'Na arquitetura bancária moderna, um **Payment Hub** recebe ordens dos canais digitais (App/API), passa por **Verificação de Sanções/AML e Fraude em tempo real** (<1 segundo!), reserva saldo no Core/Mainframe e envia a mensagem ISO 20022 pela rede interbancária (SEPA Instant / TIPS / SIBS / Visa-Mastercard / SWIFT). Já o **Open Banking (PSD2)** obriga os bancos europeus a expor APIs HTTPS seguras (com **mTLS** e **OAuth2 / SCA**) atrás de um **API Gateway** para que terceiros autorizados iniciem pagamentos ou consultem contas com consentimento do cliente.',
    historicalContext:
      'O SWIFT nasceu em 1973; a SIBS/Multibanco revolucionou Portugal em 1985; a SEPA unificou a Zona Euro em 2008-2014; a diretiva PSD2 (2018) criou o Open Banking e o regulamento europeu de **Pagamentos Imediatos (2025)** tornou o SEPA Instant 24/7 obrigatório em toda a UE.',
    howItWorks: [
      'Cliente autoriza transferência na App com Autenticação Forte (SCA — Biometria/2FA).',
      'Payment Hub verifica saldo, limites e corre motores de Fraude & Sanções em milissegundos.',
      'Envia mensagem padronizada ISO 20022 via rede interbancária (SEPA Instant / SIBS / SWIFT).',
      'Liquidação confirmada em <10 segundos → evento publicado no Kafka atualiza ODL e envia Push ao cliente.',
    ],
    comparisons: [
      {
        targetName: 'API Gateway (Open Banking)',
        targetConceptId: 'api-gateway',
        difference: 'Os trilhos interbancários (SEPA/SWIFT) liquidam dinheiro entre bancos; o API Gateway expõe as APIs PSD2 reguladas a parceiros e fintechs.',
        whenToUse: 'Indispensável conhecer para desenhar qualquer arquitetura de banca de retalho, empresas ou fintech na Europa.',
      },
    ],
    vendorMappings: [
      { vendorId: 'apigee', vendorName: 'Google Apigee', productName: 'Apigee Open Banking', role: 'Gateway preparado para PSD2 / FAPI / mTLS', cloudOrOnPrem: 'Híbrido' },
      { vendorId: 'kafka', vendorName: 'Apache Kafka', productName: 'Event-Driven Payment Hub', role: 'Orquestração de estados de pagamento em tempo real', cloudOrOnPrem: 'Híbrido' },
    ],
    realWorldExamples: [
      'Transferência SEPA Instant ou MB WAY concluída em 4 segundos a um domingo às 3h da manhã, com verificação de fraude e atualização imediata da ODL.',
    ],
  },
];
