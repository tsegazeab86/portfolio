import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react'

export function SkeletonGrid({ count = 3, className = 'h-64' }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" role="status" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`card animate-pulse bg-surface-2 ${className}`} />
      ))}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div role="alert" className="card mx-auto flex max-w-lg flex-col items-center gap-4 p-8 text-center">
      <AlertTriangle className="text-red-500" size={32} />
      <p className="text-muted">{message || 'Could not load this section.'}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-ghost">
          <RefreshCw size={16} /> Try again
        </button>
      )}
    </div>
  )
}

export function EmptyState({ message = 'Nothing to show yet.' }) {
  return (
    <div className="card mx-auto flex max-w-lg flex-col items-center gap-3 p-8 text-center text-muted">
      <Inbox size={32} />
      <p>{message}</p>
    </div>
  )
}
