// IMPORTAR CONTEÚDO DO KIT: coloca o conteúdo salvo no kit (banco/conteudo.json) num banco PostgreSQL.
// Uso (emergência, banco novo e vazio): npm.cmd run importar -- caminho\do\conteudo.json
// Cria as tabelas (db/tabelas.sql) e recoloca tudo com os mesmos números (id). NÃO apaga nada que já exista:
// se uma tabela já tiver conteúdo, ela é pulada.
import fs from "node:fs";
import { neon } from "@neondatabase/serverless";

const arquivo = process.argv[2];
if (!process.env.DATABASE_URL || !arquivo) {
  console.error("Uso: npm.cmd run importar -- caminho\\do\\conteudo.json   (precisa do DATABASE_URL no .env.local)");
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);
const { tabelas: dados } = JSON.parse(fs.readFileSync(arquivo, "utf8"));

const comandos = fs
  .readFileSync(new URL("../db/tabelas.sql", import.meta.url), "utf8")
  .split("\n")
  .map((l) => l.replace(/--.*$/, ""))
  .join("\n")
  .split(";")
  .map((s) => s.trim())
  .filter(Boolean);
for (const c of comandos) await sql.query(c);

const ORDEM = ["noticias", "fotos_noticia", "destaques", "conquistas", "diretoria", "patrocinadores", "carrossel", "textos"];
for (const t of ORDEM) {
  const linhas = dados[t] ?? [];
  const [{ n }] = await sql.query(`SELECT count(*)::int AS n FROM ${t}`);
  if (n > 0) {
    console.log(`${t}: já tem conteúdo, pulei`);
    continue;
  }
  if (!linhas.length) continue;
  const cols = Object.keys(linhas[0]).map((c) => `"${c}"`).join(", ");
  await sql.query(`INSERT INTO ${t} (${cols}) SELECT ${cols} FROM jsonb_populate_recordset(null::${t}, $1::jsonb)`, [JSON.stringify(linhas)]);
  if (t !== "textos") await sql.query(`SELECT setval(pg_get_serial_sequence('${t}', 'id'), coalesce(max(id), 1)) FROM ${t}`);
  console.log(`${t}: ${linhas.length} linha(s) importada(s)`);
}
console.log("\nPronto. Depois crie a conta master com: npm.cmd run criar-usuario");
