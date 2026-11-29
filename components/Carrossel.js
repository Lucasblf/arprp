// CARROSSEL COM SETAS (só CSS)
// Cada radio representa um item: só um fica marcado e o CSS mostra o item dele.
// As setas e as bolinhas são labels que marcam outro radio.
export default function Carrossel({ nome, classe, itens }) {
  const total = itens.length;
  const id = (n) => `${nome}-${n}`;
  const anterior = (i) => id(i === 0 ? total : i);
  const proximo = (i) => id(i === total - 1 ? 1 : i + 2);

  return (
    <div className={`carrossel-setas ${classe}`}>
      {itens.map((_, i) => (
        <input
          key={i}
          className="slide-radio"
          type="radio"
          name={nome}
          id={id(i + 1)}
          defaultChecked={i === 0}
          aria-label={`Mostrar item ${i + 1} de ${total}`}
        />
      ))}
      <div className="slides-janela">
        <div className="slides-trilho">
          {itens.map((item, i) => (
            <div className="slide" key={i}>
              {item}
              <label className="seta seta-esq" htmlFor={anterior(i)} aria-label="Anterior">‹</label>
              <label className="seta seta-dir" htmlFor={proximo(i)} aria-label="Próximo">›</label>
            </div>
          ))}
        </div>
      </div>
      <div className="pontos">
        {itens.map((_, i) => (
          <label key={i} htmlFor={id(i + 1)} aria-label={`Ir para o item ${i + 1}`}></label>
        ))}
      </div>
    </div>
  );
}
