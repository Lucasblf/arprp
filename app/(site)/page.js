import "@/styles/index.css";
import Cabecalho from "@/components/Cabecalho";
import MenuCelular from "@/components/MenuCelular";
import Carrossel from "@/components/Carrossel";
import Inscricao from "@/components/Inscricao";
import Rodape from "@/components/Rodape";
import {
  buscarDestaques,
  buscarConquistas,
  buscarDiretoria,
  buscarPatrocinadores,
  buscarTextos,
} from "@/lib/db";

// A página é guardada pronta e refeita no máximo a cada 60 segundos com o que estiver no banco
export const revalidate = 60;

function GrupoApoiadores({ apoiadores, copia }) {
  return (
    <div className="faixa-grupo" aria-hidden={copia ? "true" : undefined}>
      {apoiadores.map((a) => (
        <div className="apoiador" key={a.id}>
          <span className="apoiador-letra">{a.nome[0].toUpperCase()}</span>
          {a.nome}
        </div>
      ))}
    </div>
  );
}

function InfoGrid({ titulo, valor, dias, horario, idade, elite }) {
  const itens = [
    [valor, "VALOR"],
    [dias, "DIAS"],
    [horario, "HORÁRIO"],
    [idade, "IDADE"],
  ];
  return (
    <div className={elite ? "info-grid info-grid-elite" : "info-grid"}>
      <span className="info-titulo">{titulo}</span>
      {itens.map(([v, rotulo]) => (
        <div className="info-item" key={rotulo}>
          <span className="info-valor">{v}</span>
          <span className="info-rotulo">{rotulo}</span>
        </div>
      ))}
    </div>
  );
}

export default async function Inicio() {
  const [novidades, conquistas, diretoria, apoiadores, t] = await Promise.all([
    buscarDestaques(),
    buscarConquistas(),
    buscarDiretoria(),
    buscarPatrocinadores(),
    buscarTextos(),
  ]);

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

          <p className="descricao">{t.inicio_descricao}</p>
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
            <p className="texto-principal">{t.projeto_texto}</p>
            <p className="texto-secundario">{t.projeto_texto_elite}</p>

            <InfoGrid
              titulo="CRIANÇAS"
              valor={t.criancas_valor}
              dias={t.criancas_dias}
              horario={t.criancas_horario}
              idade={t.criancas_idade}
            />
            <InfoGrid
              elite
              titulo="ADOLESCENTES E ATLETAS DE ELITE"
              valor={t.elite_valor}
              dias={t.elite_dias}
              horario={t.elite_horario}
              idade={t.elite_idade}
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
            {novidades.map((n) => {
              const link = `/noticias/${n.slug}`;
              return (
                <article className="card-novidade" key={n.slug}>
                  <a className="card-imagem" href={link}>
                    <img src={n.capa_url} alt={n.capa_alt} loading="lazy" />
                  </a>
                  <div className="card-texto">
                    <p className="card-etiqueta">{n.etiqueta}</p>
                    <h3>
                      <a href={link}>{n.titulo}</a>
                    </h3>
                    <p className="card-descricao">{n.descricao}</p>
                    <a className="card-seta" href={link} aria-label={`Ver a página ${n.titulo}`}>↗</a>
                  </div>
                </article>
              );
            })}
          </div>

          {/* DESTAQUES (conquistas) */}
          {conquistas.length > 0 && <h2 className="titulo-secao titulo-destaques">DESTAQUES</h2>}
          {conquistas.map((q) => (
            <article className="card-novidade card-destaque" key={q.id}>
              <div className="card-imagem">
                <img src={q.imagem_url} alt={q.imagem_alt} loading="lazy" />
              </div>
              <div className="card-texto">
                <p className="card-etiqueta">{q.etiqueta}</p>
                <h3>{q.titulo}</h3>
                <p className="card-descricao">{q.descricao}</p>
              </div>
            </article>
          ))}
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
              <article className="membro" key={p.id}>
                <img src={p.foto_url} alt={p.foto_alt} loading="lazy" />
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
            <GrupoApoiadores apoiadores={apoiadores} />
            {/* Cópia da lista: faz a faixa parecer infinita */}
            <GrupoApoiadores apoiadores={apoiadores} copia />
          </div>
        </div>
      </section>

      {/* SEÇÃO MAPA */}
      <section className="secao-mapa" id="mapa">
        <div className="conteudo-central">
          <p className="subtitulo-secao">VENHA NOS VISITAR</p>
          <h2 className="titulo-secao">ONDE FICA</h2>
          <p className="endereco">
            {t.endereco_local}<br />
            {t.endereco_rua}<br />
            {t.endereco_bairro}
          </p>
          <p className="endereco">Um espaço para descobrir a força do seu movimento.</p>
          <div className="moldura-mapa">
            <iframe
              src={t.mapa_link}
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

      <Inscricao id="inscricao" whatsapp={t.whatsapp_link} />
      <Rodape />
    </>
  );
}
