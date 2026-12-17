"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { enviarEscuta, TIPOS, textosEscuta, type Resultado, type Tipo } from "@/lib/escuta";
import type { Idioma } from "@/lib/rotas";
import { APOIO, ESCUTA_EMAIL, PROJETOS } from "@/lib/site";
import { projetosEn } from "@/lib/site-en";

type Estado = "preenchendo" | "enviando" | "enviado" | Exclude<Resultado, "enviado">;

/** Formulário da Escuta. Anônimo por padrão: nome e contato só aparecem se a pessoa quiser resposta. */
export function FormEscuta({ lang = "pt" }: { lang?: Idioma }) {
  const t = textosEscuta(lang).form;
  // As listas em português e inglês têm a mesma ordem. O valor enviado é sempre o nome em
  // português (a planilha fica uniforme); o rótulo na tela segue o idioma da página.
  const exibidos = lang === "en" ? projetosEn(PROJETOS) : PROJETOS;
  const projetos = PROJETOS.map((p, i) => ({
    valor: p.nome.replace(/[⁠​]/g, ""),
    nome: exibidos[i].nome.replace(/[⁠​]/g, ""),
  }));
  const [estado, setEstado] = useState<Estado>("preenchendo");
  const [querResposta, setQuerResposta] = useState(false);
  const [respondida, setRespondida] = useState(false);

  async function enviar(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (estado === "enviando") return;
    const form = new FormData(e.currentTarget);
    // Campo escondido: pessoas não veem, robôs preenchem. Se veio cheio, ignora em silêncio.
    if (form.get("site")) {
      setEstado("enviado");
      return;
    }
    const resposta = form.get("resposta") === "sim";
    setEstado("enviando");
    const resultado = await enviarEscuta({
      tipo: String(form.get("tipo")) as Tipo,
      projeto: String(form.get("projeto") || "").trim(),
      local: String(form.get("local") || "").trim(),
      mensagem: String(form.get("mensagem") || "").trim(),
      querResposta: resposta,
      nome: resposta ? String(form.get("nome") || "").trim() : "",
      contato: resposta ? String(form.get("contato") || "").trim() : "",
      consentimento: resposta && form.get("consentimento") === "sim",
      idioma: lang,
    });
    setRespondida(resposta);
    setEstado(resultado);
  }

  function reiniciar() {
    setQuerResposta(false);
    setEstado("preenchendo");
  }

  if (estado === "enviado") {
    return (
      <div className="escuta-form escuta-form--ok" role="status">
        <h2 className="titulo-sm">{t.okTitulo}</h2>
        <p>{t.ok}</p>
        {respondida && <p>{t.okResposta}</p>}
        <button type="button" className="btn btn--contorno" onClick={reiniciar}>
          {t.outra}
        </button>
      </div>
    );
  }

  const aviso = estado === "recusado" || estado === "incerto" || estado === "desligada" ? t[estado] : null;

  return (
    <form onSubmit={enviar} className="escuta-form" aria-labelledby="t-escuta-form">
      <h2 id="t-escuta-form" className="titulo-sm">
        {t.titulo}
      </h2>
      <p className="escuta-form__intro">{t.intro}</p>

      <div className="campo">
        <label htmlFor="es-tipo">{t.tipo}</label>
        <select id="es-tipo" name="tipo" required defaultValue="">
          <option value="" disabled>
            {t.escolha}
          </option>
          {TIPOS.map((v) => (
            <option key={v} value={v}>
              {t.tipos[v]}
            </option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label htmlFor="es-projeto">{t.projeto}</label>
        <select id="es-projeto" name="projeto" defaultValue="">
          <option value="">{t.naoSei}</option>
          <option value="Associação (geral)">{t.geral}</option>
          {projetos.map((p) => (
            <option key={p.valor} value={p.valor}>
              {p.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="campo">
        <label htmlFor="es-local">{t.local}</label>
        <input id="es-local" name="local" type="text" maxLength={80} aria-describedby="es-local-ajuda" />
        <small id="es-local-ajuda">{t.localAjuda}</small>
      </div>

      <div className="campo">
        <label htmlFor="es-msg">{t.mensagem} *</label>
        <textarea id="es-msg" name="mensagem" rows={7} required minLength={10} maxLength={2000} aria-describedby="es-msg-ajuda" />
        <small id="es-msg-ajuda">{t.mensagemAjuda}</small>
      </div>

      <fieldset className="campo campo--opcoes">
        <legend>{t.resposta}</legend>
        <label>
          <input type="radio" name="resposta" value="nao" checked={!querResposta} onChange={() => setQuerResposta(false)} />
          <span>{t.nao}</span>
        </label>
        <label>
          <input type="radio" name="resposta" value="sim" checked={querResposta} onChange={() => setQuerResposta(true)} />
          <span>{t.sim}</span>
        </label>
      </fieldset>

      {querResposta && (
        <div className="escuta-form__contato">
          <div className="campo">
            <label htmlFor="es-nome">{t.nome}</label>
            <input id="es-nome" name="nome" type="text" maxLength={80} autoComplete="name" />
          </div>
          <div className="campo">
            <label htmlFor="es-contato">{t.contato} *</label>
            <input id="es-contato" name="contato" type="text" required maxLength={120} autoComplete="email" />
          </div>
          <label className="escuta-form__aceite" htmlFor="es-aceite">
            <input id="es-aceite" name="consentimento" type="checkbox" value="sim" required />
            <span>{t.aceite}</span>
          </label>
        </div>
      )}

      <input className="newsletter__isca" name="site" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

      <p className="escuta-form__lgpd">
        {t.lgpd[0]} <Link href={t.lgpd[2]}>{t.lgpd[1]}</Link>.
      </p>

      <button type="submit" className="btn btn--marca" disabled={estado === "enviando"}>
        {estado === "enviando" ? t.enviando : t.botao}
      </button>

      {aviso && (
        <p className="escuta-form__aviso" role="alert">
          {aviso} <a href={`mailto:${ESCUTA_EMAIL}`}>{ESCUTA_EMAIL}</a> {t.ou}{" "}
          <a href={APOIO.whatsappLink} target="_blank" rel="noopener">
            {APOIO.whatsapp}
          </a>
          .
        </p>
      )}
    </form>
  );
}
