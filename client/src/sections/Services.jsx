import React, { useState } from 'react'
import { 
  Code2, 
  Layout, 
  Database, 
  Server, 
  ShieldCheck, 
  Smartphone, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Terminal 
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const servicesData = [
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Development',
    subtitle: 'End-to-End Web Applications',
    icon: Code2,
    badgeColor: 'from-cyan-500 to-blue-600',
    accentBorder: 'hover:border-cyan-500/50',
    iconBg: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    shortDesc: 'Engineering custom, production-ready web platforms from database architecture to sleek frontend components using React, Node.js, Express, PHP, and MySQL.',
    deliverables: [
      'Custom React.js / Vite single-page applications',
      'Node.js & Express or PHP backend APIs',
      'Relational database design (MySQL & MongoDB)',
      'Role-based access control (RBAC) & authentication'
    ],
    techStack: ['React', 'Node.js', 'Express', 'PHP', 'MySQL', 'MongoDB', 'Tailwind CSS']
  },
  {
    id: 'frontend-uiux',
    title: 'Frontend & Cyberpunk UI/UX',
    subtitle: 'Responsive & Interactive Systems',
    icon: Layout,
    badgeColor: 'from-violet-500 to-purple-600',
    accentBorder: 'hover:border-violet-500/50',
    iconBg: 'bg-violet-500/10 text-violet-500 border-violet-500/20',
    shortDesc: 'Designing high-contrast, modern UI interfaces with custom glassmorphism, glowing canvas particles, smooth animations, and mobile-first responsiveness.',
    deliverables: [
      'Pixel-perfect responsive layouts with Tailwind CSS',
      'Custom micro-interactions & smooth scroll logic',
      'Performance optimization and fast asset loading',
      'Accessibility & dark mode transition handling'
    ],
    techStack: ['React.js', 'Tailwind CSS', 'Framer Motion', 'Material-UI', 'Lucide Icons']
  },
  {
    id: 'api-backend',
    title: 'Backend & RESTful API Engineering',
    subtitle: 'Secure & Scalable Data Services',
    icon: Server,
    badgeColor: 'from-fuchsia-500 to-pink-600',
    accentBorder: 'hover:border-fuchsia-500/50',
    iconBg: 'bg-fuchsia-500/10 text-fuchsia-500 border-fuchsia-500/20',
    shortDesc: 'Building robust RESTful APIs, securing endpoints with JWT, configuring database schemas, and streamlining payment processing integrations.',
    deliverables: [
      'REST API design & Express route optimization',
      'Stripe & payment processor integration',
      'Data sanitization & security middleware',
      'Database query optimization & indexing'
    ],
    techStack: ['Node.js', 'Express.js', 'PHP', 'MySQL', 'JWT', 'Stripe API']
  },
  {
    id: 'deployment-devops',
    title: 'Cloud Deployment & System Setup',
    subtitle: 'Hosting, Environments & CI/CD',
    icon: Terminal,
    badgeColor: 'from-emerald-500 to-teal-600',
    accentBorder: 'hover:border-emerald-500/50',
    iconBg: 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
    shortDesc: 'Configuring production hosting on Vercel and Render, local development environments with WSL 2 and Ollama, and Git branch management.',
    deliverables: [
      'Frontend continuous deployment on Vercel',
      'Backend server hosting & env configuration on Render',
      'Local WSL 2 / VS Code workflow setup',
      'Git repository structure & release management'
    ],
    techStack: ['Vercel', 'Render', 'Git & GitHub', 'WSL 2', 'Linux', 'Vite']
  }
]

export default function Services() {
  const [selectedService, setSelectedService] = useState(null)

  return (
    <section 
      id="services" 
      className="relative py-20 bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden"
    >
      {/* Ambient Background Glows */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-violet-500/10 dark:bg-violet-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* Section Heading */}
        <div className="text-left mb-14">
          <SectionHeading 
            eyebrow="What I Offer" 
            title="Technical Services & Solutions" 
          />
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {servicesData.map((service, idx) => {
            const IconComp = service.icon
            return (
              <Reveal key={service.id} direction={idx % 2 === 0 ? 'left' : 'right'}>
                <div 
                  onClick={() => setSelectedService(service)}
                  className={`group relative p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl shadow-lg hover:shadow-2xl ${service.accentBorder} transition-all duration-300 flex flex-col justify-between cursor-pointer h-full`}
                >
                  <div>
                    {/* Header Row */}
                    <div className="flex items-center justify-between gap-4 mb-5">
                      <div className={`p-3 rounded-2xl border ${service.iconBg} group-hover:scale-110 transition-transform`}>
                        <IconComp size={24} />
                      </div>
                      <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold border border-slate-200 dark:border-slate-700">
                        {service.subtitle}
                      </span>
                    </div>

                    {/* Title & Description */}
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 transition-colors mb-2 text-left">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-left mb-6">
                      {service.shortDesc}
                    </p>
                  </div>

                  {/* Footer Link */}
                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between">
                    <span className="text-xs font-mono font-bold text-cyan-600 dark:text-cyan-400 flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
                      <span>Explore Deliverables</span>
                      <ArrowRight size={14} />
                    </span>
                    <Sparkles size={14} className="text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                </div>
              </Reveal>
            )
          })}
        </div>

      </div>

      {/* SERVICE DETAILS MODAL */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-white dark:bg-[#0b0f19] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-slate-800 dark:text-slate-200 text-left">
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Modal Icon & Title */}
            <div className="flex items-center gap-3.5 mb-5">
              <div className={`p-3 rounded-2xl border ${selectedService.iconBg}`}>
                <selectedService.icon size={26} />
              </div>
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">
                  {selectedService.title}
                </h3>
                <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                  {selectedService.subtitle}
                </p>
              </div>
            </div>

            {/* Full Summary */}
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {selectedService.shortDesc}
            </p>

            {/* Key Deliverables */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-3 flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-cyan-500" /> Key Deliverables & Features
              </h4>
              <ul className="space-y-2">
                {selectedService.deliverables.map((item, dIdx) => (
                  <li key={dIdx} className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2">
                    <CheckCircle2 size={16} className="text-cyan-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mb-8">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-3">
                Technologies & Tools
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedService.techStack.map((tech, tIdx) => (
                  <span 
                    key={tIdx}
                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
              <a
                href="#contact"
                onClick={() => setSelectedService(null)}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:scale-[1.02] transition-transform shadow-lg shadow-cyan-500/20"
              >
                <span>Request This Service</span>
                <ArrowRight size={14} />
              </a>
              <button
                onClick={() => setSelectedService(null)}
                className="px-5 py-3 rounded-xl font-mono text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
              >
                Close
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  )
}