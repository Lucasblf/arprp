import "@/styles/noticia.css";
import { notFound } from "next/navigation";
import PaginaNoticia, { BotaoVoltarEscuro } from "@/components/PaginaNoticia";
import Carrossel from "@/components/Carrossel";
import { buscarNoticia, buscarSlugs, buscarTextos } from "@/lib/db";

// Uma página para cada notícia do banco, refeita no máximo a cada 60 segundos
export const revalidate = 60;
export const dynamicParams = true; // notícia nova (criada depois do deploy) também abre

export async function generateStaticParams() {
  return buscarSlugs();
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const noticia = await buscarNoticia(slug);
  if (!noticia) return {};
  return { title: `${noticia.titulo} | ARPA-RP`, description: noticia.descricao };
}

export default async function Noticia({ params }) {
  const { slug } = await params;
  const [noticia, textos] = await Promise.all([buscarNoticia(slug), buscarTextos()]);
  if (!noticia) notFound();

  const { fotos, conteudo } = noticia;
  const temConteudo = fotos.length > 0 || conteudo;

  return (
    <PaginaNoticia
      etiqueta={noticia.etiqueta}
      titulo={noticia.titulo}
      descricao={noticia.descricao}
      whatsapp={textos.whatsapp_link}
    >
      {temConteudo && (
        <div className="conteudo-central">
          {/* Várias fotos: carrossel. Uma foto só: galeria */}
          {fotos.length > 1 && (
            <Carrossel
              nome="fotos"
              classe="carrossel-fotos"
              itens={fotos.map((f, i) => (
                <img key={i} src={f.url} alt={f.alt} loading="lazy" />
              ))}
            />
          )}
          {fotos.length === 1 && (
            <div className="galeria">
              <img src={fotos[0].url} alt={fotos[0].alt} loading="lazy" />
            </div>
          )}

          {/* TEXTO DA NOVIDADE (vem pronto do banco) */}
          {conteudo && <div className="pagina-texto" dangerouslySetInnerHTML={{ __html: conteudo }} />}

          <BotaoVoltarEscuro />
        </div>
      )}
    </PaginaNoticia>
  );
}
