# Mapa do site — versão 1

Aprovado em 13/10/2026, com os ajustes do cliente (Belo Monte dentro de Projetos; Produtos e Loja incluídos).
Inspiração estrutural: pykore.org.br (ver `referencia-pykore.md`).

## Menu

**Início · Sobre · Cultura · Território · Projetos ▾ · Produtos · Conteúdos · Transparência · [Apoie]**

`Apoie` é um botão em destaque no cabeçalho, como o "Doe agora" do Pykôre.

Submenu **Projetos ▾**
- Todos os projetos
- Belo Monte e PBA-CI
- Restaura Amazônia · Casa do Guerreiro · Rituais Tradicionais · Monitoramento do Pescado · Internet nas Aldeias · Mudas Cítricas

## Páginas

### 1. Início `/`
1. **Abertura:** foto ou vídeo de drone do território com a frase "A floresta é a nossa casa" (tirada do texto da própria Berê).
2. **Apresentação** da Associação (criada em 2018) e botão "Conheça a Berê".
3. **Números:** 16 aldeias · 387 pessoas · 111 famílias. (Os 300 ha do Restaura Amazônia foram retirados a pedido do cliente em 13/10/2026.)
4. **Quem somos:** Mẽbêngôkre, "gente da água grande", com foto.
5. **Projetos em destaque:** 3 cards (Restaura Amazônia, Casa do Guerreiro, Monitoramento do Pescado).
6. **Faixa da Cultura (Kukradjá)** com imagem de fundo, levando para /cultura.
7. **Últimas notícias:** 3 cards.
8. **Parceiros:** faixa de logos.
9. **Chamada para apoiar** e assinatura da newsletter.

### 2. Sobre `/sobre`
- Quem somos, história e missão.
- Diretoria (9 nomes, com foto).
- Plano de Vida (2017, revisto a cada 5 anos), com o PDF quando for publicado.

### 3. Cultura `/cultura`
Cards no formato do Pykôre:
- Ngàb (Casa do Guerreiro)
- Pinturas corporais
- Artesanato das menire
- Língua Mẽbêngôkre
- Rituais e calendário tradicional
- Caça e pesca coletivas
- Kubengêt (anciões) e histórias
- Culinária

Só Ngàb e rituais têm texto hoje. Os outros precisam ser escritos com a Berê.

### 4. Território `/territorio`
- TI Trincheira-Bacajá: o Rio Bacajá até o Xingu, com mapa (há mapas em `legado/`).
- Proteção territorial contra madeireiros, garimpeiros e fazendeiros.
- **Aldeias:** 16 cards com nome, localização e foto (conteúdo a receber).

### 5. Projetos `/projetos`
- Página geral com filtro Em andamento / Concluídos. Belo Monte aparece em destaque no topo, porque é o contexto de vários projetos.
- Uma página por projeto em `/projetos/[nome]`.

| Página | Endereço | Origem no site atual |
|---|---|---|
| Belo Monte e PBA-CI | `/projetos/belo-monte` | usina-belo-monte + pba-ci |
| Restaura Amazônia (CI Brasil) | `/projetos/restaura-amazonia` | ci-brasil |
| Casa do Guerreiro (Ngàb) | `/projetos/casa-do-guerreiro` | casa-do-guerreiro |
| Rituais Tradicionais | `/projetos/rituais-tradicionais` | rituais-tradicionais |
| Monitoramento do Pescado | `/projetos/monitoramento-do-pescado` | monitoramento-do-pescado |
| Internet nas Aldeias (Fundo Casa) | `/projetos/internet-nas-aldeias` | fundo-casa-socioambiental |
| Mudas Cítricas (Prefeitura de Anapu) | `/projetos/mudas-citricas` | prefeitura-de-anapu |

Modelo de página de projeto: foto de abertura, ficha (quem, o quê, quando, financiador, valor), texto, galeria e notícias ligadas ao projeto.

### 6. Produtos e Loja `/produtos`
- Sociobiodiversidade do território: castanha, babaçu, cacau, copaíba e outros (lista completa em `legado/site-wordpress/textos/produtos.md`).
- Artesanato das menire, com a história de cada peça.
- **Loja:** no lançamento, catálogo com fotos e aviso "em breve". A venda abre depois (ver decisão pendente em `decisoes-e-pendencias.md`).

### 7. Conteúdos `/conteudos`
- Notícias, audiovisual (drone, vídeos do YouTube) e publicações, com filtro por categoria.
- Cada notícia é um arquivo MDX, como no blog da Ousadia.

### 8. Transparência `/transparencia`
- Prestação de contas por ano (PDFs).
- Recursos por projeto: valor e financiador.
- Documentos institucionais: estatuto, CNPJ, atas.

### 9. Apoie `/apoie`
- PIX e dados bancários, com texto sobre o impacto da doação.
- Pagamento por cartão ou PayPal fica para depois.

### 10. Contato `/contato`
- E-mail, endereço da sede, as 4 redes sociais e formulário que grava numa planilha (Apps Script, como no site da Ousadia).

### 11. Política de Privacidade `/privacidade`

### 12. Escuta `/escuta` (EN: `/en/listening`)
- Canal de ouvidoria: dúvidas, sugestões, elogios, reclamações e denúncias, com formulário anônimo por padrão (resposta opcional).
- Faixa com 190, 180 e 100 para risco imediato, e outros canais (e-mail, WhatsApp, sede).
- Fica no rodapé e na página Contato, não no menu principal. Adicionada em 16/12/2026.

## Rodapé
Logo, missão resumida, menu, contato, Instagram · TikTok · YouTube · LinkedIn, newsletter e parceiros.

## Redirecionamentos dos endereços antigos

O domínio continua o mesmo; os links antigos precisam continuar funcionando.

| Antigo | Novo |
|---|---|
| `/quem-somos` | `/sobre` |
| `/plano-de-vida` | `/sobre#plano-de-vida` |
| `/nosso-territorio` | `/territorio` |
| `/usina-belo-monte`, `/pba-ci` | `/projetos/belo-monte` |
| `/ci-brasil` | `/projetos/restaura-amazonia` |
| `/casa-do-guerreiro` | `/projetos/casa-do-guerreiro` |
| `/rituais-tradicionais` | `/projetos/rituais-tradicionais` |
| `/monitoramento-do-pescado` | `/projetos/monitoramento-do-pescado` |
| `/fundo-casa-socioambiental` | `/projetos/internet-nas-aldeias` |
| `/prefeitura-de-anapu` | `/projetos/mudas-citricas` |
| `/produtos` | `/produtos` |
| `/transparencia` | `/transparencia` |
| `/politica-de-privacidade` | `/privacidade` |

## Segunda fase
- Versão em inglês.
- Loja com venda online.
- Página individual por aldeia, se fizer sentido.
