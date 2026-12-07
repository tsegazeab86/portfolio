
import React from 'react'
import { Sparkles, Code2 } from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const techMeta = {
  'React.js': {
    icon: 'https://cdn.simpleicons.org/react/61DAFB',
    color: 'text-cyan-500 dark:text-cyan-400',
  },
  JavaScript: {
    icon: 'https://cdn.simpleicons.org/javascript/F7DF1E',
    color: 'text-yellow-600 dark:text-yellow-400',
  },
  TypeScript: {
    icon: 'https://cdn.simpleicons.org/typescript/3178C6',
    color: 'text-blue-600 dark:text-blue-400',
  },
  'Tailwind CSS': {
    icon: 'https://cdn.simpleicons.org/tailwindcss/06B6D4',
    color: 'text-cyan-600 dark:text-cyan-400',
  },
  HTML5: {
    icon: 'https://cdn.simpleicons.org/html5/E34F26',
    color: 'text-orange-600 dark:text-orange-400',
  },
  CSS3: {
    icon: 'https://cdn.simpleicons.org/css3/1572B6',
    color: 'text-blue-600 dark:text-blue-400',
  },
  'Node.js': {
    icon: 'https://cdn.simpleicons.org/nodedotjs/5FA04E',
    color: 'text-green-600 dark:text-green-400',
  },
  'Express.js': {
    icon: 'https://cdn.simpleicons.org/express/888888',
    color: 'text-slate-700 dark:text-slate-200',
  },
  PHP: {
    icon: 'https://cdn.simpleicons.org/php/777BB4',
    color: 'text-indigo-500 dark:text-indigo-400',
  },
  Python: {
    icon: 'https://cdn.simpleicons.org/python/3776AB',
    color: 'text-blue-600 dark:text-blue-400',
  },
  MongoDB: {
    icon: 'https://cdn.simpleicons.org/mongodb/47A248',
    color: 'text-green-600 dark:text-green-400',
  },
  MySQL: {
    icon: 'https://cdn.simpleicons.org/mysql/4479A1',
    color: 'text-blue-600 dark:text-blue-400',
  },
  PostgreSQL: {
    icon: 'https://cdn.simpleicons.org/postgresql/4169E1',
    color: 'text-indigo-600 dark:text-indigo-400',
  },
  Vercel: {
    icon: 'https://cdn.simpleicons.org/vercel/FFFFFF',
    color: 'text-slate-800 dark:text-white',
  },
  Render: {
    icon: 'https://cdn.simpleicons.org/render/46E3B7',
    color: 'text-teal-600 dark:text-teal-300',
  },
  Firebase: {
    icon: 'https://cdn.simpleicons.org/firebase/DD2C00',
    color: 'text-orange-600 dark:text-orange-400',
  },
  Netlify: {
    icon: 'https://cdn.simpleicons.org/netlify/00C7B7',
    color: 'text-teal-600 dark:text-teal-300',
  },
  Git: {
    icon: 'https://cdn.simpleicons.org/git/F05032',
    color: 'text-red-600 dark:text-red-400',
  },
  GitHub: {
    icon: 'https://cdn.simpleicons.org/github/181717',
    color: 'text-slate-800 dark:text-white',
  },
  XAMPP: {
    icon: 'https://cdn.simpleicons.org/xampp/FB7A24',
    color: 'text-orange-600 dark:text-orange-400',
  },
}

const skillGroups = [
  {
    category: 'Frontend Development',
    description: 'Building modern and responsive user interfaces',
    skills: [
      'HTML5',
      'CSS3',
      'React.js',
      'JavaScript',
      'TypeScript',
      'Tailwind CSS',
    ],
  },
  {
    category: 'Backend Development',
    description: 'Building APIs and application logic',
    skills: ['Node.js', 'Express.js', 'PHP', 'Python'],
  },
  {
    category: 'Database Technologies',
    description: 'Managing and organizing application data',
    skills: ['MongoDB', 'MySQL', 'PostgreSQL'],
  },
  {
    category: 'Deployment Platforms',
    description: 'Deploying applications to the web',
    skills: ['Vercel', 'Render', 'Firebase', 'Netlify'],
  },
  {
    category: 'Developer Tools',
    description: 'Tools for version control and development',
    skills: ['Git', 'GitHub', 'XAMPP'],
  },
]

