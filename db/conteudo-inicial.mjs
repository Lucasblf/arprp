// CONTEÚDO INICIAL: tudo o que o site tem hoje, para colocar no banco na primeira vez

export const noticias = [
  {
    slug: "festa-do-dia-das-criancas",
    titulo: "Festa do Dia das Crianças",
    etiqueta: "23 DE OUTUBRO",
    data: "2026-10-23",
    descricao: "Um dia especial para celebrar a alegria, a amizade e cada pequena grande conquista dos nossos atletas.",
    capa_url: "/img/brinquedo.webp",
    capa_alt: "Crianças brincando em um tobogã inflável na pista de atletismo",
    fotos: [
      ["/img/brinquedo.webp", "Crianças brincando em um tobogã inflável na pista de atletismo"],
      ["/img/chaves.webp", "Criança cumprimentando um personagem fantasiado na festa"],
      ["/img/personagens.webp", "Dois personagens fantasiados se apresentando na festa"],
      ["/img/caixabombom.webp", "Equipe da ARPA-RP ao lado de uma mesa com caixas de bombom"],
      ["/img/doces_empresa.webp", "Equipe de uma empresa de doces ao lado de sua barraca na pista durante a festa"],
      ["/img/organizacao.webp", "Equipe da ARPA-RP reunida na pista com as caixas de bombom"],
    ],
    conteudo: `<h2>Uma noite especial, repleta de alegria, amor e gratidão!</h2>
<p>Na sexta-feira, 23 de outubro, em comemoração ao Mês das Crianças, proporcionamos uma noite inesquecível de alegria, diversão e união para as crianças e famílias do Projeto ARPA–SMEL Correndo para o Futuro, na Pista de Atletismo do Eldorado. Foi uma noite de muitos sorrisos, diversão e emoção!</p>
<h3>O que teve na festa</h3>
<ul>
<li>Brinquedo inflável</li>
<li>Pipoca, algodão-doce e raspadinha</li>
<li>Passeio de carreta com personagens</li>
<li>Caixas de bombons para encerrar a noite</li>
</ul>
<h3>Nosso projeto vai muito além do esporte</h3>
<p>Mais do que correr, brincar e aprender, buscamos transmitir valores como respeito, disciplina, amizade, inclusão e, principalmente, gratidão. Como sempre reforça a professora Nayne, é fundamental ensinar nossas crianças a valorizar e agradecer por tudo aquilo que recebem.</p>
<p>Nosso propósito é formar não apenas atletas, mas cidadãos melhores, fortalecendo os laços entre crianças, famílias e toda a comunidade. 💙</p>
<h3>Agradecimentos</h3>
<ul>
<li>Ao <strong>Instituto Giuliano Finimundi Verdi</strong> (<a href="https://www.instagram.com/institutogiulianofverdi/" target="_blank" rel="noopener">@institutogiulianofverdi</a>), nosso grande parceiro, patrocinador e incentivador, que acredita e fortalece nosso trabalho, ajudando a tornar possíveis momentos tão especiais.</li>
<li>A <strong>Guilherme Piovan</strong> (<a href="https://www.instagram.com/piovan_gui/" target="_blank" rel="noopener">@piovan_gui</a>), pela contribuição com as caixas de bombons.</li>
<li>Ao <a href="https://www.instagram.com/suco_sabor_saude/" target="_blank" rel="noopener">@suco_sabor_saude</a>.</li>
<li>A <strong>Raquel Martins de Freitas</strong> (<a href="https://www.instagram.com/raquel_martins_freitas/" target="_blank" rel="noopener">@raquel_martins_freitas</a>), do <a href="https://www.instagram.com/eusoquerofotografar/" target="_blank" rel="noopener">@eusoquerofotografar</a>, pelo carinho e pelos lindos registros dessa noite especial.</li>
<li>À <strong>Secretaria Municipal de Esportes e Lazer</strong>, aos parceiros, aos colaboradores e a todos que, de alguma forma, contribuem para o crescimento do nosso projeto.</li>
</ul>
<p>Porque o esporte transforma vidas, a inclusão aproxima pessoas e o amor une famílias! Que Deus continue abençoando nossas crianças, suas famílias e todos que fazem parte dessa linda história!</p>
<p class="texto-destaque">Juntos somos mais fortes!</p>
<p class="creditos">📷 Registros: <a href="https://www.instagram.com/_peterwb/" target="_blank" rel="noopener">@_peterwb</a> e <a href="https://www.instagram.com/lucasblf_/" target="_blank" rel="noopener">@lucasblf_</a> (filmmakers)</p>`,
  },
  {
    slug: "festa-de-fim-de-ano",
    titulo: "Festa de fim de ano",
    etiqueta: "COMUNIDADE ARPA-RP",
    data: null,
    descricao: "Encerramos mais uma temporada com gratidão, integração e muita celebração junto das famílias.",
    capa_url: "/img/carreta.webp",
    capa_alt: "Carreta iluminada chegando à festa da ARPA-RP à noite",
    fotos: [],
    conteudo: null,
  },
  {
    slug: "passos-que-viram-marcas",
    titulo: "Passos que viram marcas",
    etiqueta: "TREINOS E COMPETIÇÕES",
    data: null,
    descricao: "Rotina, dedicação e espírito de equipe: nossos atletas seguem treinando para novos desafios.",
    capa_url: "/img/criancas.webp",
    capa_alt: "Grupo de crianças e adolescentes da ARPA-RP reunidos na pista de atletismo",
    fotos: [["/img/criancas.webp", "Grupo de crianças e adolescentes da ARPA-RP reunidos na pista de atletismo"]],
    conteudo: `<p>Rotina, dedicação e espírito de equipe: nossos atletas seguem treinando para novos desafios.</p>
<p>Os treinos da ARPA-RP acontecem às quartas e sextas-feiras, no Centro Esportivo do Eldorado, com aulas gratuitas para crianças a partir de 6 anos e adolescentes. À frente desse trabalho estão o professor Peter Camargo e Nayne Camargo, que incentivam cada atleta a descobrir sua força.</p>`,
  },
];

