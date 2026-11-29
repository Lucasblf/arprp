// HEADER
import { itensMenu, linkSecao } from "./links";

export default function Cabecalho({ naInicial = false }) {
  return (
    <header className="header">
      <a className="logoimg" href={naInicial ? "#inicio" : "/"}>
        <img className="logo" alt="Logo ARPA-RP" src="/img/logo_sem_fundo.webp" />
        <span>ARPA-RP</span>
      </a>

      <nav>
        <ul className="sub-items">
          {itensMenu.map((item) => (
            <li key={item.ancora}>
              <a href={linkSecao(item.ancora, naInicial)} className={item.classe}>
                {item.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
