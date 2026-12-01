// Setinhas ↑ ↓ para mudar a ordem de um item
import { mover } from "@/app/admin/acoes";

export default function BotoesOrdem({ tabela, id, volta, primeiro, ultimo }) {
  const Botao = ({ direcao, simbolo, desligado, rotulo }) => (
    <form action={mover}>
      <input type="hidden" name="tabela" value={tabela} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="direcao" value={direcao} />
      {volta && <input type="hidden" name="volta" value={volta} />}
      <button className="botao-icone" disabled={desligado} aria-label={rotulo} title={rotulo}>
        {simbolo}
      </button>
    </form>
  );
  return (
    <div className="ordem">
      <Botao direcao="cima" simbolo="↑" desligado={primeiro} rotulo="Subir" />
      <Botao direcao="baixo" simbolo="↓" desligado={ultimo} rotulo="Descer" />
    </div>
  );
}
