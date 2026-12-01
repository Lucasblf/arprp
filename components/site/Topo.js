"use client";
// HEADER DO SITE
// Transparente em cima da foto; quando a pessoa desce, fica branco, menor e com sombra.
// No celular, o botão de 3 barrinhas abre um menu de tela cheia com os links entrando em cascata.
// Nas páginas de notícia (naInicial = false) os links levam de volta para as seções da página inicial.
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";

const secoes = [
  ["projeto", "Projeto"],
  ["novidades", "Novidades"],
  ["destaques", "Destaques"],
  ["equipe", "Equipe"],
  ["local", "Onde fica"],
];

export default function Topo({ whatsapp, naInicial = true }) {
  const links = secoes.map(([id, texto]) => [naInicial ? `#${id}` : `/#${id}`, texto]);
  const { scrollY } = useScroll();
  const [rolou, setRolou] = useState(false);
  const [aberto, setAberto] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setRolou(y > 60));

  // Com o menu aberto, a página de trás não rola
  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
    return () => (document.body.style.overflow = "");
  }, [aberto]);

  return (
    <>
      <motion.header
        className={`topo ${rolou || aberto ? "topo-solido" : ""}`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <a className="topo-marca" href={naInicial ? "#inicio" : "/"} onClick={() => setAberto(false)}>
          <img src="/img/web/logo_sem_fundo-960.webp" alt="" width="44" height="44" />
          <span>ARPA</span>
        </a>

        <nav className="topo-links" aria-label="Menu principal">
          {links.map(([href, texto]) => (
            <a key={href} href={href}>
              {texto}
            </a>
          ))}
        </nav>

        <a className="botao botao-claro topo-cta" href={whatsapp} target="_blank" rel="noopener">
          Inscreva-se
        </a>

        <button
          className={`topo-hamburguer ${aberto ? "aberto" : ""}`}
          onClick={() => setAberto((a) => !a)}
          aria-label={aberto ? "Fechar menu" : "Abrir menu"}
          aria-expanded={aberto}
        >
          <span />
          <span />
          <span />
        </button>
      </motion.header>

      <AnimatePresence>
        {aberto && (
          <motion.nav
            className="menu-cheio"
            aria-label="Menu"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.6, ease: [0.65, 0, 0.35, 1] }}
          >
            {[...links, [whatsapp, "Inscreva-se"]].map(([href, texto], i) => (
              <motion.a
                key={href}
                href={href}
                onClick={() => setAberto(false)}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.07, duration: 0.5 }}
                {...(href.startsWith("http") ? { target: "_blank", rel: "noopener", className: "menu-cheio-cta" } : {})}
              >
                {texto}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
