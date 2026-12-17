import { PaginaHero } from "@/components/PaginaHero";
import { SITE } from "@/lib/site";
import { metaPagina } from "@/lib/meta";

export const metadata = metaPagina({
  titulo: "Política de privacidade",
  descricao: "Como o site da Associação Indígena Berê Xikrin trata dados pessoais, de acordo com a LGPD.",
  caminho: "/privacidade/",
  foto: "/img/cultura/floresta.webp",
});

export default function Privacidade() {
  return (
    <>
      <PaginaHero rotulo="Privacidade" titulo="Política de privacidade" foto="/img/cultura/floresta.webp" trilha={[{ rotulo: "Privacidade", href: "/privacidade/" }]} />
      <section className="secao">
        <div className="container prosa">
          <h2 className="titulo-sm">Navegação</h2>
          <p>
            Este site não usa cookies nem ferramentas de rastreamento ou publicidade. As fontes e as imagens são servidas
            pelo próprio site.
          </p>

          <h2 className="titulo-sm">Newsletter</h2>
          <p>
            Para receber as notícias da Associação, pedimos seu <strong>nome</strong> e seu <strong>e-mail</strong>, além
            da sua concordância em receber comunicações. Guardamos esses dados, junto com a data do cadastro, numa
            planilha de acesso restrito da Associação Indígena Berê Xikrin.
          </p>
          <p>
            Usamos esses dados só para enviar notícias da Berê. Não vendemos nem compartilhamos com terceiros. Você pode
            sair da lista quando quiser, respondendo a qualquer e-mail nosso ou escrevendo para{" "}
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>

          <h2 className="titulo-sm">Escuta (dúvidas, sugestões, elogios, reclamações e denúncias)</h2>
          <p>
            No formulário da página Escuta, pedimos o <strong>tipo</strong> e o texto da <strong>mensagem</strong>.
            Projeto, aldeia ou cidade são opcionais. Você pode enviar sem se identificar: o formulário não pede nome nem
            contato, e a planilha não registra seu endereço de rede. O site não usa cookies. Só pedimos <strong>nome</strong> (opcional) e{" "}
            <strong>e-mail ou telefone</strong> se você escolher receber resposta, com a sua concordância.
          </p>
          <p>
            As mensagens ficam numa planilha de acesso restrito da Associação e chegam também ao e-mail dela. Servem só
            para apurar e responder o que foi relatado. Não vendemos nem compartilhamos com terceiros, exceto quando a lei
            exigir ou para encaminhar o caso a uma autoridade competente. Cuidado: o texto da mensagem pode revelar quem
            você é, então evite detalhes que o identifiquem se quiser ficar anônimo.
          </p>

          <h2 className="titulo-sm">E-mail</h2>
          <p>Se você nos escrever por e-mail, usaremos seu endereço e sua mensagem apenas para responder.</p>

          <h2 className="titulo-sm">Seus direitos</h2>
          <p>
            Pela Lei Geral de Proteção de Dados (Lei 13.709/2018), você pode pedir acesso, correção ou exclusão dos seus
            dados a qualquer momento, pelo e-mail <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
          </p>
          <p>
            Quando o site passar a ter doação online ou loja, esta política será atualizada antes. Última atualização:
            16 de dezembro de 2026.
          </p>
        </div>
      </section>
    </>
  );
}
