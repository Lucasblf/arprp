// CONFIGURAÇÕES BÁSICAS (vale para todas as páginas)
import "@/styles/geral.css";

export const metadata = {
  title: "ARPA-RP | Associação Riopretense Pró Atletismo",
  description:
    "Conheça a ARPA-RP, Associação Riopretense Pró Atletismo. Acompanhe nossos projetos, novidades e iniciativas de incentivo ao atletismo em Rio Preto.",
  icons: { icon: { url: "/img/logo_sem_fundo.webp", type: "image/webp" } },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
