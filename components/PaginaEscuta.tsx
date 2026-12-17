import { FormEscuta } from "@/components/FormEscuta";
import { PaginaHero } from "@/components/PaginaHero";
import { textosEscuta } from "@/lib/escuta";
import type { Idioma } from "@/lib/rotas";
import { APOIO, ESCUTA_EMAIL } from "@/lib/site";

const TELEFONES = [
  { numero: "190", pt: "Polícia", en: "Police" },
  { numero: "180", pt: "Violência contra a mulher", en: "Violence against women" },
  { numero: "100", pt: "Direitos humanos", en: "Human rights" },
] as const;

/** Conteúdo da página Escuta, compartilhado pelas versões em português e inglês. */
export function PaginaEscuta({ lang = "pt" }: { lang?: Idioma }) {
  const t = textosEscuta(lang);
  const caminho = lang === "en" ? "/en/listening/" : "/escuta/";
  return (
    <>
      <PaginaHero
        lang={lang}
        rotulo={t.rotulo}
        titulo={
          <>
            {t.titulo[0]}
            <span className="destaque">{t.titulo[1]}</span>
          </>
        }
        lead={t.lead}
        foto={t.foto}
        trilha={[{ rotulo: t.rotulo, href: caminho }]}
      />

      <section className="secao">
        <div className="container escuta">
          <div className="escuta__texto prosa--espaco">
            <h2 className="titulo-sm">{t.paraQue.titulo}</h2>
            <ul className="lista-grafismo">
              {t.paraQue.itens.map(([titulo, texto]) => (
                <li key={titulo}>
                  <span>
                    <strong>{titulo}</strong>: {texto}
                  </span>
                </li>
              ))}
            </ul>

            <h2 className="titulo-sm">{t.cuidado.titulo}</h2>
            <ul className="lista-grafismo">
              {t.cuidado.itens.map((item) => (
                <li key={item}>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <FormEscuta lang={lang} />
        </div>
      </section>

      <section className="secao escuro" aria-labelledby="t-escuta-risco">
        <div className="container escuta-risco">
          <div>
            <h2 id="t-escuta-risco" className="titulo-sm">
              {t.risco.titulo}
            </h2>
            <p className="lead">{t.risco.texto}</p>
          </div>
          <ul className="escuta-risco__telefones">
            {TELEFONES.map((f) => (
              <li key={f.numero}>
                <a className="btn btn--destaque" href={`tel:${f.numero}`}>
                  <strong>{f.numero}</strong> <span>{lang === "en" ? f.en : f.pt}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao">
        <div className="container">
          <h2 className="titulo-sm" style={{ marginBottom: "1.25rem" }}>
            {t.outrosCanais.titulo}
          </h2>
          <dl className="ficha">
            <div>
              <dt>{t.outrosCanais.email}</dt>
              <dd>
                <a href={`mailto:${ESCUTA_EMAIL}`}>{ESCUTA_EMAIL}</a>
              </dd>
            </div>
            <div>
              <dt>{t.outrosCanais.whatsapp}</dt>
              <dd>
                <a href={APOIO.whatsappLink} target="_blank" rel="noopener">
                  {APOIO.whatsapp}
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.outrosCanais.pessoalmente}</dt>
              <dd>{t.outrosCanais.sede}</dd>
            </div>
          </dl>
        </div>
      </section>
    </>
  );
}
