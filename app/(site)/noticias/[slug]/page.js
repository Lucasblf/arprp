// PÁGINA DE NOTÍCIA: uma para cada notícia do banco (notícia nova abre sozinha)
import { notFound } from "next/navigation";
import Topo from "@/components/site/Topo";
import CarrosselFotos from "@/components/site/CarrosselFotos";
import { Revelar, TituloAnimado } from "@/components/site/Animacoes";
import { Inscricao, Rodape } from "@/components/site/Partes";
import { foto, fotoSrcSet } from "@/lib/fotos";
import { buscarNoticia, buscarSlugs, buscarTextos } from "@/lib/db";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  return buscarSlugs();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const noticia = await buscarNoticia(slug);
  if (!noticia) return {};
  // Ao compartilhar a notícia, a prévia mostra a foto de capa dela (sem capa, usa a imagem geral do site)
  const imagem = noticia.capa_url ? foto(noticia.capa_url, 1920) : "/og.jpg";
  return {
    title: `${noticia.titulo} | ARPA`,
    description: noticia.descricao,
    openGraph: {
      type: "article",
      locale: "pt_BR",
      siteName: "ARPA",
      title: noticia.titulo,
      description: noticia.descricao,
      images: [{ url: imagem, alt: noticia.capa_alt ?? noticia.titulo }],
    },
    twitter: { card: "summary_large_image", images: [imagem] },
  };
}

function Voltar({ claro }) {
  return (
    <a className={`voltar ${claro ? "voltar-claro" : ""}`} href="/#novidades">
      <span aria-hidden="true">←</span> Voltar para a página inicial
    </a>
  );
}

export default async function Noticia({ params }) {
  const { slug } = await params;
  const [noticia, t] = await Promise.all([buscarNoticia(slug), buscarTextos()]);
  if (!noticia) notFound();

  const fotos = noticia.fotos.map((f) => ({ src: foto(f.url, 1920), srcSet: fotoSrcSet(f.url), alt: f.alt }));
  const temCorpo = fotos.length > 0 || noticia.conteudo;

  return (
    <>
      <Topo whatsapp={t.whatsapp_link} naInicial={false} />

      <main>
        {/* BANNER DA NOTÍCIA */}
        <section className="noticia-banner">
          {noticia.capa_url && (
            <div className="noticia-banner-foto" aria-hidden="true">
              <img src={foto(noticia.capa_url, 1920)} srcSet={fotoSrcSet(noticia.capa_url)} sizes="100vw" alt="" />
            </div>
          )}
          <div className="conteudo noticia-banner-conteudo">
            <Voltar claro />
            {noticia.etiqueta && <p className="sobretitulo sobretitulo-claro">{noticia.etiqueta}</p>}
            <TituloAnimado className="noticia-titulo" atraso={0.2} linhas={[{ texto: noticia.titulo }]} />
            <Revelar atraso={0.5} como="p" className="noticia-resumo">
              {noticia.descricao}
            </Revelar>
          </div>
        </section>

        {/* FOTOS E TEXTO */}
        {temCorpo && (
          <section className="secao noticia-corpo">
            <div className="conteudo conteudo-estreito">
              {fotos.length > 1 && (
                <Revelar>
                  <CarrosselFotos fotos={fotos} />
                </Revelar>
              )}
              {fotos.length === 1 && (
                <Revelar como="figure" className="noticia-foto-unica">
                  <img src={fotos[0].src} srcSet={fotos[0].srcSet} sizes="(max-width: 1000px) 100vw, 1000px" alt={fotos[0].alt} />
                </Revelar>
              )}

              {noticia.conteudo && (
                <Revelar quanto={0.02}>
                  <div className="noticia-texto" dangerouslySetInnerHTML={{ __html: noticia.conteudo }} />
                </Revelar>
              )}

              <Voltar />
            </div>
          </section>
        )}

        <Inscricao whatsapp={t.whatsapp_link} />
      </main>

      <Rodape />
    </>
  );
}
