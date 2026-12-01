# ARPA-RP — site com painel administrativo

Site da **Associação Riopretense Pró Atletismo (ARPA-RP)**, de São José do Rio Preto, que oferece aulas gratuitas de atletismo para crianças e jovens.

## Origem

O projeto começou como trabalho de extensão do curso de Informática para Negócios da Fatec Rio Preto (2026), desenvolvido por Lucas Bandeira Lima Ferreira, Laura de Carvalho Vicente e Thiago Luis Pereira, como um site estático em HTML e CSS.

A partir dessa base, o desenvolvimento continua com **Lucas Bandeira Lima Ferreira**, transformando o site em um sistema que a própria associação consegue atualizar, sem mexer em código.

## O que vai ter de novo

**Painel administrativo com login**
- Área restrita com usuário e senha (senha guardada de forma criptografada).
- Apenas administradores autorizados conseguem alterar o site.

**Conteúdo editável por formulários prontos**
- **Notícias:** adicionar notícia com título, data, descrição e várias fotos; a página é criada automaticamente.
- **Destaques:** escolher quais notícias aparecem em destaque na página inicial.
- **Diretoria:** adicionar, editar ou remover pessoas (nome, função e foto).
- **Carrossel e patrocinadores:** incluir, trocar ou reordenar imagens e logos.
- **Textos do site:** alterar horários, endereço e outras informações.

**Imagens enviadas pelo próprio cliente**
- Upload direto pelo painel (a foto é diminuída e convertida para .webp automaticamente) e guardada no Vercel Blob.

**Banco de dados**
- Todo o conteúdo fica salvo em banco de dados, e o site busca as informações de lá.

**Domínio próprio**
- Publicado na Vercel; futuramente com endereço .com.br.

## Tecnologias

| Parte | Tecnologia |
|---|---|
| Site e painel | HTML, CSS, JavaScript e Next.js |
| Banco de dados | PostgreSQL (Neon) |
| Imagens | Vercel Blob |
| Hospedagem | Vercel |
| Versionamento | Git e GitHub |

## Status

🚧 Em desenvolvimento. O site roda em Next.js com o mesmo visual do original, lendo tudo do banco; o painel funciona pela internet, com login, envio de fotos e atualização na hora.

## Como rodar no computador

```bash
npm install
npm run dev
```

Depois abra http://localhost:3000 (site) ou http://localhost:3000/admin (painel).

> O painel pede e-mail e senha. Para criar o primeiro usuário: `npm run criar-usuario` (a senha não aparece enquanto você digita). Os outros podem ser criados pelo próprio painel, em “Usuários e senha”.

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `app/(site)/` | as páginas do site (`page.js` = página inicial; `noticias/[slug]` = qualquer notícia do banco) |
| `app/admin/` | o painel administrativo (`acoes.js` = o que grava no banco) |
| `components/` | pedaços repetidos do site; `components/admin/` = peças do painel |
| `proxy.js`, `lib/auth.js` e `lib/sessao.js` | o login do painel |
| `lib/db.js` | ligação com o banco e as buscas que o site usa |
| `db/` | tabelas do banco e conteúdo inicial (`npm run banco` cria tudo) |
| `styles/` | os CSS (`geral.css`, `index.css` e `noticia.css`) |
| `public/img/` | as imagens |

Para rodar no computador é preciso o arquivo `.env.local` com o `DATABASE_URL` (baixe com `npx vercel env pull .env.local`).
