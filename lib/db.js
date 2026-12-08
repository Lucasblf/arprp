// LIGAÇÃO COM O BANCO (Neon) e as buscas que o site usa
import { neon } from "@neondatabase/serverless";

export const sql = neon(process.env.DATABASE_URL);

// Notícias marcadas para aparecer em NOVIDADES na página inicial, na ordem escolhida
export async function buscarDestaques() {
  return sql`
    SELECT n.slug, n.titulo, n.etiqueta, n.descricao, n.capa_url, n.capa_alt
    FROM destaques d
    JOIN noticias n ON n.id = d.noticia_id
    WHERE n.publicada
    ORDER BY d.ordem, d.id`;
}

// Cartão grande da seção DESTAQUES
export async function buscarConquistas() {
  return sql`SELECT * FROM conquistas WHERE ativa ORDER BY ordem, id`;
}

export async function buscarDiretoria() {
  return sql`SELECT * FROM diretoria ORDER BY ordem, id`;
}

export async function buscarPatrocinadores() {
  return sql`SELECT * FROM patrocinadores ORDER BY ordem, id`;
}

// Textos fixos no formato { chave: valor }
export async function buscarTextos() {
  const linhas = await sql`SELECT chave, valor FROM textos`;
  return Object.fromEntries(linhas.map((l) => [l.chave, l.valor]));
}

// Uma notícia pelo endereço (slug), já com as fotos em ordem
export async function buscarNoticia(slug) {
  const [noticia] = await sql`SELECT * FROM noticias WHERE slug = ${slug} AND publicada`;
  if (!noticia) return null;
  noticia.fotos = await sql`
    SELECT url, alt FROM fotos_noticia WHERE noticia_id = ${noticia.id} ORDER BY ordem, id`;
  return noticia;
}

// Endereços de todas as notícias publicadas (para gerar as páginas)
export async function buscarSlugs() {
  return sql`SELECT slug FROM noticias WHERE publicada`;
}

// Todas as notícias publicadas, da mais nova para a mais antiga (página /noticias e sitemap)
export async function buscarNoticias() {
  return sql`
    SELECT slug, titulo, etiqueta, descricao, capa_url, capa_alt, data, atualizada_em
    FROM noticias
    WHERE publicada
    ORDER BY data DESC NULLS LAST, criada_em DESC`;
}
