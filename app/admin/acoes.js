"use server";
// AÇÕES DO PAINEL: tudo o que grava no banco quando alguém clica em um botão
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import sanitizeHtml from "sanitize-html";
import bcrypt from "bcryptjs";
import { sql } from "@/lib/db";
import { exigirAdmin, exigirMaster } from "@/lib/auth";
import { PARTES, criarBackup, voltarBackup } from "@/lib/backup";

// ---------- ajudantes ----------
const texto = (fd, campo) => (fd.get(campo) ?? "").toString().trim();
const vazioViraNull = (v) => (v === "" ? null : v);

// Depois de qualquer mudança, refaz todas as páginas do site na hora
function atualizarSite() {
  revalidatePath("/", "layout");
}

// Transforma "Festa do Dia das Crianças" em "festa-do-dia-das-criancas"
function criarSlug(titulo) {
  return (
    titulo
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "noticia"
  );
}

const MESES = ["JANEIRO", "FEVEREIRO", "MARÇO", "ABRIL", "MAIO", "JUNHO", "JULHO", "AGOSTO", "SETEMBRO", "OUTUBRO", "NOVEMBRO", "DEZEMBRO"];
// "2026-10-23" vira "23 DE OUTUBRO"
function etiquetaDaData(data) {
  const [, mes, dia] = data.split("-").map(Number);
  return `${dia} DE ${MESES[mes - 1]}`;
}

// Deixa passar só a formatação simples do editor (título, negrito, lista, link...)
function limparHtml(html) {
  const limpo = sanitizeHtml(html.replace(/\r\n/g, "\n"), {
    allowedTags: ["h2", "h3", "p", "br", "ul", "ol", "li", "strong", "b", "em", "i", "a"],
    allowedAttributes: { a: ["href", "target", "rel"], p: ["class"] },
    allowedClasses: { p: ["texto-destaque", "creditos"] },
    allowedSchemes: ["http", "https", "mailto"],
    transformTags: {
      b: "strong",
      div: "p",
      a: (tag, attribs) => ({ tagName: "a", attribs: { ...attribs, target: "_blank", rel: "noopener" } }),
    },
  }).trim();
  return limpo.replace(/<p>(\s|<br \/>|&nbsp;)*<\/p>/g, "") || null;
}

// Tabelas que o painel pode mexer (nunca aceita nome de tabela vindo de fora sem conferir)
// "pedeAprovacao": apagar algo dessas tabelas, quem não é master só consegue PEDIR (o master aprova)
const TABELAS = {
  noticias: { volta: "/admin/noticias", pedeAprovacao: true, nome: "a notícia", coluna: "titulo" },
  fotos_noticia: { grupo: "noticia_id" },
  destaques: { volta: "/admin/destaques" },
  conquistas: { volta: "/admin/conquistas", pedeAprovacao: true, nome: "a conquista", coluna: "titulo" },
  diretoria: { volta: "/admin/diretoria", pedeAprovacao: true, nome: "da diretoria", coluna: "nome" },
  patrocinadores: { volta: "/admin/patrocinadores", pedeAprovacao: true, nome: "o patrocinador", coluna: "nome" },
};

function conferirTabela(nome) {
  if (!TABELAS[nome]) throw new Error("Tabela não permitida");
  return TABELAS[nome];
}

async function executarExclusao(tabela, id) {
  conferirTabela(tabela);
  await sql.query(`DELETE FROM ${tabela} WHERE id = $1`, [Number(id)]);
}

const semParametros = (endereco) => endereco.split("?")[0].split("#")[0];

// ---------- genéricos: excluir e mudar a ordem ----------
export async function excluir(fd) {
  const eu = await exigirAdmin();
  const tabela = texto(fd, "tabela");
  const info = conferirTabela(tabela);
  const id = Number(texto(fd, "id"));
  const volta = texto(fd, "volta") || info.volta + "?ok=excluido";

  // Conta comum: em vez de apagar, cria um pedido para a conta master aprovar
  if (info.pedeAprovacao && !eu.master) {
    const [item] = await sql.query(`SELECT ${info.coluna} AS nome FROM ${tabela} WHERE id = $1`, [id]);
    if (item) {
      const descricao = tabela === "diretoria" ? `Tirar ${item.nome} da diretoria` : `Apagar ${info.nome} “${item.nome}”`;
      await sql`INSERT INTO pedidos (tipo, dados, descricao, pedido_por)
                VALUES ('excluir', ${JSON.stringify({ tabela, id })}::jsonb, ${descricao}, ${eu.nome})`;
      revalidatePath("/admin", "layout"); // atualiza o contador de pedidos do menu
    }
    redirect(`${semParametros(volta)}?ok=pedido`);
  }

  await executarExclusao(tabela, id);
  atualizarSite();
  redirect(volta);
}

