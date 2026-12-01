// USUÁRIOS DO PAINEL E TROCA DE SENHA
import { sql } from "@/lib/db";
import { exigirAdmin } from "@/lib/auth";
import Aviso from "@/components/admin/Aviso";
import BotaoExcluirUsuario from "@/components/admin/BotaoExcluirUsuario";
import { FormNovoUsuario, FormTrocarSenha } from "@/components/admin/FormUsuario";

const quando = (d) =>
  d ? new Date(d).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" }) : "nunca entrou";

export default async function Usuarios({ searchParams }) {
  const { ok } = await searchParams;
  const eu = await exigirAdmin();
  const usuarios = await sql`SELECT id, nome, email, ultimo_acesso FROM usuarios ORDER BY nome`;

  return (
    <>
      <h1>Usuários e senha</h1>
      <p className="ajuda">Quem pode entrar no painel. Todos os usuários podem mudar tudo no site.</p>
      <Aviso ok={ok} />

      {usuarios.map((u) => (
        <div className="cartao linha" key={u.id}>
          <div className="linha-info">
            <strong>
              {u.nome} {u.id === eu.id && "(você)"}
            </strong>
            <small>
              {u.email} · último acesso: {quando(u.ultimo_acesso)}
            </small>
          </div>
          {u.id !== eu.id && <BotaoExcluirUsuario id={u.id} nome={u.nome} />}
        </div>
      ))}

      <h2>Trocar a minha senha</h2>
      <FormTrocarSenha />

      <h2>Dar acesso a outra pessoa</h2>
      <FormNovoUsuario />
    </>
  );
}
