import "@/styles/index.css";
import Cabecalho from "@/components/Cabecalho";
import MenuCelular from "@/components/MenuCelular";
import Carrossel from "@/components/Carrossel";
import Inscricao from "@/components/Inscricao";
import Rodape from "@/components/Rodape";

// Conteúdo que depois virá do banco (painel)
const novidades = [
  {
    link: "/noticias/festa-do-dia-das-criancas",
    imagem: "/img/brinquedo.webp",
    alt: "Crianças brincando em um tobogã inflável na pista de atletismo",
    etiqueta: "23 DE OUTUBRO",
    titulo: "Festa do Dia das Crianças",
    descricao: "Um dia especial para celebrar a alegria, a amizade e cada pequena grande conquista dos nossos atletas.",
  },
  {
    link: "/noticias/festa-de-fim-de-ano",
    imagem: "/img/carreta.webp",
    alt: "Carreta iluminada chegando à festa da ARPA-RP à noite",
    etiqueta: "COMUNIDADE ARPA-RP",
    titulo: "Festa de fim de ano",
    descricao: "Encerramos mais uma temporada com gratidão, integração e muita celebração junto das famílias.",
  },
  {
    link: "/noticias/passos-que-viram-marcas",
    imagem: "/img/criancas.webp",
    alt: "Grupo de crianças e adolescentes da ARPA-RP reunidos na pista de atletismo",
    etiqueta: "TREINOS E COMPETIÇÕES",
    titulo: "Passos que viram marcas",
    descricao: "Rotina, dedicação e espírito de equipe: nossos atletas seguem treinando para novos desafios.",
  },
];

const diretoria = [
  { foto: "diretoria_treinador_peter", nome: "Peter Camargo", funcao: "COORDENADOR E TREINADOR", alt: "Peter Camargo, treinador da ARPA-RP" },
  { foto: "diretoria_diretor_cleber", nome: "Cleber", funcao: "DIRETOR", alt: "Cleber, diretor da ARPA-RP" },
  { foto: "diretoria_diretor_edinho", nome: "Edinho", funcao: "DIRETOR", alt: "Edinho, diretor da ARPA-RP" },
  { foto: "diretoria_filmmaker_gabriel", nome: "Gabriel", funcao: "FILMMAKER", alt: "Gabriel, filmmaker da ARPA-RP" },
  { foto: "diretoria_filmmaker_lucas", nome: "Lucas", funcao: "FILMMAKER", alt: "Lucas, filmmaker da ARPA-RP" },
];

const apoiadores = [
  "arcomarrp", "reativamove", "maribellotti", "capellaealine", "techmess_rp",
  "neusa.massoterapeuta", "suco_sabor_saude", "institutogiulianofverdi", "matheuslolii", "grupomacali",
];

function GrupoApoiadores({ copia }) {
  return (
    <div className="faixa-grupo" aria-hidden={copia ? "true" : undefined}>
      {apoiadores.map((nome, i) => (
        <div className="apoiador" key={i}>
          <span className="apoiador-letra">{nome[0].toUpperCase()}</span>
          {nome}
        </div>
      ))}
    </div>
  );
}

function InfoGrid({ titulo, dias, horario, idade, elite }) {
  const itens = [
    ["Gratuito", "VALOR"],
    [dias, "DIAS"],
    [horario, "HORÁRIO"],
    [idade, "IDADE"],
  ];
  return (
    <div className={elite ? "info-grid info-grid-elite" : "info-grid"}>
      <span className="info-titulo">{titulo}</span>
      {itens.map(([valor, rotulo]) => (
        <div className="info-item" key={rotulo}>
          <span className="info-valor">{valor}</span>
          <span className="info-rotulo">{rotulo}</span>
        </div>
      ))}
    </div>
  );
}

