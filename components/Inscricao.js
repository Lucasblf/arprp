// SEÇÃO INSCRIÇÃO (o link do WhatsApp vem dos textos do banco)
export default function Inscricao({ id, whatsapp }) {
  return (
    <section className="secao-inscricao" id={id}>
      <div className="conteudo-central inscricao-conteudo">
        <div>
          <p className="subtitulo-secao subtitulo-claro">PRONTO PARA COMEÇAR?</p>
          <h2 className="titulo-secao">GOSTARIA DE SE INSCREVER?</h2>
          <p className="inscricao-texto">Chame no nosso WhatsApp e venha fazer parte da ARPA-RP.</p>
        </div>
        <a className="botao-whatsapp" href={whatsapp} target="_blank" rel="noopener">
          FALAR NO WHATSAPP ↗
        </a>
      </div>
    </section>
  );
}
