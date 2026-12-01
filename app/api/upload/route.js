// ENVIO DE FOTOS
// O navegador pede uma "autorização" aqui e manda a foto direto para o Vercel Blob
// (assim fotos grandes de celular não passam pelo servidor).
import { handleUpload } from "@vercel/blob/client";
import { NextResponse } from "next/server";
import { usuarioAtual } from "@/lib/auth";

export async function POST(request) {
  const body = await request.json();
  try {
    const resposta = await handleUpload({
      body,
      request,
      onBeforeGenerateToken: async () => {
        // Só quem fez login no painel pode enviar
        if (!(await usuarioAtual())) throw new Error("Faça login no painel.");
        return {
          allowedContentTypes: ["image/webp", "image/jpeg", "image/png"],
          maximumSizeInBytes: 10 * 1024 * 1024, // 10 MB
          addRandomSuffix: true, // nome único, nunca sobrescreve outra foto
        };
      },
    });
    return NextResponse.json(resposta);
  } catch (erro) {
    return NextResponse.json({ erro: erro.message }, { status: 400 });
  }
}
