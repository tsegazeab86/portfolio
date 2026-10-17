import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ExternalLink, FolderGit2, Sparkles, Eye, ChevronDown, ChevronUp } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { GithubIcon } from '../components/BrandIcons.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { EmptyState, ErrorState, SkeletonGrid } from '../components/StateViews.jsx'
import TiltCard from '../components/TiltCard.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'

const MAX_TECH = 4
const INITIAL_SHOW_COUNT = 3

// Fallback project classification dataset
const defaultProjects = [
  {
    _id: '1',
    slug: 'aeropulse-weather-dashboard',
    title: 'AeroPulse Weather Dashboard',
    category: 'Frontend',
    summary: 'Real-time weather analytics dashboard consuming global weather APIs with interactive charting, location search, and dynamic responsive themes.',
    techStack: ['React.js', 'Tailwind CSS', 'OpenWeather API', 'Vite'],
    liveUrl: 'https://aeropulse.vercel.app',
    githubUrl: 'https://github.com/username/aeropulse-weather',
    image: '/images/aeropulse.png'
  },
  {
    _id: '2',
    slug: 'netflix-clone',
    title: 'Netflix Web Application',
    category: 'Frontend',
    summary: 'Streaming platform clone utilizing TMDB REST APIs for movie trailer fetching, interactive slider components, and dynamic video playback interfaces.',
    techStack: ['React.js', 'TMDB API', 'Tailwind CSS', 'Vercel'],
    liveUrl: 'https://netflix-clone.vercel.app',
    githubUrl: 'https://github.com/username/netflix-clone',
    image: '/images/netflix.png'
  },
  {
    _id: '3',
    slug: 'evangadi-forum',
    title: 'Evangadi Discussion Forum',
    category: 'Backend',
    summary: 'Community discussion forum backend service with user authentication, question/answer thread handling, and relational cloud database schema.',
    techStack: ['Node.js', 'Express.js', 'MySQL', 'JWT', 'Render'],
    liveUrl: 'https://evangadi-forum.render.com',
    githubUrl: 'https://github.com/username/evangadi-forum',
    image: '/images/forum.png'
  },
  {
    _id: '4',
    slug: 'amazon-clone',
    title: 'Amazon E-Commerce Clone',
    category: 'Backend',
    summary: 'Backend e-commerce services and APIs featuring Stripe payment processing, user authentication, cart state management, and Firestore transaction logs.',
    techStack: ['Node.js', 'Express.js', 'Stripe API', 'Firebase', 'Render'],
    liveUrl: 'https://amazon-clone.vercel.app',
    githubUrl: 'https://github.com/username/amazon-clone',
    image: '/images/amazon.png'
  },
  {
    _id: '5',
    slug: 'inventory-management-system',
    title: 'Inventory Management System',
    category: 'Backend',
    summary: 'Backend inventory control pipeline and database architecture managing stock tracking, category management, sales analytics, and transactional data logging.',
    techStack: ['PHP', 'MySQL', 'REST API', 'XAMPP'],
    liveUrl: 'https://inventory.example.com',
    githubUrl: 'https://github.com/username/inventory-management',
    image: '/images/inventory.png'
  },
  {
    _id: '6',
    slug: 'academic-advising-system',
    title: 'Academic Advising System',
    category: 'Full-Stack',
    summary: 'University advising management portal supporting Student, Advisor, Registrar, and Admin workflows with role-based routing and query processing.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
    liveUrl: 'https://advising.injibara.edu.et',
    githubUrl: 'https://github.com/username/academic-advising',
    image: '/images/advising.png'
  },
  {
    _id: '7',
    slug: 'house-renting-system',
    title: 'House Renting & Tenant System',
    category: 'Full-Stack',
    summary: 'Full-stack property rental platform featuring landlord and tenant analytics dashboards, role authorization, and property booking pipelines.',
    techStack: ['PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
    liveUrl: 'https://houserent.example.com',
    githubUrl: 'https://github.com/username/house-renting',
    image: '/images/houserent.png'
  }
]

function resolveImage(src) {
  if (!src || typeof src !== 'string') return null
  const value = src.trim()
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('/')) {
    return value
  }
  return `/${value}`
}

