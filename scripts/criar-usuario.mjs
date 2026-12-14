// Cria um usuário do painel pelo terminal (usado para o primeiro acesso).
// Uso: npm run criar-usuario   (a senha não aparece na tela enquanto você digita)
import readline from "node:readline";
import bcrypt from "bcryptjs";
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) {
  console.error("Falta o DATABASE_URL no arquivo .env.local");
  process.exit(1);
}
const sql = neon(process.env.DATABASE_URL);

const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
let escondido = false;
rl._writeToOutput = (texto) => {
  if (!escondido) rl.output.write(texto);
  else if (texto.includes("\n") || texto.includes("\r")) rl.output.write("\n");
  else rl.output.write("*".repeat(texto.length));
};
const perguntar = (texto, esconder = false) =>
  new Promise((ok) => {
    console.log(texto); // a pergunta numa linha só dela (alguns terminais não mostram linha pela metade)
    escondido = esconder;
    rl.question("", (resposta) => {
      escondido = false;
      ok(resposta.trim());
    });
  });

console.log("\n=== Novo usuário do painel da ARPA ===\n");
const nome = await perguntar("Nome: ");
const email = (await perguntar("E-mail: ")).toLowerCase();
const master = /^s/i.test(await perguntar("Conta MASTER? Ela aprova pedidos e cuida dos usuários (s/n): "));
const senha = await perguntar("Senha (mínimo 8 caracteres): ", true);
const repetir = await perguntar("Repita a senha: ", true);
rl.close();

if (!nome || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
  console.error("\nNome ou e-mail inválido. Nada foi criado.");
  process.exit(1);
}
if (senha.length < 8 || senha !== repetir) {
  console.error("\nA senha precisa ter 8 caracteres ou mais, e as duas precisam ser iguais. Nada foi criado.");
  process.exit(1);
}
if ((await sql`SELECT 1 FROM usuarios WHERE email = ${email}`).length) {
  console.error("\nJá existe um usuário com esse e-mail. Nada foi criado.");
  process.exit(1);
}

await sql`INSERT INTO usuarios (nome, email, senha_hash, papel) VALUES (${nome}, ${email}, ${await bcrypt.hash(senha, 12)}, ${master ? "master" : "editor"})`;
console.log(`\nPronto! Usuário "${nome}" criado como ${master ? "MASTER" : "EDITOR"}. Entre em /admin com o e-mail ${email} e a senha que você escolheu.\n`);
