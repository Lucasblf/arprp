"use client";
// "Usar este backup": escolhe o que voltar e pergunta antes de fazer
import { useState } from "react";
import { usarBackup } from "@/app/admin/acoes";

export default function FormUsarBackup({ id, quando, partes }) {
  const [parte, setParte] = useState("tudo");
  const [enviando, setEnviando] = useState(false);
  return (
    <form
      action={usarBackup}
      className="usar-backup"
      onSubmit={(e) => {
        const oque = partes[parte].toLowerCase();
        if (!confirm(`Voltar ${oque} para como era em ${quando}?\n\nO que foi feito depois disso nessa parte será desfeito. (O jeito de agora fica guardado num backup, caso queira desfazer.)`)) {
          e.preventDefault();
          return;
        }
        setEnviando(true);
      }}
    >
      <input type="hidden" name="id" value={id} />
      <div className="campo">
        <label htmlFor={`parte-${id}`}>O que voltar</label>
        <select id={`parte-${id}`} name="parte" value={parte} onChange={(e) => setParte(e.target.value)}>
          {Object.entries(partes).map(([valor, rotulo]) => (
            <option key={valor} value={valor}>
              {rotulo}
            </option>
          ))}
        </select>
      </div>
      <button className="botao" disabled={enviando}>
        {enviando ? "Voltando…" : "Usar este backup"}
      </button>
    </form>
  );
}
