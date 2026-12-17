import type { Idioma } from "@/lib/rotas";
import { ESCUTA_ENDPOINT } from "@/lib/site";

/** Tipos de mensagem aceitos. O valor vai para a planilha (sempre em português); o rótulo é por idioma. */
export const TIPOS = ["duvida", "sugestao", "elogio", "reclamacao", "denuncia"] as const;
export type Tipo = (typeof TIPOS)[number];

export type Mensagem = {
  tipo: Tipo;
  projeto: string;
  local: string;
  mensagem: string;
  querResposta: boolean;
  nome: string;
  contato: string;
  consentimento: boolean;
  idioma: Idioma;
};

export type Resultado = "enviado" | "recusado" | "incerto" | "desligada";

/**
 * Envia a mensagem ao Apps Script da Escuta (docs/apps-script/escuta-bere.gs).
 * Diferente da newsletter, aqui a resposta é LIDA: numa ouvidoria, uma denúncia perdida
 * sem aviso é grave, então a tela só confirma quando o script devolveu `{ ok: true }`.
 * `text/plain` evita o pré-voo de CORS; o Apps Script redireciona e devolve JSON legível.
 * Se a rede ou o CORS impedirem a leitura da resposta, o resultado é "incerto" e a
 * pessoa recebe os outros canais, em vez de uma confirmação que talvez seja falsa.
 */
export async function enviarEscuta(dados: Mensagem): Promise<Resultado> {
  if (!ESCUTA_ENDPOINT) return "desligada";
  try {
    const r = await fetch(ESCUTA_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ ...dados, origem: "site-escuta" }),
    });
    const j = (await r.json()) as { ok?: boolean };
    return j.ok === true ? "enviado" : "recusado";
  } catch {
    return "incerto";
  }
}