function ProjectImage({ src, title, liveUrl }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const url = resolveImage(src)
  const showImage = url && !failed

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900 group/img cursor-pointer">
      {showImage ? (
        <>
          {!loaded && <div className="absolute inset-0 animate-pulse bg-slate-800" />}
          <img
            src={url}
            alt={`${title} preview`}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover/img:scale-110 ${
              loaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </>
      ) : (
        <div
          className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-white"
          style={{
            backgroundImage:
              'linear-gradient(135deg, rgba(6,182,212,0.8), rgba(99,102,241,0.8) 55%, rgba(217,70,239,0.8))',
          }}
        >
          <FolderGit2 size={36} strokeWidth={1.5} />
          <span className="px-6 text-center text-sm font-semibold tracking-wide">{title}</span>
        </div>
      )}

      {/* Atmospheric Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent opacity-60 group-hover/img:opacity-85 transition-opacity duration-300" />

      {/* HOVER ACTION: SEE LIVE DEMO OVERLAY BUTTON */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-all duration-300 backdrop-blur-[3px] bg-slate-950/50">
        {liveUrl ? (
          <a
            href={liveUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl font-mono text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 shadow-xl shadow-cyan-500/25 hover:scale-105 transition-transform"
          >
            <Eye size={16} />
            <span>See Live Demo</span>
            <ExternalLink size={14} />
          </a>
        ) : (
          <div className="px-4 py-2 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-300 font-mono text-xs">
            Internal Application
          </div>
        )}
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  const tech = project.techStack ?? []
  const visibleTech = tech.slice(0, MAX_TECH)
  const extra = tech.length - visibleTech.length

  return (
    <TiltCard className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-[#0c101d]/80 backdrop-blur-xl shadow-xl hover:border-cyan-500/50 transition-all duration-300 hover:-translate-y-1.5">
      <div className="relative">
        <ProjectImage src={project.image} title={project.title} liveUrl={project.liveUrl} />
        {project.category && (
          <span className="absolute left-3.5 top-3.5 z-10 font-mono text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-xl bg-slate-950/85 border border-slate-700/80 text-cyan-400 backdrop-blur-md shadow-lg">
            {project.category}
          </span>
        )}
      </div>

      <div className="relative z-20 flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-lg font-extrabold text-slate-900 dark:text-slate-100 leading-snug group-hover:text-cyan-500 dark:group-hover:text-cyan-400 transition-colors">
            {project.title}
          </h3>
          <p className="line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
            {project.summary}
          </p>
        </div>

        {tech.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 pt-1">
            {visibleTech.map((t) => (
              <li
                key={t}
                className="px-2.5 py-1 rounded-xl text-[10px] font-mono font-semibold bg-slate-100 dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
              >
                {t}
              </li>
            ))}
            {extra > 0 && (
              <li className="px-2.5 py-1 rounded-xl text-[10px] font-mono font-semibold bg-cyan-500/10 border border-cyan-500/20 text-cyan-500">
                +{extra}
              </li>
            )}
          </ul>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800/80 pt-4">
          <Link
            to={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold font-mono text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 transition-all hover:gap-2"
          >
            <span>View Details</span>
            <ArrowUpRight size={15} />
          </Link>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} source code`}
                className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-cyan-500/50 hover:text-cyan-500 hover:bg-cyan-500/10 transition-all"
              >
                <GithubIcon size={16} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} live demo`}
                className="grid h-9 w-9 place-items-center rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:border-cyan-500/50 hover:text-cyan-500 hover:bg-cyan-500/10 transition-all"
              >
                <ExternalLink size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </TiltCard>
  )
}

export default function Projects() {
  const { data, loading, error, refetch } = useFetch((cfg) =>
    portfolioApi.getProjects(undefined, cfg),
  )
  const [category, setCategory] = useState('All')
  const [showAll, setShowAll] = useState(false)

  // Standardize project categories from API or default dataset
  const rawProjects = (data && data.length > 0) ? data : defaultProjects
  
  const projects = useMemo(() => {
    return rawProjects.map((p) => {
      let cat = p.category ? p.category.trim() : ''
      const lowerTitle = p.title.toLowerCase()

      if (
        lowerTitle.includes('evangadi') ||
        lowerTitle.includes('amazon') ||
        lowerTitle.includes('inventory')
      ) {
        cat = 'Backend'
      } else if (
        lowerTitle.includes('aeropulse') ||
        lowerTitle.includes('netflix') ||
        lowerTitle.includes('weather')
      ) {
        cat = 'Frontend'
      } else if (
        lowerTitle.includes('advising') ||
        lowerTitle.includes('renting') ||
        lowerTitle.includes('house')
      ) {
        cat = 'Full-Stack'
      } else if (!cat) {
        cat = 'Backend'
      }

      return { ...p, category: cat }
    })
  }, [rawProjects])

  const categories = useMemo(
    () => ['All', 'Frontend', 'Backend', 'Full-Stack'],
    [],
  )

  const counts = useMemo(() => {
    const map = { All: projects.length, Frontend: 0, Backend: 0, 'Full-Stack': 0 }
    projects.forEach((p) => {
      if (map[p.category] !== undefined) {
        map[p.category] += 1
      } else {
        map[p.category] = 1
      }
    })
    return map
  }, [projects])

  const filtered = useMemo(
    () => projects.filter((p) => category === 'All' || p.category === category),
    [projects, category],
  )

  const displayedProjects = showAll ? filtered : filtered.slice(0, INITIAL_SHOW_COUNT)

  return (
    <section id="projects" className="relative py-24 bg-slate-50 dark:bg-[#070a12] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden">
      
      {/* Background Ambient Lights */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-10 -left-20 w-96 h-96 bg-violet-500/10 dark:bg-violet-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* Section Heading */}
        <SectionHeading
          eyebrow="Featured Engineering Work"
          title="Architected Web Apps & Services"
          description="A curated showcase of full-stack platforms, client-side web apps, and backend API architectures."
        />

        {/* Category Classification Tabs */}
        {!loading && !error && projects.length > 0 && (
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mb-12 flex flex-wrap justify-center gap-2.5"
          >
            {categories.map((c) => {
              const active = category === c
              return (
                <button
                  key={c}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(c)
                    setShowAll(false)
                  }}
                  className={`relative isolate inline-flex items-center gap-2 rounded-2xl px-5 py-2.5 text-xs font-mono font-bold transition-all cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0b0f19]/80 text-slate-600 dark:text-slate-400 hover:border-cyan-500/50 hover:text-slate-900 dark:hover:text-slate-100 shadow-sm'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="project-filter"
                      className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 shadow-lg shadow-cyan-500/20"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  {c}
                  <span
                    className={`rounded-lg px-2 py-0.5 text-[10px] ${
                      active ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400'
                    }`}
                  >
                    {counts[c] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        )}

        {/* Loading / Error / Empty States */}
        {loading && <SkeletonGrid count={3} className="h-96" />}
        {error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && filtered.length === 0 && (
          <EmptyState message="No projects in this category yet." />
        )}

        {/* Project Grid */}
        {!loading && !error && filtered.length > 0 && (
          <>
            <motion.div layout className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {displayedProjects.map((project) => (
                  <motion.div
                    key={project._id ?? project.slug}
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

            {/* HIGH-AESTHETIC "SEE MORE PROJECTS" GLOW BUTTON */}
            {filtered.length > INITIAL_SHOW_COUNT && (
              <div className="mt-14 flex justify-center">
                <button
                  onClick={() => setShowAll(!showAll)}
                  className="group relative inline-flex items-center gap-3 px-8 py-3.5 rounded-2xl font-mono text-xs font-bold 
                    bg-white dark:bg-[#0c101d] 
                    border border-slate-200 dark:border-slate-800 
                    text-slate-800 dark:text-slate-100 
                    shadow-xl shadow-cyan-500/5 
                    hover:border-cyan-500/60 hover:text-cyan-500 dark:hover:text-cyan-400 
                    hover:shadow-2xl hover:shadow-cyan-500/15 
                    hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                  
                  <Sparkles size={16} className="text-cyan-500 animate-pulse group-hover:scale-125 transition-transform" />
                  <span className="relative z-10">
                    {showAll
                      ? 'Show Fewer Projects'
                      : `See More Projects (${filtered.length - INITIAL_SHOW_COUNT} More)`}
                  </span>
                  {showAll ? (
                    <ChevronUp size={16} className="relative z-10 group-hover:-translate-y-0.5 transition-transform" />
                  ) : (
                    <ChevronDown size={16} className="relative z-10 group-hover:translate-y-0.5 transition-transform" />
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}