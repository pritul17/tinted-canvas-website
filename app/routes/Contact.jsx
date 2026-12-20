import { useState } from 'react'
import { seo } from '../lib/seo'
import { site } from '../data/site'
import { whatsappLink } from '../lib/whatsapp'

// Netlify Forms: Netlify finds this form in the built HTML and stores submissions
// (and can email them to her). No server or database needed.
// "bot-field" is a hidden honeypot: real people never fill it, spam bots do.
export const meta = () =>
  seo({ title: 'Contact', description: `Enquiries and custom orders for ${site.name}.`, path: '/contact' })

export default function Contact() {
  const [status, setStatus] = useState('idle')

  async function handleSubmit(e) {
    e.preventDefault()
    setStatus('sending')
    const body = new URLSearchParams(new FormData(e.target)).toString()
    try {
      const res = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body,
      })
      setStatus(res.ok ? 'sent' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <section className="prose">
      <h1>Contact</h1>
      <p>
        Fastest reply: <a href={whatsappLink("Hi Radhika! I have a question about Tinted Canvas.")} target="_blank" rel="noopener">message on WhatsApp</a>.
        Or send an enquiry below.
      </p>

      {status === 'sent' ? (
        <p role="status">Thank you! Radhika will get back to you soon.</p>
      ) : (
        <form name="enquiry" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={handleSubmit}>
          <input type="hidden" name="form-name" value="enquiry" />
          <p hidden><label>Don't fill this in: <input name="bot-field" /></label></p>
          <label>Name <input name="name" required autoComplete="name" /></label>
          <label>Phone / WhatsApp <input name="phone" type="tel" required autoComplete="tel" inputMode="tel" /></label>
          <label>Email (optional) <input name="email" type="email" autoComplete="email" /></label>
          <label>City / PIN code <input name="location" autoComplete="postal-code" /></label>
          <label>Message <textarea name="message" rows="5" required /></label>
          <button className="button" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending…' : 'Send enquiry'}
          </button>
          {status === 'error' && <p role="alert">Something went wrong. Please try WhatsApp instead.</p>}
        </form>
      )}
    </section>
  )
}