// Sobe ou desce um item uma posição e renumera a lista (1, 2, 3...)
export async function mover(fd) {
  await exigirAdmin();
  const tabela = texto(fd, "tabela");
  const { grupo } = conferirTabela(tabela);
  const id = Number(texto(fd, "id"));
  const direcao = texto(fd, "direcao") === "cima" ? -1 : 1;

  let lista;
  if (grupo) {
    const [item] = await sql.query(`SELECT ${grupo} AS g FROM ${tabela} WHERE id = $1`, [id]);
    lista = await sql.query(`SELECT id FROM ${tabela} WHERE ${grupo} = $1 ORDER BY ordem, id`, [item.g]);
  } else {
    lista = await sql.query(`SELECT id FROM ${tabela} ORDER BY ordem, id`);
  }
  const ids = lista.map((l) => l.id);
  const i = ids.indexOf(id);
  const j = i + direcao;
  if (i >= 0 && j >= 0 && j < ids.length) {
    [ids[i], ids[j]] = [ids[j], ids[i]];
    for (const [pos, idItem] of ids.entries()) {
      await sql.query(`UPDATE ${tabela} SET ordem = $1 WHERE id = $2`, [pos + 1, idItem]);
    }
  }
  atualizarSite();
  redirect(texto(fd, "volta") || TABELAS[tabela].volta);
}

const proximaOrdem = async (tabela, onde = "", valores = []) =>
  (await sql.query(`SELECT coalesce(max(ordem), 0) + 1 AS n FROM ${tabela} ${onde}`, valores))[0].n;

// ---------- notícias ----------
export async function salvarNoticia(fd) {
  await exigirAdmin();
  const id = texto(fd, "id");
  const titulo = texto(fd, "titulo");
  const descricao = texto(fd, "descricao");
  if (!titulo || !descricao) throw new Error("Preencha o título e o resumo.");

  const data = vazioViraNull(texto(fd, "data"));
  const etiqueta = texto(fd, "etiqueta") || (data ? etiquetaDaData(data) : null);
  const conteudo = limparHtml(texto(fd, "conteudo"));
  const capaUrl = vazioViraNull(texto(fd, "capa_url"));
  const capaAlt = vazioViraNull(texto(fd, "capa_alt"));
  const publicada = fd.get("publicada") === "on";

  if (id) {
    await sql`
      UPDATE noticias SET titulo = ${titulo}, etiqueta = ${etiqueta}, data = ${data}, descricao = ${descricao},
        conteudo = ${conteudo}, capa_url = ${capaUrl}, capa_alt = ${capaAlt}, publicada = ${publicada},
        atualizada_em = now()
      WHERE id = ${Number(id)}`;
    atualizarSite();
    redirect(`/admin/noticias/${id}?ok=salvo`);
  }

  // Notícia nova: cria um endereço único a partir do título
  const base = criarSlug(titulo);
  let slug = base;
  for (let n = 2; (await sql`SELECT 1 FROM noticias WHERE slug = ${slug}`).length; n++) slug = `${base}-${n}`;
  const [nova] = await sql`
    INSERT INTO noticias (slug, titulo, etiqueta, data, descricao, conteudo, capa_url, capa_alt, publicada)
    VALUES (${slug}, ${titulo}, ${etiqueta}, ${data}, ${descricao}, ${conteudo}, ${capaUrl}, ${capaAlt}, ${publicada})
    RETURNING id`;
  atualizarSite();
  redirect(`/admin/noticias/${nova.id}?ok=criada`);
}

// Fotos enviadas pelo botão "Escolher fotos" (já estão no Vercel Blob; aqui só anota no banco)
export async function adicionarFotos(noticiaId, urls, alt = "") {
  await exigirAdmin();
  const id = Number(noticiaId);
  let ordem = await proximaOrdem("fotos_noticia", "WHERE noticia_id = $1", [id]);
  for (const url of urls) {
    if (typeof url !== "string" || !url.startsWith("https://")) continue;
    await sql`INSERT INTO fotos_noticia (noticia_id, url, alt, ordem) VALUES (${id}, ${url}, ${alt}, ${ordem++})`;
  }
  atualizarSite();
}

