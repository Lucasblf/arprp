"use client";
// Botão para tirar o acesso de alguém ao painel (pergunta antes)
import { excluirUsuario } from "@/app/admin/acoes";

export default function BotaoExcluirUsuario({ id, nome }) {
  return (
    <form
      action={excluirUsuario}
      onSubmit={(e) => {
        if (!confirm(`Tirar o acesso de ${nome} ao painel?`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button className="botao botao-perigo">Tirar acesso</button>
    </form>
  );
}
