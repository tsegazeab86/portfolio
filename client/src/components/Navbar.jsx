
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa' 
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

    const onKey = (e) => e.key === 'Escape' && setOpen(false)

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
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-border bg-bg/80 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      <nav
        className="container-x flex h-16 items-center justify-between"
        aria-label="Primary"
      >
        <Link
          to="/"
          onClick={() => setOpen(false)}
          className="font-display text-lg font-bold tracking-tight"
          aria-label={`${profile.name} home`}
        >
          <span className="text-gradient">TZ</span>
          <span className="ml-2 hidden sm:inline">{profile.name}</span>
        </Link>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = isHome && active === link.id

            return (
              <li key={link.id}>
                <a
                  href={linkTo(link.id)}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-text'
                      : 'text-muted hover:text-text'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-surface-2"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Social icons, theme toggle and mobile menu */}
        <div className="flex items-center gap-2">
          <a
            href="https://github.com/tsegazeab86"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            title="GitHub"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted transition duration-300 hover:-translate-y-1 hover:text-text"
          >
            <FaGithub size={18} />
          </a>

          <a
            href="https://www.linkedin.com/in/tsegish86/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
            title="LinkedIn"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface text-muted transition duration-300 hover:-translate-y-1 hover:text-text"
          >
            <FaLinkedin size={18} />
          </a>

          <ThemeToggle />

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-border bg-surface lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-border bg-bg/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="container-x flex flex-col py-4">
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
                    className={`block rounded-xl px-4 py-3 font-medium ${
                      isHome && active === link.id
                        ? 'bg-surface-2 text-text'
                        : 'text-muted'
                    }`}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Social links in mobile menu */}
            <div className="container-x flex items-center gap-3 pb-5">
              <a
                href="https://github.com/tsegazeab86"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted transition hover:text-text"
              >
                <Github size={18} />
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/tsegish86/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm text-muted transition hover:text-text"
              >
                <FaLinkedin size={18} />
                LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
