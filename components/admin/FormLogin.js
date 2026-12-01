"use client";
// Formulário de login (mostra a mensagem de erro sem perder o e-mail digitado)
import { useActionState, useState } from "react";
import { entrar } from "@/app/admin/acoes-login";

export default function FormLogin() {
  const [estado, acao, enviando] = useActionState(entrar, { erro: "", email: "" });
  const [verSenha, setVerSenha] = useState(false);

  return (
    <form action={acao} className="campos-login">
      {estado.erro && (
        <p className="erro-caixa" role="alert">
          {estado.erro}
        </p>
      )}
      <div className="campo">
        <label htmlFor="email">E-mail</label>
        <input id="email" name="email" type="email" autoComplete="username" required defaultValue={estado.email} />
      </div>
      <div className="campo">
        <label htmlFor="senha">Senha</label>
        <input id="senha" name="senha" type={verSenha ? "text" : "password"} autoComplete="current-password" required />
      </div>
      <label className="marcar">
        <input type="checkbox" checked={verSenha} onChange={(e) => setVerSenha(e.target.checked)} />
        Mostrar senha
      </label>
      <button className="botao botao-grande" disabled={enviando}>
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
