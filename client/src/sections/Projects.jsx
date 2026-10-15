import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GithubIcon } from '../components/BrandIcons.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { EmptyState, ErrorState, SkeletonGrid } from '../components/StateViews.jsx'
import TiltCard from '../components/TiltCard.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'

function ProjectCard({ project }) {
  return (
    <TiltCard className="card h-full overflow-hidden rounded-2xl">
      <div className="relative aspect-[16/10] overflow-hidden bg-surface-2">
        {project.image && (
          <img src={project.image} alt={`${project.title} preview`} loading="lazy" className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        )}
        <span className="chip absolute left-3 top-3 bg-bg/80 backdrop-blur">{project.category}</span>
      </div>
      <div className="relative z-20 flex flex-col gap-3 p-6">
        <h3 className="text-xl font-semibold">{project.title}</h3>
        <p className="text-sm text-muted">{project.summary}</p>
        <ul className="flex flex-wrap gap-2">
          {project.techStack?.map((t) => <li key={t} className="chip">{t}</li>)}
        </ul>
        <div className="mt-2 flex items-center gap-4 text-sm font-medium">
          <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-1 text-accent hover:underline">
            Details <ArrowUpRight size={16} />
          </Link>
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-text">
              <GithubIcon size={16} /> Code
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-text">
              <ExternalLink size={16} /> Live
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  )
}

export default function Projects() {
 const { data, loading, error, refetch } = useFetch((cfg) => portfolioApi.getProjects(undefined, cfg))
  const [category, setCategory] = useState('All')

  const categories = useMemo(() => ['All', ...new Set((data ?? []).map((p) => p.category))], [data])
  const filtered = useMemo(
    () => (data ?? []).filter((p) => category === 'All' || p.category === category),
    [data, category],
  )

  return (
    <section id="projects" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Projects" title="Selected work" description="Full-stack apps, frontends, and APIs I've designed and built." />

        {!loading && !error && data?.length > 0 && (
          <div role="tablist" aria-label="Filter projects by category" className="mb-10 flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`relative rounded-full px-5 py-2 text-sm font-medium transition ${
                  category === c ? 'text-white' : 'border border-border text-muted hover:border-accent hover:text-text'
                }`}
              >
                {category === c && (
                  <motion.span
                    layoutId="project-filter"
                    className="absolute inset-0 -z-10 rounded-full"
                    style={{ backgroundImage: 'linear-gradient(120deg, var(--accent), var(--accent-2))' }}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {c}
              </button>
            ))}
          </div>
        )}

        {loading && <SkeletonGrid count={3} className="h-96" />}
        {error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && filtered.length === 0 && <EmptyState message="No projects in this category yet." />}
        {!loading && !error && filtered.length > 0 && (
          <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  key={project._id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.3 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
