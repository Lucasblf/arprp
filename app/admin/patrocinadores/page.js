// PATROCINADORES E APOIADORES (faixa que rola sozinha)
import { sql } from "@/lib/db";
import Cadastro from "@/components/admin/Cadastro";
import Aviso from "@/components/admin/Aviso";

const campos = [
  { nome: "nome", rotulo: "Nome", obrigatorio: true, exemplo: "grupomacali", ajuda: "Do jeito que deve aparecer na faixa." },
  { nome: "link", rotulo: "Link (opcional)", exemplo: "https://www.instagram.com/grupomacali/", ajuda: "Guardado para uso futuro." },
  { nome: "logo_url", rotulo: "Logo (opcional)", tipo: "foto", pasta: "patrocinadores", ajuda: "Guardado para uso futuro; hoje a faixa mostra a primeira letra." },
];

export default async function Patrocinadores({ searchParams }) {
  const { ok } = await searchParams;
  const itens = await sql`SELECT * FROM patrocinadores ORDER BY ordem, id`;
  return (
    <>
      <h1>Patrocinadores</h1>
      <p className="ajuda">Nomes da faixa “Patrocinadores e apoiadores”, na ordem em que passam.</p>
      <Aviso ok={ok} />
      <Cadastro
        tabela="patrocinadores"
        itens={itens}
        campos={campos}
        titulo="nome"
        nomeItem="patrocinador"
        perguntaExcluir={(p) => `Tirar ${p.nome} da faixa?`}
      />
    </>
  );
}
