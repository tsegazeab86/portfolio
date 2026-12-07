
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  FolderCode,
  Sparkles,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { projects } from '../data/projectsData.js'

const filters = ['All', 'Frontend', 'Full-Stack']

function GithubMark({ size = 17 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"
      />
    </svg>
  )
}

function ProjectImage({ src, title }) {
  const [imageSrc, setImageSrc] = useState(src)

  return (
    <div className="group/image relative aspect-[16/10] overflow-hidden bg-[#151520]">
      <img
        src={imageSrc}
        alt={`${title} project interface preview`}
        loading="lazy"
        onError={() =>
          setImageSrc(
            'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=85',
          )
        }
        className="h-full w-full object-cover object-top transition duration-700 group-hover/image:scale-[1.045]"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b12]/70 via-transparent to-black/5" />

      <span className="absolute bottom-3 left-3 rounded-lg border border-white/15 bg-black/50 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-white/90 backdrop-blur-md">
        Project preview
      </span>
    </div>
  )
}

function ProjectCard({ project, index }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: index * 0.055 }}
      className="group overflow-hidden rounded-2xl border border-white/[0.09] bg-[#101018] transition duration-300 hover:-translate-y-1 hover:border-violet-400/40 hover:shadow-xl hover:shadow-violet-950/20"
    >
      <div className="relative">
        <Link
          to={`/projects/${project.slug}`}
          aria-label={`View ${project.title} details`}
          className="block"
        >
          <ProjectImage src={project.image} title={project.title} />
        </Link>

        {project.featured && (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-lg border border-violet-300/20 bg-[#171126]/90 px-2.5 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-violet-200 backdrop-blur">
            <Sparkles size={11} />
            Featured
          </span>
        )}
      </div>

      <div className="p-4 sm:p-[18px]">
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-violet-300">
            {project.category}
          </span>
          <span className="text-xs text-zinc-500">{project.year}</span>
        </div>

        <Link
          to={`/projects/${project.slug}`}
          className="inline-flex items-start gap-2 text-[17px] font-semibold leading-snug tracking-tight text-white transition hover:text-violet-200"
        >
          {project.title}
          <ArrowUpRight
            size={16}
            className="mt-0.5 shrink-0 text-zinc-500 transition group-hover:text-violet-300"
          />
        </Link>

        <p className="mt-2.5 min-h-[60px] text-[13px] leading-[1.75] text-zinc-400">
          {project.summary}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.08] bg-white/[0.035] px-2 py-1 text-[10px] font-medium text-zinc-300"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-md px-1.5 py-1 text-[10px] text-zinc-500">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/[0.08] pt-3.5">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 text-xs font-semibold text-white transition hover:text-violet-300"
          >
            Case study
            <ArrowRight size={14} />
          </Link>

          <div className="flex items-center gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`GitHub profile or repository for ${project.title}`}
                title="GitHub"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition hover:border-white/25 hover:bg-white/10 hover:text-white"
              >
                <GithubMark />
              </a>
            )}

            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open live demo of ${project.title}`}
                title="Live demo"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-violet-200"
              >
                <ExternalLink size={15} />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  )
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [showAll, setShowAll] = useState(false)

  const filteredProjects = useMemo(() => {
    const matching =
      activeFilter === 'All'
        ? projects
        : projects.filter(
            (project) => project.category === activeFilter,
          )

    return showAll ? matching : matching.slice(0, 6)
  }, [activeFilter, showAll])

  return (
    <section
      id="projects"
      className="relative scroll-mt-28 overflow-hidden bg-[#09090f] px-4 py-20 sm:px-6 sm:py-24 lg:py-28"
    >
      <div className="pointer-events-none absolute left-1/2 top-28 h-72 w-72 -translate-x-1/2 rounded-full bg-violet-600/[0.09] blur-[120px]" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mb-9 flex flex-col gap-5 sm:mb-11 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/[0.07] px-3 py-1.5 text-xs font-medium text-violet-200">
              <FolderCode size={14} />
              Selected work
            </div>

            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[46px]">
              Projects that turn
              <span className="block bg-gradient-to-r from-violet-300 via-fuchsia-300 to-indigo-300 bg-clip-text text-transparent">
                ideas into products.
              </span>
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-zinc-400 sm:text-[15px]">
              A selection of web applications and interface projects
              focused on thoughtful design, useful features and
              responsive user experiences.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => {
                  setActiveFilter(filter)
                  setShowAll(false)
                }}
                className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all duration-200 ${
                  activeFilter === filter
                    ? 'border-violet-400/40 bg-violet-500/15 text-violet-200'
                    : 'border-white/10 bg-white/[0.025] text-zinc-400 hover:border-white/20 hover:text-white'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </motion.div>
        </AnimatePresence>

        {filteredProjects.length === 0 && (
          <div className="rounded-2xl border border-white/10 p-10 text-center text-sm text-zinc-400">
            No projects found in this category yet.
          </div>
        )}

        {projects.filter(
          (project) =>
            activeFilter === 'All' ||
            project.category === activeFilter,
        ).length > 6 && (
          <div className="mt-9 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((current) => !current)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.035] px-5 py-3 text-sm font-medium text-white transition hover:border-violet-400/40 hover:bg-violet-500/10"
            >
              {showAll ? 'Show fewer projects' : 'Explore all projects'}
              <ArrowRight
                size={16}
                className={showAll ? 'rotate-180' : ''}
              />
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
