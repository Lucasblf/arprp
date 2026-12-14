// PÁGINA INICIAL (com animações). Tudo vem do banco e é editado pelo painel.
import Topo from "@/components/site/Topo";
import Hero from "@/components/site/Hero";
import { Revelar, Escalonar, Item } from "@/components/site/Animacoes";
import { Inscricao, Rodape } from "@/components/site/Partes";
import CartaoNoticia from "@/components/site/CartaoNoticia";
import { CirculoApoiador } from "@/components/site/Apoiador";
import CarrosselDestaques from "@/components/site/CarrosselDestaques";
import { foto } from "@/lib/fotos";
import { buscarDestaques, buscarConquistas, buscarDiretoria, buscarPatrocinadores, buscarTextos } from "@/lib/db";

export const revalidate = 60;

function Cabecalho({ sobre, titulo, destaque, claro, children }) {
  return (
    <Revelar className="cabecalho-secao">
      <div>
        <p className={`sobretitulo ${claro ? "sobretitulo-claro" : ""}`}>{sobre}</p>
        <h2 className="titulo-secao">
          {titulo} {destaque && <span className="destaque">{destaque}</span>}
        </h2>
      </div>
      {children}
    </Revelar>
  );
}

// Cartão de uma turma. "texto" é opcional (a turma de elite usa o "Texto da turma de elite" do painel)
function Turma({ nome, t, prefixo, texto }) {
  const linhas = [
    ["Valor", t[`${prefixo}_valor`]],
    ["Dias", t[`${prefixo}_dias`]],
    ["Horário", t[`${prefixo}_horario`]],
    ["Idade", t[`${prefixo}_idade`]],
  ];
  return (
    <Item className="turma">
      <h3>{nome}</h3>
      {texto && <p className="turma-texto">{texto}</p>}
      <dl>
        {linhas.map(([rotulo, valor]) => (
          <div key={rotulo}>
            <dt>{rotulo}</dt>
            <dd>{valor}</dd>
          </div>
        ))}
      </dl>
    </Item>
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
      <Topo whatsapp={t.whatsapp_link} />

      <main>
        <Hero descricao={t.inicio_descricao} />

        {/* PROJETO */}
        <section className="secao projeto" id="projeto">
          <div className="conteudo projeto-grade">
            <Revelar de="esquerda" className="projeto-foto">
              <img
                src="/img/web/criancas-1920.webp"
                srcSet="/img/web/criancas-960.webp 960w, /img/web/criancas-1920.webp 1920w"
                sizes="(max-width: 900px) 100vw, 50vw"
                alt="Grupo de crianças e adolescentes da ARPA reunidos na pista de atletismo"
                loading="lazy"
              />
            </Revelar>

            <div className="projeto-texto">
              <Revelar>
                <p className="sobretitulo">Projeto de iniciação · Correndo para o Futuro</p>
                <h2 className="titulo-secao">
                  O primeiro passo <span className="destaque">começa aqui</span>
                </h2>
                <p className="texto-grande">{t.projeto_texto}</p>
              </Revelar>
              <Escalonar className="turmas">
                <Turma nome="Crianças" t={t} prefixo="criancas" />
                <Turma nome="Adolescentes e elite" t={t} prefixo="elite" texto={t.projeto_texto_elite} />
              </Escalonar>
            </div>
          </div>
        </section>

        {/* NOVIDADES */}
        <section className="secao novidades" id="novidades">
          <div className="conteudo">
            <Cabecalho sobre="Acompanhe a nossa jornada" titulo="Novidades">
              <p className="nota">Histórias, encontros e conquistas que fazem a diferença.</p>
            </Cabecalho>
            <Escalonar className="grade-cartoes">
              {novidades.map((n) => (
                <CartaoNoticia key={n.slug} n={n} />
              ))}
            </Escalonar>
            <Revelar className="ver-todas">
              <a className="botao" href="/noticias">
                Ver todas as notícias <span aria-hidden="true">→</span>
              </a>
            </Revelar>
          </div>
        </section>

        {/* DESTAQUES */}
        {conquistas.length > 0 && (
          <section className="secao destaques-secao" id="destaques">
            <div className="conteudo">
              <Cabecalho sobre="Orgulho da pista" titulo="Destaques" claro />
              <Revelar>
                <CarrosselDestaques
                  itens={conquistas.map((q) => ({
                    titulo: q.titulo,
                    etiqueta: q.etiqueta,
                    descricao: q.descricao,
                    imagem_url: foto(q.imagem_url),
                    imagem_alt: q.imagem_alt,
                  }))}
                />
              </Revelar>
              <Revelar className="ver-todas">
                <a className="botao botao-claro" href="/destaques">
                  Ver todos os destaques <span aria-hidden="true">→</span>
                </a>
              </Revelar>
            </div>
          </section>
        )}

        {/* EQUIPE */}
        <section className="secao equipe" id="equipe">
          <div className="conteudo">
            <Cabecalho sobre="Quem faz acontecer" titulo="Diretoria" destaque="e equipe" />
          </div>
          <Escalonar className="equipe-faixa conteudo" intervalo={0.08}>
            {diretoria.map((p) => (
              <Item key={p.id} className="pessoa">
                <img src={foto(p.foto_url)} alt={p.foto_alt ?? p.nome} loading="lazy" />
                <div className="pessoa-texto">
                  <h3>{p.nome}</h3>
                  <p>{p.funcao}</p>
                </div>
              </Item>
            ))}
          </Escalonar>
        </section>

        {/* PATROCINADORES */}
        <section className="secao apoiadores" id="apoiadores">
          <div className="conteudo">
            <Cabecalho sobre="Quem caminha com a gente" titulo="Patrocinadores" destaque="e apoiadores" />
          </div>
          <Revelar className="faixa">
            <div className="faixa-trilho">
              {[false, true].map((copia) => (
                <div className="faixa-grupo" key={String(copia)} aria-hidden={copia ? "true" : undefined}>
                  {apoiadores.map((a) => (
                    <span className="apoiador" key={a.id}>
                      <CirculoApoiador a={a} />
                      {a.nome}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </Revelar>
          <Revelar className="ver-todas conteudo">
            <a className="botao" href="/patrocinadores">
              Conheça todos os patrocinadores <span aria-hidden="true">→</span>
            </a>
          </Revelar>
        </section>

        {/* ONDE FICA */}
        <section className="secao local" id="local">
          <div className="conteudo local-grade">
            <Revelar de="esquerda" className="local-texto">
              <p className="sobretitulo">Venha nos visitar</p>
              <h2 className="titulo-secao">Onde fica</h2>
              <address>
                <strong>{t.endereco_local}</strong>
                <span>{t.endereco_rua}</span>
                <span>{t.endereco_bairro}</span>
              </address>
              <ul className="local-horarios">
                <li>
                  <strong>Crianças</strong> {t.criancas_dias} · {t.criancas_horario}
                </li>
                <li>
                  <strong>Elite</strong> {t.elite_dias} · {t.elite_horario}
                </li>
              </ul>
            </Revelar>
            <Revelar de="direita" atraso={0.15} className="local-mapa-coluna">
              <div className="local-mapa">
                <iframe
                  src={t.mapa_link}
                  title="Mapa do Centro Esportivo do Eldorado"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </Revelar>
          </div>
        </section>

        <Inscricao whatsapp={t.whatsapp_link} />
      </main>

      <Rodape />
    </>
  );
}
