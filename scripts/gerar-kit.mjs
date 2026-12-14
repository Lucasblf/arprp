// KIT DE SOBREVIVÊNCIA: monta um ZIP com tudo para manter o site sem depender de ninguém.
// Uso: npm.cmd run kit      → cria D:\fatec\ARPA-kit-AAAA-MM-DD.zip (ao lado da pasta do projeto)
// Contém: código-fonte, conteúdo do banco (sem senhas), todas as fotos e o manual.
// NÃO contém senhas nem chaves secretas (elas ficam só na Vercel).
import fs from "node:fs";
import path from "node:path";
import { execSync } from "node:child_process";
import { neon } from "@neondatabase/serverless";
import { list } from "@vercel/blob";

const raiz = path.resolve(new URL("..", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1"));
const hoje = new Date().toISOString().slice(0, 10);
const nome = `ARPA-kit-${hoje}`;
const pasta = path.join(path.dirname(raiz), nome);
const zip = `${pasta}.zip`;
const sql = neon(process.env.DATABASE_URL);

fs.rmSync(pasta, { recursive: true, force: true });
fs.mkdirSync(path.join(pasta, "banco"), { recursive: true });
fs.mkdirSync(path.join(pasta, "fotos"), { recursive: true });
console.log(`Montando ${nome}…`);

// 1) Código-fonte (do jeito que está no GitHub, sem senhas)
execSync(`git archive --format=zip -o "${path.join(pasta, "codigo-fonte.zip")}" HEAD`, { cwd: raiz });
console.log("  código-fonte.zip");

// 2) Conteúdo do banco (sem a tabela de usuários: senhas não saem do banco)
const TABELAS = ["noticias", "fotos_noticia", "destaques", "conquistas", "diretoria", "patrocinadores", "carrossel", "textos"];
const conteudo = { gerado_em: new Date().toISOString(), tabelas: {} };
for (const t of TABELAS) conteudo.tabelas[t] = await sql.query(`SELECT * FROM ${t} ORDER BY ${t === "textos" ? "chave" : "id"}`);
fs.writeFileSync(path.join(pasta, "banco", "conteudo.json"), JSON.stringify(conteudo, null, 1));
fs.copyFileSync(path.join(raiz, "db", "tabelas.sql"), path.join(pasta, "banco", "tabelas.sql"));
console.log("  banco/conteudo.json e banco/tabelas.sql");

// 3) Todas as fotos enviadas pelo painel (Vercel Blob), com o mapa endereço → arquivo
const mapa = {};
let cursor;
let total = 0;
do {
  const r = await list({ cursor, limit: 1000 });
  for (const b of r.blobs) {
    const destino = path.join(pasta, "fotos", ...b.pathname.split("/"));
    fs.mkdirSync(path.dirname(destino), { recursive: true });
    fs.writeFileSync(destino, Buffer.from(await (await fetch(b.url)).arrayBuffer()));
    mapa[b.url] = `fotos/${b.pathname}`;
    total++;
  }
  cursor = r.cursor;
} while (cursor);
fs.writeFileSync(path.join(pasta, "fotos", "mapa.json"), JSON.stringify(mapa, null, 1));
console.log(`  fotos/ (${total} fotos do painel; as fotos antigas do site estão dentro do código, em public/img)`);

// 4) Manual e leia-me
fs.copyFileSync(path.join(raiz, "docs", "MANUAL.html"), path.join(pasta, "MANUAL.html"));
fs.writeFileSync(
  path.join(pasta, "LEIA-ME.txt"),
  `KIT DO SITE DA ARPA (${hoje})\r\n\r\nAbra o arquivo MANUAL.html (duplo clique) e leia com calma.\r\n\r\n` +
    `- codigo-fonte.zip  -> o site e o painel (o mesmo que está no GitHub)\r\n` +
    `- banco/            -> todo o conteúdo (notícias, destaques, diretoria, patrocinadores, textos)\r\n` +
    `- fotos/            -> todas as fotos enviadas pelo painel\r\n\r\n` +
    `Senhas e chaves secretas NÃO estão aqui: ficam na Vercel (veja o manual).\r\n`
);

// 5) Fecha o ZIP
fs.rmSync(zip, { force: true });
execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${pasta}\\*' -DestinationPath '${zip}' -Force"`);
fs.rmSync(pasta, { recursive: true, force: true });
console.log(`\nPronto! ${zip} (${(fs.statSync(zip).size / 1024 / 1024).toFixed(1)} MB)`);
console.log("Guarde uma cópia fora deste computador (Google Drive, pendrive).");
