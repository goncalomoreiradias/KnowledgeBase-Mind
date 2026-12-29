import type { BankingPillar } from '../../types/banking';

export const BANKING_PILLARS_PART_A: BankingPillar[] = [
  // ============================================================================
  // PILLAR I — BANCA CENTRAL & POLÍTICA MONETÁRIA
  // ============================================================================
  {
    id: 'central-banking',
    roman: 'I',
    code: 'CB',
    name: 'Banca Central & Política Monetária',
    shortName: 'Banca Central',
    tagline: 'O "termostato" do sistema: define o preço do dinheiro, controla a inflação e assegura liquidez de último recurso.',
    roleInSystem:
      'Os bancos centrais (BCE na Zona Euro, Fed nos EUA, BoE no Reino Unido) estão no topo da pirâmide monetária. Não emprestam diretamente a cidadãos — gerem as reservas dos bancos comerciais e definem a taxa de juro de referência que se propaga a toda a economia.',
    accentHex: '#0F4C3A',
    surfaceTint: '#ECF5F1',
    anchorMetric: {
      label: 'Meta Inflação BCE',
      value: '2,0%',
      context: 'Estabilidade de preços a médio prazo (simétrica)',
    },
    connectedPillarIds: [
      { targetId: 'commercial-banking', flowLabel: 'Transmite taxas diretoras e fornece liquidez em reservas' },
      { targetId: 'capital-markets', flowLabel: 'Ancora a curva de juros (yield curve) e compras QE/QT' },
      { targetId: 'payments-clearing', flowLabel: 'Opera o TARGET2 / TIPS onde os bancos liquidam entre si' },
      { targetId: 'risk-regulation', flowLabel: 'Supervisiona bancos sistémicos (MUS/SSM) e testes de stress' },
    ],
    subAreas: [
      {
        id: 'cb-rates-policy',
        code: 'CB.1',
        title: 'Taxas Diretoras & Transmissão Monetária',
        tagline: 'Como uma decisão em Frankfurt altera a Euribor, o crédito habitação e o preço das obrigações.',
        actors: ['BCE (Conselho do BCE)', 'Federal Reserve (FOMC)', 'Bancos Comerciais', 'Mercado Interbancário'],
        topics: [
          {
            id: 'cb-policy-rates-euribor',
            code: 'CB-01',
            title: 'Taxas do BCE, €STR e Euribor',
            subtitle: 'A cadeia de transmissão entre o banco central e a tua prestação mensal',
            level: 'Essencial',
            plainPortuguese:
              'O BCE fixa a taxa a que paga ou empresta dinheiro aos bancos de um dia para o outro; os bancos usam essa referência mais expectativas futuras para definir a Euribor a 3, 6 e 12 meses.',
            executiveSummary:
              'Na Zona Euro, o corredor de taxas diretoras do BCE tem três taxas: Facilidade Permanente de Depósito (DFR — a mais relevante em excesso de liquidez), Operações Principais de Refinanciamento (MRO) e Facilidade Permanente de Cedência de Liquidez (MLF). A taxa overnight efetiva do mercado é a **€STR**, enquanto a **Euribor** incorpora a expectativa do trajeto futuro da taxa do BCE mais um pequeno prémio de risco interbancário.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Decisão do Conselho do BCE',
                detail: 'A cada 6 semanas, o BCE avalia inflação, crescimento e salários, subindo, mantendo ou cortando a taxa de depósito (DFR) em múltiplos de 25 bps (0,25%).',
              },
              {
                step: '02',
                title: 'Ajuste imediato na €STR (Overnight)',
                detail: 'Como os bancos podem sempre depositar excesso de reservas no BCE à DFR, nenhum banco empresta overnight muito abaixo disso — a €STR acompanha quase ao ponto base.',
              },
              {
                step: '03',
                title: 'Expectativas moldam a Euribor (3M / 6M / 12M)',
                detail: 'A Euribor 12M antecipa o que o mercado espera que o BCE faça nos próximos 12 meses. Por isso, a Euribor começa a cair ou subir ANTES mesmo do anúncio oficial do BCE.',
              },
              {
                step: '04',
                title: 'Repricing na economia real',
                detail: 'Os empréstimos de taxa variável (habitação e empresas) atualizam na data de revisão (3, 6 ou 12 meses), alterando o rendimento disponível e o investimento.',
              },
            ],
            numericalExample: {
              title: 'Impacto de +100 bps (+1,00%) na Euribor num Crédito Habitação',
              scenario: 'Empréstimo de €200.000 a 30 anos (360 meses) com spread contratual de 0,85%.',
              rows: [
                { label: 'Cenário A: Euribor 6M a 2,50% + Spread 0,85%', value: 'TAN 3,35%', note: 'Prestação ≈ €881/mês' },
                { label: 'Cenário B: Euribor 6M a 3,50% + Spread 0,85%', value: 'TAN 4,35%', note: 'Prestação ≈ €996/mês', highlight: 'negative' },
                { label: 'Aumento mensal da prestação', value: '+€115 / mês', note: '+€1.380 por ano', highlight: 'accent' },
                { label: 'Sensibilidade aproximada', value: '≈ +13% prestação', note: 'Por cada +100 bps em créditos longos' },
              ],
              takeaway:
                'Em créditos de longa maturidade (30 anos), pequenas variações na taxa diretora têm um efeito multiplicador enorme porque incidem sobre todo o capital em dívida durante décadas.',
            },
            watchOutFor: {
              title: 'Confundir Taxa do BCE com Euribor',
              contrastWith: 'BCE (DFR) vs Euribor 12M',
              explanation:
                'A taxa do BCE é decidida administrativamente para prazo overnight (1 dia). A Euribor 12M é uma taxa de mercado para 1 ano: pode estar ABAIXO da taxa atual do BCE se o mercado esperar cortes nos meses seguintes!',
            },
            keyTerms: ['DFR', '€STR', 'Euribor', 'Basis Points (bps)', 'Corredor de Taxas'],
            relatedTopicIds: ['cm-yield-curve', 'bk-credit-tan-taeg', 'cb-qe-qt-balance-sheet'],
            deepQuestions: [
              {
                id: 'q-euribor-falls-before-ecb',
                question: 'Porque é que a Euribor a 12 meses às vezes desce antes de o BCE cortar as taxas?',
                category: 'Como funciona',
                level: 'Essencial',
                shortAnswer:
                  'Porque a Euribor a 12 meses reflete a média esperada das taxas do BCE ao longo dos próximos 12 meses, e não apenas a taxa de hoje.',
                detailedExplanation:
                  'Imagina que a taxa de depósito do BCE está em 3,50% hoje, mas os dados de inflação arrefecem e o mercado passa a esperar 4 cortes de 0,25% durante o próximo ano (levando a taxa para 2,50%).\n• Um banco que empresta dinheiro a 12 meses hoje compara essa taxa com a média que receberia renovando empréstimos diários no BCE durante 12 meses.\n• Essa média esperada fica próxima de ~3,00% — logo a Euribor 12M cai imediatamente para ~3,00%, antecipando os cortes futuros.',
                formulaOrRule: {
                  label: 'Intuição de Pricing da Euribor',
                  expression: 'Euribor(T) ≈ Média Esperada(€STR durante T) + Prémio de Risco Bancário',
                  interpretation: 'O mercado precifica expectativas em tempo real; a reunião do BCE apenas confirma ou surpreende o que já estava nos preços.',
                },
                realWorldCase: {
                  title: 'Inversão da Euribor em 2024',
                  summary:
                    'No início de 2024, com a taxa de depósito do BCE ainda no pico de 4,00%, a Euribor a 12 meses já negociava perto de 3,60% porque os mercados descontavam cortes a partir de junho.',
                },
                followUpQuestionIds: ['q-inverted-yield-curve', 'q-tan-taeg-mtic'],
              },
              {
                id: 'q-why-25bps-steps',
                question: 'O que são "pontos base" (bps) e porque sobem os bancos centrais de 25 em 25 bps?',
                category: 'Números & Fórmula',
                level: 'Essencial',
                shortAnswer:
                  '1 ponto base (1 bp) equivale a 0,01% (um centésimo de ponto percentual). Subidas de 25 bps permitem calibrar a economia sem provocar choques abruptos nos mercados.',
                detailedExplanation:
                  'Nos mercados financeiros, falar em "a taxa subiu 1%" é ambíguo (passou de 2% para 3% ou de 2% para 2,02%?).\n• Usar **pontos base (bps)** elimina qualquer ambiguidade: de 2,00% para 2,25% é sempre **+25 bps**.\n• 100 bps = 1,00 ponto percentual.\n• Passos graduais de 25 bps dão tempo aos bancos, empresas e mercados de obrigações para absorver o impacto; saltos de 50 ou 75 bps reservam-se para emergências inflacionistas (como em 2022).',
                formulaOrRule: {
                  label: 'Conversão Rápida',
                  expression: '1 bp = 0,01%   |   25 bps = 0,25%   |   100 bps = 1,00%',
                  interpretation: 'Usado universalmente para taxas diretoras, spreads bancários, yields soberanas e comissões de ETFs.',
                },
              },
            ],
          },
          {
            id: 'cb-qe-qt-balance-sheet',
            code: 'CB-02',
            title: 'QE, QT e o Balanço do Banco Central',
            subtitle: 'Política monetária não convencional: quando a taxa de juro não chega',
            level: 'Intermédio',
            plainPortuguese:
              'Quando as taxas já estão próximas de zero, o banco central compra obrigações no mercado (QE) para baixar juros de longo prazo e injetar liquidez; quando retira esse estímulo deixando-as vencer ou vendendo-as, chama-se QT.',
            executiveSummary:
              'O **Quantitative Easing (QE)** expande o balanço do banco central: no Ativo entram obrigações soberanas e corporativas compradas no mercado secundário; no Passivo são criadas reservas bancárias eletrónicas. O **Quantitative Tightening (QT)** inverte o processo, drenando excesso de liquidez do sistema financeiro e pressionando os juros de longo prazo em alta.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Limite das taxas de curto prazo',
                detail: 'Em crises severas (2008, 2012, 2020), cortar a taxa diretora para 0% pode não bastar para reanimar o crédito e os mercados.',
              },
              {
                step: '02',
                title: 'Compra de ativos (QE)',
                detail: 'O banco central compra obrigações do Estado (a 5, 10, 30 anos) a bancos e fundos no mercado secundário, pagando com reservas criadas eletronicamente.',
              },
              {
                step: '03',
                title: 'Efeito de carteira & compressão de yields',
                detail: 'A procura massiva sobe o preço das obrigações e baixa as suas yields de longo prazo, empurrando investidores para ações e crédito empresarial.',
              },
              {
                step: '04',
                title: 'Normalização (QT)',
                detail: 'Quando a inflação regressa, o banco central deixa de reinvestir as obrigações que vencem, reduzindo gradualmente o excesso de reservas no sistema.',
              },
            ],
            numericalExample: {
              title: 'Movimento contabilístico de uma compra QE de €100M',
              scenario: 'O BCE compra €100M em Obrigações do Tesouro a um fundo de pensões através de um banco comercial.',
              rows: [
                { label: 'Ativo do BCE', value: '+€100M Obrigações', highlight: 'accent' },
                { label: 'Passivo do BCE', value: '+€100M Reservas do Banco', highlight: 'accent' },
                { label: 'Ativo do Banco Comercial', value: '+€100M Reservas no BCE' },
                { label: 'Passivo do Banco Comercial', value: '+€100M Depósito do Fundo', highlight: 'positive' },
              ],
              takeaway:
                'QE não é "imprimir notas para dar ao governo": é uma troca de ativos (obrigações ilíquidas/longas por reservas/depósitos líquidos) que baixa yields e aumenta liquidez.',
            },
            watchOutFor: {
              title: 'Achar que QE é "dinheiro grátis" sem efeitos colaterais',
              contrastWith: 'Financiamento Monetário vs Mercado Secundário',
              explanation:
                'Na Zona Euro, o BCE está legalmente proibido de comprar dívida diretamente aos Estados no mercado primário. Compra apenas no mercado secundário — mas um QE prolongado inflaciona preços de ativos (ações, imobiliário) e gera perdas contabilísticas no banco central quando os juros sobem.',
            },
            keyTerms: ['QE', 'QT', 'APP / PEPP', 'Reservas Bancárias', 'Balanço do BCE'],
            relatedTopicIds: ['cb-money-creation-aggregates', 'cm-bonds-yield-price', 'rk-liquidity-lcr'],
            deepQuestions: [
              {
                id: 'q-can-central-bank-lose-money',
                question: 'Um banco central pode ter prejuízos? O que acontece se tiver capital negativo?',
                category: 'Crise & Risco',
                level: 'Avançado',
                shortAnswer:
                  'Sim! Quando as taxas sobem depressa, o banco central paga juros altos sobre as reservas dos bancos (Passivo) enquanto recebe cupões baixos nas obrigações antigas de QE (Ativo).',
                detailedExplanation:
                  'Em 2023–2024, o BCE, o Bundesbank e a Fed registaram prejuízos contabilísticos históricos.\n• **Causa**: Durante o QE compraram obrigações a render 0%–1%; depois subiram a taxa de depósito para 4%, passando a pagar 4% aos bancos comerciais sobre biliões em reservas.\n• **Consequência**: Ao contrário de um banco comercial, um banco central não "fale" na moeda que emite — regista o prejuízo para compensar com lucros futuros, deixando temporariamente de transferir dividendos ao Tesouro do Estado.',
                realWorldCase: {
                  title: 'Prejuízo do BCE em 2023–2024',
                  summary:
                    'O BCE reportou prejuízos após libertar provisões financeiras acumuladas, sem qualquer impacto na sua capacidade operacional de conduzir política monetária.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'cb-money-liquidity',
        code: 'CB.2',
        title: 'Emissão de Moeda, Reservas & Prestamista de Última Instância',
        tagline: 'Quem cria realmente o dinheiro na economia e o papel do banco central como rede de segurança.',
        actors: ['Banco Central', 'Bancos Comerciais', 'Tesouro Nacional', 'Famílias & Empresas'],
        topics: [
          {
            id: 'cb-money-creation-aggregates',
            code: 'CB-03',
            title: 'Base Monetária (M0) vs Moeda Bancária (M1/M2/M3)',
            subtitle: 'O segredo mais mal compreendido da banca moderna: como nasce o dinheiro',
            level: 'Essencial',
            plainPortuguese:
              'Apenas uma pequena fração do dinheiro existe em notas físicas ou reservas no banco central (M0); mais de 85% do dinheiro em circulação nasce eletronicamente quando bancos comerciais concedem crédito.',
            executiveSummary:
              'Os agregados monetários medem a liquidez por camadas: **M0** (notas, moedas e reservas bancárias no banco central — o único dinheiro criado diretamente pelo banco central), **M1** (notas + depósitos à ordem), **M2** (M1 + depósitos a prazo até 2 anos) e **M3** (M2 + acordos de recompra/repos e fundos de mercado monetário). Na prática moderna, **os empréstimos criam depósitos**, e não o contrário — sendo limitados pela procura solvente, requisitos de capital (Basileia) e taxa de juro do banco central.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Banco aprova crédito de €100.000',
                detail: 'Após avaliar risco de crédito (scoring, taxa de esforço, garantia), o banco assina o contrato.',
              },
              {
                step: '02',
                title: 'Expansão simultânea do balanço',
                detail: 'O banco regista +€100.000 no Ativo (Empréstimo a receber) e credita +€100.000 no Passivo (Depósito à ordem do cliente). Nasceu dinheiro novo em M1!',
              },
              {
                step: '03',
                title: 'Quando o cliente paga a outro banco',
                detail: 'O banco precisa de transferir €100.000 de **reservas (M0)** via TARGET2 para o banco do vendedor — daí a necessidade de liquidez e financiamento.',
              },
              {
                step: '04',
                title: 'Amortização destrói moeda',
                detail: 'Cada vez que o cliente amortiza capital do empréstimo, o depósito desaparece contra a redução do empréstimo: moeda bancária é destruída.',
              },
            ],
            numericalExample: {
              title: 'Anatomia simplificada da Massa Monetária na Zona Euro',
              scenario: 'Proporção ilustrativa entre moeda do banco central e moeda comercial.',
              rows: [
                { label: 'Notas e Moedas em circulação', value: '≈ €1,5 Biliões', note: 'Moeda física do BCE' },
                { label: 'Reservas Bancárias no BCE', value: '≈ €3,0 Biliões', note: 'Dinheiro interbancário (só bancos têm conta)' },
                { label: 'M1 (Notas + Depósitos à Ordem)', value: '≈ €10,5 Biliões', highlight: 'accent' },
                { label: 'M3 (Massa Monetária Alargada)', value: '≈ €16,5 Biliões', highlight: 'positive', note: '>85% é passivo de bancos comerciais' },
              ],
              takeaway:
                'Quando depositas o ordenado no banco, não tens "notas guardadas num cofre com o teu nome" — tens um direito de crédito (passivo do banco) conversível ao par em notas ou transferências.',
            },
            watchOutFor: {
              title: 'Mito do "Multiplicador de Depósitos Mecânico"',
              contrastWith: 'Teoria antiga de manuais vs Banca real',
              explanation:
                'Os manuais antigos ensinavam que um banco precisa primeiro de receber depósitos para depois emprestar. O Banco de Inglaterra (2014) e o Bundesbank clarificaram: os bancos criam depósitos ao emprestar; o verdadeiro travão é a rentabilidade, o capital regulatório (CET1) e a liquidez.',
            },
            keyTerms: ['M0 / Base Monetária', 'M1 / M2 / M3', 'Criação Endógena de Moeda', 'Lender of Last Resort', 'Repo'],
            relatedTopicIds: ['bk-balance-sheet', 'rk-cet1-basel', 'pay-sepa-tips'],
            deepQuestions: [
              {
                id: 'q-why-banks-need-deposits-if-they-create-money',
                question: 'Se os bancos criam dinheiro ao conceder crédito, porque é que lutam tanto para captar depósitos?',
                category: 'Como funciona',
                level: 'Intermédio',
                shortAnswer:
                  'Porque assim que o cliente gasta o empréstimo noutra conta, o banco tem de entregar reservas reais (M0) ao outro banco. Captar depósitos estáveis é a forma mais barata de reter reservas e cumprir rácios de liquidez (LCR/NSFR).',
                detailedExplanation:
                  'Imagina o Banco A empresta €200.000 à Ana para comprar uma casa ao Bruno (cliente do Banco B).\n• No segundo 1, o Banco A cria um depósito de €200.000 na conta da Ana.\n• No segundo 2, na escritura, os €200.000 saem para o Banco B: o Banco A perde €200.000 de **reservas no BCE**.\n• Se o Banco A não tiver depósitos estáveis de outros clientes, terá de pedir emprestado no mercado interbancário ou emitir obrigações (muito mais caro!) para repor reservas.',
                followUpQuestionIds: ['q-liquidity-vs-solvency', 'q-what-is-repo-market'],
              },
              {
                id: 'q-what-is-repo-market',
                question: 'O que é o mercado Repo e porque dizem que é a "canalização invisível" das finanças?',
                category: 'Como funciona',
                level: 'Avançado',
                shortAnswer:
                  'Um Repo (Repurchase Agreement) é um empréstimo de curtíssimo prazo (normalmente 1 dia) garantido por obrigações seguras (como dívida pública) com compromisso de recompra no dia seguinte.',
                detailedExplanation:
                  'Todos os dias, biliões de euros e dólares rodam no mercado Repo entre bancos, fundos de mercado monetário e bancos centrais.\n• **Mecânica**: O Banco A precisa de €50M por 24 horas. Vende €51M em Obrigações do Tesouro ao Fundo B (com um desconto de segurança chamado *haircut*) e compromete-se a recomprá-las amanhã por €50M + 1 dia de juro.\n• **Porque é vital**: Se o mercado Repo congela (como em 2008 ou setembro de 2019 nos EUA), os bancos ficam sem liquidez imediata e o banco central tem de intervir em horas.',
                formulaOrRule: {
                  label: 'Estrutura de um Repo',
                  expression: 'Dia 0: Cash → Tomador | Colateral (com haircut) → Financiador\nDia 1: Cash + Juro Repo → Financiador | Colateral devolvido',
                  interpretation: 'É o instrumento base tanto da tesouraria privada como das operações de liquidez do BCE e da Fed.',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================================
  // PILLAR II — BANCA COMERCIAL & CORE BANCÁRIO
  // ============================================================================
  {
    id: 'commercial-banking',
    roman: 'II',
    code: 'BK',
    name: 'Banca Comercial & Core Bancário',
    shortName: 'Banca Comercial',
    tagline: 'A máquina de intermediação financeira: transforma depósitos de curto prazo em crédito de longo prazo e gere contas do dia-a-dia.',
    roleInSystem:
      'Os bancos comerciais ligam quem tem excesso de poupança (depositantes) a quem precisa de financiamento (famílias e empresas). O seu balanço é o espelho inverso do nosso: o teu depósito é um PASSIVO do banco, e o teu empréstimo é um ATIVO do banco.',
    accentHex: '#1B4965',
    surfaceTint: '#EDF4F8',
    anchorMetric: {
      label: 'Margem Financeira (NIM)',
      value: '1,8%–3,2%',
      context: 'Diferencial típico entre juros recebidos e pagos (Europa)',
    },
    connectedPillarIds: [
      { targetId: 'central-banking', flowLabel: 'Detém reservas no BCE e segue a taxa diretora' },
      { targetId: 'payments-clearing', flowLabel: 'Executa transferências, cartões e débitos dos clientes' },
      { targetId: 'risk-regulation', flowLabel: 'Cumpre Basileia (CET1, LCR), IFRS 9 e Fundo de Garantia' },
      { targetId: 'capital-markets', flowLabel: 'Emite obrigações (covered bonds, sénior) e compra dívida pública' },
    ],
    subAreas: [
      {
        id: 'bk-business-model',
        code: 'BK.1',
        title: 'Balanço Bancário & Modelo de Rentabilidade',
        tagline: 'Como um banco ganha dinheiro, o que tem no Ativo/Passivo e porque a maturidade importa tanto.',
        actors: ['Depositantes', 'Mutuários (Famílias/PMEs)', 'Tesouraria / ALM', 'Acionistas'],
        topics: [
          {
            id: 'bk-balance-sheet',
            code: 'BK-01',
            title: 'Anatomia do Balanço Bancário & Transformação de Maturidades',
            subtitle: 'Porque o balanço de um banco funciona ao contrário de uma empresa normal',
            level: 'Essencial',
            plainPortuguese:
              'Um banco financia-se com dinheiro que podes levantar amanhã (depósitos à ordem) para emprestar a 20 ou 30 anos (crédito habitação). Essa ponte no tempo chama-se transformação de maturidades — é útil para a economia, mas cria fragilidade estrutural.',
            executiveSummary:
              'No balanço bancário, o **Ativo** concentra empréstimos a clientes, obrigações soberanas e reservas no banco central. O **Passivo** é dominado por depósitos (frequentemente 70%–80% do balanço) e dívida emitida. Os **Capitais Próprios (Equity)** representam tipicamente apenas 6% a 10% do ativo total — o que significa que bancos operam com alavancagem natural de 10x a 15x.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Captação no Passivo (Funding)',
                detail: 'Depósitos à ordem, depósitos a prazo, obrigações hipotecárias (covered bonds) e financiamento interbancário.',
              },
              {
                step: '02',
                title: 'Alocação no Ativo (Crédito & Tesouraria)',
                detail: 'Empréstimos habitação, crédito a empresas, crédito consumo, carteira de obrigações líquidas (HQLA) e reservas no BCE.',
              },
              {
                step: '03',
                title: 'Gestão ALM (Asset-Liability Management)',
                detail: 'A tesouraria gere o desfasamento entre prazos e taxas fixas vs variáveis usando derivativos (swaps de taxa de juro) para evitar riscos fatais.',
              },
              {
                step: '04',
                title: 'Almofada de Capital Próprio',
                detail: 'Qualquer crédito malparado reduz o Ativo; como os depósitos não diminuem, o prejuízo come diretamente os Capitais Próprios.',
              },
            ],
            numericalExample: {
              title: 'Balanço Simplificado de um Banco Comercial (€100 Mil Milhões)',
              scenario: 'Estrutura típica de um banco de retalho europeu com alavancagem de ~12,5x.',
              rows: [
                { label: 'ATIVO: Empréstimos a Clientes', value: '€68B (68%)', note: 'Habitação + Empresas' },
                { label: 'ATIVO: Obrigações & Reservas BCE', value: '€26B (26%)', note: 'Colchão de liquidez' },
                { label: 'ATIVO: Outros Ativos', value: '€6B (6%)' },
                { label: 'PASSIVO: Depósitos de Clientes', value: '€76B (76%)', highlight: 'accent' },
                { label: 'PASSIVO: Dívida Emitida & Mercado', value: '€16B (16%)' },
                { label: 'CAPITAIS PRÓPRIOS (Equity)', value: '€8B (8%)', highlight: 'positive', note: 'Absorve primeiras perdas' },
              ],
              takeaway:
                'Com apenas 8% de capital próprio, uma perda de 8% nos ativos wipe-out 100% dos acionistas. É por isso que os bancos são o setor mais regulado da economia.',
            },
            watchOutFor: {
              title: 'Confundir "O banco tem €100B em depósitos" com "O banco tem €100B em caixa"',
              contrastWith: 'Depósitos (Passivo) vs Reservas/Caixa (Ativo)',
              explanation:
                'Depósitos são o que o banco DEVE aos clientes, não dinheiro parado no cofre. A maior parte está emprestada em casas e fábricas — por isso nenhum banco sobrevive sozinho se 50% dos depositantes levantarem tudo no mesmo dia.',
            },
            keyTerms: ['Transformação de Maturidades', 'ALM', 'Alavancagem', 'Passivo', 'Loan-to-Deposit (LTD)'],
            relatedTopicIds: ['bk-nim-profitability', 'rk-liquidity-lcr', 'rk-cet1-basel'],
            deepQuestions: [
              {
                id: 'q-why-banks-leveraged',
                question: 'Porque é que os bancos têm apenas ~8% de capital próprio enquanto uma empresa tecnológica tem 50%+?',
                category: 'Diferença',
                level: 'Intermédio',
                shortAnswer:
                  'Porque os depósitos dos clientes são a "matéria-prima" operacional do banco (contam como passivo) e a margem por euro emprestado (ROA ≈ 1%) exige alavancagem para gerar retorno competitivo aos acionistas (ROE ≈ 10%–14%).',
                detailedExplanation:
                  'Um banco de retalho ganha cerca de 1% de lucro líquido sobre o total de ativos (**ROA ≈ 1%**).\n• Se operasse sem alavancagem (100% capital próprio), o retorno para o acionista seria apenas 1% ao ano — ninguém investiria em bancos (renderia menos que dívida do Estado!).\n• Com 12x de alavancagem (8% capital), 1% de ROA transforma-se em **~12% de ROE**.\n• O regulador (Basileia) existe exatamente para travar a tentação de alavancar 30x–40x (como aconteceu antes de 2008).',
                formulaOrRule: {
                  label: 'Identidade de Alavancagem Bancária',
                  expression: 'ROE = ROA × (Ativo Total / Capital Próprio)',
                  interpretation: '1,0% ROA × 12,5 Alavancagem = 12,5% ROE. Mais capital torna o banco mais seguro, mas reduz o ROE.',
                },
              },
            ],
          },
          {
            id: 'bk-nim-profitability',
            code: 'BK-02',
            title: 'Margem Financeira (NIM), Comissões & Eficiência',
            subtitle: 'As duas grandes fontes de receita de um banco e o famoso Cost-to-Income',
            level: 'Essencial',
            plainPortuguese:
              'Um banco ganha dinheiro de duas formas principais: a diferença entre os juros que cobra nos empréstimos e os juros que paga nos depósitos (Margem Financeira / NIM), mais as comissões de serviços (cartões, fundos, transferências, seguros).',
            executiveSummary:
              'A demonstração de resultados bancária mede-se por indicadores próprios: **Produto Bancário** (Margem Financeira + Comissões Líquidas + Resultados de Trading), **Cost-to-Income Ratio** (custos operacionais / produto bancário — quanto mais baixo, mais eficiente), **Custo do Risco** (provisões para crédito malparado em bps) e **ROE / ROTE** (Retorno sobre Capital Tangível).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Receita de Juros (Ativo)',
                detail: 'Juros cobrados sobre crédito habitação, PMEs, cartões e cupões da carteira de obrigações.',
              },
              {
                step: '02',
                title: 'Custo do Funding (Passivo)',
                detail: 'Juros pagos aos depositantes (deposit beta!) e cupões pagos nas obrigações emitidas pelo banco.',
              },
              {
                step: '03',
                title: 'Comissões & Cross-Selling',
                detail: 'Manutenção de conta, intermediação de seguros (bancassurance), gestão de fundos, câmbios e comissões de cartões.',
              },
              {
                step: '04',
                title: 'Custos Operacionais + Provisões = Lucro Líquido',
                detail: 'Deduzem-se salários, IT/Core Banking, agências e imparidades para créditos duvidosos (custo do risco).',
              },
            ],
            numericalExample: {
              title: 'Porque os bancos europeus tiveram lucros recorde em 2023–2024',
              scenario: 'Efeito do "Deposit Beta" assimétrico quando a Euribor saltou de 0% para 4%.',
              rows: [
                { label: 'Taxa média cobrada em Crédito (repricing rápido)', value: '4,60%', highlight: 'positive' },
                { label: 'Taxa média paga em Depósitos (deposit beta lento)', value: '1,40%', highlight: 'accent' },
                { label: 'Spread Comercial / NIM Implícito', value: '+3,20%', highlight: 'positive' },
                { label: 'Cost-to-Income de referência (eficiente)', value: '38%–45%', note: 'Abaixo de 50% é excelente' },
              ],
              takeaway:
                'Quando as taxas sobem de zero, os créditos de taxa variável reajustam imediatamente enquanto muitos depósitos à ordem continuam a pagar 0% — expandindo drasticamente a Margem Financeira.',
            },
            watchOutFor: {
              title: 'Esquecer o "Custo do Risco" no ciclo económico',
              contrastWith: 'Margem Financeira Hoje vs Malparado Amanhã',
              explanation:
                'Emprestar a taxas altíssimas parece ótimo no ano 1, mas se as taxas sufocarem famílias e empresas no ano 2, o crédito entra em incumprimento (NPL) e as provisões apagam anos de lucro.',
            },
            keyTerms: ['NIM', 'Deposit Beta', 'Cost-to-Income', 'Custo do Risco', 'ROTE'],
            relatedTopicIds: ['bk-balance-sheet', 'bk-credit-tan-taeg', 'rk-credit-npl-ifrs9'],
            deepQuestions: [
              {
                id: 'q-deposit-beta',
                question: 'O que é o "Deposit Beta" e porque os bancos em Portugal pagaram menos pelos depósitos que a Euribor?',
                category: 'Como funciona',
                level: 'Intermédio',
                shortAnswer:
                  'Deposit Beta é a percentagem de uma subida das taxas diretoras que os bancos efetivamente repassam para os juros dos depósitos. Se há excesso de liquidez no sistema bancário, os bancos não precisam de pagar caro para atrair depósitos.',
                detailedExplanation:
                  'Imagina o BCE sobe as taxas em +400 bps (de 0% para 4%), mas a taxa média dos depósitos a prazo sobe apenas +160 bps (para 1,6%).\n• O **Deposit Beta** é `160 / 400 = 40%`.\n• Em países onde os bancos já têm muitos mais depósitos do que crédito (rácio Loan-to-Deposit abaixo de 85%, como em Portugal), a concorrência por depósitos é menor — e o banco prefere manter margem a entrar numa guerra de taxas.',
                formulaOrRule: {
                  label: 'Fórmula do Deposit Beta',
                  expression: 'Deposit Beta = Δ Taxa Média de Depósitos / Δ Taxa Diretora BCE',
                  interpretation: 'Beta baixo favorece a margem do banco (e penaliza o aforrador); beta alto aperta a margem do banco.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'bk-credit-retail',
        code: 'BK.2',
        title: 'Crédito, Taxas & Proteção de Depósitos',
        tagline: 'Descodificar propostas bancárias (TAN, TAEG, MTIC, LTV, DSTI) e a segurança do teu dinheiro.',
        actors: ['Clientes Particulares', 'PMEs & Corporates', 'Banco de Portugal', 'Fundo de Garantia de Depósitos'],
        topics: [
          {
            id: 'bk-credit-tan-taeg',
            code: 'BK-03',
            title: 'TAN, TAEG, MTIC, LTV e Taxa de Esforço (DSTI)',
            subtitle: 'Os 5 números que realmente importam em qualquer crédito',
            level: 'Essencial',
            plainPortuguese:
              'A TAN é só o juro puro (Euribor + Spread); a TAEG inclui TUDO (comissões, seguros obrigatórios e impostos) e é a única taxa válida para comparar dois bancos; o MTIC é o total absoluto em euros que vais devolver no fim.',
            executiveSummary:
              'Na concessão de crédito (especialmente habitação na UE / Diretiva Crédito Hipotecário), os supervisores impõem transparência pré-contratual (FINE) e limites macroprudenciais: **LTV** (Loan-to-Value — percentagem financiada do valor do imóvel, tipicamente ≤85%–90% em Portugal) e **DSTI** (Debt Service-to-Income — taxa de esforço máxima, geralmente ≤50% já testada com choque de taxa de juro).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Taxa Indexante + Spread = TAN',
                detail: 'Em taxa variável, soma-se a Euribor (ex: 6M) ao Spread (margem do banco). Em taxa fixa, usa-se a taxa Swap de mercado do prazo + Spread.',
              },
              {
                step: '02',
                title: 'Adicionar custos acessórios → TAEG',
                detail: 'Comissões de dossier, avaliação, manutenção de conta, imposto de selo e seguros de vida/multirriscos elevam a taxa efetiva global.',
              },
              {
                step: '03',
                title: 'Cálculo do MTIC',
                detail: 'Montante Total Imputado ao Consumidor: soma do capital emprestado + todos os juros + todas as comissões e seguros até ao último mês.',
              },
              {
                step: '04',
                title: 'Aprovação de Risco (LTV & DSTI)',
                detail: 'O banco valida capacidade de pagamento (rendimento líquido vs prestações totais no Mapa de Responsabilidades do Banco de Portugal) e valor da garantia.',
              },
            ],
            numericalExample: {
              title: 'Armadilha clássica: Spread mais baixo, mas crédito mais caro!',
              scenario: 'Comparação de duas propostas para €200.000 a 30 anos (Euribor 3,00%).',
              rows: [
                { label: 'Banco A: Spread 0,70% + Seguros caros no banco', value: 'TAN 3,70% | TAEG 4,95%', note: 'MTIC: €374.000', highlight: 'negative' },
                { label: 'Banco B: Spread 0,85% + Seguros livres fora', value: 'TAN 3,85% | TAEG 4,45%', note: 'MTIC: €352.000', highlight: 'positive' },
                { label: 'Poupança real ao escolher pela TAEG/MTIC', value: '€22.000 poupados', highlight: 'accent' },
              ],
              takeaway:
                'Nunca compares propostas olhando apenas para o Spread! Um spread 0,15% mais baixo com seguros inflacionados dentro do banco pode custar dezenas de milhares de euros extra.',
            },
            watchOutFor: {
              title: 'Confundir Tabela de Amortização Francesa (juros no início)',
              contrastWith: 'Prestação Constante vs Juros Pagos nos Primeiros Anos',
              explanation:
                'No sistema francês (prestações constantes), nos primeiros anos pagas sobretudo juros e amortizas pouco capital porque o juro incide sobre quase 100% da dívida inicial. Amortizações antecipadas nos primeiros anos têm impacto gigantesco.',
            },
            keyTerms: ['TAN', 'TAEG', 'MTIC', 'FINE', 'LTV', 'DSTI', 'Sistema Francês'],
            relatedTopicIds: ['cb-policy-rates-euribor', 'bk-nim-profitability', 'cm-derivatives-swaps'],
            deepQuestions: [
              {
                id: 'q-tan-taeg-mtic',
                question: 'Porque é que uma taxa mista (ex: fixa 2 ou 5 anos) depende da taxa Swap e não da Euribor?',
                category: 'Como funciona',
                level: 'Intermédio',
                shortAnswer:
                  'Porque para o banco te garantir uma taxa fixa durante 5 anos sem perder dinheiro se os juros dispararem, o banco faz um Swap de taxa de juro a 5 anos no mercado interbancário.',
                detailedExplanation:
                  'Quando escolhes taxa fixa a 5 anos, o banco continua a financiar-se com depósitos de curto prazo (taxa variável).\n• Para eliminar esse risco de descasamento (ALM), o banco contrata um **Interest Rate Swap (IRS 5Y)** no mercado grossista.\n• Por isso, quando o mercado antecipa descidas futuras de juros, a taxa Swap a 5 anos cai — permitindo aos bancos oferecer taxas fixas/mistas mais baratas que a Euribor atual!',
                followUpQuestionIds: ['q-how-interest-rate-swap-works', 'q-euribor-falls-before-ecb'],
              },
              {
                id: 'q-deposit-guarantee-100k',
                question: 'O Fundo de Garantia de Depósitos (€100.000) é por conta, por banco ou por titular?',
                category: 'Crise & Risco',
                level: 'Essencial',
                shortAnswer:
                  'É de até €100.000 por titular E por instituição bancária (na União Europeia). Uma conta conjunta de 2 titulares num banco está protegida até €200.000.',
                detailedExplanation:
                  'Regras essenciais do Fundo de Garantia de Depósitos (FGD) na União Europeia:\n• **Limite**: €100.000 por depositante, por banco autorizado (não por conta — se tiveres 3 contas no mesmo banco, somam-se todas).\n• **Contas conjuntas**: 2 titulares = até €200.000 (presume-se partes iguais).\n• **O que NÃO cobre**: Ações, ETFs, obrigações, fundos de investimento ou seguros financeiros (esses têm regime separado de segregação de ativos e Sistema de Indemnização aos Investidores até €25.000 em Portugal em caso de fraude/falha de custódia).',
                realWorldCase: {
                  title: 'Proteção de Ativos Segregados em Corretoras',
                  summary:
                    'Se comprares ações ou ETFs através de um banco ou corretora regulada na UE e esta falir, os títulos estão segregados do balanço do banco — continuam a ser legalmente teus e são transferidos para outra instituição.',
                },
              },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================================
  // PILLAR III — MERCADOS FINANCEIROS & INSTRUMENTOS
  // ============================================================================
  {
    id: 'capital-markets',
    roman: 'III',
    code: 'MK',
    name: 'Mercados Financeiros & Instrumentos',
    shortName: 'Mercados & Ativos',
    tagline: 'Onde capital encontra risco e retorno: obrigações, ações, divisas, ETFs e derivados negociados globalmente.',
    roleInSystem:
      'Os mercados financeiros permitem a Estados e empresas captar financiamento diretamente junto de investidores (sem depender apenas de empréstimos bancários) e permitem a investidores alocar poupança, descobrir preços em tempo real e transferir riscos.',
    accentHex: '#7A541C',
    surfaceTint: '#FAF5EC',
    anchorMetric: {
      label: 'Mercado Global Obrigações',
      value: '>$135T',
      context: 'Maior que o mercado global de ações (~$115T)',
    },
    connectedPillarIds: [
      { targetId: 'central-banking', flowLabel: 'Reage instantaneamente às taxas diretoras e yields de referência' },
      { targetId: 'investment-asset', flowLabel: 'Alimentado por IPOs, emissões primárias, fundos e market makers' },
      { targetId: 'payments-clearing', flowLabel: 'Ordens executadas em bolsa liquidam via CCP e CSD (T+1/T+2)' },
      { targetId: 'risk-regulation', flowLabel: 'Regulado por MiFID II / CMVM / ESMA e limites de risco de mercado' },
    ],
    subAreas: [
      {
        id: 'mk-fixed-income',
        code: 'MK.1',
        title: 'Renda Fixa, Obrigações & Curva de Juros',
        tagline: 'O coração silencioso das finanças mundiais: como funcionam dívida soberana, yields e spreads.',
        actors: ['Tesouros Nacionais (IGCP, US Treasury)', 'Empresas Emissoras', 'Fundos de Pensões & Seguradoras', 'Agências de Rating'],
        topics: [
          {
            id: 'cm-bonds-yield-price',
            code: 'MK-01',
            title: 'Obrigações, Cupão, Yield (YTM) e a Relação Inversa',
            subtitle: 'Porque as obrigações "seguras" podem perder 20% quando as taxas sobem',
            level: 'Essencial',
            plainPortuguese:
              'Uma obrigação é um empréstimo fatiado em títulos negociáveis: recebes juros periódicos (cupão) e o capital no vencimento. Se os juros no mercado sobem depois de a comprares, a tua obrigação antiga com cupão baixo passa a valer MENOS se a quiseres vender antes do prazo.',
            executiveSummary:
              'O preço de mercado de uma obrigação é o valor atual dos seus fluxos de caixa futuros descontados à **Yield to Maturity (YTM)** de mercado. A sensibilidade do preço a variações na taxa de juro chama-se **Duration** (expressa aproximadamente em anos): uma obrigação com duration de 8 anos cai cerca de ~8% por cada subida de +100 bps (+1%) na yield de mercado.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Emissão ao Par (€1.000)',
                detail: 'O Estado emite uma obrigação a 10 anos com valor nominal €1.000 e cupão fixo de 3% (€30/ano).',
              },
              {
                step: '02',
                title: 'Taxas de mercado mudam',
                detail: 'No ano seguinte, a inflação sobe e novas obrigações iguais passam a pagar 4% (€40/ano).',
              },
              {
                step: '03',
                title: 'Ajuste automático do preço secundário',
                detail: 'Ninguém te paga €1.000 por uma obrigação que só dá €30/ano quando as novas dão €40. O preço desce (ex: para ~€925) até que o retorno total (cupão + ganho até €1.000) iguale 4%!',
              },
              {
                step: '04',
                title: 'Vencimento (Pull to Par)',
                detail: 'Se não houver incumprimento (default) e mantiveres até ao vencimento, recebes exatamente os €1.000 nominais.',
              },
            ],
            numericalExample: {
              title: 'Regra da Duration numa Obrigação Soberana a 10 Anos',
              scenario: 'Obrigação de €1.000 com cupão 3,00% e Duration Modificada ≈ 8,2 anos.',
              rows: [
                { label: 'Yield de mercado = 3,00% (emissão)', value: 'Preço = €1.000 (100%)', note: 'Ao par' },
                { label: 'Yield sobe para 4,00% (+100 bps)', value: 'Preço ≈ €919 (-8,1%)', highlight: 'negative', note: 'Desconto no secundário' },
                { label: 'Yield desce para 2,00% (-100 bps)', value: 'Preço ≈ €1.089 (+8,9%)', highlight: 'positive', note: 'Prémio no secundário' },
                { label: 'Se mantiveres até ao vencimento (sem default)', value: 'Reembolso = €1.000', highlight: 'accent' },
              ],
              takeaway:
                'Preço e Yield movem-se sempre em direções opostas (como uma balança). Quanto mais longo o prazo da obrigação, maior a sua Duration e maior a volatilidade do seu preço.',
            },
            watchOutFor: {
              title: 'Achar que "Renda Fixa" não perde valor',
              contrastWith: 'Cupão Fixo vs Valor de Mercado Diário',
              explanation:
                '"Fixa" refere-se aos fluxos contratuais (cupão e reembolso) se não houver default — NÃO significa que o preço no ecrã não oscile! Em 2022, fundos de obrigações a 20+ anos caíram mais de 30% devido à subida violenta das taxas.',
            },
            keyTerms: ['Cupão', 'Yield (YTM)', 'Duration', 'Valor Nominal (Par)', 'Investment Grade vs High Yield'],
            relatedTopicIds: ['cm-yield-curve', 'rk-liquidity-lcr', 'cb-qe-qt-balance-sheet'],
            deepQuestions: [
              {
                id: 'q-bond-price-yield-inverse',
                question: 'Se mantiver uma obrigação até ao vencimento, o risco de subida de juros desaparece mesmo?',
                category: 'Crise & Risco',
                level: 'Intermédio',
                shortAnswer:
                  'Não perdes capital nominal (recebes os €1.000 se não houver default), mas sofres custo de oportunidade — e se fores um banco obrigado a vender antes do prazo (como o Silicon Valley Bank), a perda torna-se real imediatamente!',
                detailedExplanation:
                  'Há duas realidades diferentes:\n• **Investidor particular sem necessidade de liquidez**: Se compraste a 3% e a taxa foi para 5%, não perdes os €1.000 no vencimento, mas ficas preso a ganhar 3% durante anos enquanto o mercado paga 5% (e a inflação pode corroer o poder de compra real).\n• **Banco / Fundo com resgates**: Se os clientes levantam depósitos e o banco é forçado a vender obrigações classificadas como "Hold to Maturity" (HTM) a €850 quando as comprou a €1.000, a perda não realizada explode em prejuízo real e pode levar à insolvência em 48 horas.',
                realWorldCase: {
                  title: 'Colapso do Silicon Valley Bank (março 2023)',
                  summary:
                    'O SVB investiu dezenas de biliões de depósitos à ordem em obrigações do Tesouro dos EUA a 10 anos quando as yields estavam a ~1,5%. Quando a Fed subiu taxas para 5%, a carteira perdeu ~$15B em valor de mercado; assim que os clientes correram aos levantamentos, o banco faliu em 2 dias.',
                },
                followUpQuestionIds: ['q-liquidity-vs-solvency', 'q-inverted-yield-curve'],
              },
            ],
          },
          {
            id: 'cm-yield-curve',
            code: 'MK-02',
            title: 'Curva de Juros (Yield Curve) & Spread Soberano',
            subtitle: 'O termómetro mais observado por economistas para prever recessões e risco de países',
            level: 'Intermédio',
            plainPortuguese:
              'A curva de juros liga num gráfico a taxa de juro de dívida do mesmo Estado a vários prazos (3 meses, 2 anos, 10 anos, 30 anos). Normalmente inclina para cima; quando inverte (2 anos paga mais que 10 anos), sinaliza que o mercado espera abrandamento económico e futuros cortes de taxas.',
            executiveSummary:
              'A **Yield Curve** sintetiza expectativas de inflação, política monetária futura e prémio de prazo (*term premium*). Na Zona Euro, o benchmark sem risco é o **Bund alemão a 10 anos**; a diferença entre a yield de Portugal, Itália ou França e a Alemanha é o **Spread Soberano** (medido em bps), que reflete perceção de risco fiscal e liquidez.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Curva Normal (Ascendente)',
                detail: 'Emprestar a 10 anos exige juro mais alto do que a 2 anos devido à maior incerteza de inflação e crescimento no longo prazo.',
              },
              {
                step: '02',
                title: 'Curva Plana (Flat)',
                detail: 'O banco central subiu taxas de curto prazo, aproximando a ponta curta (2Y) da ponta longa (10Y).',
              },
              {
                step: '03',
                title: 'Curva Invertida (2Y > 10Y)',
                detail: 'O mercado acredita que as taxas atuais estão tão restritivas que vão travar a economia e forçar cortes nos próximos anos.',
              },
              {
                step: '04',
                title: 'Spread Soberano (ex: OT Portugal vs Bund)',
                detail: 'Compara países na mesma moeda: se Portugal 10Y rende 3,00% e Alemanha 10Y rende 2,35%, o spread soberano é +65 bps.',
              },
            ],
            numericalExample: {
              title: 'Leitura de Spreads Soberanos Europeus (10 Anos — Ilustrativo)',
              scenario: 'Todos emitem na mesma moeda (EUR), logo o diferencial reflete sobretudo risco de crédito fiscal e liquidez.',
              rows: [
                { label: 'Alemanha (Bund 10Y — Benchmark)', value: '2,35%', note: 'Rating AAA · Spread 0 bps', highlight: 'accent' },
                { label: 'Portugal (OT 10Y)', value: '2,95%', note: 'Spread +60 bps vs Bund', highlight: 'positive' },
                { label: 'Itália (BTP 10Y)', value: '3,65%', note: 'Spread +130 bps vs Bund', highlight: 'negative' },
                { label: 'Curva EUA: 2Y a 4,20% vs 10Y a 4,45%', value: '+25 bps (Normal)', note: '10Y − 2Y positivo' },
              ],
              takeaway:
                'Na crise das dívidas soberanas de 2011–2012, o spread de Portugal ultrapassou os 1.000 bps (10%+); hoje negocia perto de 50–70 bps devido à consolidação orçamental e suporte do BCE.',
            },
            watchOutFor: {
              title: 'Achar que a inversão da curva causa a recessão no dia seguinte',
              contrastWith: 'Sinal de Alerta vs Timing Exato',
              explanation:
                'Historicamente nos EUA, uma inversão 10Y−2Y precedeu quase todas as recessões — mas com um desfasamento variável de 6 a 24 meses, e muitas vezes a recessão só chega quando a curva volta a desinverter (steepening).',
            },
            keyTerms: ['Yield Curve', 'Bund', 'Spread Soberano', 'Inversão 10Y-2Y', 'Term Premium'],
            relatedTopicIds: ['cm-bonds-yield-price', 'cb-policy-rates-euribor', 'rk-credit-npl-ifrs9'],
            deepQuestions: [
              {
                id: 'q-inverted-yield-curve',
                question: 'Porque é que uma curva de juros invertida prejudica o modelo de negócio tradicional dos bancos?',
                category: 'Crise & Risco',
                level: 'Intermédio',
                shortAnswer:
                  'Porque os bancos financiam-se a curto prazo (ponta curta cara) e emprestam a longo prazo (ponta longa mais barata), comprimindo a margem sobre novos créditos.',
                detailedExplanation:
                  'Lembra-te da transformação de maturidades:\n• Numa curva normal, o banco paga taxas curtas baixas (ex: 1%) e empresta a 10 anos mais caro (ex: 4%) — margem saudável.\n• Numa curva invertida, as taxas curtas de mercado sobem acima das taxas longas, tornando o financiamento marginal caro e desencorajando o banco a expandir crédito novo — o que por si só arrefece a economia.',
              },
            ],
          },
        ],
      },
      {
        id: 'mk-equities-etfs-fx',
        code: 'MK.2',
        title: 'Ações, ETFs & Mercado Cambial (FX)',
        tagline: 'Propriedade de empresas, investimento indexado e o maior mercado líquido do planeta.',
        actors: ['Empresas Cotadas', 'Bolsas (Euronext, NYSE, Nasdaq)', 'Gestores de ETFs', 'Bancos de Câmbio (FX)'],
        topics: [
          {
            id: 'cm-equities-valuation',
            code: 'MK-03',
            title: 'Ações, Capitalização e Múltiplos (P/E vs EV/EBITDA)',
            subtitle: 'Como o mercado avalia quanto vale uma empresa em bolsa',
            level: 'Essencial',
            plainPortuguese:
              'Comprar uma ação é comprar uma fração real de propriedade de uma empresa (direito a lucros futuros e dividendos). O preço isolado da ação não diz se está cara ou barata — o que importa é a relação entre o valor total da empresa e os lucros/cash-flows que gera.',
            executiveSummary:
              'Enquanto os detentores de obrigações são credores com retorno limitado mas prioridade legal, os acionistas são proprietários residuais com potencial ilimitado e maior risco. A avaliação combina **fluxos descontados (DCF)** com múltiplos relativos: **P/E** (Preço / Lucro por Ação — foco no acionista) e **EV/EBITDA** (Valor da Empresa incluindo dívida líquida / EBITDA — ideal para comparar empresas com diferentes níveis de endividamento).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Market Cap (Capitalização Bolsista)',
                detail: 'Preço por Ação × Número Total de Ações. Uma ação a €500 pode ser de uma empresa "mais pequena" do que uma ação a €10!',
              },
              {
                step: '02',
                title: 'Enterprise Value (EV)',
                detail: 'Market Cap + Dívida Total − Caixa. É o preço real que pagarias se comprasses a empresa inteira e assumisses a sua dívida.',
              },
              {
                step: '03',
                title: 'Múltiplos de Avaliação',
                detail: 'Um P/E de 20x significa que o mercado paga 20 anos de lucros atuais — justificado se os lucros crescerem depressa ou forem muito previsíveis.',
              },
              {
                step: '04',
                title: 'Retorno Total ao Acionista',
                detail: 'Valorização do preço da ação + Dividendos distribuídos + Recompras de ações próprias (Share Buybacks).',
              },
            ],
            numericalExample: {
              title: 'Porquê olhar para EV/EBITDA além do P/E',
              scenario: 'Duas empresas do mesmo setor com €100M de lucro operacional (EBITDA).',
              rows: [
                { label: 'Empresa Alfa (sem dívida)', value: 'Market Cap €1.000M | Dívida €0', note: 'EV/EBITDA = 10,0x', highlight: 'positive' },
                { label: 'Empresa Beta (muito endividada)', value: 'Market Cap €1.000M | Dívida €600M', note: 'EV/EBITDA = 16,0x', highlight: 'negative' },
                { label: 'Conclusão', value: 'Beta é 60% mais cara!', highlight: 'accent', note: 'Apesar de ambas terem €1.000M de Market Cap' },
              ],
              takeaway:
                'O P/E ignora a dívida no balanço e distorce-se por efeitos fiscais. O EV/EBITDA nivela o campo de jogo ao incluir toda a dívida líquida.',
            },
            watchOutFor: {
              title: 'Ilusão do Preço Nominal da Ação',
              contrastWith: 'Preço de 1 Ação vs Capitalização Bolsista',
              explanation:
                'Uma ação a €2 não está "mais barata" do que uma a €200! Se a de €2 tiver 10 mil milhões de ações (Market Cap €20B) e a de €200 tiver 10 milhões de ações (Market Cap €2B), a primeira vale 10x mais.',
            },
            keyTerms: ['Market Cap', 'Enterprise Value', 'P/E (PER)', 'EV/EBITDA', 'Dividend Yield', 'Buybacks'],
            relatedTopicIds: ['cm-etfs-fx', 'ib-ipo-ma', 'ib-orderbook-marketmaking'],
            deepQuestions: [
              {
                id: 'q-why-stock-falls-good-earnings',
                question: 'Porque é que uma empresa apresenta lucros recorde e a ação cai 8% no dia seguinte?',
                category: 'Como funciona',
                level: 'Essencial',
                shortAnswer:
                  'Porque os mercados olham sempre para a frente: o preço já descontava os lucros esperados ("consenso"), e a ação move-se pela surpresa face às expectativas e sobretudo pelo guidance futuro.',
                detailedExplanation:
                  'O preço de uma ação hoje é o valor presente dos lucros dos próximos 10–20 anos, não do trimestre que acabou.\n• Se o consenso dos analistas esperava crescimento de +20% e a empresa cresceu +18%, é uma desilusão relativa.\n• Mais importante ainda: se a administração disser no **guidance** que as margens vão abrandar no próximo semestre, o mercado revê imediatamente em baixa os lucros dos anos seguintes.',
              },
              {
                id: 'q-short-selling-how',
                question: 'Como funciona exatamente o "Short Selling" (venda a descoberto) e porque tem risco teoricamente ilimitado?',
                category: 'Crise & Risco',
                level: 'Intermédio',
                shortAnswer:
                  'Pedes ações emprestadas a uma corretora, vendes imediatamente no mercado e apostas que o preço vai cair para as recomprar mais baratas e devolver. Se a ação subir em vez de cair, a tua perda não tem teto.',
                detailedExplanation:
                  'Passo a passo de uma operação de Short Selling:\n• **1. Empréstimo**: Pedes 100 ações emprestadas (pagando uma taxa de empréstimo anual) que hoje valem €50 (€5.000).\n• **2. Venda**: Vendes logo no mercado e recebes €5.000 em caixa (retidos como margem/garantia).\n• **3. Fecho com lucro**: Se a ação cair para €30, recompras as 100 ações por €3.000, devolves à corretora e lucras €2.000.\n• **4. Short Squeeze**: Se a ação disparar para €200, és obrigado a recomprar por €20.000 (perda de €15.000) — e chamadas de margem (margin calls) forçam compras em pânico que puxam o preço ainda mais para cima.',
                realWorldCase: {
                  title: 'Short Squeeze da GameStop (2021)',
                  summary:
                    'Mais de 100% das ações livres estavam vendidas a descoberto por hedge funds; compras coordenadas de retalho desencadearam margin calls em cascata e perdas multibilionárias.',
                },
              },
            ],
          },
          {
            id: 'cm-etfs-fx',
            code: 'MK-04',
            title: 'ETFs (Físicos vs Sintéticos) & Mercado Cambial (FX)',
            subtitle: 'Diversificação instantânea em bolsa e como funcionam taxas de câmbio',
            level: 'Essencial',
            plainPortuguese:
              'Um ETF é um cesto de dezenas ou milhares de ações/obrigações que se compra e vende em bolsa como uma única ação, com custos mínimos. O mercado FX (Forex) é onde se trocam moedas (ex: EUR/USD) 24 horas por dia, movimentando mais de $7,5 biliões diários.',
            executiveSummary:
              'Os **ETFs (Exchange-Traded Funds)** revolucionaram a gestão de ativos graças ao mecanismo de criação/resgate por **Authorized Participants (APs)**, que mantém o preço do ETF colado ao valor real dos ativos (NAV). Na Europa, os ETFs regulados ostentam o selo **UCITS**, podendo ser de **acumulação** (reinvestem dividendos internamente — eficiência fiscal em Portugal) ou **distribuição**, e de replicação **física** ou **sintética** (via swap).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Índice de Referência',
                detail: 'Um provedor (MSCI, S&P, FTSE) define as regras do índice (ex: MSCI World ~1.400 empresas desenvolvidas).',
              },
              {
                step: '02',
                title: 'Replicação pelo Gestor do ETF',
                detail: 'O gestor (iShares/BlackRock, Vanguard, Amundi) detém as ações reais (físico) ou contrata um swap de retorno total com um banco (sintético).',
              },
              {
                step: '03',
                title: 'Arbitragem dos Authorized Participants',
                detail: 'Se o ETF negociar ligeiramente acima do NAV, os APs criam novas unidades e vendem-nas, eliminando desvios de preço em segundos.',
              },
              {
                step: '04',
                title: 'Risco Cambial (FX) na Carteira',
                detail: 'Um investidor em EUR que compra um ETF S&P 500 não coberto (unhedged) ganha se o dólar valorizar face ao euro e perde se o dólar cair — independentemente da moeda de cotação do ETF!',
              },
            ],
            numericalExample: {
              title: 'O impacto silencioso do TER (comissão anual) em 25 anos',
              scenario: 'Investimento de €50.000 com retorno bruto de 7% ao ano durante 25 anos.',
              rows: [
                { label: 'ETF Indexado (TER 0,15% / ano)', value: '€262.000', highlight: 'positive', note: 'Retorno líquido 6,85%' },
                { label: 'Fundo Bancário Tradicional (TER 1,80% / ano)', value: '€177.000', highlight: 'negative', note: 'Retorno líquido 5,20%' },
                { label: 'Diferença acumulada em comissões compostas', value: '€85.000 perdidos', highlight: 'accent' },
              ],
              takeaway:
                'Num horizonte de 25 anos, uma diferença de 1,65% em comissão anual consome quase um terço da riqueza final por efeito dos juros compostos.',
            },
            watchOutFor: {
              title: 'Achar que comprar um ETF S&P 500 em EUR elimina o risco cambial USD',
              contrastWith: 'Moeda de Negociação vs Moeda dos Ativos Subjacentes',
              explanation:
                'Comprar em Euros na bolsa de Frankfurt ou Amesterdão apenas evita pagar comissão de câmbio na corretora! Se o ETF NÃO disser "EUR Hedged", o teu património continua 100% exposto à variação do Dólar (EUR/USD).',
            },
            keyTerms: ['ETF UCITS', 'TER', 'NAV', 'Acumulação vs Distribuição', 'EUR Hedged', 'FX Spot vs Forward'],
            relatedTopicIds: ['cm-equities-valuation', 'ib-active-passive-funds', 'cm-derivatives-swaps'],
            deepQuestions: [
              {
                id: 'q-etf-physical-vs-synthetic',
                question: 'Qual é a diferença real entre um ETF de replicação física e um ETF sintético?',
                category: 'Diferença',
                level: 'Intermédio',
                shortAnswer:
                  'O ETF físico compra efetivamente as ações do índice; o ETF sintético detém uma cesta de colateral e faz um contrato Swap com um banco que lhe garante o retorno exato do índice.',
                detailedExplanation:
                  'Ambas as estruturas são altamente reguladas sob a diretiva europeia **UCITS**:\n• **Replicação Física**: Mais simples e transparente — o fundo detém as ações reais (ex: Apple, Microsoft, LVMH) segregadas num banco depositário.\n• **Replicação Sintética**: O fundo usa um *Total Return Swap* com uma contraparte bancária. Tem vantagem fiscal específica nos EUA (isento de retenção de 15% sobre dividendos em alguns índices americanos) e menor *tracking error*, mas introduz risco de contraparte limitado por lei UCITS a um máximo de 10% do NAV (geralmente colateralizado acima de 100%).',
              },
            ],
          },
        ],
      },
      {
        id: 'mk-derivatives',
        code: 'MK.3',
        title: 'Derivados: Futuros, Swaps & Opções',
        tagline: 'Contratos cujo valor deriva de outro ativo — usados por empresas e bancos para cobrir riscos (hedging).',
        actors: ['Tesourarias Corporativas', 'Bancos de Investimento', 'Câmaras de Compensação (CCPs)', 'Hedge Funds'],
        topics: [
          {
            id: 'cm-derivatives-swaps',
            code: 'MK-05',
            title: 'Forwards, Futuros, Swaps & Opções',
            subtitle: 'Seguro financeiro vs alavancagem: entender os 4 blocos dos derivados',
            level: 'Avançado',
            plainPortuguese:
              'Um derivado é um contrato para fixar hoje o preço futuro de algo (uma taxa de juro, uma moeda, petróleo ou uma ação). Companhias aéreas usam-nos para fixar o preço do combustível; bancos usam Swaps para transformar taxas variáveis em fixas.',
            executiveSummary:
              'Os derivados dividem-se entre **obrigações simétricas** (**Forwards** bilaterais OTC, **Futuros** padronizados em bolsa com ajuste diário a mercado, e **Swaps** de troca de fluxos como Taxa Fixa por Euribor) e **direitos assimétricos** (**Opções Call** de compra e **Put** de venda, onde o comprador paga um prémio e limita a perda máxima a esse prémio).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Forward vs Futuro (Compromisso firme)',
                detail: 'Ambas as partes comprometem-se a comprar/vender a um preço fixo numa data futura. Futuros negociam em bolsa com margem diária (CCP), eliminando risco de incumprimento.',
              },
              {
                step: '02',
                title: 'Swap de Taxa de Juro (IRS)',
                detail: 'A parte A paga taxa fixa (ex: 3,00%) e recebe Euribor variável; a parte B faz o oposto. Apenas a diferença líquida é transferida periodicamente — nunca se troca o capital nocional!',
              },
              {
                step: '03',
                title: 'Opções (Call = Compra | Put = Venda)',
                detail: 'O comprador paga um prémio hoje para ter o DIREITO (não obrigação) de comprar ou vender a um preço *Strike* até uma data de expiração.',
              },
              {
                step: '04',
                title: 'Hedging vs Especulação',
                detail: 'O mesmo contrato protege uma empresa exportadora contra a queda do Dólar (hedging) ou permite a um trader apostar nessa queda com alavancagem.',
              },
            ],
            numericalExample: {
              title: 'Como funciona um Swap de Taxa de Juro numa Empresa (€10M)',
              scenario: 'Empresa tem empréstimo a Euribor 6M + 1,5% e quer eliminar risco de subida da Euribor contratando um Swap Fixo a 3,00%.',
              rows: [
                { label: 'Fluxo 1: Empresa paga ao Banco (empréstimo)', value: 'Euribor + 1,50%' },
                { label: 'Fluxo 2: No Swap, Empresa RECEBE Euribor e PAGA', value: '3,00% Fixo', highlight: 'accent' },
                { label: 'Anulação algébrica (Euribor − Euribor = 0)', value: 'Custo Total Fixo = 4,50%', highlight: 'positive' },
                { label: 'Se Euribor disparar para 5,00%', value: 'Swap paga +2% à empresa', note: 'Custo líquido continua 4,50%' },
              ],
              takeaway:
                'Num Swap nunca trocas os €10M de capital (chama-se valor *nocional*). Trocas apenas a diferença de juros, transformando dívida variável em taxa fixa cirurgicamente.',
            },
            watchOutFor: {
              title: 'Confundir Valor Nocional com Risco Real de Perda',
              contrastWith: 'Nocional de Derivados vs Exposição Líquida',
              explanation:
                'O mercado global de derivados tem mais de $600 biliões em "valor nocional" — mas isso é apenas a base de cálculo dos juros/preços. O valor de mercado real em risco é cerca de 2%–3% desse montante (e amplamente colateralizado em CCPs).',
            },
            keyTerms: ['Forward', 'Futuro', 'Interest Rate Swap (IRS)', 'Opção Call / Put', 'Strike', 'Hedging', 'OTC'],
            relatedTopicIds: ['bk-credit-tan-taeg', 'pay-clearing-settlement', 'rk-credit-npl-ifrs9'],
            deepQuestions: [
              {
                id: 'q-how-interest-rate-swap-works',
                question: 'Porque é que uma opção Put funciona exatamente como um seguro de automóvel para uma carteira de ações?',
                category: 'Como funciona',
                level: 'Intermédio',
                shortAnswer:
                  'Pagas um prémio pequeno hoje; se o mercado cair abaixo de um preço-limite (Strike), a opção Put indemniza-te pela queda. Se o mercado subir, apenas perdeste o prémio do seguro e ficas com toda a subida!',
                detailedExplanation:
                  'Imagina tens €100.000 em ações (preço €100/ação) e temes uma queda brusca nos próximos 6 meses.\n• Compras uma **Opção Put** com Strike €95 pagando €3 de prémio.\n• **Se a ação cair para €70**: Exerces o direito de vender a €95 (ganhas €25 na Put), limitando a tua perda máxima a -€8 (€5 de franquia + €3 de prémio).\n• **Se a ação subir para €130**: Deixas a Put expirar sem uso; ganhaste +€30 nas ações menos €3 do seguro = +€27 líquidos.',
              },
            ],
          },
        ],
      },
    ],
  },
];
