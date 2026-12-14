"use client";
// CAMPO DE UMA FOTO: mostra a foto atual e os botões "Enviar foto" / "Trocar foto" / "Ajustar".
// Ao escolher a foto, abre o editor no formato de onde ela vai aparecer (aspecto), para recortar
// ou usar inteira. O endereço da foto pronta vai num campo escondido junto com o formulário.
import { useRef, useState } from "react";
import { enviarFoto } from "@/lib/enviarFoto";
import EditorFoto from "./EditorFoto";

export default function CampoFoto({ nome, rotulo, inicial = "", pasta = "fotos", ajuda, aspecto = null, redondo = false }) {
  const [url, setUrl] = useState(inicial || "");
  const [estado, setEstado] = useState("");
  const [editando, setEditando] = useState(null); // { src, nomeArquivo, temporario }
  const seletor = useRef(null);

  function escolher(e) {
    const arquivo = e.target.files[0];
    e.target.value = "";
    if (!arquivo) return;
    if (!arquivo.type.startsWith("image/")) {
      setEstado("Não deu certo: escolha um arquivo de imagem (foto).");
      return;
    }
    setEditando({ src: URL.createObjectURL(arquivo), nomeArquivo: arquivo.name, temporario: true });
  }

  function fechar() {
    if (editando?.temporario) URL.revokeObjectURL(editando.src);
    setEditando(null);
  }

  async function pronto(blob) {
    const nomeArquivo = editando.nomeArquivo;
    fechar();
    try {
      setEstado("Enviando…");
      const arquivo = new File([blob], nomeArquivo.replace(/\.[^.]+$/, "") + ".webp", { type: blob.type });
      const nova = await enviarFoto(arquivo, pasta, (p) => setEstado(`Enviando… ${p}%`));
      setUrl(nova);
      setEstado("Foto pronta! Agora clique em Salvar.");
    } catch (erro) {
      setEstado(`Não deu certo: ${erro.message}`);
    }
  }

  const enviando = estado.startsWith("Enviando");

  return (
    <div className="campo">
      <span className="rotulo">{rotulo}</span>
      <div className="campo-foto">
        {url ? (
          <img className={`miniatura ${redondo ? "miniatura-redonda" : ""}`} src={url} alt="" />
        ) : (
          <div className={`miniatura miniatura-vazia ${redondo ? "miniatura-redonda" : ""}`}>sem foto</div>
        )}
        <div className="campo-foto-botoes">
          <button type="button" className="botao botao-claro" disabled={enviando} onClick={() => seletor.current.click()}>
            {url ? "Trocar foto" : "Enviar foto"}
          </button>
          {url && !enviando && (
            <div className="campo-foto-links">
              <button type="button" className="botao-link botao-link-azul" onClick={() => setEditando({ src: url, nomeArquivo: "foto-ajustada" })}>
                ✂ Ajustar / cortar
              </button>
              <button type="button" className="botao-link" onClick={() => { setUrl(""); setEstado("Foto retirada. Clique em Salvar."); }}>
                Tirar foto
              </button>
            </div>
          )}
        </div>
      </div>
      {estado && <small className={estado.startsWith("Não") ? "erro" : "estado"}>{estado}</small>}
      {ajuda && <small>{ajuda}</small>}
      <input ref={seletor} type="file" accept="image/*" hidden onChange={escolher} />
      <input type="hidden" name={nome} value={url} />
      {editando && (
        <EditorFoto
          src={editando.src}
          aspecto={aspecto}
          redondo={redondo}
          titulo={rotulo}
          onPronto={pronto}
          onCancelar={fechar}
        />
      )}
    </div>
  );
}
