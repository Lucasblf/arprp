// BACKUPS: lista das "fotos" do site, o que mudou desde cada uma, e o botão de voltar
import { sql } from "@/lib/db";
import { fazerBackup } from "@/app/admin/acoes";
import { PARTES, compararConteudo, conteudoAtual, resumir } from "@/lib/backup";
import Aviso from "@/components/admin/Aviso";
import FormUsarBackup from "@/components/admin/FormUsarBackup";

const TIPOS = { automatico: "Automático", manual: "Feito à mão", "antes-de-voltar": "Antes de voltar" };
const VERBOS = { criado: "criado(s) depois", apagado: "apagado(s) depois", editado: "alterado(s) depois", ordem: "ordem mudou depois" };

const quando = (d) =>
  new Date(d).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });

export default async function Backups({ searchParams }) {
  const { ok } = await searchParams;
  const [backups, agora] = await Promise.all([
    sql`SELECT id, criado_em, tipo, criado_por, dados FROM backups ORDER BY criado_em DESC`,
    conteudoAtual(),
  ]);
  const partes = Object.fromEntries(Object.entries(PARTES).map(([k, v]) => [k, v.rotulo]));

  return (
    <>
      <div className="topo-pagina">
        <div>
          <h1>Backups</h1>
          <p className="ajuda">
            Todo dia, de madrugada (por volta das 3h), o painel guarda uma cópia de todo o conteúdo do
            site. Se alguém fizer algo errado, escolha o backup de antes do erro e clique em “Usar este
            backup”. Ficam guardados os backups dos últimos 30 dias. Contas editor só pedem a volta; quem aprova é a conta master.
          </p>
        </div>
        <form action={fazerBackup}>
          <button className="botao">Fazer backup agora</button>
        </form>
      </div>
      <Aviso ok={ok} />

      {backups.length === 0 && <p className="cartao">Nenhum backup ainda. O primeiro automático sai nesta madrugada.</p>}

      {backups.map((b, i) => {
        const mudancas = compararConteudo(b.dados, agora);
        return (
          <div className="cartao backup" key={b.id}>
            <div className="linha">
              <div className="linha-info">
                <strong>Backup de {quando(b.criado_em)}</strong>
                <small>
                  {TIPOS[b.tipo] ?? b.tipo}
                  {b.criado_por && ` · por ${b.criado_por}`} · {resumir(b.dados)}
                </small>
              </div>
              {i === 0 && <span className="etiqueta-estado etiqueta-recente">MAIS RECENTE</span>}
            </div>

            {mudancas.length === 0 ? (
              <p className="sem-mudancas">✓ O site está igual a este backup. Não há nada para voltar.</p>
            ) : (
              <details>
                <summary className="editar-resumo">
                  O que mudou desde este backup ({mudancas.length} {mudancas.length === 1 ? "mudança" : "mudanças"})
                </summary>
                <ul className="lista-mudancas">
                  {mudancas.map((m, j) => (
                    <li key={j}>
                      <strong>{m.parte}:</strong> {m.itens.length > 0 && `${m.itens.join(", ")} — `}
                      {VERBOS[m.tipo]}
                    </li>
                  ))}
                </ul>
              </details>
            )}

            {mudancas.length > 0 && <FormUsarBackup id={b.id} quando={quando(b.criado_em)} partes={partes} />}
          </div>
        );
      })}
    </>
  );
}
