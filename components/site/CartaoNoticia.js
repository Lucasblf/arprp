// CARTÃO DE NOTÍCIA (usado na página inicial e na página com todas as notícias)
import { Item } from "./Animacoes";
import { foto } from "@/lib/fotos";

export default function CartaoNoticia({ n }) {
  return (
    <Item como="article" className="cartao-noticia">
      <a href={`/noticias/${n.slug}`} className="cartao-noticia-link">
        <div className="cartao-noticia-foto">
          {n.capa_url ? <img src={foto(n.capa_url)} alt={n.capa_alt ?? ""} loading="lazy" /> : <div className="cartao-noticia-sem-foto" />}
        </div>
        <div className="cartao-noticia-texto">
          {n.etiqueta && <p className="etiqueta">{n.etiqueta}</p>}
          <h3>{n.titulo}</h3>
          <p>{n.descricao}</p>
          <span className="ler-mais">
            Ler notícia <span aria-hidden="true">→</span>
          </span>
        </div>
      </a>
    </Item>
  );
}
