# Decisões e pendências

## Decidido

| Data | Decisão |
|---|---|
| 13/10/2026 | Site novo em **Next.js**, publicado como site estático (mesmo modelo do site da Ousadia na Hostinger). O WordPress atual serve só como fonte de conteúdo. |
| 13/10/2026 | Estrutura inspirada no **pykore.org.br**. |
| 13/10/2026 | Mapa do site aprovado (`mapa-do-site.md`). **Belo Monte vai dentro do menu Projetos.** |
| 13/10/2026 | **Produtos e Loja** entram no site. No lançamento, catálogo com "em breve"; a venda abre logo depois. |
| 13/10/2026 | Números da home confirmados: 16 aldeias · 387 pessoas · 111 famílias. |
| 14/10/2026 | **Diretoria nova publicada** (lista enviada pelo cliente). Grafia "Nhàkrim" conforme o cliente (o Panorama escrevia "Nhôkrim"). |
| 14/10/2026 | **Versão em inglês no ar (decisão do cliente: site inteiro, publicar direto).** /en/ com endereços em inglês, layout próprio com lang="en", seletor PT · EN que leva à página equivalente, hreflang e sitemap bilíngue, 404 bilíngue (global-not-found). Tradução feita pela Ousadia a partir do conteúdo aprovado em português; termos em Mẽbêngôkre mantidos. Só os temas de Cultura aprovados. Recomendado: revisão por falante nativo e pela Coordenação. |
| 16/12/2026 | **Página Escuta (ouvidoria) criada e publicada em 16/12/2026; formulário ligado em 17/12/2026** (URL do Apps Script em `ESCUTA_ENDPOINT`) (deploy `490e6c1`, fonte `7467e9a`; o formulário ainda não envia até a Berê ligar o script). `/escuta/` e `/en/listening/`, linkadas no rodapé (PT e EN) e na página Contato. Canal para dúvidas, sugestões, elogios, reclamações e denúncias, anônimo por padrão (nome e contato só se a pessoa pedir resposta, com consentimento). Origem: pedido do cliente de uma página de ouvidoria; só a ideia do formulário foi aproveitada de um protótipo HTML avulso feito em outra conversa, o resto foi refeito no padrão do projeto. Envio por Apps Script (`docs/apps-script/escuta-bere.gs`), igual à newsletter, mas o site **lê a resposta** e só confirma o envio com `ok: true` (denúncia perdida sem aviso é grave). Enquanto `ESCUTA_ENDPOINT` (`lib/site.ts`) estiver vazio, o formulário avisa e indica e-mail e WhatsApp. Política de privacidade (PT e EN) ganhou a seção da Escuta. Textos são **rascunho da Ousadia**, a aprovar pela Associação. | 
| 16/12/2026 | **Next.js atualizado de 16.4.3 para 16.5.2** (versão exata no `package.json`). Motivo: o `npm audit` apontava 7 avisos moderados nas versões 16.0.0 a 16.4.4 e o `next build` falhava na 1ª tentativa por causa deles, quebrando o `npm run deploy`. Nenhum aviso atingia o site (exportação estática, sem servidor, `use cache`, Edge nem otimizador de imagens). `npm audit`: 0 vulnerabilidades (o `semver` do `sharp` também saiu). Build conferido: 46 páginas estáticas, 43 HTMLs, sem aviso. Diferença na saída: a 16.5.2 não gera mais `__next._full.txt` (nenhum script nem o `.htaccess` usa). **Publicado em 16/12/2026** (deploy `33b76f0`, fonte `10ca3ed`). Navegação conferida no site no ar: 8 páginas em português e 4 em inglês trocam sem recarregar e sem erro 4xx nas requisições. |
| 26/10/2026 | **Grafia "Kukradjá"** (acento agudo) confirmada pelo cliente e aplicada em todo o site (PT e EN), em `organizacao.md`, `mapa-do-site.md` e no mostruário do design system. Versões antigas do design system (v1, v2), a auditoria e a revisão de textos mantêm a grafia antiga como registro histórico. **Publicado em 16/12/2026** (deploy `4419e21`). |
| 26/10/2026 | **Crédito das fotos de drone: "Ousadia Marketing"**, no formato "Foto: Ousadia Marketing para a Associação Berê Xikrin" (`CREDITO_FOTO` e `CREDITO_FOTO_EN`). Nenhuma mudança de código. |
| 26/10/2026 | **Manual da marca ganhou "pai" na página Sobre:** nova seção "Manual de uso da marca" no fim de Sobre (PT e EN) com botão para a página do manual, e a trilha do manual agora é Início / Sobre / Manual da marca. Segue também linkado no rodapé. |
| 26/10/2026 | **Next.js atualizado de 16.4.0 para 16.4.3** (patch de segurança; o build da 16.4.0 parava com aviso de vulnerabilidade). Build e as 46 páginas estáticas conferidos. **Publicado em 26/10/2026** (deploy `560c885`, a partir do commit `fae1448`). |
| 18/10/2026 | **Página Apoie com os canais reais** (enviados pela Associação): endereço para entrega de doações em Altamira, WhatsApp, **PIX** (e-mail como chave, com titular e CNPJ), botão de copiar o PIX, vídeo no hero (YouTube `bhnmm2-K1lc`) com player e 3 fotos (PT e EN). Dados em `APOIO` e `FOTOS_APOIO` (`lib/site.ts`). |
| 15/10/2026 | **Newsletter ligada** (ver "Aguardando o cliente"): formulário do rodapé grava na planilha da Berê pelo Apps Script. |
| 26/10/2026 | **Manual de uso da marca (resumo)** em `/manual-da-marca/` (EN: `/en/brand-guidelines/`), linkado no rodapé. Página só informativa e resumida, baseada no PDF "Manual de Uso da Marca Berê Xikrin" (2026, enviado pelo cliente): princípios, logo e versões, espaço e tamanhos mínimos (60/35/25/20 mm), cores, tipografia, grafismos, imagens, nome e voz e usos incorretos. Quem quer usar a marca segue dois links: **Logos** e **Manual**, **Logos** para a pasta do Google Drive da Associação e **Manual** para o PDF no Drive (`LINKS` em `components/ManualMarca.tsx`). Downloads locais (ZIP, PNG) foram retirados do site. |
| 26/10/2026 | **Logo todo branco** (horizontal, vertical e símbolo, fundo transparente) para imagens escuras, gerado por `scripts/gera-logo-branco.cjs` a partir dos PNG leves: a tinta vira branco e o claro vira vazado. Fica em `Logo/leves/*-branco.png` (a distribuição é pela pasta do Drive). No branco puro o triângulo vermelho do "X" se funde com a letra; se a Berê quiser, o designer pode refazer com um contorno. |
| 14/10/2026 | **Fase 1 da auditoria + conteúdo do Panorama publicados.** Fotos responsivas (srcset), visualizador de galeria, imagens de compartilhamento JPG por página, canônico e títulos completos, erros 404 de pré-carregamento corrigidos no .htaccess, favicon.ico, CSP completa, HSTS com subdomínios, security.txt, "EN" removido. Conteúdo na voz da Associação: Sobre com missão, visão, governança, Rede Berê e trajetória; Território com dados e Belo Monte; Restaura completo (sem números de área nem valores); menire; Transparência com registro e financiadores; Glossário novo. Diretoria mantida como estava (cliente atualiza depois). Sede: Altamira. |
| 14/10/2026 | **Publicação pelo GitHub funcionando.** A Hostinger da Bere implanta a branch `deploy` de `xikrinbere/site` em `public_html`. Pegadinha: a primeira implantação só gravou depois que a `public_html` foi esvaziada (com os arquivos do zip lá, falhava sem aviso). Versão com rodapé novo e marca d'água no ar às 22h47 de 13/10 (Belém). |
| 14/10/2026 | **Grafismo só como marca d'água.** A faixa "Fita do R" saiu das costuras entre seções (e do topo dos cards); cada seção tem o grafismo no fundo, grande e quase transparente: quadrados do selo nas claras, listras em V nas escuras. Rótulos e marcadores de lista continuam. |
| 14/10/2026 | **Rodapé novo** inspirado no Fundo Brasil: marca, redes em ícones redondos, links, contato e newsletter (nome, e-mail, consentimento LGPD) sobre foto da aldeia escurecida. Política de privacidade atualizada para a newsletter. |
| 13/10/2026 | **No ar, só conteúdo do site antigo.** Rascunhos de Cultura (revisado: false) e o parágrafo das menire ficam fora até a Associação aprovar; a página Cultura publica só os temas revisados. |
| 13/10/2026 | **Conteúdo antes de subir:** fotos reais do site antigo em todo o site (galeria por projeto, diretoria com fotos, Plano de Vida, mapa da TI, artesanato das menire, capas); rascunhos de Cultura. A branch deploy NÃO foi atualizada: ainda tem a versão anterior. |
| 13/10/2026 | **Publicação autorizada.** Branch `deploy` enviada ao GitHub (commit c3f4823, fonte 09205e0). Falta ligar na Hostinger: backup do WordPress, esvaziar `public_html`, Implante de GitHub (repo OUSADIAMKT/BereXikrin, branch `deploy`). |
| 13/10/2026 | **Os 300 ha do Restaura Amazônia saem do site** a pedido do cliente (números, resumo do projeto, notícia e texto da página). |
| 13/10/2026 | Versão em **inglês** fica para a 2ª fase. *(Superada em 14/10/2026: o cliente pediu o site inteiro em inglês e ele já está no ar.)* |
| 13/10/2026 | Redes no site: Instagram, TikTok, YouTube e LinkedIn (links em `organizacao.md`). |
| 13/10/2026 | **Design system v2** em `design-system/`: paleta urucum/jenipapo/palha + acentos pequi/arara/floresta, Unbounded + Be Vietnam Pro, grafismos derivados do logo. Autocrítica em `design-system/critica.md`. |
| 13/10/2026 | Design system aprovado; site começado em Next.js, sem Tailwind, usando o CSS do design system. |
| 13/10/2026 | A prancha de grafismos recebida (Ajuawuiaki, Kumana, Jawarajuryna…) **não é usada**: os nomes são tupi, provavelmente Asurini do Xingu, não Mẽbêngôkre. Imagens geradas por IA (onça, arara, rio, folhagens, cestaria) também ficaram de fora. |

