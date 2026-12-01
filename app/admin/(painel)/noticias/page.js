// LISTA DE NOTÍCIAS
import { sql } from "@/lib/db";
import Aviso from "@/components/admin/Aviso";

export default async function ListaNoticias({ searchParams }) {
  const { ok } = await searchParams;
  const noticias = await sql`
    SELECT n.id, n.slug, n.titulo, n.etiqueta, n.capa_url, n.publicada,
           (SELECT count(*) FROM fotos_noticia f WHERE f.noticia_id = n.id)::int AS fotos,
           EXISTS (SELECT 1 FROM destaques d WHERE d.noticia_id = n.id) AS na_inicial
    FROM noticias n
    ORDER BY n.data DESC NULLS LAST, n.criada_em DESC`;

  return (
    <>
      <div className="topo-pagina">
        <div>
          <h1>Notícias</h1>
          <p className="ajuda">Clique em uma notícia para editar. Cada notícia tem a sua página no site.</p>
        </div>
        <a className="botao" href="/admin/noticias/nova">
          + Nova notícia
        </a>
      </div>
      <Aviso ok={ok} />

      {noticias.map((n) => (
        <div className="cartao linha" key={n.id}>
          {n.capa_url ? <img className="miniatura" src={n.capa_url} alt="" /> : <div className="miniatura" />}
          <div className="linha-info">
            <strong>{n.titulo}</strong>
            <small>
              {n.etiqueta || "sem etiqueta"} · {n.fotos} foto(s)
              {n.na_inicial && " · aparece na página inicial"}
            </small>
          </div>
          {!n.publicada && <span className="etiqueta-estado">ESCONDIDA</span>}
          <a className="botao botao-claro" href={`/noticias/${n.slug}`} target="_blank" rel="noopener">
            Ver ↗
          </a>
          <a className="botao" href={`/admin/noticias/${n.id}`}>
            Editar
          </a>
        </div>
      ))}
      {noticias.length === 0 && <p className="cartao">Nenhuma notícia ainda.</p>}
    </>
  );
}
