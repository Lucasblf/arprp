// Faixa verde de confirmação depois de salvar (lê o ?ok= do endereço)
const MENSAGENS = {
  salvo: "Salvo! O site já foi atualizado.",
  criada: "Notícia criada! Agora você pode adicionar as fotos logo abaixo.",
  excluido: "Excluído.",
  foto: "Fotos atualizadas.",
  backup: "Backup feito! Ele já aparece no topo da lista.",
  pedido: "Pedido enviado! Isso só acontece depois que a conta master aprovar. Acompanhe em “Pedidos”.",
  aprovado: "Pedido aprovado e feito. O site já foi atualizado.",
  recusado: "Pedido recusado. Nada foi mudado.",
  "so-master": "Só a conta master pode fazer isso.",
  voltou: "Pronto, o site voltou a ser como era no backup. (O jeito de antes foi guardado no backup “Antes de voltar”, caso queira desfazer.)",
};

export default function Aviso({ ok }) {
  if (!ok || !MENSAGENS[ok]) return null;
  return (
    <p className="aviso" role="status">
      ✓ {MENSAGENS[ok]}
    </p>
  );
}