// As 3 notícias que aparecem em NOVIDADES na página inicial, nesta ordem
export const destaques = ["festa-do-dia-das-criancas", "festa-de-fim-de-ano", "passos-que-viram-marcas"];

export const conquistas = [
  {
    titulo: "Bronze nos 1.500m!",
    etiqueta: "12 DE OUTUBRO",
    descricao: "Jeovane da Rocha conquistou a medalha de bronze nos 1.500 metros masculino no dia 12 de outubro, nos Jogos Abertos do Interior!",
    imagem_url: "/img/jeovany_bronze_1500.webp",
    imagem_alt: "Jeovane da Rocha mostrando a medalha de bronze, com a camiseta da ARPA-RP",
  },
];

export const diretoria = [
  ["Peter Camargo", "COORDENADOR E TREINADOR", "/img/diretoria_treinador_peter.webp", "Peter Camargo, treinador da ARPA-RP"],
  ["Cleber", "DIRETOR", "/img/diretoria_diretor_cleber.webp", "Cleber, diretor da ARPA-RP"],
  ["Edinho", "DIRETOR", "/img/diretoria_diretor_edinho.webp", "Edinho, diretor da ARPA-RP"],
  ["Gabriel", "FILMMAKER", "/img/diretoria_filmmaker_gabriel.webp", "Gabriel, filmmaker da ARPA-RP"],
  ["Lucas", "FILMMAKER", "/img/diretoria_filmmaker_lucas.webp", "Lucas, filmmaker da ARPA-RP"],
];

export const patrocinadores = [
  "arcomarrp", "reativamove", "maribellotti", "capellaealine", "techmess_rp",
  "neusa.massoterapeuta", "suco_sabor_saude", "institutogiulianofverdi", "matheuslolii", "grupomacali",
];

// [chave, valor, rótulo no painel]
export const textos = [
  ["inicio_descricao", "Atletismo para crianças, adolescentes e atletas de alto rendimento. Uma história de dedicação ao esporte que começou em 1971.", "Texto do topo da página inicial"],
  ["projeto_texto", "O projeto da ARPA-RP abre as portas do atletismo para crianças a partir de 5 anos e adolescentes. Com aulas lúdicas, acompanhamento próximo e muita energia, cada treino transforma movimento em confiança.", "Texto do projeto"],
  ["projeto_texto_elite", "Para os adolescentes atletas de elite, os treinos acontecem às terças e quintas-feiras, das 17h30 às 21h.", "Texto da turma de elite"],
  ["criancas_valor", "Gratuito", "Crianças: valor"],
  ["criancas_dias", "Qua. e sex.", "Crianças: dias"],
  ["criancas_horario", "18:00 - 19:00", "Crianças: horário"],
  ["criancas_idade", "A partir de 5 anos", "Crianças: idade"],
  ["elite_valor", "Gratuito", "Elite: valor"],
  ["elite_dias", "Ter. e qui.", "Elite: dias"],
  ["elite_horario", "17:30 - 21:00", "Elite: horário"],
  ["elite_idade", "A partir de 14 anos", "Elite: idade"],
  ["endereco_local", "Centro Esportivo do Eldorado", "Endereço: nome do local"],
  ["endereco_rua", "Rua Três Lagoas, 722 — esquina com Rua Nova Granada", "Endereço: rua"],
  ["endereco_bairro", "Bairro Eldorado · São José do Rio Preto — SP", "Endereço: bairro e cidade"],
  ["mapa_link", "https://www.google.com/maps/embed?pb=!4v1794437292849!6m8!1m7!1sqsPSdL8BQTktlweswlVt3Q!2m2!1d-20.78606334865074!2d-49.39975207491702!3f42.84355793179989!4f-8.03021691780674!5f0.7820865974627469", "Link do mapa (Google Maps, incorporar)"],
  ["whatsapp_link", "https://wa.me/5517996532933?text=Quero%20me%20inscrever", "Link do WhatsApp da inscrição"],
];
