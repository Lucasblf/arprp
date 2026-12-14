// POLÍTICA DE PRIVACIDADE E PROTEÇÃO DE DADOS (LGPD – Lei nº 13.709/2018)
import Topo from "@/components/site/Topo";
import { Revelar, TituloAnimado } from "@/components/site/Animacoes";
import { Rodape } from "@/components/site/Partes";
import { buscarTextos } from "@/lib/db";

export const revalidate = 3600;

export const metadata = {
  title: "Privacidade e proteção de dados (LGPD) | ARPA",
  description: "Como a ARPA cuida dos dados e das imagens de atletas, famílias e visitantes do site, conforme a LGPD.",
};

const ATUALIZADA_EM = "14 de dezembro de 2026";

export default async function Privacidade() {
  const t = await buscarTextos();
  const whats = t.whatsapp_link;

  return (
    <>
      <Topo whatsapp={whats} naInicial={false} />

      <main>
        <section className="noticia-banner">
          <div className="conteudo noticia-banner-conteudo">
            <a className="voltar voltar-claro" href="/">
              <span aria-hidden="true">←</span> Voltar para a página inicial
            </a>
            <p className="sobretitulo sobretitulo-claro">LGPD · Lei nº 13.709/2018</p>
            <TituloAnimado className="noticia-titulo" atraso={0.2} linhas={[{ texto: "Privacidade e proteção de dados" }]} />
            <Revelar atraso={0.5} como="p" className="noticia-resumo">
              Como cuidamos das informações e das imagens de atletas, famílias e visitantes deste site.
            </Revelar>
          </div>
        </section>

        <section className="secao noticia-corpo">
          <div className="conteudo conteudo-estreito">
            <Revelar quanto={0.02}>
              <div className="noticia-texto">
                <p>
                  <strong>Última atualização:</strong> {ATUALIZADA_EM}.
                </p>

                <h3>Quem somos</h3>
                <p>
                  Este site é da <strong>ARPA – Associação Riopretense Pró Atletismo</strong>, associação sem fins
                  lucrativos de São José do Rio Preto (SP), responsável pelas informações publicadas aqui e pelo
                  tratamento dos dados descritos nesta página.
                </p>

                <h3>Quais dados o site coleta</h3>
                <ul>
                  <li>
                    <strong>O site não tem formulário nem cadastro de visitantes.</strong> Não pedimos nome, telefone,
                    e-mail ou documentos por aqui.
                  </li>
                  <li>
                    A <strong>inscrição é feita pelo WhatsApp</strong>. Ao clicar no botão, você sai do site e a conversa
                    segue as regras de privacidade do próprio WhatsApp. Usamos os dados enviados na conversa apenas para
                    responder e organizar a inscrição nas aulas.
                  </li>
                  <li>
                    Como todo site, a empresa de hospedagem registra <strong>dados técnicos de acesso</strong> (como
                    endereço IP, data e hora) para manter o site funcionando e seguro.
                  </li>
                </ul>

                <h3>Cookies</h3>
                <p>
                  Não usamos cookies de propaganda nem de rastreamento. Existe apenas um cookie técnico na área
                  administrativa, usado para manter conectada a equipe que atualiza o site. O mapa do Google e os links
                  para Instagram e WhatsApp são serviços de outras empresas, que seguem as políticas de privacidade delas.
                </p>

                <h3>Fotos e vídeos de crianças, adolescentes e atletas</h3>
                <p>
                  As imagens publicadas neste site mostram treinos, competições e eventos da ARPA.{" "}
                  <strong>
                    Todas são publicadas com autorização: dos pais ou responsáveis, no caso de crianças e adolescentes, e
                    dos próprios atletas maiores de idade.
                  </strong>
                </p>
                <ul>
                  <li>As imagens servem apenas para divulgar as atividades e conquistas da associação.</li>
                  <li>Não vendemos nem cedemos as imagens a terceiros para outros fins.</li>
                  <li>
                    Sempre buscamos o melhor interesse das crianças e dos adolescentes, como determina o artigo 14 da LGPD.
                  </li>
                  <li>
                    <strong>A autorização pode ser retirada a qualquer momento.</strong> Basta pedir e a foto ou o vídeo
                    será removido do site o quanto antes.
                  </li>
                </ul>

                <h3>Seus direitos</h3>
                <p>Pela LGPD (artigo 18), você pode pedir, a qualquer momento:</p>
                <ul>
                  <li>a confirmação de que tratamos dados seus e o acesso a eles;</li>
                  <li>a correção de dados incompletos ou errados;</li>
                  <li>a remoção de fotos, vídeos ou informações suas ou do seu filho(a);</li>
                  <li>a retirada da autorização que você deu;</li>
                  <li>informações sobre com quem os dados são compartilhados.</li>
                </ul>

                <h3>Como cuidamos da segurança</h3>
                <p>
                  Só pessoas autorizadas da equipe acessam a área administrativa do site, com login e senha guardada de
                  forma criptografada. O conteúdo do site tem cópias de segurança diárias.
                </p>

                <h3>Fale com a gente</h3>
                <p>
                  Para qualquer pedido sobre seus dados ou suas imagens, fale com a ARPA pelo{" "}
                  <a href={whats} target="_blank" rel="noopener">
                    WhatsApp
                  </a>{" "}
                  ou pelo Instagram{" "}
                  <a href="https://www.instagram.com/arpa.rp/" target="_blank" rel="noopener">
                    @arpa.rp
                  </a>
                  .
                </p>
                <p>Esta política pode ser atualizada. A data no início da página mostra a versão mais recente.</p>
              </div>
            </Revelar>
          </div>
        </section>
      </main>

      <Rodape />
    </>
  );
}
