// CÍRCULO DO PATROCINADOR: mostra a foto de perfil (enviada no painel); sem foto, a primeira letra do nome
import { foto } from "@/lib/fotos";

export function CirculoApoiador({ a, className = "apoiador-letra" }) {
  if (a.logo_url) {
    return <img className={`${className} apoiador-foto`} src={foto(a.logo_url)} alt="" loading="lazy" />;
  }
  return <span className={className}>{a.nome[0].toUpperCase()}</span>;
}

// Endereço do Instagram do patrocinador (o nome cadastrado costuma ser o @ dele)
export function linkApoiador(a) {
  if (a.link) return a.link;
  return /^[a-z0-9._]+$/i.test(a.nome) ? `https://www.instagram.com/${a.nome}/` : null;
}
