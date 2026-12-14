# Histórico do projeto: site e painel da ARPA

Tudo o que foi feito, na ordem, com o porquê de cada decisão. Escrito em linguagem simples.
Período: 28/11/2026 a 14/12/2026.

---

## Onde tudo está hoje

| O quê | Onde |
|---|---|
| Site | https://arparp.vercel.app (o antigo endereço arprp.vercel.app redireciona para ele) |
| Painel | https://arparp.vercel.app/admin |
| Código | https://github.com/Lucasblf/arprp (branch `main`; cada push publica sozinho) |
| Hospedagem, banco e fotos | Vercel, projeto `arprp` (região São Paulo) |
| Banco | PostgreSQL na Neon, criado pela aba Storage da Vercel (São Paulo) |
| Fotos | Vercel Blob `arprp-fotos` (acesso público) |
| Pasta no computador | `D:\fatec\arprp-painel` |
| Site antigo da faculdade | https://arparp-fatec.vercel.app (projeto `projeto-final`, guardado como foi entregue) |
| Manual completo | `docs/MANUAL.html` (também vai dentro do kit) |

---

## Linha do tempo

### Passo 1: Next.js com o mesmo visual (28/11)
- O site da faculdade era só HTML e CSS. Foi recriado em **Next.js**, com o visual idêntico ao original.
- Conferido elemento por elemento, em computador, tablet e celular: **0 diferenças**.
- Os endereços antigos `.html` passaram a redirecionar para os novos.

### Passo 2: banco de dados (01/12)
- Banco **Neon** criado pela Vercel, em **São Paulo**. O site também passou a rodar em São Paulo (`gru1`), perto do banco.
- Tabelas: notícias, fotos das notícias, destaques (notícias na página inicial), conquistas, diretoria, patrocinadores, carrossel, textos e usuários.
- Todo o conteúdo do site foi colocado no banco (`npm.cmd run banco`).

### Passo 3: site lendo do banco (01/12)
- O site passou a buscar tudo no banco. Uma única "página molde" monta qualquer notícia.
- As páginas ficam prontas em cache e se atualizam sozinhas (no máximo a cada 60 s).

### Passo 4: painel administrativo (01/12)
- Telas para notícias (editor de texto e fotos), notícias na página inicial, conquistas, diretoria, patrocinadores e textos.
- Ao salvar pelo painel, o site muda **na hora**.

### Passo 5: envio de fotos (01/12)
- Fotos guardadas no **Vercel Blob**. O primeiro Blob foi criado como "privado" por engano e foi refeito como **público**.
- O navegador diminui a foto e converte para **.webp** antes de enviar (de cerca de 2,4 MB para cerca de 266 KB).

### Passo 6: login (01/12)
- Senhas guardadas embaralhadas (bcrypt), login assinado (cookie de 7 dias) e bloqueio de 15 min depois de 5 senhas erradas.
- Comandos: `npm.cmd run criar-usuario` e `npm.cmd run trocar-senha`.

### Backups (01/12)
- Backup automático todo dia às 3h, guardado por 30 dias, com botão "Fazer backup agora".
- A tela **Backups** mostra o que mudou desde cada backup e volta o site inteiro ou só uma parte.
- Testado estragando o site de propósito: voltou idêntico.

### Destaques em carrossel (01/12)
- As conquistas passam sozinhas a cada 5 segundos. Com uma conquista só, o cartão fica parado.

### Site novo com animações (01/12)
- Protótipo aprovado e colocado no ar:
  - abertura com foto em movimento;
  - seções que aparecem ao rolar a página;
  - página de notícia nova;
  - carrossel de fotos sem limite.
- As fotos antigas eram enormes (cerca de 1 MB cada). Foram criadas versões leves: a página inicial foi de **5,2 MB para cerca de 1 MB** de fotos.
- Ajustes pedidos: sem o selo de idade, sem os botões e sem os números da abertura, botão "Como chegar" embaixo do mapa, e o nome passou a ser **"ARPA"** (sem "-RP").

### Acabamentos (08/12)
- **Páginas novas:** `/noticias` com todas as notícias e página de erro em português.
- **Prévia ao compartilhar:** imagem no WhatsApp e nas redes.
- **Para o Google:** `sitemap.xml`, `robots.txt` e `favicon.ico`.
- **Mapa:** troca pelo mapa de satélite e remoção do indicador de rolar e do botão "Como chegar".
- **Endereço:** o endereço oficial passou a ser **arparp.vercel.app**. O site da faculdade foi para arparp-fatec.vercel.app.

