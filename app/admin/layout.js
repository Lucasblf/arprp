// ESQUELETO DO PAINEL: menu lateral + área de conteúdo
import "@/styles/admin.css";
import { exigirAdmin } from "@/lib/auth";

export const metadata = { title: "Painel | ARPA-RP", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic"; // o painel sempre mostra o que está no banco agora

const menu = [
  ["/admin", "Início"],
  ["/admin/noticias", "Notícias"],
  ["/admin/destaques", "Notícias na página inicial"],
  ["/admin/conquistas", "Conquistas"],
  ["/admin/diretoria", "Diretoria e equipe"],
  ["/admin/patrocinadores", "Patrocinadores"],
  ["/admin/textos", "Textos e horários"],
];

export default async function LayoutAdmin({ children }) {
  await exigirAdmin();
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
        <a className="painel-ver-site" href="/" target="_blank" rel="noopener">
          Ver o site ↗
        </a>
      </aside>
      <main className="painel-conteudo">{children}</main>
    </div>
  );
}
