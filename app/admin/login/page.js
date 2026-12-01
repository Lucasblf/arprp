// TELA DE LOGIN DO PAINEL
import { redirect } from "next/navigation";
import { usuarioAtual } from "@/lib/auth";
import FormLogin from "@/components/admin/FormLogin";

export const dynamic = "force-dynamic";
export const metadata = { title: "Entrar | Painel ARPA-RP" };

export default async function Login() {
  if (await usuarioAtual()) redirect("/admin"); // já está logado
  return (
    <main className="login">
      <div className="login-caixa">
        <div className="login-marca">
          <img src="/img/logo_sem_fundo.webp" alt="" />
          <span>
            ARPA-RP <small>PAINEL</small>
          </span>
        </div>
        <h1>Entrar</h1>
        <p className="ajuda">Use o e-mail e a senha cadastrados para o painel.</p>
        <FormLogin />
        <a className="login-voltar" href="/">
          ← Voltar para o site
        </a>
      </div>
    </main>
  );
}
