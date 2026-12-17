// src/utils/shareSingleDress.js
import { STORE_PHONE_NUMBER, buildWhatsAppUrl, getSingleDressMessage } from "./whatsapp";

// Link da página atual já filtrado pelo código do vestido (?codigo=F0065),
// para quem receber abrir direto no vestido. Os demais filtros (cor/modelo)
// são removidos para não esconderem o vestido compartilhado.
export const buildDressShareUrl = (code, href = window.location.href) => {
  if (!code) return href;
  const url = new URL(href);
  url.searchParams.delete("cor");
  url.searchParams.delete("modelo");
  url.searchParams.set("codigo", code);
  return url.toString();
};

export const shareSingleDress = (dressName, code) => {
  const message = getSingleDressMessage(dressName, buildDressShareUrl(code), code);
  const whatsappUrl = buildWhatsAppUrl(STORE_PHONE_NUMBER, message);

  window.open(whatsappUrl, "_blank");
};
