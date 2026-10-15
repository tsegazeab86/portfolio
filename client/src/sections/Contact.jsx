import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Send } from 'lucide-react'
import { useState } from 'react'
import { GithubIcon, LinkedinIcon } from '../components/BrandIcons.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { profile } from '../data/profile'
import { getErrorMessage, portfolioApi } from '../services/api'

const initial = { name: '', email: '', subject: '', message: '', website: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateContact(v) {
  const e = {}
  const name = v.name.trim()
  if (name.length < 2 || name.length > 80) e.name = 'Name must be 2–80 characters.'
  if (!EMAIL_RE.test(v.email.trim())) e.email = 'Enter a valid email address.'
  if (v.subject.trim().length > 150) e.subject = 'Subject must be at most 150 characters.'
  const msg = v.message.trim()
  if (msg.length < 10 || msg.length > 3000) e.message = 'Message must be 10–3000 characters.'
  return e
}

const channels = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: GithubIcon, label: 'GitHub', value: profile.github.replace('https://', ''), href: profile.github },
  { icon: LinkedinIcon, label: 'LinkedIn', value: 'Connect on LinkedIn', href: profile.linkedin },
  { icon: MapPin, label: 'Location', value: profile.location },
]

function Field({ id, label, error, children }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="text-xs text-red-500">{error}</p>}
    </div>
  )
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
        subject: values.subject.trim(),
        message: values.message.trim(),
        website: values.website,
      })
      setValues(initial)
      setStatus({ type: 'success', message: res.message })
    } catch (err) {
      if (err.response?.data?.errors) setErrors(err.response.data.errors)
      setStatus({ type: 'error', message: getErrorMessage(err) })
    }
  }

  const inputProps = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange,
    'aria-invalid': !!errors[name],
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
    className: `input ${errors[name] ? 'border-red-500' : ''}`,
  })

  return (
    <section id="contact" className="section">
      <div className="container-x">
        <SectionHeading eyebrow="Contact" title="Let's build something together" description="Have a project, internship, or idea? Send me a message and I'll get back to you." />
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal direction="left" className="flex flex-col gap-4">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"><Icon size={20} /></span>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
                    <p className="truncate font-medium">{value}</p>
                  </div>
                </>
              )
              return href ? (
                <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="card flex items-center gap-4 p-4 transition hover:-translate-y-1 hover:border-accent">
                  {content}
                </a>
              ) : (
                <div key={label} className="card flex items-center gap-4 p-4">{content}</div>
              )
            })}
          </Reveal>

          <Reveal direction="right">
            <form onSubmit={onSubmit} noValidate className="card flex flex-col gap-5 p-6 sm:p-8">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field id="name" label="Name" error={errors.name}>
                  <input {...inputProps('name')} autoComplete="name" placeholder="Your name" maxLength={80} />
                </Field>
                <Field id="email" label="Email" error={errors.email}>
                  <input {...inputProps('email')} type="email" autoComplete="email" placeholder="you@example.com" maxLength={254} />
                </Field>
              </div>
              <Field id="subject" label="Subject (optional)" error={errors.subject}>
                <input {...inputProps('subject')} placeholder="Project inquiry" maxLength={150} />
              </Field>
              <Field id="message" label="Message" error={errors.message}>
                <textarea {...inputProps('message')} rows={5} placeholder="Tell me about your project..." maxLength={3000} />
              </Field>
              <div aria-hidden="true" className="absolute -left-[9999px]">
                <label htmlFor="website">Website</label>
                <input id="website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={onChange} />
              </div>

              <button type="submit" className="btn-primary self-start" disabled={status.type === 'loading'}>
                {status.type === 'loading' ? <><Loader2 size={16} className="animate-spin" /> Sending...</> : <><Send size={16} /> Send message</>}
              </button>

              <AnimatePresence mode="wait">
                {(status.type === 'success' || status.type === 'error') && (
                  <motion.p
                    key={status.type + status.message}
                    role={status.type === 'error' ? 'alert' : 'status'}
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                      status.type === 'success' ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-red-500/10 text-red-600 dark:text-red-400'
                    }`}
                  >
                    {status.type === 'success' ? <CheckCircle2 size={18} /> : <AlertCircle size={18} />}
                    {status.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
