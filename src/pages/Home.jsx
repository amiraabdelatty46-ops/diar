import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Stats from '../components/Stats'
import SectionHeading from '../components/SectionHeading'
import PropertyCard from '../components/PropertyCard'
import WhyUs from '../components/WhyUs'
import Neighborhoods from '../components/Neighborhoods'
import Calculator from '../components/Calculator'
import Testimonials from '../components/Testimonials'
import ContactCta from '../components/ContactCta'
import { properties } from '../data/properties'

export default function Home() {
  const featured = properties.filter((p) => p.purpose === 'sale').slice(0, 6)

  return (
    <>
      <Hero />
      <Marquee />
      <Stats />

      <section className="section featured" id="featured">
        <div className="container">
          <SectionHeading
            eyebrow="مختار بعناية"
            title="عقارات مختارة هذا الأسبوع."
            text="ستة عقارات راجعناها بنفسنا، وصورناها، وتأكدنا من أوراقها قبل ما تنزل على الموقع."
            action="شوف كل العقارات"
            actionTo="/properties"
          />
          <div className="cards-grid">
            {featured.map((p, i) => (
              <PropertyCard key={p.id} property={p} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      <WhyUs />
      <Neighborhoods />
      <Calculator />
      <Testimonials />
      <ContactCta />
    </>
  )
}
