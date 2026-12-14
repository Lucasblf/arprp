-- TABELAS DO BANCO DA ARPA-RP
-- Pode rodar quantas vezes quiser: só cria o que ainda não existe.

-- NOTÍCIAS (cada uma vira uma página /noticias/<slug>)
CREATE TABLE IF NOT EXISTS noticias (
  id            SERIAL PRIMARY KEY,
  slug          TEXT NOT NULL UNIQUE,          -- pedaço do endereço, ex.: festa-do-dia-das-criancas
  titulo        TEXT NOT NULL,
  etiqueta      TEXT,                          -- texto pequeno acima do título, ex.: 23 DE OUTUBRO
  data          DATE,
  descricao     TEXT NOT NULL,                 -- resumo que aparece no cartão e no topo da página
  conteudo      TEXT,                          -- texto completo da página (HTML)
  capa_url      TEXT,                          -- foto do cartão na página inicial
  capa_alt      TEXT,
  publicada     BOOLEAN NOT NULL DEFAULT TRUE,
  criada_em     TIMESTAMPTZ NOT NULL DEFAULT now(),
  atualizada_em TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- FOTOS DE CADA NOTÍCIA (carrossel dentro da página da notícia)
CREATE TABLE IF NOT EXISTS fotos_noticia (
  id         SERIAL PRIMARY KEY,
  noticia_id INTEGER NOT NULL REFERENCES noticias(id) ON DELETE CASCADE,
  url        TEXT NOT NULL,
  alt        TEXT NOT NULL DEFAULT '',
  ordem      INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS fotos_noticia_noticia_idx ON fotos_noticia (noticia_id, ordem);

-- DESTAQUES: quais notícias aparecem na seção NOVIDADES da página inicial e em que ordem
CREATE TABLE IF NOT EXISTS destaques (
  id         SERIAL PRIMARY KEY,
  noticia_id INTEGER NOT NULL UNIQUE REFERENCES noticias(id) ON DELETE CASCADE,
  ordem      INTEGER NOT NULL DEFAULT 0
);

-- CONQUISTAS: o cartão grande da seção DESTAQUES (ex.: bronze do Jeovane)
CREATE TABLE IF NOT EXISTS conquistas (
  id         SERIAL PRIMARY KEY,
  titulo     TEXT NOT NULL,
  etiqueta   TEXT,
  descricao  TEXT NOT NULL,
  imagem_url TEXT,
  imagem_alt TEXT,
  ordem      INTEGER NOT NULL DEFAULT 0,
  ativa      BOOLEAN NOT NULL DEFAULT TRUE
);

-- DIRETORIA E EQUIPE (carrossel da página inicial)
CREATE TABLE IF NOT EXISTS diretoria (
  id       SERIAL PRIMARY KEY,
  nome     TEXT NOT NULL,
  funcao   TEXT NOT NULL,
  foto_url TEXT,
  foto_alt TEXT,
  ordem    INTEGER NOT NULL DEFAULT 0
);

-- PATROCINADORES E APOIADORES (faixa que rola sozinha)
CREATE TABLE IF NOT EXISTS patrocinadores (
  id       SERIAL PRIMARY KEY,
  nome     TEXT NOT NULL,
  logo_url TEXT,                               -- sem logo, o site mostra a primeira letra do nome
  link     TEXT,
  ordem    INTEGER NOT NULL DEFAULT 0
);

-- CARROSSEL de fotos extra da página inicial (reservado; hoje o site não tem)
CREATE TABLE IF NOT EXISTS carrossel (
  id      SERIAL PRIMARY KEY,
  url     TEXT NOT NULL,
  alt     TEXT NOT NULL DEFAULT '',
  legenda TEXT,
  ordem   INTEGER NOT NULL DEFAULT 0
);

-- TEXTOS FIXOS do site (horários, endereço, WhatsApp...), no formato chave = valor
CREATE TABLE IF NOT EXISTS textos (
  chave  TEXT PRIMARY KEY,
  valor  TEXT NOT NULL,
  rotulo TEXT                                  -- nome amigável que aparece no painel
);

-- USUÁRIOS DO PAINEL (a senha fica guardada só como "hash", nunca a senha em si)
CREATE TABLE IF NOT EXISTS usuarios (
  id         SERIAL PRIMARY KEY,
  nome       TEXT NOT NULL,
  email      TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  criado_em  TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- BACKUPS: uma "foto" de todo o conteúdo do site (sem usuários e senhas), para poder voltar atrás
CREATE TABLE IF NOT EXISTS backups (
  id         SERIAL PRIMARY KEY,
  criado_em  TIMESTAMPTZ NOT NULL DEFAULT now(),
  tipo       TEXT NOT NULL,                    -- automatico, manual ou antes-de-voltar
  criado_por TEXT,
  dados      JSONB NOT NULL
);
CREATE INDEX IF NOT EXISTS backups_data_idx ON backups (criado_em DESC);

-- TIPO DE CONTA: "master" aprova as coisas importantes; "editor" cria e edita, e PEDE para apagar ou voltar backup
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS papel TEXT NOT NULL DEFAULT 'editor';

-- PEDIDOS que esperam a aprovação da conta master (apagar algo ou usar um backup)
CREATE TABLE IF NOT EXISTS pedidos (
  id           SERIAL PRIMARY KEY,
  tipo         TEXT NOT NULL,                  -- excluir ou usar_backup
  dados        JSONB NOT NULL,                 -- o que fazer (tabela e id, ou backup e parte)
  descricao    TEXT NOT NULL,                  -- frase para o master ler
  pedido_por   TEXT,
  criado_em    TIMESTAMPTZ NOT NULL DEFAULT now(),
  status       TEXT NOT NULL DEFAULT 'pendente', -- pendente, aprovado ou recusado
  decidido_por TEXT,
  decidido_em  TIMESTAMPTZ
);

-- Proteção contra quem tenta adivinhar a senha: conta os erros e bloqueia por um tempo
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS falhas INTEGER NOT NULL DEFAULT 0;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS bloqueado_ate TIMESTAMPTZ;
ALTER TABLE usuarios ADD COLUMN IF NOT EXISTS ultimo_acesso TIMESTAMPTZ;
