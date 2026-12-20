import { site } from '../data/site'
import { formatPrice } from '../data/products'

// Builds a wa.me link that opens WhatsApp with the message already typed.
export function whatsappLink(message) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export function productOrderLink(product, pageUrl) {
  const lines = [
    `Hi Radhika! I'd like to order:`,
    ``,
    `*${product.name}*`,
    `Price: ${formatPrice(product.price)}`,
    pageUrl ? `Link: ${pageUrl}` : null,
    ``,
    `Delivery PIN code: `,
  ].filter((l) => l !== null)
  return whatsappLink(lines.join('\n'))
}
