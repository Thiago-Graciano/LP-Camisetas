/** Link do WhatsApp com a mensagem já preenchida. Sem back-end: o pedido chega direto no celular do cliente. */
export const whatsappLink = (phone: string, text: string) =>
  `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
