import { ArrowLeft, ExternalLink } from 'lucide-react'
import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { GithubIcon } from '../components/BrandIcons.jsx'
import PageTransition from '../components/PageTransition.jsx'
import { ErrorState } from '../components/StateViews.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { data: project, loading, error, refetch } = useFetch((cfg) => portfolioApi.getProject(slug, cfg), [slug])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  useEffect(() => {
    if (project) document.title = `${project.title} | Tsega Zeab`
    return () => {
      document.title = 'Tsega Zeab | Full-Stack Web Developer'
    }
  }, [project])

  return (
    <PageTransition>
      <section className="section pt-32">
        <div className="container-x max-w-4xl">
          <Link to="/#projects" className="mb-8 inline-flex items-center gap-2 text-sm text-muted hover:text-text">
            <ArrowLeft size={16} /> Back to projects
          </Link>

          {loading && (
            <div className="flex flex-col gap-4" role="status" aria-label="Loading project">
              <div className="h-10 w-2/3 animate-pulse rounded-xl bg-surface-2" />
              <div className="aspect-[16/9] animate-pulse rounded-2xl bg-surface-2" />
            </div>
          )}
          {error && <ErrorState message={error} onRetry={error === 'Project not found.' ? undefined : refetch} />}

          {project && (
            <article className="flex flex-col gap-6">
              <div>
                <span className="chip mb-3">{project.category}</span>
                <h1 className="text-3xl font-bold sm:text-5xl">{project.title}</h1>
                <p className="mt-3 text-lg text-muted">{project.summary}</p>
              </div>
              {project.image && (
                <img src={project.image} alt={`${project.title} preview`} className="card aspect-[16/9] w-full object-cover" />
              )}
              {project.description && <p className="leading-relaxed text-muted">{project.description}</p>}
              <div>
                <h2 className="mb-3 text-lg font-semibold">Tech stack</h2>
                <ul className="flex flex-wrap gap-2">
                  {project.techStack?.map((t) => <li key={t} className="chip">{t}</li>)}
                </ul>
              </div>
              <div className="flex flex-wrap gap-3">
                {project.githubUrl && (
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="btn-ghost"><GithubIcon size={16} /> Source code</a>
                )}
                {project.liveUrl && (
                  <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn-primary"><ExternalLink size={16} /> Live demo</a>
                )}
              </div>
            </article>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
