import "@/styles/festa-fim-de-ano.css";
import PaginaNoticia from "@/components/PaginaNoticia";

const descricao = "Encerramos mais uma temporada com gratidão, integração e muita celebração junto das famílias.";

export const metadata = { title: "Festa de fim de ano | ARPA-RP", description: descricao };

// Página ainda sem fotos e texto (igual ao site original)
export default function FestaFimDeAno() {
  return <PaginaNoticia etiqueta="COMUNIDADE ARPA-RP" titulo="Festa de fim de ano" descricao={descricao} />;
}
