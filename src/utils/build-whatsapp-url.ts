// Sem número configurado, o WhatsApp pede para escolher o contato.
export function buildWhatsappUrl(message: string, number = "") {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}
