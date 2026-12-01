// SESSÃO: o "crachá" de quem fez login, guardado num cookie assinado.
// A assinatura usa a chave secreta SESSION_SECRET; sem ela ninguém consegue falsificar o crachá.
// (Este arquivo não usa o banco, por isso pode rodar também no porteiro, o proxy.js.)
import { SignJWT, jwtVerify } from "jose";

export const COOKIE = "arprp_sessao";
export const DURACAO_DIAS = 7;

function chave() {
  const segredo = process.env.SESSION_SECRET;
  if (!segredo || segredo.length < 32) throw new Error("Falta a SESSION_SECRET (chave secreta do login).");
  return new TextEncoder().encode(segredo);
}

export async function criarCracha(usuarioId) {
  return new SignJWT({ uid: usuarioId })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${DURACAO_DIAS}d`)
    .sign(chave());
}

// Devolve o id do usuário se o crachá for verdadeiro e estiver no prazo; senão, null
export async function lerCracha(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, chave(), { algorithms: ["HS256"] });
    return typeof payload.uid === "number" ? payload.uid : null;
  } catch {
    return null;
  }
}

export const opcoesCookie = {
  httpOnly: true, // o JavaScript da página não consegue ler
  secure: process.env.NODE_ENV === "production", // só viaja por https no site no ar
  sameSite: "lax",
  path: "/",
  maxAge: DURACAO_DIAS * 24 * 60 * 60,
};
