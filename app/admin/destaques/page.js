// NOTÍCIAS NA PÁGINA INICIAL (seção NOVIDADES)
import { sql } from "@/lib/db";
import { adicionarDestaque } from "@/app/admin/acoes";
import BotoesOrdem from "@/components/admin/BotoesOrdem";
import BotaoExcluir from "@/components/admin/BotaoExcluir";
import Aviso from "@/components/admin/Aviso";

export default async function Destaques({ searchParams }) {
  const { ok } = await searchParams;
  const destaques = await sql`
    SELECT d.id, n.titulo, n.etiqueta, n.capa_url, n.publicada
    FROM destaques d JOIN noticias n ON n.id = d.noticia_id
    ORDER BY d.ordem, d.id`;
  const fora = await sql`
    SELECT id, titulo FROM noticias
    WHERE id NOT IN (SELECT noticia_id FROM destaques)
    ORDER BY data DESC NULLS LAST, criada_em DESC`;

  return (
    <>
      <h1>Notícias na página inicial</h1>
      <p className="ajuda">
        Estas notícias aparecem em NOVIDADES, na página inicial, nesta ordem. O ideal é deixar 3 (a
        seção foi desenhada para 3 cartões lado a lado). Tirar daqui não apaga a notícia.
      </p>
      <Aviso ok={ok} />

      {destaques.map((d, i) => (
        <div className="cartao linha" key={d.id}>
          <strong className="numero-ordem">{i + 1}º</strong>
          {d.capa_url ? <img className="miniatura" src={d.capa_url} alt="" /> : <div className="miniatura" />}
          <div className="linha-info">
            <strong>{d.titulo}</strong>
            <small>{d.etiqueta}</small>
          </div>
          {!d.publicada && <span className="etiqueta-estado">ESCONDIDA</span>}
          <BotoesOrdem tabela="destaques" id={d.id} primeiro={i === 0} ultimo={i === destaques.length - 1} />
          <BotaoExcluir
            tabela="destaques"
            id={d.id}
            volta="/admin/destaques?ok=salvo"
            pergunta="Tirar esta notícia da página inicial? (A notícia continua existindo.)"
            texto="Tirar da inicial"
          />
        </div>
      ))}
      {destaques.length === 0 && <p className="cartao">Nenhuma notícia na página inicial.</p>}

      <h2>Colocar outra notícia na página inicial</h2>
      {fora.length > 0 ? (
        <form action={adicionarDestaque} className="cartao linha">
          <div className="campo linha-info">
            <label htmlFor="noticia_id">Notícia</label>
            <select id="noticia_id" name="noticia_id" required>
              {fora.map((n) => (
                <option key={n.id} value={n.id}>
                  {n.titulo}
                </option>
              ))}
            </select>
          </div>
          <button className="botao">+ Colocar na inicial</button>
        </form>
      ) : (
        <p className="cartao">Todas as notícias já estão na página inicial.</p>
      )}
    </>
  );
}
