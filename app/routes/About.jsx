import { seo } from '../lib/seo'
import { site } from '../data/site'

export const meta = () =>
  seo({ title: 'Our Story', description: `The story behind ${site.name}, art by ${site.artist}.`, path: '/about' })

export default function About() {
  return (
    <section className="prose">
      <h1>Our Story</h1>
      <p>TODO: Radhika's story goes here.</p>
    </section>
  )
}
