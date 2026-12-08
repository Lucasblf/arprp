// ENDEREÇO OFICIAL DO SITE (usado na prévia de compartilhamento, no sitemap e no robots).
// Vem da variável SITE_URL da Vercel (hoje https://arparp.vercel.app). Quando tiver o domínio .com.br,
// é só trocar essa variável na Vercel e publicar de novo.
export const SITE =
  process.env.SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");
