// PEDIDOS: o que as contas comuns pediram para apagar ou para voltar de backup.
// A conta master aprova ou recusa; as contas comuns acompanham os próprios pedidos.
import { sql } from "@/lib/db";
import { exigirAdmin } from "@/lib/auth";
import { decidirPedido } from "@/app/admin/acoes";
import Aviso from "@/components/admin/Aviso";

const quando = (d) =>
  new Date(d).toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });

const ESTADO = { pendente: "AGUARDANDO", aprovado: "APROVADO", recusado: "RECUSADO" };

function Decidir({ id }) {
  const Botao = ({ decisao, texto, classe }) => (
    <form action={decidirPedido}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="decisao" value={decisao} />
      <button className={`botao ${classe}`}>{texto}</button>
    </form>
  );
  return (
    <div className="acoes-pedido">
      <Botao decisao="aprovar" texto="✓ Aprovar" classe="" />
      <Botao decisao="recusar" texto="Recusar" classe="botao-perigo" />
    </div>
  );
}

export default async function Pedidos({ searchParams }) {
  const { ok } = await searchParams;
  const eu = await exigirAdmin();
  const pendentes = eu.master
    ? await sql`SELECT * FROM pedidos WHERE status = 'pendente' ORDER BY criado_em`
    : await sql`SELECT * FROM pedidos WHERE status = 'pendente' AND pedido_por = ${eu.nome} ORDER BY criado_em`;
  const historico = eu.master
    ? await sql`SELECT * FROM pedidos WHERE status <> 'pendente' ORDER BY decidido_em DESC LIMIT 30`
    : await sql`SELECT * FROM pedidos WHERE status <> 'pendente' AND pedido_por = ${eu.nome} ORDER BY decidido_em DESC LIMIT 30`;

  return (
    <>
      <h1>Pedidos</h1>
      <p className="ajuda">
        {eu.master
          ? "Quando alguém pede para apagar algo ou voltar um backup, o pedido chega aqui. Nada acontece até você aprovar."
          : "Apagar notícias, conquistas, pessoas e patrocinadores, e voltar backups, precisam da aprovação da conta master. Seus pedidos aparecem aqui."}
      </p>
      <Aviso ok={ok} />

      <h2>Aguardando aprovação ({pendentes.length})</h2>
      {pendentes.length === 0 && <p className="cartao">Nenhum pedido esperando.</p>}
      {pendentes.map((p) => (
        <div className="cartao linha" key={p.id}>
          <div className="linha-info">
            <strong>{p.descricao}</strong>
            <small>
              Pedido por {p.pedido_por} em {quando(p.criado_em)}
            </small>
          </div>
          {eu.master ? <Decidir id={p.id} /> : <span className="etiqueta-estado etiqueta-aguardando">AGUARDANDO</span>}
        </div>
      ))}

      {historico.length > 0 && (
        <>
          <h2>Já decididos</h2>
          {historico.map((p) => (
            <div className="cartao linha" key={p.id}>
              <div className="linha-info">
                <strong>{p.descricao}</strong>
                <small>
                  Pedido por {p.pedido_por} · {p.status === "aprovado" ? "aprovado" : "recusado"} por {p.decidido_por} em{" "}
                  {quando(p.decidido_em)}
                </small>
              </div>
              <span className={`etiqueta-estado ${p.status === "aprovado" ? "etiqueta-recente" : ""}`}>{ESTADO[p.status]}</span>
            </div>
          ))}
        </>
      )}
    </>
  );
}
