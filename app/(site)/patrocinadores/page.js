// PATROCINADORES E APOIADORES: página só deles, com a foto de perfil e o link de cada um
import Topo from "@/components/site/Topo";
import { Escalonar, Item, Revelar, TituloAnimado } from "@/components/site/Animacoes";
import { Inscricao, Rodape } from "@/components/site/Partes";
import { CirculoApoiador, linkApoiador } from "@/components/site/Apoiador";
import { buscarPatrocinadores, buscarTextos } from "@/lib/db";

export const revalidate = 60;

export const metadata = {
  title: "Patrocinadores e apoiadores | ARPA",
  description: "Empresas e pessoas que apoiam o atletismo gratuito da ARPA em São José do Rio Preto.",
};

export default async function Patrocinadores() {
  const [apoiadores, t] = await Promise.all([buscarPatrocinadores(), buscarTextos()]);

  return (
    <>
      <Topo whatsapp={t.whatsapp_link} naInicial={false} />

      <main>
        <section className="noticia-banner">
          <div className="conteudo noticia-banner-conteudo">
            <a className="voltar voltar-claro" href="/#apoiadores">
              <span aria-hidden="true">←</span> Voltar para a página inicial
            </a>
            <p className="sobretitulo sobretitulo-claro">Quem caminha com a gente</p>
            <TituloAnimado className="noticia-titulo" atraso={0.2} linhas={[{ texto: "Patrocinadores e apoiadores" }]} />
            <Revelar atraso={0.5} como="p" className="noticia-resumo">
              Graças a eles, as aulas de atletismo da ARPA são gratuitas. Siga e prestigie quem apoia o esporte.
            </Revelar>
          </div>
        </section>

        <section className="secao novidades">
          <div className="conteudo">
            <Escalonar className="grade-apoiadores" intervalo={0.05}>
              {apoiadores.map((a) => {
                const link = linkApoiador(a);
                const Conteudo = (
                  <>
                    <CirculoApoiador a={a} className="apoiador-circulo-grande" />
                    <strong>{a.nome}</strong>
                    {link && (
                      <span className="apoiador-ver">
                        Ver perfil <span aria-hidden="true">↗</span>
                      </span>
                    )}
                  </>
                );
                return (
                  <Item key={a.id} className="apoiador-cartao">
                    {link ? (
                      <a href={link} target="_blank" rel="noopener">
                        {Conteudo}
                      </a>
                    ) : (
                      <div>{Conteudo}</div>
                    )}
                  </Item>
                );
              })}
            </Escalonar>

            <Revelar className="apoie">
              <h2>Quer apoiar a ARPA?</h2>
              <p>Ajude crianças e atletas de Rio Preto a correr mais longe. Fale com a gente pelo WhatsApp.</p>
              <a className="botao" href={t.whatsapp_link} target="_blank" rel="noopener">
                Quero apoiar <span aria-hidden="true">↗</span>
              </a>
            </Revelar>
          </div>
        </section>
      </main>

      <Rodape />
    </>
  );
}
