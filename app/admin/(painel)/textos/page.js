// TEXTOS E HORÁRIOS (tabela chave = valor)
import { sql } from "@/lib/db";
import { salvarTextos } from "@/app/admin/acoes";
import Aviso from "@/components/admin/Aviso";

// Como os textos aparecem agrupados na tela
const grupos = [
  ["Página inicial", ["inicio_descricao", "projeto_texto", "projeto_texto_elite"]],
  ["Turma das crianças", ["criancas_valor", "criancas_dias", "criancas_horario", "criancas_idade"]],
  ["Turma de elite", ["elite_valor", "elite_dias", "elite_horario", "elite_idade"]],
  ["Endereço e mapa", ["endereco_local", "endereco_rua", "endereco_bairro", "mapa_link"]],
  ["Inscrição", ["whatsapp_link"]],
];
const LONGOS = ["inicio_descricao", "projeto_texto", "projeto_texto_elite", "mapa_link"];

export default async function Textos({ searchParams }) {
  const { ok } = await searchParams;
  const linhas = await sql`SELECT * FROM textos`;
  const t = Object.fromEntries(linhas.map((l) => [l.chave, l]));
  const usados = grupos.flatMap(([, chaves]) => chaves);
  const outros = linhas.filter((l) => !usados.includes(l.chave)).map((l) => l.chave);
  const todos = outros.length ? [...grupos, ["Outros", outros]] : grupos;

  return (
    <>
      <h1>Textos e horários</h1>
      <p className="ajuda">Mude o que precisar e clique em “Salvar tudo” no final da página.</p>
      <Aviso ok={ok} />
      <form action={salvarTextos}>
        {todos.map(([titulo, chaves]) => (
          <div className="cartao" key={titulo}>
            <h2 style={{ marginTop: 0 }}>{titulo}</h2>
            <div className="campos">
              {chaves
                .filter((c) => t[c])
                .map((c) => (
                  <div key={c} className={LONGOS.includes(c) ? "campo campo-inteiro" : "campo"}>
                    <label htmlFor={c}>{t[c].rotulo || c}</label>
                    {LONGOS.includes(c) ? (
                      <textarea id={c} name={c} defaultValue={t[c].valor} />
                    ) : (
                      <input id={c} name={c} type="text" defaultValue={t[c].valor} />
                    )}
                    {c === "mapa_link" && <small>No Google Maps: Compartilhar → Incorporar um mapa → copie só o endereço que está dentro de src="...".</small>}
                    {c === "whatsapp_link" && <small>Formato: https://wa.me/55DDDNUMERO?text=Quero%20me%20inscrever</small>}
                  </div>
                ))}
            </div>
          </div>
        ))}
        <div className="acoes">
          <button className="botao">Salvar tudo</button>
        </div>
      </form>
    </>
  );
}
