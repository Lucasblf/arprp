"use client";
// CARROSSEL DOS DESTAQUES (conquistas)
// Mostra um destaque por vez e passa sozinho para a esquerda a cada 5 segundos.
// Tem setas, bolinhas, botão de pausar, arrastar com o dedo no celular, e para quando o mouse está em cima.
// Com um destaque só, mostra o cartão parado (igual ao site original).
import { useCallback, useEffect, useRef, useState } from "react";

const TEMPO = 5000; // 5 segundos em cada destaque
const DURACAO = 600; // tempo do deslize (ms)

function Cartao({ q, carregarJa = false }) {
  return (
    <article className="card-novidade card-destaque">
      <div className="card-imagem">
        <img src={q.imagem_url} alt={q.imagem_alt ?? ""} loading={carregarJa ? "eager" : "lazy"} />
      </div>
      <div className="card-texto">
        <p className="card-etiqueta">{q.etiqueta}</p>
        <h3>{q.titulo}</h3>
        <p className="card-descricao">{q.descricao}</p>
      </div>
    </article>
  );
}

export default function CarrosselDestaques({ itens }) {
  const total = itens.length;
  const [atual, setAtual] = useState(0); // pode chegar a "total" (a cópia do 1º, para dar a volta sem pulo)
  const [animar, setAnimar] = useState(true);
  const [pausado, setPausado] = useState(false); // pausa pelo botão
  const [mouseEmCima, setMouseEmCima] = useState(false);
  const [menosMovimento, setMenosMovimento] = useState(false);
  const inicioToque = useRef(null);

  // Respeita quem pediu "menos animação" no celular/computador
  useEffect(() => {
    const m = window.matchMedia("(prefers-reduced-motion: reduce)");
    setMenosMovimento(m.matches);
    const mudou = (e) => setMenosMovimento(e.matches);
    m.addEventListener("change", mudou);
    return () => m.removeEventListener("change", mudou);
  }, []);

  const proximo = useCallback(() => {
    setAnimar(!menosMovimento);
    setAtual((i) => Math.min(i + 1, total));
  }, [total, menosMovimento]);

  const anterior = useCallback(() => {
    if (atual === 0) {
      // Pula sem animação para a cópia do 1º (que fica no fim) e desliza para o último
      setAnimar(false);
      setAtual(total);
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          setAnimar(!menosMovimento);
          setAtual(total - 1);
        })
      );
    } else {
      setAnimar(!menosMovimento);
      setAtual((i) => i - 1);
    }
  }, [atual, total, menosMovimento]);

  const irPara = (i) => {
    setAnimar(!menosMovimento);
    setAtual(i);
  };

  // Chegou na cópia do 1º: volta para o 1º de verdade sem o visitante perceber
  useEffect(() => {
    if (atual !== total || total < 2) return;
    const espera = setTimeout(() => {
      setAnimar(false);
      setAtual(0);
    }, animar ? DURACAO : 0);
    return () => clearTimeout(espera);
  }, [atual, total, animar]);

  // Passa sozinho a cada 5 s (o tempo recomeça quando alguém clica)
  useEffect(() => {
    if (total < 2 || pausado || mouseEmCima || menosMovimento) return;
    const relogio = setTimeout(proximo, TEMPO);
    return () => clearTimeout(relogio);
  }, [atual, total, pausado, mouseEmCima, menosMovimento, proximo]);

  if (total === 0) return null;
  if (total === 1) return <Cartao q={itens[0]} />;

  const ativo = atual % total;
  const slides = [...itens, itens[0]];

  return (
    <div
      className="destaques-carrossel"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Destaques"
      onMouseEnter={() => setMouseEmCima(true)}
      onMouseLeave={() => setMouseEmCima(false)}
      onFocus={() => setMouseEmCima(true)}
      onBlur={() => setMouseEmCima(false)}
    >
      <div
        className="destaques-janela"
        onTouchStart={(e) => (inicioToque.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (inicioToque.current === null) return;
          const distancia = e.changedTouches[0].clientX - inicioToque.current;
          inicioToque.current = null;
          if (distancia < -40) proximo();
          if (distancia > 40) anterior();
        }}
      >
        <div
          className="destaques-trilho"
          style={{
            transform: `translateX(calc(${-atual} * (100% + var(--vao))))`,
            transition: animar ? `transform ${DURACAO}ms cubic-bezier(0.65, 0, 0.35, 1)` : "none",
          }}
        >
          {slides.map((q, i) => (
            <div
              className="destaques-slide"
              key={i}
              aria-hidden={i % total !== ativo || i === total ? "true" : undefined}
              aria-roledescription="slide"
              aria-label={`${(i % total) + 1} de ${total}`}
            >
              {/* A cópia do 1º (no fim) carrega a foto já, para não aparecer em branco na volta */}
              <Cartao q={q} carregarJa={i === total} />
            </div>
          ))}
        </div>
      </div>

      <div className="destaques-controles">
        <button type="button" className="destaques-seta" onClick={anterior} aria-label="Destaque anterior">
          ‹
        </button>
        <div className="destaques-pontos">
          {itens.map((q, i) => (
            <button
              type="button"
              key={i}
              className={i === ativo ? "ativo" : ""}
              onClick={() => irPara(i)}
              aria-label={`Ir para o destaque ${i + 1}: ${q.titulo}`}
              aria-current={i === ativo ? "true" : undefined}
            />
          ))}
        </div>
        <button type="button" className="destaques-seta" onClick={proximo} aria-label="Próximo destaque">
          ›
        </button>
        {!menosMovimento && (
          <button
            type="button"
            className="destaques-pausa"
            onClick={() => setPausado((p) => !p)}
            aria-label={pausado ? "Continuar passando os destaques" : "Pausar os destaques"}
          >
            {pausado ? "▶" : "❚❚"}
          </button>
        )}
      </div>
    </div>
  );
}
