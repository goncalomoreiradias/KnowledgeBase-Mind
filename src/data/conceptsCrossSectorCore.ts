import type { Concept } from '../types/schema';

/**
 * 7 Sector-Agnostic Raw-Material IT Concepts that unlock real-world implementations
 * across Energy/Utilities, Telecom/Media, Banking/Fintech, Retail/Logistics,
 * Industry 4.0, Aviation/Mobility, Healthcare, and Enterprise Platform Engineering.
 */
export const CONCEPTS_CROSS_SECTOR_CORE: Concept[] = [
  {
    id: 'iot-mqtt-scada-edge',
    name: 'IoT, MQTT, SCADA/OT & Edge Computing',
    shortName: 'IoT / SCADA / Edge',
    domainId: 'infra-compute',
    submapIds: ['case-energy-smartgrid', 'case-industry-mobility-health', 'cloud-datacenter'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'radio',
    tags: ['iot', 'mqtt', 'scada', 'ot', 'edge', 'opc-ua', 'plc', 'smart-grid', 'industria-40', 'purdue'],
    aliases: ['Industrial IoT (IIoT)', 'OT/IT Convergence', 'Edge Gateway', 'MQTT Broker', 'Modelo Purdue'],
    oneLiner:
      'Liga milhões de sensores, contadores e máquinas industriais (OT) à Cloud/IT através de protocolos leves (MQTT/OPC-UA) e computação local na Edge.',
    shortDescription:
      'No mundo físico — subestações elétricas, fábricas automóveis, antenas 5G, camiões refrigerados ou monitores hospitalares — os dispositivos têm pouca bateria, redes intermitentes e exigem respostas em milissegundos. A camada **Edge & IoT** agrega protocolos industriais (Modbus, OPC-UA, DLMS/COSEM) localmente e comunica com a Cloud por **MQTT sobre mTLS**, mantendo a rede operacional (OT) estritamente isolada da rede corporativa (IT).',
    whyItExists:
      'HTTP/REST é demasiado pesado para milhões de dispositivos em 2G/NB-IoT/PLC e uma fábrica ou subestação não pode parar se a fibra até à Cloud cair. O processamento na Edge garante autonomia local, filtra ruído (reduzindo 95% do tráfego) e protege máquinas físicas contra ciberataques vindos do IT.',
    businessAnalogy:
      'Um controlador de tráfego local num cruzamento (Edge/PLC) muda os semáforos em tempo real mesmo se a central da cidade ficar sem internet; entretanto, envia resumos leves por rádio (MQTT) ao centro de controlo (Cloud) para otimizar a cidade inteira.',
    deepDive:
      '**MQTT** usa Pub/Sub sobre uma única ligação TCP persistente (cabeçalho mínimo de 2 bytes) com 3 níveis de QoS (`QoS 0` fire-and-forget, `QoS 1` at-least-once com `PUBACK`, `QoS 2` exactly-once em 4 passos), *Keep-Alive*, *Last Will and Testament (LWT)* para detetar quedas instantâneas e autenticação mTLS com certificado X.509 por dispositivo. Em ambientes industriais e de energia aplica-se o **Modelo Purdue (IEC 62443)**: Nível 0–2 (sensores, PLCs, SCADA) isolados por uma **IDMZ (Industrial DMZ)** com Data Diodes ou brokers unidirecionais antes de chegar ao IT/Cloud (Nível 4–5). Na **Edge**, runtimes como AWS IoT Greengrass, Azure IoT Edge ou K3s executam inferência ML local (ex: visão computacional para defeitos) sem depender de latência WAN.',
    historicalContext:
      'SCADA e PLCs nasceram nos anos 70–80 em redes série fechadas sem criptografia (Modbus, Profibus) assumindo isolamento físico ("air-gap"). A necessidade de telemetria em tempo real, manutenção preditiva e redes elétricas bidirecionais (painéis solares + carregadores EV) forçou a convergência OT/IT segura via MQTT, OPC-UA e Zero Trust industrial.',
    howItWorks: [
      'Sensores, contadores inteligentes ou PLCs leem variáveis físicas (tensão, temperatura, vibração) em ciclos de milissegundos a 15 minutos.',
      'Um **Edge Gateway / Concentrador** (ex: subestação ou linha de montagem) traduz protocolos OT (OPC-UA, Modbus, DLMS) e executa regras críticas ou modelos ML localmente.',
      'O Gateway abre uma sessão persistente **MQTT over TLS 1.3 (porta 8883)** autenticada por certificado X.509 único de hardware (TPM/HSM).',
      'O **MQTT Broker** (ex: EMQX, HiveMQ, AWS IoT Core) recebe milhões de mensagens por segundo e aplica *Topic Rules* para rotear para **Kafka**, **Time-Series DB** ou alertas.',
      'Comandos descendentes (ex: corte remoto de potência, atualização OTA de firmware) passam por filas assinadas (*Device Shadow / Digital Twin*) com aprovação e rollback automático.',
    ],
    comparisons: [
      {
        targetName: 'HTTP / REST Polling',
        targetConceptId: 'http-https',
        difference:
          'HTTP exige cabeçalhos verbosos e pedido iniciado pelo cliente; MQTT mantém ligação persistente bidirecional com overhead mínimo de 2 bytes e push imediato.',
        whenToUse:
          'Usa MQTT para telemetria contínua, redes móveis/NB-IoT/LoRaWAN e comandos push; usa HTTP apenas para chamadas ocasionais ou upload de ficheiros grandes.',
      },
      {
        targetName: 'Apache Kafka (Event Streaming)',
        targetConceptId: 'event-streaming',
        difference:
          'Kafka é otimizado para dezenas de milhares de ligações de alta largura de banda entre servidores; um MQTT Broker suporta milhões de ligações fracas simultâneas com tópicos hierárquicos dinâmicos.',
        whenToUse:
          'Usa MQTT Broker na fronteira com milhões de dispositivos e faz ponte (bridge) direta para Kafka no backbone de processamento.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'aws',
        vendorName: 'AWS',
        productName: 'AWS IoT Core & Greengrass',
        role: 'MQTT Broker gerido à escala de milhões + runtime Edge',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'azure',
        vendorName: 'Microsoft Azure',
        productName: 'Azure IoT Hub & IoT Edge',
        role: 'Digital Twins, gestão de frota e módulos Docker na Edge',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'kafka',
        vendorName: 'EMQX / HiveMQ + Kafka',
        productName: 'MQTT Enterprise Broker → Kafka',
        role: 'Ingestão agnóstica de telemetria OT/IoT para streaming',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'linux',
        vendorName: 'Linux Foundation / K3s',
        productName: 'Embedded Linux + K3s Edge',
        role: 'Sistema operativo e orquestração leve em gateways de campo',
        cloudOrOnPrem: 'On-Prem',
      },
    ],
    realWorldExamples: [
      'Energia (EDP / E-REDES): mais de 6 milhões de contadores inteligentes (Smart Meters) comunicam leituras a cada 15 min via PLC/GPRS até concentradores de posto de transformação e head-end systems.',
      'Indústria Automóvel (Autoeuropa / Bosch): PLCs via OPC-UA enviam vibração e soldadura a gateways Edge na fábrica que correm visão computacional em <20 ms sem sair da LAN OT.',
      'Retalho & Logística (Sonae / Maersk): sensores IoT em câmaras frigoríficas e contentores enviam temperatura via MQTT/NB-IoT disparando alertas antes de estragar mercadoria.',
    ],
    keyTakeaway:
      'Nunca ligues uma rede OT/SCADA diretamente à internet nem uses Kafka como broker de milhões de sensores: **Edge Gateway (OPC-UA/Modbus) → IDMZ → MQTT over mTLS → Kafka/Time-Series**.',
    failureModes: [
      {
        symptom: 'Tempestade de reconexões (Thundering Herd) derruba o MQTT Broker após corte elétrico regional.',
        rootCause:
          '500 000 contadores ou equipamentos tentam fazer handshake TLS 1.3 no mesmo segundo quando a energia regressa.',
        mitigation:
          'Implementar *Exponential Backoff + Jitter* aleatório no firmware dos dispositivos, TLS Session Resumption e rate-limiting por zona no Load Balancer.',
      },
      {
        symptom: 'Ataque ransomware na rede corporativa (IT) propaga-se e paralisa linhas de produção ou subestações (OT).',
        rootCause:
          'Acesso RDP/SMB aberto entre VLAN corporativa e servidores SCADA sem segregação Purdue/IDMZ.',
        mitigation:
          'Aplicar segmentação IEC 62443 com firewalls industriais dedicados, *jump hosts* com MFA físico, zero tráfego direto IT→OT e Data Diodes para telemetria unidirecional.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Porque não usar simplesmente uma API REST (`POST /readings`) num contador elétrico ou sensor industrial?',
        answer:
          'Numa ligação celular NB-IoT ou rede PLC, cada handshake TCP + TLS + cabeçalhos HTTP desperdiça bateria e largura de banda, além de impedir o servidor de enviar comandos instantâneos ao dispositivo atrás de NAT. Com MQTT, o dispositivo mantém uma ligação leve de 2 bytes de cabeçalho e recebe comandos push em milissegundos.',
      },
      {
        level: 'Sénior',
        question: 'Quando escolher MQTT `QoS 1` em vez de `QoS 2` em telemetria massiva?',
        answer:
          '`QoS 2` requer 4 pacotes (`PUBLISH → PUBREC → PUBREL → PUBCOMP`) e estado persistente no broker, reduzindo o throughput em mais de 60%. Em produção usa-se quase sempre `QoS 1` (at-least-once) combinado com chaves idempotentes (`device_id + timestamp_bucket`) na camada de ingestão/Time-Series.',
      },
      {
        level: 'Staff',
        question: 'Como garantir atualizações OTA (Over-The-Air) seguras sem "brickar" 1 milhão de equipamentos em campo?',
        answer:
          'Usa partições **A/B imutáveis** no firmware (se a partição B falhar o health-check após reboot, o bootloader reverte automaticamente para A), assinatura criptográfica com chaves offline (HSM), e rollout canário por anéis (0,1% → 1% → 10% → 100%) monitorizando taxa de reconexão.',
      },
    ],
    productionMetrics: [
      { label: 'Overhead mínimo pacote MQTT', value: '2 bytes', note: 'vs. ~400–800 bytes HTTP/1.1' },
      { label: 'Ligações por cluster MQTT', value: '1M – 10M+', note: 'Com EMQX / AWS IoT Core' },
      { label: 'Latência controlo local Edge', value: '< 10 ms', note: 'Autónomo mesmo offline' },
    ],
  },

  {
    id: 'video-streaming-hls-drm',
    name: 'Streaming Vídeo (HLS/DASH), Transcoding & DRM',
    shortName: 'Streaming Vídeo & DRM',
    domainId: 'software-mobile',
    submapIds: ['case-telco-iptv-5g', 'networking-protocols'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'waves',
    tags: ['hls', 'dash', 'abr', 'drm', 'widevine', 'fairplay', 'iptv', 'multicast', 'cdn', 'video', 'box-tv'],
    aliases: ['Adaptive Bitrate (ABR)', 'IPTV & OTT', 'MPEG-DASH / HLS', 'Multi-CDN Video', 'Transcoding Pipeline'],
    oneLiner:
      'Entrega vídeo em direto e on-demand a milhões de boxes TV, telemóveis e browsers com adaptação automática de qualidade (ABR), baixa latência e proteção antipirataria (DRM).',
    shortDescription:
      'Quando vês um jogo de futebol em direto na Box da operadora (MEO, NOS, Vodafone) ou uma série em 4K numa app OTT, o vídeo não é um ficheiro único: é partido em segmentos de 2 a 6 segundos em múltiplas resoluções (**ABR Ladder**), cifrado por **DRM** (Widevine, FairPlay, PlayReady) e servido via **IPTV Multicast** na rede fixa ou **HTTP Live Streaming (HLS / MPEG-DASH)** através de CDNs distribuídas.',
    whyItExists:
      'Um único stream 4K consome ~15–25 Mbps; servir 2 milhões de espectadores em simultâneo num dérbi exigiria 40 Tbps, derretendo qualquer datacenter central. O segmentamento HTTP cacheável em CDN, o Multicast IP dentro da rede da operadora e o ABR garantem zero buffering mesmo quando a rede 5G/Wi-Fi oscila.',
    businessAnalogy:
      'Em vez de enviar um livro inteiro de 1 000 páginas de uma vez, a gráfica envia capítulos de 2 páginas em versão HD, Média e Leve; se o correio abrandar, recebes o capítulo seguinte em versão leve para nunca parares de ler.',
    deepDive:
      'O pipeline começa no **Ingest** (SRT/RTMP/SDI vindo do estádio ou estúdio), passa por **Transcoders** (FFmpeg/GPU NVENC/AWS MediaLive) que geram a *Encoding Ladder* (360p a 4K HDR em H.264/HEVC/AV1), seguido pelo **Origin Packager** que cria playlists **HLS (`.m3u8`)** e **DASH (`.mpd`)** com segmentos CMAF (`.m4s`) cifrados via CENC. Em redes de operadoras Telecom (Altice/MEO, NOS), os canais lineares de TV na Box usam frequentemente **IPTV Multicast (IGMPv3/PIM-SM)** para os canais top (um único fluxo replicado nos routers de acesso para 500k boxes) combinado com **Unicast ABR** para *Time-Shift* (voltar atrás 7 dias), gravações na Cloud (nPVR) e apps OTT. Para reduzir o atraso do "vizinho a festejar o golo primeiro", usa-se **LL-HLS / LL-DASH** (chunks parciais de 200–500 ms).',
    historicalContext:
      'A TV passou do sinal analógico/DVB-C/Satélite para IPTV gerido em fibra (anos 2000) e depois para OTT sobre HTTP aberto (HLS criado pela Apple em 2009 e MPEG-DASH em 2012), convergindo hoje para **CMAF** (um único formato de segmento compatível com HLS e DASH, cortando custos de cache em 50%).',
    howItWorks: [
      'O sinal de origem (câmara/estúdio via SRT ou fibra SDI) entra no **Transcoder**, que codifica simultaneamente 6–8 perfis de bitrate (ex: 400 kbps até 18 Mbps 4K).',
      'O **Packager (Origin)** corta o vídeo em segmentos CMAF de 2–4 s, cifra-os com chaves AES-128 rotativas e gera o manifesto `.m3u8` (HLS) ou `.mpd` (DASH).',
      'A **CDN / Edge Cache** (ou **Multicast** na rede da operadora) distribui os segmentos a partir de PoPs a <10 ms do utilizador.',
      'O **Player** (Box TV, iOS, Android, Web) obtém uma licença do **Servidor DRM** (Widevine/FairPlay/PlayReady) após validar a subscrição via JWT/API.',
      'O algoritmo **ABR** no player mede o throughput real a cada segmento e sobe ou desce a qualidade automaticamente sem interromper a reprodução.',
    ],
    comparisons: [
      {
        targetName: 'IPTV Multicast vs. OTT Unicast (HLS/DASH)',
        targetConceptId: 'cdn-edge',
        difference:
          'IPTV Multicast envia 1 único fluxo na rede da operadora para milhares de boxes em simultâneo (latência ~1–2 s, custo de banda constante); OTT Unicast usa HTTP/CDN (funciona em qualquer internet/5G, mas cada espectador consome banda dedicada no último salto).',
        whenToUse:
          'Operadoras combinam ambos: Multicast na fibra própria para canais lineares em direto na Box, e OTT/ABR para apps móveis, gravações 7 dias e Web.',
      },
      {
        targetName: 'WebRTC (Comunicação em Tempo Real)',
        targetConceptId: 'tcp-ip',
        difference:
          'WebRTC atinge latência sub-500 ms bidirecional via UDP/SRTP, mas não é cacheável em CDN HTTP e custa 10× mais por espectador em escala massiva.',
        whenToUse:
          'Usa WebRTC para videochamadas (telemedicina, Teams), leilões ou apostas ao vivo; usa LL-HLS/DASH para broadcast de milhares/milhões de espectadores.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'aws',
        vendorName: 'AWS Elemental',
        productName: 'MediaLive + MediaPackage + CloudFront',
        role: 'Pipeline completo de transcoding live, empacotamento CMAF e CDN',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'cloudflare',
        vendorName: 'Cloudflare / Fastly / Akamai',
        productName: 'Multi-CDN Video Delivery',
        role: 'Distribuição Edge de segmentos HLS/DASH em escala de Tbps',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'nvidia',
        vendorName: 'NVIDIA',
        productName: 'NVENC GPU Transcoding',
        role: 'Codificação H.264/HEVC/AV1 acelerada por hardware',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'nginx',
        vendorName: 'NGINX / Varnish / Traffic Server',
        productName: 'ISP Open-Connect / Edge Origin Shield',
        role: 'Caches de vídeo instalados dentro da rede do ISP (peering local)',
        cloudOrOnPrem: 'On-Prem',
      },
    ],
    realWorldExamples: [
      'Telecom (Altice/MEO, NOS): combinam IPTV Multicast na rede FTTH para zapping rápido na Box, nPVR (gravações automáticas 7 dias) em object storage + CDN própria e apps Android TV/Apple TV via HLS/DASH + DRM.',
      'Streaming Global (Netflix Open Connect): coloca servidores de cache físicos dentro dos datacenters das operadoras locais (ISPs) reduzindo custos de trânsito internacional a quase zero.',
      'Saúde & Educação: plataformas de telemedicina e cirurgias remotas usam WebRTC para interação sub-segundo e gravação HLS cifrada para arquivo clínico.',
    ],
    keyTakeaway:
      'Vídeo à escala não é streaming contínuo — são **micro-ficheiros HTTP imutáveis (CMAF 2 s)** altamente cacheáveis em Multi-CDN, protegidos por **DRM separado do transporte** e adaptados no cliente via **ABR**.',
    failureModes: [
      {
        symptom: 'Saturação do Servidor de Licenças DRM ao minuto 0 de um jogo grande impede novos utilizadores de abrir o stream.',
        rootCause:
          '300 000 boxes/apps abrem o canal nos 2 minutos antes do pontapé de saída, disparando pedidos simultâneos não-cacheáveis ao License Server + API de Entitlements.',
        mitigation:
          'Pré-aquecer (pre-fetch) tokens de entitlement e licenças DRM em background, cachear permissões de pacote em Redis Edge e usar *license renewal jitter*.',
      },
      {
        symptom: 'Origem colapsa (Origin Meltdown) durante um pico de audiências apesar de haver CDN.',
        rootCause:
          'Query strings únicas por utilizador (`?user_id=123`) no URL dos segmentos quebram a Cache Key da CDN, transformando 99% HIT em 100% MISS.',
        mitigation:
          'Normalizar Cache Keys removendo parâmetros de utilizador nos segmentos `.m4s`, colocar *Origin Shield* dedicado e autenticar via *Signed Cookies* ou tokens na Edge.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Porque é que o vizinho que vê na Box por cabo festeja o golo 20 segundos antes de quem vê na app do telemóvel?',
        answer:
          'O broadcast tradicional (DVB/IPTV Multicast) tem atraso de 1–3 s. O streaming HLS/DASH clássico acumula 3 a 4 segmentos de 6 s em buffer no player para evitar paragens (~20–30 s). Com **Low-Latency HLS/DASH (CMAF chunks de 200–500 ms)** esse atraso já cai para 3–5 s.',
      },
      {
        level: 'Sénior',
        question: 'Como funciona o zapping instantâneo (<500 ms) numa Box IPTV/OTT?',
        answer:
          'O stream tem de ter *IDR Keyframes* frequentes (GOP de 1–2 s); em IPTV usa-se **Fast Channel Change (FCC)**, onde um servidor envia um burst unicast acelerado a partir do último keyframe antes de a Box se juntar ao grupo Multicast IGMP.',
      },
      {
        level: 'Staff',
        question: 'Porque usam grandes operadoras e plataformas OTT uma arquitetura **Multi-CDN** com steering dinâmico?',
        answer:
          'Nenhuma CDN única tem a melhor performance em todos os ISPs/países e uma falha numa CDN durante um evento pago é catastrófica. Um *CDN Steering Engine* recolhe telemetria QoE real dos players (rebuffer ratio, TTFB) e redireciona manifestos dinamicamente via DNS ou *HLS Content Steering*.',
      },
    ],
    productionMetrics: [
      { label: 'Cache Hit Ratio alvo na CDN', value: '> 98%', note: 'Abaixo de 95% a origem sofre' },
      { label: 'Latência LL-HLS / LL-DASH', value: '3 – 5 s', note: 'vs. 20–35 s em HLS clássico' },
      { label: 'Bitrate típico 1080p / 4K', value: '5 / 18 Mbps', note: 'Com HEVC/AV1 reduz ~35%' },
    ],
  },

  {
    id: 'timeseries-telemetry-db',
    name: 'Bases de Dados Time-Series & Telemetria Contínua',
    shortName: 'Time-Series DB',
    domainId: 'databases',
    submapIds: ['databases-deep', 'case-energy-smartgrid', 'case-telco-iptv-5g', 'case-industry-mobility-health'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'activity',
    tags: ['timeseries', 'tsdb', 'telemetry', 'metrics', 'prometheus', 'timescaledb', 'clickhouse', 'downsampling', 'iot'],
    aliases: ['TSDB', 'Time-Series Database', 'Métricas & Séries Temporais', 'Telemetria Contínua'],
    oneLiner:
      'Bases de dados especializadas em ingerir milhões de medições ordenadas por tempo (timestamp) com compressão 10–20×, agregações temporais e retenção automática.',
    shortDescription:
      'Sempre que um sistema gera valores contínuos indexados pelo tempo — consumos elétricos a cada 15 min, latência p99 de antenas 5G, cotações de bolsa (ticks), temperatura de motores ou CPU de servidores — uma base de dados relacional tradicional sofre com índices B-Tree gigantes e `DELETE` caros. Uma **Time-Series DB (TSDB)** escreve em blocos *append-only* particionados por tempo, comprime séries em >90% e apaga dados antigos descartando ficheiros inteiros instantaneamente.',
    whyItExists:
      "Fazer `DELETE FROM readings WHERE ts < NOW() - INTERVAL '90 days'` numa tabela PostgreSQL normal de 10 mil milhões de linhas bloqueia I/O e causa *VACUUM bloat* massivo. Numa TSDB, o tempo é cidadão de primeira classe: partições (chunks) expiram em milissegundos e algoritmos como *Delta-of-Delta* e *Gorilla XOR* reduzem o armazenamento em 10×.",
    businessAnalogy:
      'Um diário de bordo organizado em cadernos mensais selados: para ler a média da semana abres o resumo na capa, e quando faz 2 anos arquivas ou reciclas o caderno inteiro de um golpe em vez de arrancar folha a folha.',
    deepDive:
      'As TSDBs combinam motores **LSM-Tree / Columnar** particionados em intervalos de tempo (*hypertables/chunks* de 1 hora ou 1 dia) com compressão especializada: timestamps comprimem-se com **Delta-of-Delta** (se chegam a cada 15 s, a diferença da diferença é `0`, ocupando 1 bit!) e valores float com **Gorilla XOR** (Facebook paper). Suportam nativamente **Continuous Aggregates / Rollups** (manter 1 s por 7 dias, médias de 5 min por 1 ano, médias horárias por 5 anos) e funções de janela (`time_bucket`, `rate`, `percentile_cont`). O principal perigo arquitetural é a **High Cardinality** (ex: usar `user_id` ou `request_id` como *label/tag* indexada), que faz explodir a memória do índice invertido.',
    historicalContext:
      'Começou com ferramentas de monitorização de rede (RRDtool nos anos 90) e trading financeiro (kdb+), explodindo com Cloud Native (Prometheus, InfluxDB, VictoriaMetrics) e extensões SQL/colunares de grande escala (TimescaleDB sobre Postgres, ClickHouse, QuestDB).',
    howItWorks: [
      'Agentes, brokers MQTT ou pipelines Kafka enviam lotes (*batches*) de medições `(timestamp, metric_name, tags, value)` em modo *append-only*.',
      'O motor escreve em buffers de memória (memtable/WAL) e faz flush sequencial para blocos imutáveis particionados por janela temporal (ex: 2h ou 1 dia).',
      'Compressores colunares (*Delta-of-Delta*, *XOR*, *Dictionary encoding*) reduzem cada ponto para ~1–2 bytes em disco.',
      'Políticas de **Downsampling** calculam automaticamente médias/máximos/p99 de menor resolução e políticas de **Retention** removem chunks expirados sem fragmentação.',
      'Consultas de dashboards ou alertas leem apenas os chunks do intervalo pedido (*partition pruning*), respondendo em dezenas de milissegundos.',
    ],
    comparisons: [
      {
        targetName: 'RDBMS Clássico (PostgreSQL / Oracle)',
        targetConceptId: 'rdbms',
        difference:
          'RDBMS é ótimo para transações ACID, joins complexos e updates aleatórios; TSDB é otimizada para escritas sequenciais massivas (append-only), compressão temporal e queries por intervalo.',
        whenToUse:
          'Usa TSDB (ou TimescaleDB se quiseres SQL + joins com metadados relacionais) quando a tabela cresce em centenas de milhões de registos por tempo com expiração periódica.',
      },
      {
        targetName: 'Data Lakehouse (Parquet / Iceberg)',
        targetConceptId: 'data-lakehouse',
        difference:
          'Lakehouse é mais barato para retenção histórica de Petabytes e treino de ML batch; TSDB oferece ingestão de baixa latência e dashboards operacionais em sub-segundo.',
        whenToUse:
          'Hot tier (últimos 30–90 dias) em TSDB/ClickHouse para operação e alertas; Cold tier (>90 dias) descarregado em Parquet/Iceberg no Object Storage.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'postgresql',
        vendorName: 'Timescale',
        productName: 'TimescaleDB (PostgreSQL)',
        role: 'Hypertables SQL + compressão colunar + joins relacionais',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'datadog',
        vendorName: 'Prometheus / VictoriaMetrics / Datadog',
        productName: 'Metrics TSDB Stack',
        role: 'Observabilidade, SLOs e telemetria de infra/aplicações',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'aws',
        vendorName: 'AWS / GCP / Azure',
        productName: 'Amazon Timestream / Azure Data Explorer',
        role: 'TSDB serverless/gerida para IoT, energia e telemetria',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'kafka',
        vendorName: 'ClickHouse / QuestDB',
        productName: 'ClickHouse Real-Time Analytics',
        role: 'Séries temporais de alta cardinalidade (logs, ticks, telco)',
        cloudOrOnPrem: 'Open Source',
      },
    ],
    realWorldExamples: [
      'Energia (EDP / Redes Elétricas): curvas de carga de 15 em 15 minutos de milhões de contadores inteligentes para faturação, balanço de rede e deteção de perdas não técnicas.',
      'Telecom (Altice / Vodafone): KPIs de qualidade de sinal, drop-call rate e tráfego por célula 4G/5G de dezenas de milhares de antenas em tempo real.',
      'Mercados Financeiros: armazenamento de *order book ticks* e preços OHLCV ao microssegundo para backtesting e vigilância de mercado.',
    ],
    keyTakeaway:
      'Se 95% das queries filtram por `WHERE timestamp BETWEEN ...` e os dados expiram por idade, não tortures uma tabela B-Tree normal — usa uma **Time-Series DB** e protege-te de **High Cardinality** nas tags.',
    failureModes: [
      {
        symptom: 'OOMKill repentino no Prometheus / InfluxDB após deploy de nova versão de microserviço.',
        rootCause:
          'Explosão de cardinalidade: alguém colocou `user_id`, `order_id` ou um URL não parametrizado (`/users/91823`) como *label*, criando 5 milhões de séries únicas em memória.',
        mitigation:
          'Proibir IDs não limitados em labels de métricas (usar traces/logs/ClickHouse para alta cardinalidade), aplicar *relabel_configs* e alertas de `series_created_rate`.',
      },
      {
        symptom: 'Dados fora de ordem (*out-of-order ingestion*) de dispositivos IoT que estiveram offline degradam escrita e duplicam leituras.',
        rootCause:
          'Um contador offline 3 dias envia leituras atrasadas para chunks já comprimidos e selados.',
        mitigation:
          'Configurar janela de ingestão atrasada explícita (*out-of-order window*), usar upsert idempotente por `(device_id, ts)` e desacoplar backfills antigos via fila dedicada.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Qual a diferença entre uma Time-Series DB e um simples índice no campo `created_at` do MySQL/Postgres?',
        answer:
          'Um índice B-Tree normal fragmenta-se, ocupa espaço enorme em RAM e apagar dados antigos exige varrer linhas e fazer VACUUM. Uma TSDB particiona automaticamente por tempo, comprime 10–20× por coluna e descarta dias inteiros num `DROP` instantâneo.',
      },
      {
        level: 'Sénior',
        question: 'Quando devo escolher ClickHouse em vez de Prometheus ou InfluxDB?',
        answer:
          'Prometheus é excelente para métricas operacionais de baixa cardinalidade (serviços, pods, antenas). Quando precisas de filtrar por atributos de alta cardinalidade (`customer_id`, `session_id`, `meter_id` em milhões de entidades) e fazer agregações ad-hoc rápidas, motores colunares como **ClickHouse** ou **TimescaleDB** escalam muito melhor.',
      },
      {
        level: 'Staff',
        question: 'Como desenhar retenção multi-tier para 5 anos de telemetria sem explodir a fatura de Cloud?',
        answer:
          'Combina 3 camadas: (1) Dados raw em SSD por 14–30 dias; (2) *Continuous Aggregates* (15 min / 1 hora) mantidos 1–2 anos em disco comprimido; (3) Exportação automática em Parquet particionado por data para Object Storage (S3/GCS Glacier/Archive) para auditoria regulatória de 5–10 anos.',
      },
    ],
    productionMetrics: [
      { label: 'Taxa de compressão típica', value: '10× – 20×', note: '1–2 bytes por data point' },
      { label: 'Throughput de ingestão', value: '500k – 5M pts/s', note: 'Por cluster em batch' },
      { label: 'Limite saudável de cardinalidade', value: '< 100k séries/pod', note: 'Em TSDB in-memory (Prometheus)' },
    ],
  },

  {
    id: 'ml-feature-store-realtime',
    name: 'Feature Store & Scoring ML em Tempo Real (<50 ms)',
    shortName: 'Feature Store & ML RT',
    domainId: 'ai-ecosystem',
    submapIds: ['case-digital-banking-fraud', 'ai-ml-architecture', 'data-analytics-lakehouse'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'brain',
    tags: ['feature-store', 'ml', 'fraud', 'realtime', 'flink', 'feast', 'scoring', 'online-offline-skew', 'ai'],
    aliases: ['Online/Offline Feature Store', 'Real-Time ML Inference', 'Anti-Fraud Scoring Engine', 'Low-Latency Scoring'],
    oneLiner:
      'Calcula e serve variáveis de Machine Learning (ex: "n.º de transações deste cartão nos últimos 5 minutos") em <10 ms sem divergência entre treino e produção.',
    shortDescription:
      'Um modelo de Machine Learning só decide bem em tempo real (aprovar um pagamento em 40 ms, calcular preço dinâmico de um voo ou travar fraude num cartão) se receber os **sinais certos no momento exato** — tanto histórico (média de gastos em 90 dias) como instantâneo (3 tentativas em 2 países nos últimos 60 segundos). O **Feature Store** unifica o cálculo e armazenamento dessas variáveis num **Offline Store** (para treino histórico *point-in-time*) e num **Online Store** (Redis/DynamoDB em <5 ms para inferência ao vivo).',
    whyItExists:
      'Sem Feature Store, os Data Scientists escrevem Python/SQL sobre o Lakehouse para treinar o modelo e os Engenheiros reescrevem lógica diferente em Java/Go em produção — criando **Training-Serving Skew** (o modelo acerta 98% no notebook e falha em produção) e latências impossíveis se tentarem correr `GROUP BY` na BD transacional.',
    businessAnalogy:
      'Numa cozinha de alta velocidade, os ingredientes cortados e temperados (*features*) ficam na bancada refrigerada (*Online Store* em Redis) prontos à mão do chef (*modelo ML*) em 2 segundos, preparados exatamente pela mesma receita usada nos testes (*Offline Store*).',
    deepDive:
      'A arquitetura clássica tem dois caminhos sincronizados: (1) **Streaming Features** calculadas em janelas deslizantes com **Apache Flink / Kafka Streams** (ex: `tx_count_5m`, `distinct_merchants_1h`, `geo_velocity_kmh`) escritas diretamente no **Online Store** (Redis Cluster / DynamoDB / ScyllaDB com p99 < 5 ms); (2) **Batch Features** calculadas no Lakehouse (Spark/dbt) e materializadas periodicamente no Online Store. No treino, o **Offline Store** executa *Point-in-Time Correct Joins* (`ASOF JOIN`), garantindo que o modelo nunca vê "dados do futuro" (**Data Leakage**). Em inferência, o motor recebe o pedido, lê um vetor de 80 features numa única chamada *mget*, corre um modelo leve (XGBoost/LightGBM/ONNX em <5 ms) combinado com regras determinísticas (hard rules) e devolve decisão (`APPROVE / STEP_UP_MFA / BLOCK`) dentro do budget de 50 ms.',
    historicalContext:
      'Popularizado pela Uber (Michelangelo, 2017) para prever tempo de chegada (ETA) e fraude em tempo real, evoluindo para soluções open-source (Feast, Hopsworks) e geridas (Vertex AI Feature Store, SageMaker Feature Store, Tecton).',
    howItWorks: [
      'Eventos em tempo real (pagamentos, logins, cliques, sensores) chegam via **Kafka** a um motor de streaming (**Flink**).',
      'O motor atualiza agregações em janela deslizante (1 min, 15 min, 24 h) e grava no **Online Feature Store** (Redis/DynamoDB) em poucos milissegundos.',
      'Um pipeline batch (Spark/dbt) enriquece features lentas (perfil 90 dias, histórico de crédito) no **Offline Store** e sincroniza para o Online Store.',
      'Quando chega um pedido crítico (ex: autorização de cartão ou cotação de seguro), a **Scoring API** obtém todas as features numa única leitura em <5 ms.',
      'O runtime ML (**ONNX / XGBoost / Triton**) devolve o score de risco em <10 ms e envia o resultado + features usadas para log assíncrono (detetar *drift* e retreinar).',
    ],
    comparisons: [
      {
        targetName: 'LLMs / IA Generativa',
        targetConceptId: 'llm-foundation-models',
        difference:
          'LLMs demoram 500 ms–5 s, custam cêntimos por pedido e são excelentes para texto não estruturado; modelos tabulares (XGBoost/LightGBM) + Feature Store correm em <10 ms a frações de milicêntimo.',
        whenToUse:
          'Usa Feature Store + ML Tabular para decisões transacionais síncronas (fraude, risco, pricing, recomendações); usa LLMs para investigação de casos, triagem documental ou copilotos.',
      },
      {
        targetName: 'Query SQL Direta na BD Transacional',
        targetConceptId: 'oltp-vs-olap',
        difference:
          'Fazer agregações de 30 dias na BD OLTP durante um pagamento causa contenção de locks e latência >500 ms; o Online Feature Store pré-computa agregados em O(1).',
        whenToUse:
          'Nunca faças `SELECT COUNT(*) ... 30 DAYS` no caminho síncrono de pagamentos ou checkout — pré-materializa em Feature Store.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'redis',
        vendorName: 'Redis / DynamoDB / ScyllaDB',
        productName: 'Online Feature Store (Sub-5ms KV)',
        role: 'Serving de vetores de features em baixa latência p99',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'gcp',
        vendorName: 'Google Cloud',
        productName: 'Vertex AI Feature Store',
        role: 'Gestão unificada offline (BigQuery) e online serving',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'databricks',
        vendorName: 'Databricks',
        productName: 'Databricks Feature Engineering',
        role: 'Unity Catalog + Delta Lake offline + Online Tables',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'python',
        vendorName: 'Feast / Tecton / Flink',
        productName: 'Feast + Apache Flink + ONNX',
        role: 'Stack agnóstica open-source de features e inferência rápida',
        cloudOrOnPrem: 'Open Source',
      },
    ],
    realWorldExamples: [
      'Banca & Fintech (Revolut, CGD, SIBS, Stripe): scoring de fraude em cartões e transferências SEPA Instant em <50 ms combinando velocidade geográfica, biometria comportamental e histórico do cliente.',
      'Aviação & Turismo (TAP, Booking): dynamic pricing e deteção de reservas fraudulentas ou bots de scraping em tempo real.',
      'Telecom (Altice, Vodafone): deteção de fraude de chamadas internacionais (IRSF) e previsão de churn em tempo real durante contacto no call center.',
    ],
    keyTakeaway:
      'Em ML de produção, o gargalo raramente é o algoritmo — é **calcular e entregar features frescas em <10 ms sem Training-Serving Skew nem Data Leakage**.',
    failureModes: [
      {
        symptom: 'Modelo teve 0,97 AUC em treino mas gera falsos positivos massivos (bloqueia clientes legítimos) ao entrar em produção.',
        rootCause:
          '**Training-Serving Skew** ou **Data Leakage**: no treino usou-se uma feature calculada com dados posteriores ao evento (ex: estado final da conta) ou uma fórmula de timezone diferente da produção.',
        mitigation:
          'Usar a mesma definição de feature para treino e serving, *Point-in-Time Joins*, e correr o modelo em **Shadow Mode** (logar decisões sem bloquear) durante 2 semanas antes de ativar.',
      },
      {
        symptom: 'Online Store (Redis) entra em timeout durante pico de Black Friday e bloqueia todos os pagamentos.',
        rootCause:
          'Dependência rígida síncrona sem timeout agressivo nem política de fallback (fail-open vs fail-closed).',
        mitigation:
          'Definir timeout estrito (ex: 15 ms) na leitura de features com degradação graciosa para regras determinísticas de fallback + limites de montante (fail-safe).',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'O que é "Data Leakage" num modelo antifraude ou de risco?',
        answer:
          'É quando acidentalmente incluís nos dados de treino informação que só existe *depois* da decisão (por exemplo, a flag `account_blocked=true` que foi marcada dias após a fraude). O modelo parece genial em testes mas é inútil no mundo real.',
      },
      {
        level: 'Sénior',
        question: 'Se um pagamento tem budget total de 50 ms, como se distribui o tempo no motor antifraude?',
        answer:
          'Tipicamente: ~3 ms rede/API Gateway, ~5 ms leitura batch de 50–100 features no Redis/Online Store, ~5–8 ms inferência ONNX/XGBoost + motor de regras, ~2 ms serialização e envio assíncrono do evento para Kafka — sobrando margem confortável para p99 < 40 ms.',
      },
      {
        level: 'Staff',
        question: 'Num incidente no motor ML de fraude, devemos configurar **Fail-Open** ou **Fail-Closed**?',
        answer:
          'Quase nunca é binário: usa-se **Degradação Gradual por Risco**. Transações abaixo de um limiar (ex: <100 € em comerciante habitual) fazem fail-open com regras estáticas rápidas; transações de alto valor ou primeiro beneficiário exigem Step-Up MFA (3DS2/SCA) em vez de aprovar cegamente ou rejeitar 100% do negócio.',
      },
    ],
    productionMetrics: [
      { label: 'Leitura Online Feature Store (p99)', value: '2 – 8 ms', note: 'Redis Cluster / DynamoDB' },
      { label: 'Inferência XGBoost / ONNX', value: '1 – 6 ms', note: 'Em CPU (sem precisar GPU)' },
      { label: 'Budget total antifraude síncrono', value: '< 50 ms', note: 'ISO 8583 / SEPA Instant' },
    ],
  },

  {
    id: 'double-entry-ledger-oms',
    name: 'Ledgers Imutáveis (Double-Entry) & Motores de Inventário (OMS)',
    shortName: 'Ledger & Inventário OMS',
    domainId: 'enterprise-apps',
    submapIds: ['case-digital-banking-fraud', 'case-retail-omnichannel', 'databases-deep'],
    level: 'Avançado',
    paradigm: 'Agnóstico',
    icon: 'book-open',
    tags: ['ledger', 'double-entry', 'oms', 'inventory', 'accounting', 'reconciliation', 'locking', 'acid', 'fintech', 'retail'],
    aliases: ['Double-Entry Accounting', 'Immutable Financial Ledger', 'Order Management System (OMS)', 'Zero Double-Booking'],
    oneLiner:
      'Garante exatidão matemática absoluta em saldos financeiros, pontos de fidelidade, lugares de avião ou stock de lojas sem nunca perder nem duplicar uma unidade.',
    shortDescription:
      'Guardar um saldo ou stock numa simples coluna mutável `UPDATE accounts SET balance = balance - 50` é receita certa para dinheiro desaparecido, stock negativo e auditorias falhadas. Um **Ledger Imutável de Partidas Dobradas (Double-Entry)** nunca apaga nem sobrescreve movimentos: cada operação grava pares balanceados (`Débito + Crédito = 0`) em modo *append-only*, padrão partilhado entre Core Banking (Revolut/CGD), Inventário Omnicanal (OMS Sonae/Zara) e Reservas de Aviação (TAP/Booking).',
    whyItExists:
      'Em alta concorrência, dois pedidos simultâneos leem o mesmo saldo/stock (`1 unidade disponível`) e ambos aprovam a venda (**Race Condition / Overselling**). Além disso, sem um registo imutável de cada reserva, débito e estorno, é impossível reconciliar divergências entre sistemas externos (SIBS, adquirentes, armazéns físicos).',
    businessAnalogy:
      'Um livro-razão de contabilidade escrito a tinta permanente: se te enganares a lançar 50 €, não usas corretor líquido — fazes um lançamento de estorno de −50 € que deixa todo o rasto auditável para sempre.',
    deepDive:
      'Um Ledger de produção assenta em 4 invariantes: (1) **Imutabilidade Append-Only** (nunca `UPDATE/DELETE` em `journal_entries`); (2) **Partidas Dobradas** (`SUM(debits) == SUM(credits)` na mesma transação ACID); (3) **Reserva em 2 Fases (Two-Phase Hold / Pending → Posted)** — quando um cartão autoriza ou um cliente reserva um lugar/artigo, cria-se um *Hold* com TTL; só na liquidação/expedição passa a *Posted* ou expira; (4) **Controlo de Contenção em Hot Accounts** — contas quentes (ex: conta omnibús do comerciante ou bilhetes de um concerto) causam contenção de locks; resolve-se com **Sub-accounts / Sharded Balances**, **Optimistic Locking (`version`)**, ou motores single-threaded determinísticos como **TigerBeetle**.',
    historicalContext:
      'Baseado na contabilidade de partidas dobradas formalizada por Luca Pacioli em 1494, redescoberta pela engenharia de software moderna (Uber, Airbnb, Square, Stripe, Modern Treasury, TigerBeetle) como o único padrão seguro para gerir estado monetário e inventário escasso em sistemas distribuídos.',
    howItWorks: [
      'O pedido entra com uma **Idempotency-Key** única (evitando débitos ou reservas duplas em retries de rede).',
      'O motor valida disponibilidade usando lock pessimista (`SELECT ... FOR UPDATE`), lock otimista (`version`) ou fila particionada por recurso.',
      'Na Fase 1 (**Hold / Reserva**), cria-se um lançamento imutável transferindo fundos ou stock de `Disponível` para `Reservado` com data de expiração (TTL).',
      'Na Fase 2 (**Capture / Settlement**), confirma-se o movimento para `Liquidado` (ou cria-se lançamento compensatório de libertação se cancelar).',
      'Um processo automático de **Reconciliação** compara o ledger interno contra extratos externos (SIBS/Visa/armazém físico) e sinaliza qualquer desvio de 1 cêntimo ou 1 unidade.',
    ],
    comparisons: [
      {
        targetName: 'Coluna Mutável (`balance = balance - X`)',
        targetConceptId: 'db-indexes-mvcc-locks',
        difference:
          'Updates diretos perdem histórico, impedem reconstruir o saldo numa data passada e escondem bugs silenciosos de concorrência; um Ledger Double-Entry é auto-auditável.',
        whenToUse:
          'Usa coluna simples apenas para contadores aproximados (ex: likes/views); usa Ledger Double-Entry sempre que envolver dinheiro, faturação, vouchers, pontos ou stock físico.',
      },
      {
        targetName: 'CQRS / Event Sourcing Genérico',
        targetConceptId: 'cqrs-event-sourcing',
        difference:
          'Event Sourcing guarda eventos de domínio genéricos; um Ledger Double-Entry impõe invariantes contabilísticos estritos (soma zero por transação e modelo de contas).',
        whenToUse:
          'O Ledger é uma especialização rigorosa de Event Sourcing com tabela de saldos materializados sincronizada na mesma transação ACID.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'postgresql',
        vendorName: 'PostgreSQL / CockroachDB',
        productName: 'ACID Serializable Ledger DB',
        role: 'Ledgers financeiros e OMS com integridade forte e partições',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'oracle',
        vendorName: 'Oracle / IBM',
        productName: 'Core Banking & ERP Ledgers',
        role: 'Contabilidade regulatória e motores bancários tradicionais',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'sap',
        vendorName: 'SAP / Manhattan / Fluent',
        productName: 'SAP S/4HANA & Distributed OMS',
        role: 'Gestão de stock omnicanal, alocação de lojas e contabilidade',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'redis',
        vendorName: 'Redis Lua / TigerBeetle',
        productName: 'Atomic Inventory / High-TPS Ledger',
        role: 'Contenção extrema (>100k TPS em bilhética, flash sales, wallets)',
        cloudOrOnPrem: 'Open Source',
      },
    ],
    realWorldExamples: [
      'Banca & Fintech (Revolut, Wise, Adyen): cada transferência, câmbio FX ou pagamento com cartão cria entradas imutáveis multi-moeda com reconciliação automática T+0.',
      'Retalho Omnicanal (Sonae/Continente, Inditex/Zara): o OMS reserva stock em loja física para Click & Collect em tempo real, evitando vender online a última unidade que está na prateleira.',
      'Aviação & Bilhética (TAP, Ticketmaster): reserva temporária de assento/bilhete com Hold de 10 minutos que expira automaticamente se o pagamento falhar.',
    ],
    keyTakeaway:
      'Nunca faças `UPDATE` direto em saldos ou stock crítico: modela como **Ledger Imutável Double-Entry + Reserva em 2 Fases (Hold → Capture) + Idempotency-Key + Reconciliação Automática**.',
    failureModes: [
      {
        symptom: 'Lock Contention extrema numa "Hot Account" (ex: conta de taxas do banco ou produto viral em Black Friday) derruba a latência de toda a BD.',
        rootCause:
          'Milhares de transações concorrentes tentam adquirir `FOR UPDATE` na mesma linha `account_id = "FEES_POOL"` ou `sku_id = "IPHONE17"`.',
        mitigation:
          'Aplicar **Account/Bucket Sharding** (dividir o saldo/stock em N sub-contas ou lotes e agregar em leitura) ou enfileirar escritas por partição (`single-writer per partition`).',
      },
      {
        symptom: '"Zombie Holds": clientes abandonam checkout e o stock/saldo fica preso para sempre sem voltar a ficar disponível.',
        rootCause:
          'Falta de mecanismo de expiração (TTL) ou worker de *sweeping* para converter reservas expiradas em lançamentos de libertação.',
        mitigation:
          'Guardar `expires_at` em cada Hold, ignorar holds expirados na query de disponível e correr um job idempotente que emite o lançamento formal de `RELEASE`.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Porque é que uma transferência de 100 € cria duas linhas na base de dados em vez de uma?',
        answer:
          'No modelo de partidas dobradas, dinheiro nunca aparece nem desaparece do nada: há um débito de −100 € na conta origem e um crédito de +100 € na conta destino. A soma global do sistema tem de ser sempre **0** — se for diferente de zero, detetas bugs imediatamente.',
      },
      {
        level: 'Sénior',
        question: 'Como evitar que `SELECT SUM(amount)` de 50 milhões de movimentos fique lento ao consultar o saldo?',
        answer:
          'Manténs uma tabela de **Saldos Materializados (`account_balances`)** atualizada atomicamente na mesma transação ACID em que inseres o movimento imutável (ou via snapshots periódicos + delta recente), combinando leitura O(1) com auditoria imutável.',
      },
      {
        level: 'Staff',
        question: 'Como reconciliar um OMS omnicanal quando há roubo/quebra física em loja que o sistema digital não viu?',
        answer:
          'O OMS usa **Safety Stock Buffers** (ex: se o stock digital < 2 unidades em loja, bloqueia venda online para esse ponto) combinados com contagens RFID/inventário cíclico que injetam lançamentos de ajuste (`SHRINKAGE_ADJUSTMENT`) no ledger de stock.',
      },
    ],
    productionMetrics: [
      { label: 'Invariante contabilístico', value: 'Σ(D − C) = 0', note: 'Verificado continuamente' },
      { label: 'TPS Postgres vs. TigerBeetle', value: '2k vs. 500k+', note: 'Com contenção em hot rows' },
      { label: 'Divergência aceitável', value: '0,00 €', note: 'Reconciliação diária/T+0' },
    ],
  },

  {
    id: 'offline-first-crdt-sync',
    name: 'Arquitetura Offline-First, Sync Local & CRDTs',
    shortName: 'Offline-First & CRDTs',
    domainId: 'software-mobile',
    submapIds: ['case-retail-omnichannel', 'case-energy-smartgrid', 'software-mobile-web'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'smartphone',
    tags: ['offline-first', 'local-first', 'crdt', 'sync', 'sqlite', 'pos', 'field-service', 'mobile', 'edge'],
    aliases: ['Local-First Software', 'Sync Engine', 'Conflict-Free Replicated Data Types', 'Offline POS'],
    oneLiner:
      'Permite que caixas de supermercado, técnicos de campo e apps móveis continuem a operar a 100% sem rede, sincronizando alterações e resolvendo conflitos quando a ligação regressa.',
    shortDescription:
      'Uma caixa registadora num hipermercado, um tablet de um técnico da EDP/Altice numa cave sem rede móvel ou o iPad de um piloto em voo não podem mostrar um spinner infinito quando cai a internet. A arquitetura **Offline-First / Local-First** trata a base de dados local no dispositivo (SQLite/IndexedDB) como fonte primária instantânea (0 ms) e usa um **Sync Engine** em background com filas de mutações idempotentes e **CRDTs** para reconciliar alterações sem perder dados.',
    whyItExists:
      'Assumir conectividade permanente é a maior falácia dos sistemas distribuídos em mobilidade e retalho físico. Cada minuto de caixa parada num sábado custa dezenas de milhares de euros em vendas perdidas e filas enormes.',
    businessAnalogy:
      'Um caderno de notas pessoal que cada engenheiro leva para a obra: trabalhas sem parar mesmo dentro de um túnel, e quando voltas ao escritório o sistema junta automaticamente as alterações de todos no dossiê central.',
    deepDive:
      'Existem três níveis de sofisticação na sincronização offline: (1) **Mutation Queue + Idempotency** (ações como emitir recibo ou fechar ordem de trabalho ficam numa fila SQLite local e são reenviadas por ordem ao reconectar); (2) **Last-Write-Wins (LWW) / Server-Authority** com Hybrid Logical Clocks (HLC) para campos simples onde o servidor valida regras de negócio (ex: evitar aprovar orçamento excedido); (3) **CRDTs (Conflict-Free Replicated Data Types)** — estruturas matemáticas (G-Counter, OR-Set, LWW-Element-Set, RGA/Yjs) que convergem sempre para o mesmo estado independentemente da ordem de chegada das atualizações, sem precisar de coordenação central. Ferramentas modernas como PowerSync, ElectricSQL, Couchbase Mobile e Automerge/Yjs implementam este motor sobre SQLite local.',
    historicalContext:
      'Começou nos sistemas de POS de retalho (anos 90) e sincronização de email (IMAP/ActiveSync), ganhou fundamento teórico formal com os CRDTs (Shapiro et al., 2011) e popularizou-se na última década com o manifesto *Local-First Software* (Ink & Switch, 2019), Figma, Linear e apps industriais modernas.',
    howItWorks: [
      'A app/POS lê e escreve diretamente numa base de dados embebida local (**SQLite / IndexedDB / Realm**), garantindo UI instantânea (<5 ms).',
      'Um catálogo compacto (preços, clientes, ordens de serviço) é replicado em delta para o dispositivo sempre que há rede.',
      'Cada operação offline gera um evento imutável com UUID e **Hybrid Logical Clock (HLC)** guardado numa fila local encriptada (SQLCipher).',
      'Quando a conectividade regressa (Wi-Fi/4G/5G), o **Sync Engine** envia o batch de mutações ao servidor e descarrega deltas remotos.',
      'Conflitos são resolvidos automaticamente via **CRDTs** (para texto/listas/contadores) ou encaminhados para uma fila de resolução explícita se violarem invariantes de negócio (ex: stock esgotado).',
    ],
    comparisons: [
      {
        targetName: 'Online-Only (REST/GraphQL síncrono)',
        targetConceptId: 'http-https',
        difference:
          'Online-Only é mais simples de desenvolver mas bloqueia totalmente sem rede e sofre de latência em cada clique; Offline-First oferece resiliência total e 0 ms na UI, mas exige gestão de conflitos e migrações de schema no cliente.',
        whenToUse:
          'Usa Offline-First em POS físicos, equipas técnicas de campo, aviação, saúde rural e apps colaborativas; usa Online-Only quando a operação exige validação central obrigatória em tempo real (ex: transferência bancária imediata).',
      },
      {
        targetName: 'Caching HTTP / PWA Simples',
        targetConceptId: 'caching-patterns-stampede',
        difference:
          'Cache HTTP apenas permite *leitura* offline de páginas/dados estáticos; Offline-First com Sync Engine suporta *escritas complexas*, transações locais e merge bidirecional.',
        whenToUse:
          'Se o utilizador precisa de criar/editar registos sem rede durante horas, precisa de Sync Engine + BD local, não apenas Service Worker cache.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'apple',
        vendorName: 'SQLite / SQLCipher',
        productName: 'SQLite Local + WAL Mode',
        role: 'Base de dados transacional embebida em mobile, desktop e POS',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'postgresql',
        vendorName: 'PowerSync / ElectricSQL',
        productName: 'Postgres ↔ SQLite Sync Engine',
        role: 'Replicação bidirecional incremental entre Postgres e clientes offline',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'react',
        vendorName: 'Yjs / Automerge / Replicache',
        productName: 'CRDT & Local-First Libraries',
        role: 'Colaboração multiplayer e convergência automática sem conflitos',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'flutter',
        vendorName: 'Flutter / React Native / Android',
        productName: 'Field & POS Native Clients',
        role: 'Apps de campo com sincronização background e armazenamento cifrado',
        cloudOrOnPrem: 'Híbrido',
      },
    ],
    realWorldExamples: [
      'Retalho (Sonae/Continente, Lidl, Mercadona): lojas operam com servidor local de loja + caixas POS capazes de faturar durante horas mesmo se a fibra à sede cair, sincronizando vendas e faturação eletrónica depois.',
      'Energia & Telecom (EDP, Altice): técnicos de avarias em zonas rurais ou caves executam checklists, tiram fotos e encerram ordens de trabalho offline no tablet.',
      'SaaS & Produtividade (Linear, Figma, Notion): arquitetura local-first entrega interações a 60 fps com sincronização delta em background.',
    ],
    keyTakeaway:
      'Offline-First não é "guardar um JSON no localStorage" — é **BD transacional local (SQLite) + Fila de Mutações Idempotentes + Relógios Lógicos/CRDTs + Política Clara de Conflitos de Negócio**.',
    failureModes: [
      {
        symptom: 'Um técnico que esteve 2 semanas de férias liga o tablet e as alterações antigas sobrescrevem dados atualizados ontem no ERP.',
        rootCause:
          'Uso ingénuo de *Last-Write-Wins* ao nível do registo inteiro em vez de merge por campo/CRDT ou verificação de versão (*optimistic concurrency*).',
        mitigation:
          'Aplicar merge granular por campo ou eventos de domínio (ex: `ADD_PART_USED` em vez de sobrescrever toda a ordem), usar Hybrid Logical Clocks e validar invariantes no servidor.',
      },
      {
        symptom: 'Atualização de schema no servidor quebra apps offline antigas que ainda têm mutações pendentes na fila local.',
        rootCause:
          'Falta de versionamento de contratos de sync e migrações *expand-and-contract* compatíveis com versões N-2 da app.',
        mitigation:
          'Manter compatibilidade retroativa no endpoint de sync para versões antigas de clientes e incluir `schema_version` em cada mutação na fila.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Um CRDT consegue resolver qualquer conflito de negócio, como vender a última unidade de stock offline?',
        answer:
          'Não! Um CRDT garante convergência matemática da estrutura de dados (todos ficam com o mesmo valor), mas não impede que duas lojas offline vendam a última unidade física. Invariantes de escassez exigem política de negócio (ex: alocação prévia de stock por loja ou backorder/compensação posterior).',
      },
      {
        level: 'Sénior',
        question: 'Porque falham timestamps normais (`Date.now()`) na resolução de conflitos offline?',
        answer:
          'Porque o relógio do telemóvel ou POS pode estar atrasado/adiantado minutos ou alterado pelo utilizador (*clock skew*). Usa-se **Hybrid Logical Clocks (HLC)** ou contadores vetoriais que preservam ordem causal mesmo com relógios desalinhados.',
      },
      {
        level: 'Staff',
        question: 'Como proteger dados sensíveis (PII de clientes ou preços) armazenados offline num tablet de campo perdido ou roubado?',
        answer:
          'Cifragem total da BD local com **SQLCipher (AES-256)** ligada ao Keychain/Keystore de hardware do dispositivo, sincronização apenas do *subconjunto mínimo* atribuído à rota do técnico, e capacidade de *Remote Wipe* via MDM.',
      },
    ],
    productionMetrics: [
      { label: 'Latência leitura/escrita UI', value: '< 5 ms', note: 'SQLite local na thread dedicada' },
      { label: 'Autonomia offline POS típica', value: '24h – 72h', note: 'Incluindo emissão fiscal local' },
      { label: 'Tamanho médio de delta sync', value: '5 – 50 KB', note: 'Com compressão + paginação' },
    ],
  },

  {
    id: 'idp-platform-engineering',
    name: 'Platform Engineering, IDP & Golden Paths',
    shortName: 'Platform Eng. & IDP',
    domainId: 'devops-platform',
    submapIds: ['devops-platform', 'case-digital-banking-fraud', 'case-telco-iptv-5g'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'rocket',
    tags: ['platform-engineering', 'idp', 'backstage', 'golden-paths', 'developer-experience', 'devex', 'dora-metrics', 'self-service'],
    aliases: ['Internal Developer Platform (IDP)', 'Paved Roads', 'Developer Portal (Backstage)', 'DevEx'],
    oneLiner:
      'Trata a infraestrutura interna como um produto: dá às equipas de desenvolvimento caminhos prontos (Golden Paths) com segurança, observabilidade e compliance automáticos.',
    shortDescription:
      'Quando uma organização cresce para 20, 50 ou 500 squads (um banco, uma telecom, um grupo de energia ou retalho), pedir a cada equipa que configure Kubernetes, Terraform, IAM, SIEM, CI/CD e FinOps de raiz paralisa a entrega e cria um caos de vulnerabilidades. **Platform Engineering** constrói uma **Internal Developer Platform (IDP)** — um portal self-service com **Golden Paths** ("estradas alcatroadas") que permite criar e colocar um serviço em produção em 15 minutos, já 100% conforme com segurança e auditoria.',
    whyItExists:
      'O modelo "You build it, you run it" sem plataforma gera carga cognitiva insustentável nas equipas de produto; por outro lado, equipas centrais de tickets ("abre pedido no Jira e espera 3 semanas por uma BD") destroem agilidade. O IDP elimina tickets manuais encapsulando boas práticas em automação self-service.',
    businessAnalogy:
      'Em vez de cada condutor ter de construir a sua estrada e desenhar os seus sinais de trânsito, a equipa de Plataforma constrói autoestradas iluminadas com portagem automática (*Golden Paths*): vais muito mais depressa e em segurança sem precisares de saber fazer asfalto.',
    deepDive:
      'Uma IDP madura combina 4 planos: (1) **Developer Portal** (ex: Spotify Backstage) com Software Catalog (quem é o owner de cada API/serviço?), TechDocs, Templates de Scaffolding e **Scorecards** de maturidade (SBOM, SLOs, cobertura de alertas, custo FinOps); (2) **Orchestration & Control Plane** (Crossplane, Terraform/OpenTofu, ArgoCD) que traduz pedidos declarativos de alto nível ("quero um serviço Java + Postgres + fila Kafka") em infra real com *Guardrails*; (3) **Security & Compliance by Default** (Policy-as-Code com OPA/Kyverno, mTLS automático, gestão de segredos sem chaves estáticas); (4) **Métricas de Produto Interno** (Lead Time, Deployment Frequency, Onboarding Time de novos devs, e satisfação DevEx — nunca obrigando uso à força, mas tornando o Golden Path tão bom que ninguém quer sair dele).',
    historicalContext:
      'Emergiu a partir da evolução do movimento DevOps (2018–2024), popularizado pela Spotify (Backstage), Netflix (Paved Road), Team Topologies (Matthew Skelton & Manuel Pais) e Gartner, tornando-se o padrão dominante em empresas médias e grandes.',
    howItWorks: [
      'Um developer abre o **Portal IDP (Backstage)** e escolhe um **Golden Path Template** (ex: "Microserviço API REST + Postgres + Observabilidade").',
      'O template gera automaticamente o repositório Git, pipeline CI/CD com scans SAST/SBOM, manifestos GitOps/ArgoCD, dashboards e alertas SLO.',
      'Ao fazer merge, o **Control Plane** (Crossplane/Terraform) aprovisiona recursos Cloud respeitando *Policy-as-Code* (cifragem obrigatória, tags FinOps, zero buckets públicos).',
      'O novo serviço regista-se no **Catálogo de Serviços** com dono explícito, dependências de APIs e links de runbooks para on-call.',
      'Os **Scorecards** medem continuamente saúde, vulnerabilidades, custos e conformidade (DORA/NIS2/ISO27001) de toda a organização sem auditorias manuais em Excel.',
    ],
    comparisons: [
      {
        targetName: 'Equipa de Operações / Infra por Tickets',
        targetConceptId: 'cicd-devops',
        difference:
          'Operações por tickets cria filas de espera de semanas e silos; Platform Engineering expõe capacidades self-service via API/Portal mantendo os mesmos controlos de segurança automatizados.',
        whenToUse:
          'Sempre que tiveres mais de 4–5 equipas de engenharia e solicitações repetitivas de ambientes, BDs, pipelines ou acessos.',
      },
      {
        targetName: 'PaaS Fechado (ex: Heroku / Render)',
        targetConceptId: 'paas',
        difference:
          'Um PaaS público dá simplicidade imediata mas limita personalização de rede, compliance regulatório e integrações on-prem; uma IDP constrói uma experiência "PaaS-like" sobre a tua própria Cloud/Híbrido.',
        whenToUse:
          'Startups até ~30 engenheiros devem usar PaaS gerido; empresas reguladas ou com >50 engenheiros beneficiam de uma IDP fina sobre serviços geridos.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'github',
        vendorName: 'Spotify / CNCF',
        productName: 'Backstage + GitHub Actions',
        role: 'Catálogo de serviços, Golden Path templates e CI/CD integrado',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'kubernetes',
        vendorName: 'CNCF',
        productName: 'Crossplane + ArgoCD + Kyverno',
        role: 'Control Plane declarativo, GitOps e Guardrails Policy-as-Code',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'terraform',
        vendorName: 'HashiCorp',
        productName: 'HCP Terraform / Modules Registry',
        role: 'Módulos aprovados e versionados de infraestrutura self-service',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'datadog',
        vendorName: 'Datadog / Grafana',
        productName: 'Service Catalog & Scorecards',
        role: 'Observabilidade padronizada e SLOs integrados na plataforma',
        cloudOrOnPrem: 'Cloud',
      },
    ],
    realWorldExamples: [
      'Banca & Seguros (ING, BBVA, grupos europeus): reduzem o tempo para lançar um novo serviço regulado (DORA/PCI-DSS) de 4 meses para 1 dia graças a Golden Paths pré-auditados.',
      'Telecom & Energia (BT, EDP, Telefónica): unificam múltiplos fornecedores e equipas internas sob um único catálogo de APIs, tags FinOps e padrões de segurança.',
      'Tech & SaaS (Spotify, Netflix, Nubank): equipas de produto focam 90% do tempo em valor de cliente enquanto 10–15% da engenharia evolui a plataforma interna.',
    ],
    keyTakeaway:
      'Uma IDP de sucesso não proíbe equipas com burocracia — torna **o caminho seguro, observável e económico (Golden Path) no caminho mais fácil e rápido**.',
    failureModes: [
      {
        symptom: 'A equipa de Plataforma constrói um portal bonito durante 1 ano mas nenhuma equipa de produto o adota ("Field of Dreams").',
        rootCause:
          'Tratar a plataforma como projeto técnico isolado em vez de produto interno com entrevistas a developers, métricas de fricção e adoção voluntária.',
        mitigation:
          'Começar pelo maior ponto de dor real (ex: criar um serviço + CI/CD ou ambientes efémeros de PR), entregar um *Thinnest Viable Platform (TVP)* em 6 semanas e medir adoção.',
      },
      {
        symptom: 'Abstrações demasiado rígidas ("Leaky Golden Cage") bloqueiam casos legítimos fora do padrão.',
        rootCause:
          'Esconder 100% da infraestrutura subjacente sem "escape hatches" (saídas de emergência) para equipas avançadas.',
        mitigation:
          'Fornecer Golden Paths que cobrem 80% dos casos + **Escape Hatches** com guardrails automatizados (OPA/Kyverno) para os 20% especializados.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Platform Engineering substitui o DevOps?',
        answer:
          'Não substitui — **operacionaliza** o DevOps à escala. Em vez de cada equipa reinventar pipelines e Terraform, a equipa de Plataforma oferece blocos reutilizáveis self-service para que todas as equipas consigam praticar DevOps com baixa carga cognitiva.',
      },
      {
        level: 'Sénior',
        question: 'Qual a diferença entre um Portal de Developers (Backstage) e uma Internal Developer Platform (IDP)?',
        answer:
          'O Portal é apenas a *interface/montra* (catálogo, docs, botões). A IDP é o sistema completo por trás: control plane de infra (Terraform/Crossplane), GitOps, gestão de segredos, observabilidade e policies automáticas.',
      },
      {
        level: 'Staff',
        question: 'Como justificar o ROI de investir 6 engenheiros numa equipa de Plataforma perante o CFO/CTO?',
        answer:
          'Mede 4 indicadores concretos: (1) Redução de *Lead Time* e tempo de onboarding de novos engenheiros (de semanas para dias); (2) Horas poupadas em tickets de infra/auditorias; (3) Redução de incidentes P1 por configurações inseguras/despadronizadas; (4) Poupança FinOps via tagging obrigatório e *right-sizing* automático.',
      },
    ],
    productionMetrics: [
      { label: 'Tempo para 1.º deploy (Golden Path)', value: '< 30 min', note: 'vs. 2–6 semanas por tickets' },
      { label: 'Rácio típico Plataforma / Eng.', value: '10% – 15%', note: 'Acima de ~40–50 engenheiros' },
      { label: 'Meta de adoção orgânica', value: '> 75%', note: 'Paved Road sem imposição cega' },
    ],
  },
];
