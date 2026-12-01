// INÍCIO DO PAINEL: atalhos para cada parte do site
import { sql } from "@/lib/db";

export default async function InicioPainel() {
  const [c] = await sql`
    SELECT
      (SELECT count(*) FROM noticias)::int       AS noticias,
      (SELECT count(*) FROM destaques)::int      AS destaques,
      (SELECT count(*) FROM conquistas)::int     AS conquistas,
      (SELECT count(*) FROM diretoria)::int      AS diretoria,
      (SELECT count(*) FROM patrocinadores)::int AS patrocinadores`;

  const atalhos = [
    ["/admin/noticias", c.noticias, "Notícias", "Criar, editar e apagar notícias. Cada notícia ganha uma página própria no site."],
    ["/admin/destaques", c.destaques, "Notícias na página inicial", "Escolher quais notícias aparecem em NOVIDADES e em que ordem."],
    ["/admin/conquistas", c.conquistas, "Conquistas", "O cartão grande da seção DESTAQUES (medalhas, resultados)."],
    ["/admin/diretoria", c.diretoria, "Diretoria e equipe", "Pessoas do carrossel: nome, função e foto."],
    ["/admin/patrocinadores", c.patrocinadores, "Patrocinadores", "Os nomes da faixa que rola sozinha."],
    ["/admin/textos", null, "Textos e horários", "Horários, idades, endereço, mapa e WhatsApp."],
  ];

  return (
    <>
      <h1>Olá! 👋</h1>
      <p className="ajuda">
        Aqui você atualiza o site da ARPA-RP sem mexer em código. Escolha o que quer mudar. Tudo que
        você salvar aparece no site na mesma hora.
      </p>
      <div className="grade-inicio">
        {atalhos.map(([href, numero, titulo, texto]) => (
          <a key={href} className="cartao atalho" href={href}>
            {numero !== null && <span className="numero">{numero}</span>}
            <strong>{titulo}</strong>
            <span>{texto}</span>
          </a>
        ))}
      </div>
    </>
  );
}
