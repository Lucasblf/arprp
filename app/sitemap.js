// LISTA DE PÁGINAS PARA O GOOGLE (/sitemap.xml). Notícia nova entra sozinha.
import { SITE } from "@/lib/site";
import { buscarNoticias } from "@/lib/db";

export const revalidate = 3600; // refeita no máximo a cada 1 hora


export default async function sitemap() {
  const noticias = await buscarNoticias();
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/noticias`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE}/destaques`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${SITE}/patrocinadores`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE}/privacidade`, changeFrequency: "yearly", priority: 0.3 },
    ...noticias.map((n) => ({
      url: `${SITE}/noticias/${n.slug}`,
      lastModified: n.atualizada_em,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
