import { CheckCircle2 } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { EmptyState, ErrorState, SkeletonGrid } from '../components/StateViews.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'
import Timeline from './Timeline.jsx'

export default function Experience() {
  const { data, loading, error, refetch } = useFetch(portfolioApi.getExperience)

  return (
    <section id="experience" className="section bg-surface-2/40">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" title="Professional & project experience" />
        {loading && <SkeletonGrid count={2} className="h-40" />}
        {error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && !data?.length && <EmptyState message="Experience will appear here once added." />}
        {!loading && !error && data?.length > 0 && (
          <Timeline
            items={data}
            render={(item) => (
              <>
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-lg font-semibold">{item.role}</h3>
                    <p className="text-accent">{item.organization}</p>
                  </div>
                  <span className="chip">{item.type}</span>
                </div>
                {item.description && <p className="mt-3 text-sm text-muted">{item.description}</p>}
                {item.highlights?.length > 0 && (
                  <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-2"><CheckCircle2 size={16} className="mt-0.5 shrink-0 text-accent" /> {h}</li>
                    ))}
                  </ul>
                )}
              </>
            )}
          />
        )}
      </div>
    </section>
  )
}
