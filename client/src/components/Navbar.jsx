
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { navLinks, profile } from '../data/profile'
import useActiveSection from '../hooks/useActiveSection'
import ThemeToggle from './ThemeToggle.jsx'

const sectionIds = navLinks.map((l) => l.id)

export default function Navbar() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  const active = useActiveSection(sectionIds, isHome)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return undefined

    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }

    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'

    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const linkTo = (id) => (isHome ? `#${id}` : `/#${id}`)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? 'border-b border-slate-200/80 dark:border-cyan-500/10 bg-white/80 dark:bg-[#090d16]/85 backdrop-blur-xl shadow-md dark:shadow-lg dark:shadow-cyan-950/20'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex h-16 items-center"
        aria-label="Primary"
      >
        {/* Brand Logo */}
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="group relative flex items-center gap-2.5 font-display text-lg font-extrabold tracking-tight shrink-0"
          aria-label={`${profile.name || 'Tsegaye'} home`}
        >
          <div className="relative w-8 h-8 rounded-full p-[1.5px] bg-gradient-to-tr from-cyan-400 via-violet-500 to-fuchsia-500 group-hover:scale-105 transition-transform duration-300 shadow-md shadow-cyan-500/20">
            <img
              src="/images/ts.png"
              alt="Logo"
              className="w-full h-full object-cover rounded-full bg-slate-100 dark:bg-slate-950"
            />
          </div>

          <span className="relative z-10 bg-gradient-to-r from-cyan-500 via-violet-500 to-fuchsia-500 dark:from-cyan-400 dark:via-violet-400 dark:to-fuchsia-400 bg-clip-text text-transparent group-hover:opacity-90 transition-opacity">
            Tsegish.dev
          </span>

          <div className="absolute -inset-2 rounded-lg bg-cyan-500/0 group-hover:bg-cyan-500/10 blur-md transition-all duration-300 -z-10" />
        </Link>

        {/* Desktop Navigation - Right Side */}
        <ul className="hidden items-center gap-1 lg:flex ml-auto bg-slate-100/80 dark:bg-slate-900/60 p-1.5 rounded-full border border-slate-200 dark:border-slate-800/80 backdrop-blur-md">
          {navLinks.map((link) => {
            const isActive = isHome && active === link.id

            return (
              <li key={link.id}>
                <a
                  href={linkTo(link.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`group relative rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'text-cyan-600 dark:text-cyan-300'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100'
                  }`}
                >
                  <span className="relative z-10">{link.label}</span>

                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 z-0 rounded-full bg-cyan-500/15 border border-cyan-500/30 shadow-sm shadow-cyan-500/20"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}

                  <span
                    className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] w-0 bg-gradient-to-r from-cyan-400 to-fuchsia-400 rounded-full transition-all duration-300 group-hover:w-3/4 ${
                      isActive
                        ? 'w-3/4 opacity-100'
                        : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                </a>
              </li>
            )
          })}
        </ul>

        {/* Theme Toggle and Mobile Menu */}
        <div className="flex items-center gap-3 ml-3">
          <ThemeToggle />

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 text-slate-700 dark:text-slate-300 hover:text-cyan-600 dark:hover:text-white hover:border-cyan-500/40 lg:hidden transition-all"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-slate-200 dark:border-slate-800/80 bg-white/95 dark:bg-[#090d16]/95 backdrop-blur-2xl lg:hidden"
          >
            <ul className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.id}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <a
                    href={linkTo(link.id)}
                    onClick={() => setOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                      isHome && active === link.id
                        ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-500/30 text-cyan-600 dark:text-cyan-300'
                        : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-slate-200'
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
