/** @type {import('next').NextConfig} */
const nextConfig = {
  // Endereços antigos (.html) continuam funcionando: mandam para as páginas novas
  async redirects() {
    return [
      // Endereço antigo do site novo: arprp.vercel.app manda tudo para o oficial arparp.vercel.app
      // (menos /api, para o backup automático da madrugada continuar funcionando)
      {
        source: "/:caminho((?!api/).*)",
        has: [{ type: "host", value: "arprp.vercel.app" }],
        destination: "https://arparp.vercel.app/:caminho",
        permanent: true,
      },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/prototipo", destination: "/", permanent: false }, // o protótipo virou a página inicial
      { source: "/Festa_do_Dia_das_Criancas.html", destination: "/noticias/festa-do-dia-das-criancas", permanent: true },
      { source: "/Festa_de_Fim_de_Ano.html", destination: "/noticias/festa-de-fim-de-ano", permanent: true },
      { source: "/Passos_que_Viram_Marcas.html", destination: "/noticias/passos-que-viram-marcas", permanent: true },
    ];
  },
};

export default nextConfig;
