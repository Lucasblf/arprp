// Itens do menu (usados no header e no menu do celular)
export const itensMenu = [
  { ancora: "projeto", texto: "PROJETO" },
  { ancora: "novidades", texto: "NOVIDADES" },
  { ancora: "patrocinadores", texto: "APOIADORES" },
  { ancora: "mapa", texto: "LOCALIZAÇÃO" },
  { ancora: "inscricao", texto: "INSCRIÇÃO", classe: "button" },
];

// Na página inicial o link é só "#projeto"; nas outras é "/#projeto"
export const linkSecao = (ancora, naInicial) => (naInicial ? `#${ancora}` : `/#${ancora}`);

export const WHATSAPP = "https://wa.me/5517996532933?text=Quero%20me%20inscrever";
