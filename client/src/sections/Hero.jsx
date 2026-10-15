import React, { useState, useEffect } from 'react';
import {
  Code,
  Mail,
  CheckCircle,
  Copy,
  Sparkles,
  GraduationCap,
  Layers,
  ChevronRight,
  FileText,
  Check,
  Cpu,
  Database,
  Globe,
  ArrowRight,
  FolderOpen,
  Download,
  X
} from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons.jsx';

// --- Animated Typing Effect Component ---
const Typewriter = ({ strings, speed = 80, delay = 2000 }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = strings[currentTextIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), delay);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        if (currentText === '') {
          setIsDeleting(false);
          setCurrentTextIndex((prev) => (prev + 1) % strings.length);
        }
      }
    }, isDeleting ? speed / 2 : speed);

    return () => clearTimeout(timeout);
  }, [currentText, isDeleting, currentTextIndex, strings, speed, delay]);

  return (
    <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent font-extrabold">
      {currentText}
      <span className="animate-pulse text-cyan-400 font-normal">|</span>
    </span>
  );
};

// --- Tilt Card Effect Hook ---
const useTilt = () => {
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -12;
    const rotateY = ((x - centerX) / centerX) * 12;

    setTransform(`perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return { transform, handleMouseMove, handleMouseLeave };
};

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  const tiltProps = useTilt();
 

  // Tech Stacks for Marquee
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
  ];

  const dynamicTitles = [
    'Full-Stack MERN Developer',
     'Computer Scientist',
   ];

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 font-sans relative overflow-x-hidden transition-colors duration-300">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none -z-10 animate-pulse"></div>
      <div className="absolute top-1/3 right-10 w-[600px] h-[600px] bg-violet-600/15 rounded-full blur-[160px] pointer-events-none -z-10"></div>
      <div className="absolute bottom-10 left-1/3 w-[450px] h-[450px] bg-fuchsia-600/10 rounded-full blur-[130px] pointer-events-none -z-10"></div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:36px_36px] pointer-events-none -z-10"></div>

      {/* --- HERO MAIN SECTION (HEADER REMOVED) --- */}
      <section className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-10 pt-12 pb-20 lg:pt-20 lg:pb-24">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT CONTENT COLUMN */}
          <div className="lg:col-span-7 flex flex-col items-start space-y-6 text-left">
            
            {/* Availability Status Badge */}
            {/* <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold backdrop-blur-md shadow-sm shadow-emerald-500/10">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              <span>Available for Internship & Freelance Projects</span>
            </div> */}

            {/* Headline with Typing Effect */}
            <div className="space-y-2 w-full">
              <h2 className="text-sm font-mono tracking-wider text-cyan-400 uppercase font-semibold flex items-center gap-2">
                {/* <Sparkles className="w-4 h-4 text-cyan-400" /> */}
                Hi, I'm
              </h2>
 <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
  <span className="bg-gradient-to-r from-red-500 via-rose-200 to-white bg-clip-text text-transparent animate-gradient inline-block">
    Tsegaye Mekonnen
  </span>
</h1>       <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold h-14 sm:h-12 flex items-center">
                <Typewriter strings={dynamicTitles} speed={100} delay={2200} />
              </div>
            </div>

            {/* Bio Description */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
              I build fast, responsive, secure, and scalable web applications with modern web technologies like the <span className="text-cyan-300 font-semibold">MERN Stack</span>. Final-year Computer Science student at <span className="text-violet-300 font-semibold">Injibara University</span> passionate about clean code and modern web design.
            </p>

            {/* Quick Meta Tags / Highlights */}
            <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-lg">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                Injibara, Ethiopia
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-lg">
                <GraduationCap className="w-3.5 h-3.5 text-violet-400" />
                CS Senior 2026
              </div>
              <div className="flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-lg">
                <Cpu className="w-3.5 h-3.5 text-fuchsia-400" />
                Full-Stack Architecture
              </div>
            </div>

            {/* Call To Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 w-full sm:w-auto"
              >
                <span>View My Work</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <button
                onClick={() => setIsResumeOpen(true)}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-slate-900/90 border border-slate-800 hover:border-slate-700 hover:bg-slate-800/80 transition-all duration-300 w-full sm:w-auto"
              >
                <FileText className="w-4 h-4 text-violet-400" />
                <span>My CV / Resume</span>
              </button>

             
            </div>

         
          </div>

          {/* RIGHT INTERACTIVE PROFILE CONTAINER WITH COMPACT IMAGE */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            
            {/* Ambient Backlight Glow for Avatar */}
            <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/30 via-violet-500/30 to-fuchsia-500/30 rounded-3xl blur-2xl transform scale-95 pointer-events-none"></div>

            <div
              onMouseMove={tiltProps.handleMouseMove}
              onMouseLeave={tiltProps.handleMouseLeave}
              style={{ transform: tiltProps.transform, transition: 'transform 0.15s ease-out' }}
              className="relative w-full max-w-xs sm:max-w-sm rounded-3xl p-[2px] bg-gradient-to-tr from-cyan-500 via-indigo-500 to-fuchsia-500 shadow-2xl shadow-cyan-950/50 group cursor-pointer"
            >
              <div className="relative bg-[#0b0f19] rounded-[22px] overflow-hidden p-4 flex flex-col items-center">
                
                {/* Code Window Header Mockup */}
                <div className="w-full flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-800/80">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80 inline-block"></span>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">tsega_zeab.dev</span>
                  <div className="text-[10px] font-mono text-cyan-400 bg-cyan-950/60 border border-cyan-800/50 px-2 py-0.5 rounded">
                    MERN Stack
                  </div>
                </div>

           {/* Profile Avatar Frame */}
<div className="relative w-full max-h-[360px] rounded-2xl overflow-hidden bg-slate-900/60 border border-slate-800 shadow-inner group flex items-center justify-center p-2">
  {/* Photo Container */}
  <img
    src="/images/profile.jpg"
    alt="Tsegaye Mekonnen"
    className="w-full h-full object-contain object-center group-hover:scale-105 transition-transform duration-500 rounded-xl"
  />
  
  {/* Subtle Overlay */}
  <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19]/90 via-transparent to-transparent pointer-events-none"></div>

  {/* Badges Overlay over Image */}
  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between z-10">
    <div className="bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-700/60 flex items-center gap-1.5">
      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
      <span className="text-[11px] font-mono font-medium text-slate-200">Full-Stack Dev</span>
    </div>

    <div className="bg-slate-950/80 backdrop-blur-md px-2 py-1 rounded-lg border border-slate-700/60 text-[11px] font-mono text-cyan-300">
      Ethiopia 🇪🇹
    </div>
  </div>
</div>

                {/* Floating Tech Badges attached to Card */}
                <div className="absolute -top-3 -right-3 bg-slate-900/90 border border-cyan-500/40 px-3 py-1.5 rounded-xl backdrop-blur-md shadow-lg flex items-center gap-1.5 text-[11px] font-mono text-cyan-300 animate-bounce">
                  <span>⚛️</span> React.js
                </div>

                <div className="absolute bottom-10 -left-4 bg-slate-900/90 border border-emerald-500/40 px-3 py-1.5 rounded-xl backdrop-blur-md shadow-lg flex items-center gap-1.5 text-[11px] font-mono text-emerald-300">
                  <span>🟢</span> Node.js / Express
                </div>

                {/* Footer Quote / Tech Tagline */}
                <div className="mt-3 w-full flex items-center justify-between text-[11px] font-mono text-slate-400 px-1">
                  <span className="text-slate-500">Computer Science</span>
                  <span className="text-violet-400">Class of 2026</span>
                </div>

              </div>
            </div>

          </div>

        </div>

     

      </section>

      {/* --- TECH STACK INFINITE MARQUEE BANNER --- */}
      <section className="border-y border-slate-800/80 bg-slate-950/60 py-5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-2.5 text-center">
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-400">
            Tech Stack & Tools I Build With
          </span>
        </div>

        <div className="relative flex overflow-x-hidden group">
          <div className="flex gap-4 animate-marquee whitespace-nowrap py-1">
            {[...techStack, ...techStack].map((tech, index) => (
              <div
                key={index}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 text-slate-300 text-xs font-mono font-medium hover:border-slate-700 hover:scale-105 transition-all shadow-sm"
              >
                <span className="text-sm">{tech.icon}</span>
                <span className={`bg-gradient-to-r ${tech.color} bg-clip-text text-transparent font-semibold`}>
                  {tech.name}
                </span>
              </div>
            ))}
          </div>

          <div className="absolute top-0 bottom-0 left-0 w-20 bg-gradient-to-r from-[#090d16] to-transparent pointer-events-none z-10"></div>
          <div className="absolute top-0 bottom-0 right-0 w-20 bg-gradient-to-l from-[#090d16] to-transparent pointer-events-none z-10"></div>
        </div>
      </section>

      {/* --- RESUME MODAL PREVIEW POPUP --- */}
      {isResumeOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-[#0d1322] border border-slate-800 rounded-2xl shadow-2xl overflow-hidden p-6 text-slate-200">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-cyan-400" />
                <h3 className="font-bold text-lg text-slate-100">Curriculum Vitae (Resume)</h3>
              </div>
              <button
                onClick={() => setIsResumeOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 space-y-4 font-sans text-sm">
              <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800">
                <h4 className="font-bold text-slate-100 text-base">Tsegaye Mekonnen (Tsega Zeab)</h4>
                <p className="text-xs text-cyan-400 font-mono">Full-Stack MERN Developer & Computer Science Student</p>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Passionate about crafting dynamic web interfaces, building scalable backend APIs, and solving real-world software engineering challenges.
                </p>
              </div>

              <div className="space-y-2">
                <h5 className="text-xs font-mono uppercase text-slate-400">Core Highlights:</h5>
                <ul className="text-xs space-y-1.5 text-slate-300 list-disc list-inside">
                  <li>Specialized in React.js, Node.js, Express, MongoDB, Tailwind CSS, PHP & MySQL</li>
                  <li>4th Year Senior Computer Science student at Injibara University, Ethiopia</li>
                  <li>Experience developing responsive web apps with robust REST API integrations</li>
                </ul>
              </div>
            </div>

         {/* Modal Footer Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <button
                onClick={() => setIsResumeOpen(false)}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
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

      {/* --- INLINE CSS ANIMATIONS FOR MARQUEE --- */}
  
  {/* --- INLINE CSS ANIMATIONS --- */}
      <style>{`
        @keyframes gradientMove {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient {
          background-size: 200% auto !important;
          animation: gradientMove 3.5s ease infinite !important;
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
  );
}