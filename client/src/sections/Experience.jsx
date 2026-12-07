import React, { useState } from 'react'
import { 
  Briefcase, 
  GraduationCap, 
  Award, 
  ExternalLink, 
  Calendar, 
  CheckCircle2, 
  X, 
  ShieldCheck 
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

// Udacity Certificates List
const certificates = [
  {
    id: 'android-dev',
    title: 'Android Developer Fundamentals',
    issuer: 'Udacity',
    issuedDate: 'Jan 2025',
    credentialUrl: 'https://www.udacity.com/certificate/verify',
    skills: ['Android Studio', 'Java/Kotlin', 'Mobile UI/UX', 'REST APIs'],
    description: 'Mastered mobile application development, UI layouts, activity lifecycles, background processing, and integration with web services.',
    badgeColor: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'prog-fund',
    title: 'Programming Fundamentals',
    issuer: 'Udacity',
    issuedDate: 'Jan 2025',
    credentialUrl: 'https://www.udacity.com/certificate/verify',
    skills: ['Python', 'Data Structures', 'Algorithms', 'Problem Solving'],
    description: 'Acquired core algorithmic reasoning, object-oriented programming paradigms, and clean code principles for software engineering.',
    badgeColor: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'ai-fund',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'Udacity',
    issuedDate: 'Jun 2025',
    credentialUrl: 'https://www.udacity.com/certificate/verify',
    skills: ['Machine Learning Basics', 'Neural Networks', 'Python', 'AI Ethics'],
    description: 'Explored foundation models, search algorithms, data classification, and automated problem-solving methodologies in Artificial Intelligence.',
    badgeColor: 'from-violet-500 to-purple-600',
  },
  {
    id: 'data-analysis',
    title: 'Data Analysis Fundamentals',
    issuer: 'Udacity',
    issuedDate: 'Jun 2025',
    credentialUrl: 'https://www.udacity.com/certificate/verify',
    skills: ['Data Wrangling', 'SQL', 'Python (Pandas/NumPy)', 'Data Visualization'],
    description: 'Learned the end-to-end data analysis process, querying databases with SQL, cleaning messy datasets, and deriving actionable visual insights.',
    badgeColor: 'from-fuchsia-500 to-pink-600',
  },
]

// Professional Experience & Academic Milestones
const experiences = [
  {
    role: 'Full-Stack Web Developer & Project Lead',
    organization: 'Injibara University Academic & Capstone Projects',
    period: '2024 — Present',
    description:
      'Engineered scalable web applications including Academic Advising Systems, House Renting Portals, and E-Commerce platforms using React, Node.js, PHP, and MySQL.',
    highlights: [
      'Designed role-based authorization protocols for Landlord/Tenant & Student/Advisor roles.',
      'Implemented responsive UI/UX designs using Tailwind CSS, Framer Motion, and Material-UI.',
      'Configured production backend deployments on Render and frontends on Vercel.',
    ],
  },
  {
    role: 'Senior Computer Science Candidate',
    organization: 'Injibara University, Ethiopia',
    period: '2023 — 2026',
    description:
      'Deepening expertise in Software Engineering, Advanced Operating Systems, Database Management Systems, Network Security, and Pushdown Automata.',
    highlights: [
      'Top-performing candidate in core full-stack web and database coursework.',
      'Collaborated on group networking and subnetting CLI router configurations.',
    ],
  },
]

export default function Experience() {
  const [selectedCert, setSelectedCert] = useState(null)

  return (
    <section 
      id="experience" 
      className="relative py-20 bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden"
    >
      {/* Background Ambient Glows matching main portfolio theme */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-violet-500/10 dark:bg-violet-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* Section Heading */}
        <div className="text-left mb-14">
          <SectionHeading 
            eyebrow="Milestones & Qualifications" 
            title="Experience & Certifications" 
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT COLUMN: Experience Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-500">
                <Briefcase size={20} />
              </div>
              <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                Experience & Academic Evolution
              </h3>
            </div>

            <div className="space-y-6">
              {experiences.map((exp, idx) => (
                <Reveal key={idx} direction="up">
                  <div className="relative pl-6 sm:pl-8 border-l-2 border-slate-200 dark:border-slate-800/80 group">
                    
                    {/* Timeline Node Bullet */}
                    <span className="absolute -left-[9px] top-2 w-4 h-4 rounded-full bg-slate-900 dark:bg-slate-100 border-4 border-cyan-500 group-hover:scale-125 transition-transform duration-300" />

                    <div className="p-5 sm:p-6 rounded-2xl bg-white/80 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80 backdrop-blur-xl shadow-sm hover:border-cyan-500/40 transition-all">
                      
                      {/* Role Title & Period */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <h4 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 transition-colors">
                          {exp.role}
                        </h4>
                        <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-bold border border-cyan-500/20">
                          {exp.period}
                        </span>
                      </div>

                      {/* Organization */}
                      <p className="text-xs font-mono font-semibold text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                        <GraduationCap size={14} className="text-cyan-500" />
                        <span>{exp.organization}</span>
                      </p>

                      {/* Brief Description */}
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                        {exp.description}
                      </p>

                      {/* Bullet Highlights */}
                      <ul className="space-y-2">
                        {exp.highlights.map((point, pIdx) => (
                          <li key={pIdx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2">
                            <CheckCircle2 size={14} className="text-cyan-500 shrink-0 mt-0.5" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: Licenses & Certifications */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2.5 mb-6">
              <div className="p-2.5 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-500">
                <Award size={20} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100">
                  Licenses & Certifications
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
                  Udacity Verified Nanodegrees
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {certificates.map((cert) => (
                <Reveal key={cert.id} direction="left">
                  <div
                    onClick={() => setSelectedCert(cert)}
                    className="group relative p-4 rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800/80 hover:border-cyan-500/50 backdrop-blur-xl shadow-sm hover:shadow-xl hover:shadow-cyan-500/5 transition-all duration-300 cursor-pointer flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {/* Udacity Badge Icon */}
                      <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${cert.badgeColor} text-white flex items-center justify-center font-black text-lg shadow-md shrink-0 group-hover:scale-105 transition-transform`}>
                        U
                      </div>

                      <div className="min-w-0">
                        <h4 className="font-extrabold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 transition-colors truncate">
                          {cert.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-0.5 text-xs font-mono text-slate-500 dark:text-slate-400">
                          <span className="font-bold text-slate-700 dark:text-slate-300">{cert.issuer}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar size={11} className="text-cyan-500" />
                            {cert.issuedDate}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <button className="shrink-0 px-3 py-1.5 rounded-xl font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 group-hover:bg-cyan-500 group-hover:text-white transition-all flex items-center gap-1">
                      <span>View</span>
                      <ExternalLink size={12} />
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* INTERACTIVE CERTIFICATE MODAL */}
      {selectedCert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-lg bg-white dark:bg-[#0b0f19] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 text-slate-800 dark:text-slate-200">
            
            {/* Modal Close Button */}
            <button
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Modal Main Content */}
            <div className="flex flex-col items-center text-center space-y-4 pt-2">
              
              {/* Badge Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${selectedCert.badgeColor} text-white flex items-center justify-center font-black text-2xl shadow-xl shadow-cyan-500/10`}>
                U
              </div>

              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-mono text-xs font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 mb-2">
                  <ShieldCheck size={14} /> Verified Udacity Credential
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">
                  {selectedCert.title}
                </h3>
                <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-1">
                  Issued by {selectedCert.issuer} — {selectedCert.issuedDate}
                </p>
              </div>

              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-left bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/80 w-full">
                {selectedCert.description}
              </p>

              {/* Skills List */}
              <div className="w-full text-left">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-2">
                  Verified Skills
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCert.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* External Credential Link */}
              <div className="pt-4 w-full flex items-center gap-3">
                <a
                  href={selectedCert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-mono text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:scale-[1.02] transition-transform shadow-lg shadow-cyan-500/20"
                >
                  <span>Show Credential</span>
                  <ExternalLink size={15} />
                </a>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="px-5 py-3 rounded-xl font-mono text-xs font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
                >
                  Close
                </button>
              </div>

            </div>

          </div>
        </div>
      )}

    </section>
  )
}