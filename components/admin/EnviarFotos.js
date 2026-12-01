"use client";
// ENVIAR VÁRIAS FOTOS DE UMA VEZ para a página da notícia
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { enviarFoto } from "@/lib/enviarFoto";
import { adicionarFotos } from "@/app/admin/acoes";

export default function EnviarFotos({ noticiaId, descricaoPadrao }) {
  const [estado, setEstado] = useState("");
  const [enviando, setEnviando] = useState(false);
  const seletor = useRef(null);
  const router = useRouter();

  async function escolher(e) {
    const arquivos = [...e.target.files];
    e.target.value = "";
    if (!arquivos.length) return;
    setEnviando(true);
    const urls = [];
    const erros = [];
    for (const [i, arquivo] of arquivos.entries()) {
      try {
        const rotulo = `Foto ${i + 1} de ${arquivos.length}`;
        setEstado(`${rotulo}: preparando…`);
        urls.push(await enviarFoto(arquivo, `noticias/${noticiaId}`, (p) => setEstado(`${rotulo}: enviando… ${p}%`)));
      } catch (erro) {
        erros.push(`${arquivo.name}: ${erro.message}`);
      }
    }
    if (urls.length) await adicionarFotos(noticiaId, urls, descricaoPadrao);
    setEnviando(false);
    setEstado(
      `${urls.length} foto(s) adicionada(s).` + (erros.length ? ` Não deu certo: ${erros.join("; ")}` : "")
    );
    router.refresh();
  }

  return (
    <div className="cartao">
      <div className="linha">
        <div className="linha-info">
          <strong>Adicionar fotos</strong>
          <small>Pode escolher várias de uma vez (segure Ctrl para marcar mais de uma). Elas entram no final da lista.</small>
        </div>
        <button type="button" className="botao" disabled={enviando} onClick={() => seletor.current.click()}>
          {enviando ? "Enviando…" : "+ Escolher fotos"}
        </button>
      </div>
      {estado && <p className={estado.includes("Não deu certo") ? "erro" : "estado"} role="status">{estado}</p>}
      <input ref={seletor} type="file" accept="image/*" multiple hidden onChange={escolher} />
    </div>
  );
}
