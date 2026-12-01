"use client";
// PEÇAS DE ANIMAÇÃO DO SITE NOVO (biblioteca Motion)
// - Revelar: o bloco aparece subindo suavemente quando chega na tela
// - Escalonar + Item: os filhos aparecem um depois do outro (efeito "cascata")
// - Contador: o número conta de 0 até o valor quando aparece na tela
// Quem pediu "menos animação" no aparelho vê tudo parado (MotionConfig reducedMotion="user").
import { useEffect, useLayoutEffect, useRef } from "react";
import { animate, motion, MotionConfig, useInView, useReducedMotion } from "motion/react";

const suave = [0.22, 1, 0.36, 1]; // curva de movimento: começa rápido e freia macio

export function Movimento({ children }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

const deslocamento = { baixo: { y: 48 }, esquerda: { x: -60 }, direita: { x: 60 }, zoom: { scale: 0.92 } };

// "quanto": que parte do bloco precisa estar na tela para ele aparecer (textos longos usam pouco)
export function Revelar({ children, de = "baixo", atraso = 0, quanto = 0.2, className, como = "div", ...resto }) {
  const Tag = motion[como];
  return (
    <Tag
      data-revelar
      className={className}
      initial={{ opacity: 0, ...deslocamento[de] }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, amount: quanto }}
      transition={{ duration: 0.9, ease: suave, delay: atraso }}
      {...resto}
    >
      {children}
    </Tag>
  );
}

export function Escalonar({ children, className, intervalo = 0.12, como = "div" }) {
  const Tag = motion[como];
  return (
    <Tag
      className={className}
      initial="escondido"
      whileInView="visivel"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ visivel: { transition: { staggerChildren: intervalo } } }}
    >
      {children}
    </Tag>
  );
}

export function Item({ children, className, como = "div" }) {
  const Tag = motion[como];
  return (
    <Tag
      data-revelar
      className={className}
      variants={{
        escondido: { opacity: 0, y: 40 },
        visivel: { opacity: 1, y: 0, transition: { duration: 0.8, ease: suave } },
      }}
    >
      {children}
    </Tag>
  );
}

// Título que sobe palavra por palavra, saindo de trás de uma "máscara"
export function TituloAnimado({ linhas, className, atraso = 0 }) {
  let n = 0;
  return (
    <h1 className={className} aria-label={linhas.map((l) => l.texto).join(" ")}>
      {linhas.map((linha, i) => (
        <span key={i} className={`linha-titulo ${linha.classe ?? ""}`} aria-hidden="true">
          {linha.texto.split(" ").map((palavra, j) => (
            <span key={j} className="mascara-palavra">
              <motion.span
                data-revelar
                className="palavra"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 1, ease: suave, delay: atraso + 0.08 * n++ }}
              >
                {palavra}
              </motion.span>
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

// Número que conta até o valor. Sem JavaScript, o valor final já aparece escrito.
export function Contador({ valor, prefixo = "", sufixo = "" }) {
  const ref = useRef(null);
  const naTela = useInView(ref, { once: true, amount: 0.6 });
  const parado = useReducedMotion();

  useLayoutEffect(() => {
    if (!parado && ref.current) ref.current.textContent = `${prefixo}0${sufixo}`;
  }, [parado, prefixo, sufixo]);

  useEffect(() => {
    if (!naTela || parado) return;
    const controle = animate(0, valor, {
      duration: 1.8,
      ease: suave,
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = `${prefixo}${Math.round(v)}${sufixo}`;
      },
    });
    return () => controle.stop();
  }, [naTela, parado, valor, prefixo, sufixo]);

  return (
    <span ref={ref}>
      {prefixo}
      {valor}
      {sufixo}
    </span>
  );
}
