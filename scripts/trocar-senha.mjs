// Troca a senha de um usuário do painel pelo terminal (para quando alguém esquece a senha).
// Uso: npm.cmd run trocar-senha   (a senha não aparece na tela enquanto você digita)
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

const usuarios = await sql`SELECT id, nome, email FROM usuarios ORDER BY criado_em`;
if (!usuarios.length) {
  console.log("\nNão há nenhum usuário. Crie um com: npm.cmd run criar-usuario\n");
  process.exit(0);
}
console.log("\n=== Trocar a senha de um usuário do painel ===\n");
console.log("Usuários cadastrados:");
usuarios.forEach((u, i) => console.log(`  ${i + 1}. ${u.nome} (${u.email})`));

const escolha = usuarios.length === 1 ? "1" : await perguntar("\nNúmero do usuário: ");
const usuario = usuarios[Number(escolha) - 1];
if (!usuario) {
  console.error("\nNúmero inválido. Nada foi mudado.");
  process.exit(1);
}
console.log(`\nNova senha para ${usuario.nome} (${usuario.email}):`);
const senha = await perguntar("Nova senha (mínimo 8 caracteres): ", true);
const repetir = await perguntar("Repita a nova senha: ", true);
rl.close();

if (senha.length < 8 || senha !== repetir) {
  console.error("\nA senha precisa ter 8 caracteres ou mais, e as duas precisam ser iguais. Nada foi mudado.");
  process.exit(1);
}

// Troca a senha e também tira qualquer bloqueio por senhas erradas
await sql`UPDATE usuarios SET senha_hash = ${await bcrypt.hash(senha, 12)}, falhas = 0, bloqueado_ate = NULL WHERE id = ${usuario.id}`;
console.log(`\nPronto! Senha trocada. Entre em https://arparp.vercel.app/admin com ${usuario.email} e a senha nova.\n`);
