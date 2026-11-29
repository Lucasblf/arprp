import "@/styles/passos-que-viram-marcas.css";
import PaginaNoticia, { BotaoVoltarEscuro } from "@/components/PaginaNoticia";

const descricao = "Rotina, dedicação e espírito de equipe: nossos atletas seguem treinando para novos desafios.";

export const metadata = { title: "Passos que viram marcas | ARPA-RP", description: descricao };

export default function PassosQueViramMarcas() {
  return (
    <PaginaNoticia etiqueta="TREINOS E COMPETIÇÕES" titulo="Passos que viram marcas" descricao={descricao}>
      <div className="conteudo-central">
        {/* GALERIA DE FOTOS */}
        <div className="galeria">
          <img
            src="/img/criancas.webp"
            alt="Grupo de crianças e adolescentes da ARPA-RP reunidos na pista de atletismo"
            loading="lazy"
          />
        </div>

        {/* TEXTO DA NOVIDADE */}
        <div className="pagina-texto">
          <p>{descricao}</p>
          <p>
            Os treinos da ARPA-RP acontecem às quartas e sextas-feiras, no Centro Esportivo do
            Eldorado, com aulas gratuitas para crianças a partir de 6 anos e adolescentes. À frente
            desse trabalho estão o professor Peter Camargo e Nayne Camargo, que incentivam cada
            atleta a descobrir sua força.
          </p>
        </div>
        <BotaoVoltarEscuro />
      </div>
    </PaginaNoticia>
  );
}
