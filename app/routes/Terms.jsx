import Legal from './Legal'
import { seo } from '../lib/seo'

export const meta = () =>
  seo({
    title: 'Terms',
    path: '/terms',
    description: 'How ordering a handmade piece from Tinted Canvas works: made to order, prices on enquiry, delivery across India, and the use of this website.',
  })

export default function Terms() {
  return (
    <Legal eyebrow="good to know" title="Terms" updated="24 December 2026">
      <p className="legal-lead">
        These terms explain how ordering a handmade piece from Tinted Canvas works and how this website may be used.
        By enquiring or ordering, you agree to them.
      </p>

      <h2>Made to order, by hand</h2>
      <p>
        Every piece is made by Radhika Vaishnav after you order it. The photos on this website show pieces she has made before.
        Because each piece is made by hand, yours will be unique: small differences in colour, mirrors, stones, beads and size
        from the photos are part of handmade work and are not defects.
      </p>

      <h2>Prices and confirming an order</h2>
      <p>
        Prices are on enquiry. Radhika confirms the price, size, colours, timeline and delivery for your piece on WhatsApp
        or Instagram. Your order is confirmed once you both agree to those details, including how and when payment is made.
      </p>

      <h2>Try at home</h2>
      <p>
        The Try at home preview is a guide to help you imagine a piece on your wall. Real size, colour and placement can differ
        from the preview.
      </p>

      <h2>Delivery</h2>
      <p>
        Pieces are delivered within India only. Timelines are estimates agreed with you and can change, for example during
        festival seasons or courier delays. Radhika will keep you updated on WhatsApp.
      </p>

      <h2>Changes, cancellations and returns</h2>
      <p>
        Because each piece is made specially for you, changes, cancellations and returns are agreed with Radhika before work
        on your piece starts. If your piece arrives damaged, message her on WhatsApp with photos as soon as you receive it.
      </p>

      <h2>Designs, photos and text</h2>
      <p>
        The designs, artworks, photos and text on this website belong to Radhika Vaishnav (Tinted Canvas).
        Please do not copy, reproduce or sell them without her written permission. You are welcome to share links to this website.
      </p>

      <h2>This website</h2>
      <p>
        This website is a showcase of Radhika's work. Its content is shared in good faith and may change without notice.
        These terms are governed by the laws of India.
      </p>

      <h2>Questions</h2>
      <p>
        Message Radhika on WhatsApp at <a href="https://wa.me/918320788095" target="_blank" rel="noopener">+91 83207 88095</a> or
        on Instagram at <a href="https://www.instagram.com/the_tinted_canvas/" target="_blank" rel="noopener">@the_tinted_canvas</a>.
      </p>
    </Legal>
  )
}
