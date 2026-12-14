// LOGIN DO PAINEL: quem está logado e as travas das páginas e ações
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { sql } from "@/lib/db";
import { COOKIE, lerCracha } from "@/lib/sessao";

// Usuário logado (ou null). Confere no banco: se o usuário foi apagado, o crachá deixa de valer.
export async function usuarioAtual() {
  const token = (await cookies()).get(COOKIE)?.value;
  const id = await lerCracha(token);
  if (!id) return null;
  const [usuario] = await sql`SELECT id, nome, email, papel FROM usuarios WHERE id = ${id}`;
  if (!usuario) return null;
  return { ...usuario, master: usuario.papel === "master" };
}

// Usado no começo de toda página e ação do painel
export async function exigirAdmin() {
  const usuario = await usuarioAtual();
  if (!usuario) redirect("/admin/login");
  return usuario;
}

// Só a conta master passa (aprovar pedidos, criar e remover usuários)
export async function exigirMaster() {
  const usuario = await exigirAdmin();
  if (!usuario.master) redirect("/admin?ok=so-master");
  return usuario;
}
