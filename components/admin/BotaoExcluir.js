"use client";
// Botão vermelho que pergunta "tem certeza?" antes de apagar
import { excluir } from "@/app/admin/acoes";

export default function BotaoExcluir({ tabela, id, volta, pergunta = "Tem certeza que quer excluir?", texto = "Excluir" }) {
  return (
    <form
      action={excluir}
      onSubmit={(e) => {
        if (!confirm(pergunta)) e.preventDefault();
      }}
    >
      <input type="hidden" name="tabela" value={tabela} />
      <input type="hidden" name="id" value={id} />
      {volta && <input type="hidden" name="volta" value={volta} />}
      <button className="botao botao-perigo">{texto}</button>
    </form>
  );
}
