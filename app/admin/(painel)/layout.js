// ESQUELETO DO PAINEL: menu lateral + área de conteúdo (só para quem fez login)
import { sql } from "@/lib/db";
import { exigirAdmin } from "@/lib/auth";
import { sair } from "@/app/admin/acoes-login";

export const dynamic = "force-dynamic"; // o painel sempre mostra o que está no banco agora

const menu = [
  ["/admin", "Início"],
  ["/admin/noticias", "Notícias"],
  ["/admin/destaques", "Notícias na página inicial"],
  ["/admin/conquistas", "Conquistas"],
  ["/admin/diretoria", "Diretoria e equipe"],
  ["/admin/patrocinadores", "Patrocinadores"],
  ["/admin/textos", "Textos e horários"],
  ["/admin/backups", "Backups"],
  ["/admin/pedidos", "Pedidos"],
  ["/admin/usuarios", "Usuários e senha"],
];

export default async function LayoutAdmin({ children }) {
  const usuario = await exigirAdmin();
  // Bolinha com o número de pedidos esperando (para o master: todos; para os outros: os seus)
  const [{ n: pendentes }] = usuario.master
    ? await sql`SELECT count(*)::int AS n FROM pedidos WHERE status = 'pendente'`
    : await sql`SELECT count(*)::int AS n FROM pedidos WHERE status = 'pendente' AND pedido_por = ${usuario.nome}`;

  return (
    <div className="painel">
      <aside className="painel-menu">
        <a className="painel-marca" href="/admin">
          <img src="/img/logo_sem_fundo.webp" alt="" />
          <span>
            ARPA <small>PAINEL</small>
          </span>
        </a>
        <nav>
          {menu.map(([href, rotulo]) => (
            <a key={href} href={href}>
              {rotulo}
              {href === "/admin/pedidos" && pendentes > 0 && (
                <span className="contador" aria-label={`${pendentes} esperando`}>
                  {pendentes}
                </span>
              )}
            </a>
          ))}
        </nav>
        <div className="painel-rodape">
          <a className="painel-ver-site" href="/" target="_blank" rel="noopener">
            Ver o site ↗
          </a>
          <p className="painel-usuario">
            Logado como <strong>{usuario.nome}</strong>
            <span className={`papel ${usuario.master ? "papel-master" : ""}`}>{usuario.master ? "MASTER" : "EDITOR"}</span>
          </p>
          <form action={sair}>
            <button className="botao-sair">Sair</button>
          </form>
        </div>
      </aside>
      <main className="painel-conteudo">{children}</main>
    </div>
  );
}
