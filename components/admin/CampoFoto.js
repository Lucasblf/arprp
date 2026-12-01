"use client";
// CAMPO DE UMA FOTO: mostra a foto atual e o botão "Enviar foto" / "Trocar foto".
// O endereço da foto enviada vai num campo escondido junto com o formulário.
import { useRef, useState } from "react";
import { enviarFoto } from "@/lib/enviarFoto";

export default function CampoFoto({ nome, rotulo, inicial = "", pasta = "fotos", ajuda }) {
  const [url, setUrl] = useState(inicial || "");
  const [estado, setEstado] = useState("");
  const seletor = useRef(null);

  async function escolher(e) {
    const arquivo = e.target.files[0];
    e.target.value = "";
    if (!arquivo) return;
    try {
      setEstado("Preparando a foto…");
      const nova = await enviarFoto(arquivo, pasta, (p) => setEstado(`Enviando… ${p}%`));
      setUrl(nova);
      setEstado("Foto enviada! Agora clique em Salvar.");
    } catch (erro) {
      setEstado(`Não deu certo: ${erro.message}`);
    }
  }

  const enviando = estado.startsWith("Preparando") || estado.startsWith("Enviando");

  return (
    <div className="campo">
      <span className="rotulo">{rotulo}</span>
      <div className="campo-foto">
        {url ? <img className="miniatura" src={url} alt="" /> : <div className="miniatura miniatura-vazia">sem foto</div>}
        <div className="campo-foto-botoes">
          <button type="button" className="botao botao-claro" disabled={enviando} onClick={() => seletor.current.click()}>
            {url ? "Trocar foto" : "Enviar foto"}
          </button>
          {url && !enviando && (
            <button type="button" className="botao-link" onClick={() => { setUrl(""); setEstado("Foto retirada. Clique em Salvar."); }}>
              Tirar foto
            </button>
          )}
        </div>
      </div>
      {estado && <small className={estado.startsWith("Não") ? "erro" : "estado"}>{estado}</small>}
      {ajuda && <small>{ajuda}</small>}
      <input ref={seletor} type="file" accept="image/*" hidden onChange={escolher} />
      <input type="hidden" name={nome} value={url} />
    </div>
  );
}
