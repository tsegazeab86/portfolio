import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, ExternalLink, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import { FaGithub, FaLinkedin } from 'react-icons/fa6'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { profile } from '../data/profile'
import { getErrorMessage, portfolioApi } from '../services/api'

const initial = { name: '', email: '', message: '', website: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateContact(v) {
  const e = {}
  const name = v.name.trim()
  if (name.length < 2 || name.length > 80) e.name = 'Name must be 2–80 characters.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.'
  const msg = v.message.trim()
  if (msg.length < 10 || msg.length > 3000) e.message = 'Message must be 10–3000 characters.'
  return e
}

export default function Contact() {
  const [values, setValues] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ type: 'idle', message: '' })

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    const clientErrors = validateContact(values)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) {
      setStatus({ type: 'error', message: 'Please correct the highlighted fields.' })
      return
    }
    setStatus({ type: 'loading', message: '' })
    try {
      const res = await portfolioApi.sendMessage({
        name: values.name.trim(),
        email: values.email.trim(),
        message: values.message.trim(),
        website: values.website,
      })
      setValues(initial)
      setStatus({ type: 'success', message: res.message || 'Message sent successfully!' })
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors)
      setStatus({ type: 'error', message: getErrorMessage(err) })
    }
  }

  const locationQuery = encodeURIComponent(profile.location || 'Injibara, Ethiopia')
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${locationQuery}`

  const channels = [
    {
      icon: Mail,
      label: 'Email',
      value: profile.email || 'tsegaye@example.com',
      href: `mailto:${profile.email}`,
      hoverStyle: 'hover:border-cyan-500/50 hover:shadow-cyan-500/10',
      badgeColor: 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20',
    },
    {
      icon: FaGithub,
      label: 'GitHub',
      value: profile.github ? profile.github.replace('https://', '') : 'github.com/tsegazeab86',
      href: profile.github || 'https://github.com/tsegazeab86',
      hoverStyle: 'hover:border-slate-500/50 hover:shadow-slate-500/10',
      badgeColor: 'bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 border-slate-300 dark:border-slate-700',
    },
    {
      icon: FaLinkedin,
      label: 'LinkedIn',
      value: 'Connect on LinkedIn',
      href: profile.linkedin || 'https://www.linkedin.com/in/tsegish86/',
      hoverStyle: 'hover:border-blue-500/50 hover:shadow-blue-500/10',
      badgeColor: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: profile.location || 'Injibara, Ethiopia',
      href: mapsUrl,
      hoverStyle: 'hover:border-fuchsia-500/50 hover:shadow-fuchsia-500/10',
      badgeColor: 'bg-fuchsia-500/10 text-fuchsia-600 dark:text-fuchsia-400 border-fuchsia-500/20',
      isExternal: true,
    },
  ]

  return (
    <section id="contact" className="relative py-20 bg-slate-50 dark:bg-[#090d16] text-slate-900 dark:text-slate-100 transition-colors duration-500 overflow-hidden">
      {/* Background Ambient Glow Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[160px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10">
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project, internship opportunity, or technical inquiry? Drop me a message and let's turn ideas into code."
        />

        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] items-start pt-6">
          
          {/* LEFT COLUMN: CHANNELS */}
          <Reveal direction="left" className="flex flex-col gap-4">
            {channels.map(({ icon: Icon, label, value, href, hoverStyle, badgeColor, isExternal }) => (
              <a
                key={label}
                href={href}
                target={isExternal || href.startsWith('http') ? '_blank' : undefined}
                rel="noreferrer"
                className={`group relative flex items-center justify-between p-4 sm:p-5 rounded-2xl border border-slate-200 dark:border-slate-800/80 bg-white/80 dark:bg-slate-900/60 backdrop-blur-md transition-all duration-300 shadow-sm dark:shadow-md ${hoverStyle} hover:-translate-y-0.5`}
              >
                <div className="flex items-center gap-4 min-w-0">
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl border ${badgeColor} transition-transform duration-300 group-hover:scale-105`}>
                    <Icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</p>
                    <p className="truncate font-semibold text-sm sm:text-base text-slate-800 dark:text-slate-200 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                      {value}
                    </p>
                  </div>
                </div>

                <ExternalLink size={16} className="text-slate-400 dark:text-slate-500 opacity-0 group-hover:opacity-100 group-hover:text-cyan-500 transition-all duration-300 shrink-0 ml-2" />
              </a>
            ))}
          </Reveal>

          {/* RIGHT COLUMN: CONTACT FORM */}
          <Reveal direction="right">
            <form
              onSubmit={onSubmit}
              noValidate
              className="relative flex flex-col gap-5 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-slate-950/80 backdrop-blur-xl shadow-xl dark:shadow-2xl shadow-slate-200/50 dark:shadow-black/40 transition-colors duration-500"
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Name <span className="text-cyan-500">*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    value={values.name}
                    onChange={onChange}
                    autoComplete="name"
                    placeholder="Your name"
                    maxLength={80}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-900/90 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all duration-300 outline-none ${
                      errors.name
                        ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20'
                        : 'border-slate-200 dark:border-slate-800 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20'
                    }`}
                  />
                  {errors.name && <p className="text-xs text-red-500 dark:text-red-400 mt-0.5">{errors.name}</p>}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300">
                    Email <span className="text-cyan-500">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={values.email}
                    onChange={onChange}
                    autoComplete="email"
                    placeholder="you@example.com"
                    maxLength={254}
                    className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-900/90 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all duration-300 outline-none ${
                      errors.email
                        ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20'
                        : 'border-slate-200 dark:border-slate-800 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20'
                    }`}
                  />
                  {errors.email && <p className="text-xs text-red-500 dark:text-red-400 mt-0.5">{errors.email}</p>}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-slate-700 dark:text-slate-300">
                  Message <span className="text-cyan-500">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={onChange}
                  placeholder="Tell me about your project, timeline, or position details..."
                  maxLength={3000}
                  className={`w-full px-4 py-3 rounded-xl border bg-slate-50 dark:bg-slate-900/90 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 transition-all duration-300 outline-none resize-none ${
                    errors.message
                      ? 'border-red-500 focus:border-red-500 ring-2 ring-red-500/20'
                      : 'border-slate-200 dark:border-slate-800 focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/20'
                  }`}
                />
                {errors.message && <p className="text-xs text-red-500 dark:text-red-400 mt-0.5">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={status.type === 'loading'}
                className="group relative inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-cyan-500 via-indigo-600 to-fuchsia-600 hover:from-cyan-400 hover:to-fuchsia-500 shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50 self-start"
              >
                {status.type === 'loading' ? (
                  <>
                    <Loader2 size={16} className="animate-spin text-cyan-200" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={16} className="group-hover:translate-x-0.5 transition-transform" />
                  </>
                )}
              </button>

              <AnimatePresence mode="wait">
                {(status.type === 'success' || status.type === 'error') && (
                  <motion.div
                    key={status.type + status.message}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex items-center gap-2.5 rounded-xl px-4 py-3 text-xs font-mono border ${
                      status.type === 'success'
                        ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                        : 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30'
                    }`}
                  >
                    {status.type === 'success' ? <CheckCircle2 size={16} className="shrink-0" /> : <AlertCircle size={16} className="shrink-0" />}
                    <span>{status.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </Reveal>

        </div>
      </div>
    </section>
  )
}