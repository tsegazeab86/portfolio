import { motion } from 'framer-motion'
import { Database, Layout, Server, Wrench } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { EmptyState, ErrorState, SkeletonGrid } from '../components/StateViews.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'

const icons = { Frontend: Layout, Backend: Server, Database, Tools: Wrench }

export default function Skills() {
  const { data, loading, error, refetch } = useFetch(portfolioApi.getSkills)

  return (
    <section id="skills" className="section bg-surface-2/40">
      <div className="container-x">
        <SectionHeading eyebrow="Skills" title="Technologies I work with" description="Frontend, backend, databases, and the tools I use every day." />
        {loading && <SkeletonGrid count={4} className="h-72" />}
        {error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && !data?.length && <EmptyState message="Skills will appear here once added." />}
        {!loading && !error && data?.length > 0 && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.map((group, gi) => {
              const Icon = icons[group.category] ?? Wrench
              return (
                <Reveal key={group.category} delay={gi * 0.08} className="card p-6 transition hover:border-accent">
                  <div className="mb-5 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/15 text-accent"><Icon size={20} /></span>
                    <h3 className="text-lg font-semibold">{group.category}</h3>
                  </div>
                  <ul className="flex flex-col gap-4">
                    {group.skills.map((skill) => (
                      <li key={skill._id}>
                        <div className="mb-1.5 flex justify-between text-sm">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-muted">{skill.level}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuenow={skill.level} aria-valuemin={0} aria-valuemax={100} aria-label={skill.name}>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundImage: 'linear-gradient(90deg, var(--accent), var(--accent-2))' }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
