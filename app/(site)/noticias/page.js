// TODAS AS NOTÍCIAS: da mais nova para a mais antiga (a página inicial mostra só as escolhidas no painel)
import Topo from "@/components/site/Topo";
import CartaoNoticia from "@/components/site/CartaoNoticia";
import { Escalonar, Revelar, TituloAnimado } from "@/components/site/Animacoes";
import { Inscricao, Rodape } from "@/components/site/Partes";
import { buscarNoticias, buscarTextos } from "@/lib/db";

export const revalidate = 60;

export const metadata = {
  title: "Novidades | ARPA",
  description: "Histórias, encontros e conquistas da ARPA, Associação Riopretense Pró Atletismo.",
};

export default async function Noticias() {
  const [noticias, t] = await Promise.all([buscarNoticias(), buscarTextos()]);

  return (
    <>
      <Topo whatsapp={t.whatsapp_link} naInicial={false} />

      <main>
        <section className="noticia-banner">
          <div className="conteudo noticia-banner-conteudo">
            <a className="voltar voltar-claro" href="/">
              <span aria-hidden="true">←</span> Voltar para a página inicial
            </a>
            <p className="sobretitulo sobretitulo-claro">Acompanhe a nossa jornada</p>
            <TituloAnimado className="noticia-titulo" atraso={0.2} linhas={[{ texto: "Novidades" }]} />
            <Revelar atraso={0.5} como="p" className="noticia-resumo">
              Histórias, encontros e conquistas que fazem a diferença.
            </Revelar>
          </div>
        </section>

        <section className="secao novidades">
          <div className="conteudo">
            {noticias.length > 0 ? (
              <Escalonar className="grade-cartoes" intervalo={0.08}>
                {noticias.map((n) => (
                  <CartaoNoticia key={n.slug} n={n} />
                ))}
              </Escalonar>
            ) : (
              <p className="nota">Ainda não há notícias publicadas.</p>
            )}
          </div>
        </section>

        <Inscricao whatsapp={t.whatsapp_link} />
      </main>

      <Rodape />
    </>
  );
}
