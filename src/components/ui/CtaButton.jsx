import { CalendarCheck } from 'lucide-react'
import { site } from '../../data/content.js'

const variants = {
  primary: 'bg-clay text-linen hover:bg-clay-dark',
  light: 'bg-linen text-clay-dark hover:bg-sand',
}

// The site's single call to action. It opens the Calendly discovery-call page in a new tab.
export default function CtaButton({ variant = 'primary', className = '' }) {
  return (
    <a
      href={site.calendlyUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition-colors ${variants[variant]} ${className}`}
    >
      <CalendarCheck className="size-4" aria-hidden="true" />
      {site.ctaLabel}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  )
}
