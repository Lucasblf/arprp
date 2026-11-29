// RODAPÉ
const integrantes = ["lucasblf_", "lauracarvalho.v", "luispereirathiago"];

export default function Rodape() {
  return (
    <footer className="rodape">
      <div className="conteudo-central rodape-credito">
        <span className="fatec-fundo">
          <img src="/img/fateclogo.webp" alt="Logo da Fatec Rio Preto" loading="lazy" />
        </span>
        <div className="credito-texto">
          <p>
            Site desenvolvido pelos alunos da Fatec Rio Preto, 1º período de Informática para
            Negócios, São José do Rio Preto.
          </p>
          <div className="credito-integrantes">
            {integrantes.map((perfil) => (
              <a
                key={perfil}
                className="link-instagram"
                href={`https://www.instagram.com/${perfil}/`}
                target="_blank"
                rel="noopener"
              >
                <img src="/img/instagram.png" alt="" loading="lazy" />@{perfil}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
