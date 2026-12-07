import React from 'react'
import { ArrowUp, Mail, Heart, Sparkles } from 'lucide-react'
import {
  FaGithub,
  FaLinkedin,
  FaTelegram,
  FaTwitter,
  FaYoutube,
  FaTiktok,
} from 'react-icons/fa6'
import { profile } from '../data/profile'

const year = new Date().getFullYear()

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const socialLinks = [
    {
      name: 'GitHub',
      icon: FaGithub,
      url: profile.github || 'https://github.com/tsegazeab86',
      hoverStyle: 'hover:bg-slate-800 hover:text-white hover:border-slate-500',
    },
    {
      name: 'LinkedIn',
      icon: FaLinkedin,
      url: profile.linkedin || 'https://www.linkedin.com/in/tsegish86/',
      hoverStyle: 'hover:bg-blue-600 hover:text-white hover:border-blue-400',
    },
    {
      name: 'Telegram',
      icon: FaTelegram,
      url: profile.telegram || 'https://t.me/Tsegazzeab2020',
      hoverStyle: 'hover:bg-sky-500 hover:text-white hover:border-sky-300',
    },
    {
      name: 'Twitter / X',
      icon: FaTwitter,
      url: profile.twitter || 'https://twitter.com',
      hoverStyle: 'hover:bg-slate-900 dark:hover:bg-slate-200 hover:text-white dark:hover:text-slate-950',
    },
    {
      name: 'YouTube',
      icon: FaYoutube,
      url: profile.youtube || 'https://inspire tech',
      hoverStyle: 'hover:bg-red-600 hover:text-white hover:border-red-400',
    },
    {
      name: 'TikTok',
      icon: FaTiktok,
      url: profile.tiktok || 'https://www.tiktok.com/@insppiretech2026',
      hoverStyle: 'hover:bg-gradient-to-r hover:from-cyan-500 hover:to-fuchsia-600 hover:text-white',
    },
    {
      name: 'Email',
      icon: Mail,
      url: `mailto:${profile.email || 'tsegazeab860@gmail.com'}`,
      hoverStyle: 'hover:bg-emerald-600 hover:text-white hover:border-emerald-400',
      isMail: true,
    },
  ]

  return (
    <footer className="relative border-t border-slate-200 dark:border-slate-800/80 bg-slate-100 dark:bg-[#070a12] text-slate-700 dark:text-slate-300 pt-16 pb-10 transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 pb-12 border-b border-slate-200 dark:border-slate-800/60">
          
          {/* Brand Info */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full p-[1.5px] bg-gradient-to-tr from-cyan-400 via-violet-500 to-fuchsia-500 shadow-md">
                <img
                  src="/images/1.jpg"
                  alt="Logo"
                  className="w-full h-full object-cover rounded-full bg-slate-950"
                />
              </div>
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 bg-clip-text text-transparent">
                {profile.name || 'Tsegaye Mekonnen'}
              </span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm font-normal">
              Full-Stack Developer crafting fast, scalable, and intuitive web applications with the modern MERN stack.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-col items-center md:items-start space-y-3">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-cyan-600 dark:text-cyan-400 font-semibold bg-cyan-100 dark:bg-cyan-950/40 border border-cyan-300 dark:border-cyan-800/40 px-3 py-1 rounded-full shadow-sm">
              <Sparkles size={12} className="text-cyan-500 animate-pulse" />
              <span>Let's Connect & Collaborate</span>
            </div>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 max-w-md pt-1">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target={social.isMail ? '_self' : '_blank'}
                    rel="noreferrer"
                    aria-label={social.name}
                    className={`group relative inline-flex items-center gap-2 h-10 px-3.5 rounded-full border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900/90 text-slate-700 dark:text-slate-300 font-medium transition-all duration-300 shadow-sm hover:-translate-y-0.5 overflow-hidden ${social.hoverStyle}`}
                  >
                    <Icon className="text-base transition-transform duration-300 group-hover:scale-110" />
                    <span className="max-w-0 overflow-hidden whitespace-nowrap text-xs font-mono font-bold opacity-0 transition-all duration-300 ease-out group-hover:max-w-xs group-hover:opacity-100">
                      {social.name}
                    </span>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-slate-300 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-cyan-500 transition-all duration-300 shadow-sm hover:-translate-y-0.5"
          >
            <span>Back to top</span>
            <ArrowUp size={15} className="text-cyan-500 group-hover:-translate-y-1 transition-transform duration-300" />
          </button>

        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <p>© {year} {profile.name || 'Tsegaye Mekonnen'}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Built with <Heart size={13} className="text-rose-500 fill-rose-500 animate-pulse" /> using React & Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}