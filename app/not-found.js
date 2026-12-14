// PÁGINA "NÃO ENCONTRADA" (endereço que não existe ou notícia apagada)
import "@/styles/site.css";
import Topo from "@/components/site/Topo";
import { Movimento } from "@/components/site/Animacoes";
import { Rodape } from "@/components/site/Partes";
import { buscarTextos } from "@/lib/db";

export const metadata = { title: "Página não encontrada | ARPA" };

export default async function NaoEncontrada() {
  let whatsapp = "https://wa.me/5517981642563?text=Ol%C3%A1%2C%20tudo%20bem%2C%20entrei%20pelo%20site%20da%20arpa";
  try {
    whatsapp = (await buscarTextos()).whatsapp_link || whatsapp;
  } catch {
    // sem banco, usa o número padrão
  }

  return (
    <Movimento>
      <Topo whatsapp={whatsapp} naInicial={false} />
      <main className="nao-encontrada">
        <div className="conteudo">
          <p className="sobretitulo sobretitulo-claro">Erro 404</p>
          <h1>
            Página não <span className="destaque-claro">encontrada</span>
          </h1>
          <p className="noticia-resumo">
            O endereço pode ter mudado, ou a notícia pode ter saído do site. Que tal voltar para o início?
          </p>
          <div className="nao-encontrada-botoes">
            <a className="botao botao-claro" href="/">
              Ir para a página inicial <span aria-hidden="true">→</span>
            </a>
            <a className="botao botao-vazado" href="/noticias">
              Ver as novidades
            </a>
          </div>
        </div>
      </main>
      <Rodape />
    </Movimento>
  );
}
