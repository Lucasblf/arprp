// PROTÓTIPO DO SITE NOVO: CSS próprio + animações
import "@/styles/prototipo.css";
import { Movimento } from "@/components/prototipo/Animacoes";

export const metadata = {
  title: "Protótipo | ARPA-RP",
  robots: { index: false, follow: false }, // o Google não mostra o protótipo
};

export default function LayoutPrototipo({ children }) {
  return (
    <Movimento>
      {/* Sem JavaScript, tudo aparece direto (sem ficar escondido esperando a animação) */}
      <noscript>
        <style>{`[data-revelar]{opacity:1!important;transform:none!important}`}</style>
      </noscript>
      {children}
    </Movimento>
  );
}
