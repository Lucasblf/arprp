// LOGIN DO PAINEL: quem está logado e a trava das páginas e ações
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { COOKIE, lerCracha } from "@/lib/sessao";

// Usuário logado (ou null). Confere no banco: se o usuário foi apagado, o crachá deixa de valer.
export async function usuarioAtual() {
  const token = (await cookies()).get(COOKIE)?.value;
  const id = await lerCracha(token);
  if (!id) return null;
  const [usuario] = await sql`SELECT id, nome, email FROM usuarios WHERE id = ${id}`;
  return usuario ?? null;
}

// Usado no começo de toda página e ação do painel
export async function exigirAdmin() {
  const usuario = await usuarioAtual();
  if (!usuario) redirect("/admin/login");
  return usuario;
}
