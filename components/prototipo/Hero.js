"use client";
// ABERTURA (HERO) DO SITE NOVO
// Foto grande ao fundo que se move mais devagar que a página (efeito de profundidade),
// título subindo palavra por palavra e um indicador de "role para baixo".
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { TituloAnimado } from "./Animacoes";

export default function Hero({ descricao, whatsapp }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yFoto = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const yTexto = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const sumir = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section className="hero" id="inicio" ref={ref}>
      <motion.div className="hero-foto" style={{ y: yFoto }}>
        <img
          src="/img/web/carreta_criancas-1920.webp"
          srcSet="/img/web/carreta_criancas-960.webp 960w, /img/web/carreta_criancas-1920.webp 1920w"
          sizes="100vw"
          alt="Crianças do projeto de costas, com a camiseta azul “Correndo para o Futuro”"
          fetchPriority="high"
        />
      </motion.div>
      <div className="hero-veu" />

      <motion.div className="hero-conteudo conteudo" style={{ y: yTexto, opacity: sumir }}>
        <motion.p
          className="sobretitulo sobretitulo-claro"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          São José do Rio Preto · desde 1971
        </motion.p>

        <TituloAnimado
          className="hero-titulo"
          atraso={0.45}
          linhas={[{ texto: "Movimento que" }, { texto: "transforma", classe: "destaque-claro" }]}
        />

        <motion.p
          className="hero-texto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          {descricao}
        </motion.p>

        <motion.div
          className="hero-botoes"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
        >
          <a className="botao botao-claro" href={whatsapp} target="_blank" rel="noopener">
            Quero me inscrever <span aria-hidden="true">→</span>
          </a>
          <a className="botao botao-vazado" href="#projeto">
            Conheça o projeto
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#numeros"
        className="hero-rolar"
        aria-label="Rolar para baixo"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6 }}
      >
        <span />
      </motion.a>
    </section>
  );
}
