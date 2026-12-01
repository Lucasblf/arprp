// DIRETORIA E EQUIPE (carrossel da página inicial)
import { sql } from "@/lib/db";
import Cadastro from "@/components/admin/Cadastro";
import Aviso from "@/components/admin/Aviso";

const campos = [
  { nome: "nome", rotulo: "Nome", obrigatorio: true },
  { nome: "funcao", rotulo: "Função", obrigatorio: true, exemplo: "DIRETOR", ajuda: "Aparece em letras maiúsculas no site." },
  { nome: "foto_url", rotulo: "Foto (endereço)", exemplo: "/img/diretoria_diretor_cleber.webp", ajuda: "Foto em pé (vertical) fica melhor." },
  { nome: "foto_alt", rotulo: "Descrição da foto", exemplo: "Cleber, diretor da ARPA-RP" },
];

export default async function Diretoria({ searchParams }) {
  const { ok } = await searchParams;
  const itens = await sql`SELECT * FROM diretoria ORDER BY ordem, id`;
  return (
    <>
      <h1>Diretoria e equipe</h1>
      <p className="ajuda">
        Pessoas do carrossel “Diretoria e equipe”, na ordem em que aparecem. O carrossel comporta até 9
        pessoas.
      </p>
      <Aviso ok={ok} />
      <Cadastro
        tabela="diretoria"
        itens={itens}
        campos={campos}
        imagem="foto_url"
        titulo="nome"
        nomeItem="pessoa"
        perguntaExcluir={(p) => `Tirar ${p.nome} da diretoria?`}
      />
    </>
  );
}
