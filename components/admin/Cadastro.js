// CADASTRO SIMPLES: lista de itens editáveis + formulário para adicionar
// Usado em Conquistas, Diretoria e Patrocinadores (cada um passa os seus campos).
import { salvarCadastro } from "@/app/admin/acoes";
import BotoesOrdem from "./BotoesOrdem";
import BotaoExcluir from "./BotaoExcluir";
import CampoFoto from "./CampoFoto";

function Campos({ campos, item = {}, prefixo }) {
  return (
    <div className="campos">
      {campos.map((c) => {
        const id = `${prefixo}-${c.nome}`;
        if (c.tipo === "foto") {
          return <CampoFoto key={c.nome} nome={c.nome} rotulo={c.rotulo} inicial={item[c.nome]} pasta={c.pasta} ajuda={c.ajuda} aspecto={c.aspecto} redondo={c.redondo} />;
        }
        if (c.tipo === "marcar") {
          return (
            <label key={c.nome} className="marcar campo-inteiro">
              <input type="checkbox" name={c.nome} defaultChecked={item[c.nome] ?? true} />
              {c.rotulo}
            </label>
          );
        }
        return (
          <div key={c.nome} className={c.inteiro ? "campo campo-inteiro" : "campo"}>
            <label htmlFor={id}>
              {c.rotulo}
              {c.obrigatorio && " *"}
            </label>
            {c.tipo === "texto-longo" ? (
              <textarea id={id} name={c.nome} required={c.obrigatorio} defaultValue={item[c.nome] ?? ""} />
            ) : (
              <input
                id={id}
                name={c.nome}
                type="text"
                required={c.obrigatorio}
                defaultValue={item[c.nome] ?? ""}
                placeholder={c.exemplo}
              />
            )}
            {c.ajuda && <small>{c.ajuda}</small>}
          </div>
        );
      })}
    </div>
  );
}

export default function Cadastro({ tabela, itens, campos, imagem, titulo, nomeItem, perguntaExcluir }) {
  return (
    <>
      {itens.map((item, i) => (
        <div className="cartao" key={item.id}>
          <div className="linha">
            {imagem && (item[imagem] ? <img className="miniatura" src={item[imagem]} alt="" /> : <div className="miniatura" />)}
            <div className="linha-info">
              <strong>
                {i + 1}. {item[titulo]}
              </strong>
            </div>
            <BotoesOrdem tabela={tabela} id={item.id} primeiro={i === 0} ultimo={i === itens.length - 1} />
            <BotaoExcluir tabela={tabela} id={item.id} pergunta={perguntaExcluir(item)} />
          </div>
          <details>
            <summary className="editar-resumo">Editar</summary>
            <form action={salvarCadastro}>
              <input type="hidden" name="tabela" value={tabela} />
              <input type="hidden" name="id" value={item.id} />
              <Campos campos={campos} item={item} prefixo={`item-${item.id}`} />
              <div className="acoes">
                <button className="botao">Salvar</button>
              </div>
            </form>
          </details>
        </div>
      ))}
      {itens.length === 0 && <p className="cartao">Nada cadastrado ainda.</p>}

      <h2>Adicionar {nomeItem}</h2>
      <form action={salvarCadastro} className="cartao">
        <input type="hidden" name="tabela" value={tabela} />
        {/* key muda depois de adicionar: limpa o formulário (inclusive a foto escolhida) */}
        <Campos key={itens.length} campos={campos} prefixo="novo" />
        <div className="acoes">
          <button className="botao">+ Adicionar</button>
        </div>
      </form>
    </>
  );
}
