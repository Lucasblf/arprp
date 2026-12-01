// NOVA NOTÍCIA
import FormNoticia from "@/components/admin/FormNoticia";

export default function NovaNoticia() {
  return (
    <>
      <h1>Nova notícia</h1>
      <p className="ajuda">Preencha e clique em “Criar notícia”. Depois disso você poderá adicionar as fotos.</p>
      <FormNoticia />
    </>
  );
}