function DiamondCard({ name }) {
  const meta = techMeta[name]

  return (
    <div className="diamond-skill-item group relative flex shrink-0 items-center justify-center">
      {/* Diamond shape */}
      <div className="diamond-skill-frame relative flex h-24 w-24 rotate-45 items-center justify-center rounded-2xl border border-cyan-500/30 bg-white shadow-lg shadow-cyan-500/10 transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-400 group-hover:shadow-xl group-hover:shadow-cyan-500/25 dark:border-slate-700 dark:bg-slate-900 sm:h-28 sm:w-28">
        {/* Keep the icon and label upright */}
        <div className="-rotate-45 flex flex-col items-center justify-center gap-2">
          {meta ? (
            <img
              src={meta.icon}
              alt={`${name} logo`}
              loading="lazy"
              className="h-8 w-8 object-contain sm:h-9 sm:w-9"
              onError={(event) => {
                event.currentTarget.onerror = null
                event.currentTarget.src =
                  'https://cdn.simpleicons.org/codefactor'
              }}
            />
          ) : (
            <Code2 size={30} className="text-cyan-500" />
          )}

          <span
            className={`max-w-[86px] truncate text-center font-mono text-[10px] font-bold sm:text-xs ${
              meta?.color || 'text-cyan-500'
            }`}
          >
            {name}
          </span>
        </div>

        {/* Subtle hover glow */}
        <div className="pointer-events-none absolute -inset-1 -z-10 rounded-2xl bg-gradient-to-br from-cyan-400/20 via-violet-500/10 to-fuchsia-500/20 opacity-0 blur-lg transition-opacity duration-300 group-hover:opacity-100" />
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-slate-50 py-24 text-slate-900 transition-colors duration-500 dark:bg-[#070a12] dark:text-slate-100"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute -right-32 bottom-20 h-96 w-96 rounded-full bg-violet-500/10 blur-[140px]" />

      <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,#8080800b_1px,transparent_1px),linear-gradient(to_bottom,#8080800b_1px,transparent_1px)] bg-[size:36px_36px]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 md:px-10">
        {/* Main heading */}
        <div className="mb-16 text-center">
          <SectionHeading
            eyebrow="My Expertise"
            title="Technologies & Skills"
            description="The technologies and tools I use to build modern, responsive, and scalable web applications."
          />
        </div>

        {/* Skill categories */}
        <div className="flex flex-col gap-14">
          {skillGroups.map((group, index) => {
            const direction =
              index % 2 === 0
                ? 'diamond-marquee-left'
                : 'diamond-marquee-right'

            return (
              <Reveal
                key={group.category}
                delay={index * 0.08}
                className="w-full"
              >
                {/* Category heading */}
                <div className="mb-8 flex flex-col items-center gap-2 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="h-px w-8 bg-gradient-to-r from-transparent to-cyan-500 sm:w-16" />

                    <h3 className="flex items-center gap-2 text-base font-black uppercase tracking-tight sm:text-2xl">
                      <Sparkles
                        size={18}
                        className="shrink-0 text-cyan-500"
                      />
                      {group.category}
                    </h3>

                    <span className="h-px w-8 bg-gradient-to-l from-transparent to-cyan-500 sm:w-16" />
                  </div>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {group.description}
                  </p>
                </div>

                {/* Horizontal animated marquee */}
                <div className="diamond-marquee">
                  <div
                    className={`diamond-marquee-track ${direction}`}
                  >
                    {[0, 1].map((copy) => (
                      <div
                        key={copy}
                        className="diamond-marquee-group"
                        aria-hidden={copy === 1 ? 'true' : undefined}
                      >
                        {group.skills.map((name, skillIndex) => (
                          <DiamondCard
                            key={`${copy}-${skillIndex}-${name}`}
                            name={name}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
