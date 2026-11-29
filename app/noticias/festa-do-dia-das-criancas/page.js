import "@/styles/festa-dia-das-criancas.css";
import PaginaNoticia, { BotaoVoltarEscuro } from "@/components/PaginaNoticia";
import Carrossel from "@/components/Carrossel";

const descricao = "Um dia especial para celebrar a alegria, a amizade e cada pequena grande conquista dos nossos atletas.";

export const metadata = { title: "Festa do Dia das Crianças | ARPA-RP", description: descricao };

const fotos = [
  ["brinquedo", "Crianças brincando em um tobogã inflável na pista de atletismo"],
  ["chaves", "Criança cumprimentando um personagem fantasiado na festa"],
  ["personagens", "Dois personagens fantasiados se apresentando na festa"],
  ["caixabombom", "Equipe da ARPA-RP ao lado de uma mesa com caixas de bombom"],
  ["doces_empresa", "Equipe de uma empresa de doces ao lado de sua barraca na pista durante a festa"],
  ["organizacao", "Equipe da ARPA-RP reunida na pista com as caixas de bombom"],
];

function Insta({ perfil }) {
  return (
    <a href={`https://www.instagram.com/${perfil}/`} target="_blank" rel="noopener">
      @{perfil}
    </a>
  );
}

export default function FestaDiaDasCriancas() {
  return (
    <PaginaNoticia etiqueta="23 DE OUTUBRO" titulo="Festa do Dia das Crianças" descricao={descricao}>
      <div className="conteudo-central">
        {/* CARROSSEL DE FOTOS */}
        <Carrossel
          nome="festa"
          classe="carrossel-fotos"
          itens={fotos.map(([foto, alt]) => (
            <img key={foto} src={`/img/${foto}.webp`} alt={alt} loading="lazy" />
          ))}
        />

        {/* TEXTO DA NOVIDADE */}
        <div className="pagina-texto">
          <h2>Uma noite especial, repleta de alegria, amor e gratidão!</h2>
          <p>
            Na sexta-feira, 23 de outubro, em comemoração ao Mês das Crianças, proporcionamos uma
            noite inesquecível de alegria, diversão e união para as crianças e famílias do Projeto
            ARPA–SMEL Correndo para o Futuro, na Pista de Atletismo do Eldorado. Foi uma noite de
            muitos sorrisos, diversão e emoção!
          </p>

          <h3>O que teve na festa</h3>
          <ul>
            <li>Brinquedo inflável</li>
            <li>Pipoca, algodão-doce e raspadinha</li>
            <li>Passeio de carreta com personagens</li>
            <li>Caixas de bombons para encerrar a noite</li>
          </ul>

          <h3>Nosso projeto vai muito além do esporte</h3>
          <p>
            Mais do que correr, brincar e aprender, buscamos transmitir valores como respeito,
            disciplina, amizade, inclusão e, principalmente, gratidão. Como sempre reforça a
            professora Nayne, é fundamental ensinar nossas crianças a valorizar e agradecer por tudo
            aquilo que recebem.
          </p>
          <p>
            Nosso propósito é formar não apenas atletas, mas cidadãos melhores, fortalecendo os laços
            entre crianças, famílias e toda a comunidade. 💙
          </p>

          <h3>Agradecimentos</h3>
          <ul>
            <li>
              Ao <strong>Instituto Giuliano Finimundi Verdi</strong> (<Insta perfil="institutogiulianofverdi" />),
              nosso grande parceiro, patrocinador e incentivador, que acredita e fortalece nosso
              trabalho, ajudando a tornar possíveis momentos tão especiais.
            </li>
            <li>
              A <strong>Guilherme Piovan</strong> (<Insta perfil="piovan_gui" />), pela contribuição
              com as caixas de bombons.
            </li>
            <li>
              Ao <Insta perfil="suco_sabor_saude" />.
            </li>
            <li>
              A <strong>Raquel Martins de Freitas</strong> (<Insta perfil="raquel_martins_freitas" />),
              do <Insta perfil="eusoquerofotografar" />, pelo carinho e pelos lindos registros dessa
              noite especial.
            </li>
            <li>
              À <strong>Secretaria Municipal de Esportes e Lazer</strong>, aos parceiros, aos
              colaboradores e a todos que, de alguma forma, contribuem para o crescimento do nosso
              projeto.
            </li>
          </ul>

          <p>
            Porque o esporte transforma vidas, a inclusão aproxima pessoas e o amor une famílias! Que
            Deus continue abençoando nossas crianças, suas famílias e todos que fazem parte dessa
            linda história!
          </p>
          <p className="texto-destaque">Juntos somos mais fortes!</p>

          <p className="creditos">
            📷 Registros: <Insta perfil="_peterwb" /> e <Insta perfil="lucasblf_" /> (filmmakers)
          </p>
        </div>
        <BotaoVoltarEscuro />
      </div>
    </PaginaNoticia>
  );
}
