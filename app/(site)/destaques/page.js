// TODOS OS DESTAQUES (conquistas dos atletas), na ordem da tela Conquistas do painel
import Topo from "@/components/site/Topo";
import { Escalonar, Item, Revelar, TituloAnimado } from "@/components/site/Animacoes";
import { Inscricao, Rodape } from "@/components/site/Partes";
import { foto } from "@/lib/fotos";
import { buscarConquistas, buscarTextos } from "@/lib/db";

export const revalidate = 60;

export const metadata = {
  title: "Destaques | ARPA",
  description: "Medalhas, recordes e conquistas dos atletas da ARPA, Associação Riopretense Pró Atletismo.",
};

export default async function Destaques() {
  const [conquistas, t] = await Promise.all([buscarConquistas(), buscarTextos()]);

  return (
    <>
      <Topo whatsapp={t.whatsapp_link} naInicial={false} />

      <main>
        <section className="noticia-banner">
          <div className="conteudo noticia-banner-conteudo">
            <a className="voltar voltar-claro" href="/#destaques">
              <span aria-hidden="true">←</span> Voltar para a página inicial
            </a>
            <p className="sobretitulo sobretitulo-claro">Orgulho da pista</p>
            <TituloAnimado className="noticia-titulo" atraso={0.2} linhas={[{ texto: "Destaques" }]} />
            <Revelar atraso={0.5} como="p" className="noticia-resumo">
              Medalhas, recordes e conquistas dos nossos atletas.
            </Revelar>
          </div>
        </section>

        <section className="secao novidades">
          <div className="conteudo">
            {conquistas.length > 0 ? (
              <Escalonar className="grade-conquistas" intervalo={0.08}>
                {conquistas.map((q) => (
                  <Item key={q.id} como="article" className="conquista">
                    <div className="conquista-foto">
                      {q.imagem_url ? (
                        <img src={foto(q.imagem_url)} alt={q.imagem_alt ?? ""} loading="lazy" />
                      ) : (
                        <div className="cartao-noticia-sem-foto" />
                      )}
                    </div>
                    <div className="conquista-texto">
                      {q.etiqueta && <p className="etiqueta">{q.etiqueta}</p>}
                      <h3>{q.titulo}</h3>
                      <p>{q.descricao}</p>
                    </div>
                  </Item>
                ))}
              </Escalonar>
            ) : (
              <p className="nota">Ainda não há destaques publicados.</p>
            )}
          </div>
        </section>

        <Inscricao whatsapp={t.whatsapp_link} />
      </main>

      <Rodape />
    </>
  );
}
