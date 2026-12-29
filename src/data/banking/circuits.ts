import type { BankingCircuit, MacroFlowLens } from '../../types/banking';

export const MACRO_FLOW_LENSES: MacroFlowLens[] = [
  {
    id: 'money-liquidity',
    label: 'Fluxo de Dinheiro & Liquidez',
    shortLabel: 'Dinheiro & Liquidez',
    summary:
      'Como o banco central fornece reservas (M0), os bancos comerciais criam moeda bancária via crédito (M1/M2) e os trilhos de pagamento liquidam transações.',
    activePillarIds: ['central-banking', 'commercial-banking', 'payments-clearing'],
    edges: [
      { from: 'central-banking', to: 'commercial-banking', label: 'Reservas M0 & Janela Repo' },
      { from: 'commercial-banking', to: 'payments-clearing', label: 'Ordens SEPA / Cartões / SWIFT' },
      { from: 'payments-clearing', to: 'central-banking', label: 'Liquidação Final em TARGET2 / TIPS' },
    ],
  },
  {
    id: 'rates-transmission',
    label: 'Transmissão de Taxas de Juro',
    shortLabel: 'Taxas de Juro',
    summary:
      'Como uma decisão de +25 bps no BCE viaja pela Euribor e pela Curva de Juros até à prestação do crédito habitação e ao preço das obrigações.',
    activePillarIds: ['central-banking', 'capital-markets', 'commercial-banking'],
    edges: [
      { from: 'central-banking', to: 'capital-markets', label: 'Ancora €STR & Curva Soberana' },
      { from: 'central-banking', to: 'commercial-banking', label: 'Define Euribor & Custo Funding' },
      { from: 'capital-markets', to: 'commercial-banking', label: 'Taxas Swap (Fixa/Mista) & Obrigações' },
    ],
  },
  {
    id: 'capital-markets',
    label: 'Alocação de Capital & Bolsa',
    shortLabel: 'Capital & Bolsa',
    summary:
      'Como empresas e Estados captam capital via banca de investimento (IPOs/Obrigações), fundos alocam poupanças e a pós-negociação liquida em T+1.',
    activePillarIds: ['investment-asset', 'capital-markets', 'payments-clearing'],
    edges: [
      { from: 'investment-asset', to: 'capital-markets', label: 'IPOs, Bookbuilding & Market Making' },
      { from: 'capital-markets', to: 'payments-clearing', label: 'Ordens → Clearing CCP & Custódia CSD' },
      { from: 'investment-asset', to: 'payments-clearing', label: 'Custódia Segregada & DvP (T+1/T+2)' },
    ],
  },
  {
    id: 'risk-safeguards',
    label: 'Muralhas de Risco & Regulação',
    shortLabel: 'Risco & Regulação',
    summary:
      'Como Basileia (CET1/LCR), IFRS 9, MiFID II, DORA e supervisão central protegem depositantes e investidores contra risco sistémico.',
    activePillarIds: ['risk-regulation', 'commercial-banking', 'central-banking', 'capital-markets'],
    edges: [
      { from: 'risk-regulation', to: 'commercial-banking', label: 'Basileia CET1, LCR/NSFR & IFRS 9' },
      { from: 'risk-regulation', to: 'capital-markets', label: 'MiFID II, Transparência & VaR' },
      { from: 'central-banking', to: 'risk-regulation', label: 'Supervisão Única (MUS) & Stress Tests' },
    ],
  },
];

