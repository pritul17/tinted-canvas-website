import Seo from '../components/Seo'
import { site } from '../data/site'

export default function About() {
  return (
    <section className="prose">
      <Seo title="Our Story" description={`The story behind ${site.name}, art by ${site.artist}.`} path="/about" />
      <h1>Our Story</h1>
      <p>TODO: Radhika's story goes here.</p>
    </section>
  )
}
