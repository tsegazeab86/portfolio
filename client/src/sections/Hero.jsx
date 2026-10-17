import React, { useState, useEffect, useRef } from 'react'
import {
  FileText,
  Download,
  X,
  Eye,
  Sparkles,
  Terminal,
  Code2,
  RotateCw,
  Globe2,
  Cpu,
} from 'lucide-react'

// --- Animated Typing Effect Component ---
const Typewriter = ({ strings, speed = 80, delay = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0)
  const [currentText, setCurrentText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const fullText = strings[currentTextIndex]

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1))
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), delay)
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1))
        if (currentText === '') {
          setIsDeleting(false)
          setCurrentTextIndex((prev) => (prev + 1) % strings.length)
        }
      }
    }, isDeleting ? speed / 2 : speed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentTextIndex, strings, speed, delay])

  return (
    <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-400 bg-clip-text text-transparent font-black">
      {currentText}
      <span className="animate-pulse text-cyan-400 font-normal">|</span>
    </span>
  )
}

// --- Interactive 360 Degree Rotational Drag Hook ---
const use360Rotation = () => {
  const [rotation, setRotation] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const startXRef = useRef(0)
  const currentRotRef = useRef(0)

  const handleMouseDown = (e) => {
    setIsDragging(true)
    startXRef.current = e.clientX
  }

  const handleMouseMove = (e) => {
    if (!isDragging) return
    const deltaX = e.clientX - startXRef.current
    const newRot = currentRotRef.current + deltaX * 0.8
    setRotation(newRot)
  }

  const handleMouseUp = () => {
    if (isDragging) {
      setIsDragging(false)
      currentRotRef.current = rotation
    }
  }

  return {
    rotation,
    isDragging,
    bind: {
      onMouseDown: handleMouseDown,
      onMouseMove: handleMouseMove,
      onMouseUp: handleMouseUp,
      onMouseLeave: handleMouseUp,
    },
  }
}

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false)
  const rotate360Props = use360Rotation()

  const techStack = [
    { name: 'React.js', color: 'from-cyan-500 to-blue-500', icon: '⚛️' },
    { name: 'Node.js', color: 'from-green-500 to-emerald-600', icon: '🟢' },
    { name: 'Express.js', color: 'from-gray-400 to-slate-200', icon: '🚂' },
    { name: 'MongoDB', color: 'from-emerald-500 to-teal-700', icon: '🍃' },
    { name: 'Tailwind CSS', color: 'from-sky-400 to-indigo-500', icon: '🎨' },
    { name: 'PHP', color: 'from-indigo-400 to-purple-600', icon: '🐘' },
    { name: 'MySQL', color: 'from-blue-600 to-amber-600', icon: '🐬' },
    { name: 'Vite', color: 'from-purple-500 to-pink-500', icon: '⚡' },
    { name: 'Git & GitHub', color: 'from-orange-500 to-red-600', icon: '🐙' },
    { name: 'Firebase', color: 'from-amber-400 to-orange-500', icon: '🔥' },
  ]

  const dynamicTitles = [' MERN-STACK Developer', '  Student ']

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#070a12] text-slate-900 dark:text-slate-100 font-sans relative overflow-x-hidden transition-colors duration-500">
      
      {/* Ambient Glow Effects */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-cyan-600/15 rounded-full blur-[160px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-[650px] h-[650px] bg-violet-600/15 rounded-full blur-[180px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-1/3 w-[500px] h-[500px] bg-fuchsia-600/15 rounded-full blur-[150px] pointer-events-none -z-10"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none -z-10"></div>

      {/* HERO SECTION */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-10 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT CONTENT COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left z-10">
            
            {/* Status Pill */}
            {/* <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 dark:bg-cyan-950/40 backdrop-blur-md shadow-sm"> */}
              {/* <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
              </span> */}
              {/* <span className="text-xs font-mono font-semibold text-cyan-600 dark:text-cyan-300">
                Available for Projects & Hiring
              </span> */}
            {/* </div> */}

            <div className="space-y-3 w-full">
              <h2 className="text-sm font-mono tracking-widest text-cyan-600 dark:text-cyan-400 uppercase font-bold flex items-center gap-2">
                <Terminal size={16} className="text-cyan-500" />
                <span>Hello,I'm</span>
              </h2>

 <h1 className="text-lg sm:text-xl lg:text-2xl font-black tracking-tight leading-tight"> 
  <span className="bg-gradient-to-r from-cyan-400 via-indigo-400 to-violet-400 bg-clip-text text-transparent"> 
    Tsegaye Mekonnen 
  </span> 
</h1>

<div className="text-xs sm:text-sm font-mono font-semibold h-6 flex items-center text-slate-500 dark:text-slate-400">
  <Typewriter strings={dynamicTitles} speed={90} delay={2000} />
</div>


            </div>

            {/* <p className="text-slate-600 dark:text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              I specialize in engineering high-performance, responsive, and secure web architectures using the <span className="text-cyan-600 dark:text-cyan-400 font-semibold border-b border-cyan-500/30">MERN Stack</span>. Final-year Computer Science student at <span className="text-violet-600 dark:text-violet-400 font-semibold border-b border-violet-500/30">Injibara University</span> focused on modern web apps and elegant UI/UX.
            </p> */}

            {/* Feature Pills
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full max-w-xl pt-1">
              <div className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 backdrop-blur-md">
                <Code2 size={16} className="text-cyan-500" />
                <span className="text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">Clean Code</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 backdrop-blur-md">
                <Cpu size={16} className="text-violet-500" />
                <span className="text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">Scalable APIs</span>
              </div>
              <div className="flex items-center gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/60 dark:bg-slate-900/50 backdrop-blur-md col-span-2 sm:col-span-1">
                <Globe2 size={16} className="text-fuchsia-500" />
                <span className="text-xs font-mono text-slate-700 dark:text-slate-300 font-medium">Modern Web</span>
              </div>
            </div> */}

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3 w-full sm:w-auto">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 shadow-xl shadow-cyan-500/20 transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <Eye className="w-4 h-4 text-cyan-200 group-hover:scale-110 transition-transform" />
                <span>Explore Projects</span>
              </a>

            

              <a
                href="/cv/Tsega-Zeab-CV.pdf"
                download="Tsega-Zeab-CV.pdf"
                className="group relative inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-white 
                  bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 
                  shadow-lg shadow-violet-600/20 hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto"
              >
                <span>Download Resume</span>
                <Download className="w-4 h-4 text-violet-200 group-hover:translate-y-0.5 transition-transform" />
              </a>
            </div>
          </div>

          {/* RIGHT COLUMN: COMPACT HEIGHT 360-DEGREE CARD FRAME */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 via-violet-500/30 to-fuchsia-500/30 rounded-[2.25rem] blur-2xl transform scale-95 pointer-events-none"></div>

            {/* Compact Container */}
            <div
              {...rotate360Props.bind}
              style={{
                transform: `perspective(1000px) rotateY(${rotate360Props.rotation}deg)`,
                transition: rotate360Props.isDragging ? 'none' : 'transform 0.5s ease-out',
              }}
              className="relative w-full max-w-xs sm:max-w-sm rounded-[2rem] p-[2.5px] shadow-2xl shadow-cyan-950/30 group cursor-grab active:cursor-grabbing overflow-hidden"
            >
              {/* Continuous 360 Chromatic Gradient Border Ring */}
              <div className="absolute -inset-[100%] animate-spin-slow bg-[conic-gradient(from_0deg,#06b6d4,#3b82f6,#8b5cf6,#d946ef,#06b6d4)] pointer-events-none" />

              <div className="relative bg-white dark:bg-[#0b0f19] rounded-[1.85rem] overflow-hidden p-3.5 sm:p-4 flex flex-col items-center z-10">
                
                {/* Compact Code Header Bar */}
                <div className="w-full flex items-center justify-between pb-2 mb-2 border-b border-slate-200 dark:border-slate-800/80 font-mono text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                    <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                    <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-slate-500 dark:text-slate-400">
                    <RotateCw size={11} className="text-cyan-500 animate-spin" />
                    <span>360° Drag View</span>
                  </div>
                  <div className="text-[10px] text-cyan-600 dark:text-cyan-400 bg-cyan-100 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-800/50 px-2 py-0.5 rounded-md font-semibold">
                    MERN Dev
                  </div>
                </div>

                {/* Profile Avatar Frame - DECREASED HEIGHT (aspect-[4/3.6]) */}
                <div className="relative w-full aspect-[4/3.6] rounded-xl overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800/80 shadow-inner group/img flex items-center justify-center p-1">
                  <img
                    src="/images/tt.png"
                    alt="Tsegaye Mekonnen"
                    className="w-full h-full object-cover object-left-top rounded-lg group-hover/img:scale-105 transition-transform duration-700 ease-out select-none"
                    draggable="false"
                  />

                  {/* Bottom Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none rounded-lg" />

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
                    <div className="bg-white/95 dark:bg-slate-950/85 backdrop-blur-md px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700/60 flex items-center gap-1 shadow-md">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                      <span className="text-[10px] font-mono font-bold text-slate-800 dark:text-slate-200">Full-Stack Dev</span>
                    </div>

                    <div className="bg-white/95 dark:bg-slate-950/85 backdrop-blur-md px-2 py-0.5 rounded-lg border border-slate-200 dark:border-slate-700/60 text-[10px] font-mono font-bold text-cyan-600 dark:text-cyan-300 shadow-md">
                      Ethiopia 🇪🇹
                    </div>
                  </div>
                </div>

                {/* Floating Tech Badges */}
                <div className="absolute -top-2 -right-2 bg-white dark:bg-slate-900/90 border border-cyan-500/40 px-2.5 py-1 rounded-lg backdrop-blur-md shadow-lg flex items-center gap-1 text-[10px] font-mono font-bold text-cyan-600 dark:text-cyan-300 animate-bounce">
                  <span>⚛️</span> React.js
                </div>

                <div className="absolute bottom-8 -left-3 bg-white dark:bg-slate-900/90 border border-emerald-500/40 px-2.5 py-1 rounded-lg backdrop-blur-md shadow-lg flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-600 dark:text-emerald-300">
                  <span>🟢</span> Node.js / Express
                </div>

                {/* Card Subtitle Metadata */}
                <div className="mt-2.5 w-full flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-slate-400 px-1">
                  <span>CS @ Injibara University</span>
                  <span className="text-violet-600 dark:text-violet-400 font-bold">Class of 2026</span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* MARQUEE BANNER */}
      <section className="border-y border-slate-200 dark:border-slate-800/80 bg-slate-100/80 dark:bg-slate-950/60 py-4 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-2 text-center">
          <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 dark:text-slate-400 font-bold flex items-center justify-center gap-2">
            <Sparkles size={13} className="text-cyan-500 animate-pulse" />
            <span>Tech Stack & Core Engineering Toolkit</span>
          </span>
        </div>

        <div className="relative flex overflow-x-hidden group">
          <div className="flex gap-3.5 animate-marquee whitespace-nowrap py-0.5">
            {[...techStack, ...techStack].map((tech, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-900/90 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 text-xs font-mono font-semibold hover:border-cyan-500/50 hover:scale-105 transition-all shadow-sm"
              >
                <span className="text-xs">{tech.icon}</span>
                <span className={`bg-gradient-to-r ${tech.color} bg-clip-text text-transparent font-bold`}>
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RESUME MODAL POPUP */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-white dark:bg-[#0c101d] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 text-slate-800 dark:text-slate-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-500 dark:text-cyan-400" />
                <h3 className="font-bold text-lg text-slate-900 dark:text-slate-100">Curriculum Vitae (Resume)</h3>
              </div>
              <button
                onClick={() => setIsResumeOpen(false)}
                className="p-1 rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4 font-sans text-sm">
              <div className="p-4 rounded-xl bg-slate-100 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                <h4 className="font-bold text-slate-900 dark:text-slate-100 text-base">Tsegaye Mekonnen (Tsega Zeab)</h4>
                <p className="text-xs text-cyan-600 dark:text-cyan-400 font-mono font-semibold">Full-Stack MERN Developer & Computer Science Senior</p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                  Specialized in modern frontends (React.js, Tailwind CSS), scalable backends (Node.js, Express.js, PHP), and relational/non-relational database design (MySQL, MongoDB).
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setIsResumeOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
              >
                Close
              </button>

              <a
                href="/Tsega-Zeab-CV.pdf"
                download="Tsega-Zeab-CV.pdf"
                className="inline-flex items-center gap-2 px-5 py-2 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 shadow-md shadow-cyan-500/20 transition-all hover:scale-[1.02]"
              >
                <Download className="w-4 h-4" />
                <span>Download PDF Resume</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* CUSTOM CSS KEYFRAMES */}
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: 200%;
          animation: marquee 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </div>
  )
}