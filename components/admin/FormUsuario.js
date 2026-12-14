"use client";
// Formulários de "novo usuário" e "trocar minha senha" (mostram erro ou sucesso na hora).
// Depois de enviar, o navegador limpa o formulário; em caso de erro, nome e e-mail voltam preenchidos.
import { useActionState } from "react";
import { criarUsuario, trocarMinhaSenha } from "@/app/admin/acoes";

function Mensagem({ estado }) {
  if (estado?.erro) return <p className="erro-caixa" role="alert">{estado.erro}</p>;
  if (estado?.ok) return <p className="aviso" role="status">✓ {estado.ok}</p>;
  return null;
}

const Campo = ({ id, nome = id, rotulo, tipo = "password", auto = "new-password", ajuda, valor }) => (
  <div className="campo">
    <label htmlFor={id}>{rotulo}</label>
    <input id={id} name={nome} type={tipo} required autoComplete={auto} defaultValue={valor} />
    {ajuda && <small>{ajuda}</small>}
  </div>
);

export function FormNovoUsuario() {
  const [estado, acao, enviando] = useActionState(criarUsuario, null);
  return (
    <form action={acao} className="cartao">
      <Mensagem estado={estado} />
      <div className="campos">
        <Campo id="nome" rotulo="Nome" tipo="text" auto="off" valor={estado?.nome} />
        <Campo id="email" rotulo="E-mail" tipo="email" auto="off" valor={estado?.email} />
        <Campo id="senha" rotulo="Senha" ajuda="Pelo menos 8 caracteres. Passe para a pessoa pessoalmente, não por mensagem." />
        <Campo id="repetir" rotulo="Repita a senha" />
        <div className="campo campo-inteiro">
          <label htmlFor="papel">Tipo de conta</label>
          <select id="papel" name="papel" defaultValue="editor">
            <option value="editor">Editor: cria e edita; para apagar ou voltar backup, pede aprovação</option>
            <option value="master">Master: aprova pedidos e cuida dos usuários</option>
          </select>
          <small>Para o Peter e a equipe, use Editor.</small>
        </div>
      </div>
      <div className="acoes">
        <button className="botao" disabled={enviando}>{enviando ? "Criando…" : "+ Criar usuário"}</button>
      </div>
    </form>
  );
}

export function FormTrocarSenha() {
  const [estado, acao, enviando] = useActionState(trocarMinhaSenha, null);
  return (
    <form action={acao} className="cartao">
      <Mensagem estado={estado} />
      <div className="campos">
        <div className="campo campo-inteiro">
          <label htmlFor="atual">Senha atual</label>
          <input id="atual" name="atual" type="password" required autoComplete="current-password" />
        </div>
        <Campo id="nova" rotulo="Nova senha" ajuda="Pelo menos 8 caracteres." />
        <Campo id="repetir-nova" nome="repetir" rotulo="Repita a nova senha" />
      </div>
      <div className="acoes">
        <button className="botao" disabled={enviando}>{enviando ? "Trocando…" : "Trocar senha"}</button>
      </div>
    </form>
  );
}
