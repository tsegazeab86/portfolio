import { ArrowUp, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 sm:flex-row">
        <p className="text-sm text-muted">
          © {year} {profile.name}. Built with the MERN stack.
        </p>
        <div className="flex items-center gap-3">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="text-muted transition hover:text-accent">
            <GithubIcon />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-muted transition hover:text-accent">
            <LinkedinIcon />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="text-muted transition hover:text-accent">
            <Mail size={20} />
          </a>
          <a href="/#home" aria-label="Back to top" className="ml-2 grid h-9 w-9 place-items-center rounded-full border border-border transition hover:border-accent">
            <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  )
}
