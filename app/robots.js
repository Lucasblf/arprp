// REGRAS PARA O GOOGLE (/robots.txt): pode olhar o site, mas não o painel nem as rotas internas
import { SITE } from "@/lib/site";

export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/"] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
