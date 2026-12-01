// Fotos antigas (/img/nome.webp) têm versões leves em /img/web/nome-960.webp e -1920.webp.
// Fotos enviadas pelo painel (Vercel Blob) já chegam leves e passam direto.
export function foto(url, largura = 960) {
  const m = url?.match(/^\/img\/([^/]+)\.webp$/);
  return m ? `/img/web/${m[1]}-${largura}.webp` : url;
}

// srcSet para o navegador escolher a versão certa (celular pega a menor)
export function fotoSrcSet(url) {
  const m = url?.match(/^\/img\/([^/]+)\.webp$/);
  return m ? `/img/web/${m[1]}-960.webp 960w, /img/web/${m[1]}-1920.webp 1920w` : undefined;
}
