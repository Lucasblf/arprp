// Tudo dentro de /admin (painel e tela de login) usa o CSS do painel
import "@/styles/admin.css";

export const metadata = { title: "Painel | ARPA", robots: { index: false, follow: false } };

export default function LayoutAdminGeral({ children }) {
  return children;
}
