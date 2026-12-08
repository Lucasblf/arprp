// CONFIGURAÇÕES BÁSICAS (vale para o site e para o painel)
import { SITE } from "@/lib/site";


const descricao =
  "Conheça a ARPA, Associação Riopretense Pró Atletismo. Acompanhe nossos projetos, novidades e iniciativas de incentivo ao atletismo em Rio Preto.";

export const metadata = {
  metadataBase: new URL(SITE),
  title: "ARPA | Associação Riopretense Pró Atletismo",
  description: descricao,
  icons: { icon: { url: "/img/logo_sem_fundo.webp", type: "image/webp" } },
  // Prévia ao mandar o link no WhatsApp, Instagram, Facebook etc.
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "ARPA",
    title: "ARPA | Movimento que transforma",
    description: descricao,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "ARPA – Movimento que transforma" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.jpg"] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
