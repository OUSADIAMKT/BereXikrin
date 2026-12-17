import { PaginaEscuta } from "@/components/PaginaEscuta";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Listening",
  descricao:
    "The Berê Xikrin Indigenous Association’s channel for questions, suggestions, compliments, complaints and reports. You can speak without giving your name.",
  caminho: "/en/listening/",
  foto: "/img/capas/rio-canoa.webp",
});

export default function ListeningEn() {
  return <PaginaEscuta lang="en" />;
}
