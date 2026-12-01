// Faixa verde de confirmação depois de salvar (lê o ?ok= do endereço)
const MENSAGENS = {
  salvo: "Salvo! O site já foi atualizado.",
  criada: "Notícia criada! Agora você pode adicionar as fotos logo abaixo.",
  excluido: "Excluído.",
  foto: "Fotos atualizadas.",
};

export default function Aviso({ ok }) {
  if (!ok || !MENSAGENS[ok]) return null;
  return (
    <p className="aviso" role="status">
      ✓ {MENSAGENS[ok]}
    </p>
  );
}
