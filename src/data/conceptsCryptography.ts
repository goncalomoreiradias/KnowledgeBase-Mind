import type { Concept } from '../types/schema';

/**
 * 6 Applied Cryptography Core Concepts (Sector-Agnostic IT Foundations):
 * 1. Symmetric Encryption & AEAD (AES-256-GCM, ChaCha20-Poly1305)
 * 2. Asymmetric Cryptography: RSA vs. Elliptic Curves (ECC — Ed25519, X25519, P-256)
 * 3. Cryptographic Hashing (SHA-256), HMAC & Password KDFs (Argon2id / bcrypt)
 * 4. Key Exchange (Diffie-Hellman / ECDHE) & Perfect Forward Secrecy (PFS)
 * 5. Digital Signatures (Ed25519, ECDSA, RSA-PSS) & Non-Repudiation
 * 6. Envelope Encryption (DEK/KEK), HSM & Post-Quantum Cryptography (PQC / ML-KEM)
 */
export const CONCEPTS_CRYPTOGRAPHY: Concept[] = [
  {
    id: 'crypto-symmetric-aead',
    name: 'Criptografia Simétrica & AEAD (AES-GCM, ChaCha20)',
    shortName: 'Simétrica & AEAD',
    domainId: 'security-ai',
    submapIds: ['cryptography-applied', 'cybersecurity-ai'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'lock',
    tags: ['criptografia', 'simetrica', 'aes', 'aes-256-gcm', 'chacha20', 'aead', 'nonce', 'iv', 'cifragem'],
    aliases: ['Symmetric Encryption', 'AES-256-GCM', 'ChaCha20-Poly1305', 'AEAD (Authenticated Encryption)'],
    oneLiner:
      'Usa a mesma chave secreta para cifrar e decifrar dados a gigabytes por segundo — hoje sempre em modo AEAD (confidencialidade + deteção de adulteração).',
    shortDescription:
      'Na **criptografia simétrica**, quem cifra e quem decifra partilham exatamente a **mesma chave secreta** (tipicamente 128 ou 256 bits). É milhares de vezes mais rápida que a criptografia assimétrica, sendo usada para cifrar **todos os dados reais**: discos SSD, bases de dados, ficheiros S3/GCS e o tráfego contínuo após o handshake HTTPS/TLS. Sistemas modernos usam sempre **AEAD (Authenticated Encryption with Associated Data)** como **AES-256-GCM** ou **ChaCha20-Poly1305**, que além de esconder os dados geram uma *Authentication Tag* para detetar qualquer bit alterado em trânsito.',
    whyItExists:
      'Algoritmos assimétricos (RSA/ECC) são matematicamente demasiado lentos para cifrar gigabytes de vídeo, bases de dados ou tráfego de rede. Além disso, modos simétricos antigos (como AES-ECB ou AES-CBC puro) apenas escondiam o conteúdo mas deixavam atacantes alterar bits sem o servidor notar (*padding oracle / bit-flipping*). O modo AEAD resolve confidencialidade e integridade numa única operação ultrarrápida.',
    businessAnalogy:
      'Um cofre blindado com uma única chave física de alta precisão — quem fecha e quem abre usa cópias idênticas da mesma chave, e o cofre tem um selo de lacre inviolável (Auth Tag) que se parte se alguém tentar mexer na fechadura.',
    deepDive:
      'O **AES (Advanced Encryption Standard)** é uma cifra de blocos de 128 bits (com chaves de 128, 192 ou 256 bits) acelerada diretamente no silício das CPUs modernas via instruções **AES-NI / ARMv8 Crypto**, atingindo >4 GB/s por core. Em **AES-GCM (Galois/Counter Mode)**, combina-se cifra em contador (CTR) com um autenticador GHASH usando um **Nonce (Number Used Once)** de 96 bits (12 bytes) e metadados não cifrados mas autenticados (**AAD**, ex: cabeçalhos HTTP ou `tenant_id`). Em dispositivos móveis/IoT sem aceleração AES por hardware, usa-se **ChaCha20-Poly1305**, que oferece velocidade constante e imunidade natural a ataques de *cache-timing*. Regra inviolável: **NUNCA usar AES-ECB** (blocos idênticos geram texto cifrado idêntico — o famoso "pinguim do ECB") e **NUNCA reutilizar o mesmo Nonce com a mesma chave em GCM** (permite recuperar a chave de autenticação e decifrar via XOR).',
    historicalContext:
      'O DES (56 bits, 1977) foi quebrado por força bruta nos anos 90; o NIST selecionou o algoritmo belga Rijndael como **AES** em 2001. Após décadas de vulnerabilidades em modos não autenticados (CBC Padding Oracle, BEAST, POODLE), o TLS 1.3 (2018) baniu tudo o que não seja **AEAD** (AES-GCM e ChaCha20-Poly1305).',
    howItWorks: [
      'Escolhe-se uma chave secreta aleatória criptograficamente segura (256 bits / 32 bytes) gerada via **CSPRNG**.',
      'Para cada mensagem/registo, gera-se um **Nonce único** (96 bits em AES-GCM ou 192 bits em XChaCha20-Poly1305).',
      'O algoritmo AEAD recebe `(Chave, Nonce, Texto Limpo, AAD)` e produz `(Ciphertext + Auth Tag de 128 bits)`.',
      'Armazena-se ou envia-se `Nonce || Ciphertext || Auth Tag` (o Nonce não é secreto — apenas tem de ser único).',
      'Na decifragem, se 1 único bit do Ciphertext, Nonce, AAD ou Tag tiver sido alterado, a verificação falha antes de devolver qualquer texto.',
    ],
    comparisons: [
      {
        targetName: 'Criptografia Assimétrica (RSA / ECC)',
        targetConceptId: 'crypto-asymmetric-rsa-ecc',
        difference:
          'Simétrica usa 1 chave partilhada e corre a GB/s; Assimétrica usa par Pública/Privada e é 100×–1 000× mais lenta, mas resolve o problema de trocar chaves sem canal secreto prévio.',
        whenToUse:
          'Usa sempre **Criptografia Híbrida**: Assimétrica (ECDHE/RSA) para negociar ou embrulhar a chave, e Simétrica AEAD (AES-256-GCM / ChaCha20) para cifrar os dados reais.',
      },
      {
        targetName: 'AES-256-GCM vs. ChaCha20-Poly1305',
        targetConceptId: 'tls-encryption',
        difference:
          'AES-256-GCM é mais rápido em servidores/laptops com instruções AES-NI; ChaCha20-Poly1305 é mais rápido em telemóveis antigos/IoT sem hardware AES e imune a cache-timing.',
        whenToUse:
          'AES-256-GCM é o padrão em servidores, Cloud KMS e compliance FIPS; ChaCha20-Poly1305 (ou XChaCha20 com nonce de 192 bits) brilha em mobile, IoT e quando queres margem gigante contra colisão de nonces aleatórios.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'aws',
        vendorName: 'AWS / GCP / Azure',
        productName: 'KMS AES-256-GCM Encryption',
        role: 'Cifragem de discos, object storage (S3/GCS) e bases de dados',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'linux',
        vendorName: 'OpenSSL / BoringSSL / libsodium',
        productName: 'AEAD Primitives (AES-GCM & XChaCha20)',
        role: 'Bibliotecas criptográficas padrão em Linux, Go, Rust, Python e Java',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'cloudflare',
        vendorName: 'Cloudflare',
        productName: 'TLS 1.3 ChaCha20 & AES-GCM Edge',
        role: 'Terminação TLS 1.3 à escala global em CPUs x86 e ARM',
        cloudOrOnPrem: 'Cloud',
      },
    ],
    realWorldExamples: [
      'HTTPS / TLS 1.3: depois do handshake inicial, 100% das páginas, APIs e pagamentos viajam cifrados em AES-128/256-GCM ou ChaCha20-Poly1305.',
      'Cloud Storage & Bases de Dados: S3, GCS, RDS e BitLocker/FileVault cifram terabytes em disco usando chaves simétricas AES-256.',
      'WhatsApp / Signal (E2EE): cada mensagem de chat usa uma chave simétrica única efémera (Double Ratchet + AES-256/ChaCha20).',
    ],
    keyTakeaway:
      'Para cifrar dados em trânsito ou em repouso, usa sempre **Simétrica AEAD (`AES-256-GCM` ou `ChaCha20-Poly1305`)**, nunca `AES-ECB`, e **nunca reutilizes um Nonce com a mesma chave**.',
    failureModes: [
      {
        symptom: 'Um atacante consegue forjar mensagens válidas e recuperar texto limpo em AES-GCM sem roubar a chave.',
        rootCause:
          '**Nonce Reuse**: o código usou um IV fixo (ex: `000000000000`) ou gerou mais de 2^32 nonces aleatórios de 96 bits sob a mesma chave AES-GCM.',
        mitigation:
          'Gerar nonce único via CSPRNG por encriptação, rodar a chave (DEK) antes de 2^32 mensagens, ou usar **AES-GCM-SIV / XChaCha20-Poly1305** (nonce de 192 bits).',
      },
      {
        symptom: 'Padrões visíveis nos dados cifrados permitem inferir valores repetidos (ex: salários ou géneros iguais na BD).',
        rootCause:
          'Uso do modo **AES-ECB** (determinístico sem nonce), que produz exatamente o mesmo bloco cifrado para entradas iguais.',
        mitigation:
          'Migrar imediatamente para modo autenticado com nonce aleatório único por registo (`AES-256-GCM`).',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Se a criptografia simétrica é tão rápida e segura, porque não usamos apenas simétrica na Internet inteira?',
        answer:
          'Por causa do **Problema da Distribuição de Chaves**: para falar com um banco ou loja pela primeira vez através da internet pública, como combinariam a chave secreta sem que um espião na rede a ouvisse? É para resolver essa troca inicial que existe a criptografia assimétrica e o Diffie-Hellman (ECDHE).',
      },
      {
        level: 'Sénior',
        question: 'Para que serve o campo AAD (*Additional Authenticated Data*) em AES-GCM?',
        answer:
          'Serve para vincular contexto não cifrado (ex: `user_id`, `tenant_id`, `table_name` ou cabeçalhos HTTP) à *Auth Tag*. Se um atacante copiar o campo `salary_encrypted` da linha do CEO para a sua própria linha na BD, a decifragem falha porque o `user_id` no AAD não bate certo (*Confused Deputy / Ciphertext Swapping*).',
      },
      {
        level: 'Staff',
        question: 'Quando devo preferir `AES-256-GCM` vs. `XChaCha20-Poly1305` num sistema distribuído de alto volume?',
        answer:
          'Se precisas de conformidade **FIPS 140-3** (banca, estado, defesa) ou aceleração AES-NI/KMS gerido, usa `AES-256-GCM` com rotação automática de DEK por volume (bem abaixo do limite de 2^32 nonces aleatórios). Se cifrares biliões de mensagens descentralizadamente sem coordenar contadores de nonce, `XChaCha20-Poly1305` (nonce de 192 bits) elimina praticamente o risco de colisão.',
      },
    ],
    productionMetrics: [
      { label: 'Throughput AES-256-GCM (AES-NI)', value: '3 – 6 GB/s', note: 'Por core de CPU moderna' },
      { label: 'Tamanho de chave & Auth Tag', value: '256 b / 128 b', note: '2^256 combinações possíveis' },
      { label: 'Limite seguro de nonces aleatórios GCM', value: '< 2^32 msgs', note: 'Rodar DEK antes deste limite' },
    ],
  },

  {
    id: 'crypto-asymmetric-rsa-ecc',
    name: 'Criptografia Assimétrica: RSA vs. Curvas Elípticas (ECC)',
    shortName: 'Assimétrica: RSA vs. ECC',
    domainId: 'security-ai',
    submapIds: ['cryptography-applied', 'cybersecurity-ai'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'key',
    tags: ['criptografia', 'assimetrica', 'rsa', 'ecc', 'curvas-elipticas', 'ed25519', 'x25519', 'p-256', 'chave-publica'],
    aliases: ['Public-Key Cryptography', 'Elliptic Curve Cryptography (ECC)', 'RSA-2048/4096', 'Ed25519 / X25519 / P-256'],
    oneLiner:
      'Usa um par matemático inseparável (Chave Pública aberta a todos + Chave Privada secreta) — com Curvas Elípticas (ECC) a substituir o velho RSA por serem 10× menores e mais rápidas.',
    shortDescription:
      'Na **criptografia assimétrica** (ou de chave pública), cada entidade tem **duas chaves matematicamente ligadas**: uma **Chave Pública** (podes partilhar com o mundo inteiro) e uma **Chave Privada** (nunca sai do teu cofre/dispositivo). O que uma cifra ou assina, só a outra consegue decifrar ou verificar. Hoje existem duas grandes famílias: o clássico **RSA** (baseado na dificuldade de fatorizar números primos gigantes de 2048–4096 bits) e a moderna **ECC — Criptografia de Curvas Elípticas** (baseada em geometria algébrica sobre curvas como **Curve25519** e **NIST P-256**), que entrega a mesma segurança com chaves **8× a 12× mais pequenas**.',
    whyItExists:
      'Sem criptografia assimétrica não existiria comércio eletrónico, HTTPS, SSH, Passkeys, Bitcoin nem assinaturas digitais: permite comunicar em segredo e provar identidade perante desconhecidos numa rede pública sem nunca ter trocado uma palavra-passe antes.',
    businessAnalogy:
      'Um **cadeado aberto** (Chave Pública) que distribuis a quem quiser enviar-te uma caixa: qualquer pessoa fecha o cadeado com um clique, mas só tu tens a **Chave Privada** única capaz de o abrir. Ao contrário, um **selo pessoal inimitável** (Assinatura) que só tu crias mas qualquer pessoa consegue verificar.',
    deepDive:
      'Porque é que toda a indústria moderna está a migrar de **RSA** para **Curvas Elípticas (ECC)**? A segurança do RSA cresce devagar com o tamanho da chave (por causa do algoritmo *General Number Field Sieve*): para 128 bits de segurança precisas de **RSA-3072 bits**, enquanto **ECC precisa apenas de 256 bits** (`X25519`, `Ed25519` ou `P-256`). Na prática, ECC gera chaves em microssegundos (vs. segundos no RSA-4096), reduz drasticamente o tamanho dos certificados TLS e assinaturas JWT, poupa bateria em telemóveis/IoT e acelera handshakes HTTPS em >5×. Dentro do ECC existem duas famílias principais: as curvas **NIST (`P-256 / secp256r1`, `P-384`)**, obrigatórias em muitos ambientes FIPS/governamentais/HSM, e as **Curvas modernas de Daniel Bernstein (`Curve25519` → `X25519` para troca de chaves e `Ed25519` para assinaturas)**, desenhadas para serem imunes a ataques de implementação (*side-channel / timing*) e erros de validação de pontos.',
    historicalContext:
      'Inventada nos anos 70 (Diffie-Hellman em 1976; Rivest-Shamir-Adleman **RSA** em 1977; e descoberta secretamente antes no GCHQ britânico). As **Curvas Elípticas (ECC)** foram propostas em 1985 por Koblitz e Miller, tornando-se hoje o padrão dominante em TLS 1.3, SSH, Signal, WireGuard, Passkeys/FIDO2 e blockchain.',
    howItWorks: [
      'Gera-se um par `(Chave Privada d, Chave Pública Q)` usando matemática assimétrica: em ECC, `Q = d × G` (multiplicação escalar de um ponto gerador `G` na curva elíptica — trivial ir para a frente, computacionalmente impossível inverter `d` a partir de `Q`!).',
      'A **Chave Pública** é publicada num certificado TLS, perfil GitHub/SSH, endpoint `/.well-known/jwks.json` ou Passkey.',
      'Para **confidencialidade**, usa-se **Criptografia Híbrida**: a chave assimétrica troca ou cifra apenas uma pequena chave simétrica (32 bytes), que depois cifra os dados reais em AES-GCM.',
      'Para **autenticidade**, assina-se um hash dos dados com a **Chave Privada** e qualquer cliente valida a assinatura com a **Chave Pública**.',
    ],
    comparisons: [
      {
        targetName: 'RSA-2048/3072 vs. ECC (Curve25519 / P-256)',
        targetConceptId: 'crypto-digital-signatures-jwt',
        difference:
          'ECC-256 equivale a RSA-3072 em segurança, mas com chaves ~12× menores, geração 100× mais rápida e muito menor CPU/bateria em TLS, mobile e IoT.',
        whenToUse:
          'Escolhe **ECC (`Ed25519`/`X25519` ou `P-256` se precisares de FIPS/HSM)** por defeito em qualquer sistema novo; mantém RSA-2048/3072 apenas para interoperabilidade com sistemas legados.',
      },
      {
        targetName: 'Criptografia Simétrica (AES-GCM)',
        targetConceptId: 'crypto-symmetric-aead',
        difference:
          'Assimétrica resolve identidade e troca de segredo inicial, mas é ~1 000× mais lenta e tem limite de tamanho de bloco; Simétrica cifra fluxos gigantes a GB/s.',
        whenToUse:
          'Nunca cifres ficheiros ou payloads grandes diretamente com RSA — usa sempre o padrão híbrido (ECC/RSA embrulha chave AES → AES cifra o payload).',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'cloudflare',
        vendorName: 'Cloudflare / Let’s Encrypt',
        productName: 'ECDSA P-256 & X25519 TLS 1.3',
        role: 'Certificados e handshakes ultrarrápidos na Edge global',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'apple',
        vendorName: 'Apple / Google / FIDO2',
        productName: 'Secure Enclave ECC Passkeys (P-256)',
        role: 'Chaves privadas assimétricas guardadas em silício para login sem password',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'github',
        vendorName: 'GitHub / OpenSSH',
        productName: 'SSH & Commit Signing (Ed25519)',
        role: 'Autenticação de developers e assinatura de commits',
        cloudOrOnPrem: 'Open Source',
      },
    ],
    realWorldExamples: [
      'TLS 1.3 (HTTPS): quase 100% das ligações modernas usam Curvas Elípticas (`X25519` / `P-256`) no handshake inicial.',
      'Passkeys (Apple/Google/Bancos): o teu telemóvel cria um par ECC `P-256` no Secure Enclave; o servidor só guarda a chave pública (imune a phishing!).',
      'WireGuard VPN & SSH: usam `Curve25519` (`X25519` + `Ed25519`) por máxima simplicidade, velocidade e segurança moderna.',
    ],
    keyTakeaway:
      'A **Curva Elíptica (ECC)** é a evolução moderna do RSA: **12× mais pequena, muito mais rápida e com menos armadilhas** (`X25519`/`Ed25519` ou `P-256`), usada sempre em modo híbrido com AES-GCM.',
    failureModes: [
      {
        symptom: 'Aplicação falha com erro "message too long for RSA key size" ao tentar cifrar JSON de cliente com chave pública RSA.',
        rootCause:
          'Tentativa ingénua de usar criptografia assimétrica diretamente sobre dados maiores que ~190 bytes (limite do RSA-2048 OAEP).',
        mitigation:
          'Aplicar **Encriptação Híbrida / Envelope Encryption**: gerar chave AES-256 aleatória, cifrar o JSON com AES-GCM e cifrar apenas os 32 bytes da chave AES com RSA-OAEP ou ECDH.',
      },
      {
        symptom: 'Ataque *Bleichenbacher* permite decifrar mensagens RSA sem ter a chave privada.',
        rootCause:
          'Uso de padding obsoleto **RSA PKCS#1 v1.5** para encriptação em vez de **RSA-OAEP** (ou ECC/X25519).',
        mitigation:
          'Usar exclusivamente **RSA-OAEP (SHA-256)** para encriptação ou migrar para **ECDH (X25519)** + AES-GCM.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'O que é exatamente uma "Curva Elíptica" na prática? Tenho de saber matemática avançada para usar?',
        answer:
          'É uma curva definida por uma equação simples (`y² = x³ + ax + b` sobre números inteiros finitos) onde "saltar" um ponto N vezes é instantâneo, mas olhando para o ponto final é praticamente impossível descobrir quantos saltos N deste (*Problema do Logaritmo Discreto em Curva Elíptica*). Como engenheiro não implementas a curva à mão — escolhes primitivas padrão testadas como `Ed25519`, `X25519` ou `P-256`.',
      },
      {
        level: 'Sénior',
        question: 'Qual a diferença prática entre `P-256`, `Ed25519` e `X25519`?',
        answer:
          '`P-256` (NIST) é a curva mais suportada universalmente em browsers, HSMs e regulamentação FIPS (usada em ECDSA e ECDH). `Curve25519` divide-se em dois algoritmos especializados modernos: **`X25519`** exclusivamente para *troca de chaves (ECDH)* e **`Ed25519`** exclusivamente para *assinaturas digitais*, evitando reusar a mesma chave para duas finalidades.',
      },
      {
        level: 'Staff',
        question: 'Porque é que RSA e ECC estão ambos ameaçados por computadores quânticos (mas AES-256 não)?',
        answer:
          'O **Algoritmo de Shor** (quântico) resolve fatorização (RSA) e logaritmos discretos em curvas elípticas (ECC) em tempo polinomial. Já em criptografia simétrica (AES-256), o algoritmo quântico de Grover apenas reduz a segurança efetiva para metade (128 bits), que continua inquebrável. Por isso a migração Pós-Quântica (PQC) substitui RSA/ECC por **ML-KEM** e **ML-DSA**.',
      },
    ],
    productionMetrics: [
      { label: 'Chave p/ 128-bit seg. (ECC vs RSA)', value: '256 b vs 3072 b', note: 'ECC é 12× menor' },
      { label: 'Assinatura Ed25519 vs RSA-2048', value: '64 B vs 256 B', note: '4× menos overhead em JWT/TLS' },
      { label: 'Operações/s ECC vs RSA (CPU)', value: '~10× mais rápido', note: 'Ideal para mobile, edge e IoT' },
    ],
  },

  {
    id: 'crypto-hashing-hmac-kdf',
    name: 'Hashing (SHA-256), HMAC & KDFs de Passwords (Argon2id)',
    shortName: 'Hash, HMAC & Argon2id',
    domainId: 'security-ai',
    submapIds: ['cryptography-applied', 'cybersecurity-ai'],
    level: 'Fundamental',
    paradigm: 'Agnóstico',
    icon: 'fingerprint',
    tags: ['hash', 'sha256', 'hmac', 'argon2', 'bcrypt', 'kdf', 'salt', 'passwords', 'integridade'],
    aliases: ['Cryptographic Hash', 'SHA-256 / SHA-3', 'HMAC-SHA256', 'Password Hashing (Argon2id / bcrypt / PBKDF2)'],
    oneLiner:
      'Cria impressões digitais irreversíveis (SHA-256) para integridade, autentica mensagens com segredo (HMAC) e protege passwords contra ataques de GPU com KDFs lentos e com Salt (Argon2id).',
    shortDescription:
      'Um **Hash Criptográfico** (como `SHA-256`) transforma qualquer ficheiro ou texto numa "impressão digital" fixa de 256 bits de **sentido único** — não dá para "des-hashear". Porém, há 3 ferramentas distintas que nunca se podem confundir: (1) **SHA-256** é ultrarrápido para verificar integridade de ficheiros/commits/Docker digests; (2) **HMAC** junta uma chave secreta ao hash para autenticar Webhooks e APIs; (3) **KDFs de Passwords (Argon2id / bcrypt / scrypt)** são *propositadamente lentos e pesados em memória RAM* com um **Salt aleatório único** por utilizador para impedir que GPUs testem mil milhões de passwords por segundo.',
    whyItExists:
      'Guardar passwords em texto limpo ou cifradas reversivelmente é um desastre numa fuga de BD; mas usar `SHA-256(password)` também é falho porque uma única GPU moderna calcula ~10 mil milhões de hashes SHA-256 por segundo, quebrando passwords fracas em segundos.',
    businessAnalogy:
      'O **Hash** é como uma impressão digital humana (identifica-te unicamente, mas ninguém reconstrói o teu rosto a partir dela). O **Salt** é juntar um código único a cada pessoa para dois gémeos não terem a mesma impressão; o **Argon2id** é obrigar qualquer ladrão a abrir um cofre pesado de 64 MB de RAM por cada tentativa.',
    deepDive:
      'Um hash seguro cumpre 3 propriedades: *Pre-image resistance* (irreversível), *Avalanche effect* (mudar 1 bit altera ~50% dos bits de saída) e *Collision resistance* (impossível encontrar `H(A) == H(B)` — razão pela qual **MD5 e SHA-1 estão mortos**). Para autenticação de mensagens com chave partilhada usa-se **HMAC** (`HMAC(K, msg)` — imune a *Length Extension Attacks* que afetam `SHA256(K || msg)`), sempre comparado com **`timingSafeEqual`** (tempo constante). Para **passwords**, o padrão OWASP atual é **Argon2id** (vencedor da Password Hashing Competition — *memory-hard*, travando GPUs e ASICs), seguido de `scrypt` e `bcrypt`. Para derivar múltiplas sub-chaves a partir de um segredo forte (ex: no TLS 1.3), usa-se **HKDF**.',
    historicalContext:
      'MD5 (1992) e SHA-1 (1995) sofreram colisões práticas demonstradas (ataque SHAttered do Google em 2017). A família **SHA-2 (SHA-256/512)** e **SHA-3 (Keccak)** dominam hoje a integridade, enquanto **Argon2id** (2015) substituiu PBKDF2/bcrypt como recomendação nº 1 para passwords.',
    howItWorks: [
      '**Integridade (SHA-256):** calcula-se o digest de um binário/imagem Docker (`@sha256:...`); qualquer byte adulterado muda completamente o hash.',
      '**Autenticidade de API/Webhook (HMAC):** o emissor envia `X-Signature: HMAC-SHA256(secret, timestamp + "." + rawBody)`; o recetor recalcula e compara em tempo constante.',
      '**Registo de Password (Argon2id):** gera-se um **Salt aleatório de 16 bytes**, corre-se Argon2id (ex: 64 MB RAM, 3 iterações) e guarda-se a string completa `$argon2id$v=19$m=65536,t=3,p=4$<salt>$<hash>`.',
      '**Login:** o servidor lê o salt guardado, corre Argon2id na password inserida e compara os hashes — a password real nunca é guardada nem recuperável.',
    ],
    comparisons: [
      {
        targetName: 'Hashing vs. Encriptação (AES-GCM)',
        targetConceptId: 'crypto-symmetric-aead',
        difference:
          'Encriptação é bidirecional (precisas de recuperar o dado original com a chave); Hashing é unidirecional (apenas verificas correspondência sem recuperar o original).',
        whenToUse:
          'Usa **Hashing (Argon2id)** para passwords e **SHA-256** para integridade; usa **Encriptação (AES-GCM)** para dados que tens de voltar a ler (IBAN, cartões, documentos).',
      },
      {
        targetName: 'HMAC (Simétrico) vs. Assinatura Digital (Ed25519/ECDSA)',
        targetConceptId: 'crypto-digital-signatures-jwt',
        difference:
          'HMAC usa a mesma chave secreta para criar e verificar (sem não-repúdio: quem verifica também pode forjar); Assinatura Digital usa Chave Privada para assinar e Pública para verificar.',
        whenToUse:
          'Usa HMAC para webhooks entre 2 sistemas confiáveis ou tokens internos rápidos; usa Assinatura Digital quando múltiplos terceiros precisam de verificar sem ter o segredo de assinatura.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'linux',
        vendorName: 'OWASP / libsodium',
        productName: 'Argon2id & BLAKE3 / SHA-256',
        role: 'Hashing de passwords resistente a GPUs e integridade de ficheiros',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'github',
        vendorName: 'GitHub / Stripe / Twilio',
        productName: 'HMAC-SHA256 Signed Webhooks',
        role: 'Verificação criptográfica de autenticidade e anti-replay em webhooks',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'azure',
        vendorName: 'Auth0 / Keycloak / Entra ID',
        productName: 'Managed Identity Password Vaulting',
        role: 'Armazenamento seguro de credenciais com KDFs adaptativos',
        cloudOrOnPrem: 'Híbrido',
      },
    ],
    realWorldExamples: [
      'Git & Docker: cada commit e imagem imutável (`@sha256:...`) é identificado pelo hash criptográfico do seu conteúdo.',
      'Webhooks Stripe / SIBS / GitHub: usam `HMAC-SHA256` sobre `timestamp + rawBody` para impedir falsificação de notificações de pagamento.',
      'Gestores de Passwords & IdPs (1Password, Bitwarden, Keycloak): derivam chaves e protegem passwords com Argon2id + Salt único.',
    ],
    keyTakeaway:
      'Nunca encriptes passwords (faz hash!) e **nunca uses SHA-256/MD5 para passwords** — usa **Argon2id com Salt único**, `SHA-256` para integridade e `HMAC-SHA256` (com `timingSafeEqual`) para Webhooks.',
    failureModes: [
      {
        symptom: 'Após leak da tabela `users`, 70% das passwords dos clientes são quebradas em poucas horas.',
        rootCause:
          'Passwords guardadas com `MD5`, `SHA-256` simples ou sem **Salt** único (permitindo *Rainbow Tables* e ataques GPU de mil milhões de tentativas/segundo).',
        mitigation:
          'Migrar para **Argon2id** (ou `bcrypt` cost ≥ 12) com salt criptográfico único de 128 bits por utilizador e re-hash transparente no login seguinte.',
      },
      {
        symptom: 'Atacante consegue adivinhar byte a byte a assinatura HMAC válida de uma API interna.',
        rootCause:
          'Comparação de strings com `==` / `===` (para no primeiro byte diferente, expondo um *Timing Side-Channel Attack*).',
        mitigation:
          'Usar SEMPRE comparação em tempo constante (`crypto.timingSafeEqual` / `hmac.compare_digest`).',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Se um utilizador se esquecer da password e nós usarmos hash irreversível, como recuperamos a conta?',
        answer:
          'Nunca recuperamos a password antiga (nem nós a sabemos!). Geramos um **token aleatório de reset** de uso único e validade curta (15 min), enviamos por email/SMS, e o utilizador define uma **nova** password cujo novo hash substitui o anterior.',
      },
      {
        level: 'Sénior',
        question: 'Porque é que `bcrypt` trunca passwords acima de 72 bytes e como o `Argon2id` melhora isso?',
        answer:
          '`bcrypt` tem um limite histórico de 72 bytes (silenciosamente ignorando o resto em algumas libs) e usa apenas ~4 KB de RAM, sendo mais fácil de paralelizar em FPGAs. **Argon2id** não tem limite de 72 bytes e permite tunar explicitamente memória RAM (ex: 64 MB), tempo e paralelismo (*memory-hard*).',
      },
      {
        level: 'Staff',
        question: 'Qual a diferença entre **Salt** e **Pepper** na proteção de passwords?',
        answer:
          'O **Salt** é público, aleatório e **único por utilizador** (guardado ao lado do hash na BD para destruir Rainbow Tables). O **Pepper** é um segredo global guardado **fora da base de dados** (ex: no KMS/HSM ou Vault) misturado via HMAC antes do KDF — assim, um SQL Injection que roube a BD inteira continua sem conseguir fazer cracking offline!',
      },
    ],
    productionMetrics: [
      { label: 'Tempo alvo Argon2id no login', value: '100 – 300 ms', note: 'Impercetível ao humano · letal p/ GPU' },
      { label: 'RAM recomendada Argon2id', value: '19 – 64 MB', note: 'OWASP 2024–2026 baseline' },
      { label: 'Velocidade SHA-256 numa GPU', value: '~10B hashes/s', note: 'Razão p/ nunca usar em passwords' },
    ],
  },

  {
    id: 'crypto-key-exchange-pfs',
    name: 'Troca de Chaves (Diffie-Hellman / ECDHE) & Forward Secrecy',
    shortName: 'ECDHE & Forward Secrecy',
    domainId: 'security-ai',
    submapIds: ['cryptography-applied', 'cybersecurity-ai', 'networking-protocols'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'arrow-left-right',
    tags: ['diffie-hellman', 'ecdhe', 'x25519', 'pfs', 'forward-secrecy', 'tls13', 'handshake', 'criptografia'],
    aliases: ['Diffie-Hellman Key Exchange', 'ECDHE (Ephemeral Elliptic Curve DH)', 'Perfect Forward Secrecy (PFS)'],
    oneLiner:
      'Permite a dois desconhecidos combinar a mesma chave secreta numa linha escutada — criando chaves efémeras novas a cada sessão para proteger o passado (Forward Secrecy).',
    shortDescription:
      'Como conseguem o teu browser e o servidor do banco combinar uma chave secreta AES-256 através de uma rede Wi-Fi de aeroporto que qualquer pessoa pode estar a gravar? A resposta é o **Diffie-Hellman sobre Curvas Elípticas Efémero (`ECDHE`, ex: `X25519`)**: cada lado gera um segredo temporário só para aquela ligação, troca apenas o seu valor público e ambos chegam matematicamente ao **mesmo segredo partilhado** sem que este alguma vez passe na rede. Como essas chaves temporárias são destruídas no fim da ligação, garante-se **Perfect Forward Secrecy (PFS)**.',
    whyItExists:
      'No antigo TLS 1.2 com RSA Key Transport (sem PFS), o cliente cifrava a chave de sessão com a chave pública do certificado do servidor. Se um atacante gravasse o tráfego cifrado durante anos e em 2028 conseguisse roubar a chave privada do servidor (ou um tribunal a apreendesse), conseguia decifrar **todo o histórico passado** de milhões de clientes. O ECDHE elimina esse risco.',
    businessAnalogy:
      'A **analogia das tintas**: tu e o banco combinam em público uma cor base (Amarelo). Cada um mistura em segredo a sua cor privada (tu misturas Azul; o banco mistura Vermelho) e trocam as misturas em público. Depois, cada um junta a *sua* cor secreta à mistura recebida — **ambos chegam exatamente ao mesmo Castanho secreto**, enquanto quem espiou no meio só viu misturas e não consegue separar as tintas!',
    deepDive:
      'No **TLS 1.3**, o handshake foi simplificado para **1 único Round-Trip (1-RTT)** usando obrigatoriamente **ECDHE** (tipicamente `X25519` ou `P-256`, e agora híbrido `X25519MLKEM768` pós-quântico): (1) O cliente envia no `ClientHello` a sua chave pública efémera `a·G`; (2) O servidor gera o seu segredo efémero `b`, responde com `b·G` e assina o handshake com o certificado (provando identidade contra Man-in-the-Middle!); (3) Ambos calculam `S = a·b·G` e passam `S` por **HKDF** para derivar as chaves simétricas `AES-256-GCM` daquela ligação; (4) No final da sessão, `a`, `b` e `S` são apagados da memória RAM. Resultado: **roubar a chave privada do certificado TLS amanhã NÃO permite decifrar uma única ligação gravada hoje**.',
    historicalContext:
      'Whitfield Diffie e Martin Hellman revolucionaram a história em 1976 ao publicar o primeiro protocolo de troca pública de chaves. O caso Edward Snowden (2013) revelou a recolha massiva de tráfego cifrado, levando a indústria (Google, Cloudflare, IETF) a tornar o **ECDHE / PFS obrigatório no TLS 1.3 (RFC 8446, 2018)**.',
    howItWorks: [
      'Cliente gera um par efémero aleatório `(a, A = a·G)` na curva `X25519` e envia apenas `A` no `ClientHello`.',
      'Servidor gera o seu par efémero `(b, B = b·G)`, envia `B` + Certificado assinado (impedindo um atacante no meio de trocar `B` por outro valor).',
      'Cliente calcula `S = a·B = a·b·G` e Servidor calcula `S = b·A = b·a·G` — ambos obtêm exatamente o mesmo segredo `S` sem nunca o transmitir.',
      'Ambos derivam chaves simétricas distintas (cliente→servidor e servidor→cliente) via **HKDF** e passam a falar em **AES-256-GCM**.',
      'Ao fechar a ligação, `a`, `b` e `S` são destruídos da RAM (**Perfect Forward Secrecy**).',
    ],
    comparisons: [
      {
        targetName: 'ECDHE (PFS) vs. RSA Key Transport (Legado)',
        targetConceptId: 'tls-encryption',
        difference:
          'RSA Key Transport reutiliza a chave privada estática do servidor para decifrar todas as sessões passadas se for comprometida; ECDHE gera chaves efémeras únicas por sessão.',
        whenToUse:
          'USA SEMPRE **TLS 1.3 (ECDHE obrigatório)** ou TLS 1.2 restrito a cipher suites `ECDHE-*`; desativa completamente `TLS_RSA_*` nos Load Balancers.',
      },
      {
        targetName: 'ECDHE (Troca de Chaves) vs. Assinatura Digital (Autenticação)',
        targetConceptId: 'crypto-digital-signatures-jwt',
        difference:
          'ECDHE sozinho cria um segredo partilhado mas não prova *com quem* estás a falar (vulnerável a Man-in-the-Middle); a Assinatura do Certificado autentica o servidor.',
        whenToUse:
          'No TLS/SSH trabalham sempre juntos: **ECDHE** cria o túnel secreto efémero e **ECDSA/Ed25519/RSA + PKI** garante que o outro lado é mesmo o banco.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'cloudflare',
        vendorName: 'Cloudflare / Chrome / OpenSSL',
        productName: 'TLS 1.3 X25519 + ML-KEM-768 Hybrid',
        role: 'Troca de chaves efémera 1-RTT com proteção pós-quântica',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'nginx',
        vendorName: 'NGINX / Envoy / HAProxy',
        productName: 'ECDHE-Only TLS Termination',
        role: 'Reverse proxies e Service Mesh mTLS com PFS rigoroso',
        cloudOrOnPrem: 'Open Source',
      },
    ],
    realWorldExamples: [
      'TLS 1.3 em todos os browsers modernos: negocia `X25519` em 1 RTT com Forward Secrecy obrigatório.',
      'Signal / WhatsApp: levam o Forward Secrecy ao extremo com o algoritmo **Double Ratchet**, rodando chaves Diffie-Hellman a cada mensagem trocada.',
      'WireGuard VPN: usa Noise Protocol (`X25519`) rodando chaves efémeras a cada 2 minutos.',
    ],
    keyTakeaway:
      '**ECDHE (`X25519`)** permite combinar um segredo à frente de espiões, e o **"E" (Efémero)** dá-te **Perfect Forward Secrecy**: mesmo que roubem o certificado do servidor daqui a 5 anos, o tráfego gravado hoje continua indecifrável.',
    failureModes: [
      {
        symptom: 'Auditoria de segurança (SSL Labs / DORA) reprova o site com nota B/C por falta de Forward Secrecy.',
        rootCause:
          'Load Balancer ainda aceita cipher suites TLS 1.2 antigas sem `ECDHE` (ex: `TLS_RSA_WITH_AES_256_CBC_SHA`).',
        mitigation:
          'Impor política moderna: TLS 1.3 preferencial e TLS 1.2 estritamente limitado a `ECDHE-ECDSA/RSA` com `AES-GCM`/`ChaCha20`.',
      },
      {
        symptom: 'Ataque *Man-in-the-Middle* interceta tráfego interno entre microserviços apesar de usarem Diffie-Hellman.',
        rootCause:
          'Uso de ECDHE anónimo ou `InsecureSkipVerify: true` (desativar verificação de certificado no cliente HTTP/gRPC).',
        mitigation:
          'Nunca desativar validação de certificado/hostname; usar mTLS gerido (SPIFFE/Istio) com rotação automática.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Se o atacante vê a chave pública `A` do cliente e `B` do servidor a passar na rede, porque não consegue calcular o segredo `S`?',
        answer:
          'Porque para calcular `S = a·b·G` precisas de conhecer pelo menos um dos segredos privados (`a` ou `b`). Descobrir `a` a partir de `A = a·G` numa curva de 256 bits demoraria milhares de milhões de anos nos supercomputadores clássicos atuais.',
      },
      {
        level: 'Sénior',
        question: 'Porque é que equipas de rede/segurança (NDR/IDS) às vezes reclamam do TLS 1.3 com PFS?',
        answer:
          'Porque antigamente conseguiam copiar a chave privada do servidor para um aparelho passivo de inspeção de tráfego e decifrar tudo. Com PFS/ECDHE, isso é matematicamente impossível — a inspeção hoje tem de ser feita na terminação (WAF/Reverse Proxy/Service Mesh) ou via logging estruturado OpenTelemetry/eBPF.',
      },
      {
        level: 'Staff',
        question: 'Qual é o risco de **TLS 1.3 0-RTT (Early Data)** e quando NÃO devo ativá-lo?',
        answer:
          'O modo `0-RTT` permite enviar dados logo no primeiro pacote ao reconectar, mas **não tem proteção anti-replay**: um atacante na rede pode duplicar esse pacote. Nunca aceites `0-RTT` em endpoints não idempotentes (como `POST /payments` ou `POST /orders`) — restringe-o apenas a `GET` seguros e idempotentes.',
      },
    ],
    productionMetrics: [
      { label: 'Latência Handshake TLS 1.3 (ECDHE)', value: '1 RTT', note: 'Metade do TLS 1.2 (2 RTT)' },
      { label: 'Tempo cálculo X25519 (CPU)', value: '~0,05 ms', note: 'Desprezável em qualquer servidor' },
      { label: 'Vida útil chave efémera', value: '1 sessão', note: 'Destruída na RAM após fecho' },
    ],
  },

  {
    id: 'crypto-digital-signatures-jwt',
    name: 'Assinaturas Digitais (Ed25519, ECDSA, RSA-PSS) & Integridade',
    shortName: 'Assinaturas Digitais',
    domainId: 'security-ai',
    submapIds: ['cryptography-applied', 'cybersecurity-ai', 'devops-platform'],
    level: 'Intermédio',
    paradigm: 'Agnóstico',
    icon: 'check-circle',
    tags: ['assinatura-digital', 'ed25519', 'ecdsa', 'rsa-pss', 'jwt', 'jws', 'cosign', 'nao-repudio', 'pki'],
    aliases: ['Digital Signatures', 'EdDSA / Ed25519', 'ECDSA (ES256)', 'RSA-PSS (PS256)', 'Non-Repudiation'],
    oneLiner:
      'Prova matematicamente quem criou um documento, JWT, certificado ou binário (Autenticidade), que não foi alterado (Integridade) e que o autor não pode negar (Não-Repúdio).',
    shortDescription:
      'Uma **Assinatura Digital** faz o inverso da encriptação assimétrica: o emissor calcula o hash (SHA-256) do documento/token/imagem e assina-o com a sua **Chave Privada**. Qualquer pessoa no mundo pode verificar a assinatura usando a **Chave Pública** — sem nunca poder falsificar uma nova assinatura! É a base de **certificados HTTPS (PKI)**, **JWTs (`ES256`/`EdDSA`/`RS256`)**, **assinatura de código/contentores (Cosign)**, **Chave Móvel Digital** e **Open Banking (PSD2 QSEAL)**.',
    whyItExists:
      'Confidencialidade (esconder dados) não basta: muitas vezes os dados são públicos (um certificado TLS, um pacote npm/Docker, um JWT com `role: admin` ou uma ordem SEPA), mas precisamos de ter **certeza matemática** de quem os emitiu e que ninguém alterou 1 único carácter.',
    businessAnalogy:
      'Uma assinatura notarial ligada quimicamente ao conteúdo exato do contrato: se alguém mudar "100 €" para "10 000 €" depois de assinado, a tinta desaparece instantaneamente e qualquer pessoa vê que o contrato foi adulterado.',
    deepDive:
      'Na prática nunca se assina o ficheiro inteiro de 1 GB: calcula-se `h = SHA-256(dados)` e assina-se `h`. As 3 famílias modernas são: (1) **Ed25519 (EdDSA)** — rápido, assinaturas minúsculas de 64 bytes e **determinístico** (não depende de gerador aleatório no momento de assinar, eliminando falhas catastróficas); (2) **ECDSA (`ES256` sobre P-256)** — padrão universal em browsers/HSMs/JWT, mas exige um nonce `k` perfeitamente aleatório (ou RFC 6979 determinístico) a cada assinatura; se o mesmo `k` for reutilizado em 2 assinaturas, **a chave privada é matematicamente extraída em 3 linhas de álgebra** (foi assim que a PlayStation 3 da Sony foi hackeada em 2010!); (3) **RSA-PSS** — evolução segura do velho RSA PKCS#1 v1.5.',
    historicalContext:
      'Formalizadas nos anos 70–90 (RSA, DSA, ECDSA), com validade legal equivalente à assinatura manuscrita na UE sob o regulamento **eIDAS** (Assinatura Eletrónica Qualificada / Cartão de Cidadão / QSEAL em Open Banking).',
    howItWorks: [
      'O emissor calcula o resumo criptográfico (ex: `SHA-256`) da mensagem, payload JWT ou digest `@sha256` da imagem Docker.',
      'Aplica o algoritmo de assinatura (**Ed25519**, **ECDSA P-256** ou **RSA-PSS**) usando a sua **Chave Privada** (idealmente dentro de um HSM/KMS).',
      'Envia `(Mensagem Original + Assinatura + Key ID / Certificado)`.',
      'O verificador obtém a **Chave Pública** confiável (ex: via cadeia PKI ou `/.well-known/jwks.json`), recalcula o hash da mensagem e confirma a equação matemática em <0,3 ms.',
    ],
    comparisons: [
      {
        targetName: 'Ed25519 vs. ECDSA (ES256) vs. RSA (RS256)',
        targetConceptId: 'crypto-asymmetric-rsa-ecc',
        difference:
          'Ed25519 é determinístico e imune a bugs de RNG com assinaturas de 64 B; ECDSA (P-256) tem suporte universal em HSM/FIPS; RSA-2048 tem assinaturas 4× maiores (256 B) e assinatura mais lenta.',
        whenToUse:
          'Escolhe **Ed25519** em novas APIs, SSH, Supply Chain e sistemas modernos; escolhe **ECDSA P-256 (ES256)** quando precisas de compatibilidade FIPS/HSM/Passkeys/Open Banking.',
      },
      {
        targetName: 'Assinatura Digital vs. HMAC',
        targetConceptId: 'crypto-hashing-hmac-kdf',
        difference:
          'Com HMAC qualquer microserviço que valida o token tem a chave secreta e pode fabricar tokens falsos; com Assinatura Assimétrica só o IdP assina e 500 APIs verificam com a chave pública.',
        whenToUse:
          'Usa SEMPRE Assinatura Assimétrica (`ES256`/`EdDSA`/`RS256`) em JWTs distribuídos por múltiplos microserviços ou parceiros externos.',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'github',
        vendorName: 'Sigstore / Cosign / GitHub',
        productName: 'Cosign & Signed Git Commits',
        role: 'Assinatura criptográfica de contentores, SBOMs e código-fonte',
        cloudOrOnPrem: 'Open Source',
      },
      {
        vendorId: 'azure',
        vendorName: 'Entra ID / Auth0 / Keycloak',
        productName: 'OIDC / JWT Signing & JWKS',
        role: 'Emissão de tokens assinados (`RS256`/`ES256`) com rotação de `kid`',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'aws',
        vendorName: 'AWS KMS / Cloud HSM',
        productName: 'Asymmetric Sign/Verify Keys',
        role: 'Assinatura digital sem nunca exportar a chave privada do hardware',
        cloudOrOnPrem: 'Cloud',
      },
    ],
    realWorldExamples: [
      'Open Banking Europeu (PSD2): todas as chamadas entre bancos e fintechs levam cabeçalho HTTP assinado com certificado qualificado **QSEAL**.',
      'Atualizações de iOS/Android & Windows: o sistema operativo recusa instalar qualquer update cuja assinatura digital não valide contra a chave pública queimada no hardware.',
      'JWKS em Microserviços: o API Gateway valida milhões de JWTs por segundo localmente apenas com a chave pública do IdP.',
    ],
    keyTakeaway:
      'Assinatura Digital **NÃO esconde os dados** (qualquer pessoa lê um JWT em Base64!) — garante **Autenticidade, Integridade e Não-Repúdio** sem partilhar o segredo de assinatura.',
    failureModes: [
      {
        symptom: 'Atacante forja JWTs de administrador (`role: admin`) aceites pelo backend sem ter a chave privada.',
        rootCause:
          'Vulnerabilidade clássica de validação JWT: aceitar `"alg": "none"` ou *Algorithm Confusion* (trocar `RS256` por `HS256` usando a chave pública conhecida como segredo HMAC!).',
        mitigation:
          'Fixar explicitamente a lista permitida de algoritmos no verificador (ex: `algorithms: ["ES256"]`), nunca confiar no cabeçalho `alg` do token e validar `iss`, `aud` e `exp`.',
      },
      {
        symptom: 'Chave privada ECDSA é recuperada por um atacante após observar duas assinaturas geradas por dispositivo IoT.',
        rootCause:
          'Reutilização de nonce aleatório `k` no ECDSA por fraca entropia no arranque do dispositivo (mesmo bug do hack da PS3!).',
        mitigation:
          'Usar **Ed25519** ou **ECDSA Determinístico (RFC 6979)** para eliminar dependência de entropia em tempo de assinatura.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'Um JWT assinado (`JWS`) está encriptado? Posso colocar lá o NIF ou a password do utilizador?',
        answer:
          'NÃO! Um JWT normal (JWS) está apenas codificado em **Base64URL** — qualquer pessoa que intercetar o token descodifica o payload em 1 segundo. A assinatura apenas garante que ninguém o *alterou*. Nunca coloques segredos ou PII sensível dentro de um JWT normal.',
      },
      {
        level: 'Sénior',
        question: 'Como rodar a chave privada de assinatura de JWTs em produção sem desligar todos os utilizadores ativos?',
        answer:
          'Rotação em 3 fases via **`kid` (Key ID)** no endpoint `/.well-known/jwks.json`: (1) Publica a nova chave pública `kid=v2` no JWKS mantendo `v1`; (2) Após o TTL de cache do JWKS, o IdP passa a assinar novos tokens com `v2`; (3) Quando todos os tokens `v1` expirarem (ex: após 15 min), remove `v1` do JWKS.',
      },
      {
        level: 'Staff',
        question: 'Porque é que assinar uma imagem Docker com tag `:prod` não dá segurança real na Supply Chain?',
        answer:
          'Porque tags são ponteiros mutáveis: um atacante pode substituir `:prod` por outra imagem. Assina e faz deploy sempre pelo **digest SHA-256 imutável** (`image@sha256:...`) validado no Admission Controller do Kubernetes.',
      },
    ],
    productionMetrics: [
      { label: 'Validação assinatura Ed25519/ES256', value: '< 0,3 ms', note: '100% local via cache JWKS' },
      { label: 'Tamanho assinatura Ed25519', value: '64 bytes', note: 'Compacta para JWT, DNSSEC, IoT' },
      { label: 'Rotação segura de chaves JWKS', value: '30 – 90 dias', note: 'Zero downtime via `kid`' },
    ],
  },

  {
    id: 'crypto-envelope-hsm-pqc',
    name: 'Envelope Encryption (DEK/KEK), HSM & Pós-Quântica (PQC)',
    shortName: 'Envelope, HSM & PQC',
    domainId: 'security-ai',
    submapIds: ['cryptography-applied', 'cybersecurity-ai', 'cloud-onprem'],
    level: 'Avançado',
    paradigm: 'Híbrido',
    icon: 'shield-alert',
    tags: ['envelope-encryption', 'dek', 'kek', 'kms', 'hsm', 'byok', 'fips', 'pqc', 'pos-quantica', 'ml-kem', 'kyber'],
    aliases: ['Envelope Encryption (DEK/KEK)', 'Hardware Security Module (HSM)', 'BYOK / HYOK', 'Post-Quantum Cryptography (PQC · ML-KEM / ML-DSA)'],
    oneLiner:
      'Como empresas cifram petabytes com rotação instantânea (DEK+KEK), protegem chaves em hardware inviolável (HSM) e se preparam para computadores quânticos (ML-KEM/ML-DSA).',
    shortDescription:
      'Três padrões de nível Staff/Principal que fecham o ciclo da criptografia empresarial: (1) **Envelope Encryption** usa uma chave local rápida (**DEK** — Data Encryption Key) para cifrar os dados e uma chave mestra no KMS (**KEK** — Key Encryption Key) para cifrar apenas a DEK; (2) **HSM (Hardware Security Module)** é um cofre físico certificado (**FIPS 140-3 Nível 3**) onde a chave mestra nasce, opera e se autodestrói se alguém abrir o chassis; (3) **Criptografia Pós-Quântica (PQC)** adota os novos algoritmos padronizados pelo NIST (**ML-KEM/Kyber** e **ML-DSA/Dilithium**) para defender dados com longa vida útil contra o ataque *"Harvest Now, Decrypt Later"*.',
    whyItExists:
      'Não podes enviar 50 TB de ficheiros através da API do Cloud KMS (limite de 4 KB por chamada e custos absurdos), nem podes deixar chaves mestras em memória de servidores normais. E para dados clínicos, bancários ou segredos de Estado que têm de permanecer secretos durante 20 anos, esperar que exista um computador quântico em 2035 é tarde demais — os atacantes já estão a gravar tráfego hoje.',
    businessAnalogy:
      'Em vez de levares um contentor inteiro para dentro do cofre do banco, trancas o contentor com um cadeado local (**DEK**) e guardas apenas a chave desse cadeado dentro de um cofre blindado que se incinera se for arrombado (**KEK no HSM**). Para trocar a fechadura do cofre central, só precisas de re-embrulhar a chavinha, não o contentor inteiro!',
    deepDive:
      'No **Envelope Encryption**: (1) A app pede ao KMS `GenerateDataKey(KEK_id)` → recebe `DEK_plaintext` + `DEK_encrypted`; (2) Cifra o ficheiro/registo localmente em memória com `AES-256-GCM(DEK_plaintext)` e apaga logo `DEK_plaintext` da RAM; (3) Guarda `(Ciphertext + DEK_encrypted)` na BD/S3. Para **BYOK (Bring Your Own Key)** ou **Crypto-Shredding (RGPD Direito ao Esquecimento)**, basta destruir a KEK/DEK do cliente para tornar instantaneamente ilegíveis todos os seus dados e backups! Já na **Criptografia Pós-Quântica (PQC)**, o NIST finalizou em 2024 as normas **FIPS 203 (`ML-KEM`, ex-Kyber, baseado em retículos/*lattices* para troca de chaves)** e **FIPS 204 (`ML-DSA`, ex-Dilithium, para assinaturas)**. A prática recomendada hoje é o **Modo Híbrido (`X25519 + ML-KEM-768`)** (já ativo no Chrome, Cloudflare e AWS): mesmo que um dos dois algoritmos falhe no futuro, o outro mantém a segurança.',
    historicalContext:
      'HSMs nasceram na banca dos anos 80 para proteger PINs de caixas multibanco (PIN Blocks) e cartões EMV. O padrão Envelope Encryption tornou-se universal nas Clouds (AWS KMS, GCP Cloud KMS, Azure Key Vault). Entre 2016 e 2024, o NIST conduziu a competição global de **PQC**, marcando o início da maior migração criptográfica desde a criação da Internet (**Crypto-Agility**).',
    howItWorks: [
      '**Envelope Encryption:** a app gera uma **DEK** (256 bits) única por ficheiro/tenant, cifra os dados localmente a GB/s (AES-256-GCM) e cifra apenas os 32 bytes da DEK com a **KEK** no KMS/HSM.',
      '**Rotação Rápida & Crypto-Shredding:** rodar a KEK apenas re-cifra as pequenas DEKs (milissegundos); apagar a chave de um tenant torna os dados e backups irrecuperáveis (RGPD).',
      '**HSM (Hardware Security Module):** operações criptográficas críticas ocorrem dentro de um chip seguro tamper-resistant; a chave privada nunca pode ser exportada em texto limpo.',
      '**Transição Pós-Quântica (Híbrida):** no TLS 1.3 combina-se `X25519` (clássico) + `ML-KEM-768` (pós-quântico) para neutralizar *"Harvest Now, Decrypt Later"* já hoje.',
    ],
    comparisons: [
      {
        targetName: 'KMS Gerido (Software/Shared HSM) vs. Dedicated CloudHSM / On-Prem HSM',
        targetConceptId: 'secrets-kms-vault',
        difference:
          'Cloud KMS gerido custa ~1 €/chave/mês e escala automaticamente; um Dedicated HSM (FIPS 140-3 Level 3 single-tenant) custa milhares de €/mês e dá controlo exclusivo de hardware exigido em redes de cartões PCI-PIN/banca.',
        whenToUse:
          'Usa Cloud KMS (com CMEK/BYOK) para 95% das workloads; reserva HSM dedicado para Root CAs, emissão de cartões/PINs bancários (PCI-HSM) e requisitos legais estritos.',
      },
      {
        targetName: 'PQC Puro vs. Híbrido (`X25519 + ML-KEM-768`)',
        targetConceptId: 'crypto-key-exchange-pfs',
        difference:
          'PQC puro aposta tudo num algoritmo relativamente novo; Híbrido combina a maturidade de 20 anos do ECC com a resistência quântica do ML-KEM.',
        whenToUse:
          'Ativa **TLS Híbrido (`X25519MLKEM768`)** já hoje nos gateways/CDNs e desenha os sistemas com **Crypto-Agility** (algoritmos configuráveis sem reescrever código).',
      },
    ],
    vendorMappings: [
      {
        vendorId: 'aws',
        vendorName: 'AWS / GCP / Azure',
        productName: 'KMS + CloudHSM / Dedicated HSM',
        role: 'Envelope Encryption (DEK/KEK), BYOK/HYOK e HSM FIPS 140-3',
        cloudOrOnPrem: 'Híbrido',
      },
      {
        vendorId: 'cloudflare',
        vendorName: 'Cloudflare / Google Chrome',
        productName: 'Post-Quantum Hybrid TLS (X25519MLKEM768)',
        role: 'Proteção ativa contra "Harvest Now, Decrypt Later" em tráfego HTTPS',
        cloudOrOnPrem: 'Cloud',
      },
      {
        vendorId: 'ibm',
        vendorName: 'Thales Luna / IBM Crypto Express',
        productName: 'Banking & Payment HSMs',
        role: 'HSMs físicos para pagamentos EMV, SIBS/Visa e assinaturas qualificadas',
        cloudOrOnPrem: 'On-Prem',
      },
    ],
    realWorldExamples: [
      'AWS S3 / BigQuery / Snowflake: cifram cada bloco/tabela com DEKs únicas embrulhadas pela KEK do cliente (CMEK/BYOK).',
      'Banca & SIBS (Pagamentos): PINs de cartões e chaves de emissores residem exclusivamente em HSMs físicos certificados PCI-HSM.',
      'Cloudflare, Signal & iMessage (PQ3): já protegem ligações e mensagens em produção com troca de chaves híbrida Pós-Quântica (`ML-KEM`).',
    ],
    keyTakeaway:
      'Nunca cifres dados em massa chamando o KMS diretamente nem faças hardcode de algoritmos: usa **Envelope Encryption (`DEK` local + `KEK` no KMS/HSM)** e prepara **Crypto-Agility + PQC Híbrido (`ML-KEM`)**.',
    failureModes: [
      {
        symptom: 'Fatura do Cloud KMS dispara milhares de euros e surgem erros `ThrottlingException` (HTTP 429) em picos.',
        rootCause:
          'A aplicação chama a API `KMS.Decrypt()` em cada pedido HTTP (10 000×/seg) em vez de fazer cache controlada da DEK em memória com TTL curto (Data Key Caching).',
        mitigation:
          'Usar **Envelope Encryption com Data Key Caching** (ex: reutilizar a mesma DEK em RAM durante 5 minutos ou N mil mensagens com nonces únicos, reduzindo chamadas KMS em 99,9%).',
      },
      {
        symptom: 'Migração futura para PQC exige reescrever 40 microserviços e re-emitir formatos de BD incompatíveis.',
        rootCause:
          'Falta de **Crypto-Agility**: algoritmo, versão e `key_id` não foram guardados como metadados ao lado do ciphertext.',
        mitigation:
          'Guardar sempre um cabeçalho versionado com cada dado cifrado (`{alg, kid, nonce, ciphertext, tag}`) para permitir migrar algoritmos gradualmente sem downtime.',
      },
    ],
    deepQuestions: [
      {
        level: 'Júnior',
        question: 'O que é "Crypto-Shredding" e porque ajuda no RGPD?',
        answer:
          'Apagar os dados de um cliente dentro de backups imutáveis antigos é quase impossível. Se cada cliente tiver a sua própria chave de encriptação (DEK/KEK), destruir essa chave torna os dados do cliente matematicamente lixo indecifrável em produção E em todos os backups antigos instantaneamente.',
      },
      {
        level: 'Sénior',
        question: 'Qual a diferença entre **BYOK** (*Bring Your Own Key*) e **HYOK** (*Hold Your Own Key*) na Cloud?',
        answer:
          'No **BYOK**, geras a chave no teu HSM on-prem e importas uma cópia para o Cloud KMS (podes revogá-la, mas durante o uso ela reside na Cloud). No **HYOK** (ex: AWS KMS XKS / GCP External Key Manager), a chave **nunca entra na Cloud**: cada pedido de unwrap chama o teu HSM externo via ligação privada — máxima soberania, mas adiciona latência e risco de disponibilidade se o teu HSM cair.',
      },
      {
        level: 'Staff',
        question: 'Devo já migrar todos os meus sistemas internos para Criptografia Pós-Quântica (PQC) em 2026?',
        answer:
          'Prioriza por **vida útil do segredo**: (1) **Já hoje**: ativa troca de chaves híbrida (`X25519 + ML-KEM-768`) em TLS/VPN externos para dados confidenciais de longo prazo (saúde, banca, segredos industriais) contra *Harvest Now, Decrypt Later*; (2) **Planeamento 2026–2030**: cria inventário criptográfico (CBOM) e garante *Crypto-Agility* antes de migrar assinaturas PKI (`ML-DSA`) conforme normas NIST/CNSA 2.0.',
      },
    ],
    productionMetrics: [
      { label: 'Chave pública ML-KEM-768 vs X25519', value: '1184 B vs 32 B', note: 'Cabe num único pacote TLS' },
      { label: 'Redução chamadas KMS c/ DEK Cache', value: '> 99,9%', note: 'Poupa latência e custos API' },
      { label: 'Norma física de HSM bancário', value: 'FIPS 140-3 L3', note: 'Tamper-responsive silicon' },
    ],
  },
];
