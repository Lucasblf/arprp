// Cria as tabelas no banco e, se estiverem vazias, coloca o conteúdo atual do site.
// Uso: npm run banco   (precisa do DATABASE_URL no arquivo .env.local)
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";
import * as c from "../db/conteudo-inicial.mjs";

if (!process.env.DATABASE_URL) {
  console.error("Falta o DATABASE_URL no arquivo .env.local");
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);

// 1) Tabelas: tira os comentários e roda um comando por vez
const comandos = readFileSync(new URL("../db/tabelas.sql", import.meta.url), "utf8")
  .split("\n")
  .map((linha) => linha.replace(/--.*$/, ""))
  .join("\n")
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);
for (const comando of comandos) await sql.query(comando);
console.log(`Tabelas conferidas (${comandos.length} comandos).`);

// 2) Conteúdo inicial: só entra em tabela vazia, então não duplica nada
const vazia = async (tabela) => (await sql.query(`SELECT count(*)::int AS n FROM ${tabela}`))[0].n === 0;

if (await vazia("noticias")) {
  for (const n of c.noticias) {
    const [{ id }] = await sql`
      INSERT INTO noticias (slug, titulo, etiqueta, data, descricao, conteudo, capa_url, capa_alt)
      VALUES (${n.slug}, ${n.titulo}, ${n.etiqueta}, ${n.data}, ${n.descricao}, ${n.conteudo}, ${n.capa_url}, ${n.capa_alt})
      RETURNING id`;
    for (const [i, [url, alt]] of n.fotos.entries()) {
      await sql`INSERT INTO fotos_noticia (noticia_id, url, alt, ordem) VALUES (${id}, ${url}, ${alt}, ${i + 1})`;
    }
  }
  console.log(`+ ${c.noticias.length} notícias`);
}

if (await vazia("destaques")) {
  for (const [i, slug] of c.destaques.entries()) {
    await sql`INSERT INTO destaques (noticia_id, ordem) SELECT id, ${i + 1} FROM noticias WHERE slug = ${slug}`;
  }
  console.log(`+ ${c.destaques.length} destaques`);
}

if (await vazia("conquistas")) {
  for (const [i, q] of c.conquistas.entries()) {
    await sql`INSERT INTO conquistas (titulo, etiqueta, descricao, imagem_url, imagem_alt, ordem)
              VALUES (${q.titulo}, ${q.etiqueta}, ${q.descricao}, ${q.imagem_url}, ${q.imagem_alt}, ${i + 1})`;
  }
  console.log(`+ ${c.conquistas.length} conquista(s)`);
}

if (await vazia("diretoria")) {
  for (const [i, [nome, funcao, foto, alt]] of c.diretoria.entries()) {
    await sql`INSERT INTO diretoria (nome, funcao, foto_url, foto_alt, ordem) VALUES (${nome}, ${funcao}, ${foto}, ${alt}, ${i + 1})`;
  }
  console.log(`+ ${c.diretoria.length} pessoas na diretoria`);
}

if (await vazia("patrocinadores")) {
  for (const [i, nome] of c.patrocinadores.entries()) {
    await sql`INSERT INTO patrocinadores (nome, ordem) VALUES (${nome}, ${i + 1})`;
  }
  console.log(`+ ${c.patrocinadores.length} patrocinadores`);
}

// Textos: acrescenta só as chaves que faltam (não apaga o que o cliente já mudou)
for (const [chave, valor, rotulo] of c.textos) {
  await sql`INSERT INTO textos (chave, valor, rotulo) VALUES (${chave}, ${valor}, ${rotulo}) ON CONFLICT (chave) DO NOTHING`;
}
console.log(`Textos conferidos (${c.textos.length}).`);

// 3) Resumo
const tabelas = ["noticias", "fotos_noticia", "destaques", "conquistas", "diretoria", "patrocinadores", "carrossel", "textos", "usuarios"];
for (const t of tabelas) {
  const [{ n }] = await sql.query(`SELECT count(*)::int AS n FROM ${t}`);
  console.log(`  ${t.padEnd(15)} ${n}`);
}
console.log("Pronto!");
