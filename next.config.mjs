/** @type {import('next').NextConfig} */
const nextConfig = {
  // Endereços antigos (.html) continuam funcionando: mandam para as páginas novas
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/prototipo", destination: "/", permanent: false }, // o protótipo virou a página inicial
      { source: "/Festa_do_Dia_das_Criancas.html", destination: "/noticias/festa-do-dia-das-criancas", permanent: true },
      { source: "/Festa_de_Fim_de_Ano.html", destination: "/noticias/festa-de-fim-de-ano", permanent: true },
      { source: "/Passos_que_Viram_Marcas.html", destination: "/noticias/passos-que-viram-marcas", permanent: true },
    ];
  },
};

export default nextConfig;
