import React from 'react'
import { Sparkles } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { EmptyState, ErrorState, SkeletonGrid } from '../components/StateViews.jsx'
import useFetch from '../hooks/useFetch'
import { portfolioApi } from '../services/api'
// Reliable SVG CDN endpoints for every technology (including Deployment platforms)
const techMeta = {
  // --- FRONTEND ---
  'React.js': { icon: 'https://cdn.simpleicons.org/react/2088FF', color: 'text-cyan-500 dark:text-cyan-400', border: 'hover:border-cyan-500/80 hover:shadow-cyan-500/20' },
  React: { icon: 'https://cdn.simpleicons.org/react/2088FF', color: 'text-cyan-500 dark:text-cyan-400', border: 'hover:border-cyan-500/80 hover:shadow-cyan-500/20' },
  TypeScript: { icon: 'https://cdn.simpleicons.org/typescript/3178C6', color: 'text-blue-600 dark:text-blue-400', border: 'hover:border-blue-500/80 hover:shadow-blue-500/20' },
  TS: { icon: 'https://cdn.simpleicons.org/typescript/3178C6', color: 'text-blue-600 dark:text-blue-400', border: 'hover:border-blue-500/80 hover:shadow-blue-500/20' },
  JavaScript: { icon: 'https://cdn.simpleicons.org/javascript/F7DF1E', color: 'text-amber-500 dark:text-yellow-400', border: 'hover:border-yellow-500/80 hover:shadow-yellow-500/20' },
  JS: { icon: 'https://cdn.simpleicons.org/javascript/F7DF1E', color: 'text-amber-500 dark:text-yellow-400', border: 'hover:border-yellow-500/80 hover:shadow-yellow-500/20' },
  'Tailwind CSS': { icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4', color: 'text-sky-500 dark:text-sky-400', border: 'hover:border-sky-500/80 hover:shadow-sky-500/20' },
  TailwindCSS: { icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4', color: 'text-sky-500 dark:text-sky-400', border: 'hover:border-sky-500/80 hover:shadow-sky-500/20' },
  Tailwind: { icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4', color: 'text-sky-500 dark:text-sky-400', border: 'hover:border-sky-500/80 hover:shadow-sky-500/20' },
  HTML5: { icon: 'https://cdn.simpleicons.org/html5/E34F26', color: 'text-orange-600 dark:text-orange-400', border: 'hover:border-orange-500/80 hover:shadow-orange-500/20' },
  HTML: { icon: 'https://cdn.simpleicons.org/html5/E34F26', color: 'text-orange-600 dark:text-orange-400', border: 'hover:border-orange-500/80 hover:shadow-orange-500/20' },
  CSS3: { icon: 'https://cdn.simpleicons.org/css3/1572B6', color: 'text-blue-500 dark:text-blue-400', border: 'hover:border-blue-500/80 hover:shadow-blue-500/20' },
  CSS: { icon: 'https://cdn.simpleicons.org/css3/1572B6', color: 'text-blue-500 dark:text-blue-400', border: 'hover:border-blue-500/80 hover:shadow-blue-500/20' },

  // --- BACKEND ---
  Python: { icon: 'https://cdn.simpleicons.org/python/3776AB', color: 'text-yellow-500 dark:text-yellow-300', border: 'hover:border-yellow-500/80 hover:shadow-yellow-500/20' },
  'Node.js': { icon: 'https://cdn.simpleicons.org/nodedotjs/5FA04E', color: 'text-emerald-600 dark:text-emerald-400', border: 'hover:border-emerald-500/80 hover:shadow-emerald-500/20' },
  Node: { icon: 'https://cdn.simpleicons.org/nodedotjs/5FA04E', color: 'text-emerald-600 dark:text-emerald-400', border: 'hover:border-emerald-500/80 hover:shadow-emerald-500/20' },
  'Express.js': { icon: 'https://cdn.simpleicons.org/express/000000', darkInvert: true, color: 'text-slate-700 dark:text-slate-200', border: 'hover:border-violet-500/80 hover:shadow-violet-500/20' },
  Express: { icon: 'https://cdn.simpleicons.org/express/000000', darkInvert: true, color: 'text-slate-700 dark:text-slate-200', border: 'hover:border-violet-500/80 hover:shadow-violet-500/20' },
  PHP: { icon: 'https://cdn.simpleicons.org/php/777BB4', color: 'text-indigo-600 dark:text-indigo-400', border: 'hover:border-indigo-500/80 hover:shadow-indigo-500/20' },

  // --- DATABASE ---
  MongoDB: { icon: 'https://cdn.simpleicons.org/mongodb/47A248', color: 'text-emerald-500 dark:text-emerald-400', border: 'hover:border-emerald-500/80 hover:shadow-emerald-500/20' },
  MySQL: { icon: 'https://cdn.simpleicons.org/mysql/4479A1', color: 'text-blue-600 dark:text-amber-500', border: 'hover:border-amber-500/80 hover:shadow-amber-500/20' },
  PostgreSQL: { icon: 'https://cdn.simpleicons.org/postgresql/4169E1', color: 'text-sky-600 dark:text-sky-400', border: 'hover:border-sky-500/80 hover:shadow-sky-500/20' },
  Postgres: { icon: 'https://cdn.simpleicons.org/postgresql/4169E1', color: 'text-sky-600 dark:text-sky-400', border: 'hover:border-sky-500/80 hover:shadow-sky-500/20' },

  // --- DEPLOYMENT PLATFORMS ---
  Vercel: { icon: 'https://cdn.simpleicons.org/vercel/000000', darkInvert: true, color: 'text-slate-900 dark:text-white', border: 'hover:border-slate-500/80 hover:shadow-slate-500/20' },
  Render: { icon: 'https://cdn.simpleicons.org/render/000000', darkInvert: true, color: 'text-cyan-600 dark:text-cyan-300', border: 'hover:border-cyan-500/80 hover:shadow-cyan-500/20' },
  Firebase: { icon: 'https://cdn.simpleicons.org/firebase/DD2C00', color: 'text-amber-500 dark:text-amber-400', border: 'hover:border-amber-500/80 hover:shadow-amber-500/20' },
  Netlify: { icon: 'https://cdn.simpleicons.org/netlify/00C7B7', color: 'text-teal-600 dark:text-teal-300', border: 'hover:border-teal-500/80 hover:shadow-teal-500/20' },

  // --- TOOLS & LOCAL SERVERS ---
  XAMPP: { icon: 'https://cdn.simpleicons.org/xampp/FB7A24', color: 'text-orange-500 dark:text-orange-400', border: 'hover:border-orange-500/80 hover:shadow-orange-500/20' },
  'Git & GitHub': { icon: 'https://cdn.simpleicons.org/github/181717', darkInvert: true, color: 'text-slate-800 dark:text-slate-200', border: 'hover:border-red-500/80 hover:shadow-red-500/20' },
  Git: { icon: 'https://cdn.simpleicons.org/git/F05032', color: 'text-red-500 dark:text-red-400', border: 'hover:border-red-500/80 hover:shadow-red-500/20' },
  GitHub: { icon: 'https://cdn.simpleicons.org/github/181717', darkInvert: true, color: 'text-slate-800 dark:text-slate-200', border: 'hover:border-slate-500/80 hover:shadow-slate-500/20' },
}

export default function Skills() {
  const { data, loading, error, refetch } = useFetch(portfolioApi.getSkills)

  // Explicit dataset ensuring Deployment platforms are always present
  const skillGroups = (data && data.length > 0) ? data : [
    {
      category: 'Frontend',
      skills: [{ name: 'React.js' }, { name: 'JavaScript' }, { name: 'Tailwind CSS' }, { name: 'HTML5' }, { name: 'CSS3' }]
    },
    {
      category: 'Backend',
      skills: [{ name: 'Node.js' }, { name: 'Express.js' }, { name: 'PHP' }, { name: 'Python' }]
    },
    {
      category: 'Database',
      skills: [{ name: 'MongoDB' }, { name: 'MySQL' }, { name: 'PostgreSQL' }]
    },
    {
      category: 'Deployment',
      skills: [{ name: 'Vercel' }, { name: 'Render' }, { name: 'Firebase' }, { name: 'Netlify' }]
    },
    {
      category: 'Tools & Local Servers',
      skills: [{ name: 'XAMPP' }, { name: 'Git & GitHub' }]
    }
  ]

  return (
    <section id="skills" className="relative py-24 bg-slate-50 dark:bg-[#070a12] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden">
      
      {/* Ambient Background Glows */}
      <div className="absolute top-1/3 -left-20 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-violet-500/10 dark:bg-violet-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <SectionHeading
            eyebrow="Tech Stack & Skills"
            title="Technologies & Engineering Toolkit"
            description="Modern frontends, scalable backends, database architectures, local servers, and cloud deployment platforms."
          />
        </div>

        {/* State Views */}
        {loading && <SkeletonGrid count={4} className="h-72" />}
        {error && <ErrorState message={error} onRetry={refetch} />}
        {!loading && !error && !skillGroups?.length && <EmptyState message="Skills will appear here once added." />}

        {/* DIAMOND RHOMBUS SKILLS LAYOUT */}
        {!loading && !error && skillGroups?.length > 0 && (
          <div className="flex flex-col gap-16 items-center">
            {skillGroups.map((group, gi) => (
              <Reveal key={group.category || gi} delay={gi * 0.1} className="w-full text-center">
                
                {/* Category Header */}
                <div className="flex items-center justify-center gap-3 mb-12">
                  <span className="h-[1px] w-16 bg-gradient-to-r from-transparent via-cyan-500/50 to-cyan-500" />
                  <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 tracking-tight flex items-center gap-2 uppercase font-mono">
                    <Sparkles size={18} className="text-cyan-500 animate-pulse" />
                    <span>{group.category}</span>
                  </h3>
                  <span className="h-[1px] w-16 bg-gradient-to-l from-transparent via-cyan-500/50 to-cyan-500" />
                </div>

                {/* Horizontal Diamond Cards Container */}
                <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 py-4">
                  {group.skills?.map((skill) => {
                    const meta = techMeta[skill.name] || {
                      icon: 'https://cdn.simpleicons.org/codefactor',
                      color: 'text-cyan-600 dark:text-cyan-400',
                      border: 'hover:border-cyan-500/80 hover:shadow-cyan-500/20',
                    }

                    return (
                      <div key={skill._id || skill.name} className="group relative flex items-center justify-center py-2">
                        
                        {/* ROTATED DIAMOND CARD FRAME (rotate-45) */}
                        <div
                          className={`relative w-24 h-24 sm:w-28 sm:h-28 rotate-45 rounded-2xl 
                            bg-white dark:bg-[#0b0f19] 
                            border border-slate-200 dark:border-slate-800 
                            shadow-lg shadow-slate-200/50 dark:shadow-slate-950/50 
                            backdrop-blur-xl transition-all duration-300 
                            group-hover:scale-110 group-hover:-translate-y-2 
                            ${meta.border} flex items-center justify-center cursor-pointer`}
                        >
                          
                          {/* INNER CONTENT ROTATED BACK (-rotate-45) */}
                          <div className="-rotate-45 flex flex-col items-center justify-center text-center gap-1.5 p-2 select-none w-full">
                            <img
                              src={meta.icon}
                              alt={skill.name}
                              className={`w-7 h-7 sm:w-8 sm:h-8 object-contain filter drop-shadow-sm group-hover:scale-110 transition-transform ${
                                meta.darkInvert ? 'dark:invert' : ''
                              }`}
                              onError={(e) => {
                                e.target.onerror = null
                                e.target.src = 'https://cdn.simpleicons.org/codefactor'
                              }}
                            />
                            <span className={`text-[11px] sm:text-xs font-mono font-extrabold tracking-tight ${meta.color} group-hover:scale-105 transition-transform truncate max-w-[80px]`}>
                              {skill.name}
                            </span>
                          </div>

                          {/* Outer Diamond Glow */}
                          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-tr from-cyan-500/0 via-indigo-500/10 to-fuchsia-500/0 opacity-0 group-hover:opacity-100 blur-md transition-opacity duration-500 pointer-events-none" />
                        </div>

                      </div>
                    )
                  })}
                </div>

              </Reveal>
            ))}
          </div>
        )}

      </div>
    </section>
  )
}