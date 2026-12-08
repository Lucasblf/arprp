// "NÃO ENCONTRADA" DENTRO DO PAINEL (ex.: notícia que já foi apagada)
export default function NaoEncontradaPainel() {
  return (
    <main className="login">
      <div className="login-caixa">
        <h1>Não encontrado</h1>
        <p className="ajuda">Isso não existe mais no painel (talvez tenha sido apagado).</p>
        <a className="botao" href="/admin">
          Voltar para o painel
        </a>
      </div>
    </main>
  );
}