export default function Inicio() {
  return (
    <>
      <Cabecalho naInicial />

      {/* SEÇÃO INÍCIO */}
      <section className="container" id="inicio">
        <div className="hero-content">
          <div className="topo-menu">
            <p className="localizacao">SÃO JOSÉ DO RIO PRETO · SP</p>
            <MenuCelular naInicial />
          </div>

          <h1>
            MOVIMENTO QUE<br />
            <span className="destaque-claro">TRANSFORMA</span>
          </h1>

          <p className="descricao">
            Atletismo para crianças, adolescentes e atletas de alto rendimento. Uma história de
            dedicação ao esporte que começou em 1971.
          </p>
        </div>
      </section>

      {/* SEÇÃO PROJETO */}
      <section className="secao-professor" id="projeto">
        <div className="professor-wrapper">
          <div className="container-professor">
            <img
              className="imagem-professor"
              alt="Grupo de crianças e adolescentes da ARPA-RP reunidos na pista de atletismo"
              src="/img/criancas.webp"
            />
          </div>

          <div className="professor-conteudo">
            <p className="subtitulo-iniciacao">PROJETO DE INICIAÇÃO</p>
            <h2>
              O PRIMEIRO PASSO <span className="destaque">COMEÇA AQUI</span>
            </h2>
            <p className="texto-principal">
              O projeto da ARPA-RP abre as portas do atletismo para crianças a partir de 5 anos e
              adolescentes. Com aulas lúdicas, acompanhamento próximo e muita energia, cada treino
              transforma movimento em confiança.
            </p>
            <p className="texto-secundario">
              Para os adolescentes atletas de elite, os treinos acontecem às terças e quintas-feiras,
              das 17h30 às 21h.
            </p>

            <InfoGrid titulo="CRIANÇAS" dias="Qua. e sex." horario="18:00 - 19:00" idade="A partir de 5 anos" />
            <InfoGrid
              elite
              titulo="ADOLESCENTES E ATLETAS DE ELITE"
              dias="Ter. e qui."
              horario="17:30 - 21:00"
              idade="A partir de 14 anos"
            />
          </div>
        </div>
      </section>

      {/* SEÇÃO NOVIDADES */}
      <section className="secao-novidades" id="novidades">
        <div className="conteudo-central">
          <div className="titulo-novidades">
            <div>
              <p className="subtitulo-secao">ACOMPANHE A NOSSA JORNADA</p>
              <h2 className="titulo-secao">NOVIDADES</h2>
            </div>
            <p className="nota-novidades">
              Histórias, encontros e conquistas<br />
              que fazem a diferença.
            </p>
          </div>

          <div className="grade-novidades">
            {novidades.map((n) => (
              <article className="card-novidade" key={n.link}>
                <a className="card-imagem" href={n.link}>
                  <img src={n.imagem} alt={n.alt} loading="lazy" />
                </a>
                <div className="card-texto">
                  <p className="card-etiqueta">{n.etiqueta}</p>
                  <h3>
                    <a href={n.link}>{n.titulo}</a>
                  </h3>
                  <p className="card-descricao">{n.descricao}</p>
                  <a className="card-seta" href={n.link} aria-label={`Ver a página ${n.titulo}`}>↗</a>
                </div>
              </article>
            ))}
          </div>

          {/* DESTAQUES */}
          <h2 className="titulo-secao titulo-destaques">DESTAQUES</h2>
          <article className="card-novidade card-destaque">
            <div className="card-imagem">
              <img
                src="/img/jeovany_bronze_1500.webp"
                alt="Jeovane da Rocha mostrando a medalha de bronze, com a camiseta da ARPA-RP"
                loading="lazy"
              />
            </div>
            <div className="card-texto">
              <p className="card-etiqueta">12 DE OUTUBRO</p>
              <h3>Bronze nos 1.500m!</h3>
              <p className="card-descricao">
                Jeovane da Rocha conquistou a medalha de bronze nos 1.500 metros masculino no dia 12
                de outubro, nos Jogos Abertos do Interior!
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* SEÇÃO DIRETORIA */}
      <section className="secao-diretoria" id="diretoria">
        <div className="conteudo-central">
          <p className="subtitulo-secao">QUEM FAZ ACONTECER</p>
          <h2 className="titulo-secao">
            DIRETORIA <span className="destaque">E EQUIPE</span>
          </h2>

          <Carrossel
            nome="diretoria"
            classe="carrossel-diretoria"
            itens={diretoria.map((p) => (
              <article className="membro" key={p.foto}>
                <img src={`/img/${p.foto}.webp`} alt={p.alt} loading="lazy" />
                <div className="membro-texto">
                  <h3>{p.nome}</h3>
                  <p>{p.funcao}</p>
                </div>
              </article>
            ))}
          />
        </div>
      </section>

      {/* SEÇÃO PATROCINADORES */}
      <section className="secao-apoiadores" id="patrocinadores">
        <div className="titulo-apoiadores">
          <p className="subtitulo-secao">QUEM CAMINHA COM A GENTE</p>
          <h2 className="titulo-secao">
            PATROCINADORES <span className="destaque">E APOIADORES</span>
          </h2>
        </div>

        <div className="faixa">
          <div className="faixa-trilho">
            <GrupoApoiadores />
            {/* Cópia da lista: faz a faixa parecer infinita */}
            <GrupoApoiadores copia />
          </div>
        </div>
      </section>

      {/* SEÇÃO MAPA */}
      <section className="secao-mapa" id="mapa">
        <div className="conteudo-central">
          <p className="subtitulo-secao">VENHA NOS VISITAR</p>
          <h2 className="titulo-secao">ONDE FICA</h2>
          <p className="endereco">
            Centro Esportivo do Eldorado<br />
            Rua Três Lagoas, 722 — esquina com Rua Nova Granada<br />
            Bairro Eldorado · São José do Rio Preto — SP
          </p>
          <p className="endereco">Um espaço para descobrir a força do seu movimento.</p>
          <div className="moldura-mapa">
            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1794437292849!6m8!1m7!1sqsPSdL8BQTktlweswlVt3Q!2m2!1d-20.78606334865074!2d-49.39975207491702!3f42.84355793179989!4f-8.03021691780674!5f0.7820865974627469"
              width="600"
              height="450"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            ></iframe>
          </div>
        </div>
      </section>

      <Inscricao id="inscricao" />
      <Rodape />
    </>
  );
}
