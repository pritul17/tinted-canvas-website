import { site } from '../data/site'

// Builds a wa.me link that opens WhatsApp with the message already typed.
export const waLink = (text) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`

// Message used when someone enquires about one piece from the website.
export const pieceMessage = (p, catName) =>
  [
    'Hi Radhika! 👋',
    '*New enquiry from the Tinted Canvas website*',
    '',
    `*Piece:* ${p.name} (${catName})`,
    `*Link:* ${site.url}/shop?p=${p.slug}`,
    '',
    'Could you share the price, size options and timeline? Thank you!',
  ].join('\n')
