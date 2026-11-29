// MENU DO CELULAR (menu hambúrguer)
// checkbox invisível guarda se o menu está aberto; o label é o botão de 3 barrinhas
import { itensMenu, linkSecao } from "./links";

export default function MenuCelular({ naInicial = false }) {
  return (
    <>
      <input className="menu-check" type="checkbox" id="menu-abrir" aria-label="Abrir menu" />
      <label className="menu-botao" htmlFor="menu-abrir">
        <span></span>
        <span></span>
        <span></span>
      </label>
      <nav className="menu-celular" aria-label="Menu principal">
        <ul>
          {itensMenu.map((item) => (
            <li key={item.ancora}>
              <a href={linkSecao(item.ancora, naInicial)} className={item.classe}>
                {item.texto}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
