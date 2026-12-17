import { PaginaEscuta } from "@/components/PaginaEscuta";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Escuta",
  descricao:
    "Canal da Associação Indígena Berê Xikrin para dúvidas, sugestões, elogios, reclamações e denúncias. Você pode falar sem se identificar.",
  caminho: "/escuta/",
  foto: "/img/capas/rio-canoa.webp",
});

export default function Escuta() {
  return <PaginaEscuta lang="pt" />;
}