/** Textos da página e do formulário, nos dois idiomas. */
export const ESCUTA = {
  pt: {
    rotulo: "Escuta",
    titulo: ["A Berê está ", "ouvindo"],
    lead: "Canal da Associação para ouvir dúvidas, sugestões, elogios, reclamações e denúncias de quem vive, trabalha ou faz parceria com a Berê.",
    foto: "/img/capas/rio-canoa.webp",
    paraQue: {
      titulo: "Para que serve este canal",
      itens: [
        ["Dúvidas e sugestões", "sobre a Associação, os projetos e o que podemos fazer melhor."],
        ["Elogios", "o que está dando certo também precisa ser dito."],
        ["Reclamações", "sobre projetos, atendimento, prazos ou uso dos recursos."],
        ["Denúncias", "de irregularidade, discriminação, assédio, violência ou uso indevido do nome, da imagem ou da cultura do povo Xikrin."],
      ],
    },
    cuidado: {
      titulo: "Como cuidamos da sua mensagem",
      itens: [
        "Você pode falar sem se identificar. Só pedimos nome e contato se você quiser receber resposta.",
        "A mensagem chega direto à Associação e é tratada com sigilo. Não vendemos nem repassamos seus dados.",
        "Ninguém deve sofrer represália por usar este canal.",
      ],
    },
    risco: {
      titulo: "Se há risco agora, não espere pelo formulário",
      texto: "Em perigo imediato, ligue para a Polícia (190). Violência contra a mulher: 180. Violação de direitos humanos: 100. As ligações são gratuitas.",
    },
    outrosCanais: {
      titulo: "Outras formas de falar com a gente",
      email: "E-mail",
      whatsapp: "WhatsApp",
      pessoalmente: "Pessoalmente",
      sede: "Na sede da Associação, em Altamira (PA).",
    },
    form: {
      titulo: "Fale com a Berê",
      intro: "Leva uns minutos. Só a mensagem e o tipo são obrigatórios.",
      tipo: "O que você quer enviar? *",
      escolha: "Escolha uma opção",
      tipos: { duvida: "Dúvida", sugestao: "Sugestão", elogio: "Elogio", reclamacao: "Reclamação", denuncia: "Denúncia" } satisfies Record<Tipo, string>,
      projeto: "Sobre qual projeto? (opcional)",
      geral: "Sobre a Associação em geral",
      naoSei: "Não sei ou outro assunto",
      local: "Aldeia ou cidade (opcional)",
      localAjuda: "Ajuda a Associação a entender onde aconteceu.",
      mensagem: "Sua mensagem",
      mensagemAjuda: "Conte o que aconteceu, quando e com quem, se puder. Evite colocar dados que identifiquem você se quiser ficar anônimo.",
      resposta: "Você quer receber uma resposta?",
      nao: "Não, quero ficar anônimo",
      sim: "Sim, quero ser respondido",
      nome: "Seu nome (opcional)",
      contato: "E-mail ou telefone para a resposta",
      aceite: "Concordo que a Associação use meu nome e contato apenas para me responder.",
      lgpd: ["Veja como tratamos os dados na", "Política de Privacidade", "/privacidade/"],
      botao: "Enviar mensagem",
      enviando: "Enviando…",
      okTitulo: "Recebemos sua mensagem.",
      ok: "Ela chegou à Associação. Obrigado por falar com a Berê.",
      okResposta: "Vamos responder pelo contato que você deixou.",
      outra: "Enviar outra mensagem",
      recusado: "Não foi possível registrar sua mensagem. Confira os campos e tente de novo, ou escreva para",
      incerto: "Não conseguimos confirmar o envio. Para ter certeza de que a Associação recebeu, escreva para",
      desligada: "O formulário ainda está sendo ligado. Por enquanto, escreva para",
      ou: "ou chame no WhatsApp",
      alertaCampos: "Preencha os campos obrigatórios.",
    },
  },
  en: {
    rotulo: "Listening",
    titulo: ["Berê is ", "listening"],
    lead: "The Association’s channel for questions, suggestions, compliments, complaints and reports from anyone who lives, works or partners with Berê.",
    foto: "/img/capas/rio-canoa.webp",
    paraQue: {
      titulo: "What this channel is for",
      itens: [
        ["Questions and suggestions", "about the Association, its projects and what we can do better."],
        ["Compliments", "what is going well deserves to be said too."],
        ["Complaints", "about projects, service, deadlines or how funds are used."],
        ["Reports", "of misconduct, discrimination, harassment, violence or misuse of the Xikrin people’s name, image or culture."],
      ],
    },
    cuidado: {
      titulo: "How we handle your message",
      itens: [
        "You can speak without giving your name. We only ask for a name and contact if you want a reply.",
        "Your message goes straight to the Association and is handled confidentially. We do not sell or pass on your data.",
        "No one should suffer retaliation for using this channel.",
      ],
    },
    risco: {
      titulo: "If there is risk right now, do not wait for the form",
      texto: "In immediate danger, call the Police (190 in Brazil). Violence against women: 180. Human rights violations: 100. Calls are free within Brazil.",
    },
    outrosCanais: {
      titulo: "Other ways to reach us",
      email: "Email",
      whatsapp: "WhatsApp",
      pessoalmente: "In person",
      sede: "At the Association’s headquarters in Altamira, Pará.",
    },
    form: {
      titulo: "Talk to Berê",
      intro: "It takes a few minutes. Only the message and its type are required.",
      tipo: "What would you like to send? *",
      escolha: "Choose an option",
      tipos: { duvida: "Question", sugestao: "Suggestion", elogio: "Compliment", reclamacao: "Complaint", denuncia: "Report" } satisfies Record<Tipo, string>,
      projeto: "About which project? (optional)",
      geral: "About the Association in general",
      naoSei: "I don’t know, or something else",
      local: "Village or city (optional)",
      localAjuda: "Helps the Association understand where it happened.",
      mensagem: "Your message",
      mensagemAjuda: "Tell us what happened, when and with whom, if you can. Avoid details that identify you if you want to stay anonymous.",
      resposta: "Would you like a reply?",
      nao: "No, I want to stay anonymous",
      sim: "Yes, I want a reply",
      nome: "Your name (optional)",
      contato: "Email or phone for the reply",
      aceite: "I agree that the Association may use my name and contact only to reply to me.",
      lgpd: ["See how we handle data in the", "Privacy Policy", "/en/privacy/"],
      botao: "Send message",
      enviando: "Sending…",
      okTitulo: "We received your message.",
      ok: "It reached the Association. Thank you for talking to Berê.",
      okResposta: "We will reply using the contact you left.",
      outra: "Send another message",
      recusado: "We could not register your message. Check the fields and try again, or write to",
      incerto: "We could not confirm that it was sent. To be sure the Association received it, write to",
      desligada: "The form is still being set up. For now, write to",
      ou: "or message us on WhatsApp",
      alertaCampos: "Please fill in the required fields.",
    },
  },
} satisfies Record<Idioma, unknown>;

export const textosEscuta = (lang: Idioma) => ESCUTA[lang];
