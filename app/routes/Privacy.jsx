import Legal from './Legal'
import { seo } from '../lib/seo'

export const meta = () =>
  seo({
    title: 'Privacy',
    path: '/privacy',
    description: 'How the Tinted Canvas website handles your information: no accounts, no cookies, no tracking. Enquiries go straight to Radhika on WhatsApp or Instagram.',
  })

export default function Privacy() {
  return (
    <Legal eyebrow="your privacy" title="Privacy" updated="24 December 2026">
      <p className="legal-lead">
        In short: this website does not store your details, does not use cookies and does not track you.
        When you enquire, your message goes straight to Radhika on WhatsApp or Instagram.
      </p>

      <h2>Who we are</h2>
      <p>
        Tinted Canvas is the studio of Radhika Vaishnav, an artist in India who makes handicraft and art work to order.
        For anything about your information, message her on WhatsApp at{' '}
        <a href="https://wa.me/918320788095" target="_blank" rel="noopener">+91 83207 88095</a> or on Instagram at{' '}
        <a href="https://www.instagram.com/the_tinted_canvas/" target="_blank" rel="noopener">@the_tinted_canvas</a>.
      </p>

      <h2>What this website collects</h2>
      <ul>
        <li>No account or sign-in, so no passwords or profiles.</li>
        <li>No cookies, no analytics, no advertising and no tracking scripts.</li>
        <li>Fonts and images are served from this website itself, not from other companies.</li>
      </ul>

      <h2>The enquiry form</h2>
      <p>
        What you type in the form (your name, city, the piece and your message) stays in your browser.
        When you press <b>Send on WhatsApp</b>, WhatsApp opens with your message filled in. Nothing is sent until you
        press send in WhatsApp yourself. The same applies to the Enquire on WhatsApp buttons and to Instagram messages.
        After that, your conversation is with Radhika on WhatsApp or Instagram, under their own privacy policies.
      </p>

      <h2>Try at home</h2>
      <p>
        The photo of your wall is used only on your own phone or computer to show the piece in your room.
        It is never uploaded or saved by this website.
      </p>

      <h2>How Radhika uses your enquiry</h2>
      <p>
        Your messages and any delivery details you share are used only to reply to you, give you a price and timeline,
        make your piece and deliver it. Your address is shared only with the courier who delivers your order.
        Your details are never sold or used for advertising.
      </p>

      <h2>Hosting</h2>
      <p>
        This website is hosted on GitHub Pages. Like any web host, GitHub may record technical details of visits, such as
        your IP address, for security and to keep the service running. See the{' '}
        <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" target="_blank" rel="noopener">GitHub privacy statement</a>.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask Radhika at any time what details she has from your enquiry or order, or ask her to delete them,
        by messaging her on WhatsApp or Instagram.
      </p>

      <h2>Changes</h2>
      <p>If this page changes, the date at the top will change too.</p>
    </Legal>
  )
}
