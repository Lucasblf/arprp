"use client";
// Botão "Ajustar" de cada foto já enviada na notícia: abre o editor e troca pela versão recortada
import { useState } from "react";
import { useRouter } from "next/navigation";
import { enviarFoto } from "@/lib/enviarFoto";
import { trocarUrlFoto } from "@/app/admin/acoes";
import EditorFoto from "./EditorFoto";

export default function AjustarFotoNoticia({ id, noticiaId, url }) {
  const [aberto, setAberto] = useState(false);
  const [estado, setEstado] = useState("");
  const router = useRouter();

  async function pronto(blob) {
    setAberto(false);
    try {
      setEstado("Enviando…");
      const nova = await enviarFoto(new File([blob], "foto-ajustada.webp", { type: blob.type }), `noticias/${noticiaId}`);
      await trocarUrlFoto(id, nova);
      setEstado("");
      router.refresh();
    } catch (erro) {
      setEstado(`Não deu certo: ${erro.message}`);
    }
  }

  return (
    <>
      <button type="button" className="botao botao-claro" disabled={!!estado} onClick={() => setAberto(true)}>
        {estado || "✂ Ajustar"}
      </button>
      {aberto && <EditorFoto src={url} titulo="Ajustar foto da notícia" onPronto={pronto} onCancelar={() => setAberto(false)} />}
    </>
  );
}