### Patrocinadores, destaques e LGPD (14/12)
- **WhatsApp** novo: (17) 98164-2563, com a mensagem "Olá, tudo bem, entrei pelo site da arpa".
- **Páginas novas:**
  - `/destaques`: todos os destaques;
  - `/patrocinadores`: com a foto de perfil de cada um e o link do Instagram;
  - `/privacidade`: política de proteção de dados (LGPD), com fotos publicadas com autorização dos pais e dos atletas.
- **Carrossel de destaques** sem setas, bolinhas e pausa: dá para arrastar com o dedo ou com o mouse.

### Editor de foto (14/12)
- Toda foto do painel abre um editor para recortar, aproximar ou **usar a foto inteira**, sem cortar nada.
- A moldura vem no formato de cada lugar:
  - capa: 16:10;
  - conquista: 4:5;
  - diretoria: 3:4;
  - patrocinador: redondo;
  - fotos da notícia: formato livre.
- Fotos já salvas têm o botão **"✂ Ajustar"**.

### Testes e limpeza (14/12)
- **O que foi criado:** 5 notícias, 5 destaques e 5 pessoas de teste. Parte pelo painel, com uma conta de teste, e parte por script.
- **Limpeza:** depois, foi tudo apagado, junto com 27 fotos de teste e a conta de teste.
- **Tempo para sumir do ar:** apagando pelo painel do computador, cerca de 50 s. Pelo painel no ar, na hora.
- **Diretoria:** Edinho e Gabriel saíram da diretoria **de propósito**. Hoje ela tem Peter, Cleber e Lucas.

### Conta master e kit de sobrevivência (14/12)
- **Editor:** cria e edita tudo, mas para **apagar** ou **voltar backup** faz um **pedido**.
- **Master:** aprova ou recusa os pedidos na tela **Pedidos** e é o único que cuida dos usuários.
- **Conta master do Lucas:** já criada.
- **Mudar o tipo de uma conta:** `npm.cmd run papel -- email master|editor`.
- **Kit:** `npm.cmd run kit` gera um ZIP com:
  - o código;
  - o conteúdo do banco (sem senhas);
  - todas as fotos;
  - o manual.

  Para colocar o conteúdo num banco novo: `npm.cmd run importar -- conteudo.json`.

---

## Decisões importantes (e o porquê)

| Decisão | Por quê |
|---|---|
| Next.js na Vercel | Site, painel e servidor num lugar só, de graça e publicando sozinho a cada push |
| Banco e site em São Paulo | Visitantes são de Rio Preto: tudo perto, mais rápido; dados no Brasil (LGPD) |
| Vercel Blob em vez de Cloudinary | Sem conta nova; tudo no mesmo painel da Vercel |
| Fotos diminuídas no navegador | Site leve e dentro do limite grátis |
| Backups próprios (não só os da Neon) | A Neon grátis só guarda 6 horas; aqui são 30 dias, com botão simples |
| Conta master | Mesmo que a senha de um editor vaze, ele não consegue apagar nem voltar backup sem aprovação |
| Senhas nunca no kit nem no GitHub | Se algo se perder, ninguém consegue invadir |
| Nome "ARPA" (sem "-RP") | Pedido do Lucas |

---

## Segurança (resumo)
- Senhas com bcrypt e login assinado (não dá para falsificar).
- Bloqueio de 15 min depois de 5 senhas erradas.
- Comandos ao banco sempre com parâmetros separados (contra *SQL injection*).
- Texto das notícias filtrado: só título, negrito, lista e link (contra *XSS*).
- O site público não tem formulário.
- Pedidos para o master aprovar; backups diários; kit para o pior caso.
- **Recomendado:** verificação em duas etapas (2FA) no GitHub, na Vercel e no e-mail.

## O que ainda depende do Lucas ou da ARPA
- Notícia "Festa de fim de ano" sem fotos e sem texto (preencher quando a festa acontecer).
- Confirmar a data da festa (23 ou 24 de outubro).
- Domínio .com.br (no futuro). Depois, trocar `SITE_URL` na Vercel.
- Plano da Vercel: o grátis é para uso não comercial.
- Política de privacidade revisada por um advogado; termos de autorização de imagem guardados pela ARPA.
- Gerar o kit uma vez por mês e guardar fora do computador.
