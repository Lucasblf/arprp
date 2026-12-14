// MUDA O TIPO DE CONTA (master ou editor), sem precisar digitar senha.
// Uso: npm.cmd run papel -- email@exemplo.com master
//      npm.cmd run papel -- email@exemplo.com editor
// Sem argumentos, só mostra a lista de usuários e o tipo de cada um.
import { neon } from "@neondatabase/serverless";

const sql = neon(process.env.DATABASE_URL);
const [email, papel] = process.argv.slice(2);

if (email && papel) {
  if (!["master", "editor"].includes(papel)) {
    console.error('O tipo precisa ser "master" ou "editor".');
    process.exit(1);
  }
  const [u] = await sql`SELECT id, papel FROM usuarios WHERE email = ${email.toLowerCase()}`;
  if (!u) {
    console.error(`Não existe usuário com o e-mail ${email}.`);
    process.exit(1);
  }
  const masters = (await sql`SELECT count(*)::int AS n FROM usuarios WHERE papel = 'master'`)[0].n;
  if (u.papel === "master" && papel === "editor" && masters <= 1) {
    console.error("Esta é a única conta master. Crie outra master antes de tirar esta.");
    process.exit(1);
  }
  await sql`UPDATE usuarios SET papel = ${papel} WHERE id = ${u.id}`;
  console.log(`\nPronto: ${email} agora é ${papel.toUpperCase()}.`);
}

console.log("\nUsuários:");
for (const u of await sql`SELECT nome, email, papel FROM usuarios ORDER BY papel DESC, nome`) {
  console.log(`  ${u.papel === "master" ? "MASTER" : "editor"}  ${u.nome} (${u.email})`);
}
console.log("");
