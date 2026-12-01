"use server";
// ENTRAR E SAIR DO PAINEL
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { COOKIE, criarCracha, opcoesCookie } from "@/lib/sessao";

const MAX_ERROS = 5; // depois de 5 senhas erradas seguidas...
const MINUTOS_BLOQUEIO = 15; // ...o usuário fica bloqueado por 15 minutos

// Hash "de mentira" para gastar o mesmo tempo quando o e-mail não existe
// (assim ninguém descobre quais e-mails estão cadastrados pelo tempo de resposta)
const HASH_FALSO = "$2b$12$TdtEmK9AhVSA0HPBRwgenOmBkHuQDJKrMV1RC.aKL/sls0n/tIjJa";

const espera = (ms) => new Promise((r) => setTimeout(r, ms));

export async function entrar(estadoAnterior, fd) {
  const email = (fd.get("email") ?? "").toString().trim().toLowerCase();
  const senha = (fd.get("senha") ?? "").toString();
  const erro = { erro: "E-mail ou senha incorretos.", email };
  if (!email || !senha) return { erro: "Preencha o e-mail e a senha.", email };

  const [usuario] = await sql`SELECT id, senha_hash, falhas, bloqueado_ate FROM usuarios WHERE email = ${email}`;

  if (usuario?.bloqueado_ate && new Date(usuario.bloqueado_ate) > new Date()) {
    const minutos = Math.ceil((new Date(usuario.bloqueado_ate) - new Date()) / 60000);
    return { erro: `Muitas tentativas erradas. Tente de novo em ${minutos} minuto(s).`, email };
  }

  const certa = await bcrypt.compare(senha, usuario?.senha_hash ?? HASH_FALSO);
  if (!usuario || !certa) {
    if (usuario) {
      const falhas = usuario.falhas + 1;
      const bloqueio = falhas >= MAX_ERROS ? new Date(Date.now() + MINUTOS_BLOQUEIO * 60000) : null;
      await sql`UPDATE usuarios SET falhas = ${bloqueio ? 0 : falhas}, bloqueado_ate = ${bloqueio} WHERE id = ${usuario.id}`;
    }
    await espera(800); // deixa o "chute" de senhas bem mais lento
    return erro;
  }

  await sql`UPDATE usuarios SET falhas = 0, bloqueado_ate = NULL, ultimo_acesso = now() WHERE id = ${usuario.id}`;
  (await cookies()).set(COOKIE, await criarCracha(usuario.id), opcoesCookie);
  redirect("/admin");
}

export async function sair() {
  (await cookies()).delete(COOKIE);
  redirect("/admin/login");
}
