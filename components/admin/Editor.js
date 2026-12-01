"use client";
// EDITOR DE TEXTO DA NOTÍCIA
// Uma caixa onde se escreve como no Word; os botões aplicam título, negrito, lista e link.
// O texto formatado vai num campo escondido ("conteudo") quando o formulário é enviado.
import { useEffect, useRef } from "react";

export default function Editor({ nome = "conteudo", inicial = "" }) {
  const caixa = useRef(null);
  const campo = useRef(null);

  useEffect(() => {
    caixa.current.innerHTML = inicial || "<p><br></p>";
    campo.current.value = inicial || "";
    document.execCommand("defaultParagraphSeparator", false, "p");
  }, [inicial]);

  const copiar = () => {
    campo.current.value = caixa.current.innerHTML;
  };

  const aplicar = (comando, valor) => {
    caixa.current.focus();
    document.execCommand(comando, false, valor);
    copiar();
  };

  const link = () => {
    const url = prompt("Cole o link (ex.: https://www.instagram.com/arpa.rp/)");
    if (url) aplicar("createLink", url);
  };

  const botoes = [
    ["Texto normal", () => aplicar("formatBlock", "p")],
    ["Título", () => aplicar("formatBlock", "h2")],
    ["Subtítulo", () => aplicar("formatBlock", "h3")],
    ["Negrito", () => aplicar("bold")],
    ["• Lista", () => aplicar("insertUnorderedList")],
    ["Link", link],
    ["Tirar link", () => aplicar("unlink")],
  ];

  return (
    <div className="editor">
      <div className="editor-barra">
        {botoes.map(([rotulo, acao]) => (
          <button key={rotulo} type="button" onMouseDown={(e) => e.preventDefault()} onClick={acao}>
            {rotulo}
          </button>
        ))}
      </div>
      <div
        ref={caixa}
        className="editor-caixa pagina-texto"
        contentEditable
        suppressContentEditableWarning
        onInput={copiar}
        onBlur={copiar}
      />
      <input ref={campo} type="hidden" name={nome} />
    </div>
  );
}
