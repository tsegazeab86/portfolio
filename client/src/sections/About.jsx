import { Code2, GraduationCap, MapPin, Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { profile } from '../data/profile'

const facts = [
  { icon: MapPin, label: 'Based in', value: profile.location },
  { icon: GraduationCap, label: 'Studying', value: profile.education },
  { icon: Code2, label: 'Focus', value: 'MERN stack' },
]



export default function About() {
  return (
    <section id="about" className="section">
      <div className="container-x">
        <div className="text-left mb-12">
          <SectionHeading eyebrow="About me" title="Developer, student, problem solver" />
        </div>
        
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] items-start text-left">
          {/* Left Column: Bio & Interests */}
          <Reveal direction="left" className="flex flex-col gap-5 text-lg leading-relaxed text-muted text-left">
            {profile.bio.map((p) => (
              <p key={p.slice(0, 24)} className="text-left">{p}</p>
            ))}
            <div className="text-left pt-2">
              <h3 className="mb-3 flex items-center justify-start gap-2 text-base font-semibold text-text">
                <Sparkles size={18} className="text-accent" /> Development interests
              </h3>
              <ul className="flex flex-wrap justify-start gap-2">
                {profile.interests.map((i) => (
                  <li key={i} className="chip-custom">{i}</li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right Column: Facts Cards */}
          <Reveal direction="right" className="grid gap-4 text-left">
            {facts.map(({ icon: Icon, label, value }) => (
              <div 
                key={label} 
                className="card-3d flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-accent text-left"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent">
                  <Icon size={22} />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted text-left">{label}</p>
                  <p className="font-semibold text-text text-left">{value}</p>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}