## Aguardando o cliente

- [ ] Nome, localização e fotos das **16 aldeias**
- [x] **Logo:** 3 versões SVG recebidas em 13/10/2026 (exportação do Canva, pesadas). Versões leves geradas em `Logo/leves/` (PNG 2000 px, WebP, ícones e avatar). Se existir o vetorial original do designer, ainda vale guardar
- [~] **Fotos:** 54 fotos do site antigo importadas (scripts/importa-fotos-legado.cjs). Ainda vale receber fotos novas do território, das aldeias, das pessoas e dos rituais (o material de drone está em `D:\BKP DRONE`)
- [ ] Cores ou grafismos que a Berê já usa, ou que quer evitar
- [ ] **Revisar os rascunhos de Cultura** (lib/cultura.ts, revisado: false): Pinturas corporais, Artesanato e adornos, Língua Mẽbêngôkre, Caça pesca e coleta, Kubengêt e as histórias, Comida e roça. Escritos em 13/10/2026 a partir do ISA (Povos Indígenas no Brasil) e de Lux Vidal; parte das fontes fala dos Kayapó/Xikrin em geral, não só do Bacajá. A página mostra aviso de revisão até todos virarem revisado: true
- [ ] Documentos da Transparência: prestações de contas, estatuto, CNPJ, atas
- [x] **Newsletter LIGADA em 15/10/2026** (URL AKfycby--sYcjgw... em lib/site.ts; script corrigido implantado pela Berê; teste "Teste Ousadia" gravado, pode apagar da planilha). Se mudar o .gs: lápis em Gerenciar implantações > Nova versão (mantém a URL). Três implantações do Apps Script continuaram pedindo login do Google (provável "Qualquer pessoa com Conta do Google" ou conta de organização). Plano B sugerido: Formulário Google como destino. Enquanto isso o formulário do rodapé avisa e indica o e-mail. Histórico:: na conta Google da Berê, criar uma planilha, colar `docs/apps-script/newsletter-bere.gs` em Extensões > Apps Script, implantar como App da Web (Executar como: Eu; Acesso: Qualquer pessoa) e mandar a URL /exec. Até lá o formulário avisa que a newsletter está sendo ligada e indica o e-mail.
- [x] **Apoie:** PIX, titular, CNPJ, WhatsApp e endereço de entrega recebidos e publicados em 18/10/2026. Conta bancária (agência e número) não foi enviada; só entra se a Associação quiser
- [ ] PDF do **Plano de Vida**, se já puder ser publicado
- [ ] Logos dos parceiros
- [x] Grafia confirmada: **Kukradjá** (26/10/2026), já aplicada no site
- [x] **Grafismos do design system validados** pelo cliente em 13/10/2026 (derivados do logo, uso como divisor e marcador liberado). Se surgirem grafismos Xikrin próprios (pintura com jenipapo), entram com nome e significado
- [x] **Autorizações de uso de imagem**: o cliente confirmou em 13/10/2026 que a Associação tem as autorizações
- [x] Banco de dados do WordPress apagado pelo cliente (14/10/2026)
- [ ] (depois) Endereço completo da sede em Altamira e confirmação no estatuto de 2023 (a ata de 2018 registra a Krãnh)
- [x] Diretoria atualizada em 14/10/2026 (Diretoria Executiva, Conselho Fiscal, Coordenação das Menires), em lib/diretoria.ts, PT e EN
- [ ] **Escuta:** (1) a Berê cria a planilha EXCLUSIVA e restrita e implanta `docs/apps-script/escuta-bere.gs` (passo a passo no topo do arquivo), e manda a URL `/exec` para entrar em `ESCUTA_ENDPOINT`; (2) definir **quem lê** as mensagens e o e-mail de aviso (definido em 16/12/2026: `escuta@berexikrin.org.br`, que precisa existir na Hostinger); (3) aprovar os textos, em especial as promessas de sigilo e de não retaliação; (4) decidir se promete **prazo de resposta** (não prometido hoje); (5) ~~criar a caixa escuta@berexikrin.org.br~~ (criada, confirmado em 17/12/2026). Teste de envio real depois de ligar; (6) avaliar se a página entra no menu principal (hoje só rodapé e Contato)
- [ ] Fotos dos novos membros (só Bep Kamaty tem foto); salvar em public/img/diretoria e apontar em lib/diretoria.ts
- [ ] Revisão da versão em inglês por falante nativo e pela Coordenação (Panorama traz a nova composição)
- [ ] Autorização de Pedro Rafael Pojo S. para o mapa (crédito já publicado)
- [ ] Valores do Restaura e nomes da equipe: publicar? Régua de logos e manual da CI
- [x] Crédito das fotos de drone: **Ousadia Marketing** (26/10/2026). É o crédito que o site já usa (`CREDITO_FOTO` em `lib/site.ts`)
- [x] Divisor entre seções: aprovado em 13/10 sem escolha explícita; aplicada a **Opção 1, Fita do R** (`components/Divisor.tsx`). Trocar é mudar um arquivo. Opções: (5 opções no design system: Fita do R, Quadrados do selo, Pontas de flecha, Listras em V, Triângulos alternados)
- [ ] **Manual da marca:** conferir se a pasta de logos e o PDF estão com acesso "qualquer pessoa com o link"; confirmar se a Associação aprova publicar a regra "não usar grafismos de outros povos" (a página não cita os nomes dos grafismos, só diz que são de outro povo)
- [ ] Selo do logo em versão negativa (contorno branco) com o designer

