
import { Link, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  FolderCode,
} from 'lucide-react'
import { getProjectBySlug } from '../data/projectsData.js'

function GithubMark() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.31-3.76-1.31-.51-1.29-1.24-1.63-1.24-1.63-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.16-3-.12-.28-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.56 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.68.12 2.96.72.78 1.15 1.78 1.15 3.01 0 4.29-2.61 5.23-5.1 5.51.4.35.76 1.03.76 2.08v3.09c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
    </svg>
  )
}

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) {
    return (
      <section className="min-h-[70vh] bg-[#09090f] px-5 py-32 text-center text-white">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <p className="mt-3 text-zinc-400">
          This project may have been moved or does not exist.
        </p>
        <Link
          to="/#projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-3 text-sm font-semibold"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>
      </section>
    )
  }

  return (
    <main className="min-h-screen bg-[#09090f] px-4 pb-20 pt-32 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link
          to="/#projects"
          className="inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft size={16} />
          Back to projects
        </Link>

        <div className="mt-8 flex flex-wrap items-center gap-3 text-xs text-violet-300">
          <FolderCode size={15} />
          {project.category}
          <span className="text-zinc-600">/</span>
          {project.year}
        </div>

        <h1 className="mt-4 max-w-4xl text-3xl font-bold tracking-tight sm:text-5xl">
          {project.title}
        </h1>

        <p className="mt-5 max-w-3xl text-base leading-8 text-zinc-400 sm:text-lg">
          {project.description}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-medium transition hover:bg-white/10"
            >
              <GithubMark />
              GitHub
              <ArrowUpRight size={15} />
            </a>
          )}

          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-sm font-semibold transition hover:bg-violet-400"
            >
              Live demo
              <ExternalLink size={15} />
            </a>
          )}
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#11111a]">
          <img
            src={project.image}
            alt={`${project.title} preview`}
            className="max-h-[560px] min-h-56 w-full object-cover object-top"
          />
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-[1fr_280px]">
          <section>
            <h2 className="text-xl font-semibold">Project overview</h2>
            <p className="mt-4 text-sm leading-8 text-zinc-400">
              {project.description}
            </p>

            <h2 className="mt-9 text-xl font-semibold">Key features</h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li key={feature} className="flex gap-3 text-sm text-zinc-300">
                  <CheckCircle2
                    size={18}
                    className="mt-0.5 shrink-0 text-violet-300"
                  />
                  {feature}
                </li>
              ))}
            </ul>
          </section>

          <aside className="h-fit rounded-2xl border border-white/10 bg-white/[0.025] p-5">
            <h2 className="font-semibold">Technologies</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </main>
  )
}
