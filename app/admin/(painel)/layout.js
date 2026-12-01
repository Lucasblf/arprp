// ESQUELETO DO PAINEL: menu lateral + área de conteúdo (só para quem fez login)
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
  ["/admin/usuarios", "Usuários e senha"],
];

export default async function LayoutAdmin({ children }) {
  const usuario = await exigirAdmin();
  return (
    <div className="painel">
      <aside className="painel-menu">
        <a className="painel-marca" href="/admin">
          <img src="/img/logo_sem_fundo.webp" alt="" />
          <span>
            ARPA-RP <small>PAINEL</small>
          </span>
        </a>
        <nav>
          {menu.map(([href, rotulo]) => (
            <a key={href} href={href}>
              {rotulo}
            </a>
          ))}
        </nav>
        <div className="painel-rodape">
          <a className="painel-ver-site" href="/" target="_blank" rel="noopener">
            Ver o site ↗
          </a>
          <p className="painel-usuario">
            Logado como <strong>{usuario.nome}</strong>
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