export const BANKING_CIRCUITS: BankingCircuit[] = [
  {
    id: 'circuit-rate-hike',
    code: 'FL-01',
    title: 'Da Decisão do BCE até à Tua Prestação & Carteira',
    subtitle: 'A cadeia completa de transmissão da política monetária (em 5 passos)',
    horizon: 'Segundos nos mercados · 3–12 meses na economia real',
    summary:
      'Vê passo a passo como uma subida de +50 bps anunciada em Frankfurt altera taxas interbancárias, derruba preços de obrigações e redefine créditos e depósitos.',
    keyTakeaway:
      'Os mercados financeiros reagem em milissegundos (muitas vezes antecipando a decisão); a economia real só sente o impacto pleno 6 a 18 meses depois.',
    steps: [
      {
        id: 'rh-1',
        order: 1,
        actor: 'Conselho do BCE',
        role: 'Autoridade Monetária',
        pillarId: 'central-banking',
        actionTitle: 'Decisão de Taxa Diretora (+50 bps)',
        whatHappens:
          'Face à inflação acima de 2%, o BCE sobe a Taxa de Facilidade de Depósito (DFR) em +50 bps e comunica orientação futura (*forward guidance*).',
        balanceSheetImpact: 'O BCE passa a remunerar mais caro as reservas dos bancos comerciais depositadas em Frankfurt.',
        timingAndCost: 'Anúncio às 13h15 (Lisboa) · Efeito imediato',
        criticalDetailQuestion: {
          question: 'Porque mexe o mercado mais com o discurso da conferência de imprensa do que com a taxa anunciada?',
          answer:
            'Porque a subida do dia normalmente já estava 95% descontada nos preços. O que move realmente obrigações e ações são pistas sobre as PRÓXIMAS 3 a 6 reuniões.',
        },
        linkedTopicId: 'cb-policy-rates-euribor',
      },
      {
        id: 'rh-2',
        order: 2,
        actor: 'Mercado Interbancário & Monetário',
        role: 'Transmissão Curto Prazo',
        pillarId: 'central-banking',
        actionTitle: 'Ajuste da €STR, Repo & Euribor',
        whatHappens:
          'A taxa overnight (€STR) sobe imediatamente +50 bps. As taxas Euribor (3M, 6M, 12M) ajustam conforme o novo trajeto esperado para o próximo ano.',
        balanceSheetImpact: 'O custo de financiamento marginal entre bancos encarece instantaneamente.',
        timingAndCost: 'Minutos a 1 dia útil',
        criticalDetailQuestion: {
          question: 'Se a Euribor 12M já estava alta, porque pode subir menos de 50 bps?',
          answer:
            'Porque o mercado já tinha antecipado parte dessa subida semanas antes. Só a "surpresa" face às expectativas move a Euribor no próprio dia.',
        },
        linkedTopicId: 'cb-policy-rates-euribor',
      },
      {
        id: 'rh-3',
        order: 3,
        actor: 'Mercados de Obrigações & Ações',
        role: 'Repricing de Ativos',
        pillarId: 'capital-markets',
        actionTitle: 'Yields sobem → Preço de Obrigações desce',
        whatHappens:
          'As yields soberanas (Bund, OT) sobem; obrigações antigas com cupão baixo perdem valor de mercado. Ações de crescimento (tech) sofrem porque lucros futuros valem menos descontados a taxas mais altas.',
        balanceSheetImpact: 'Fundos de obrigações e bancos com carteiras longas registam perdas de marcação a mercado (MtM).',
        timingAndCost: 'Milissegundos após o comunicado',
        criticalDetailQuestion: {
          question: 'Porque caem mais as empresas tecnológicas quando os juros sobem?',
          answer:
            'Porque grande parte do valor de uma empresa de alto crescimento está em lucros distantes (daqui a 5–10 anos) — como uma obrigação de duration longa, a taxa de desconto mais alta corta fortemente o seu valor atual.',
        },
        linkedTopicId: 'cm-bonds-yield-price',
      },
      {
        id: 'rh-4',
        order: 4,
        actor: 'Banca Comercial & Tesouraria (ALM)',
        role: 'Intermediação Bancária',
        pillarId: 'commercial-banking',
        actionTitle: 'Repricing de Crédito vs Deposit Beta',
        whatHappens:
          'Créditos de taxa variável atualizam nas datas de revisão (3M/6M/12M). Taxas fixas novas sobem acompanhando os Swaps. Depósitos sobem mais lentamente dependendo da liquidez local.',
        balanceSheetImpact: 'A Margem Financeira (NIM) tende a expandir inicialmente, mas aumenta o risco de malparado (NPL) meses depois.',
        timingAndCost: '3 a 12 meses de propagação',
        criticalDetailQuestion: {
          question: 'O spread do meu crédito habitação também sobe quando o BCE sobe as taxas?',
          answer:
            'Não! Num contrato já assinado, o spread é fixo (desde que cumpras eventuais vendas associadas facultativas). O que muda é apenas o indexante (Euribor).',
        },
        linkedTopicId: 'bk-nim-profitability',
      },
      {
        id: 'rh-5',
        order: 5,
        actor: 'Famílias & Empresas (Economia Real)',
        role: 'Consumo & Investimento',
        pillarId: 'commercial-banking',
        actionTitle: 'Arrefecimento da Procura & Inflação',
        whatHappens:
          'Prestações mais altas reduzem consumo discricionário; empresas adiam projetos financiados a crédito. A menor procura trava a subida de preços, trazendo a inflação de volta a 2%.',
        balanceSheetImpact: 'Menor crescimento de novos empréstimos (desaceleração de M1/M3) e aumento da poupança remunerada.',
        timingAndCost: '9 a 18 meses até pico de efeito na inflação',
        criticalDetailQuestion: {
          question: 'Qual o risco de o banco central subir taxas "demasiado"?',
          answer:
            'Como a política monetária atua com atraso de 12+ meses, apertar demasiado pode provocar recessão, desemprego e crises de liquidez em bancos ou imobiliário comercial (*hard landing*).',
        },
        linkedTopicId: 'bk-credit-tan-taeg',
      },
    ],
  },
  {
    id: 'circuit-stock-trade',
    code: 'FL-02',
    title: 'Anatomia de uma Ordem em Bolsa (Do Clique ao Dono Legal)',
    subtitle: 'O ciclo completo de negociação, clearing e liquidação (Trade Lifecycle)',
    horizon: 'Milissegundos na execução · T+1 (EUA) ou T+2 (Europa) na liquidação',
    summary:
      'Descobre tudo o que acontece invisivelmente desde o instante em que clicas "Comprar 50 ações" numa app até as ações ficarem legalmente registadas em teu nome.',
    keyTakeaway:
      'O clique na bolsa é instantâneo, mas a verdadeira magia de segurança acontece depois (Clearing na CCP + Entrega contra Pagamento na CSD).',
    steps: [
      {
        id: 'st-1',
        order: 1,
        actor: 'Investidor & Broker (Corretora)',
        role: 'Receção & Validação',
        pillarId: 'investment-asset',
        actionTitle: 'Ordem Limitada ou ao Mercado',
        whatHappens:
          'A corretora valida saldo disponível, conformidade MiFID II e envia a ordem eletronicamente (protocolo FIX) para o mercado com melhor execução (*Best Execution*).',
        balanceSheetImpact: 'Saldo em dinheiro fica cativo na conta de liquidação do cliente.',
        timingAndCost: '10–150 milissegundos · Comissão broker',
        criticalDetailQuestion: {
          question: 'Devo usar Market Order ou Limit Order?',
          answer:
            'Limit Order quase sempre! Define o preço máximo que aceitas pagar, protegendo-te contra saltos bruscos de preço ou livros de ordens pouco líquidos.',
        },
        linkedTopicId: 'ib-orderbook-marketmaking',
      },
      {
        id: 'st-2',
        order: 2,
        actor: 'Bolsa & Market Maker',
        role: 'Descoberta de Preço & Matching',
        pillarId: 'capital-markets',
        actionTitle: 'Casamento no Order Book (CLOB)',
        whatHappens:
          'O Matching Engine da bolsa (ex: Euronext, Nasdaq) casa a tua ordem de compra com a melhor oferta de venda (muitas vezes fornecida por um Market Maker).',
        balanceSheetImpact: 'Cria-se um contrato jurídico vinculativo de compra/venda (Trade T+0).',
        timingAndCost: 'Microssegundos · Spread Bid-Ask',
        criticalDetailQuestion: {
          question: 'Como sabe a bolsa quem tem prioridade se duas ordens têm o mesmo preço?',
          answer:
            'Pela regra Price-Time Priority (FIFO): primeiro quem oferece melhor preço; em empate de preço, quem chegou primeiro ao livro de ordens.',
        },
        linkedTopicId: 'ib-orderbook-marketmaking',
      },
      {
        id: 'st-3',
        order: 3,
        actor: 'CCP (Câmara de Compensação)',
        role: 'Gestão de Risco de Contraparte',
        pillarId: 'payments-clearing',
        actionTitle: 'Novação & Netting Multilateral',
        whatHappens:
          'A CCP (ex: LCH, Eurex Clearing, NSCC) substitui-se a ambos os lados: garante que recebes as ações mesmo que a corretora do vendedor vá à falência hoje à noite.',
        balanceSheetImpact: 'Compensa milhares de negócios diários num saldo líquido único (Netting) e recolhe margens de garantia.',
        timingAndCost: 'Dia T+0 (mesmo dia)',
        criticalDetailQuestion: {
          question: 'O que impede a própria CCP de falir numa crise?',
          answer:
            'A "cascata de proteção" (Default Waterfall): margens iniciais diárias, contribuições para um fundo de garantia coletivo de todos os bancos membros e capital próprio da CCP.',
        },
        linkedTopicId: 'pay-clearing-settlement',
      },
      {
        id: 'st-4',
        order: 4,
        actor: 'CSD (Central Depositária de Títulos)',
        role: 'Liquidação Atómica (DvP)',
        pillarId: 'payments-clearing',
        actionTitle: 'Entrega contra Pagamento (T+1 / T+2)',
        whatHappens:
          'Na DTCC (EUA) ou Euroclear/T2S (Europa), as ações passam para a conta custódia da tua corretora no exato milissegundo em que o dinheiro sai para o vendedor (DvP).',
        balanceSheetImpact: 'Transferência legal definitiva de propriedade das ações (segregadas do património da corretora).',
        timingAndCost: 'T+1 (EUA) · T+2 (Europa, rumo a T+1 em 2027)',
        criticalDetailQuestion: {
          question: 'Se a minha corretora falir depois de T+2, perco as minhas ações?',
          answer:
            'Não! Por lei europeia (MiFID II), os títulos de clientes ficam em contas segregadas na CSD/custodiante e não entram na massa insolvente da corretora.',
        },
        linkedTopicId: 'pay-clearing-settlement',
      },
    ],
  },
  {
    id: 'circuit-sepa-vs-swift',
    code: 'FL-03',
    title: 'Viagem de um Pagamento Instantâneo (SEPA Instant / TIPS)',
    subtitle: 'Como €500 mudam de banco em menos de 10 segundos com liquidação definitiva no BCE',
    horizon: '2 a 10 segundos · 24 horas por dia, 365 dias por ano',
    summary:
      'Acompanha o percurso técnico e financeiro de uma transferência europeia instantânea — desde a biometria no telemóvel até ao movimento nas reservas do Banco Central Europeu.',
    keyTakeaway:
      'Ao contrário de transferências antigas em lote (que acumulavam risco entre bancos até ao fim do dia), o SEPA Instant liquida em tempo real em moeda de banco central.',
    steps: [
      {
        id: 'sp-1',
        order: 1,
        actor: 'Cliente & App Bancária',
        role: 'Iniciação & Segurança (SCA)',
        pillarId: 'commercial-banking',
        actionTitle: 'Autenticação Forte & Verificação de Beneficiário',
        whatHappens:
          'Autenticas com biometria (PSD2/SCA). O banco valida automaticamente se o nome introduzido corresponde ao IBAN destino (*Verification of Payee*) para travar burlas.',
        balanceSheetImpact: 'Ainda sem movimento contabilístico — apenas validação pré-autorização.',
        timingAndCost: '< 1 segundo',
        criticalDetailQuestion: {
          question: 'Porque passou a aparecer o nome real do titular antes de confirmar a transferência?',
          answer:
            'O Regulamento Europeu de Pagamentos Instantâneos (e já antes o sistema SIBS em Portugal) tornou obrigatória a verificação IBAN–Nome para combater fraudes de faturas falsas.',
        },
        linkedTopicId: 'pay-sepa-tips',
      },
      {
        id: 'sp-2',
        order: 2,
        actor: 'Core Bancário & Motor AML/Fraude',
        role: 'Controlo de Risco em Tempo Real',
        pillarId: 'risk-regulation',
        actionTitle: 'Screening de Sanções & Reserva de Saldo',
        whatHappens:
          'Motores de ML avaliam risco de fraude e cruzam listas de sanções em milissegundos. Se aprovado, o Core Bancário cativa €500 na tua conta e gera uma mensagem XML ISO 20022 (`pacs.008`).',
        balanceSheetImpact: 'Passivo do Banco A perante o cliente reduz-se em €500 (saldo reservado).',
        timingAndCost: '~300–800 milissegundos',
        criticalDetailQuestion: {
          question: 'Posso cancelar um SEPA Instant 1 minuto depois se me enganei?',
          answer:
            'Não automaticamente! Como a liquidação é irrevogável em segundos, só podes pedir uma devolução (*recall*), que exige autorização do banco/beneficiário destino (salvo fraude comprovada).',
        },
        linkedTopicId: 'rk-dora-mifid-resolution',
      },
      {
        id: 'sp-3',
        order: 3,
        actor: 'TIPS (BCE) / Câmara Interbancária',
        role: 'Liquidação em Moeda de Banco Central',
        pillarId: 'central-banking',
        actionTitle: 'Transferência de Reservas M0 entre Bancos',
        whatHappens:
          'A plataforma TIPS do BCE confirma que o Banco A tem liquidez dedicada, debita €500 das reservas do Banco A e credita €500 nas reservas do Banco B — tudo de forma atómica.',
        balanceSheetImpact: 'Banco A: −€500 Reservas BCE | Banco B: +€500 Reservas BCE.',
        timingAndCost: '< 1 segundo · Liquidação definitiva',
        criticalDetailQuestion: {
          question: 'E se o Banco B estiver em manutenção às 3 da manhã de domingo?',
          answer:
            'Se o Banco B não responder dentro do timeout rígido (máx. 10s), o TIPS rejeita a operação automaticamente e o Banco A desbloqueia de imediato os €500 na tua conta.',
        },
        linkedTopicId: 'pay-sepa-tips',
      },
      {
        id: 'sp-4',
        order: 4,
        actor: 'Banco Destino & Beneficiário',
        role: 'Crédito Imediato',
        pillarId: 'payments-clearing',
        actionTitle: 'Disponibilização Imediata & Confirmação',
        whatHappens:
          'O Banco B credita €500 disponíveis de imediato na conta do beneficiário e envia confirmação (`pacs.002`) de volta ao Banco A.',
        balanceSheetImpact: 'Passivo do Banco B perante o beneficiário aumenta em €500.',
        timingAndCost: 'Total acumulado < 3–10 segundos',
        criticalDetailQuestion: {
          question: 'Porque é que enviar Euros para os EUA (USD) não usa TIPS?',
          answer:
            'Porque o TIPS só liquida em Euros entre bancos aderentes à SEPA. Pagamentos noutras moedas atravessam redes SWIFT + bancos correspondentes + câmbio FX.',
        },
        linkedTopicId: 'pay-sepa-tips',
      },
    ],
  },
  {
    id: 'circuit-bank-crisis',
    code: 'FL-04',
    title: 'Anatomia de uma Crise Bancária (Choque de Taxas → Corrida → Resolução)',
    subtitle: 'Como um problema de gestão de taxas vira crise de liquidez em 48 horas (Lições de 2023)',
    horizon: 'Meses de acumulação silenciosa · 24–72 horas de colapso agudo',
    summary:
      'Entende a cadeia exata que ligou subidas de taxas de juro, obrigações longas sem hedge, perdas não realizadas e corridas digitais aos depósitos — e como atuam as redes de segurança.',
    keyTakeaway:
      'Bancos raramente colapsam "por azar num dia": acumulam desfasamento de taxas/liquidez durante anos, e a perda de confiança digital dispara o gatilho em horas.',
    steps: [
      {
        id: 'bc-1',
        order: 1,
        actor: 'Tesouraria do Banco (ALM)',
        role: 'Acumulação de Risco de Taxa',
        pillarId: 'commercial-banking',
        actionTitle: 'Depósitos curtos investidos em Obrigações longas (sem Swap)',
        whatHappens:
          'Num ambiente de juros a 0%, o banco recebe enxurrada de depósitos à ordem e compra obrigações a 10 anos rendendo 1,5% sem contratar Swaps de proteção.',
        balanceSheetImpact: 'Enorme desfasamento de maturidade e duration entre Ativo (10 anos fixo) e Passivo (levantável hoje).',
        timingAndCost: '1 a 2 anos de acumulação invisível',
        criticalDetailQuestion: {
          question: 'Porque não aparecia o prejuízo logo nos resultados trimestrais?',
          answer:
            'Porque o banco classificou as obrigações como "Hold-to-Maturity" (HTM), permitindo contabilizá-las ao custo histórico enquanto não precisasse de as vender.',
        },
        linkedTopicId: 'bk-balance-sheet',
      },
      {
        id: 'bc-2',
        order: 2,
        actor: 'Banco Central & Mercados',
        role: 'Gatilho Macroeconómico',
        pillarId: 'capital-markets',
        actionTitle: 'Subida rápida de juros derruba valor das obrigações',
        whatHappens:
          'Taxas sobem +400 bps em 12 meses. A carteira de obrigações a 10 anos perde 15%–25% do seu valor de mercado (perda não realizada que supera o capital próprio do banco!).',
        balanceSheetImpact: 'Património económico real (a valor de mercado) aproxima-se de zero, embora o balanço contabilístico ainda pareça positivo.',
        timingAndCost: '6 a 12 meses',
        criticalDetailQuestion: {
          question: 'Como evitam a maioria dos bancos europeus esta armadilha?',
          answer:
            'Com gestão ALM rigorosa (Swaps de taxa de juro que neutralizam a duration), supervisão do risco de taxa de juro na carteira bancária (IRRBB) e bases diversificadas de depósitos retalho segurados.',
        },
        linkedTopicId: 'cm-bonds-yield-price',
      },
      {
        id: 'bc-3',
        order: 3,
        actor: 'Depositantes & Redes Sociais',
        role: 'Corrida Digital (Bank Run)',
        pillarId: 'risk-regulation',
        actionTitle: 'Levantamentos massivos esgotam o LCR',
        whatHappens:
          'Ao tentar vender parte das obrigações com prejuízo para levantar capital, instala-se o pânico. Depositantes acima do limite segurado transferem biliões pelo telemóvel num só dia.',
        balanceSheetImpact: 'Reservas e ativos HQLA esgotam-se; vendas forçadas cristalizam perdas que apagam o CET1.',
        timingAndCost: '24 a 48 horas',
        criticalDetailQuestion: {
          question: 'O que acontece primeiro: falta de liquidez ou falta de capital?',
          answer:
            'A falta de confiança dispara primeiro a crise de **liquidez** (saída de cash); a venda forçada de ativos transforma imediatamente a iliquidez em **insolvência**.',
        },
        linkedTopicId: 'rk-liquidity-lcr',
      },
      {
        id: 'bc-4',
        order: 4,
        actor: 'Supervisor, Autoridade de Resolução & FGD',
        role: 'Contenção Sistémica',
        pillarId: 'risk-regulation',
        actionTitle: 'Intervenção, Bail-in / Venda & Proteção de Depósitos',
        whatHappens:
          'Durante o fim de semana, as autoridades intervêm: acionistas e dívida subordinada (MREL/AT1/Tier 2) absorvem perdas (Bail-in), depósitos garantidos (€100k na UE) ficam intactos e o banco é vendido ou reestruturado antes de segunda-feira abrir.',
        balanceSheetImpact: 'Cortam-se acionistas/credores subordinados; preservam-se depositantes e continuidade de pagamentos.',
        timingAndCost: 'Resolução de fim de semana (48h)',
        criticalDetailQuestion: {
          question: 'Os depositantes abaixo de €100.000 perdem acesso ao dinheiro?',
          answer:
            'Na UE, o Fundo de Garantia de Depósitos protege até €100.000 por titular/banco com prazo legal de reembolso rápido (7 dias úteis) — ou continuidade imediata se houver banco adquirente.',
        },
        linkedTopicId: 'rk-dora-mifid-resolution',
      },
    ],
  },
];