## A decidir depois

- **Como a loja vai vender.** O site é estático, então a venda passa por um serviço de fora:
  1. pedido pelo WhatsApp: o mais simples, sem custo;
  2. link de pagamento do Mercado Pago ou PagSeguro em cada produto;
  3. Shopify embutido no site: o mais completo, com mensalidade.
- ~~Onde fica a hospedagem~~: **Hostinger**, confirmado em 13/10/2026. Publicação pelo mesmo fluxo do site da Ousadia (branch `deploy`, Implante de GitHub no painel). Publicar substitui o WordPress atual.

## Próximo passo

Site no ar desde 13/10/2026, em português e inglês, com a página Apoie, a newsletter e o manual da marca publicados (última publicação: 26/10/2026). Próximo: conteúdo pendente do cliente (aldeias, revisão de Cultura, documentos da Transparência, fotos dos novos membros, logos dos parceiros) e as aprovações do manual da marca (ver "Aguardando o cliente").

## Observações sobre o site atual

- A página Transparência está vazia, e o texto de exemplo do tema, em inglês, ficou na Política de Privacidade.
- A biblioteca de mídia tem imagens de demonstração de um tema antigo ("megagym"). Elas foram separadas em `legado/site-wordpress/imagens/_demo-de-tema-nao-e-da-bere/`.
- **Acesso:** a senha de login do usuário `xikrinbere` foi compartilhada no chat em 13/10/2026. Recomendado trocá-la. Para a API do WordPress é preciso uma senha de aplicativo; o conector WordPress.com exige Jetpack AI ou Complete (pago).
