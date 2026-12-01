// FORMULÁRIO DA NOTÍCIA (o mesmo para criar e para editar)
import { salvarNoticia } from "@/app/admin/acoes";
import Editor from "./Editor";

// O banco devolve a data como objeto; o campo de data quer "2026-10-23"
const paraCampo = (data) => (data ? new Date(data).toISOString().slice(0, 10) : "");

export default function FormNoticia({ noticia = {} }) {
  return (
    <form action={salvarNoticia} className="cartao">
      {noticia.id && <input type="hidden" name="id" value={noticia.id} />}
      <div className="campos">
        <div className="campo campo-inteiro">
          <label htmlFor="titulo">Título *</label>
          <input id="titulo" name="titulo" type="text" required defaultValue={noticia.titulo} />
        </div>

        <div className="campo">
          <label htmlFor="data">Data</label>
          <input id="data" name="data" type="date" defaultValue={paraCampo(noticia.data)} />
        </div>
        <div className="campo">
          <label htmlFor="etiqueta">Etiqueta</label>
          <input id="etiqueta" name="etiqueta" type="text" defaultValue={noticia.etiqueta} />
          <small>Texto pequeno acima do título. Se deixar vazio, usa a data (ex.: 23 DE OUTUBRO).</small>
        </div>

        <div className="campo campo-inteiro">
          <label htmlFor="descricao">Resumo *</label>
          <textarea id="descricao" name="descricao" required defaultValue={noticia.descricao} />
          <small>Uma ou duas frases. Aparece no cartão da página inicial e no topo da notícia.</small>
        </div>

        <div className="campo">
          <label htmlFor="capa_url">Foto do cartão (endereço)</label>
          <input id="capa_url" name="capa_url" type="text" defaultValue={noticia.capa_url} placeholder="/img/brinquedo.webp" />
          <small>Foto que aparece no cartão da página inicial.</small>
        </div>
        <div className="campo">
          <label htmlFor="capa_alt">Descrição da foto do cartão</label>
          <input id="capa_alt" name="capa_alt" type="text" defaultValue={noticia.capa_alt} />
          <small>O que aparece na foto (para quem não enxerga).</small>
        </div>

        <div className="campo campo-inteiro">
          <span className="rotulo">Texto da notícia</span>
          <Editor inicial={noticia.conteudo || ""} />
        </div>

        <label className="marcar campo-inteiro">
          <input type="checkbox" name="publicada" defaultChecked={noticia.publicada ?? true} />
          Publicada (desmarque para esconder do site sem apagar)
        </label>
      </div>

      <div className="acoes">
        <button className="botao">{noticia.id ? "Salvar alterações" : "Criar notícia"}</button>
        <a className="botao botao-claro" href="/admin/noticias">
          Voltar
        </a>
      </div>
    </form>
  );
}
