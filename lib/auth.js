// TRAVA DO PAINEL
// Enquanto o login (passo 6) não existe, o painel só funciona no computador do Lucas
// (npm run dev). Na Vercel, /admin responde "página não encontrada".
import { notFound } from "next/navigation";

export const painelLiberado = () => !process.env.VERCEL;

export async function exigirAdmin() {
  if (!painelLiberado()) notFound();
}
