import { Check } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import TiltCard from '../components/TiltCard.jsx'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="section bg-surface-2/40">
      <div className="container-x">
        <SectionHeading eyebrow="Services" title="How I can help" />
        <div className="grid gap-6 md:grid-cols-3">
          {services.map(({ icon: Icon, title, description, points }, i) => (
            <Reveal key={title} delay={i * 0.1}>
              <TiltCard className="card h-full rounded-2xl p-7">
                <div className="relative z-20">
                  <span className="mb-5 grid h-14 w-14 place-items-center rounded-2xl text-white" style={{ backgroundImage: 'linear-gradient(120deg, var(--accent), var(--accent-2))' }}>
                    <Icon size={26} />
                  </span>
                  <h3 className="mb-2 text-xl font-semibold">{title}</h3>
                  <p className="mb-5 text-sm text-muted">{description}</p>
                  <ul className="flex flex-col gap-2 text-sm">
                    {points.map((p) => <li key={p} className="flex items-center gap-2"><Check size={16} className="text-accent" /> {p}</li>)}
                  </ul>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
