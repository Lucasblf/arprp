"use client";
// ENVIAR FOTOS para a página da notícia
// Uma foto: abre o editor para recortar (ou usar inteira) antes de enviar.
// Várias de uma vez: envia direto; depois cada uma tem o botão "Ajustar" na lista.
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { enviarFoto } from "@/lib/enviarFoto";
import { adicionarFotos } from "@/app/admin/acoes";
import EditorFoto from "./EditorFoto";

export default function EnviarFotos({ noticiaId, descricaoPadrao }) {
  const [estado, setEstado] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [editando, setEditando] = useState(null); // { src, nome }
  const seletor = useRef(null);
  const router = useRouter();

  async function enviarTodas(arquivos) {
    setEnviando(true);
    const urls = [];
    const erros = [];
    for (const [i, arquivo] of arquivos.entries()) {
      try {
        const rotulo = arquivos.length > 1 ? `Foto ${i + 1} de ${arquivos.length}` : "Foto";
        setEstado(`${rotulo}: preparando…`);
        urls.push(await enviarFoto(arquivo, `noticias/${noticiaId}`, (p) => setEstado(`${rotulo}: enviando… ${p}%`)));
      } catch (erro) {
        erros.push(`${arquivo.name}: ${erro.message}`);
      }
    }
    if (urls.length) await adicionarFotos(noticiaId, urls, descricaoPadrao);
    setEnviando(false);
    setEstado(`${urls.length} foto(s) adicionada(s).` + (erros.length ? ` Não deu certo: ${erros.join("; ")}` : ""));
    router.refresh();
  }

  function escolher(e) {
    const arquivos = [...e.target.files].filter((a) => a.type.startsWith("image/"));
    e.target.value = "";
    if (!arquivos.length) return;
    if (arquivos.length === 1) {
      setEditando({ src: URL.createObjectURL(arquivos[0]), nome: arquivos[0].name });
    } else {
      enviarTodas(arquivos);
    }
  }

  function fechar() {
    if (editando) URL.revokeObjectURL(editando.src);
    setEditando(null);
  }

  async function pronto(blob) {
    const nome = editando.nome.replace(/\.[^.]+$/, "") + ".webp";
    fechar();
    await enviarTodas([new File([blob], nome, { type: blob.type })]);
  }

  return (
    <div className="cartao">
      <div className="linha">
        <div className="linha-info">
          <strong>Adicionar fotos</strong>
          <small>
            Escolhendo uma foto, abre a tela para cortar. Pode escolher várias de uma vez (segure Ctrl, ou toque em
            várias no celular): elas entram direto e depois dá para ajustar cada uma.
          </small>
        </div>
        <button type="button" className="botao" disabled={enviando} onClick={() => seletor.current.click()}>
          {enviando ? "Enviando…" : "+ Escolher fotos"}
        </button>
      </div>
      {estado && <p className={estado.includes("Não deu certo") ? "erro" : "estado"} role="status">{estado}</p>}
      <input ref={seletor} type="file" accept="image/*" multiple hidden onChange={escolher} />
      {editando && <EditorFoto src={editando.src} titulo="Nova foto da notícia" onPronto={pronto} onCancelar={fechar} />}
    </div>
  );
}
