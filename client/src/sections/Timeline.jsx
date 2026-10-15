import { Calendar, MapPin } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'

const fmt = (d) => new Date(d).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })

function dateRange(item) {
  return `${fmt(item.startDate)} — ${item.current || !item.endDate ? 'Present' : fmt(item.endDate)}`
}

export default function Timeline({ items, render }) {
  return (
    <ol className="relative mx-auto max-w-3xl border-l border-border pl-8">
      {items.map((item, i) => (
        <Reveal as="li" key={item._id} delay={i * 0.08} direction="left" className="relative mb-10 last:mb-0">
          <span
            aria-hidden="true"
            className="absolute -left-[41px] top-6 h-4 w-4 rounded-full border-4 border-bg"
            style={{ backgroundImage: 'linear-gradient(120deg, var(--accent), var(--accent-2))' }}
          />
          <div className="card p-6 transition hover:-translate-y-1 hover:border-accent">
            {render(item)}
            <div className="mt-4 flex flex-wrap gap-4 text-xs text-muted">
              <span className="inline-flex items-center gap-1.5"><Calendar size={14} /> {dateRange(item)}</span>
              {item.location && <span className="inline-flex items-center gap-1.5"><MapPin size={14} /> {item.location}</span>}
            </div>
          </div>
        </Reveal>
      ))}
    </ol>
  )
}
