/**
 * ASSOCIAÇÃO INDÍGENA BERÊ XIKRIN · Escuta do site (Google Apps Script)
 * -------------------------------------------------------------------------
 * Recebe as mensagens da página Escuta (dúvidas, sugestões, elogios,
 * reclamações e denúncias), grava numa planilha do Google da própria
 * Associação e avisa por e-mail. Gratuito. Mesmo modelo da newsletter.
 *
 * ANONIMATO: o script não grava IP, navegador nem nenhum dado de rede. Nome e
 * contato só são gravados se a pessoa pediu resposta e marcou o consentimento.
 * Use uma planilha EXCLUSIVA da Escuta, compartilhada só com quem vai tratar as
 * mensagens, e não a mesma da newsletter.
 *
 * COMO LIGAR (uma vez só, logado na conta Google da Berê):
 * 1. Crie uma planilha nova, por exemplo "Escuta site Berê (restrita)".
 * 2. Extensões > Apps Script. Apague o que estiver lá e cole este arquivo inteiro.
 * 3. Salve.
 * 4. Implantar > Nova implantação > engrenagem > "App da Web".
 *    - Executar como: Eu.
 *    - Quem tem acesso: Qualquer pessoa.
 *    Implantar e autorizar quando o Google pedir.
 * 5. Copie a URL do App da Web (termina em /exec) e abra no navegador.
 *    Deve aparecer "Escuta Berê online".
 * 6. Mande a URL para a Ousadia, que coloca em ESCUTA_ENDPOINT (lib/site.ts).
 * 7. Confira EMAIL_AVISO abaixo (escuta@berexikrin.org.br). Essa caixa precisa
 *    existir na Hostinger (ou ser um encaminhamento para quem vai ler).
 *
 * Se mudar este código depois: Implantar > Gerenciar implantações > lápis >
 * Versão: "Nova versão". Sem isso a URL continua rodando o código antigo.
 *
 * Esta URL é pública (precisa ser, para o site gravar). Por isso o script só
 * aceita campos curtos e válidos, grava tudo como texto (célula começando com
 * = + - @ viraria fórmula) e limita envios e avisos por hora.
 *
 * Diferente da newsletter, este script RESPONDE ao site com { ok: true } ou
 * { ok: false }. A página só mostra "Recebemos sua mensagem" quando recebe ok.
 */

// E-mail que recebe cada mensagem. Se vazio, as mensagens só ficam na planilha.
var EMAIL_AVISO = "escuta@berexikrin.org.br";

// Máximos por hora. Passou disso, o site mostra erro e indica e-mail e WhatsApp.
var MENSAGENS_POR_HORA = 60;
var AVISOS_POR_HORA = 40;

var COLUNAS = ["data", "tipo", "projeto", "local", "mensagem", "quer_resposta", "nome", "contato", "idioma", "status"];
var TIPOS = ["duvida", "sugestao", "elogio", "reclamacao", "denuncia"];
var ROTULO = { duvida: "Dúvida", sugestao: "Sugestão", elogio: "Elogio", reclamacao: "Reclamação", denuncia: "Denúncia" };

function doPost(e) {
  var lock = LockService.getScriptLock();
  var travado = false;
  try {
    var bruto = e && e.postData ? String(e.postData.contents || "") : "";
    if (!bruto || bruto.length > 8000) return json({ ok: false, erro: "envio inválido" });
    var d = JSON.parse(bruto);

    var tipo = String(d.tipo || "");
    if (TIPOS.indexOf(tipo) === -1) return json({ ok: false, erro: "tipo inválido" });
    var mensagem = texto(d.mensagem, 2000, true);
    if (mensagem.length < 10) return json({ ok: false, erro: "mensagem curta" });

    var quer = d.querResposta === true;
    var nome = "", contato = "";
    if (quer) {
      if (d.consentimento !== true) return json({ ok: false, erro: "sem consentimento" });
      contato = texto(d.contato, 120, false);
      if (!contato) return json({ ok: false, erro: "contato vazio" });
      nome = texto(d.nome, 80, false);
    }
    var projeto = texto(d.projeto, 80, false);
    var local = texto(d.local, 80, false);
    var idioma = d.idioma === "en" ? "en" : "pt";

    if (!dentroDoLimite("mensagens", MENSAGENS_POR_HORA)) return json({ ok: false, erro: "muitas mensagens, tente mais tarde" });

    lock.waitLock(30000);
    travado = true;
    var aba = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    if (aba.getLastRow() === 0) aba.appendRow(COLUNAS);
    aba.appendRow([new Date().toISOString(), tipo, projeto, local, mensagem, quer ? "sim" : "não", nome, contato, idioma, "novo"]);
    lock.releaseLock();
    travado = false;

    if (EMAIL_AVISO && dentroDoLimite("avisos", AVISOS_POR_HORA) && MailApp.getRemainingDailyQuota() > 0) {
      try {
        MailApp.sendEmail({
          to: EMAIL_AVISO,
          subject: "[Escuta] " + ROTULO[tipo] + (projeto ? " · " + projeto : ""),
          body:
            "Nova mensagem pela página Escuta do site da Berê.\n\n" +
            "Tipo: " + ROTULO[tipo] + "\n" +
            "Projeto: " + (projeto || "(não informado)") + "\n" +
            "Aldeia ou cidade: " + (local || "(não informado)") + "\n" +
            "Resposta: " + (quer ? "sim" : "não (anônimo)") + "\n" +
            (quer ? "Nome: " + (nome || "(não informado)") + "\nContato: " + contato + "\n" : "") +
            "\nMensagem:\n" + mensagem,
        });
      } catch (_) {
        // A mensagem já está na planilha. O aviso por e-mail é um extra.
      }
    }
    return json({ ok: true });
  } catch (err) {
    if (travado) { try { lock.releaseLock(); } catch (_) {} }
    return json({ ok: false, erro: "falha ao gravar" });
  }
}

/** Texto seguro para a planilha (sem virar fórmula). `quebras`: mantém quebras de linha. */
function texto(valor, max, quebras) {
  var t = String(valor || "");
  t = quebras ? t.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n") : t.replace(/\s+/g, " ");
  t = t.trim().slice(0, max);
  return /^[=+\-@]/.test(t) ? "'" + t : t;
}

/** Limite por hora, para ninguém encher a planilha com envios automáticos. */
function dentroDoLimite(nome, maximo) {
  var cache = CacheService.getScriptCache();
  var chave = nome + ":" + Utilities.formatDate(new Date(), "America/Belem", "yyyyMMddHH");
  var n = Number(cache.get(chave) || 0);
  if (n >= maximo) return false;
  cache.put(chave, String(n + 1), 3600);
  return true;
}

function json(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function doGet() {
  return ContentService.createTextOutput("Escuta Berê online");
}
