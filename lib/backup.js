// BACKUPS: guardar uma "foto" do conteúdo do site e voltar para ela
import { sql } from "@/lib/db";

// Tabelas que entram no backup, na ordem em que precisam ser recolocadas
// (usuários e senhas ficam de fora de propósito)
export const TABELAS = ["noticias", "fotos_noticia", "destaques", "conquistas", "diretoria", "patrocinadores", "carrossel", "textos"];

// Partes que dá para voltar separadamente (Notícias leva junto as fotos e a página inicial,
// porque umas dependem das outras)
export const PARTES = {
  tudo: { rotulo: "O site inteiro", tabelas: TABELAS },
  noticias: { rotulo: "Só as notícias (com fotos e notícias da página inicial)", tabelas: ["noticias", "fotos_noticia", "destaques"] },
  conquistas: { rotulo: "Só as conquistas", tabelas: ["conquistas"] },
  diretoria: { rotulo: "Só a diretoria e equipe", tabelas: ["diretoria"] },
  patrocinadores: { rotulo: "Só os patrocinadores", tabelas: ["patrocinadores"] },
  textos: { rotulo: "Só os textos e horários", tabelas: ["textos"] },
};

const MANTER_DIAS = 30; // apaga backups com mais de 30 dias...
const MANTER_MINIMO = 5; // ...mas sempre deixa pelo menos os 5 mais recentes

// Monta o conteúdo de todas as tabelas num único objeto, feito pelo próprio banco
// (assim datas e textos saem exatamente como estão guardados)
const consultaConteudo = () =>
  `jsonb_build_object(${TABELAS.map(
    (t) => `'${t}', (SELECT coalesce(jsonb_agg(x ORDER BY ${t === "textos" ? "x.chave" : "x.id"}), '[]'::jsonb) FROM ${t} x)`
  ).join(", ")})`;

export async function conteudoAtual() {
  const [linha] = await sql.query(`SELECT ${consultaConteudo()} AS dados`);
  return linha.dados;
}

export async function criarBackup(tipo, criadoPor = null) {
  const [novo] = await sql.query(
    `INSERT INTO backups (tipo, criado_por, dados) SELECT $1, $2, ${consultaConteudo()} RETURNING id, criado_em`,
    [tipo, criadoPor]
  );
  await sql.query(
    `DELETE FROM backups
     WHERE criado_em < now() - interval '${MANTER_DIAS} days'
       AND id NOT IN (SELECT id FROM backups ORDER BY criado_em DESC LIMIT ${MANTER_MINIMO})`
  );
  return novo;
}

// Volta uma parte (ou tudo) para como estava no backup. Tudo acontece numa transação:
// ou dá certo por inteiro, ou nada muda.
export async function voltarBackup(id, parte = "tudo") {
  const escolha = PARTES[parte];
  if (!escolha) throw new Error("Parte inválida");
  const [backup] = await sql`SELECT dados FROM backups WHERE id = ${Number(id)}`;
  if (!backup) throw new Error("Backup não encontrado");

  // Colunas que existem hoje em cada tabela (se uma coluna nova foi criada depois do backup,
  // ela fica com o valor padrão)
  const colunas = await sql`
    SELECT table_name, column_name FROM information_schema.columns
    WHERE table_schema = current_schema() AND table_name = ANY(${escolha.tabelas})`;
  const colunasDe = (t) => colunas.filter((c) => c.table_name === t).map((c) => c.column_name);

  const comandos = [];
  // Apaga na ordem contrária (primeiro quem depende dos outros)
  for (const t of [...escolha.tabelas].reverse()) comandos.push(sql.query(`DELETE FROM ${t}`));
  // Recoloca na ordem certa, com os mesmos números (id) de antes
  for (const t of escolha.tabelas) {
    const linhas = backup.dados[t] ?? [];
    if (!linhas.length) continue;
    const cols = colunasDe(t).filter((c) => c in linhas[0]);
    const lista = cols.map((c) => `"${c}"`).join(", ");
    comandos.push(
      sql.query(`INSERT INTO ${t} (${lista}) SELECT ${lista} FROM jsonb_populate_recordset(null::${t}, $1::jsonb)`, [
        JSON.stringify(linhas),
      ])
    );
    // Acerta o contador de números, para os próximos cadastros não repetirem id
    if (cols.includes("id")) {
      comandos.push(
        sql.query(`SELECT setval(pg_get_serial_sequence('${t}', 'id'), coalesce(max(id), 1), max(id) IS NOT NULL) FROM ${t}`)
      );
    }
  }
  await sql.transaction(comandos);
}