// Foto da notícia ajustada no editor: troca o endereço pela versão recortada
export async function trocarUrlFoto(id, url) {
  await exigirAdmin();
  if (typeof url !== "string" || !url.startsWith("https://")) throw new Error("Endereço de foto inválido");
  await sql`UPDATE fotos_noticia SET url = ${url} WHERE id = ${Number(id)}`;
  atualizarSite();
}

export async function salvarFoto(fd) {
  await exigirAdmin();
  const noticiaId = texto(fd, "noticia_id");
  await sql`UPDATE fotos_noticia SET alt = ${texto(fd, "alt")} WHERE id = ${Number(texto(fd, "id"))}`;
  atualizarSite();
  redirect(`/admin/noticias/${noticiaId}?ok=foto#fotos`);
}

// ---------- destaques (notícias na página inicial) ----------
export async function adicionarDestaque(fd) {
  await exigirAdmin();
  const noticiaId = Number(texto(fd, "noticia_id"));
  const ordem = await proximaOrdem("destaques");
  await sql`INSERT INTO destaques (noticia_id, ordem) VALUES (${noticiaId}, ${ordem}) ON CONFLICT (noticia_id) DO NOTHING`;
  atualizarSite();
  redirect("/admin/destaques?ok=salvo");
}

// ---------- conquistas, diretoria e patrocinadores (formulário simples) ----------
const CADASTROS = {
  conquistas: ["titulo", "etiqueta", "descricao", "imagem_url", "imagem_alt"],
  diretoria: ["nome", "funcao", "foto_url", "foto_alt"],
  patrocinadores: ["nome", "link", "logo_url"],
};
const OBRIGATORIOS = { conquistas: ["titulo", "descricao"], diretoria: ["nome", "funcao"], patrocinadores: ["nome"] };

export async function salvarCadastro(fd) {
  await exigirAdmin();
  const tabela = texto(fd, "tabela");
  if (!CADASTROS[tabela]) throw new Error("Tabela não permitida");
  const campos = [...CADASTROS[tabela]];
  for (const c of OBRIGATORIOS[tabela]) if (!texto(fd, c)) throw new Error(`Preencha o campo ${c}.`);

  const valores = campos.map((c) => vazioViraNull(texto(fd, c)));
  if (tabela === "conquistas") {
    campos.push("ativa");
    valores.push(fd.get("ativa") === "on");
  }
  const id = texto(fd, "id");

  if (id) {
    const sets = campos.map((c, i) => `${c} = $${i + 1}`).join(", ");
    await sql.query(`UPDATE ${tabela} SET ${sets} WHERE id = $${campos.length + 1}`, [...valores, Number(id)]);
  } else {
    const ordem = await proximaOrdem(tabela);
    const cols = [...campos, "ordem"];
    const marcas = cols.map((_, i) => `$${i + 1}`).join(", ");
    await sql.query(`INSERT INTO ${tabela} (${cols.join(", ")}) VALUES (${marcas})`, [...valores, ordem]);
  }
  atualizarSite();
  redirect(`/admin/${tabela}?ok=salvo`);
}

// ---------- usuários do painel ----------
const SENHA_MINIMA = 8;
const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function conferirSenha(senha, repetir) {
  if (senha.length < SENHA_MINIMA) return `A senha precisa ter pelo menos ${SENHA_MINIMA} caracteres.`;
  if (senha !== repetir) return "As duas senhas não são iguais.";
  return null;
}

export async function criarUsuario(estadoAnterior, fd) {
  await exigirMaster();
  const nome = texto(fd, "nome");
  const email = texto(fd, "email").toLowerCase();
  const senha = (fd.get("senha") ?? "").toString();
  const volta = (erro) => ({ erro, nome, email }); // devolve o que foi digitado
  if (!nome) return volta("Preencha o nome.");
  if (!EMAIL_VALIDO.test(email)) return volta("E-mail inválido.");
  const problema = conferirSenha(senha, (fd.get("repetir") ?? "").toString());
  if (problema) return volta(problema);
  if ((await sql`SELECT 1 FROM usuarios WHERE email = ${email}`).length) return volta("Já existe um usuário com esse e-mail.");

  const papel = texto(fd, "papel") === "master" ? "master" : "editor";
  const hash = await bcrypt.hash(senha, 12);
  await sql`INSERT INTO usuarios (nome, email, senha_hash, papel) VALUES (${nome}, ${email}, ${hash}, ${papel})`;
  revalidatePath("/admin/usuarios");
  return { ok: `Usuário ${nome} criado (${papel === "master" ? "master" : "editor"}). Ele já pode entrar com esse e-mail e senha.` };
}

