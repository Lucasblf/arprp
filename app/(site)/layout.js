// SITE PÚBLICO: CSS do site + animações (o painel tem o seu próprio)
import "@/styles/site.css";
import { Movimento } from "@/components/site/Animacoes";

export default function LayoutSite({ children }) {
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
