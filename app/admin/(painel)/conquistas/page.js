// CONQUISTAS (cartão grande da seção DESTAQUES)
import { sql } from "@/lib/db";
import Cadastro from "@/components/admin/Cadastro";
import Aviso from "@/components/admin/Aviso";

const campos = [
  { nome: "titulo", rotulo: "Título", obrigatorio: true, exemplo: "Bronze nos 1.500m!" },
  { nome: "etiqueta", rotulo: "Etiqueta", exemplo: "12 DE OUTUBRO", ajuda: "Texto pequeno acima do título." },
  { nome: "descricao", rotulo: "Texto", obrigatorio: true, tipo: "texto-longo", inteiro: true },
  { nome: "imagem_url", rotulo: "Foto", tipo: "foto", pasta: "conquistas", aspecto: 4 / 5, ajuda: "Foto em pé (vertical) fica melhor." },
  { nome: "imagem_alt", rotulo: "Descrição da foto" },
  { nome: "ativa", rotulo: "Mostrar no site", tipo: "marcar" },
];

export default async function Conquistas({ searchParams }) {
  const { ok } = await searchParams;
  const itens = await sql`SELECT * FROM conquistas ORDER BY ordem, id`;
  return (
    <>
      <h1>Conquistas</h1>
      <p className="ajuda">
        Aparecem na seção DESTAQUES da página inicial, num carrossel que passa sozinho a cada 5
        segundos, nesta ordem (use as setas ↑ ↓ para mudar). Com uma conquista só, ela fica parada.
        Desmarque “Mostrar no site” para esconder sem apagar.
      </p>
      <Aviso ok={ok} />
      <Cadastro
        tabela="conquistas"
        itens={itens}
        campos={campos}
        imagem="imagem_url"
        titulo="titulo"
        nomeItem="conquista"
        perguntaExcluir={(q) => `Apagar a conquista "${q.titulo}"?`}
      />
    </>
  );
}
