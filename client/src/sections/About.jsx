import { useState } from 'react'
import { 
  Code2, 
  GraduationCap, 
  MapPin, 
  BookOpen, 
  X, 
  Sparkles, 
  ChevronRight, 
  Calendar
} from 'lucide-react'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { profile } from '../data/profile'

const facts = [
  { 
    icon: MapPin, 
    label: 'Based in', 
    value: profile.location || 'Injibara, Ethiopia',
    badgeColor: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20' 
  },
  { 
    icon: GraduationCap, 
    label: 'Studying', 
    value: profile.education || 'Injibara University',
    badgeColor: 'bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-500/20' 
  },
  { 
    icon: Code2, 
    label: 'Focus', 
    value: 'MERN Stack & Web Engineering',
    badgeColor: 'bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/20' 
  },
]

// Modal Gallery Images List
const journeyImages = [
  { src: '/images/t1.png', caption: 'Mern-Stack Developer Profile' },
  { src: '/images/t11.jpg', caption: 'Coding & System Architecture' },
  { src: '/images/gem2.png', caption: 'CS Student @ Injibara University' },
  { src: '/images/gem3.jpg', caption: 'Injibara University' },
  { src: '/images/t5.jpg', caption: 'I am into coding' },
]

export default function About() {
  const [isJourneyOpen, setIsJourneyOpen] = useState(false)

  return (
    <section id="about" className="relative py-20 bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden">
      {/* Background Ambient Lights */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan-500/15 rounded-full blur-[150px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-violet-500/15 rounded-full blur-[150px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="text-left mb-12">
          <SectionHeading eyebrow="About me" title=" Student & Passionate in to fullstack developer" />
        </div>
        
        <div className="grid gap-12 lg:grid-cols-12 items-center text-left">
          
          {/* LEFT COLUMN: HUD CARD */}
          <Reveal direction="left" className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-sm sm:max-w-md group cursor-pointer">
              
              {/* Animated Reactive Background Glow Aura */}
              <div className="absolute -inset-1 rounded-[2.5rem] bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 opacity-20 group-hover:opacity-60 blur-2xl transition-all duration-500" />

              {/* Main Card Container */}
              <div className="relative rounded-[2.5rem] border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-950/70 backdrop-blur-xl p-4 sm:p-5 shadow-2xl overflow-hidden transition-all duration-300 group-hover:-translate-y-1 group-hover:border-cyan-500/30">
                
                {/* HUD Geometric Corner Accents */}
                <div className="absolute top-0 right-0 h-10 w-10 border-t-2 border-r-2 border-cyan-500 rounded-tr-3xl" />
                <div className="absolute bottom-0 left-0 h-10 w-10 border-b-2 border-l-2 border-violet-500 rounded-bl-3xl" />

                {/* Image Frame */}
                <div className="relative w-full aspect-[4/3.8] rounded-2xl overflow-hidden group/img border border-slate-200 dark:border-slate-800/80 bg-slate-950 shadow-inner mb-4">
                  <img
                    src="/images/gem1.png"
                    alt={profile.name || "Tsegaye Mekonnen"}
                    className="w-full h-full object-cover object-left-top transition-transform duration-700 ease-out group-hover/img:scale-105"
                  />

                  {/* HUD Scan Line Effect */}
                  <div className="absolute inset-x-0 h-[2px] bg-cyan-500/60 top-1/2 animate-hud-scan opacity-0 group-hover:opacity-100 transition-opacity duration-300"/>

                  {/* Atmospheric Bottom Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                </div>

              </div>
            </div>
          </Reveal>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-7 flex flex-col gap-8 text-left">
            
            {/* Main Overview Bio */}
            <Reveal direction="right" className="flex flex-col gap-4 text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-300">
              <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/60 dark:bg-slate-900/40 backdrop-blur-xl shadow-lg relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-cyan-500 via-indigo-500 to-fuchsia-500" />
                <p className="text-slate-800 dark:text-slate-200 font-medium">
                  I am a passionate <span className="text-cyan-600 dark:text-cyan-400 font-bold">Full-Stack Web Developer</span> and final-year Computer Science student at Injibara University.
                </p>
                <p className="text-sm sm:text-base mt-2 text-slate-600 dark:text-slate-300">
                  Driven by clean code standards and modern UI design, I specialize in engineering scalable web applications using the MERN stack (MongoDB, Express, React, Node.js), PHP, and MySQL.
                </p>
              </div>
            </Reveal>

            {/* Quick Facts Grid */}
            <Reveal direction="right" className="grid sm:grid-cols-3 gap-4">
              {facts.map(({ icon: Icon, label, value, badgeColor }) => (
                <div
                  key={label}
                  className="group relative flex flex-col gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 shadow-sm dark:shadow-md"
                >
                  <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl border ${badgeColor} transition-transform duration-300 group-hover:scale-105`}>
                    <Icon size={18} />
                  </span>
                  <div>
                    <p className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {label}
                    </p>
                    <p className="font-bold text-sm text-slate-800 dark:text-slate-200 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </Reveal>

            {/* FEATURED "READ FULL JOURNEY" BUTTON */}
            <Reveal direction="right" className="pt-2">
              <button
                onClick={() => setIsJourneyOpen(true)}
                className="group relative inline-flex items-center justify-between w-full p-5 rounded-2xl 
                  bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-fuchsia-500/10 
                  border border-cyan-500/30 hover:border-cyan-500/60 
                  backdrop-blur-xl transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10 hover:-translate-y-0.5 cursor-pointer"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-gradient-to-tr from-cyan-500 via-indigo-600 to-fuchsia-600 text-white shadow-lg group-hover:scale-105 transition-transform">
                    <BookOpen size={22} />
                  </div>
                  <div className="text-left">
                    <h4 className="text-base font-extrabold text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 transition-colors flex items-center gap-2">
                      <span>About Me</span>
                      <Sparkles size={16} className="text-amber-400 animate-pulse" />
                    </h4>
                    <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-0.5">
                      From High School Foundations to Senior Year @ Injibara University
                    </p>
                  </div>
                </div>

                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 group-hover:text-cyan-500 group-hover:border-cyan-500/40 transition-all">
                  <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </button>
            </Reveal>

          </div>

        </div>
      </div>

      {/* FULL JOURNEY MODAL WITH LEFT-TO-RIGHT MARQUEE CAROUSEL */}
      {isJourneyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-4xl max-h-[90vh] bg-white dark:bg-[#0b0f19] border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-800 dark:text-slate-200">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-slate-200 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 text-white shadow-md">
                  <GraduationCap size={22} />
                </div>
                <div>
                  <h3 className="font-extrabold text-lg sm:text-xl text-slate-900 dark:text-slate-100">
                    Academic & Technical Evolution
                  </h3>
                  <p className="text-xs font-mono text-cyan-600 dark:text-cyan-400">
                    High School Foundation → Senior Year @ Injibara University
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsJourneyOpen(false)}
                className="p-2 rounded-xl text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Scrollable Container */}
            <div className="overflow-y-auto p-6 sm:p-8 space-y-8 font-sans">
              
              {/* INFINITE MARQUEE CAROUSEL */}
              <div className="w-full bg-slate-100/80 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden relative">
                <div className="mb-3 text-center">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 font-bold flex items-center justify-center gap-2">
                    <Sparkles size={12} /> Gallery Snapshot Spotlight
                  </span>
                </div>

                <div className="relative flex overflow-x-hidden group">
                  <div className="flex gap-4 animate-marquee-reverse whitespace-nowrap py-1">
                    {[...journeyImages, ...journeyImages, ...journeyImages].map((img, idx) => (
                      <div
                        key={idx}
                        className="relative w-44 sm:w-52 h-28 sm:h-32 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700/80 shrink-0 shadow-md group/card"
                      >
                        <img
                          src={img.src}
                          alt={img.caption}
                          className="w-full h-full object-cover object-top group-hover/card:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90 p-2 flex items-end">
                          <p className="text-[10px] font-mono text-cyan-300 truncate font-semibold">
                            {img.caption}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* TIMELINE LIST */}
              <div className="space-y-8">
                
                {/* 1. PERSONAL ORIGIN & HIGH SCHOOL FOUNDATION */}
                <div className="relative pl-8 border-l-2 border-cyan-500/40 group">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-cyan-500 border-4 border-white dark:border-[#0b0f19] shadow-sm group-hover:scale-125 transition-transform duration-300" />

                  {/* Personal Origin & Summary Box */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-slate-100/80 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-800/80 backdrop-blur-md shadow-sm mb-4">
                    <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed mb-3">
                      I am <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500">Tsegaye Mekonnen</span>, a Computer Science student at Injibara University, Ethiopia. My journey into tech began with a simple curiosity about how websites work, and it quickly grew into a burning passion for creating digital experiences that are both functional and beautiful.
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      As a full-stack engineer, I specialize in building responsive frontend interfaces with <span className="font-semibold text-cyan-600 dark:text-cyan-400">React.js, Vite, and Tailwind CSS</span>, coupled with robust, scalable backends built using <span className="font-semibold text-indigo-600 dark:text-indigo-400">Node.js, Express, PHP, MySQL, and Firebase</span>.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-slate-100 group-hover:text-cyan-500 transition-colors">
                      Secondary & High School Academic Foundations
                    </h4>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 font-bold border border-cyan-500/20">
                      High School Era
                    </span>
                  </div>

                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-3 flex items-center gap-1.5">
                    <Calendar size={13} className="text-cyan-500 shrink-0" />
                    <span>Focus: Mathematics, Physics, Chemistry</span>
                  </p>

                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Developed a strong passion for technology, mathematics, and structured logic during secondary school. Built fundamental analytical skills and problem-solving habits that established the groundwork for higher education in Computer Science and software engineering.
                  </p>
                </div>

                {/* 2. UNIVERSITY ENROLLMENT & CORE CS */}
                <div className="relative pl-8 border-l-2 border-violet-500/40 group">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-violet-500 border-4 border-white dark:border-[#0b0f19] shadow-sm" />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-slate-100">
                      Injibara University — Computer Science Program
                    </h4>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 font-bold border border-violet-500/20">
                      Class of 2026
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                    <Calendar size={13} className="text-violet-500" />
                    <span>Data Structures, Algorithms, Networking & OS</span>
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Admitted to Injibara University in the Department of Computer Science. Rigorously studied core computer science principles including Object-Oriented Programming (C++ & Java), Relational Databases (MySQL), Computer Networks, Automata Theory, and Operating Systems.
                  </p>
                </div>

                {/* 3. FULL STACK & MERN DEVELOPMENT */}
                <div className="relative pl-8 border-l-2 border-fuchsia-500/40 group">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-fuchsia-500 border-4 border-white dark:border-[#0b0f19] shadow-sm" />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-slate-100">
                      Full-Stack MERN Engineering Specialization
                    </h4>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 font-bold border border-fuchsia-500/20">
                      MERN & PHP Stack
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                    <Calendar size={13} className="text-fuchsia-500" />
                    <span>React.js, Node.js, Express.js, MongoDB, Tailwind CSS & PHP</span>
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Transformed academic theory into real-world production applications. Engineered several projects including Amazon & Netflix clones, Academic Advising Systems, and House Renting System platforms featuring role-based authorization, RESTful APIs, and cloud deployments.
                  </p>
                </div>

                {/* 4. SENIOR YEAR & PROFESSIONAL READINESS */}
                <div className="relative pl-8 border-l-2 border-emerald-500/40 group">
                  <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-emerald-500 border-4 border-white dark:border-[#0b0f19] shadow-sm" />
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <h4 className="font-extrabold text-base sm:text-lg text-slate-900 dark:text-slate-100">
                      Senior CS Student & Professional Ready
                    </h4>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold border border-emerald-500/20">
                      Present // Senior Year
                    </span>
                  </div>
                  <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                    <Calendar size={13} className="text-emerald-500" />
                    <span>Injibara University Senior Candidate</span>
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    Currently finalizing senior university studies while actively building advanced portfolio systems and preparing for full-stack web developer roles and industry internships.
                  </p>
                </div>

              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50/80 dark:bg-slate-900/80 flex justify-end">
              <button
                onClick={() => setIsJourneyOpen(false)}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
              >
                Close Journey
              </button>
            </div>

          </div>
        </div>
      )}

      {/* MARQUEE REVERSE KEYFRAMES */}
      <style>{`
        @keyframes marquee-reverse {
          0% { transform: translateX(-50%); }
          100% { transform: translateX(0%); }
        }
        .animate-marquee-reverse {
          display: flex;
          width: 200%;
          animation: marquee-reverse 20s linear infinite;
        }
        .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
        @keyframes hud-scan {
          0% { top: 10%; opacity: 0; }
          20% { opacity: 0.6; }
          80% { opacity: 0.6; }
          100% { top: 90%; opacity: 0; }
        }
        .animate-hud-scan {
          animation: hud-scan 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}