// ---------- comparação: o que mudou entre o backup e agora ----------
const NOMES = {
  noticias: { titulo: "Notícias", nome: (l) => l.titulo },
  conquistas: { titulo: "Conquistas", nome: (l) => l.titulo },
  diretoria: { titulo: "Diretoria", nome: (l) => l.nome },
  patrocinadores: { titulo: "Patrocinadores", nome: (l) => l.nome },
  textos: { titulo: "Textos e horários", nome: (l) => l.rotulo || l.chave, chave: "chave" },
};

const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const sem = (linha, campos) => Object.fromEntries(Object.entries(linha).filter(([k]) => !campos.includes(k)));

// Devolve uma lista de frases simples, ex.: "Notícias: + Teste 1 (criada depois)"
export function compararConteudo(antes, agora) {
  const mudancas = [];
  for (const [tabela, info] of Object.entries(NOMES)) {
    const chave = info.chave ?? "id";
    const velhas = new Map((antes[tabela] ?? []).map((l) => [l[chave], l]));
    const novas = new Map((agora[tabela] ?? []).map((l) => [l[chave], l]));
    const criados = [...novas.values()].filter((l) => !velhas.has(l[chave])).map(info.nome);
    const apagados = [...velhas.values()].filter((l) => !novas.has(l[chave])).map(info.nome);
    const editados = [...novas.values()]
      .filter((l) => velhas.has(l[chave]) && !igual(sem(l, ["ordem", "atualizada_em"]), sem(velhas.get(l[chave]), ["ordem", "atualizada_em"])))
      .map(info.nome);
    const ordemMudou =
      tabela !== "textos" &&
      !igual(
        [...velhas.values()].filter((l) => novas.has(l.id)).sort((a, b) => a.ordem - b.ordem).map((l) => l.id),
        [...novas.values()].filter((l) => velhas.has(l.id)).sort((a, b) => a.ordem - b.ordem).map((l) => l.id)
      ) &&
      "ordem" in ((antes[tabela] ?? [])[0] ?? {});
    if (criados.length) mudancas.push({ parte: info.titulo, tipo: "criado", itens: criados });
    if (apagados.length) mudancas.push({ parte: info.titulo, tipo: "apagado", itens: apagados });
    if (editados.length) mudancas.push({ parte: info.titulo, tipo: "editado", itens: editados });
    if (ordemMudou) mudancas.push({ parte: info.titulo, tipo: "ordem", itens: [] });
  }

  // Fotos das notícias e notícias da página inicial
  const fotos = (d) => JSON.stringify((d.fotos_noticia ?? []).map((f) => [f.noticia_id, f.url, f.alt, f.ordem]));
  if (fotos(antes) !== fotos(agora)) mudancas.push({ parte: "Fotos das notícias", tipo: "editado", itens: [] });
  const inicial = (d) => JSON.stringify((d.destaques ?? []).map((x) => [x.noticia_id, x.ordem]));
  if (inicial(antes) !== inicial(agora)) mudancas.push({ parte: "Notícias na página inicial", tipo: "editado", itens: [] });
  return mudancas;
}

export function resumir(dados) {
  const n = (t) => (dados[t] ?? []).length;
  return `${n("noticias")} notícias, ${n("fotos_noticia")} fotos, ${n("conquistas")} conquistas, ${n("diretoria")} pessoas na diretoria, ${n("patrocinadores")} patrocinadores`;
}
