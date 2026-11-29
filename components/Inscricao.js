// SEÇÃO INSCRIÇÃO
import { WHATSAPP } from "./links";

export default function Inscricao({ id }) {
  return (
    <section className="secao-inscricao" id={id}>
      <div className="conteudo-central inscricao-conteudo">
        <div>
          <p className="subtitulo-secao subtitulo-claro">PRONTO PARA COMEÇAR?</p>
          <h2 className="titulo-secao">GOSTARIA DE SE INSCREVER?</h2>
          <p className="inscricao-texto">Chame no nosso WhatsApp e venha fazer parte da ARPA-RP.</p>
        </div>
        <a className="botao-whatsapp" href={WHATSAPP} target="_blank" rel="noopener">
          FALAR NO WHATSAPP ↗
        </a>
      </div>
    </section>
  );
}
