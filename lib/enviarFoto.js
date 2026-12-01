// Roda no navegador: diminui a foto, converte para .webp e envia para o Vercel Blob
import { upload } from "@vercel/blob/client";

const LADO_MAXIMO = 1920; // pixels no lado maior (sobra para telas grandes)
const QUALIDADE = 0.82;

async function diminuir(arquivo) {
  const imagem = await createImageBitmap(arquivo, { imageOrientation: "from-image" });
  const escala = Math.min(1, LADO_MAXIMO / Math.max(imagem.width, imagem.height));
  const largura = Math.round(imagem.width * escala);
  const altura = Math.round(imagem.height * escala);

  const tela = document.createElement("canvas");
  tela.width = largura;
  tela.height = altura;
  tela.getContext("2d").drawImage(imagem, 0, 0, largura, altura);
  imagem.close();

  const webp = await new Promise((ok) => tela.toBlob(ok, "image/webp", QUALIDADE));
  // Se o navegador não souber gerar webp, manda a foto original
  return webp && webp.type === "image/webp" ? webp : arquivo;
}

// Nome amigável: "Foto da Festa (1).JPG" -> "foto-da-festa-1"
function nomeLimpo(nome) {
  return (
    nome
      .replace(/\.[^.]+$/, "")
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "foto"
  );
}

export async function enviarFoto(arquivo, pasta, aoProgredir) {
  if (!arquivo.type.startsWith("image/")) throw new Error("Escolha um arquivo de imagem (foto).");
  const pronta = await diminuir(arquivo);
  const extensao = pronta.type === "image/webp" ? "webp" : arquivo.name.split(".").pop().toLowerCase();
  const resultado = await upload(`${pasta}/${nomeLimpo(arquivo.name)}.${extensao}`, pronta, {
    access: "public",
    handleUploadUrl: "/api/upload",
    contentType: pronta.type,
    onUploadProgress: aoProgredir ? ({ percentage }) => aoProgredir(Math.round(percentage)) : undefined,
  });
  return resultado.url;
}
