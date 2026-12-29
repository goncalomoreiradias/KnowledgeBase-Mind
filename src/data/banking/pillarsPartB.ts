import type { BankingPillar } from '../../types/banking';

export const BANKING_PILLARS_PART_B: BankingPillar[] = [
  // ============================================================================
  // PILLAR IV — BANCA DE INVESTIMENTO & GESTÃO DE ATIVOS
  // ============================================================================
  {
    id: 'investment-asset',
    roman: 'IV',
    code: 'IB',
    name: 'Banca de Investimento & Gestão de Ativos',
    shortName: 'Investimento & Fundos',
    tagline: 'A ponte institucional que coloca empresas em bolsa, estrutura fusões, assegura liquidez de mercado e gere biliões em poupança.',
    roleInSystem:
      'Enquanto a banca comercial empresta do seu próprio balanço, a banca de investimento (Sell-Side) estrutura emissões de ações/dívida (IPOs, M&A) e faz mercado (Market Making), e os gestores de ativos (Buy-Side: fundos, pensões, private equity) investem o capital de clientes.',
    accentHex: '#433878',
    surfaceTint: '#F3F1FA',
    anchorMetric: {
      label: 'Sell-Side vs Buy-Side',
      value: '2 Lados',
      context: 'Bancos de investimento criam/distribuem; fundos investem',
    },
    connectedPillarIds: [
      { targetId: 'capital-markets', flowLabel: 'Cria novos títulos (IPOs/obrigações) e assegura liquidez no Order Book' },
      { targetId: 'payments-clearing', flowLabel: 'Executa ordens que seguem para CCP (clearing) e CSD (custódia)' },
      { targetId: 'commercial-banking', flowLabel: 'Sindica financiamentos corporativos e securitiza carteiras' },
      { targetId: 'risk-regulation', flowLabel: 'Sujeito a muralhas chinesas, MiFID II e regras de conflito de interesses' },
    ],
    subAreas: [
      {
        id: 'ib-primary-ma',
        code: 'IB.1',
        title: 'Mercado Primário, IPO & Fusões (M&A)',
        tagline: 'Como empresas entram em bolsa, emitem dívida institucional e compram concorrentes.',
        actors: ['Bancos de Investimento (Goldman, JPM, Morgan Stanley)', 'Empresas Emissoras', 'Investidores Institucionais', 'Reguladores (CMVM / SEC)'],
        topics: [
          {
            id: 'ib-ipo-ma',
            code: 'IB-01',
            title: 'IPO, Underwriting, Bookbuilding & M&A',
            subtitle: 'O que acontece nos bastidores antes de uma empresa tocar o sino da bolsa',
            level: 'Intermédio',
            plainPortuguese:
              'Numa IPO (entrada em bolsa), bancos de investimento avaliam a empresa, vendem as ações primeiro a grandes fundos (Mercado Primário) e só depois a ação começa a negociar diariamente entre investidores (Mercado Secundário). Em M&A, assessoram compras e fusões de empresas.',
            executiveSummary:
              'O **Mercado Primário** é o único momento em que dinheiro novo entra efetivamente nos cofres da empresa emissora. Os bancos de investimento coordenam o **Roadshow** e o **Bookbuilding** (recolha de intenções de compra para descobrir o preço justo) e podem prestar **Underwriting** (tomada firme — garantindo a compra das ações sobrantes). Em **M&A**, a banca estrutura a avaliação, a negociação e o financiamento (frequentemente via dívida em *Leveraged Buyouts* / LBOs).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Mandato & Due Diligence',
                detail: 'A empresa contrata bancos coordenadores, auditores e advogados para preparar o Prospeto regulatório.',
              },
              {
                step: '02',
                title: 'Roadshow & Bookbuilding',
                detail: 'A gestão apresenta o plano de negócio a fundos institucionais num intervalo indicativo de preço; os bancos constroem o livro de ordens.',
              },
              {
                step: '03',
                title: 'Alocação & Estreia em Bolsa',
                detail: 'Fixa-se o preço final da IPO na véspera; na manhã seguinte, a ação abre no Mercado Secundário (onde o público já pode comprar).',
              },
              {
                step: '04',
                title: 'Estabilização (Greenshoe)',
                detail: 'Os bancos podem usar a opção Greenshoe (até 15% extra de ações) durante 30 dias para suavizar volatilidade extrema pós-IPO.',
              },
            ],
            numericalExample: {
              title: 'Estrutura Económica de uma IPO de €500M',
              scenario: 'Empresa tecnológica europeia emite 25 milhões de novas ações a €20/ação.',
              rows: [
                { label: 'Capital Bruto Levantado (Mercado Primário)', value: '€500M', highlight: 'accent' },
                { label: 'Comissão do Sindicato Bancário (Underwriting ~3%)', value: '−€15M', note: 'Remunera distribuição e risco' },
                { label: 'Capital Líquido na Empresa', value: '€485M', highlight: 'positive', note: 'Para expansão / reduzir dívida' },
                { label: 'No dia 1 em Bolsa: ação abre a €23 (+15%)', value: 'Ganho secundário', note: 'A empresa não recebe estes +€3' },
              ],
              takeaway:
                'Depois da IPO, quando compras uma ação na bolsa não estás a dar dinheiro à empresa — estás a comprá-la a outro investidor no Mercado Secundário.',
            },
            watchOutFor: {
              title: 'Confundir Mercado Primário com Mercado Secundário',
              contrastWith: 'Financiamento Real vs Liquidez entre Investidores',
              explanation:
                'Se a Apple sobe 5% hoje em bolsa, não entra 1 cêntimo na conta bancária da Apple. Contudo, um Mercado Secundário líquido é essencial porque ninguém compraria no Mercado Primário se não soubesse que pode vender facilmente depois.',
            },
            keyTerms: ['IPO', 'Underwriting', 'Bookbuilding', 'Mercado Primário vs Secundário', 'M&A', 'LBO', 'Sell-Side'],
            relatedTopicIds: ['cm-equities-valuation', 'ib-orderbook-marketmaking', 'ib-active-passive-funds'],
            deepQuestions: [
              {
                id: 'q-sellside-vs-buyside',
                question: 'O que significam exatamente "Sell-Side" e "Buy-Side" nos mercados financeiros?',
                category: 'Diferença',
                level: 'Essencial',
                shortAnswer:
                  'Sell-Side são os bancos de investimento e corretoras que criam, estruturam e vendem instrumentos financeiros e research; Buy-Side são os fundos que gerem dinheiro próprio ou de clientes e decidem o que comprar.',
                detailedExplanation:
                  'A fronteira explica quase todas as carreiras e incentivos em finanças:\n• **Sell-Side** (ex: Goldman Sachs, J.P. Morgan, Citi, Santander CIB): Ganham comissões por estruturar IPOs, emitir obrigações, executar ordens e dar liquidez (spread).\n• **Buy-Side** (ex: BlackRock, Vanguard, Fundos de Pensões, Hedge Funds, Private Equity): Ganham comissões de gestão (% dos ativos geridos — AUM) e por vezes comissão de performance se baterem um benchmark.\n• **Atenção aos incentivos**: Os relatórios de análise do Sell-Side tendem a ter muito mais recomendações de "Compra" do que "Venda" porque os mesmos bancos querem ganhar mandatos corporativos dessas empresas.',
              },
            ],
          },
        ],
      },
      {
        id: 'ib-trading-asset-mgmt',
        code: 'IB.2',
        title: 'Microestrutura de Mercado & Gestão de Ativos',
        tagline: 'Como casam ordens em milissegundos no Order Book e como diferem fundos ativos, passivos e Private Equity.',
        actors: ['Bolsas & Matching Engines', 'Market Makers (Citadel, Jane Street)', 'Gestores de Fundos', 'Investidores Institucionais'],
        topics: [
          {
            id: 'ib-orderbook-marketmaking',
            code: 'IB-02',
            title: 'Order Book, Spread Bid-Ask & Market Makers',
            subtitle: 'Porque existe sempre alguém do outro lado quando clicas em "Comprar"',
            level: 'Essencial',
            plainPortuguese:
              'Numa bolsa não existe um "preço único" — existem dois: o Bid (o mais alto que alguém paga agora) e o Ask (o mais baixo a que alguém vende agora). Os Market Makers mantêm ambos os lados sempre preenchidos para garantir liquidez imediata, lucrando com a pequena diferença (Spread).',
            executiveSummary:
              'A microestrutura de mercado assenta no **Central Limit Order Book (CLOB)**. Uma **Ordem ao Mercado (Market Order)** consome liquidez executando imediatamente ao melhor preço disponível (pagando o spread e sujeitando-se a *slippage* em títulos pouco líquidos); uma **Ordem Limitada (Limit Order)** adiciona liquidez definindo o preço máximo de compra ou mínimo de venda.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Livro de Ordens (Bid vs Ask)',
                detail: 'Do lado esquerdo acumulam-se compradores (Bids, do mais alto para o mais baixo); do lado direito vendedores (Asks, do mais baixo para o mais alto).',
              },
              {
                step: '02',
                title: 'Spread Bid-Ask',
                detail: 'Diferença entre melhor Ask e melhor Bid. Em ações ultra-líquidas (ex: Apple) é ~1 bp (0,01%); em ações pequenas pode ultrapassar 1%–3%!',
              },
              {
                step: '03',
                title: 'Matching Engine (Prioridade Preço-Tempo)',
                detail: 'Quando uma ordem de compra iguala ou cruza o melhor Ask, o motor da bolsa casa o negócio em microssegundos.',
              },
              {
                step: '04',
                title: 'Papel do Market Maker',
                detail: 'Fornece liquidez contínua comprando ao Bid e vendendo ao Ask milhares de vezes por dia, gerindo risco de inventário em tempo real.',
              },
            ],
            numericalExample: {
              title: 'O custo oculto do Spread + Slippage numa ordem ao mercado',
              scenario: 'Livro de ordens de uma ação de média capitalização (compra de €20.000).',
              rows: [
                { label: 'Melhor Bid (quem compra)', value: '€10,00', note: '500 ações disponíveis' },
                { label: 'Melhor Ask (quem vende)', value: '€10,08', note: 'Spread de €0,08 (0,80%)', highlight: 'accent' },
                { label: 'Próximo nível Ask', value: '€10,18', note: '1.500 ações disponíveis' },
                { label: 'Ordem ao Mercado de 2.000 ações', value: 'Preço médio €10,155', highlight: 'negative', note: 'Pagou +1,55% acima do Bid!' },
              ],
              takeaway:
                'Usar sempre Ordens Limitadas (Limit Orders) em títulos ou ETFs menos líquidos protege-te de pagar spreads inesperados na abertura ou fecho do mercado.',
            },
            watchOutFor: {
              title: 'Achar que "0% comissão na corretora" significa custo zero',
              contrastWith: 'Comissão Explícita vs Spread & Payment for Order Flow',
              explanation:
                'Mesmo com "€0 comissão", pagas sempre o spread Bid-Ask (e em alguns casos spreads alargados em plataformas OTC ou conversão de moeda de 0,5%). O custo real de execução mede-se em comissão + spread + câmbio.',
            },
            keyTerms: ['Order Book (CLOB)', 'Bid-Ask Spread', 'Market vs Limit Order', 'Slippage', 'Market Maker', 'Liquidez'],
            relatedTopicIds: ['cm-etfs-fx', 'pay-clearing-settlement', 'ib-active-passive-funds'],
            deepQuestions: [
              {
                id: 'q-market-maker-vs-broker',
                question: 'Qual a diferença entre uma Corretora (Broker) e um Market Maker?',
                category: 'Diferença',
                level: 'Essencial',
                shortAnswer:
                  'O Broker é o intermediário que recebe a tua ordem e a encaminha para a bolsa (age como agente); o Market Maker é quem arrisca o seu próprio capital para estar sempre pronto a comprar ou vender do outro lado do negócio (age como principal).',
                detailedExplanation:
                  'Pensa numa imobiliária vs um comprador profissional:\n• **Broker (Corretora / Banco)**: Liga-te à bolsa, guarda a tua conta, verifica saldo/KYC e transmite a tua ordem (ex: Interactive Brokers, Degiro, banco tradicional).\n• **Market Maker** (ex: Citadel Securities, Optiver, Virtu, mesas de trading bancárias): Compra e vende continuamente títulos contra o seu próprio balanço para que nunca tenhas de esperar horas até aparecer outro investidor particular.',
              },
            ],
          },
          {
            id: 'ib-active-passive-funds',
            code: 'IB-03',
            title: 'Gestão Ativa vs Passiva, Hedge Funds & Private Equity',
            subtitle: 'O mapa dos grandes gestores de capital (Buy-Side) e como cobram',
            level: 'Intermédio',
            plainPortuguese:
              'Fundos passivos replicam um índice automaticamente a baixo custo (Beta); fundos ativos tentam escolher vencedores para bater o mercado (Alpha); Hedge Funds usam estratégias flexíveis (incluindo short selling e derivados); Private Equity compra empresas inteiras fora de bolsa.',
            executiveSummary:
              'A gestão de ativos distingue **Beta** (retorno do mercado como um todo) de **Alpha** (retorno extra atribuível à habilidade do gestor acima do benchmark ajustado ao risco). Estudos SPIVA mostram que, após comissões, mais de 80% dos fundos ativos de ações de grande capitalização ficam abaixo do seu índice em horizontes de 10–15 anos — explicando a migração estrutural para ETFs indexados e mercados privados.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Gestão Passiva (ETFs & Fundos Índice)',
                detail: 'Objetivo: replicar o índice com mínimo custo (0,03%–0,25%) e máximo alinhamento.',
              },
              {
                step: '02',
                title: 'Gestão Ativa Tradicional (Long-Only)',
                detail: 'Analistas escolhem ações/obrigações tentando bater o benchmark (comissão típica 0,8%–2,0%/ano).',
              },
              {
                step: '03',
                title: 'Hedge Funds (Retorno Absoluto)',
                detail: 'Para investidores qualificados: podem apostar na subida (Long) e na queda (Short), usar alavancagem e arbitragem. Modelo histórico "2 e 20" (2% gestão + 20% lucros).',
              },
              {
                step: '04',
                title: 'Private Equity & Venture Capital',
                detail: 'Capital bloqueado 7–10 anos em empresas não cotadas: VC financia startups; PE compra empresas maduras, melhora operações e vende/faz IPO anos depois.',
              },
            ],
            numericalExample: {
              title: 'Matriz de Liquidez, Horizonte & Custos do Buy-Side',
              scenario: 'Comparação estrutural entre os 4 veículos de investimento.',
              rows: [
                { label: 'ETF Indexado (Passivo)', value: 'TER 0,07%–0,22%', note: 'Liquidez instantânea em bolsa', highlight: 'positive' },
                { label: 'Fundo Ativo UCITS', value: 'TER 1,20%–2,00%', note: 'Liquidez diária (D+1/D+2)' },
                { label: 'Hedge Fund', value: '1,5%–2% + 20% Perf.', note: 'Resgates trimestrais / lock-up', highlight: 'accent' },
                { label: 'Private Equity / VC', value: '2% + 20% Carry', note: 'Ilíquido durante 7–10 anos' },
              ],
              takeaway:
                'Não existe "veículo melhor" universal: investidores institucionais (como fundos de pensões) combinam núcleo passivo líquido com parcelas ilíquidas de Private Equity para capturar prémio de iliquidez.',
            },
            watchOutFor: {
              title: 'Confundir "Fundo Ativo" com "Closet Indexer"',
              contrastWith: 'Gestão Ativa Genuína vs Índice Disfarçado',
              explanation:
                'Muitos fundos bancários tradicionais cobram 1,8% de comissão "ativa" mas têm uma carteira 90% idêntica ao índice de mercado (*closet indexing*) — tornando matematicamente quase impossível bater o ETF equivalente após custos.',
            },
            keyTerms: ['Alpha vs Beta', 'AUM', 'Benchmark', 'Hedge Fund', 'Private Equity', 'Venture Capital', 'Carried Interest'],
            relatedTopicIds: ['cm-etfs-fx', 'ib-ipo-ma', 'rk-dora-mifid-resolution'],
            deepQuestions: [
              {
                id: 'q-why-active-struggles',
                question: 'Se os gestores ativos são brilhantes e têm equipas enormes, porque é que a maioria não bate o índice?',
                category: 'Números & Fórmula',
                level: 'Essencial',
                shortAnswer:
                  'Pela aritmética de William Sharpe: antes de custos, o conjunto de todos os investidores ativos É o mercado (retorno médio = índice); depois de descontar comissões de 1,5%+ e custos de transação, a média ativa fica matematicamente abaixo do índice.',
                detailedExplanation:
                  'Esta é uma das verdades mais elegantes da economia financeira (Prémio Nobel William Sharpe, 1991):\n• Se o mercado (índice) rende 8,0% num ano, a média ponderada de todos os investidores ativos antes de custos também é ~8,0%.\n• Um fundo passivo com custo de 0,10% entrega **7,90%**.\n• Um fundo ativo médio com custo total de 1,70% entrega **6,30%**.\n• Alguns gestores excecionais batem o mercado, mas identificá-los *antes* (e não depois de já terem subido) é extremamente difícil.',
              },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================================
  // PILLAR V — PAGAMENTOS, COMPENSAÇÃO & INFRAESTRUTURA
  // ============================================================================
  {
    id: 'payments-clearing',
    roman: 'V',
    code: 'PY',
    name: 'Pagamentos, Compensação & Infraestrutura',
    shortName: 'Pagamentos & Liquidação',
    tagline: 'As autoestradas invisíveis que movem dinheiro e títulos com segurança: SEPA, SWIFT, ISO 20022, Cartões, CCPs e Liquidação T+1.',
    roleInSystem:
      'Sem infraestrutura de pagamentos e pós-negociação, nenhuma compra, transferência ou ordem em bolsa se concretiza. Esta camada liga bancos comerciais, câmaras de compensação e bancos centrais com precisão de segundos e garantia legal de irrevogabilidade.',
    accentHex: '#0F6B7A',
    surfaceTint: '#ECF6F8',
    anchorMetric: {
      label: 'SEPA Instant (UE)',
      value: '< 10 seg',
      context: '24/7/365 liquidado em dinheiro de banco central (TIPS)',
    },
    connectedPillarIds: [
      { targetId: 'central-banking', flowLabel: 'Liquidação final ocorre nas contas de reservas no TARGET2 / TIPS' },
      { targetId: 'commercial-banking', flowLabel: 'Integra diretamente com o Core Bancário e motores antifraude' },
      { targetId: 'capital-markets', flowLabel: 'Garante entrega contra pagamento (DvP) de ações e obrigações' },
      { targetId: 'risk-regulation', flowLabel: 'Cumpre PSD2/PSD3, Regulamento Pagamentos Instantâneos, AML e DORA' },
    ],
    subAreas: [
      {
        id: 'pay-rails',
        code: 'PY.1',
        title: 'SEPA, SWIFT & Mensageria ISO 20022',
        tagline: 'Porque transferir €500 para a Alemanha leva 3 segundos e enviar $500 para fora da Europa pode levar 3 dias.',
        actors: ['BCE (T2 & TIPS)', 'SIBS (Portugal)', 'SWIFT', 'Bancos Correspondentes'],
        topics: [
          {
            id: 'pay-sepa-tips',
            code: 'PY-01',
            title: 'SEPA, SEPA Instant, TARGET2 & TIPS',
            subtitle: 'Como a Europa unificou os pagamentos em Euros em tempo real',
            level: 'Essencial',
            plainPortuguese:
              'Na zona SEPA (36 países europeus), todas as transferências em Euros falam a mesma língua (IBAN + ISO 20022). Com o SEPA Instant e a plataforma TIPS do BCE, o dinheiro salta entre dois bancos europeus em menos de 10 segundos, às 3 da manhã de um domingo — e com liquidação definitiva imediata.',
            executiveSummary:
              'É fundamental distinguir **mensageria/compensação (Clearing)** de **liquidação final (Settlement)**. No SEPA clássico (SCT), os bancos agrupam ordens em lotes (*batch*) e liquidam o saldo líquido horas depois. No **SEPA Instant (SCT Inst)** via **TIPS (TARGET Instant Payment Settlement)**, cada transação é liquidada individualmente em tempo real em **moeda de banco central** (reservas no BCE), eliminando risco de crédito entre bancos.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Validação na App & Verification of Payee',
                detail: 'O banco valida autenticação forte (SCA/PSD2), confirma nome do beneficiário (VoP) e verifica saldo + antifraude/sanções em milissegundos.',
              },
              {
                step: '02',
                title: 'Mensagem ISO 20022 (`pacs.008`)',
                detail: 'O banco remetente reserva fundos na conta do cliente e envia mensagem estruturada XML para a câmara/TIPS.',
              },
              {
                step: '03',
                title: 'Liquidação Final no BCE (TIPS)',
                detail: 'O BCE debita as reservas do Banco A e credita as reservas do Banco B instantaneamente — irrevogável!',
              },
              {
                step: '04',
                title: 'Crédito ao Beneficiário (< 10 segundos)',
                detail: 'O Banco B credita o cliente final e devolve confirmação (`pacs.002`) ao Banco A.',
              },
            ],
            numericalExample: {
              title: 'SEPA Normal vs SEPA Instant vs SWIFT Internacional',
              scenario: 'Comparação prática de velocidade, custo e liquidação.',
              rows: [
                { label: 'SEPA Normal (SCT)', value: 'D+1 dia útil', note: 'Lotes batch · Gratuito/baixo custo' },
                { label: 'SEPA Instant (SCT Inst / TIPS)', value: '< 10 segundos (24/7)', highlight: 'positive', note: 'Mesmo preço do SCT na UE (Reg. 2024)' },
                { label: 'TARGET2 (T2 — RTGS)', value: 'Tempo real (grandes montantes)', highlight: 'accent', note: 'Pagamentos interbancários e tesouraria' },
                { label: 'SWIFT Cross-Border (ex: EUR→USD)', value: '1–3 dias úteis', highlight: 'negative', note: 'Cadeia de bancos correspondentes + FX' },
              ],
              takeaway:
                'O Regulamento Europeu de Pagamentos Instantâneos tornou obrigatório que os bancos da Zona Euro recebam e enviem SEPA Instant 24/7 sem cobrar mais caro do que uma transferência normal.',
            },
            watchOutFor: {
              title: 'Achar que SWIFT "movimenta dinheiro"',
              contrastWith: 'Rede de Mensagens (SWIFT) vs Liquidação Real (Contas Nostro/Vostro)',
              explanation:
                'A SWIFT NÃO guarda nem movimenta 1 cêntimo! É um sistema seguro de mensagens padronizadas (hoje em ISO 20022) que instrui bancos correspondentes a debitar e creditar contas recíprocas (*Nostro/Vostro*) em diferentes países.',
            },
            keyTerms: ['SEPA Instant', 'TIPS', 'TARGET2 (T2)', 'SWIFT', 'ISO 20022', 'Nostro / Vostro', 'SCA / PSD2'],
            relatedTopicIds: ['pay-clearing-settlement', 'cb-money-creation-aggregates', 'rk-dora-mifid-resolution'],
            deepQuestions: [
              {
                id: 'q-what-happens-in-3-seconds-mbway',
                question: 'O que acontece exatamente nos 2–3 segundos de uma transferência MB WAY ou SEPA Instant?',
                category: 'Como funciona',
                level: 'Essencial',
                shortAnswer:
                  'Em menos de 3 segundos acontecem 6 validações simultâneas: autenticação biométrica, resolução do telemóvel→IBAN, scoring antifraude/AML em tempo real, reserva de saldo no Core, liquidação interbancária (SIBS/TIPS) e crédito imediato no banco destino.',
                detailedExplanation:
                  'A magia está no processamento síncrono *end-to-end* com timeout rígido:\n• **0,0s–0,5s**: A tua app autentica-te (SCA), converte o número de telemóvel no IBAN de destino (SIBS Proxy) e dispara o motor de fraude/sanções.\n• **0,5s–1,5s**: O Core Bancário bloqueia o saldo e envia uma mensagem ISO 20022 (`pacs.008`) à rede interbancária.\n• **1,5s–2,5s**: A câmara/TIPS transfere fundos definitivos entre os dois bancos e o banco destino credita a conta do recetor, devolvendo o OK positivo que dispara a notificação push.',
              },
              {
                id: 'q-nostro-vostro-swift',
                question: 'Porque é que uma transferência internacional via SWIFT às vezes perde €25 pelo caminho em "bancos intermediários"?',
                category: 'Como funciona',
                level: 'Intermédio',
                shortAnswer:
                  'Porque dois bancos em continentes diferentes raramente têm conta direta um no outro; o pagamento salta por 1 ou 2 "bancos correspondentes" (via contas Nostro/Vostro), cada um cobrando uma comissão de passagem.',
                detailedExplanation:
                  'Imagina um banco português quer enviar dólares (USD) para um banco no Japão:\n• Como o banco português não tem conta direta na Reserva Federal dos EUA nem no banco japonês, usa um grande banco americano (ex: J.P. Morgan ou Citi) onde mantém uma conta em dólares (**conta Nostro**).\n• A mensagem **SWIFT** instrui essa cadeia de correspondentes a debitar/creditar contas sucessivamente.\n• O padrão **SWIFT gpi** e **ISO 20022** trouxe rastreamento em tempo real e transparência de taxas — mas a estrutura de correspondência continua a ser a razão da lentidão e custo face ao SEPA.',
              },
            ],
          },
        ],
      },
      {
        id: 'pay-cards-posttrade',
        code: 'PY.2',
        title: 'Cartões, Clearing (CCP), Custódia (CSD) & Liquidação T+1',
        tagline: 'O modelo 4-party dos cartões e a engrenagem pós-negociação que garante que nunca entregas dinheiro sem receber as ações.',
        actors: ['Visa / Mastercard / SIBS', 'Adquirentes (Acquirers)', 'CCPs (LCH, Eurex Clearing)', 'CSDs (Euroclear, DTCC, Interbolsa)'],
        topics: [
          {
            id: 'pay-clearing-settlement',
            code: 'PY-02',
            title: 'Pós-Negociação em Bolsa: CCP, CSD, DvP e Liquidação T+1',
            subtitle: 'O que acontece DEPOIS de clicares em "Comprar Ações" até seres legalmente o dono',
            level: 'Intermédio',
            plainPortuguese:
              'Quando compras uma ação em bolsa, o negócio fecha em milissegundos, mas a entrega legal das ações contra o dinheiro (DvP) só termina 1 dia útil depois nos EUA (T+1) ou 2 dias na Europa (T+2), protegida por uma Câmara de Compensação (CCP) e registada numa Central de Valores (CSD).',
            executiveSummary:
              'O ciclo de vida pós-negociação (*Post-Trade*) elimina o risco de contraparte nos mercados financeiros através de três pilares: **Clearing via CCP** (a Câmara interpõe-se entre comprador e vendedor por *novação*, tornando-se compradora de todo vendedor e vendedora de todo comprador), **Netting** (compensa milhares de negócios num único saldo líquido diário) e **Settlement via CSD com DvP** (*Delivery versus Payment* — as ações só mudam de dono no exato instante em que o dinheiro muda de dono).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'T+0 · Execução em Bolsa (Trade)',
                detail: 'A tua ordem casa no Order Book. Já tens exposição económica ao preço, mas a liquidação jurídica ainda vai correr.',
              },
              {
                step: '02',
                title: 'T+0 · Novação & Netting na CCP (Clearing)',
                detail: 'A CCP (ex: LCH, Eurex, NSCC) assume o risco caso uma das corretoras vá à falência amanhã, exigindo margens de garantia a ambos os lados.',
              },
              {
                step: '03',
                title: 'T+1 / T+2 · Entrega contra Pagamento (DvP)',
                detail: 'Na Central Depositária (CSD — ex: DTCC nos EUA, Euroclear/Interbolsa na Europa), títulos e dinheiro trocam atomicamente (tudo ou nada).',
              },
              {
                step: '04',
                title: 'Custódia & Corporate Actions',
                detail: 'O teu banco/corretora custodiante mantém o registo segregado e processa dividendos, stock splits e direitos de voto.',
              },
            ],
            numericalExample: {
              title: 'Porque os EUA mudaram para T+1 (maio 2024) e a Europa vai atrás (2027)',
              scenario: 'Reduzir o tempo entre o negócio (T+0) e a liquidação final reduz o risco sistémico e capital imobilizado.',
              rows: [
                { label: 'Anos 1990', value: 'T+5 dias úteis', note: 'Certificados em papel ainda circulavam' },
                { label: 'Europa atual (T2S)', value: 'T+2 dias úteis', highlight: 'accent', note: 'Transição planeada para T+1 em out/2027' },
                { label: 'Estados Unidos & Canadá', value: 'T+1 dia útil', highlight: 'positive', note: 'Menos colateral retido nas CCPs' },
                { label: 'Regra de Ouro (DvP)', value: 'Troca Atómica', note: 'Zero risco de pagar e não receber títulos' },
              ],
              takeaway:
                'A infra-estrutura pós-negociação (CCP + CSD + DvP) é a razão pela qual milhões de investidores negociam com perfeitos desconhecidos sem medo de o outro lado não pagar.',
            },
            watchOutFor: {
              title: 'Esquecer T+1/T+2 ao receber dividendos (Data Ex-Dividendo)',
              contrastWith: 'Data Ex-Dividendo vs Data de Pagamento',
              explanation:
                'Para teres direito a um dividendo, tens de comprar a ação ANTES da Data Ex-Dividendo. Se comprares no próprio dia Ex-Dividendo, o preço já desconta o valor do dividendo e quem recebe o dinheiro é o vendedor anterior.',
            },
            keyTerms: ['CCP (Clearing)', 'CSD (Custódia)', 'DvP', 'T+1 / T+2', 'Novação', 'Netting', 'Euroclear / DTCC'],
            relatedTopicIds: ['ib-orderbook-marketmaking', 'pay-sepa-tips', 'cm-derivatives-swaps'],
            deepQuestions: [
              {
                id: 'q-why-not-t0-instant-stocks',
                question: 'Se uma transferência bancária já é instantânea (10 segundos), porque é que as ações não liquidam já em T+0?',
                category: 'Como funciona',
                level: 'Avançado',
                shortAnswer:
                  'Porque T+0 eliminaria o "Netting" (compensação diária), obrigando bancos e fundos a pré-financiar 100% de cada negócio bruto — o que aumentaria brutalmente a necessidade de liquidez e tornaria o mercado menos líquido e mais caro.',
                detailedExplanation:
                  'Imagina um Market Maker que compra e vende €500 milhões da mesma ação ao longo do dia, terminando o dia com um saldo líquido de apenas €2 milhões:\n• **Com T+1 + Netting**: No final do dia só precisa de movimentar **€2 milhões** em caixa e ações.\n• **Com T+0 bruto**: Teria de ter €500 milhões empatados em liquidez e resolver câmbios FX (ex: investidor europeu a comprar ações nos EUA em dólares) antes de cada clique.\n• Por isso o consenso global evoluiu para T+1 como equilíbrio ótimo entre risco e eficiência de liquidez.',
              },
              {
                id: 'q-card-4-party-model',
                question: 'Quando pago €100 num restaurante com cartão Visa/Mastercard, quem fica com as comissões?',
                category: 'Como funciona',
                level: 'Essencial',
                shortAnswer:
                  'A taxa paga pelo comerciante (MDR) divide-se em 3 fatias: Taxa de Intercâmbio (para o banco do cliente — limitada na UE a 0,2% débito / 0,3% crédito), taxa da rede (Visa/Mastercard) e margem do Adquirente (banco do terminal TPA).',
                detailedExplanation:
                  'O ecossistema de cartões chama-se **Modelo de 4 Partes**:\n• **1. Titular + Banco Emissor (Issuer)**: Emite o cartão, valida saldo/crédito e assume risco de fraude/incumprimento.\n• **2. Comerciante + Banco Adquirente (Acquirer)**: Fornece o TPA/gateway e deposita o dinheiro ao comerciante.\n• **3. Rede / Esquema (Visa, Mastercard, Multibanco/SIBS)**: Define regras e encaminha autorização + compensação.\n• Na UE, o teto legal de *Interchange* (0,2%/0,3%) torna os pagamentos com cartão muito mais baratos para comerciantes do que nos EUA (onde ultrapassa 2%–3% para financiar pontos/milhas).',
              },
            ],
          },
        ],
      },
    ],
  },

  // ============================================================================
  // PILLAR VI — RISCO, CAPITAL & REGULAÇÃO
  // ============================================================================
  {
    id: 'risk-regulation',
    roman: 'VI',
    code: 'RK',
    name: 'Risco, Capital & Regulação',
    shortName: 'Risco & Regulação',
    tagline: 'As muralhas de proteção do sistema financeiro: Basileia, liquidez, stress tests, proteção ao investidor e resiliência digital.',
    roleInSystem:
      'Porque a falência de um banco grande contagia toda a economia real (risco sistémico), a regulação prudencial obriga os bancos a manter almofadas de capital (CET1) e liquidez (LCR), classificar imparidades cedo (IFRS 9), proteger investidores (MiFID II) e resistir a ciberataques (DORA).',
    accentHex: '#8E292B',
    surfaceTint: '#FBF1F1',
    anchorMetric: {
      label: 'CET1 Médio Europa',
      value: '~15,8%',
      context: 'Muito acima do mínimo base de 4,5% + buffers de Basileia',
    },
    connectedPillarIds: [
      { targetId: 'commercial-banking', flowLabel: 'Impõe requisitos CET1, LCR/NSFR e limites de risco de crédito' },
      { targetId: 'central-banking', flowLabel: 'Supervisão única (BCE/MUS) e testes de stress bienais (EBA)' },
      { targetId: 'capital-markets', flowLabel: 'Define regras de transparência (MiFID II) e risco de mercado (VaR)' },
      { targetId: 'payments-clearing', flowLabel: 'Exige resiliência operacional digital (DORA) e controlo AML/KYC' },
    ],
    subAreas: [
      {
        id: 'rk-basel-capital-liquidity',
        code: 'RK.1',
        title: 'Basileia III/IV, Capital (CET1) & Liquidez (LCR/NSFR)',
        tagline: 'Os dois pilares que separam um banco sólido de uma crise: Solvência vs Liquidez.',
        actors: ['Comité de Basileia (BCBS)', 'EBA / BCE (MUS)', 'CRO (Chief Risk Officer)', 'Tesouraria'],
        topics: [
          {
            id: 'rk-cet1-basel',
            code: 'RK-01',
            title: 'CET1, RWA (Ativos Ponderados pelo Risco) & Basileia III/IV',
            subtitle: 'Porque emprestar €100M ao Estado consome menos capital do que emprestar €100M a startups',
            level: 'Essencial',
            plainPortuguese:
              'O rácio CET1 mede a "almofada de capital de máxima qualidade" de um banco face ao risco real dos seus ativos (RWA). Quanto mais arriscado o empréstimo, mais capital próprio o banco tem de reservar para absorver eventuais perdas.',
            executiveSummary:
              'O denominador do rácio de solvência não é o Ativo bruto, mas os **Risk-Weighted Assets (RWA)**: cada ativo recebe um peso de risco (ex: dívida soberana UE 0%, crédito habitação ~35%, PME ~75%–100%, crédito malparado >100%). O **CET1 (Common Equity Tier 1)** — ações ordinárias + lucros retidos — é a primeira linha de absorção de perdas, complementada por **AT1 (CoCos)** e **Tier 2**.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Ponderar cada ativo pelo seu risco (RWA)',
                detail: '€100M em Obrigações do Tesouro (peso 0%) = €0 RWA. €100M em crédito empresarial (peso 100%) = €100M RWA.',
              },
              {
                step: '02',
                title: 'Calcular o Rácio CET1',
                detail: 'CET1 Ratio = Capital CET1 / RWA Total. O mínimo base é 4,5%, mas com buffers (conservação, contracíclico, sistémico e Pilar 2) os bancos europeus mantêm ~13%–16%.',
              },
              {
                step: '03',
                title: 'Hierarquia de Absorção de Perdas',
                detail: 'Em crise, perdem primeiro os acionistas (CET1), depois obrigacionistas subordinados (AT1 e Tier 2), depois dívida sénior — protegendo os depositantes.',
              },
              {
                step: '04',
                title: 'Basileia IV & Output Floor (72,5%)',
                detail: 'Impede que grandes bancos usem modelos internos demasiado otimistas para baixar artificialmente os seus RWA abaixo de 72,5% do método padrão.',
              },
            ],
            numericalExample: {
              title: 'Cálculo prático de CET1 num Banco com €50B de Ativos',
              scenario: 'Ativos diversificados resultam em €25B de RWA (densidade média de risco de 50%).',
              rows: [
                { label: 'Ativo Total do Balanço', value: '€50.000M' },
                { label: 'RWA (Ativos Ponderados pelo Risco)', value: '€25.000M', note: 'Densidade de risco 50%' },
                { label: 'Capital CET1 (Ações + Reservas)', value: '€3.750M', highlight: 'accent' },
                { label: 'Rácio CET1 = €3.750M / €25.000M', value: '15,0%', highlight: 'positive', note: 'Sólido acima dos requisitos (~10%–11%)' },
              ],
              takeaway:
                'Um banco pode aumentar o seu rácio CET1 de duas formas: retendo lucros/aumentando capital (sobe numerador) ou vendendo/reduzindo crédito arriscado (desce denominador RWA).',
            },
            watchOutFor: {
              title: 'Esquecer o Leverage Ratio (sem ponderação de risco)',
              contrastWith: 'CET1 (Ponderado) vs Leverage Ratio (Bruto)',
              explanation:
                'Se um banco comprasse €100B só em dívida pública com peso 0%, teria CET1 "infinito"! Para evitar esse truque, Basileia III criou também o **Leverage Ratio** mínimo de 3% sobre o ativo total NÃO ponderado.',
            },
            keyTerms: ['CET1', 'RWA', 'AT1 (CoCos)', 'Tier 2', 'Basileia III / IV', 'Output Floor', 'Leverage Ratio'],
            relatedTopicIds: ['rk-liquidity-lcr', 'bk-balance-sheet', 'rk-dora-mifid-resolution'],
            deepQuestions: [
              {
                id: 'q-credit-suisse-at1',
                question: 'O que são obrigações AT1 ("CoCos") e porque causou choque mundial o que aconteceu no Credit Suisse em 2023?',
                category: 'Crise & Risco',
                level: 'Avançado',
                shortAnswer:
                  'AT1 (Additional Tier 1) são obrigações perpétuas de alto cupão que se convertem em ações ou são reduzidas a zero se o capital do banco cair abaixo de um gatilho. No resgate do Credit Suisse, a autoridade suíça zerou $17B em AT1 preservando parte do valor aos acionistas — invertendo a ordem habitual.',
                detailedExplanation:
                  'Os títulos **AT1 (Contingent Convertibles / CoCos)** foram criados após 2008 para absorver perdas antes dos contribuintes.\n• Normalmente, os acionistas (CET1) são zerados PRIMEIRO e só depois os detentores de AT1 sofrem perdas.\n• No caso suíço (março 2023), os prospetos dos AT1 do Credit Suisse tinham uma cláusula específica de *viability event* que permitiu à FINMA cancelar 100% dos AT1 ($17B) enquanto a UBS pagou ~$3B em ações aos acionistas.\n• O BCE e a EBA emitiram imediatamente um comunicado conjunto garantindo que **na União Europeia os acionistas absorvem sempre perdas antes dos AT1**.',
              },
            ],
          },
          {
            id: 'rk-liquidity-lcr',
            code: 'RK-02',
            title: 'Liquidez (LCR & NSFR) vs Solvência',
            subtitle: 'A distinção mais crítica em crises bancárias: ter património vs ter dinheiro hoje',
            level: 'Essencial',
            plainPortuguese:
              'Solvência é ter mais ativos do que dívidas no longo prazo; Liquidez é ter dinheiro vivo ou ativos vendáveis HOJE para pagar a quem quer levantar depósitos. Um banco pode ser solvente no papel e ainda assim colapsar em 48 horas se ficar sem liquidez.',
            executiveSummary:
              'Após 2008, Basileia III introduziu dois rácios de liquidez vinculativos: **LCR (Liquidity Coverage Ratio ≥ 100%)**, que exige ativos líquidos de alta qualidade (HQLA — reservas no BCE e dívida pública líquida) suficientes para sobreviver a 30 dias de stress severo de levantamentos; e **NSFR (Net Stable Funding Ratio ≥ 100%)**, que assegura estabilidade de financiamento no horizonte de 1 ano.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Colchão HQLA (High-Quality Liquid Assets)',
                detail: 'Reservas no BCE + Obrigações soberanas AAA/AA facilmente convertíveis em cash sem grande perda.',
              },
              {
                step: '02',
                title: 'Cenário de Stress LCR (30 dias)',
                detail: 'Calculam-se saídas esperadas sob stress: depósitos de retalho segurados saem pouco (5%), depósitos corporativos não segurados saem depressa (40%–100%).',
              },
              {
                step: '03',
                title: 'Horizonte Estrutural (NSFR — 1 ano)',
                detail: 'Impede bancos de financiar créditos de 20 anos com dívida interbancária que vence todas as semanas.',
              },
              {
                step: '04',
                title: 'Última Linha: Janela de Liquidez do Banco Central',
                detail: 'Se houver pânico temporário num banco solvente, o banco central aceita empréstimos/obrigações como colateral (ELA) e empresta cash.',
              },
            ],
            numericalExample: {
              title: 'LCR de um Banco Saudável vs Stress Digital',
              scenario: 'Banco com €18B em HQLA e saídas líquidas estimadas de €12B num cenário de stress de 30 dias.',
              rows: [
                { label: 'HQLA (Reservas BCE + Dívida Pública Líquida)', value: '€18.000M', highlight: 'positive' },
                { label: 'Saídas Líquidas Estressadas (30 dias)', value: '€12.000M' },
                { label: 'LCR = €18.000M / €12.000M', value: '150%', highlight: 'accent', note: 'Mínimo legal: 100%' },
                { label: 'Risco moderno (Era Mobile)', value: 'Corridas em horas', highlight: 'negative', note: 'SVB perdeu 25% dos depósitos num único dia!' },
              ],
              takeaway:
                'Na era das apps bancárias e redes sociais, uma corrida aos depósitos que em 1929 levava 2 semanas hoje acontece em 6 horas via smartphone.',
            },
            watchOutFor: {
              title: 'Usar "liquidez" e "solvência" como sinónimos',
              contrastWith: 'Falta de Cash Hoje vs Falência Patrimonial',
              explanation:
                'Imagina tens uma casa de €500.000 sem dívidas mas só €20 na carteira e precisas de pagar €5.000 hoje: és **solvente**, mas **ilíquido**. Em banca, iliquidez aguda depressa vira insolvência se fores forçado a vender ativos ao desbarato (*fire sales*).',
            },
            keyTerms: ['LCR', 'NSFR', 'HQLA', 'Solvência vs Liquidez', 'Bank Run', 'ELA'],
            relatedTopicIds: ['rk-cet1-basel', 'bk-balance-sheet', 'cm-bonds-yield-price'],
            deepQuestions: [
              {
                id: 'q-liquidity-vs-solvency',
                question: 'Um banco com lucros positivos pode mesmo falir por falta de liquidez?',
                category: 'Crise & Risco',
                level: 'Essencial',
                shortAnswer:
                  'Sim! Lucros são contabilísticos e entram ao longo do ano; se os depositantes levantarem em massa num único dia e o banco não conseguir converter ativos em caixa sem perdas catastróficas, o banco fecha portas mesmo tendo apresentado lucros no trimestre anterior.',
                detailedExplanation:
                  'A falência bancária quase sempre se manifesta primeiro como um problema de liquidez:\n• **1.** Rumores ou perdas não realizadas em obrigações assustam grandes depositantes (especialmente empresas acima do limite segurado de €100k/$250k).\n• **2.** Saídas massivas esgotam as reservas no banco central.\n• **3.** O banco tenta vender carteira de obrigações com desconto, cristalizando prejuízos que consomem o capital CET1.\n• **4.** Sem colateral suficiente nem compradores, o supervisor declara o banco *Failing or Likely to Fail* (FOLTF).',
              },
            ],
          },
        ],
      },
      {
        id: 'rk-risks-compliance',
        code: 'RK.2',
        title: 'Risco de Crédito, Mercado & Regulação Europeia',
        tagline: 'IFRS 9, VaR, Stress Tests e o triângulo regulatório europeu: DORA, MiFID II e Resolução (Bail-in).',
        actors: ['EBA / ESMA', 'CMVM / Banco de Portugal', 'CUR / SRB (Resolução)', 'Equipas de Risco & Compliance'],
        topics: [
          {
            id: 'rk-credit-npl-ifrs9',
            code: 'RK-03',
            title: 'Risco de Crédito (PD, LGD, IFRS 9) & Risco de Mercado (VaR)',
            subtitle: 'Como os bancos medem matematicamente quanto podem perder amanhã',
            level: 'Avançado',
            plainPortuguese:
              'Para cada empréstimo, o banco calcula a probabilidade de falhar (PD) e quanto perde se falhar após vender garantias (LGD), constituindo provisões antecipadas (IFRS 9). Para carteiras de trading, usa o VaR para estimar a perda máxima num dia normal de mercado.',
            executiveSummary:
              'A norma contabilística **IFRS 9** mudou a banca ao exigir provisões por **Perda Esperada (ECL)** em 3 estágios (Stage 1: normal, provisão a 12 meses; Stage 2: agravamento significativo de risco, provisão para toda a vida do crédito; Stage 3: incumprimento / **NPL**). No risco de mercado, o **Value at Risk (VaR)** estima a perda máxima num dado intervalo de confiança (ex: 99% a 10 dias), complementado por **Expected Shortfall** e **Stress Tests** para eventos extremos de cauda.',
            howItWorksSteps: [
              {
                step: '01',
                title: 'Três Variáveis do Risco de Crédito',
                detail: 'PD (Probabilidade de Incumprimento) × LGD (Severidade da Perda) × EAD (Exposição no momento da falha) = Perda Esperada (EL).',
              },
              {
                step: '02',
                title: 'Estágios IFRS 9 (Antecipação)',
                detail: 'Os bancos não esperam que o cliente deixe de pagar 90 dias para registar perdas — provisionam logo na concessão (Stage 1) e agravam ao primeiro sinal (Stage 2).',
              },
              {
                step: '03',
                title: 'Risco de Mercado: VaR & Cauda Gorda',
                detail: 'Um VaR 99% diário de €5M diz que em 99 de cada 100 dias a perda não passa €5M — mas não diz o tamanho do estrago no 1% pior (crises)!',
              },
              {
                step: '04',
                title: 'Stress Tests Bienais (EBA / BCE)',
                detail: 'Simulam recessão severa, queda de 20% no imobiliário e choque de taxas durante 3 anos para verificar se o CET1 aguenta.',
              },
            ],
            numericalExample: {
              title: 'Cálculo de Perda Esperada (Expected Loss) numa Carteira',
              scenario: 'Carteira de €100M em crédito a PMEs sem hipoteca.',
              rows: [
                { label: 'EAD (Exposição Total)', value: '€100,0M' },
                { label: 'PD (Probabilidade anual de default)', value: '2,0%' },
                { label: 'LGD (Perda após recuperação)', value: '45,0%', note: 'Recupera 55%' },
                { label: 'Perda Esperada (EL = EAD × PD × LGD)', value: '€0,90M / ano (90 bps)', highlight: 'accent', note: 'Tem de entrar no preço (spread)!' },
              ],
              takeaway:
                'O spread que um banco cobra num crédito tem de cobrir: Perda Esperada (90 bps) + Custo Operacional + Remuneração do Capital CET1 imobilizado.',
            },
            watchOutFor: {
              title: 'Confiar cegamente no VaR em dias de pânico',
              contrastWith: 'Dias Normais (99%) vs Eventos Extremos (Tail Risk)',
              explanation:
                'O VaR olha para o retrovisor (volatilidade histórica recente). Em crises financeiras (2008, Covid março 2020), correlações saltam para 1 e ocorrem perdas "impossíveis" — daí a obrigatoriedade do Expected Shortfall e Stress Tests.',
            },
            keyTerms: ['PD / LGD / EAD', 'IFRS 9 (Stage 1-3)', 'NPL (Malparado)', 'VaR', 'Expected Shortfall', 'Stress Test'],
            relatedTopicIds: ['rk-cet1-basel', 'bk-nim-profitability', 'rk-dora-mifid-resolution'],
            deepQuestions: [
              {
                id: 'q-what-is-npl-ratio',
                question: 'O que é o rácio de NPL (Non-Performing Loans) e porque os bancos vendem carteiras de malparado com 70% de desconto?',
                category: 'Como funciona',
                level: 'Intermédio',
                shortAnswer:
                  'NPL é crédito com atraso superior a 90 dias ou improvável de ser pago. Como consome muitíssimo capital regulatório (RWA) e distrai gestão, os bancos preferem vendê-lo a fundos especializados para limpar o balanço e libertar capital.',
                detailedExplanation:
                  'Quando um crédito entra em Stage 3 (NPL):\n• O regulador (BCE) impõe um calendário rígido de provisionamento (NPL Backstop) até cobrir 100% da exposição.\n• Se um banco já provisionou 75% de um crédito de €100 (valor líquido no balanço = €25) e o vende a um fundo por €28, na verdade regista um **ganho contabilístico de +€3** e liberta RWA imediatamente!',
              },
            ],
          },
          {
            id: 'rk-dora-mifid-resolution',
            code: 'RK-04',
            title: 'DORA, MiFID II, AML/KYC & Resolução Bancária (Bail-in)',
            subtitle: 'As 4 grandes leis europeias que governam tecnologia, investidores, crime financeiro e falências',
            level: 'Essencial',
            plainPortuguese:
              'MiFID II protege quem investe contra produtos desadequados; AML/KYC combate branqueamento de capitais; DORA exige que o IT e a Cloud bancária resistam a ciberataques graves; e o regime de Bail-in garante que em falências pagam primeiro acionistas e credores — não os contribuintes.',
            executiveSummary:
              'A arquitetura regulatória europeia pós-2008 assenta na **União Bancária** (Supervisão Única pelo BCE + Mecanismo Único de Resolução/SRB) complementada por diretivas transversais: **MiFID II** (transparência de custos e teste de adequação ao cliente), **AMLD / AMLA** (prevenção de branqueamento e sanções), **PSD2/PSD3** (Open Banking e segurança de pagamentos) e **DORA** (em vigor desde janeiro de 2025, regulando resiliência digital, testes TLPT e risco de fornecedores Cloud/ICT).',
            howItWorksSteps: [
              {
                step: '01',
                title: 'MiFID II · Proteção do Investidor',
                detail: 'Obriga bancos/corretoras a avaliar o perfil de risco do cliente, divulgar todos os custos ex-ante e garantir "Best Execution".',
              },
              {
                step: '02',
                title: 'AML / KYC · Integridade do Sistema',
                detail: 'Conheça o seu Cliente (identidade, origem de fundos, beneficiário efetivo) + monitorização contínua de transações suspeitas e listas de sanções.',
              },
              {
                step: '03',
                title: 'DORA · Resiliência Operacional Digital',
                detail: 'Equipara risco tecnológico a risco financeiro: exige RTO/RPO testados, reporte rápido de incidentes e supervisão direta de fornecedores críticos de Cloud.',
              },
              {
                step: '04',
                title: 'Resolução & MREL (Bail-in vs Bail-out)',
                detail: 'Obriga bancos a emitir dívida absorvedora de perdas (MREL) para recapitalizar o banco internamente (Bail-in) em fim de semana de crise sem dinheiro público.',
              },
            ],
            numericalExample: {
              title: 'Mapa Rápido das 4 Siglas Regulatórias na Banca Europeia',
              scenario: 'Quem protege o quê no ecossistema bancário e de mercados.',
              rows: [
                { label: 'MiFID II (Mercados)', value: 'Investidores', note: 'Adequação, custos transparentes, Best Execution' },
                { label: 'DORA (Digital)', value: 'Sistemas & Cloud', highlight: 'accent', note: 'Continuidade operacional & ciber-resiliência' },
                { label: 'AML / KYC', value: 'Integridade', note: 'Anti-branqueamento, sanções e financiamento terrorismo' },
                { label: 'BRRD / Bail-in (MREL)', value: 'Contribuintes', highlight: 'positive', note: 'Credores absorvem perdas antes do Estado' },
              ],
              takeaway:
                'Hoje a regulação bancária cruza totalmente com a Arquitetura de IT: cumprir DORA, BCBS 239 (dados de risco) e PSD2 define diretamente como os sistemas do banco são desenhados.',
            },
            watchOutFor: {
              title: 'Confundir Bail-out com Bail-in',
              contrastWith: 'Resgate Público (Bail-out) vs Recapitalização Interna (Bail-in)',
              explanation:
                'Em 2008–2012 dominaram os **Bail-outs** (Estado injeta dinheiro dos contribuintes no banco). A legislação europeia atual impõe **Bail-in**: convertem-se dívidas de credores/acionistas em capital para salvar funções críticas sem usar dinheiro público.',
            },
            keyTerms: ['DORA', 'MiFID II', 'AML / KYC', 'Bail-in vs Bail-out', 'MREL', 'SRB / União Bancária', 'BCBS 239'],
            relatedTopicIds: ['rk-cet1-basel', 'pay-sepa-tips', 'bk-credit-tan-taeg'],
            deepQuestions: [
              {
                id: 'q-why-bank-asks-source-of-funds',
                question: 'Porque é que o banco me bloqueia ou pede comprovativos da origem do dinheiro quando recebo ou transfiro um valor elevado?',
                category: 'Como funciona',
                level: 'Essencial',
                shortAnswer:
                  'Por obrigação legal estrita de prevenção de branqueamento de capitais (AML/KYC). O banco é legalmente obrigado a comprovar a origem lícita dos fundos sob pena de multas milionárias ou perda de licença.',
                detailedExplanation:
                  'Os bancos correm sistemas automáticos de monitorização de transações que disparam alertas quando um movimento foge ao perfil histórico do cliente (ex: transferência grande de país terceiro, vendas de cripto ou imóveis).\n• O banco tem dever legal de diligência reforçada (pedir escritura, recibos de vencimento, declaração de IRS ou venda de ativos).\n• Em caso de suspeita fundamentada, o banco é obrigado por lei a reportar à UIF (Unidade de Informação Financeira) e é proibido de avisar o cliente (*tipping-off*).',
              },
            ],
          },
        ],
      },
    ],
  },
];
