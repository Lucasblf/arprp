"use client";
// CARROSSEL DE FOTOS DA NOTÍCIA
// Uma foto por vez, sem limite de fotos. Setas nos lados, bolinhas, contador (ex.: 2 / 6),
// arrastar com o dedo no celular e setas do teclado. Não passa sozinho: quem visita escolhe.
import { useRef, useState } from "react";

export default function CarrosselFotos({ fotos }) {
  const [atual, setAtual] = useState(0);
  const inicioToque = useRef(null);
  const total = fotos.length;
  const ir = (i) => setAtual((i + total) % total);

  return (
    <div
      className="fotos-carrossel"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Fotos da notícia"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") ir(atual + 1);
        if (e.key === "ArrowLeft") ir(atual - 1);
      }}
    >
      <div
        className="fotos-janela"
        onTouchStart={(e) => (inicioToque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (inicioToque.current === null) return;
          const distancia = e.changedTouches[0].clientX - inicioToque.current;
          inicioToque.current = null;
          if (distancia < -40) ir(atual + 1);
          if (distancia > 40) ir(atual - 1);
        }}
      >
        <div className="fotos-trilho" style={{ transform: `translateX(${-atual * 100}%)` }}>
          {fotos.map((f, i) => (
            <figure className="fotos-slide" key={i} aria-hidden={i !== atual ? "true" : undefined}>
              <img src={f.src} srcSet={f.srcSet} sizes="(max-width: 1000px) 100vw, 1000px" alt={f.alt} loading={i === 0 ? "eager" : "lazy"} />
            </figure>
          ))}
        </div>
        <button type="button" className="fotos-seta fotos-seta-esq" onClick={() => ir(atual - 1)} aria-label="Foto anterior">
          ‹
        </button>
        <button type="button" className="fotos-seta fotos-seta-dir" onClick={() => ir(atual + 1)} aria-label="Próxima foto">
          ›
        </button>
        <span className="fotos-contador" aria-live="polite">
          {atual + 1} / {total}
        </span>
      </div>
      <div className="fotos-pontos">
        {fotos.map((f, i) => (
          <button
            type="button"
            key={i}
            className={i === atual ? "ativo" : ""}
            onClick={() => ir(i)}
            aria-label={`Ver a foto ${i + 1}`}
            aria-current={i === atual ? "true" : undefined}
          />
        ))}
      </div>
    </div>
  );
}
