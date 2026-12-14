// PARTES QUE SE REPETEM NO SITE: chamada para inscrição e rodapé
import { Revelar } from "./Animacoes";

export function Inscricao({ whatsapp }) {
  return (
    <section className="inscricao" id="inscricao">
      <div className="inscricao-luz inscricao-luz-1" />
      <div className="inscricao-luz inscricao-luz-2" />
      <Revelar className="conteudo inscricao-conteudo">
        <p className="sobretitulo sobretitulo-claro">Pronto para começar?</p>
        <h2>
          Vem correr <span className="destaque-claro">com a gente</span>
        </h2>
        <p>Chame no WhatsApp e venha fazer parte da ARPA. As aulas são gratuitas.</p>
        <a className="botao botao-claro botao-grande" href={whatsapp} target="_blank" rel="noopener">
          Falar no WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </Revelar>
    </section>
  );
}

const integrantes = ["lucasblf_", "lauracarvalho.v", "luispereirathiago"];

export function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo rodape-grade">
        <div className="rodape-marca">
          <img src="/img/web/logo_sem_fundo-960.webp" alt="" width="52" height="52" />
          <div>
            <strong>ARPA</strong>
            <span>Associação Riopretense Pró Atletismo</span>
          </div>
        </div>
        <nav className="rodape-links" aria-label="Páginas do site">
          <a href="/noticias">Novidades</a>
          <a href="/destaques">Destaques</a>
          <a href="/patrocinadores">Patrocinadores</a>
          <a href="/privacidade">Privacidade (LGPD)</a>
        </nav>
        <a className="rodape-insta" href="https://www.instagram.com/arpa.rp/" target="_blank" rel="noopener">
          <img src="/img/instagram.png" alt="" width="20" height="20" /> @arpa.rp
        </a>
      </div>
      <div className="conteudo rodape-credito">
        <img src="/img/web/fateclogo-960.webp" alt="Logo da Fatec Rio Preto" width="96" height="36" loading="lazy" />
        <p>
          Site criado pelos alunos da Fatec Rio Preto (Informática para Negócios, 2026):{" "}
          {integrantes.map((perfil, i) => (
            <span key={perfil}>
              <a href={`https://www.instagram.com/${perfil}/`} target="_blank" rel="noopener">
                @{perfil}
              </a>
              {i < integrantes.length - 2 ? ", " : i === integrantes.length - 2 ? " e " : "."}
            </span>
          ))}
        </p>
      </div>
    </footer>
  );
}