export async function trocarMinhaSenha(estadoAnterior, fd) {
  const eu = await exigirAdmin();
  const atual = (fd.get("atual") ?? "").toString();
  const nova = (fd.get("nova") ?? "").toString();
  const [linha] = await sql`SELECT senha_hash FROM usuarios WHERE id = ${eu.id}`;
  if (!(await bcrypt.compare(atual, linha.senha_hash))) return { erro: "A senha atual está errada." };
  const problema = conferirSenha(nova, (fd.get("repetir") ?? "").toString());
  if (problema) return { erro: problema };
  await sql`UPDATE usuarios SET senha_hash = ${await bcrypt.hash(nova, 12)} WHERE id = ${eu.id}`;
  return { ok: "Senha trocada! Use a nova senha da próxima vez que entrar." };
}

export async function excluirUsuario(fd) {
  const eu = await exigirMaster();
  const id = Number(texto(fd, "id"));
  if (id === eu.id) throw new Error("Você não pode apagar o seu próprio usuário.");
  const [alvo] = await sql`SELECT papel FROM usuarios WHERE id = ${id}`;
  const masters = (await sql`SELECT count(*)::int AS n FROM usuarios WHERE papel = 'master'`)[0].n;
  if (alvo?.papel === "master" && masters <= 1) throw new Error("Precisa existir pelo menos uma conta master.");
  await sql`DELETE FROM usuarios WHERE id = ${id}`;
  redirect("/admin/usuarios?ok=excluido");
}

// ---------- backups ----------
export async function fazerBackup() {
  const eu = await exigirAdmin();
  await criarBackup("manual", eu.nome);
  redirect("/admin/backups?ok=backup");
}

async function executarBackup(id, parte, quem) {
  // Antes de voltar, guarda como está agora (assim dá para desfazer a volta)
  await criarBackup("antes-de-voltar", quem);
  await voltarBackup(id, parte);
}

export async function usarBackup(fd) {
  const eu = await exigirAdmin();
  const id = Number(texto(fd, "id"));
  const parte = PARTES[texto(fd, "parte")] ? texto(fd, "parte") : "tudo";

  // Conta comum: pede para a conta master aprovar
  if (!eu.master) {
    const [b] = await sql`SELECT criado_em FROM backups WHERE id = ${id}`;
    if (b) {
      const quando = new Date(b.criado_em).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
      const descricao = `Voltar ${PARTES[parte].rotulo.toLowerCase()} para o backup de ${quando}`;
      await sql`INSERT INTO pedidos (tipo, dados, descricao, pedido_por)
                VALUES ('usar_backup', ${JSON.stringify({ id, parte })}::jsonb, ${descricao}, ${eu.nome})`;
      revalidatePath("/admin", "layout");
    }
    redirect("/admin/backups?ok=pedido");
  }

  await executarBackup(id, parte, eu.nome);
  atualizarSite();
  redirect("/admin/backups?ok=voltou");
}

// ---------- pedidos: a conta master aprova ou recusa ----------
export async function decidirPedido(fd) {
  const eu = await exigirMaster();
  const id = Number(texto(fd, "id"));
  const aprovar = texto(fd, "decisao") === "aprovar";
  const [pedido] = await sql`SELECT * FROM pedidos WHERE id = ${id} AND status = 'pendente'`;
  if (!pedido) redirect("/admin/pedidos");

  if (aprovar) {
    if (pedido.tipo === "excluir") await executarExclusao(pedido.dados.tabela, pedido.dados.id);
    if (pedido.tipo === "usar_backup") await executarBackup(pedido.dados.id, pedido.dados.parte, `${eu.nome} (pedido de ${pedido.pedido_por})`);
    atualizarSite();
  }
  await sql`UPDATE pedidos SET status = ${aprovar ? "aprovado" : "recusado"}, decidido_por = ${eu.nome}, decidido_em = now()
            WHERE id = ${id}`;
  revalidatePath("/admin", "layout");
  redirect(`/admin/pedidos?ok=${aprovar ? "aprovado" : "recusado"}`);
}

// ---------- textos fixos ----------
export async function salvarTextos(fd) {
  await exigirAdmin();
  const chaves = await sql`SELECT chave FROM textos`;
  for (const { chave } of chaves) {
    if (fd.has(chave)) await sql`UPDATE textos SET valor = ${texto(fd, chave)} WHERE chave = ${chave}`;
  }
  atualizarSite();
  redirect("/admin/textos?ok=salvo");
}
