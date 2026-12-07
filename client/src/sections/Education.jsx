import React, { useState } from 'react'
import { 
  GraduationCap, 
  BookOpen, 
  Calendar, 
  Award, 
  MapPin, 
  CheckCircle2, 
  X, 
  ExternalLink,
  Code2,
  Database,
  Cpu,
  Globe
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const courses = [
  { name: 'Data Structures & Algorithms', icon: Code2, highlight: 'Core Logic' },
  { name: 'Database Management Systems (MySQL)', icon: Database, highlight: 'Full-Stack' },
  { name: 'Operating Systems & Architecture', icon: Cpu, highlight: 'Low-Level' },
  { name: 'Computer Networks & Security', icon: Globe, highlight: 'Infrastructure' },
  { name: 'Software Engineering & Testing', icon: BookOpen, highlight: 'Methodology' },
  { name: 'Automata & Formal Languages', icon: Award, highlight: 'Theory' },
]

export default function Education() {
  const [isDetailsOpen, setIsDetailsOpen] = useState(false)

  return (
    <section 
      id="education" 
      className="relative py-20 bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-cyan-500/10 dark:bg-cyan-500/15 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        
        {/* Section Heading */}
        <div className="text-left mb-14">
          <SectionHeading 
            eyebrow="Academic Background" 
            title="Education & Coursework" 
          />
        </div>

        {/* Main Content Card */}
        <Reveal direction="up">
          <div className="relative rounded-3xl border border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 md:p-10 shadow-xl overflow-hidden group">
            
            {/* Glowing Top Accent Border */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Left Column: University & Degree Details (7 cols) */}
              <div className="lg:col-span-7 space-y-4 text-left">
                
                {/* Status Badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/20 flex items-center gap-1.5">
                    <GraduationCap size={14} /> Senior Candidate
                  </span>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-violet-500/10 text-violet-600 dark:text-violet-400 border border-violet-500/20 flex items-center gap-1.5">
                    <Calendar size={13} /> Class of 2026
                  </span>
                </div>

                {/* Degree & University Title */}
                <div>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 transition-colors">
                    B.Sc. in Computer Science
                  </h3>
                  <p className="text-base font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-2 mt-1">
                    <MapPin size={16} className="text-cyan-500" />
                    <span>Injibara University, Ethiopia</span>
                  </p>
                </div>

                {/* Short Overview */}
                <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                  Focusing on core computer science foundations, algorithms, modern web engineering, and system design. Actively translating theory into full-stack production projects using React, Node.js, PHP, and MySQL.
                </p>

                {/* Action Trigger Button */}
                <div className="pt-2">
                  <button
                    onClick={() => setIsDetailsOpen(true)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-mono text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:scale-[1.02] shadow-md shadow-cyan-500/20 transition-all cursor-pointer"
                  >
                    <span>View Full Academic Profile</span>
                    <ExternalLink size={14} />
                  </button>
                </div>

              </div>

              {/* Right Column: Key Coursework Badges Grid (5 cols) */}
              <div className="lg:col-span-5 bg-slate-100/70 dark:bg-slate-950/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-4 flex items-center gap-2">
                  <BookOpen size={14} className="text-cyan-500" />
                  Key Coursework & Domains
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {courses.map((course, idx) => {
                    const IconComponent = course.icon
                    return (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-white dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-left flex items-center gap-2.5 hover:border-cyan-500/40 transition-colors"
                      >
                        <div className="p-1.5 rounded-lg bg-cyan-500/10 text-cyan-500 shrink-0">
                          <IconComponent size={15} />
                        </div>
                        <span className="text-xs font-medium text-slate-800 dark:text-slate-200 truncate">
                          {course.name}
                        </span>
                      </div>
                    )
                  })}
                </div>
              </div>

            </div>

          </div>
        </Reveal>

      </div>

      {/* ACADEMIC DETAILS MODAL */}
      {isDetailsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white dark:bg-[#0b0f19] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden p-6 sm:p-8 text-slate-800 dark:text-slate-200">
            
            {/* Modal Close Button */}
            <button
              onClick={() => setIsDetailsOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
            >
              <X size={18} />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-2xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-fuchsia-600 text-white shadow-lg">
                <GraduationCap size={24} />
              </div>
              <div className="text-left">
                <h3 className="text-xl font-black text-slate-900 dark:text-slate-100">
                  Academic Milestones
                </h3>
                <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                  Injibara University — Department of Computer Science
                </p>
              </div>
            </div>

            {/* Highlights List */}
            <div className="space-y-4 text-left">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-cyan-500" />
                  Senior Capstone Focus
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Architecting full-stack web applications featuring role-based access control (RBAC), database query optimization with MySQL, and responsive frontend integrations using React and Tailwind CSS.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800/80">
                <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-2 flex items-center gap-2">
                  <CheckCircle2 size={16} className="text-cyan-500" />
                  Core Competencies & Hands-on Work
                </h4>
                <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                  <li>• Object-Oriented Software Design (Java & C++)</li>
                  <li>• Relational Database Normalization & Indexing (MySQL)</li>
                  <li>• Computer Networking Topologies & VLAN Subnetting</li>
                  <li>• Linux/WSL Environment Configuration & Terminal Workflows</li>
                </ul>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-6 flex justify-end">
              <button
                onClick={() => setIsDetailsOpen(false)}
                className="px-6 py-2.5 rounded-xl font-mono text-xs font-bold text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700 transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  )
}