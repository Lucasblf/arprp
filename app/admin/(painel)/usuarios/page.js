// USUÁRIOS DO PAINEL E TROCA DE SENHA
// Todo mundo troca a própria senha. Só a conta master vê a lista, cria e remove usuários.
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
  const usuarios = eu.master ? await sql`SELECT id, nome, email, papel, ultimo_acesso FROM usuarios ORDER BY papel DESC, nome` : [];

  return (
    <>
      <h1>Usuários e senha</h1>
      <p className="ajuda">
        {eu.master
          ? "Contas EDITOR criam e editam tudo, mas para apagar algo ou voltar um backup precisam da sua aprovação (tela Pedidos). Contas MASTER aprovam e cuidam dos usuários."
          : "Aqui você troca a sua senha. Para criar ou remover acessos, fale com quem tem a conta master."}
      </p>
      <Aviso ok={ok} />

      {eu.master &&
        usuarios.map((u) => (
          <div className="cartao linha" key={u.id}>
            <div className="linha-info">
              <strong>
                {u.nome} {u.id === eu.id && "(você)"}
                <span className={`etiqueta-papel ${u.papel === "master" ? "master" : ""}`}>{u.papel === "master" ? "MASTER" : "EDITOR"}</span>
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

      {eu.master && (
        <>
          <h2>Dar acesso a outra pessoa</h2>
          <FormNovoUsuario />
        </>
      )}
    </>
  );
}
