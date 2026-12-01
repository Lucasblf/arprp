// PROTÓTIPO DA PÁGINA INICIAL NOVA (com animações). Usa os mesmos dados do banco que o site atual.
import Topo from "@/components/prototipo/Topo";
import Hero from "@/components/prototipo/Hero";
import { Revelar, Escalonar, Item, Contador } from "@/components/prototipo/Animacoes";
import CarrosselDestaques from "@/components/CarrosselDestaques";
import { buscarDestaques, buscarConquistas, buscarDiretoria, buscarPatrocinadores, buscarTextos } from "@/lib/db";

export const revalidate = 60;

// Fotos antigas (/img/...) usam as versões leves; fotos enviadas pelo painel já vêm leves
function foto(url, largura = 960) {
  const m = url?.match(/^\/img\/([^/]+)\.webp$/);
  return m ? `/img/web/${m[1]}-${largura}.webp` : url;
}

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

function Turma({ nome, t, prefixo }) {
  const linhas = [
    ["Valor", t[`${prefixo}_valor`]],
    ["Dias", t[`${prefixo}_dias`]],
    ["Horário", t[`${prefixo}_horario`]],
    ["Idade", t[`${prefixo}_idade`]],
  ];
  return (
    <Item className="turma">
      <h3>{nome}</h3>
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

export default async function Prototipo() {
  const [novidades, conquistas, diretoria, apoiadores, t] = await Promise.all([
    buscarDestaques(),
    buscarConquistas(),
    buscarDiretoria(),
    buscarPatrocinadores(),
    buscarTextos(),
  ]);
  const anos = new Date().getFullYear() - 1971;
  const idadeMinima = t.criancas_idade?.match(/\d+/)?.[0] ?? "5"; // "A partir de 5 anos" -> 5
  const enderecoMapa = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${t.endereco_rua}, São José do Rio Preto - SP`
  )}`;

  return (
    <>
      <Topo whatsapp={t.whatsapp_link} />

      <main>
        <Hero descricao={t.inicio_descricao} whatsapp={t.whatsapp_link} />

        {/* NÚMEROS */}
        <section className="numeros" id="numeros" aria-label="A ARPA-RP em números">
          <Escalonar className="numeros-caixa conteudo" intervalo={0.1}>
            <Item className="numero">
              <strong><Contador valor={anos} /></strong>
              <span>anos de história</span>
            </Item>
            <Item className="numero">
              <strong><Contador valor={50} prefixo="+" /></strong>
              <span>crianças atendidas</span>
            </Item>
            <Item className="numero">
              <strong><Contador valor={2} /></strong>
              <span>turmas: iniciação e elite</span>
            </Item>
            <Item className="numero">
              <strong><Contador valor={100} sufixo="%" /></strong>
              <span>gratuito</span>
            </Item>
          </Escalonar>
        </section>

        {/* PROJETO */}
        <section className="secao projeto" id="projeto">
          <div className="conteudo projeto-grade">
            <Revelar de="esquerda" className="projeto-foto">
              <img
                src="/img/web/criancas-1920.webp"
                srcSet="/img/web/criancas-960.webp 960w, /img/web/criancas-1920.webp 1920w"
                sizes="(max-width: 900px) 100vw, 50vw"
                alt="Grupo de crianças e adolescentes da ARPA-RP reunidos na pista de atletismo"
                loading="lazy"
              />
              <Revelar de="zoom" atraso={0.5} className="selo-gratuito">
                a partir de <strong>{idadeMinima}</strong> anos
              </Revelar>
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
                <Turma nome="Adolescentes e elite" t={t} prefixo="elite" />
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
                <Item key={n.slug} como="article" className="cartao-noticia">
                  <a href={`/noticias/${n.slug}`} className="cartao-noticia-link">
                    <div className="cartao-noticia-foto">
                      <img src={foto(n.capa_url)} alt={n.capa_alt ?? ""} loading="lazy" />
                    </div>
                    <div className="cartao-noticia-texto">
                      <p className="etiqueta">{n.etiqueta}</p>
                      <h3>{n.titulo}</h3>
                      <p>{n.descricao}</p>
                      <span className="ler-mais">
                        Ler notícia <span aria-hidden="true">→</span>
                      </span>
                    </div>
                  </a>
                </Item>
              ))}
            </Escalonar>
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
                      <span className="apoiador-letra">{a.nome[0].toUpperCase()}</span>
                      {a.nome}
                    </span>
                  ))}
                </div>
              ))}
            </div>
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
              <a className="botao" href={enderecoMapa} target="_blank" rel="noopener">
                Como chegar <span aria-hidden="true">↗</span>
              </a>
            </Revelar>
            <Revelar de="direita" atraso={0.15} className="local-mapa">
              <iframe
                src={t.mapa_link}
                title="Mapa do Centro Esportivo do Eldorado"
                loading="lazy"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </Revelar>
          </div>
        </section>

        {/* INSCRIÇÃO */}
        <section className="inscricao" id="inscricao">
          <div className="inscricao-luz inscricao-luz-1" />
          <div className="inscricao-luz inscricao-luz-2" />
          <Revelar className="conteudo inscricao-conteudo">
            <p className="sobretitulo sobretitulo-claro">Pronto para começar?</p>
            <h2>
              Vem correr <span className="destaque-claro">com a gente</span>
            </h2>
            <p>Chame no WhatsApp e venha fazer parte da ARPA-RP. As aulas são gratuitas.</p>
            <a className="botao botao-claro botao-grande" href={t.whatsapp_link} target="_blank" rel="noopener">
              Falar no WhatsApp <span aria-hidden="true">↗</span>
            </a>
          </Revelar>
        </section>
      </main>

      {/* RODAPÉ */}
      <footer className="rodape">
        <div className="conteudo rodape-grade">
          <div className="rodape-marca">
            <img src="/img/web/logo_sem_fundo-960.webp" alt="" width="52" height="52" />
            <div>
              <strong>ARPA-RP</strong>
              <span>Associação Riopretense Pró Atletismo</span>
            </div>
          </div>
          <a className="rodape-insta" href="https://www.instagram.com/arpa.rp/" target="_blank" rel="noopener">
            <img src="/img/instagram.png" alt="" width="20" height="20" /> @arpa.rp
          </a>
        </div>
        <div className="conteudo rodape-credito">
          <img src="/img/web/fateclogo-960.webp" alt="Logo da Fatec Rio Preto" width="96" height="36" loading="lazy" />
          <p>
            Site criado pelos alunos da Fatec Rio Preto (Informática para Negócios, 2026):{" "}
            <a href="https://www.instagram.com/lucasblf_/" target="_blank" rel="noopener">@lucasblf_</a>,{" "}
            <a href="https://www.instagram.com/lauracarvalho.v/" target="_blank" rel="noopener">@lauracarvalho.v</a> e{" "}
            <a href="https://www.instagram.com/luispereirathiago/" target="_blank" rel="noopener">@luispereirathiago</a>.
          </p>
        </div>
      </footer>
    </>
  );
}
