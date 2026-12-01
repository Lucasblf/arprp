// EDITAR NOTÍCIA + FOTOS
import { notFound } from "next/navigation";
import { sql } from "@/lib/db";
import { adicionarFoto, salvarFoto } from "@/app/admin/acoes";
import FormNoticia from "@/components/admin/FormNoticia";
import BotoesOrdem from "@/components/admin/BotoesOrdem";
import BotaoExcluir from "@/components/admin/BotaoExcluir";
import Aviso from "@/components/admin/Aviso";

export default async function EditarNoticia({ params, searchParams }) {
  const { id } = await params;
  const { ok } = await searchParams;
  const [noticia] = await sql`SELECT * FROM noticias WHERE id = ${Number(id) || 0}`;
  if (!noticia) notFound();
  const fotos = await sql`SELECT * FROM fotos_noticia WHERE noticia_id = ${noticia.id} ORDER BY ordem, id`;
  const volta = `/admin/noticias/${noticia.id}?ok=foto#fotos`;

  return (
    <>
      <div className="topo-pagina">
        <div>
          <h1>Editar notícia</h1>
          <p className="ajuda">
            Endereço no site: <a href={`/noticias/${noticia.slug}`} target="_blank" rel="noopener">/noticias/{noticia.slug} ↗</a>
          </p>
        </div>
      </div>
      <Aviso ok={ok} />

      <FormNoticia noticia={noticia} />

      {/* FOTOS DA NOTÍCIA */}
      <h2 id="fotos">Fotos da página ({fotos.length})</h2>
      <p className="ajuda">
        Com 2 fotos ou mais, a página mostra um carrossel com setas. Com 1 foto, mostra a foto sozinha.
        Use as setas ↑ ↓ para mudar a ordem.
      </p>

      {fotos.map((f, i) => (
        <div className="cartao linha" key={f.id}>
          <img className="miniatura" src={f.url} alt="" />
          <form action={salvarFoto} className="linha-info campos">
            <input type="hidden" name="id" value={f.id} />
            <input type="hidden" name="noticia_id" value={noticia.id} />
            <div className="campo">
              <label htmlFor={`url-${f.id}`}>Endereço da foto</label>
              <input id={`url-${f.id}`} name="url" type="text" required defaultValue={f.url} />
            </div>
            <div className="campo">
              <label htmlFor={`alt-${f.id}`}>Descrição</label>
              <input id={`alt-${f.id}`} name="alt" type="text" defaultValue={f.alt} />
            </div>
            <div>
              <button className="botao botao-claro">Salvar foto</button>
            </div>
          </form>
          <BotoesOrdem tabela="fotos_noticia" id={f.id} volta={volta} primeiro={i === 0} ultimo={i === fotos.length - 1} />
          <BotaoExcluir tabela="fotos_noticia" id={f.id} volta={volta} pergunta="Tirar esta foto da notícia?" texto="Tirar" />
        </div>
      ))}

      <form action={adicionarFoto} className="cartao">
        <input type="hidden" name="noticia_id" value={noticia.id} />
        <div className="campos">
          <div className="campo">
            <label htmlFor="nova-url">Nova foto (endereço) *</label>
            <input id="nova-url" name="url" type="text" required placeholder="/img/nome-da-foto.webp" />
            <small>No passo das fotos, aqui vai virar um botão “Enviar foto”.</small>
          </div>
          <div className="campo">
            <label htmlFor="nova-alt">Descrição da foto</label>
            <input id="nova-alt" name="alt" type="text" />
          </div>
        </div>
        <div className="acoes">
          <button className="botao">+ Adicionar foto</button>
        </div>
      </form>

      {/* EXCLUIR */}
      <h2>Apagar notícia</h2>
      <div className="cartao linha">
        <p className="linha-info">
          Apaga a notícia, as fotos dela e a página no site. Não tem como desfazer. Se quiser só esconder,
          desmarque “Publicada” lá em cima.
        </p>
        <BotaoExcluir
          tabela="noticias"
          id={noticia.id}
          volta="/admin/noticias?ok=excluido"
          pergunta={`Apagar a notícia "${noticia.titulo}" para sempre?`}
          texto="Apagar notícia"
        />
      </div>
    </>
  );
}
