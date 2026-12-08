// LISTA DE PÁGINAS PARA O GOOGLE (/sitemap.xml). Notícia nova entra sozinha.
import { buscarNoticias } from "@/lib/db";

export const revalidate = 3600; // refeita no máximo a cada 1 hora

const SITE = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export default async function sitemap() {
  const noticias = await buscarNoticias();
  return [
    { url: `${SITE}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE}/noticias`, changeFrequency: "weekly", priority: 0.8 },
    ...noticias.map((n) => ({
      url: `${SITE}/noticias/${n.slug}`,
      lastModified: n.atualizada_em,
      changeFrequency: "monthly",
      priority: 0.6,
    })),
  ];
}
