import { Award } from 'lucide-react'
import SectionHeading from '../components/SectionHeading.jsx'
import { EmptyState, ErrorState, SkeletonGrid } from '../components/StateViews.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'
import Timeline from './Timeline.jsx'

export default function Education() {
  const { data, loading, error, refetch } = useFetch(portfolioApi.getEducation)

  return (
    <section id="education" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Education" title="Learning journey" description="Computer Science studies and hands-on training." />
        {loading && <SkeletonGrid count={2} className="h-40" />}
        {error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && !data?.length && <EmptyState message="Education will appear here once added." />}
        {!loading && !error && data?.length > 0 && (
          <Timeline
            items={data}
            render={(item) => (
              <>
                <h3 className="text-lg font-semibold">
                  {item.credential}{item.field ? `, ${item.field}` : ''}
                </h3>
                <p className="text-accent">{item.institution}</p>
                {item.description && <p className="mt-3 text-sm text-muted">{item.description}</p>}
                {item.achievements?.length > 0 && (
                  <ul className="mt-3 flex flex-col gap-1.5 text-sm text-muted">
                    {item.achievements.map((a) => (
                      <li key={a} className="flex gap-2"><Award size={16} className="mt-0.5 shrink-0 text-accent" /> {a}</li>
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
