import { Home } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageTransition from '../components/PageTransition.jsx'

export default function NotFound() {
  return (
    <PageTransition>
      <section className="section flex min-h-[80svh] items-center pt-32">
        <div className="container-x flex flex-col items-center gap-5 text-center">
          <p className="text-gradient font-display text-8xl font-bold">404</p>
          <h1 className="text-2xl font-semibold">Page not found</h1>
          <p className="text-muted">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
          <Link to="/" className="btn-primary"><Home size={16} /> Back home</Link>
        </div>
      </section>
    </PageTransition>
  )
}
