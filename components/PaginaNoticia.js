// Molde das páginas de notícia: header, banner, conteúdo, inscrição e rodapé
import Cabecalho from "./Cabecalho";
import MenuCelular from "./MenuCelular";
import Inscricao from "./Inscricao";
import Rodape from "./Rodape";

export default function PaginaNoticia({ etiqueta, titulo, descricao, whatsapp, children }) {
  return (
    <>
      <Cabecalho />

      {/* BANNER DA PÁGINA */}
      <section className="pagina-banner">
        <div className="conteudo-central">
          <div className="topo-menu">
            <a className="botao-voltar" href="/">← VOLTAR PARA A PÁGINA INICIAL</a>
            <MenuCelular />
          </div>
          <p className="subtitulo-secao subtitulo-claro">{etiqueta}</p>
          <h1>{titulo}</h1>
          <p className="pagina-descricao">{descricao}</p>
        </div>
      </section>

      {/* FOTOS E TEXTO */}
      <section className="pagina-galeria">{children}</section>

      <Inscricao whatsapp={whatsapp} />
      <Rodape />
    </>
  );
}

export function BotaoVoltarEscuro() {
  return (
    <a className="botao-voltar botao-voltar-escuro" href="/">← VOLTAR PARA A PÁGINA INICIAL</a>
  );
}
